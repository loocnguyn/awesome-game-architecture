# Survivors-like

Hundreds or thousands of simple enemies, and upgrades that multiply each other.

## How it fits together

```mermaid
flowchart TB
  wa["Wave timeline"]:::data
  sp["Spawner"]:::rules
  up["Upgrade data"]:::data
  es["EnemySystem"]:::rules
  ud["UpgradeDraft"]:::rules
  gr["Grid"]:::rules
  st["Stats"]:::rules
  hi["Hits and damage"]:::rules
  sc["Screen"]:::screen
  wa -->|minute| sp
  sp -->|enemies| es
  es -->|positions| gr
  up -->|choices| ud
  ud -->|modifiers| st
  gr -->|who is near| hi
  st -->|numbers| hi
  hi -->|effects| sc
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Spawner` follows a timeline: minute, enemy type, rate.
- `EnemySystem` updates all enemies as arrays in one loop, not one script per enemy.
- `Grid` answers "who is near this point" for hits and for enemies pushing apart.
- `Stats` builds final numbers from base values and a list of modifiers.
- `UpgradeDraft` picks weighted choices from data.

## Patterns that pay off

- **[Data Locality](https://gameprogrammingpatterns.com/data-locality.html)**: one tight loop over arrays makes thousands of enemies affordable.
- **[Spatial Partition](https://gameprogrammingpatterns.com/spatial-partition.html)**: checking all pairs grows with the square of the enemy count.
- **[Object Pool](https://gameprogrammingpatterns.com/object-pool.html)**: enemies, gems and damage numbers appear and vanish all the time.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: weapons and upgrades are combinations of data.

## Keep in data files

Spawn timeline, weapons, upgrade pool with weights, enemy stats, XP curve.

## Test this first

The same seed and choices give the same damage total.

## Common mistake

Upgrades write to the stat directly, so order changes the result. Store modifiers and recompute.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [VampireSurvivorsClone](https://github.com/matthiasbroske/VampireSurvivorsClone) | Survivors-like mobile game built from scratch in Unity | C# | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [bevy-2d-shooter](https://github.com/bones-ai/bevy-2d-shooter) | Bevy shooter built to handle 100K enemies | Rust | None stated, read only |

[All game types](../README.md#pick-your-game-type)
