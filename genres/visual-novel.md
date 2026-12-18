# Visual novel and dialogue

Writers must work without programmers, and any line must be a safe place to save.

## Shape

- `Script` files hold text and choices, written by the writer.
- `StoryRunner` steps through them and gives out lines, choices and commands.
- `Variables` are the only story state.
- `Stage` shows characters, backgrounds and sound when told to.
- `History` allows rollback.

## Patterns that pay off

- **[Bytecode](https://gameprogrammingpatterns.com/bytecode.html)**: a story language is a small interpreter; use one that exists.
- **[Command](https://gameprogrammingpatterns.com/command.html)**: show, hide and play are steps that can be skipped or replayed.
- **[Observer](https://gameprogrammingpatterns.com/observer.html)**: the game reacts to story variables.

## Keep in data files

All text, speakers, choices, translation tables.

## Test this first

Walk every branch automatically: no dead ends and no missing files.

## Common mistake

Dialogue written as if statements in code.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [renpy](https://github.com/renpy/renpy) | Complete visual novel engine | Ren'Py | See repo |
| [ink](https://github.com/inkle/ink) | Scripting language for interactive stories | C# | MIT |
| [YarnSpinner](https://github.com/YarnSpinnerTool/YarnSpinner) | Dialogue tool with an engine-agnostic core | C# | MIT |
| [dialogic](https://github.com/dialogic-godot/dialogic) | Dialogue and character editor for Godot | GDScript | MIT |
| [godot_dialogue_manager](https://github.com/nathanhoad/godot_dialogue_manager) | Nonlinear dialogue system for Godot | GDScript | MIT |

[All game types](../README.md#pick-your-game-type)
