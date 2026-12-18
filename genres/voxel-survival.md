# Voxel and survival sandbox

A world too big for memory, made of chunks that load, change and save.

## Shape

- `ChunkStore` loads, generates, saves and drops chunks around players.
- `Mesher` turns chunk data into geometry on worker threads.
- `Registry` lists blocks, items and recipes by id.
- `Inventory` and `Crafting` are plain data and rules.
- `Server` owns the world, also in single player.

## Patterns that pay off

- **[Flyweight](https://gameprogrammingpatterns.com/flyweight.html)**: a block is a small id that points to shared data.
- **[Dirty Flag](https://gameprogrammingpatterns.com/dirty-flag.html)**: rebuild only the meshes of changed chunks.
- **[Double Buffer](https://gameprogrammingpatterns.com/double-buffer.html)**: show the old mesh until the new one is ready.
- **[Type Object](https://gameprogrammingpatterns.com/type-object.html)**: mods and content add entries to the registry.

## Keep in data files

Blocks, items, recipes, biomes, loot.

## Test this first

The same seed gives the same chunk, whatever order chunks load in.

## Common mistake

One object per block.

## Start from

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [luanti](https://github.com/luanti-org/luanti) | Voxel game platform with easy modding | C++ | See repo |

## Read the code of

| Repo | What it is | Language | License |
| --- | --- | --- | --- |
| [Cubyz](https://github.com/PixelGuys/Cubyz) | Voxel sandbox with a long view distance | Zig | GPL-3.0 |

[All game types](../README.md#pick-your-game-type)
