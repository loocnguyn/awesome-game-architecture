# Puzzle and match-3

A small board with exact rules. The animation is the hard part.

## How it fits together

```mermaid
flowchart TB
  sw["Swipe"]:::input
  lv["Level and goals"]:::data
  bo["Board"]:::rules
  re["resolve"]:::rules
  bv["BoardView"]:::screen
  sw -->|swap| bo
  lv -->|setup| bo
  bo -->|grid| re
  re -->|list of steps| bv
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Board` is a grid of values. `swap`, `match`, `clear`, `fall` and `refill` are pure functions.
- `resolve(board)` returns a list of steps.
- `BoardView` plays the steps and blocks or queues input meanwhile.
- `Goals` and `Level` come from data.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: undo and hints.
- **[Event Queue](https://gameprogrammingpatterns.com/event-queue.html)**: cascades play in order after the rules are done.
- **[Object Pool](https://gameprogrammingpatterns.com/object-pool.html)**: pieces are recycled.
- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: idle, swapping, resolving, finished.

## Keep in data files

Levels, goals, piece types, spawn weights.

## Test this first

After the cascades end, the board has no match left and at least one move.

## Common mistake

Reading the board from sprite positions.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Starter-Kit-Match-3](https://github.com/KenneyNL/Starter-Kit-Match-3) | Match-3 starter for Godot | GDScript | MIT |
| [Match3-SDK](https://github.com/LibraStack/Match3-SDK) | Match-3 toolkit in C# | C# | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [2048](https://github.com/gabrielecirulli/2048) | Small and readable: game, grid, input and view are separate files | JavaScript | MIT |
| [Match3](https://github.com/daltonbr/Match3) | Match-3 in Unity | C# | MIT |

[All game types](../README.md#pick-your-game-type)
