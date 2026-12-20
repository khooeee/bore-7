# Working on Bore 7

Bore 7 teaches players to invent useful materials by investigating what happened to a missing survey crew. Keep the science close to reality. Players should be able to explain why an experiment worked and use that insight on the next problem.

## Start a session

Read the [design principles](docs/design.md) and the notes for the area you are changing.

- For a chapter, clue or objective, check [story continuity](docs/story.md) for the playable ending, what the player knows and what remains open.
- For experiments, read the [model, sources and assumptions](README.md#what-the-game-models). The [play guide](README.md#play) uses the names players see.
- For visuals, see the [art references and prompts](art/README.md).

Use a separate worktree and branch from the latest default branch for each independent task. Leave other sessions' worktrees and branches alone. Check open pull requests for overlap before changing shared areas such as progression or saves. If your work depends on another session's change, link its pull request and describe the dependency in yours.

## Where to look

| Area | Files |
| --- | --- |
| Planned chapters beyond Night one (spoilers) | [Story](docs/story.md#planned-story-beyond-night-one), [puzzles and hints](docs/puzzles.md), [experiment models and sources](docs/specimens.md) |
| Offline entry point and script order | `index.html` |
| Scene rendering, input, focus, saving | `game.js` |
| Progression, specimen selection, batch history, save validation | `mission.js` |
| Kiln, material properties, panel limits, feedback | `glass.js` |
| Workbench, specimen drawings, reading tooltips | `bench.js`, `microscope.js`, `readout.js` |
| Graphic novel prologue | `prologue.js`, `prologue.css`, `art/` |
| Field, receiver, ending, journal and batch comparison | `story.js` |
| Base styles and field | `game.css` |
| Workbench layout and microscope | `workbench.css` |
| Instrument panels, receiver and journal | `instruments.css` |
| Illustrations, icons and sound | `art/`, `icons.js`, `audio.js` |

Keep `index.html` playable directly from disk. It loads classic scripts in dependency order. No install, server or build is needed.

Keep the game playable without storage. Preserve existing progress under `under-the-ice.night-one.v1`. Saves contain recipes. On reload the game recalculates properties and validates the installed panel. Changing the model or valid settings can silently restart a night. Test a previously successful save when changing those rules.

## Finish a session

Run `node --test` from the repo root and the [static check](README.md#checks-and-credits) when TypeScript is installed. The suites in `test/` cover the kiln settings, mission and save behavior, and microscope explanations.

- Update the relevant guide in the same pull request when a decision, clue, player interaction or scientific assumption changes. Update the map above when adding, moving or renaming a feature area.
- Keep proposals and work in progress in the pull request. Explain what changed for the player, why, and what remains unresolved.
- If another change lands in the same area, reread the affected guidance and check the combined behavior.
