# Alternate Aimed Shot

Отдельный модуль для **Cyberpunk RED - CORE**, заменяющий стандартный штраф
прицельной атаки `-8` на:

```text
-8 + (уровень навыка × 0.5)
```

Модуль изменяет только встроенный модификатор `Aimed Shot Penalty` класса
`CPRAimedAttackRoll`. Остальные модификаторы, диалог броска и карточка атаки
остаются штатными.

## Совместимость

- Foundry Virtual Tabletop 12
- Cyberpunk RED - CORE v0.92.4

## Установка

Поместите каталог `alternate-aimed-shot` в папку `Data/modules`, перезапустите
Foundry VTT и включите модуль **Alternate Aimed Shot** в нужном мире.

Изменение файла `cyberpunk-red-core/modules/rolls/cpr-rolls.js` не требуется.
