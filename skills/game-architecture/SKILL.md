---
name: game-architecture
description: Plan the code structure of a game by its type (platformer, shooter, roguelike, RPG, tactics, tower defense, RTS, idle, card game, puzzle, city builder, voxel, visual novel, FPS, racing, fighting, multiplayer). Use when starting a game, when game code has become hard to change, or when the user asks which pattern or architecture fits their game.
---

# Game architecture

## Steps

1. Find the game type, the engine, and whether it is online. Ask if the code and the request do not show it.
2. Read only the page for that type from the list below. For a mix, read the hardest part first, two pages at most.
3. If code exists, read it before proposing anything. Keep what works, and move in small steps that leave the game running.
4. Propose the modules, who owns which value, the data files, and the first test. Use a pattern only when you can name the
   problem it solves in this game. A prototype needs less structure than the page shows.
5. Keep rules free of engine code, seed randomness, use fixed steps for rules, and put a version in saves.
6. Write the "Test this first" check of the page before adding content.
7. Check the license column before copying code from a linked repo. No license means read only.

## Pages

- Platformer: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/platformer.md
- Top-down shooter: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/top-down-shooter.md
- Survivors-like: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/survivors-like.md
- Roguelike: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/roguelike.md
- Turn-based RPG: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/turn-based-rpg.md
- Tactics and grid strategy: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/tactics.md
- Tower defense: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/tower-defense.md
- Real-time strategy: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/rts.md
- Idle and incremental: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/idle.md
- Card game and deckbuilder: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/card-game.md
- Puzzle and match-3: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/puzzle-match-3.md
- City builder and factory: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/city-builder-factory.md
- Voxel and survival sandbox: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/voxel-survival.md
- Visual novel and dialogue: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/visual-novel.md
- First-person shooter: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/fps.md
- Racing: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/racing.md
- Fighting game: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/fighting.md
- Online multiplayer: https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main/genres/online-multiplayer.md
