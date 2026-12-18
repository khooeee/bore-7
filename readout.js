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
    const mass = `One cubic metre of this material (a cube one metre on each side) has a mass of about ${density} kg.`;
    const volume = porosity === 0
      ? 'This sample is solid glass throughout. It has no gas pockets.'
      : `Gas pockets take up ${pores}% of the sample’s volume. The remaining ${solid}% is solid glass.`;
    return `<div class="readout">
      ${reading('density-tip', `${density} kg/m³`, 'Bulk density', mass)}
      <i aria-hidden="true"></i>
      ${reading('porosity-tip', `${pores}% pores`, 'Porosity', volume)}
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
