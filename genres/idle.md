# Idle and incremental

An economy simulation that must be right after eight hours with the tab closed.

## Shape

- `State` is plain data that can be saved as JSON.
- `tick(state, seconds)` is a pure function. Offline progress calls it with a long time.
- `Formulas` is one file with cost, output and prestige math.
- `Modifiers` are combined in one place and in a fixed order.
- `Save` has a version number and a migration for each step.

## Patterns that pay off

- **[Dirty Flag](https://gameprogrammingpatterns.com/dirty-flag.html)**: recompute totals when something was bought, not on every frame.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: generators, upgrades and achievements are tables.
- **[Observer](https://gameprogrammingpatterns.com/observer.html)**: the UI updates on change only.

## Keep in data files

Generators, upgrades, prestige tree, milestones.

## Test this first

One step of 8 hours and many small steps give nearly the same result. A simulated player reaches each milestone on time.

## Common mistake

Saves without a version. The first balance patch then breaks old players.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [The-Modding-Tree](https://github.com/Acamaeda/The-Modding-Tree) | Build a prestige tree game from data | JavaScript | See repo |
| [break_infinity.js](https://github.com/Patashu/break_infinity.js) | Numbers past the normal JavaScript limit | TypeScript | MIT |
| [break_eternity.js](https://github.com/Patashu/break_eternity.js) | Even larger numbers | TypeScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Evolve](https://github.com/pmotschmann/Evolve) | Deep browser incremental game | JavaScript | MPL-2.0 |
| [yet-another-idle-rpg](https://github.com/miktaew/yet-another-idle-rpg) | Idle RPG in JavaScript | JavaScript | MIT |
| [GodotProjectZero](https://github.com/TinyTakinTeller/GodotProjectZero) | Idle game made with Godot | GDScript | See repo |

[All game types](../README.md#pick-your-game-type)
