(() => {
  const scene = document.getElementById('scene');
  const bindReadings = Readout.bind(scene);
  const journal = document.querySelector('dialog');
  const notice = document.querySelector('#notice');
  const key = 'under-the-ice.night-one.v1';
  let state = Mission.start();
  let landmark = 'start', zoom = 1, tuning = 430, saved = false;
  try {
    state = Mission.restore(JSON.parse(localStorage.getItem(key)));
  } catch { /* An offline file can run without storage. */ }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      saved = true;
    } catch {
      saved = false;
    }
  }

  function draw() {
    const canvas = scene.querySelector('canvas');
    if (canvas) drawSection(canvas, Mission.specimen(state), zoom);
  }

  function screen() {
    const place = state.place;
    const soundButton = `<button data-action="sound" title="Turn sound ${state.muted ? 'on' : 'off'}"
      aria-label="Sound" aria-pressed="${!state.muted}">${icon(state.muted ? 'mute' : 'sound')}</button>`;
    if (Mission.inPrologue(state)) return prologue(place, soundButton);
    const objective = {
      field: 'Find insulation',
      bench: state.installed === null ? 'Insulate the shelter' : 'Shelter insulated',
      radio: 'Tune the receiver',
      signal: 'Signal received'
    }[place];
    const content = place === 'field' ? Story.field(landmark)
      : place === 'bench' ? Bench.render(state, zoom) : Story.radio(state, tuning);
    return `<header>
      <div class="objective"><i></i>${objective}</div>
      ${soundButton}
      <button data-action="journal" aria-label="Journal">${icon('journal')}<span>Journal</span></button>
    </header>${content}`;
  }

  function render(focus) {
    scene.className = Mission.inPrologue(state) ? 'prologue' : state.place;
    scene.innerHTML = screen();
    draw();
    bindReadings();
    if (focus) {
      const next = scene.querySelector(focus) || scene;
      next.focus({ preventScroll: true });
      scene.scrollTop = 0;
      if (scene.scrollHeight > scene.clientHeight) {
        const target = scene.querySelector('.workspace .panel') || next;
        target.scrollIntoView({ block: 'nearest' });
      }
    }
    save();
  }

  function announce() {
    if (state.place === 'bench') {
      notice.textContent = (scene.querySelector('.panel') || scene.querySelector('.caption')).textContent;
    } else {
      notice.textContent = scene.querySelector('article').innerText;
    }
  }

  journal.addEventListener('change', event => {
    if (!(event.target instanceof HTMLSelectElement)) return;
    const controls = [...journal.querySelectorAll('select')];
    const index = controls.indexOf(event.target);
    if (index < 0) return;
    const picks = controls.map(select => Number(select.value));
    journal.querySelector('.comparison').outerHTML = Story.comparison(state, ...picks);
    journal.querySelectorAll('select')[index].focus({ preventScroll: true });
  });

  function fire(button) {
    const panel = button.closest('.kiln');
    panel.querySelectorAll('input, button').forEach(node => { node.disabled = true; });
    button.textContent = 'Firing…';
    scene.inert = true;
    setTimeout(() => {
      button.textContent = 'Cooling…';
    }, 550);
    setTimeout(() => {
      Mission.fire(state);
      scene.inert = false;
      zoom = 1;
      render('[data-action="heat"]');
      announce();
    }, 1000);
  }

  document.addEventListener('input', event => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'range') return;
    const value = input.valueAsNumber;
    if (input.id === 'frequency') {
      tuning = value;
      scene.querySelector('.screen').innerHTML = Story.reception(value);
      scene.querySelector('[data-action="listen"]').toggleAttribute('disabled', value !== Mission.frequency);
      input.setAttribute('aria-valuetext', scene.querySelector('.screen').textContent);
      Sound.enable(!state.muted);
      Sound.tune(Math.abs(value - Mission.frequency));
    } else {
      state.draft[input.id] = value;
      input.closest('label').querySelector('output').value = input.value;
      save();
    }
  });

  function control(action) {
    return '[data-action="' + action + '"]';
  }

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const { action, id } = button.dataset;
    if (action === 'sound') state.muted = !state.muted;
    Sound.enable(!state.muted);
    Sound.cue(action);
    let focus = control(action);
    switch (action) {
      case 'sound':
        button.title = state.muted ? 'Turn sound on' : 'Turn sound off';
        button.setAttribute('aria-pressed', String(!state.muted));
        button.innerHTML = icon(state.muted ? 'mute' : 'sound');
        save();
        return;
      case 'journal':
        journal.innerHTML = Story.log(state, saved);
        journal.showModal();
        journal.scrollTop = 0;
        return;
      case 'close':
        journal.close();
        return;
      case 'restart':
        if (!confirm('Restart game? This clears all progress and saved batches.')) return;
        journal.close();
        state = { ...Mission.start(), muted: state.muted };
        landmark = 'start';
        tuning = 430;
        zoom = 1;
        focus = 'h1';
        break;
      case 'previous':
      case 'descend':
        state.place = action === 'previous' ? 'memory' : 'descent';
        focus = 'h1';
        break;
      case 'skip':
      case 'wake':
        state.place = 'field';
        focus = '.opening button';
        break;
      case 'ship':
      case 'dish':
      case 'wall':
        landmark = action;
        focus = '.opening button';
        break;
      case 'collect':
      case 'bench':
        state.place = 'bench';
        state.tool = 'scope';
        focus = '.sample[aria-pressed=true]';
        break;
      case 'recall':
        journal.close();
        state.place = 'bench';
        state.selected = Number(id);
        state.draft = { ...state.batches[state.selected].recipe };
        state.tool = 'scope';
        zoom = 1;
        focus = '.sample[aria-pressed=true]';
        break;
      case 'sample':
        Mission.selectSample(state, Number.isInteger(Number(id)) ? Number(id) : id);
        focus = '.sample[aria-pressed=true]';
        break;
      case 'zoom':
        zoom = zoom === 1 ? 2 : 1;
        break;
      case 'scope':
      case 'heat':
      case 'kiln':
        Mission.useTool(state, action);
        focus = action === 'kiln' ? '#carbonate' : action === 'heat' ? '.test button' : '.lens';
        break;
      case 'fire':
        fire(button);
        return;
      case 'install':
        Mission.install(state);
        tuning = 430;
        focus = '#frequency';
        break;
      case 'radio':
        state.place = 'radio';
        focus = '#frequency';
        break;
      case 'listen':
        if (Mission.listen(state, tuning)) Sound.cue('signal');
        focus = '.finale button';
        break;
      default:
        return;
    }
    render(focus);
    announce();
  });

  render();
})();
