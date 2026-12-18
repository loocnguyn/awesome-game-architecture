# Racing

The car model is the game. Everything else watches it.

## Shape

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
