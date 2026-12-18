# Visual novel and dialogue

Writers must work without programmers, and any line must be a safe place to save.

## How it fits together

```mermaid
flowchart TB
  sf["Script files"]:::data
  ch["Choice"]:::input
  sr["StoryRunner"]:::rules
  va["Variables"]:::rules
  st["Stage"]:::screen
  hi["History"]:::rules
  sf -->|text| sr
  ch -->|picks| sr
  sr -->|sets| va
  sr -->|commands| st
  sr -->|each line| hi
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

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
