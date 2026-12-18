# Platformer

Movement feel is the game. Keep it in one place, with every number tunable.

## How it fits together

```mermaid
flowchart TB
  in["PlayerInput"]:::input
  st["PlayerState"]:::rules
  lv["Level"]:::data
  mo["PlayerMotor"]:::rules
  ca["Camera"]:::screen
  in -->|intent| mo
  st -->|allowed| mo
  lv -->|tiles| mo
  mo -->|position| ca
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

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
