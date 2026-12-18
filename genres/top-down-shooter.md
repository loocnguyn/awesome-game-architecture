# Top-down shooter

Many short lived bullets and enemies, and weapons that must be easy to add.

## Shape

- `Weapon` reads a weapon definition and asks `ProjectileSystem` for bullets.
- `ProjectileSystem` owns every bullet in a pool and checks hits in one pass.
- `Health` receives damage and raises `damaged` and `died`. Score, sound and drops listen.
- `EnemyBrain` chooses an action; the same motor moves enemies and the player.

## Patterns that pay off

- **[Object Pool](https://gameprogrammingpatterns.com/object-pool.html)**: creating and freeing bullets can cause frame spikes.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: a new gun is a data entry, not a class.
- **[Observer](https://gameprogrammingpatterns.com/observer.html)**: a death can trigger loot, sound and score without the enemy knowing them.

## Keep in data files

Weapons, bullets, enemies, waves, drop tables.

## Test this first

A weapon with 5 shots per second fires 50 times in 10 simulated seconds at any frame rate.

## Common mistake

Each bullet checks every enemy. Use collision layers or a grid.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Godot-GameTemplate](https://github.com/nezvers/Godot-GameTemplate) | Top-down shooter template for Godot | GDScript | MIT |
| [godot-2d-topdown-template](https://github.com/stesproject/godot-2d-topdown-template) | General top-down template for Godot 4 | GDScript | MIT |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Hypersomnia](https://github.com/TeamHypersomnia/Hypersomnia) | Multiplayer top-down shooter in C++ built from scratch | C++ | AGPL-3.0 |

[All game types](../README.md#pick-your-game-type)
