# Online multiplayer

Decide who owns the truth before writing any gameplay.

## How it fits together

```mermaid
flowchart TB
  ke["Buttons"]:::input
  cl["Client"]:::rules
  ss["Session"]:::rules
  sv["Server"]:::rules
  si["Simulation"]:::rules
  sn["Snapshot"]:::rules
  ot["Every screen"]:::screen
  ke -->|presses| cl
  cl -->|input| sv
  ss -->|who is in| sv
  sv -->|runs| si
  si -->|result| sn
  sn -->|sent to all| ot
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `Server` owns the world and checks every request.
- `Client` sends input, predicts its own player and corrects itself.
- `Snapshot` is the smallest state others need to see.
- `Session` covers lobby, join, leave and reconnect.
- `Simulation` is shared code that runs on both sides.

## Patterns that pay off

- **[Command](https://gameprogrammingpatterns.com/command.html)**: clients send intent, never results.
- **[Game Loop](https://gameprogrammingpatterns.com/game-loop.html)**: numbered ticks let both sides talk about the same moment.
- **[Dirty Flag](https://gameprogrammingpatterns.com/dirty-flag.html)**: send what changed.
- **[Event Queue](https://gameprogrammingpatterns.com/event-queue.html)**: messages are handled at a fixed point of the tick.

## Keep in data files

Tick rate, limits, match rules, regions.

## Test this first

Play with 150 ms delay and 5% packet loss from the first week.

## Common mistake

Adding multiplayer to a finished single player game.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [netfox](https://github.com/foxssake/netfox) | Multiplayer addons for Godot | GDScript | MIT |
| [colyseus](https://github.com/colyseus/colyseus) | Multiplayer framework for Node.js | TypeScript | MIT |
| [nakama](https://github.com/heroiclabs/nakama) | Game backend: matchmaking, leaderboards, chat | Go | Apache-2.0 |
| [boardgame.io](https://github.com/boardgameio/boardgame.io) | Turn-based multiplayer | TypeScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [com.unity.multiplayer.samples.coop](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop) | Unity co-op sample made for teaching | C# | See repo |

[All game types](../README.md#pick-your-game-type)
