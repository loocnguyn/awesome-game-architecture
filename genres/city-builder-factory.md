# City builder and factory

Thousands of buildings that rarely change, and flows that always do.

## How it fits together

```mermaid
flowchart TB
  bu["Build button"]:::input
  bd["Building data"]:::data
  wo["World"]:::rules
  ne["Network"]:::rules
  sy["Systems"]:::rules
  ov["Overlay"]:::screen
  bu -->|place| wo
  bd -->|definition| wo
  wo -->|changes| ne
  ne -->|links| sy
  sy -->|numbers| ov
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `World` stores tiles in chunks.
- `Network` groups connected roads, pipes or belts, and is rebuilt only where it changed.
- `Systems` (power, traffic, production) run at their own slow rate.
- `Building` is a definition plus a little state.
- `Overlay` reads the world and never changes it.

## Patterns that pay off

- **[Dirty Flag](https://gameprogrammingpatterns.com/dirty-flag.html)**: recompute only the network that was edited.
- **[Flyweight](https://gameprogrammingpatterns.com/flyweight.html)**: thousands of identical houses.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: buildings and recipes are data.
- **[Command](https://gameprogrammingpatterns.com/command.html)**: placing and bulldozing can be undone.

## Keep in data files

Buildings, recipes, terrain, demand curves.

## Test this first

Save, load, run 1,000 ticks, and compare with a game that never saved.

## Common mistake

One script with an update per building. Let a system loop over them.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Starter-Kit-City-Builder](https://github.com/KenneyNL/Starter-Kit-City-Builder) | City builder starter for Godot | GDScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [shapez.io](https://github.com/tobspr-games/shapez.io) | Factory game in JavaScript | JavaScript | GPL-3.0 |
| [OpenTTD](https://github.com/OpenTTD/OpenTTD) | Transport simulation in C++ | C++ | See repo |
| [OpenRCT2](https://github.com/OpenRCT2/OpenRCT2) | Theme park simulation in C++ | C++ | GPL-3.0 |
| [Egregoria](https://github.com/Uriopass/Egregoria) | City builder in Rust without a grid | Rust | GPL-3.0 |
| [isocity](https://github.com/victorqribeiro/isocity) | Small isometric builder in JavaScript, good first read | JavaScript | MIT |

[All game types](../README.md#pick-your-game-type)
