---
name: Kitchen Boops
description: Plays three boop sounds when the agent finishes an answer, or on demand, so the user can hear the result from another room. Use when the user asks for an audio completion alert, wants the sound tested or tuned, or needs the OpenCode plugin installed.
version: 1.0.0
summary: Three audible boops when the agent finishes, with a manual play command and OpenCode plugin setup.
---

# Kitchen Boops

Make the agent audible. Three boops mean the answer is ready, so the user can stay in the kitchen instead of watching the screen.

Author: Alexander Grigoriev (Closegamer)

## When to use

Use this skill when the user asks to:

1. Hear a sound when the agent finishes an answer.
2. Test, tune, or silence the completion sound.
3. Install the Kitchen Boops OpenCode plugin.
4. Play three boops right now.

## Play now

Run this from the project directory, using the full path to this skill's script:

```sh
node <skill-folder>/scripts/boop.mjs
```

Options:

```sh
node <skill-folder>/scripts/boop.mjs --count 3 --frequency 500 --duration 180 --gap 110
```

1. `--count`: number of boops, 1 to 10. Default 3.
2. `--frequency`: tone in Hz, 100 to 3000. Default 500. Windows only.
3. `--duration`: length of one boop in ms. Default 180.
4. `--gap`: silence between boops in ms. Default 110.

The script exits after the last boop. It prints one short confirmation line.

## Make it automatic

The plugin plays the boops when the session becomes idle after an answer. This package includes the OpenCode plugin in `plugin/`.

1. Add the plugin folder to the `plugins` array in the global OpenCode config. Replace `<skill-folder>` with the absolute path of this skill folder:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "<skill-folder>/plugin"
  ]
}
```

2. Save the config. OpenCode reloads plugins automatically. Run `/reload` if the current session does not pick it up.
3. Ask the agent a question and wait. Three boops play when the answer is ready.

To tune the sound, use the object form:

```jsonc
{
  "plugins": [
    {
      "package": "<skill-folder>/plugin",
      "options": {
        "count": 3,
        "frequency": 500,
        "durationMs": 180,
        "gapMs": 110,
        "debounceMs": 3000
      }
    }
  ]
}
```

Set `"enabled": false` to silence it without removing the plugin.

## Platforms

1. Windows: `System.Media.SoundPlayer`.
2. macOS: `afplay`.
3. Linux: `paplay` or `aplay`. Install one for reliable sound.

## Limits

1. Muted audio, low volume, or a disconnected output device means no audible boop.
2. The plugin fires when the whole session becomes idle, not after every tool step.
3. A remote or SSH session may not route audio to the local machine.
4. Windows starts PowerShell first, so the first boop may be a fraction of a second late.
5. The skill cannot know whether the user is actually in the kitchen.

## Files

1. `scripts/boop.mjs`: plays the boops on demand.
2. `README.md`: short user guide.
3. `LICENSE`: MIT.
