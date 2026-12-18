# Real-time strategy

Hundreds of units under orders, usually with several players in sync.

## How it fits together

```mermaid
flowchart TB
  pl["Player"]:::input
  ai["Computer player"]:::rules
  or["Order"]:::rules
  si["Simulation"]:::rules
  ub["UnitBrain"]:::rules
  fo["FogOfWar"]:::rules
  pa["Pathing"]:::rules
  sc["Screen"]:::screen
  pl -->|clicks| or
  ai -->|decides| or
  or -->|with tick| si
  si -->|orders| ub
  si -->|sight| fo
  ub -->|route| pa
  fo -->|visible| sc
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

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
