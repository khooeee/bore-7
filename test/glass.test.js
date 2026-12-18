const test = require('node:test');
const assert = require('node:assert/strict');
const glass = require('../glass.js');

const trial = (carbonate, temperature = 800, hold = 5) => glass.fire({ carbonate, temperature, hold });

test('without a gas source the control matches solid glass', () => {
  assert.deepEqual(trial(0), glass.solid);
  assert.equal(glass.solid.loss, 2000);
  assert.equal(glass.solid.porosity, 0);
  assert.equal(glass.solid.fits, false);
});

test('reference tile represents the reported low-density insulating regime', () => {
  const tile = glass.found;
  assert.equal(tile.density, 160);
  assert.ok(tile.conductivity >= 0.0375 && tile.conductivity <= 0.0562);
  assert.equal(tile.loss, 94);
  assert.equal(tile.fits, true);
  assert.equal(glass.limit, glass.power - glass.radio);
});

test('expansion competes with crushing, then coarsening and collapse', () => {
  const cool = trial(0.8, 760);
  const stable = trial(0.8);
  const fragile = trial(1, 820);
  const collapsed = trial(0.8, 800, 20);
  assert.ok(cool.loss > glass.limit && cool.holds);
  assert.ok(stable.fits && stable.porosity > cool.porosity);
  assert.ok(fragile.loss < stable.loss && !fragile.holds && !fragile.fits);
  assert.ok(collapsed.diameter > stable.diameter && collapsed.loss > stable.loss);
  assert.ok(!collapsed.fits);
});

test('shorter, hotter holds and longer, cooler holds can both work', () => {
  assert.ok(trial(0.8, 820, 3).fits);
  assert.ok(trial(0.8, 780, 10).fits);
});

test('all control combinations are finite and judged by panel performance', () => {
  const doses = new Set();
  for (let tenth = 0; tenth <= 20; tenth++) {
    for (let temperature = 740; temperature <= 880; temperature += 10) {
      for (let hold = 2; hold <= 20; hold++) {
        const recipe = { carbonate: tenth / 10, temperature, hold };
        assert.ok(glass.valid(recipe));
        const sample = glass.fire(recipe);
        assert.ok(sample.porosity >= 0 && sample.porosity < 1);
        assert.ok(sample.density > 0 && sample.density <= 2500);
        assert.ok(sample.diameter >= 0 && sample.diameter < 8);
        assert.ok(sample.conductivity > 0 && sample.conductivity <= 1);
        assert.equal(sample.loss, Math.round(2000 * sample.conductivity));
        assert.equal(sample.fits, sample.holds && glass.power - sample.loss >= glass.radio);
        assert.ok(glass.explain(recipe, sample).length > 0);
        if (sample.fits) doses.add(recipe.carbonate);
      }
    }
  }
  assert.ok(doses.size >= 3);
});
