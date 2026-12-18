# Tactics and grid strategy

The board is data. Movement range, AI and undo all read the same board.

## How it fits together

```mermaid
flowchart TB
  bo["Board"]:::rules
  pf["Pathfinder"]:::rules
  cu["Cursor"]:::input
  ai["Ai"]:::rules
  ac["Action"]:::rules
  nb["Board after the move"]:::rules
  bo -->|cells| pf
  pf -->|reach| cu
  pf -->|reach| ai
  cu -->|choice| ac
  ai -->|best score| ac
  ac -->|apply or undo| nb
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Board` holds cells, units and terrain cost.
- `Pathfinder` returns reach and path from a board and a unit.
- `Action` can be applied and undone.
- `Ai` copies the board, tries actions and scores the result.
- `Cursor` and highlights are view only.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: players expect undo in this genre.
- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: select, move, target, confirm.
- **[Flyweight](https://gameprogrammingpatterns.com/flyweight.html)**: thousands of cells share one terrain definition.

## Keep in data files

Units, terrain, maps, abilities, AI weights.

## Test this first

Apply an action, undo it, and compare the board with the start.

## Common mistake

Rules ask the scene where a unit stands. The board must be the only truth.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [godot-tactical-rpg](https://github.com/ramaureirac/godot-tactical-rpg) | Tactical RPG demo for Godot | GDScript | MIT |
| [godot-2d-tactical-rpg-movement](https://github.com/gdquest-demos/godot-2d-tactical-rpg-movement) | Grid movement on its own, easy to study | GDScript | See repo |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [wesnoth](https://github.com/wesnoth/wesnoth) | Long running turn-based strategy game | C++ | GPL-2.0 |
| [Unciv](https://github.com/yairm210/Unciv) | Remake of Civ V for Android and desktop | Kotlin | MPL-2.0 |
| [freeciv](https://github.com/freeciv/freeciv) | Empire building strategy game in C | C | GPL-2.0 |

[All game types](../README.md#pick-your-game-type)
