# Real-time strategy

Hundreds of units under orders, usually with several players in sync.

## Shape

- `Order` is the only way to change the world: move, attack, build.
- `Simulation` runs in fixed ticks and takes orders with a tick number.
- `UnitBrain` works through a queue of orders.
- `Pathing` is shared: flow fields or grouped requests.
- `FogOfWar` and selection belong to a player, not to the world.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: orders can be sent over the network, recorded and replayed.
- **[Game Loop](https://gameprogrammingpatterns.com/game-loop.html)**: lockstep needs fixed and identical ticks.
- **[Spatial Partition](https://gameprogrammingpatterns.com/spatial-partition.html)**: range checks for hundreds of units.
- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: units move, attack, gather and flee.

## Keep in data files

Units, weapons, tech tree, buildings, maps.

## Test this first

Replay a recorded match twice: the world checksum is equal at every tick.

## Common mistake

Floating point or unordered sets inside a lockstep simulation. Both can break sync between machines.

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [OpenRA](https://github.com/OpenRA/OpenRA) | Engine for classic RTS games in C# | C# | GPL-3.0 |
| [OpenFrontIO](https://github.com/openfrontio/OpenFrontIO) | Browser RTS in TypeScript | TypeScript | AGPL-3.0 |
| [Beyond-All-Reason](https://github.com/beyond-all-reason/Beyond-All-Reason) | Large RTS with game code in Lua | Lua | See repo |

[All game types](../README.md#pick-your-game-type)
