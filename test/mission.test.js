const test = require('node:test');
const assert = require('node:assert/strict');
const mission = require('../mission.js');

function bench() {
  return { ...mission.start(), place: 'bench' };
}

test('a new game opens with the farewell and saves resume on either prologue page', () => {
  assert.equal(mission.start().place, 'memory');
  for (const place of ['memory', 'descent']) {
    const saved = { ...mission.start(), place, muted: true };
    const loaded = mission.restore(JSON.parse(JSON.stringify(saved)));
    assert.ok(mission.inPrologue(loaded));
    assert.deepEqual(loaded, saved);
  }
});

test('existing field and lab saves bypass the prologue', () => {
  for (const place of ['field', 'bench']) {
    const saved = { ...mission.start(), place };
    if (place === 'bench') mission.fire(saved);
    const loaded = mission.restore(JSON.parse(JSON.stringify(saved)));
    assert.equal(mission.inPrologue(loaded), false);
    assert.deepEqual(loaded, saved);
  }
});

test('switching specimens keeps the active tool and any kiln edits', () => {
  for (const tool of ['scope', 'heat', 'kiln']) {
    const s = bench();
    mission.fire(s);
    mission.useTool(s, tool);
    if (tool === 'kiln') s.draft.temperature = 820;
    for (const id of ['solid', 'found', 0]) {
      mission.selectSample(s, id);
      assert.equal(s.selected, id);
      assert.equal(s.tool, tool);
      if (tool === 'kiln') assert.equal(s.draft.temperature, 820);
    }
    assert.equal(s.batches[0].tested, tool === 'heat');
  }
});

test('selecting an untested batch in Heat test runs the test immediately', () => {
  const s = bench();
  s.draft = { carbonate: 0.8, temperature: 800, hold: 5 };
  mission.fire(s);
  mission.selectSample(s, 'solid');
  mission.useTool(s, 'heat');
  assert.equal(s.batches[0].tested, false);
  mission.selectSample(s, 0);
  assert.ok(mission.canFit(s));
});

test('the recovered fragment, failed trials and untested batches cannot repair the cabin', () => {
  const s = bench();
  mission.useTool(s, 'heat');
  assert.ok(s.compared && mission.specimen(s).fits);
  mission.install(s);
  assert.equal(s.installed, null);

  mission.fire(s);
  mission.useTool(s, 'heat');
  mission.install(s);
  assert.equal(s.installed, null);
  assert.equal(s.batches[0].tested, true);

  s.draft = { carbonate: 0.8, temperature: 800, hold: 5 };
  mission.fire(s);
  assert.equal(s.tool, 'scope');
  assert.ok(mission.specimen(s).fits);
  mission.install(s);
  assert.equal(s.place, 'bench');
  assert.equal(mission.listen(s, mission.frequency), false);
});

test('the first batch can be revisited, tested, installed and heard after reloading', () => {
  const s = bench();
  s.draft = { carbonate: 0.8, temperature: 800, hold: 5 };
  mission.fire(s);
  s.draft.hold = 20;
  mission.fire(s);
  mission.useTool(s, 'heat');
  assert.equal(s.batches[0].recipe.hold, 5);
  assert.equal(s.batches[0].tested, false);
  s.selected = 0;
  mission.useTool(s, 'heat');
  mission.install(s);
  assert.equal(s.installed, 0);
  assert.equal(s.place, 'radio');

  const loaded = mission.restore(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(loaded, s);
  assert.equal(mission.listen(loaded, mission.frequency - 1), false);
  assert.equal(mission.listen(loaded, mission.frequency), true);
  assert.equal(loaded.place, 'signal');
  assert.equal(loaded.heard, true);
  assert.deepEqual(mission.restore(loaded), loaded);
});

test('restore rejects dangling references, altered recipes and unearned endings', () => {
  const s = bench();
  mission.fire(s);
  for (const broken of [
    null, {}, { ...s, selected: -1 }, { ...s, selected: '0' }, { ...s, batches: [] },
    { ...s, draft: { ...s.draft, hold: 2.1 } }, { ...s, draft: { ...s.draft, temperature: 2000 } },
    { ...s, batches: [null] }, { ...s, installed: 0, place: 'signal' }, { ...s, place: 'radio' },
    { ...s, place: 'descent' }
  ]) assert.deepEqual(mission.restore(broken), mission.start());
});
