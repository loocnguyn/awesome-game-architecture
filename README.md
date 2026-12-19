# Awesome Game Architecture

How to structure a game, by game type. Pick what you are making and get a sensible set of modules, the patterns that pay
off and why, what belongs in data files, what to test first, templates to start from, and open source games to read.

**[Open the website](https://awesome-game-architecture.vercel.app)**: same content, easier to browse.

[![The website: 18 game types, each with a screenshot](docs/screenshot.jpg)](https://awesome-game-architecture.vercel.app)

## Pick your game type

| Game type | In one line | Main patterns |
| --- | --- | --- |
| [Platformer](genres/platformer.md) | Movement feel is the game. Keep it in one place, with every number tunable. | State Machine, Component, Game Loop |
| [Top-down shooter](genres/top-down-shooter.md) | Many short lived bullets and enemies, and weapons that must be easy to add. | Object Pool, Type Object, Observer |
| [Survivors-like](genres/survivors-like.md) | Hundreds or thousands of simple enemies, and upgrades that multiply each other. | Data Locality, Spatial Partition, Object Pool |
| [Roguelike](genres/roguelike.md) | Generated levels, permanent death and many rules that interact. | Command, Component, Type Object |
| [Turn-based RPG](genres/turn-based-rpg.md) | Battles are a rules engine. The screen only plays back what the rules decided. | Command, Event Queue, Type Object |
| [Tactics and grid strategy](genres/tactics.md) | The board is data. Movement range, AI and undo all read the same board. | Command, State Machine, Flyweight |
| [Tower defense](genres/tower-defense.md) | Waves, paths and towers, where balance matters more than code. | Type Object, Object Pool, Spatial Partition |
| [Real-time strategy](genres/rts.md) | Hundreds of units under orders, usually with several players in sync. | Command, Game Loop, Spatial Partition |
| [Idle and incremental](genres/idle.md) | An economy simulation that must be right after eight hours with the tab closed. | Dirty Flag, Type Object, Observer |
| [Card game and deckbuilder](genres/card-game.md) | Cards break the rules, so the rules need places where they can be changed. | Command, Type Object, Event Queue |
| [Puzzle and match-3](genres/puzzle-match-3.md) | A small board with exact rules. The animation is the hard part. | Command, Event Queue, Object Pool |
| [City builder and factory](genres/city-builder-factory.md) | Thousands of buildings that rarely change, and flows that always do. | Dirty Flag, Flyweight, Type Object |
| [Voxel and survival sandbox](genres/voxel-survival.md) | A world too big for memory, made of chunks that load, change and save. | Flyweight, Dirty Flag, Double Buffer |
| [Visual novel and dialogue](genres/visual-novel.md) | Writers must work without programmers, and any line must be a safe place to save. | Bytecode, Command, Observer |
| [First-person shooter](genres/fps.md) | Crisp input, and a clear line between what the player sees and what the game decides. | State Machine, Type Object, Component |
| [Racing](genres/racing.md) | The car model is the game. Everything else watches it. | Component, Type Object, State Machine |
| [Fighting game](genres/fighting.md) | Every frame counts, and online play needs rollback from the first day. | State Machine, Type Object, Command |
| [Online multiplayer](genres/online-multiplayer.md) | Decide who owns the truth before writing any gameplay. | Command, Game Loop, Dirty Flag |

Making a mix? Take the page of the part that is hardest, usually the one with the most objects or the most rules.

## Rules that fit almost every game

1. **Split rules from the screen.** Rules are plain code that runs without the engine. The screen shows the result.
2. **Put content in data.** Monsters, items, levels and prices are files. Adding one should not need new code.
3. **One owner per value.** Only one module changes gold, health or position. Others ask, or listen.
4. **Use fixed steps for rules.** Draw as often as you like.
5. **Seed your randomness.** Give each system its own stream, so bugs can be repeated.
6. **Version your saves.** Write the version into the first save you ever make.
7. **Call down, send events up.** The shop button does not know the shop. It says it was pressed, and the shop listens.
8. **Wait for the second use.** Make code reusable when a second game or feature needs it, not before.

### A folder layout to start with

```
game/
  core/       rules, no engine code, covered by tests
  data/       monsters, items, levels, balance
  view/       sprites, animation, sound, camera, UI
  platform/   input, save files, network, ads, store
  main        creates everything and connects it
```

`core` never imports `view` or `platform`. That one rule is what lets you test, port and reuse the code.

### Modules worth carrying to the next game

Save with migration, seeded random, event bus, object pool, state machine, stat modifiers, audio manager, settings menu,
scene loader, and text tables for translation.

## Problem to pattern

| Problem | Pattern |
| --- | --- |
| Too many `if` flags for what a character may do | [State Machine](https://gameprogrammingpatterns.com/state.html) |
| A new monster or item needs a new class | [Type Object](https://gameprogrammingpatterns.com/type-object.html) |
| Deep class trees that no longer fit | [Component](https://gameprogrammingpatterns.com/component.html) |
| Frame spikes when things spawn | [Object Pool](https://gameprogrammingpatterns.com/object-pool.html) |
| Everything calls everything | [Observer](https://gameprogrammingpatterns.com/observer.html) |
| Things happen in the wrong order | [Event Queue](https://gameprogrammingpatterns.com/event-queue.html) |
| Undo, replay, AI or network input | [Command](https://gameprogrammingpatterns.com/command.html) |
| Collision or range checks are slow | [Spatial Partition](https://gameprogrammingpatterns.com/spatial-partition.html) |
| Thousands of objects update slowly | [Data Locality](https://gameprogrammingpatterns.com/data-locality.html) |
| The same value is computed every frame | [Dirty Flag](https://gameprogrammingpatterns.com/dirty-flag.html) |
| The game runs faster on a faster screen | [Game Loop](https://gameprogrammingpatterns.com/game-loop.html) |
| Thousands of copies eat memory | [Flyweight](https://gameprogrammingpatterns.com/flyweight.html) |

Links go to the free web version of *Game Programming Patterns* by Robert Nystrom.

## Learn the patterns

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [game-programming-patterns](https://github.com/munificent/game-programming-patterns) | Source of the book, free at gameprogrammingpatterns.com | HTML | See repo |
| [godot-design-patterns](https://github.com/gdquest-demos/godot-design-patterns) | Patterns in GDScript | GDScript | See repo |
| [Unity-Programming-Patterns](https://github.com/Habrador/Unity-Programming-Patterns) | Patterns in Unity with notes on when to use each | C# | MIT |
| [game-programming-patterns-demo](https://github.com/Unity-Technologies/game-programming-patterns-demo) | Small official Unity demos | C# | None stated, read only |
| [Unity-Design-Pattern](https://github.com/QianMo/Unity-Design-Pattern) | Classic and game patterns in Unity | C# | None stated, read only |
| [PaddleGameSO](https://github.com/UnityTechnologies/PaddleGameSO) | Architecture with ScriptableObjects | C# | None stated, read only |
| [ecs-faq](https://github.com/SanderMertens/ecs-faq) | Entity component systems explained | - | None stated, read only |
| [data-oriented-design](https://github.com/dbartolini/data-oriented-design) | Reading list for data-oriented design | - | None stated, read only |

## Start a project

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [GameDemo](https://github.com/chickensoft-games/GameDemo) | Fully tested 3D game in Godot and C# | C# | MIT |
| [GodotGame](https://github.com/chickensoft-games/GodotGame) | Godot C# template with tests and CI | C# | MIT |
| [Godot-Game-Template](https://github.com/Maaack/Godot-Game-Template) | Menus, options, pause, credits and scene loading | GDScript | MIT |
| [godot-game-template](https://github.com/crystal-bit/godot-game-template) | General Godot template | GDScript | MIT |
| [godot-demo-projects](https://github.com/godotengine/godot-demo-projects) | Official Godot demos | GDScript | MIT |
| [GameWork-Foundation](https://github.com/FronkonGames/GameWork-Foundation) | Unity helpers that fit any architecture | C# | MIT |
| [GameWork-Core](https://github.com/FronkonGames/GameWork-Core) | Small Unity framework with dependency injection and events | C# | MIT |
| [template-vite-ts](https://github.com/phaserjs/template-vite-ts) | Phaser web game with TypeScript | TypeScript | MIT |

## Building blocks

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [xstate](https://github.com/statelyai/xstate) | State machines for JavaScript and TypeScript | TypeScript | MIT |
| [UniState](https://github.com/bazyleu/UniState) | State machines for Unity | C# | MIT |
| [LogicBlocks](https://github.com/chickensoft-games/LogicBlocks) | State machines for C# | C# | MIT |
| [limboai](https://github.com/limbonaut/limboai) | Behavior trees and state machines for Godot 4 | C++ | MIT |
| [beehave](https://github.com/bitbrain/beehave) | Behavior trees for Godot | GDScript | MIT |
| [entt](https://github.com/skypjack/entt) | ECS for C++ | C++ | MIT |
| [flecs](https://github.com/SanderMertens/flecs) | ECS for C and C++ | C | See repo |
| [bevy](https://github.com/bevyengine/bevy) | Data-driven Rust engine built on ECS | Rust | Apache-2.0 |
| [bitECS](https://github.com/NateTheGreatt/bitECS) | ECS for TypeScript | TypeScript | MPL-2.0 |
| [miniplex](https://github.com/hmans/miniplex) | Entity manager for TypeScript | TypeScript | MIT |
| [jecs](https://github.com/Ukendio/jecs) | ECS for Luau (Roblox) | Luau | MIT |
| [RbxUtil](https://github.com/Sleitnick/RbxUtil) | Utility modules for Roblox | Luau | MIT |
| [WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) | Level generation from a single example | C# | See repo |

## Use it with an AI agent

Paste this into Claude Code, Cursor or another agent:

```
Read https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/skills/game-architecture/SKILL.md
and follow it to plan the structure of my game before writing code.
```

Claude Code users can copy [skills/game-architecture](skills/game-architecture) into `~/.claude/skills/`.

Need art and sound too? See [Awesome Free Game Assets](https://github.com/loocnguyn/awesome-free-game-assets) and [Awesome Free Game Sounds](https://github.com/loocnguyn/awesome-free-game-sounds).

## About the license column

"None stated, read only" means GitHub shows no license, so learn from the code but do not copy it. If you copy GPL or AGPL
code into a game you release, the game has to follow that license too. "See repo" means the license is mixed or unusual.

## Contributing

Know a better template, or a game with code worth reading? Open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).
