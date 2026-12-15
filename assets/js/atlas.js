(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#sky-links');
  const more = nav.querySelector('details');
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    if (!open) more.open = false;
  }
  menu.onclick = () => showMenu(!nav.classList.contains('open'));
  document.addEventListener('click', event => {
    if (!event.target.closest('.skybar') || event.target.closest('a')) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (more.open) {
      more.open = false;
      more.querySelector('summary').focus();
    } else if (nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });

  const route = document.querySelector('.route');
  if (route) {
    function visit() {
      const stops = [...route.querySelectorAll('a')];
      const current = stops.find(stop => stop.hash === location.hash) || stops[0];
      stops.forEach(stop => {
        const panel = document.querySelector(stop.hash);
        panel.hidden = stop !== current;
        if (stop === current) stop.setAttribute('aria-current', 'location');
        else stop.removeAttribute('aria-current');
      });
    }
    route.onclick = event => {
      const stop = event.target.closest('a');
      if (!stop) return;
      event.preventDefault();
      history.pushState(null, '', stop.hash);
      visit();
    };
    visit();
    window.addEventListener('popstate', visit);
  }
  const hero = document.querySelector('.gateway');
  if (!hero) return;
  const map = document.querySelector('.world');
  map.querySelectorAll('a').forEach(link => {
    const highlight = active => map.querySelectorAll('a').forEach(other => {
      other.classList.toggle('lit', active && link.href === other.href);
    });
    link.onmouseenter = link.onfocus = () => highlight(true);
    link.onmouseleave = link.onblur = () => highlight(false);
  });

  const motion = document.querySelector('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motes = hero.querySelector('.motes');
  for (let n = 0; n < 42; n++) {
    const dot = document.createElement('i');
    dot.style.cssText = 'left:' + Math.random()*100 + '%;top:' + (15+85*Math.random()) +
      '%;animation-delay:-' + Math.random()*14 + 's;animation-duration:' + (7+Math.random()*8) + 's';
    motes.append(dot);
  }
  function setMotion(on) {
    document.body.classList.toggle('paused', !on);
    motion.setAttribute('aria-pressed', String(on));
    motion.title = on ? 'Pause scene motion' : 'Resume scene motion';
    motion.querySelector('use').setAttribute('href', on ? '#pause' : '#play');
    motion.hidden = reduced.matches;
    hero.dispatchEvent(new Event('motionchange'));
  }
  setMotion(!reduced.matches);
  reduced.onchange = () => setMotion(!reduced.matches);
  motion.onclick = () => setMotion(document.body.classList.contains('paused'));
  // A quiet wind bed and a slowly moving open chord, generated only on request.
  const sound = document.querySelector('#ambience');
  let audio;
  function startAmbience() {
    const ctx = new AudioContext();
    const wind = ctx.createBufferSource();
    wind.buffer = ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
    const samples = wind.buffer.getChannelData(0);
    for (let i=0; i<samples.length; i++) samples[i] = Math.random()*.26-.13;
    const filter = ctx.createBiquadFilter();
    filter.frequency.value = 480;
    wind.loop = true;
    wind.connect(filter).connect(ctx.destination);
    wind.start();
    [146.83,220,293.66,369.99].forEach((freq,i) => {
      const tone = ctx.createOscillator(), gain = ctx.createGain();
      tone.frequency.value = freq;
      gain.gain.value = .012;
      const wave = ctx.createOscillator(), depth = ctx.createGain();
      wave.frequency.value = .047 + i*.013;
      depth.gain.value = .009;
      wave.connect(depth).connect(gain.gain);
      tone.connect(gain).connect(ctx.destination);
      wave.start();
      tone.start();
    });
    return ctx;
  }
  sound.onclick = () => {
    if (audio) { audio.close(); audio = null; }
    else audio = startAmbience();
    sound.setAttribute('aria-pressed', String(!!audio));
    sound.title = audio ? 'Mute ambient sound' : 'Enable ambient sound';
    sound.querySelector('use').setAttribute('href', audio ? '#sound' : '#silent');
  };
  window.addEventListener('pagehide', () => { if (audio) sound.click(); });
})();
