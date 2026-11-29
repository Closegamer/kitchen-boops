#!/usr/bin/env node
import { spawn } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

const argv = process.argv.slice(2)

if (argv.includes("--help") || argv.includes("-h")) {
  console.log("Usage: node scripts/boop.mjs [--count 3] [--frequency 500] [--duration 180] [--gap 110]")
  process.exit(0)
}

function read(name, fallback, min, max) {
  const i = argv.indexOf(name)
  const raw = i >= 0 ? argv[i + 1] : undefined
  const n = Number(raw)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, Math.round(n)))
}

const count = read("--count", 3, 1, 10)
const frequency = read("--frequency", 500, 100, 3000)
const duration = read("--duration", 180, 60, 2000)
const gap = read("--gap", 110, 0, 2000)

function makeWav() {
  const rate = 44100
  const samples = Math.round((duration / 1000) * rate)
  const pause = Math.round((gap / 1000) * rate)
  const lead = Math.round(0.18 * rate)
  const tail = Math.round(0.08 * rate)
  const total = lead + count * samples + (count - 1) * pause + tail
  const data = Buffer.alloc(total * 2)
  let offset = lead * 2

  for (let b = 0; b < count; b++) {
    let phase = 0
    for (let i = 0; i < samples; i++) {
      const t = i / samples
      phase += (2 * Math.PI * frequency * (1.35 - 0.35 * t)) / rate
      const attack = Math.min(1, i / (0.008 * rate))
      const decay = Math.exp(-3.2 * t)
      const fade = Math.min(1, (samples - i) / (0.02 * rate))
      const sample = Math.sin(phase) * attack * decay * fade * 0.45
      data.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(sample * 32767))), offset)
      offset += 2
    }
    if (b < count - 1) offset += pause * 2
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

function wavFile() {
  const file = path.join(os.tmpdir(), `kitchen-boops-${count}-${frequency}-${duration}-${gap}.wav`)
  fs.writeFileSync(file, makeWav())
  return file
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "ignore" })
    child.on("error", reject)
    child.on("exit", (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${command} exited with ${code}`))
    })
  })
}

async function boop() {
  const file = wavFile()

  if (process.platform === "win32") {
    const command = `(New-Object Media.SoundPlayer '${file.replaceAll("'", "''")}').PlaySync()`
    await run("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", command])
    return
  }

  if (process.platform === "darwin") {
    await run("afplay", [file])
    return
  }

  await run("sh", ["-c", `paplay '${file}' 2>/dev/null || aplay -q '${file}' 2>/dev/null`])
}

try {
  await boop()
  console.log(`Kitchen Boops: ${count} ${count === 1 ? "boop" : "boops"}.`)
} catch {
  process.stdout.write("\x07".repeat(count))
  console.log(`Kitchen Boops: ${count} terminal ${count === 1 ? "bell" : "bells"}.`)
}
