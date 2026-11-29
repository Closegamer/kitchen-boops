# Kitchen Boops

An OpenCode plugin that plays three boop sounds when the agent finishes an answer. You hear the result from the kitchen, not just from the screen.

Author: Alexander Grigoriev (Closegamer)

## Install

No Node, npm, or build step is needed. OpenCode loads the TypeScript source directly.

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

3. Save the file. OpenCode reloads plugins after the config save. Run `/reload` if the current session does not pick it up.

## Options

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

1. The plugin subscribes to the `session.idle` event.
2. When the session becomes idle after an answer, it generates a short WAV with three descending boops and plays it in a detached process.
3. A debounce stops subagent sessions and quick repeats from stacking sounds.

The sound is best effort. Errors never break the session.

## Platforms

1. Windows: `System.Media.SoundPlayer`, audible through the default audio device.
2. macOS: `afplay`.
3. Linux: `paplay` or `aplay`. Install one of them for reliable sound.

## Limits

1. Muted audio, a low volume, or a disconnected output device means no audible boop.
2. The sound plays when the whole session becomes idle, not after every intermediate tool step.
3. A remote or SSH session may not route audio to the local machine.
4. The first boop may arrive a fraction of a second late on Windows because PowerShell starts first.
5. The plugin cannot know whether you are actually in the kitchen.

## Uninstall

Remove the entry from `plugins` and save the config. Run `/reload` if needed.

## License

MIT. See [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
