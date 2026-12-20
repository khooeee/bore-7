# Bore 7

You were eight when your father’s survey crew drilled into a frozen moon in search of an ocean. They vanished at the seventh borehole. Twenty years later, you’ve come to find his survey logs. Investigate the equipment they left behind and invent materials to follow their trail.

## Night one · Under the Ice

Your damaged lander can keep the cabin warm or run the radio. Study a tile from the abandoned station and make an insulating panel that lets you do both.

## Play

Open [index.html](index.html) in a modern browser. The game runs offline without a build step or dependencies. Use the mouse, touch, or Tab and Enter. Arrow keys adjust a focused slider. Sound is optional.

- **Prologue** — A new game opens with two pages of illustrated panels. Choose **Turn page**, then **Open my eyes** to enter the field, or **Skip intro** on either page. Saved games resume where you left off.
- **Field** — Inspect the wreck, the antenna and the damaged wall. Take a tile back to the lab.
- **Microscope** — Select a specimen, then click the lens to change magnification. Compare the density and the fraction of the volume occupied by pores.
- **Heat test** — Compare heat flow through equal panels and see whether a second specimen survives clamping.
- **Kiln** — Adjust the mix and firing schedule. Try changing one setting per experiment.
- **Journal** — Compare two tested batches or select any past batch to study it and reuse its settings. The journal also explains the experiments. Choose **Restart game** and confirm to clear all progress and saved batches.

Progress stays in this browser when local storage is available. Some browsers restrict storage for local files. The journal shows whether the save worked.

## What the game models

The [foam glass appendix](STORY.md#foam-glass) explains the playable kiln, heat loss and clamping tests, with sources and limits. The full [story and puzzle book](STORY.md) contains spoilers for both endings. Chapters after Night one are planned.

## Checks and credits

For work on the game, start with the [project guide](AGENTS.md).

Run `node --test` here to check the material model and mission progression. The tests cover the full control grid. There is no build step. For an optional static check with TypeScript installed, run `tsc --allowJs --checkJs --strict false --noEmit --target es2022 --lib es2022,dom,dom.iterable *.js browser.d.ts`.

Created with Codex (GPT-6) and the built-in image generator. See [art notes](art/README.md) for the illustration prompts, prologue artwork and font licenses. The microscope, signal display and sounds are generated in the browser.
