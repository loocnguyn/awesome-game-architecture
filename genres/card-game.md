# Card game and deckbuilder

Cards break the rules, so the rules need places where they can be changed.

## Shape

- `Zones` (deck, hand, discard, exhaust) are lists of card ids.
- `Card` is data: cost, target, list of effects.
- `Effect` is a small set of verbs: damage, block, draw, apply status.
- `Resolver` runs effects from a queue, and lets statuses change or answer them.
- `RunState` holds map, relics, deck and gold between fights.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: each effect is a queued step, so reactions can slip in between.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: hundreds of cards from a few effects.
- **[Event Queue](https://gameprogrammingpatterns.com/event-queue.html)**: triggers like "when you draw" need a clear order.
- **[Bytecode](https://gameprogrammingpatterns.com/bytecode.html)**: useful only when designers need real logic in card data.

## Keep in data files

Cards, relics, enemies and their intents, map rules.

## Test this first

Every card can be played against a dummy without an error.

## Common mistake

A class per card from day one. Write effects first, and special code only for true exceptions.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Slay-The-Robot](https://github.com/DesirePathGames/Slay-The-Robot) | Framework for roguelike deckbuilders in Godot | GDScript | MIT |
| [deck_builder_tutorial](https://github.com/guladam/deck_builder_tutorial) | Deckbuilder tutorial project in Godot 4 | GDScript | MIT |
| [godot-card-game-framework](https://github.com/db0/godot-card-game-framework) | General card game framework for Godot | GDScript | AGPL-3.0 |
| [boardgame.io](https://github.com/boardgameio/boardgame.io) | State and multiplayer for turn-based games | TypeScript | MIT |

[All game types](../README.md#pick-your-game-type)
