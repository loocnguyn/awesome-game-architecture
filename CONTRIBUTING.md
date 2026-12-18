# Contributing

- Link to the original repo. Say what it is in one short line.
- Templates should run with a current engine version. Games should be playable and have code worth reading.
- Fill in the license column. Write "None stated, read only" when there is no license.
- For a new game type, copy the headings of a page in `genres/`, add a row to the table in README.md, and add the page to
  `skills/game-architecture/SKILL.md`.
- The website is built from these files, so there is nothing to copy. `node tools/build.mjs` checks every page and writes
  `dist/`. A new game type also needs a screenshot in `site/shots/` (720 x 405, webp) from a game with a license that
  allows it, and its credit in `site/shots/credits.json`.
- In a diagram, each arrow goes from one row to the next. The build says which arrow does not.
- Keep advice specific: name the problem before the pattern.
- Plain English, short sentences. Commits use Conventional Commits.
