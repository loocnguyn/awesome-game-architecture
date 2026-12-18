# Card game and deckbuilder

Cards break the rules, so the rules need places where they can be changed.

## How it fits together

```mermaid
flowchart TB
  pl["Player"]:::input
  cd["Card data"]:::data
  zo["Zones"]:::rules
  ef["Effects"]:::rules
  su["Statuses"]:::rules
  re["Resolver"]:::rules
  vi["Battle screen"]:::screen
  rs["RunState"]:::rules
  pl -->|plays| zo
  cd -->|cards| zo
  zo -->|of the card| ef
  ef -->|queue| re
  su -->|react| re
  re -->|steps| vi
  re -->|result| rs
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Zones` (deck, hand, discard, exhaust) are lists of card ids.
- `Card` is data: cost, target, list of effects.
- `Effect` is a small set of verbs: damage, block, draw, apply status.
- `Resolver` runs effects from a queue, and lets statuses change or answer them.
- `RunState` holds map, relics, deck and gold between fights.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: each effect is a queued step, so reactions can slip in between.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: hundreds of cards from a few effects.
- **[Event Queue](https://gameprogrammingpatterns.com/event-queue.html)**: triggers like "when you draw" need a clear order.
- **[Bytecode](https://gameprogrammingpatterns.com/bytecode.html)**: useful only when designers need real logic in card data.

## Keep in data files

Cards, relics, enemies and their intents, map rules.

## Test this first

Every card can be played against a dummy without an error.

## Common mistake

A class per card from day one. Write effects first, and special code only for true exceptions.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Slay-The-Robot](https://github.com/DesirePathGames/Slay-The-Robot) | Framework for roguelike deckbuilders in Godot | GDScript | MIT |
| [deck_builder_tutorial](https://github.com/guladam/deck_builder_tutorial) | Deckbuilder tutorial project in Godot 4 | GDScript | MIT |
| [godot-card-game-framework](https://github.com/db0/godot-card-game-framework) | General card game framework for Godot | GDScript | AGPL-3.0 |
| [boardgame.io](https://github.com/boardgameio/boardgame.io) | State and multiplayer for turn-based games | TypeScript | MIT |

[All game types](../README.md#pick-your-game-type)
