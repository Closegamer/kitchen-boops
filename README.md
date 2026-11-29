<p align="center"><img src="assets/logo.png" width="140" alt="Kitchen Boops"></p>

<h1 align="center">Kitchen Boops</h1>

<p align="center">
  <b>Three boops when the answer is ready.</b><br>
  An OpenCode plugin that plays three short sounds when the agent finishes an answer, so you can hear the result from another room.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/OpenCode-2.x-6366f1?style=flat-square" alt="OpenCode 2.x">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-06b6d4?style=flat-square" alt="Windows, macOS, Linux">
  <img src="https://img.shields.io/badge/telemetry-none-ef4444?style=flat-square" alt="No telemetry">
</p>

<p align="center">
  <b>English</b> | <a href="README.ru.md">Русский</a>
</p>

## Description

1. Plays three short descending boops when the agent finishes an answer.
2. Generates the sound locally as a small WAV. No network, no account, no telemetry.
3. Works on Windows, macOS, and Linux.
4. Needs no Node, npm, or build step. OpenCode loads the TypeScript source directly.

Author: Alexander Grigoriev (Closegamer)

## Install

1. Clone or copy this repository anywhere:

```sh
git clone https://github.com/Closegamer/kitchen-boops.git
```

2. Add the absolute path of the clone to the `plugins` array in the global OpenCode config:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "C:/Users/you/kitchen-boops"
  ]
}
```

Config locations:

macOS and Linux: `~/.config/opencode/opencode.json`

Windows: `C:\Users\<you>\.config\opencode\opencode.json`

Use forward slashes on Windows. Keep any existing entries in the array.

3. Save the file. OpenCode reloads plugins after the config save. Run `/reload` if the current session does not pick it up.
4. Ask the agent a question and wait. Three boops play when the answer is ready.

For one project only, put the same entry in `opencode.json` or `.opencode/opencode.json` in the project root instead of the global config.

## Configuration

Pass options with the object form:

```jsonc
{
  "plugins": [
    {
      "package": "C:/Users/you/kitchen-boops",
      "options": {
        "count": 3,
        "frequency": 500,
        "durationMs": 180,
        "gapMs": 110,
        "debounceMs": 3000,
        "enabled": true
      }
    }
  ]
}
```

| Option | Default | Range | Meaning |
| --- | --- | --- | --- |
| `count` | 3 | 1 to 10 | Number of boops per answer |
| `frequency` | 500 | 100 to 3000 | Tone in Hz, Windows only |
| `durationMs` | 180 | 60 to 2000 | Length of one boop |
| `gapMs` | 110 | 0 to 2000 | Silence between boops |
| `debounceMs` | 3000 | 0 to 60000 | Minimum time between two sets |
| `enabled` | true | boolean | Turn the sound off without removing the plugin |

## How it works

1. The plugin subscribes to the `session.execution.succeeded` event.
2. When a turn finishes, it generates a short WAV with three descending boops and plays it in a detached process.
3. A debounce stops subagent sessions and quick repeats from stacking sounds.

The sound is best effort. Errors never break the session.

## Platforms

1. Windows: `System.Media.SoundPlayer`, audible through the default audio device.
2. macOS: `afplay`.
3. Linux: `paplay` or `aplay`. Install one of them for reliable sound.

## Limits

1. Muted audio, a low volume, or a disconnected output device means no audible boop.
2. The sound plays when the whole turn finishes, not after every intermediate tool step.
3. A remote or SSH session may not route audio to the local machine.
4. The first boop may arrive a fraction of a second late on Windows because PowerShell starts first.
5. The plugin cannot know whether you are actually in the kitchen.

## Uninstall

Remove the entry from `plugins` and save the config. Run `/reload` if needed.

## License

MIT. See [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
