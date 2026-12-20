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

The panel dimensions and power limits belong to the story. The heater and radio share 200 W after other loads. The radio needs 80 W. The clamps apply 0.8 MPa. To repair the shelter you must test your own batch and satisfy both constraints. Several firing schedules work.

The heat test uses steady conduction through a uniform slab. For thermal conductivity `k` in W/(m·K), the loss is `k × 2 m² × 40 K / 0.04 m`. The game rounds conductivity to 0.001 W/(m·K) before calculating watts so the readings agree. It ignores joints, surface resistances, warm-up and variation in conductivity with temperature.

Heating limestone with finely ground soda-lime glass can release CO₂ while the grains fuse. Gas expands the soft glass. The timing matters because gas can escape before sealing, and prolonged heating can let bubbles merge. This behavior and the order of magnitude of the reference density and crushing strength follow the University of Utah report [Foam Glass Insulation From Waste Glass, section VI](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=910170WM.TXT). [König and colleagues](https://vbn.aau.dk/en/publications/influence-of-the-glass-calcium-carbonate-mixtures-characteristics/) studied the effects of preparation, concentration, temperature and time in a different glass.

The recovered tile is a fictional example at 160 kg/m³ and 0.047 W/(m·K). These values fall within the experimental ranges for [low-density closed-pore samples](https://www.sciencedirect.com/science/article/abs/pii/S0022309316305791). The specific pair is simulated.

## Where the estimates begin

The kiln estimates an upper gas volume from the carbonate dose using the ideal gas law at 1 bar. An illustrative temperature and time curve sets how much is retained. Excess gas or heat causes coarsening and collapse. The model uses a nominal solid density of 2,500 kg/m³. For solid volume fraction `s` and a damage factor `d` between 0 and 1, the game estimates

- conductivity in W/(m·K) as `0.020 + 0.98 × s^1.3 + 0.025 × d`
- crushing strength in MPa as `55 × s^1.5 × (1 − 0.88 × d)`

These curves demonstrate the tradeoff between insulation and load capacity. The kinetic constants, strength, heat transfer through the foam and pore sizes are teaching estimates. The microscope draws a schematic section. The game skips milling, thermal gradients, annealing, manufacturing scale and the energy cost of the kiln. Real powders require independent process measurements and testing.

## Checks and credits

For work on the game, start with the [project guide](AGENTS.md). It links to the design principles, story continuity and code map. The [puzzles](docs/puzzles.md) and [experiment notes](docs/specimens.md) beyond Night one contain spoilers and describe planned chapters only.

Run `node --test` here to check the material model and mission progression. The tests cover the full control grid. There is no build step. For an optional static check with TypeScript installed, run `tsc --allowJs --checkJs --strict false --noEmit --target es2022 --lib es2022,dom,dom.iterable *.js browser.d.ts`.

Created with Codex (GPT-6) and the built-in image generator. See [art notes](art/README.md) for the illustration prompts, prologue artwork and font licenses. The microscope, signal display and sounds are generated in the browser.
