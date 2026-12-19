const Story = (() => {
  const entries = {
    start: ['Bore 7',
      'I’m alive. My lander crashed just below the station where Dad’s crew vanished twenty years ago.',
      'The heater needs every watt. I’ll have to find better insulation before I can turn the radio back on.'],
    ship: ['The lander',
      'Ice tore through the outer insulation. With a temporary patch, the heater draws every watt I have.',
      'The cabin lab still works. I can recycle the broken windows in the salvage kiln.'],
    dish: ['The silent dish',
      'Six drill holes are capped. At the seventh, a cable runs from the antenna down into the ice.',
      'A faded brass plate reads “Bore 7 · Ice survey”.'],
    wall: ['Under the siding',
      'A tile came loose. It weighs almost nothing. The scanner says it’s mostly the same glass as my broken windows.',
      'There’s only enough intact material for one sample. I’ll have to make the rest.']
  };

  function field(entry) {
    const [heading, text, detail] = entries[entry];
    return `<div class="snow" aria-hidden="true"></div>
      <div class="landmarks" role="group" aria-label="Explore the crash site">
      ${Object.entries({ ship: 'Lander', dish: 'Antenna', wall: 'Inspect wall' }).map(([id, name]) =>
        `<button class="marker ${id}" data-action="${id}" aria-pressed="${id === entry}">
          <i></i><span>${name}</span></button>`).join('')}
      </div>
      <article class="opening">
        <span class="kicker">Night one &nbsp; / &nbsp; Under the Ice</span>
        <h1>${heading}</h1>
        <p>${text}</p><p>${detail}</p>
        ${entry === 'wall' ? `<button class="primary" data-action="collect">Take tile to lab ${icon('arrow')}</button>`
          : `<button class="link" data-action="wall">Inspect the torn wall ${icon('arrow')}</button>`}
      </article>`;
  }

  function reception(value) {
    const distance = Math.abs(value - Mission.frequency);
    const bars = Array.from({ length: 71 }, (_, i) => {
      const wave = (1 + Math.cos(i * 0.48)) * (0.3 + 0.65 * Math.abs(Math.sin(i * 1.8)));
      const size = 4 + 8 * Math.sin(i * 1.6) ** 2 + 45 * wave / (1 + distance * 0.4);
      return `<i style="height:${size}%"></i>`;
    });
    const message = distance === 0 ? 'Signal locked. Three short pulses, one long.'
      : distance < 4 ? 'Almost clear. Adjust by one step.'
      : distance < 10 ? 'A pulse breaks through the static.' : 'Static. Sweep the dial to find the signal.';
    return `<div class="wave" aria-hidden="true">${bars.join('')}</div>
      <div class="pair"><span>${value} kHz</span><span>${Math.round(100 / (1 + distance * 0.24))}% signal</span></div>
      <p>${message}</p>`;
  }

  function radio(s, tuning) {
    const m = Mission.specimen(s, s.installed);
    const intro = `<span class="kicker">${m.name} installed &nbsp; / &nbsp; ${Glass.power - m.loss} W available</span>
      <h1>The heater slows.</h1>
      <p>The new foam glass keeps the cabin warm. The receiver lights up for the first time since the crash.</p>`;
    const receiver = `<section class="receiver panel" aria-label="Radio">
      <h2>${icon('radio')} Survey receiver</h2>
      <div class="screen">${reception(tuning)}</div>
      <input type="range" aria-label="Radio frequency in kilohertz" min="420" max="480" value="${tuning}" id="frequency">
      <div class="pair small"><span>420 kHz</span><span>480 kHz</span></div>
      <button class="primary" data-action="listen" ${tuning !== Mission.frequency ? 'disabled' : ''}>Listen ${icon('sound')}</button>
    </section>`;
    const ending = `<span class="kicker">Bore 7 &nbsp; / &nbsp; 462 kHz</span>
      <h1>Under the ice.</h1>
      <p>The same four pulses repeat. Then numbers I knew by heart at eight. The call sign of Dad’s survey crew.</p>
      <p>The station relays the signal from a cable 680 metres below the ice.</p>
      <p>Its timestamp is three minutes old.</p>
      <div class="kicker">End of night one</div>`;
    return `<div class="finale">
      <article>${s.place === 'signal' ? ending : intro}
        <button class="link" data-action="bench">Return to lab ${icon('arrow')}</button>
      </article>
      ${s.place === 'signal' ? '' : receiver}
    </div>`;
  }

  function comparison(s, a, b) {
    const tested = s.batches.map((batch, index) => index).reverse().filter(i => s.batches[i].tested);
    if (tested.length < 2) return '';
    a ??= tested[1];
    b ??= tested[0];
    const first = Mission.specimen(s, a), second = Mission.specimen(s, b);
    const pick = (id, label) => `<select aria-label="${label} batch">
      ${tested.map(i => `<option value="${i}" ${i === id ? 'selected' : ''}>Batch ${i + 1}</option>`).join('')}
    </select>`;
    const row = (title, get) => `<tr><th scope="row">${title}</th><td>${get(first)}</td>
      <td class="${get(second) !== get(first) ? 'changed' : ''}">${get(second)}</td></tr>`;
    return `<table class="comparison">
      <thead><tr><th>Compare</th><th>${pick(a, 'First')}</th><th>${pick(b, 'Second')}</th></tr></thead>
      <tbody>
        ${row('Limestone', m => m.recipe.carbonate + '%')}
        ${row('Peak', m => m.recipe.temperature + ' °C')}
        ${row('Hold', m => m.recipe.hold + ' min')}
        ${row('Pores', m => (m.porosity * 100).toFixed(1) + '%')}
        ${row('Heat loss', m => m.loss + ' W')}
        ${row('Clamps', m => m.holds ? 'Held' : 'Crushed')}
      </tbody>
    </table>`;
  }

  function log(s, saved) {
    const records = s.batches.map(({ recipe, tested }, i) => {
      const m = Mission.specimen(s, i);
      return `<li><button data-action="recall" data-id="${i}">
        <b>${m.name} ${i === s.installed ? ' · Installed' : ''}</b>
        <span>${recipe.carbonate}% CaCO₃ · ${recipe.temperature} °C · ${recipe.hold} min</span>
        <span>${m.density} kg/m³ · ${tested ? m.loss + ' W · ' + (m.holds ? 'Held' : 'Crushed') : 'Untested'}</span>
        ${icon('arrow')}</button></li>`;
    }).reverse().join('');
    return `<div class="pair"><h2 id="journal-title">Field journal</h2>
        <button aria-label="Close journal" data-action="close">${icon('close')}</button></div>
      <p>${s.place === 'field' ? 'Check the broken siding at the survey station for insulation.'
        : s.heard ? 'Bore 7 is still transmitting. Who is down there?'
        : s.installed !== null ? 'Tune the receiver. Watch the signal strength as you move the dial.'
        : 'Make enough insulation for a 2 m² patch. Keep heat loss at or below 120 W and withstand the mounting clamps.'}</p>
      ${s.compared ? `<p>Solid glass loses ${Glass.solid.loss} W across the patch. The recovered tile loses ${Glass.found.loss} W.
        Its gas pockets interrupt the path through solid glass.</p>` : ''}
      ${s.place === 'field' ? '' : `<h3>Experiments</h3>
        ${comparison(s)}
        <p>${records ? 'Select a batch below to inspect it and load its settings into the kiln.'
          : 'Fire your first sample in the kiln to start a record.'}</p>
        <ol>${records}</ol>
        <details><summary>How the experiments work</summary>
          <p>The powder fuses as limestone reacts and releases CO₂. Soft glass can trap bubbles. The fraction of space they occupy is called porosity. High porosity leaves less solid glass to carry heat or a load.</p>
          <p>The kiln measures ground limestone (calcium carbonate) as a percentage of the mix by mass. Try changing one setting per run. If the pores merge, reduce the time or temperature.</p>
          <p>For a patch 40 mm thick with its faces 40 °C apart, heat loss in watts is conductivity × 2 m² × 40 K ÷ 0.04 m. The clamp test applies 0.8 MPa of pressure to a separate piece.</p>
          <p>These are simulations. The pore images, gas retention and strength estimates illustrate trends for this powder. See the game README for the studies and assumptions.</p>
        </details>`}
      <footer>${saved ? 'Saved on this device' : 'Playing without local storage'}
        <button data-action="restart">Restart game</button></footer>`;
  }
  return { field, radio, reception, log, comparison };
})();
