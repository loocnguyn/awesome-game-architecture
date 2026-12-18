# Turn-based RPG

Battles are a rules engine. The screen only plays back what the rules decided.

## How it fits together

```mermaid
flowchart TB
  ch["Player choice"]:::input
  sk["Skill data"]:::data
  pa["Party and inventory"]:::rules
  ba["Battle"]:::rules
  bv["BattleView"]:::screen
  fx["Animation, numbers, sound"]:::screen
  ch -->|action| ba
  sk -->|effects| ba
  pa -->|units| ba
  ba -->|events| bv
  bv -->|one by one| fx
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Battle` is plain code: units, turn order, and `apply(action)` that returns a list of events.
- `BattleView` plays those events one by one: animation, number, sound.
- `Skill` is data: cost, target rule, list of effects.
- `Party`, `Inventory` and `Quests` live outside the battle and are what you save.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: a chosen skill is an object that can be queued, checked and replayed.
- **[Event Queue](https://gameprogrammingpatterns.com/event-queue.html)**: rules finish at once while the screen takes its time.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: skills, statuses and monsters are data.
- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: battle phases: choose, resolve, win, lose.

## Keep in data files

Skills, statuses, monsters, encounters, level curve, dialogue, quests.

## Test this first

Run a full battle without opening a window and check who wins.

## Common mistake

Damage is applied inside an animation callback. Skipping the animation then skips the damage.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [godot-open-rpg](https://github.com/gdquest-demos/godot-open-rpg) | Turn-based combat demo for Godot | GDScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [open-project-1](https://github.com/UnityTechnologies/open-project-1) | Unity adventure game built in the open (not turn-based, useful for its structure) | C# | Apache-2.0 |

[All game types](../README.md#pick-your-game-type)
