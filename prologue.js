function prologue(page, soundButton) {
  const memory = page === 'memory';
  const farewell = `<div class="frames memory">
    <div class="frame farewell">
      <img src="art/farewell.webp" alt="Dad leans close to say goodbye before his flight.">
      <p>I was eight the last time I saw Dad.</p>
      <p class="balloon">“If we find the ocean, you’ll be the first to hear it.”</p>
    </div>
    <div class="frame survey">
      <img src="art/survey.webp" alt="Two figures in orange suits approach a brightly lit survey station.">
      <p>His crew drilled into a frozen moon. Six holes, six calls home.</p>
    </div>
    <div class="frame silence">
      <img src="art/silence.webp" alt="I sit with headphones on, one hand on the radio dial.">
      <p>After the seventh, just static.</p>
      <p class="afterthought">I kept listening.</p>
    </div>
  </div>`;
  const crash = `<div class="frames descent">
    <div class="frame flight">
      <img src="art/descent.webp" alt="My lander descends over the frozen moon.">
      <p>Twenty years passed. No one ever found Dad or his crew.</p>
      <p class="afterthought">At twenty-eight, I flew to Bore 7 to find his survey logs.</p>
    </div>
    <div class="frame ridge">
      <img src="art/ridge.webp" alt="A wall of blue ice fills the windscreen.">
      <p>I saw the ridge a second too late.</p>
    </div>
    <div class="frame impact">
      <img src="art/impact.webp" alt="The landing gear shatters in a burst of ice.">
      <p>My left skid caught the ice.</p>
      <b aria-hidden="true">KRAK!</b>
      <p class="afterthought">Then everything went black.</p>
    </div>
  </div>`;
  return `<div class="comic">
    <header>
      <h1 tabindex="-1">Bore <em>7</em> <span>Twenty years ${memory ? 'ago' : 'later'}</span></h1>
      ${soundButton}
      <button data-action="skip">Skip intro</button>
    </header>
    <article aria-label="Prologue, page ${memory ? 1 : 2} of 2">${memory ? farewell : crash}</article>
    <div class="turn">
      ${memory ? '' : `<button class="back" data-action="previous">${icon('arrow')} Back</button>`}
      <span class="kicker">Prologue &nbsp; / &nbsp; ${memory ? '01' : '02'} of 02</span>
      <button class="next" data-action="${memory ? 'descend' : 'wake'}">
        ${memory ? 'Turn page' : 'Open my eyes'} ${icon('arrow')}
      </button>
    </div>
  </div>`;
}
