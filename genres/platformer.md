# Platformer

Movement feel is the game. Keep it in one place, with every number tunable.

## Shape

- `PlayerInput` turns buttons into intent (move, jump pressed, jump held) and stores a short jump buffer.
- `PlayerMotor` owns velocity, gravity, coyote time and collision. Nothing else moves the player.
- `PlayerState` picks run, jump, fall, wall slide or dash, and tells the motor what is allowed.
- `Level` holds tiles, spawn points and checkpoints. `Camera` only reads the player position.

## Patterns that pay off

- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: each move has its own rules, and flags like `isJumping && !isDashing` stop scaling after three moves.
- **[Component](https://gameprogrammingpatterns.com/component.html)**: enemies reuse the motor, health and hurtbox without a deep class tree.
- **[Game Loop](https://gameprogrammingpatterns.com/game-loop.html)**: a fixed time step keeps the jump height the same at 30 and 144 fps.

## Keep in data files

Jump height, time to apex, coyote time, buffer time, run speed, levels.

## Test this first

A jump reaches the same height when the screen draws at 30, 60 or 144 fps.

## Common mistake

Animation drives movement. Let movement decide, and let animation follow.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Starter-Kit-3D-Platformer](https://github.com/KenneyNL/Starter-Kit-3D-Platformer) | Small 3D platformer starter for Godot | GDScript | MIT |
| [2D-Platformer-Hunter](https://github.com/ta-david-yu/2D-Platformer-Hunter) | 2D platformer controller for Unity | C# | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Celeste](https://github.com/NoelFB/Celeste) | Some source code of Celeste, including the player (archived) | C# | MIT |
| [supertux](https://github.com/SuperTux/supertux) | A complete 2D platformer | C++ | GPL-3.0 |

[All game types](../README.md#pick-your-game-type)
