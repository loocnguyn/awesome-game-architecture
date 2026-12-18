# Roguelike

Generated levels, permanent death and many rules that interact.

## How it fits together

```mermaid
flowchart TB
  bt["Buttons"]:::input
  ai["AI"]:::rules
  tq["TurnQueue"]:::rules
  rn["Rng"]:::rules
  ac["Action"]:::rules
  mg["MapGenerator"]:::rules
  en["Map and entities"]:::rules
  sc["Screen"]:::screen
  bt -->|choice| tq
  ai -->|choice| tq
  tq -->|runs| ac
  rn -->|seed| mg
  ac -->|changes| en
  mg -->|creates| en
  en -->|draws| sc
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Rng` gives every system its own seeded stream: map, loot, combat.
- `MapGenerator` returns plain data and knows nothing about drawing.
- `TurnQueue` asks each actor for an `Action`, then runs it.
- `Action` (move, attack, use) checks itself, applies and logs. Player and AI share the same actions.
- `Entity` is an id with components such as position, fighter, inventory and AI.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: turns, replays, AI and the message log all use the same action objects.
- **[Component](https://gameprogrammingpatterns.com/component.html)**: a burning, locked, talking chest needs no new class.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: monsters and items are data with tags.

## Keep in data files

Monsters, items, room templates, loot tables by depth.

## Test this first

Generate 1,000 seeds: every map has an exit that can be reached.

## Common mistake

One shared random stream. A new particle effect then changes every map.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [jsrl](https://github.com/slashman/jsrl) | Small roguelike template in JavaScript | JavaScript | MIT |
| [rustrogueliketutorial](https://github.com/amethyst/rustrogueliketutorial) | Roguelike tutorial in Rust | Rust | MIT |
| [libtcod](https://github.com/libtcod/libtcod) | Field of view and other tools for roguelikes | C | BSD-3-Clause |
| [ActionRoguelike](https://github.com/tomlooman/ActionRoguelike) | Co-op action roguelike in Unreal C++ | C++ | None stated, read only |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [BrogueCE](https://github.com/BrogueCE/BrogueCE) | Minimalist roguelike, community edition | C | AGPL-3.0 |
| [shattered-pixel-dungeon](https://github.com/00-Evan/shattered-pixel-dungeon) | Released roguelike in Java | Java | GPL-3.0 |
| [Cataclysm-DDA](https://github.com/CleverRaven/Cataclysm-DDA) | Huge turn-based survival game with content in JSON | C++ | See repo |

[All game types](../README.md#pick-your-game-type)
