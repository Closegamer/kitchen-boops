<p align="center"><img src="assets/logo.png" width="140" alt="Kitchen Boops"></p>

<h1 align="center">Kitchen Boops</h1>

<p align="center">
  <b>Три сигнала, когда ответ готов.</b><br>
  Плагин OpenCode, который проигрывает три коротких звука, когда агент заканчивает ответ. Результат слышно из другой комнаты.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square" alt="Лицензия: MIT"></a>
  <img src="https://img.shields.io/badge/OpenCode-2.x-6366f1?style=flat-square" alt="OpenCode 2.x">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-06b6d4?style=flat-square" alt="Windows, macOS, Linux">
  <img src="https://img.shields.io/badge/telemetry-none-ef4444?style=flat-square" alt="Без телеметрии">
</p>

<p align="center">
  <a href="README.md">English</a> | <b>Русский</b>
</p>

## Описание

1. Проигрывает три коротких нисходящих сигнала, когда агент заканчивает ответ.
2. Генерирует звук локально в виде небольшого WAV. Без сети, аккаунта и телеметрии.
3. Работает на Windows, macOS и Linux.
4. Не требует Node, npm и сборки. OpenCode загружает исходник TypeScript напрямую.

Автор: Александр Григорьев (Closegamer)

## Установка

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

Где лежит конфиг:

macOS и Linux: `~/.config/opencode/opencode.json`

Windows: `C:\Users\<you>\.config\opencode\opencode.json`

В Windows используйте прямые слэши. Остальные записи в массиве сохраните.

3. Сохраните файл. OpenCode перезагружает плагины после сохранения конфига. Если текущая сессия не подхватила плагин, выполните `/reload`.
4. Задайте агенту вопрос и подождите. Три сигнала прозвучат, когда ответ будет готов.

Если плагин нужен только в одном проекте, добавьте ту же запись в `opencode.json` или `.opencode/opencode.json` в корне проекта вместо глобального конфига.

## Настройка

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

## Как это работает

1. Плагин подписывается на событие `session.execution.succeeded`.
2. Когда ход завершается, плагин генерирует короткий WAV с тремя нисходящими сигналами и проигрывает его в отдельном процессе.
3. Задержка `debounceMs` не даёт звукам наслаиваться из подсессий и быстрых повторов.

Звук работает по принципу best effort. Ошибки никогда не ломают сессию.

## Платформы

1. Windows: `System.Media.SoundPlayer`, звук идёт через устройство вывода по умолчанию.
2. macOS: `afplay`.
3. Linux: `paplay` или `aplay`. Установите один из них для надёжного звука.

## Ограничения

1. Выключенный звук, низкая громкость или отключённое устройство вывода означают отсутствие сигнала.
2. Звук играет, когда завершается весь ход, а не после каждого шага инструмента.
3. Удалённая сессия или SSH может не передавать звук на локальную машину.
4. На Windows PowerShell запускается первым, поэтому первый сигнал может задержаться на долю секунды.
5. Плагин не может знать, действительно ли вы на кухне.

## Удаление

Удалите запись из `plugins` и сохраните конфиг. При необходимости выполните `/reload`.

## Лицензия

MIT. См. [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
