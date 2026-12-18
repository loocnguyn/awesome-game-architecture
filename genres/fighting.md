# Fighting game

Every frame counts, and online play needs rollback from the first day.

## Shape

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
