const Readout = (() => {
  function reading(id, value, title, explanation) {
    return `<span class="reading">
      <button type="button" aria-describedby="${id}">${value}</button>
      <span role="tooltip" id="${id}"><strong>${title}</strong> ${explanation}</span>
    </span>`;
  }

  function porePercent(sample) {
    return (sample.porosity * 100).toFixed(1);
  }

  function render(sample) {
    const { density, porosity } = sample;
    const pores = porePercent(sample);
    const solid = (100 - Number(pores)).toFixed(1);
    const mass = `One cubic metre of this material has a mass of about ${density} kg. `
      + 'Lower density helps insulation by leaving less glass to conduct heat. Go too low and the clamps can crush the tile.';
    const volume = porosity === 0
      ? 'This sample is solid glass. It has no gas pockets.'
      : `Gas pockets fill ${pores}% of the volume. The remaining ${solid}% is solid glass.`;
    const insulation = 'Higher porosity usually improves insulation because trapped gas slows heat flow. '
      + 'Too much porosity can weaken the walls between pores.';
    return `<div class="readout">
      ${reading('density-tip', `${density} kg/m³`, 'Bulk density', mass)}
      <i aria-hidden="true"></i>
      ${reading('porosity-tip', `${pores}% pores`, 'Porosity', `${volume} ${insulation}`)}
    </div>`;
  }

  function bind(scene) {
    function close() {
      scene.querySelector('.reading.open')?.classList.remove('open');
    }

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') close();
    });
    document.addEventListener('pointerdown', event => {
      if (event.target instanceof Element && !event.target.closest('.reading')) close();
    });

    return () => {
      for (const item of scene.querySelectorAll('.reading')) {
        const button = item.querySelector('button');
        function open() {
          close();
          item.classList.add('open');
        }
        item.onpointerenter = event => { if (event.pointerType === 'mouse') open(); };
        item.onpointerleave = event => { if (event.pointerType === 'mouse') item.classList.remove('open'); };
        button.onfocus = () => { if (button.matches(':focus-visible')) open(); };
        button.onblur = () => item.classList.remove('open');
        button.onclick = event => {
          event.stopPropagation();
          button.focus({ preventScroll: true });
          open();
        };
      }
    };
  }

  return { render, bind, porePercent };
})();

if (typeof module !== 'undefined') module.exports = Readout;
