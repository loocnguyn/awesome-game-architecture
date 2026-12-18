# Fighting game

Every frame counts, and online play needs rollback from the first day.

## How it fits together

```mermaid
flowchart TB
  st["Buttons"]:::input
  ib["InputBuffer"]:::rules
  re["Other player"]:::input
  mo["Move data"]:::data
  sp["step"]:::rules
  gs["GameState"]:::rules
  vi["View"]:::screen
  co["Copies for rollback"]:::rules
  st -->|presses| ib
  ib -->|motions| sp
  re -->|inputs| sp
  mo -->|frames| sp
  sp -->|next frame| gs
  gs -->|draws| vi
  gs -->|saves| co
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `GameState` is small, can be copied, and holds everything that matters.
- `step(state, inputs)` advances one frame with no outside input.
- `Move` is frame data: startup, active, recovery, boxes, cancels.
- `InputBuffer` finds motions such as quarter circles.
- `View` draws the state and owns no rules.

## Patterns that pay off

- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: each move is a state with rules for cancels.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: moves and characters are data.
- **[Command](https://gameprogrammingpatterns.com/command.html)**: inputs per frame make replays and rollback possible.
- **[Game Loop](https://gameprogrammingpatterns.com/game-loop.html)**: fixed 60 steps per second.

## Keep in data files

Frame data, hitboxes, cancel tables, characters.

## Test this first

Save the state, run 10 frames, restore, run again: both results are identical.

## Common mistake

Engine physics or timers inside the rules. Most cannot be rolled back.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [ggpo](https://github.com/pond3r/ggpo) | The GGPO rollback network SDK | C++ | MIT |
| [ggrs](https://github.com/gschup/ggrs) | Rollback networking in Rust | Rust | See repo |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Ikemen-GO](https://github.com/ikemen-engine/Ikemen-GO) | Open source fighting game engine | Go | See repo |

[All game types](../README.md#pick-your-game-type)
