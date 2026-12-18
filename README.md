# Alternate Aimed Shot

[![Foundry-12]][Foundry URL] [![Foundry-13]][Foundry URL]

Отдельный модуль для **Cyberpunk RED - CORE**, заменяющий стандартный штраф
прицельной атаки `-8` на:

```text
-8 + (уровень навыка × 0.5)
```

Модуль изменяет только встроенный модификатор `Aimed Shot Penalty` класса
`CPRAimedAttackRoll`. Остальные модификаторы, диалог броска и карточка атаки
остаются штатными.

## Совместимость

- Foundry Virtual Tabletop 12 и 13
- Cyberpunk RED - CORE v0.92.4

## Установка

Поместите каталог `alternate-aimed-shot` в папку `Data/modules`, перезапустите
Foundry VTT и включите модуль **Alternate Aimed Shot** в нужном мире.

Также можно установить модуль через ссылку на манифест:

```text
https://github.com/spechurkin/alternate-aimed-shot/releases/latest/download/module.json
```

Архив модуля создаётся GitHub Actions при публикации тега версии вида `1.0.0`.
В него включаются манифест, README и файлы, необходимые для работы модуля;
файлы разработки и тесты в архив не входят.

[Foundry-12]: https://img.shields.io/badge/Foundry-12.343-orange?logo=foundryvirtualtabletop&logosize=auto
[Foundry-13]: https://img.shields.io/badge/Foundry-13.351-orange?logo=foundryvirtualtabletop&logosize=auto

[Foundry URL]: https://foundryvtt.com
