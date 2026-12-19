// Saved progress contains kiln settings, not calculated answers.
const Mission = ((glass) => {
  const startingMix = { carbonate: 0.5, temperature: 760, hold: 5 };
  const tools = ['scope', 'heat', 'kiln'];
  const places = ['memory', 'descent', 'field', 'bench', 'radio', 'signal'];

  function start() {
    return {
      place: 'memory', tool: 'scope', selected: /** @type {string | number} */ ('found'),
      draft: { ...startingMix },
      batches: [], installed: null, compared: false, heard: false, muted: false
    };
  }

  function restore(data) {
    const batch = i => Number.isInteger(i) && i >= 0 && i < data.batches.length;
    if (!places.includes(data?.place) || !tools.includes(data.tool)
        || !Array.isArray(data.batches) || !glass.valid(data.draft)
        || !data.batches.every(item => glass.valid(item?.recipe) && typeof item.tested === 'boolean')
        || (!['solid', 'found'].includes(data.selected) && !batch(data.selected))) return start();
    if (inPrologue(data) && (data.batches.length || data.installed !== null)) return start();
    if (data.installed !== null) {
      if (!batch(data.installed) || !canFit(data, data.installed)) return start();
    } else if (data.place === 'radio' || data.place === 'signal' || data.heard) return start();
    return data;
  }

  function inPrologue(state) {
    return state.place === 'memory' || state.place === 'descent';
  }

  function specimen(state, id = state.selected) {
    if (id === 'solid') return { name: 'My glass', recipe: null, tested: false, ...glass.solid };
    if (id === 'found') return { name: 'Recovered tile', recipe: null, tested: false, ...glass.found };
    const { recipe, tested } = state.batches[id];
    return { name: 'Batch ' + (id + 1), recipe, tested, ...glass.fire(recipe) };
  }

  function canFit(state, id = state.selected) {
    const sample = specimen(state, id);
    return !!sample.tested && sample.fits;
  }

  function useTool(state, tool) {
    state.tool = tool;
    if (tool === 'heat') {
      state.compared = true;
      if (Number.isInteger(state.selected)) state.batches[state.selected].tested = true;
    }
  }

  function selectSample(state, id) {
    state.selected = id;
    if (Number.isInteger(id) && state.tool !== 'kiln') {
      state.draft = { ...state.batches[id].recipe };
    }
    useTool(state, state.tool);
  }

  function fire(state) {
    if (!glass.valid(state.draft)) return;
    state.selected = state.batches.push({ recipe: { ...state.draft }, tested: false }) - 1;
    state.tool = 'scope';
  }

  function install(state) {
    if (!canFit(state)) return;
    state.installed = state.selected;
    state.place = 'radio';
  }

  const frequency = 462;
  function listen(state, tuning) {
    if (state.place !== 'radio' || tuning !== frequency) return false;
    state.heard = true;
    state.place = 'signal';
    return true;
  }

  return { start, restore, inPrologue, specimen, canFit, useTool, selectSample, fire, install, listen, frequency };
})(typeof module === 'undefined' ? Glass : require('./glass.js'));

if (typeof module !== 'undefined') module.exports = Mission;
