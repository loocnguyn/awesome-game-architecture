# Racing

The car model is the game. Everything else watches it.

## How it fits together

```mermaid
flowchart TB
  dr["Player, AI or replay"]:::input
  tu["Tuning"]:::data
  ve["Vehicle"]:::rules
  tr["Track"]:::data
  gh["Ghost"]:::rules
  rm["RaceManager"]:::rules
  hu["Laps and places"]:::screen
  dr -->|steer| ve
  tu -->|curves| ve
  ve -->|records| gh
  ve -->|position| rm
  tr -->|progress| rm
  rm -->|shows| hu
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Vehicle` takes throttle, brake and steer, from a player, an AI or a replay.
- `Tuning` holds curves for grip, engine and drag.
- `Track` has a center line; progress is distance along it.
- `RaceManager` counts checkpoints, laps and positions.
- `Ghost` records input or positions.

## Patterns that pay off

- **[Component](https://gameprogrammingpatterns.com/component.html)**: player, AI and ghost share one car.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: cars are tuning files.
- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: countdown, race, finish.
- **[Observer](https://gameprogrammingpatterns.com/observer.html)**: UI and sound follow race events.

## Keep in data files

Car tuning, tracks, AI skill, cups.

## Test this first

A scripted lap gives the same time twice.

## Common mistake

Laps counted by one trigger at the finish line. Require the checkpoints in order.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Starter-Kit-Racing](https://github.com/KenneyNL/Starter-Kit-Racing) | Racing starter for Godot | GDScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [stk-code](https://github.com/supertuxkart/stk-code) | Complete kart racer in C++ | C++ | See repo |
| [stuntrally3](https://github.com/stuntrally/stuntrally3) | 3D racing game with its own track editor | C++ | GPL-3.0 |

[All game types](../README.md#pick-your-game-type)
