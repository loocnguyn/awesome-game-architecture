# First-person shooter

Crisp input, and a clear line between what the player sees and what the game decides.

## How it fits together

```mermaid
flowchart TB
  mk["Mouse and keys"]:::input
  se["AiSenses"]:::rules
  pc["PlayerController"]:::rules
  br["AiBrain"]:::rules
  ws["WeaponState"]:::rules
  vm["ViewModel"]:::screen
  hs["HitScan or Projectile"]:::rules
  de["DamageEvent"]:::rules
  mk -->|look, move| pc
  se -->|sees| br
  pc -->|fire| ws
  br -->|fire| ws
  ws -->|recoil| vm
  ws -->|shot| hs
  hs -->|hit| de
  classDef input fill:#2f6fb5,stroke:#9cc9f5,color:#fff
  classDef rules fill:#ffcd4a,stroke:#8a6100,color:#1b1300
  classDef data fill:#6b3fd1,stroke:#c9b3ff,color:#fff
  classDef screen fill:#2a7f55,stroke:#95e0b8,color:#fff
```

Blue is what the player does, yellow is rules, purple is data files, green is the screen.

## What each part does

- `PlayerController` handles look every frame and movement in fixed steps.
- `WeaponState` runs equip, ready, fire and reload.
- `HitScan` and `Projectile` create a `DamageEvent`.
- `ViewModel` (arms, recoil, muzzle flash) only listens.
- `AiSenses` sees and hears; `AiBrain` decides.

## Patterns that pay off

- **[State Machine](https://gameprogrammingpatterns.com/state.html)**: weapons and enemies.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: weapons are data with one shared implementation.
- **[Component](https://gameprogrammingpatterns.com/component.html)**: health, team and hurtbox work on players, enemies and barrels.
- **[Observer](https://gameprogrammingpatterns.com/observer.html)**: HUD, sound and effects react to damage events.

## Keep in data files

Weapons, recoil patterns, damage by body part, enemy types, spawns.

## Test this first

Reload cancel, empty magazine and weapon switch, run as a list of state changes.

## Common mistake

Shots start from the animated gun model. Use the camera and the weapon data.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Starter-Kit-FPS](https://github.com/KenneyNL/Starter-Kit-FPS) | Small FPS starter for Godot | GDScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [chocolate-doom](https://github.com/chocolate-doom/chocolate-doom) | Minimalist, historically accurate Doom port | C | GPL-2.0 |
| [Quake-III-Arena](https://github.com/id-Software/Quake-III-Arena) | Client, server and game rules in separate modules | C | GPL-2.0 |

[All game types](../README.md#pick-your-game-type)
