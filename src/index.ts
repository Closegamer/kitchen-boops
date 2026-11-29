import { spawn } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

type Options = {
  enabled?: boolean
  count?: number
  frequency?: number
  durationMs?: number
  gapMs?: number
  debounceMs?: number
}

type PluginContext = {
  options?: Options
  event: {
    subscribe(options: {
      types: ["session.execution.succeeded"]
      signal?: AbortSignal
    }): AsyncIterable<{ type: "session.execution.succeeded" }>
  }
  session?: {
    hook(
      name: "http.response",
      callback: (event: { kind: string; response: Response }) => void,
    ): Promise<unknown>
  }
}

const DEFAULTS = {
  count: 3,
  frequency: 500,
  durationMs: 180,
  gapMs: 110,
  debounceMs: 3000,
}

function clamp(value: unknown, fallback: number, min: number, max: number) {
  const n = Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, Math.round(n)))
}

function makeWav(count: number, frequency: number, durationMs: number, gapMs: number) {
  const rate = 44100
  const duration = Math.round((durationMs / 1000) * rate)
  const gap = Math.round((gapMs / 1000) * rate)
  const lead = Math.round(0.18 * rate)
  const tail = Math.round(0.08 * rate)
  const total = lead + count * duration + (count - 1) * gap + tail
  const data = Buffer.alloc(total * 2)
  let offset = lead * 2

  for (let b = 0; b < count; b++) {
    let phase = 0
    for (let i = 0; i < duration; i++) {
      const t = i / duration
      phase += (2 * Math.PI * frequency * (1.35 - 0.35 * t)) / rate
      const attack = Math.min(1, i / (0.008 * rate))
      const decay = Math.exp(-3.2 * t)
      const fade = Math.min(1, (duration - i) / (0.02 * rate))
      const sample = Math.sin(phase) * attack * decay * fade * 0.45
      data.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(sample * 32767))), offset)
      offset += 2
    }
    if (b < count - 1) offset += gap * 2
  }

  const header = Buffer.alloc(44)
  header.write("RIFF", 0)
  header.writeUInt32LE(36 + data.length, 4)
  header.write("WAVE", 8)
  header.write("fmt ", 12)
  header.writeUInt32LE(16, 16)
  header.writeUInt16LE(1, 20)
  header.writeUInt16LE(1, 22)
  header.writeUInt32LE(rate, 24)
  header.writeUInt32LE(rate * 2, 28)
  header.writeUInt16LE(2, 32)
  header.writeUInt16LE(16, 34)
  header.write("data", 36)
  header.writeUInt32LE(data.length, 40)
  return Buffer.concat([header, data])
}

function wavFile(count: number, frequency: number, durationMs: number, gapMs: number) {
  const file = path.join(os.tmpdir(), `kitchen-boops-${count}-${frequency}-${durationMs}-${gapMs}.wav`)
  fs.writeFileSync(file, makeWav(count, frequency, durationMs, gapMs))
  return file
}

function play(count: number, frequency: number, durationMs: number, gapMs: number) {
  try {
    const file = wavFile(count, frequency, durationMs, gapMs)

    if (process.platform === "win32") {
      const command = `(New-Object Media.SoundPlayer '${file.replaceAll("'", "''")}').PlaySync()`
      const child = spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", command], {
        detached: true,
        stdio: "ignore",
        windowsHide: true,
      })
      child.on("error", () => {})
      child.unref()
      return
    }

    if (process.platform === "darwin") {
      const child = spawn("afplay", [file], { detached: true, stdio: "ignore" })
      child.on("error", () => {})
      child.unref()
      return
    }

    const command = `paplay '${file}' 2>/dev/null || aplay -q '${file}' 2>/dev/null || true`
    const child = spawn("sh", ["-c", command], { detached: true, stdio: "ignore" })
    child.on("error", () => {})
    child.unref()
  } catch {
    // Audio is best effort and must never break a session.
  }
}

export default {
  id: "kitchen-boops",

  async setup(ctx: PluginContext) {
    const options = { ...DEFAULTS, ...(ctx.options ?? {}) }
    if (options.enabled === false) return

    const count = clamp(options.count, DEFAULTS.count, 1, 10)
    const frequency = clamp(options.frequency, DEFAULTS.frequency, 100, 3000)
    const durationMs = clamp(options.durationMs, DEFAULTS.durationMs, 60, 2000)
    const gapMs = clamp(options.gapMs, DEFAULTS.gapMs, 0, 2000)
    const debounceMs = clamp(options.debounceMs, DEFAULTS.debounceMs, 0, 60000)

    const controller = new AbortController()
    let last = 0

    const fire = () => {
      const now = Date.now()
      if (now - last < debounceMs) return
      last = now
      play(count, frequency, durationMs, gapMs)
    }

    void (async () => {
      try {
        // v2.2.0 does not emit session.idle; execution.succeeded marks the end of a turn.
        for await (const _event of ctx.event.subscribe({ types: ["session.execution.succeeded"], signal: controller.signal })) {
          fire()
        }
      } catch {
        // The subscription is aborted when the plugin unloads.
      }
    })()

    try {
      // Fallback for clients where the event stream does not reach this plugin instance.
      await ctx.session?.hook("http.response", (event) => {
        if (event.kind !== "primary") return
        const copy = event.response.clone()
        void copy
          .text()
          .then((text) => {
            if (/"(tool_use|tool_calls|function_call)"/.test(text)) return
            fire()
          })
          .catch(() => {})
      })
    } catch {
      // Older OpenCode versions may not expose this hook.
    }

    return () => controller.abort()
  },
}
