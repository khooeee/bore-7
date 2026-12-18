const Bench = (() => {
  const names = { scope: 'Microscope', heat: 'Heat test', kiln: 'Kiln' };

  function tray(s) {
    const ids = ['solid', 'found'];
    if (s.batches.length) ids.push(Number.isInteger(s.selected) ? s.selected : s.batches.length - 1);
    const samples = ids.map(id => {
      const m = Mission.specimen(s, id);
      const kind = !m.porosity ? 'solid' : m.damage > 0.18 ? 'coarse' : m.porosity < 0.72 ? 'dense' : 'foam';
      return `<button class="sample" data-action="sample" data-id="${id}"
                   aria-pressed="${s.selected === id}">
        <span class="tile ${kind}"></span><span class="tag">${m.name}</span>
      </button>`;
    });
    return `<div class="tray" role="group" aria-label="Specimens">${samples.join('')}</div>`;
  }

  function note(s, m) {
    if (s.tool === 'kiln') return [
      'Kiln notes',
      'Limestone releases CO₂ as the powder fuses. Too cool and the gas can’t expand the glass. Too hot or too long and bubbles merge.',
      'Keep two settings fixed to see what the third changes.'
    ];
    if (s.tool === 'heat') return [
      'Shelter limits',
      'The heater and radio share 200 W. The radio needs 80 W. Keep panel heat loss at or below 120 W.',
      'The mounting clamps also press on the tile at 0.8 MPa.'
    ];
    if (s.selected === 'found') return [
      'Recovered tile',
      'Same base glass as mine. The cut edge is full of tiny pockets. I only have one fragment.',
      s.compared ? 'Can I trap gas inside my own glass?' : 'Compare both tiles in the heat test.'
    ];
    if (s.selected === 'solid') return [
      'My glass',
      'Solid all the way through. Heat has a continuous path from one face to the other.',
      'Select the recovered tile to see what changed.'
    ];
    return [
      m.name, m.porosity === 0 ? 'No pores. The powder fused into solid glass.'
        : m.damage > 0.18 ? 'Large cavities. Some bubbles merged before the glass cooled.'
        : 'Gas pockets take up ' + Math.round(100 * m.porosity) + '% of the volume. Can the walls carry a load?',
      m.tested ? Glass.explain(m.recipe, m) : 'Run a heat test to check this batch.'
    ];
  }

  function scope(m, zoom) {
    return `<section class="microscope" aria-label="Microscope">
      <button class="lens" data-action="zoom" aria-label="${zoom === 1 ? 'Zoom in' : 'Zoom out'} on ${m.name}">
        <canvas width="600" height="600" aria-hidden="true"></canvas>
        <span class="scale" style="width:${12.5 * zoom}%">1 mm</span>
        <span class="zoom">${zoom === 1 ? '+' : '−'}</span>
      </button>
      <div class="readout">${m.density} kg/m³ <i></i> ${(m.porosity * 100).toFixed(1)}% pores</div>
    </section>`;
  }

  function heat(s, m) {
    const rows = [Mission.specimen(s, 'solid'), Mission.specimen(s, 'found')];
    if (m.recipe) rows.push(m);
    const result = rows.map(sample => `<div class="result">
      <div class="pair"><span>${sample.name}</span><b>${sample.loss} W</b></div>
      <div class="track" aria-hidden="true"><div class="fill" style="width:${Math.min(100, sample.loss / 2)}%"></div></div>
      <div class="pair small"><span>${sample.conductivity.toFixed(3)} W/(m·K)</span>
        <span class="${sample.holds ? 'ok' : 'fail'}">${sample.holds ? 'Clamp held' : 'Crushed'}</span></div>
    </div>`).join('');
    const pass = Mission.canFit(s);
    const text = m.recipe ? Glass.explain(m.recipe, m)
      : 'Lower conductivity means less heat escapes. The recovered tile would leave '
        + (Glass.power - Glass.found.loss) + ' W for the radio. Make enough for the whole patch.';
    return `<section class="panel test">
      <span class="kicker">Simulation · 40 mm panels</span>
      <h2>Heat loss</h2>
      <div class="pair small"><span>0 W</span><span>Limit 120 W</span><span>200 W+</span></div>
      ${result}
      <p>${text}</p>
      <button class="primary" data-action="${pass ? 'install' : 'kiln'}">
        ${pass ? 'Fit panels' : m.recipe ? 'Adjust mix' : 'Open kiln'} ${icon('arrow')}
      </button>
    </section>`;
  }

  function kiln(s) {
    const sliders = Object.entries(Glass.settings).map(([key, spec]) => `<label class="slider" for="${key}">
      <span class="pair"><span>${spec.label}</span>
        <span><output for="${key}">${s.draft[key]}</output> ${spec.unit}</span></span>
      <input type="range" id="${key}" aria-label="${spec.label}, ${spec.unit}" min="${spec.min}" max="${spec.max}"
        step="${spec.step}" value="${s.draft[key]}">
    </label>`).join('');
    const m = Mission.specimen(s);
    const last = m.tested ? Glass.explain(m.recipe, m)
      : 'A faded note reads “Start near 800 °C. Try a short hold.”';
    return `<section class="panel kiln">
      <span class="kicker">Soda-lime glass powder + CaCO₃</span>
      <h2>Batch ${s.batches.length + 1}</h2>
      ${sliders}
      <p>${last}</p>
      <button class="primary" data-action="fire">${icon('kiln')} Fire &amp; cool</button>
    </section>`;
  }

  function render(s, zoom) {
    const m = Mission.specimen(s);
    const [title, info, hint] = note(s, m);
    const tool = s.tool === 'scope' ? scope(m, zoom) : s.tool === 'heat' ? heat(s, m) : kiln(s);
    return `<div class="workspace">
      <div class="left">
        <section class="caption"><h2>${title}</h2><p>${info}</p><p>${hint}</p></section>
        ${tray(s)}
      </div>
      ${tool}
    </div>
    <nav aria-label="Lab tools">
      ${Object.entries(names).map(([id, name]) =>
        `<button data-action="${id}" aria-pressed="${s.tool === id}">${icon(id)} ${name}</button>`
      ).join('')}
      ${s.installed === null ? '' : `<button data-action="radio">${icon('radio')} Radio</button>`}
    </nav>`;
  }
  return { render };
})();
