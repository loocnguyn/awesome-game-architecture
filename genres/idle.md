# Idle and incremental

An economy simulation that must be right after eight hours with the tab closed.

## How it fits together

```mermaid
flowchart TB
  ti["Time passed"]:::input
  fo["Formulas"]:::rules
  mo["Modifiers"]:::rules
  tk["tick"]:::rules
  st["State"]:::rules
  sa["Save file"]:::data
  sc["Screen"]:::screen
  ti -->|seconds| tk
  fo -->|math| tk
  mo -->|bonuses| tk
  tk -->|new state| st
  st -->|with version| sa
  st -->|shows| sc
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `State` is plain data that can be saved as JSON.
- `tick(state, seconds)` is a pure function. Offline progress calls it with a long time.
- `Formulas` is one file with cost, output and prestige math.
- `Modifiers` are combined in one place and in a fixed order.
- `Save` has a version number and a migration for each step.

## Patterns that pay off

- **[Dirty Flag](https://gameprogrammingpatterns.com/dirty-flag.html)**: recompute totals when something was bought, not on every frame.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: generators, upgrades and achievements are tables.
- **[Observer](https://gameprogrammingpatterns.com/observer.html)**: the UI updates on change only.

## Keep in data files

Generators, upgrades, prestige tree, milestones.

## Test this first

One step of 8 hours and many small steps give nearly the same result. A simulated player reaches each milestone on time.

## Common mistake

Saves without a version. The first balance patch then breaks old players.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [The-Modding-Tree](https://github.com/Acamaeda/The-Modding-Tree) | Build a prestige tree game from data | JavaScript | See repo |
| [break_infinity.js](https://github.com/Patashu/break_infinity.js) | Numbers past the normal JavaScript limit | TypeScript | MIT |
| [break_eternity.js](https://github.com/Patashu/break_eternity.js) | Even larger numbers | TypeScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Evolve](https://github.com/pmotschmann/Evolve) | Deep browser incremental game | JavaScript | MPL-2.0 |
| [yet-another-idle-rpg](https://github.com/miktaew/yet-another-idle-rpg) | Idle RPG in JavaScript | JavaScript | MIT |
| [GodotProjectZero](https://github.com/TinyTakinTeller/GodotProjectZero) | Idle game made with Godot | GDScript | See repo |

[All game types](../README.md#pick-your-game-type)
