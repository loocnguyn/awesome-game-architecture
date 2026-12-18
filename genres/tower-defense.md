# Tower defense

Waves, paths and towers, where balance matters more than code.

## How it fits together

```mermaid
flowchart TB
  wd["Wave data"]:::data
  wr["WaveRunner"]:::rules
  pa["Path"]:::rules
  bg["BuildGrid"]:::rules
  td["Tower data"]:::data
  to["Tower"]:::rules
  ec["Economy"]:::rules
  hu["Gold and lives"]:::screen
  wd -->|list| wr
  wr -->|enemies| pa
  pa -->|targets| to
  bg -->|place| to
  td -->|stats| to
  to -->|kills| ec
  ec -->|shows| hu
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `WaveRunner` reads wave data and spawns.
- `Path` gives a position for a distance travelled, so an enemy is mostly one number.
- `Tower` is a target rule plus an attack definition.
- `Economy` is the only place that changes gold and lives.
- `BuildGrid` knows what may be placed where.

## Patterns that pay off

- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: towers and upgrades are rows in a table.
- **[Object Pool](https://gameprogrammingpatterns.com/object-pool.html)**: enemies and shots are created constantly.
- **[Spatial Partition](https://gameprogrammingpatterns.com/spatial-partition.html)**: towers look for targets all the time.
- **[Observer](https://gameprogrammingpatterns.com/observer.html)**: leaks, kills and wave ends update economy and UI.

## Keep in data files

Towers, upgrades, enemies, waves, maps.

## Test this first

A script plays every wave with a fixed build and reports lives left.

## Common mistake

Speed x2 changes results. Run more fixed steps instead of bigger ones.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [tower-defense-godot4](https://github.com/quiver-dev/tower-defense-godot4) | Tower defense template for Godot 4 | GDScript | MIT |
| [Godot-4-Tower-Defense-Template](https://github.com/ape1121/Godot-4-Tower-Defense-Template) | Starter project for Godot 4 | GDScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [youtd2](https://github.com/Praytic/youtd2) | Session based tower defense with RPG parts | GDScript | MIT |
| [Mindustry](https://github.com/Anuken/Mindustry) | Tower defense mixed with factory building | Java | GPL-3.0 |

[All game types](../README.md#pick-your-game-type)
