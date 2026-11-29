# Kitchen Boops

An OpenCode plugin that plays three boop sounds when the agent finishes an answer. You hear the result from the kitchen, not just from the screen.

Плагин OpenCode, который проигрывает три звуковых сигнала, когда агент заканчивает ответ. Результат слышно из кухни, а не только с экрана.

Author: Alexander Grigoriev (Closegamer) / Автор: Александр Григорьев (Closegamer)

## English

### Description

1. Plays three short descending boops when the agent finishes an answer.
2. Generates the sound locally as a small WAV. No network, no account, no telemetry.
3. Works on Windows, macOS, and Linux.
4. Needs no Node, npm, or build step. OpenCode loads the TypeScript source directly.

### Install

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
4. Ask the agent a question and wait. Three boops play when the answer is ready.

### Options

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

### How it works

1. The plugin subscribes to the `session.idle` event.
2. When the session becomes idle after an answer, it generates a short WAV with three descending boops and plays it in a detached process.
3. A debounce stops subagent sessions and quick repeats from stacking sounds.

The sound is best effort. Errors never break the session.

### Platforms

1. Windows: `System.Media.SoundPlayer`, audible through the default audio device.
2. macOS: `afplay`.
3. Linux: `paplay` or `aplay`. Install one of them for reliable sound.

### Limits

1. Muted audio, a low volume, or a disconnected output device means no audible boop.
2. The sound plays when the whole session becomes idle, not after every intermediate tool step.
3. A remote or SSH session may not route audio to the local machine.
4. The first boop may arrive a fraction of a second late on Windows because PowerShell starts first.
5. The plugin cannot know whether you are actually in the kitchen.

### Uninstall

Remove the entry from `plugins` and save the config. Run `/reload` if needed.

## Русский

### Описание

1. Проигрывает три коротких нисходящих сигнала, когда агент заканчивает ответ.
2. Генерирует звук локально в виде небольшого WAV. Без сети, аккаунта и телеметрии.
3. Работает на Windows, macOS и Linux.
4. Не требует Node, npm и сборки. OpenCode загружает исходник TypeScript напрямую.

### Установка

1. Склонируйте или скопируйте этот репозиторий в любое место:

```sh
git clone https://github.com/Closegamer/kitchen-boops.git
```

2. Добавьте абсолютный путь к копии в массив `plugins` в глобальном конфиге OpenCode:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "C:/Users/you/kitchen-boops"
  ]
}
```

3. Сохраните файл. OpenCode перезагружает плагины после сохранения конфига. Если текущая сессия не подхватила плагин, выполните `/reload`.
4. Задайте агенту вопрос и подождите. Три сигнала прозвучат, когда ответ будет готов.

### Настройки

Параметры передаются объектной формой:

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

| Параметр | По умолчанию | Диапазон | Значение |
| --- | --- | --- | --- |
| `count` | 3 | от 1 до 10 | Количество сигналов на ответ |
| `frequency` | 500 | от 100 до 3000 | Тон в Гц, только Windows |
| `durationMs` | 180 | от 60 до 2000 | Длительность одного сигнала |
| `gapMs` | 110 | от 0 до 2000 | Пауза между сигналами |
| `debounceMs` | 3000 | от 0 до 60000 | Минимальное время между наборами |
| `enabled` | true | boolean | Выключить звук без удаления плагина |

### Как это работает

1. Плагин подписывается на событие `session.idle`.
2. Когда сессия становится неактивной после ответа, плагин генерирует короткий WAV с тремя нисходящими сигналами и проигрывает его в отдельном процессе.
3. Задержка `debounceMs` не даёт звукам наслаиваться из подсессий и быстрых повторов.

Звук работает по принципу best effort. Ошибки никогда не ломают сессию.

### Платформы

1. Windows: `System.Media.SoundPlayer`, звук идёт через устройство вывода по умолчанию.
2. macOS: `afplay`.
3. Linux: `paplay` или `aplay`. Установите один из них для надёжного звука.

### Ограничения

1. Выключенный звук, низкая громкость или отключённое устройство вывода означают отсутствие сигнала.
2. Звук играет, когда вся сессия становится неактивной, а не после каждого шага инструмента.
3. Удалённая сессия или SSH может не передавать звук на локальную машину.
4. На Windows PowerShell запускается первым, поэтому первый сигнал может задержаться на долю секунды.
5. Плагин не может знать, действительно ли вы на кухне.

### Удаление

Удалите запись из `plugins` и сохраните конфиг. При необходимости выполните `/reload`.

## License

MIT. See [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
