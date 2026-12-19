const test = require('node:test');
const assert = require('node:assert/strict');
const glass = require('../glass.js');
const readout = require('../readout.js');

test('each microscope value points to its own explanation for the selected batch', () => {
  const batch = glass.fire({ carbonate: 0.9, temperature: 750, hold: 13 });
  const html = readout.render(batch);
  assert.match(html, /aria-describedby="density-tip">212 kg\/m³<\/button>/);
  assert.match(html, /role="tooltip" id="density-tip">.*cubic metre.*212 kg\./);
  assert.match(html, /aria-describedby="porosity-tip">91\.5% pores<\/button>/);
  assert.match(html, /role="tooltip" id="porosity-tip">.*91\.5%.*volume.*8\.5% is solid glass/);
});

test('the reference tile and solid glass get different readings and explanations', () => {
  const found = readout.render(glass.found);
  assert.match(found, /about 160 kg/);
  assert.match(found, /93\.6%.*volume.*6\.4% is solid glass/);
  const solid = readout.render(glass.solid);
  assert.match(solid, /about 2500 kg/);
  assert.match(solid, /0\.0% pores/);
  assert.match(solid, /no gas pockets/);
});

test('both tooltips explain the insulation benefit and the strength tradeoff', () => {
  for (const sample of [glass.solid, glass.found]) {
    const html = readout.render(sample);
    assert.match(html, /id="density-tip">.*Lower density.*conduct heat.*clamps can crush/);
    assert.match(html, /id="porosity-tip">.*Higher porosity.*insulation.*weaken the walls/);
  }
});
