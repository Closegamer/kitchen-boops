<p align="center"><img src="assets/logo.png" width="160" alt="Kitchen Boops"></p>

# Kitchen Boops

Three short boops when the AI answer is ready. Hear it from the kitchen.

A `SKILL.md` skill with a dependency-free Node player, plus a companion OpenCode plugin that plays the boops automatically when the session becomes idle.

Author: Alexander Grigoriev (Closegamer)

## English

### What it does

1. Plays three short descending boops when the agent finishes an answer.
2. Works on demand with one Node command.
3. Includes a free OpenCode plugin for automatic completion alerts.
4. Generates the sound locally as a small WAV. No network, no account, no telemetry.
5. Works on Windows, macOS, and Linux.

![Kitchen Boops screenshot](assets/screenshot-1.png)

### Install as a skill

1. Clone the repository into the OpenCode skills directory:

```sh
git clone https://github.com/Closegamer/kitchen-boops.git ~/.config/opencode/skills/kitchen-boops
```

On Windows PowerShell:

```powershell
git clone https://github.com/Closegamer/kitchen-boops.git "$env:USERPROFILE\.config\opencode\skills\kitchen-boops"
```

2. For another agent, copy the folder into the skills directory documented by that agent.
3. The skill folder must contain `SKILL.md` at its root. It does.

### Play on demand

Run from the skill folder:

```sh
node scripts/boop.mjs
```

Options:

```sh
node scripts/boop.mjs --count 3 --frequency 500 --duration 180 --gap 110
```

1. `--count`: number of boops, 1 to 10. Default 3.
2. `--frequency`: base tone in Hz, 100 to 3000. Default 500.
3. `--duration`: length of one boop in ms, 60 to 2000. Default 180.
4. `--gap`: silence between boops in ms, 0 to 2000. Default 110.

The script prints one short confirmation line after the last boop.

### Automatic OpenCode plugin

The plugin is in `plugin/`. It plays the same three boops when the session becomes idle after an answer.

1. Add the plugin folder to the `plugins` array in the global OpenCode config. Replace `<skill-folder>` with the absolute path of the cloned skill folder:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "<skill-folder>/plugin"
  ]
}
```

Windows example:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "C:/Users/you/.config/opencode/skills/kitchen-boops/plugin"
  ]
}
```

2. Save the config. OpenCode reloads plugins automatically. Run `/reload` if the current session does not pick it up.
3. Ask the agent a question and wait. Three boops play when the answer is ready.

To tune the plugin, use the object form:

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

### Options

| Option | Default | Range | Meaning |
| --- | --- | --- | --- |
| `count` | 3 | 1 to 10 | Number of boops per answer |
| `frequency` | 500 | 100 to 3000 | Base tone in Hz |
| `durationMs` | 180 | 60 to 2000 | Length of one boop |
| `gapMs` | 110 | 0 to 2000 | Silence between boops |
| `debounceMs` | 3000 | 0 to 60000 | Minimum time between two sets |
| `enabled` | true | boolean | Turn the sound off without removing the plugin |

### Platforms

1. Windows: `System.Media.SoundPlayer`, audible through the default audio device.
2. macOS: `afplay`.
3. Linux: `paplay` or `aplay`. Install one of them for reliable sound.

### Limits

1. Muted audio, low volume, or a disconnected output device means no audible boop.
2. The automatic plugin fires when the whole session becomes idle, not after every tool step.
3. A remote or SSH session may not route audio to the local machine.
4. Windows starts PowerShell first, so the first boop may be a fraction of a second late.
5. The WAV is written to the OS temp folder. It is small and can be deleted at any time.
6. The skill cannot know whether you are actually in the kitchen.

## Русский

Три коротких сигнала, когда ответ готов. Слышно из кухни.

Навык `SKILL.md` с простым Node-плеером без зависимостей и плагин для OpenCode, который играет сигналы автоматически, когда сессия становится неактивной.

### Что делает

1. Играет три коротких нисходящих сигнала, когда агент заканчивает ответ.
2. Работает по команде через Node.
3. Включает бесплатный плагин OpenCode для автоматических уведомлений.
4. Генерирует звук локально в виде небольшого WAV. Без сети, аккаунта и телеметрии.
5. Работает в Windows, macOS и Linux.

### Установка как навыка

1. Склонируйте репозиторий в каталог навыков OpenCode:

```sh
git clone https://github.com/Closegamer/kitchen-boops.git ~/.config/opencode/skills/kitchen-boops
```

В Windows PowerShell:

```powershell
git clone https://github.com/Closegamer/kitchen-boops.git "$env:USERPROFILE\.config\opencode\skills\kitchen-boops"
```

2. Для другого агента скопируйте папку в каталог навыков, указанный в его документации.
3. В корне папки должен быть `SKILL.md`. Он там есть.

### Проверка

Запустите из папки навыка:

```sh
node scripts/boop.mjs
```

Параметры:

```sh
node scripts/boop.mjs --count 3 --frequency 500 --duration 180 --gap 110
```

1. `--count`: число сигналов, от 1 до 10. По умолчанию 3.
2. `--frequency`: базовый тон в Гц, от 100 до 3000. По умолчанию 500.
3. `--duration`: длина одного сигнала в мс, от 60 до 2000. По умолчанию 180.
4. `--gap`: пауза между сигналами в мс, от 0 до 2000. По умолчанию 110.

### Автоматический плагин OpenCode

Плагин лежит в `plugin/`. Он играет те же три сигнала, когда сессия становится неактивной после ответа.

1. Добавьте папку плагина в массив `plugins` глобального конфига OpenCode. Замените `<skill-folder>` на абсолютный путь к папке навыка:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "<skill-folder>/plugin"
  ]
}
```

Пример для Windows:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "C:/Users/you/.config/opencode/skills/kitchen-boops/plugin"
  ]
}
```

2. Сохраните конфиг. OpenCode перезагружает плагины автоматически. Если текущая сессия не подхватила плагин, выполните `/reload`.
3. Задайте вопрос и подождите. Когда ответ будет готов, прозвучат три сигнала.

Для настройки используйте объектную форму:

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

### Параметры

| Параметр | По умолчанию | Диапазон | Значение |
| --- | --- | --- | --- |
| `count` | 3 | от 1 до 10 | Число сигналов на ответ |
| `frequency` | 500 | от 100 до 3000 | Базовый тон в Гц |
| `durationMs` | 180 | от 60 до 2000 | Длина одного сигнала |
| `gapMs` | 110 | от 0 до 2000 | Пауза между сигналами |
| `debounceMs` | 3000 | от 0 до 60000 | Минимум времени между наборами |
| `enabled` | true | boolean | Выключить звук без удаления плагина |

### Платформы

1. Windows: `System.Media.SoundPlayer`, звук через устройство по умолчанию.
2. macOS: `afplay`.
3. Linux: `paplay` или `aplay`. Установите один из них для надежного звука.

### Ограничения

1. Выключенный звук, низкая громкость или отключенное устройство означают тишину.
2. Автоматический плагин срабатывает, когда вся сессия становится неактивной, а не после каждого шага.
3. Удаленная сессия или SSH может не передавать звук на локальную машину.
4. В Windows сначала запускается PowerShell, поэтому первый сигнал может задержаться на долю секунды.
5. WAV пишется во временную папку ОС. Он небольшой и его можно удалить в любой момент.
6. Навык не знает, находитесь ли вы действительно на кухне.

## License

MIT. See [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
