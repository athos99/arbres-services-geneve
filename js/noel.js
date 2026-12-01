const christmas = document.querySelector('.noel-effects');
const flight = christmas.querySelector('.noel-flight');
const snow = christmas.querySelector('.noel-snow');
const controls = christmas.querySelector('.noel-controls');
const pause = document.querySelector('#noel-pause');
const replay = document.querySelector('#noel-replay');

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function makeSnow() {
  const random = seededRandom(1225);
  const flakes = document.createDocumentFragment();

  for (let index = 0; index < 86; index += 1) {
    const flake = document.createElement('span');
    const front = index % 4 === 0;
    const duration = (front ? 6 : 9) + random() * 6;

    flake.className = 'noel-flake';
    flake.style.setProperty('--flake-x', (random() * 108 - 4) + '%');
    flake.style.setProperty('--flake-size', (front ? 3.8 + random() * 2.8 : 1.6 + random() * 2.3) + 'px');
    flake.style.setProperty('--flake-opacity', 0.25 + random() * 0.59);
    flake.style.setProperty('--flake-wind', (48 * (0.5 + random())) + 'px');
    flake.style.setProperty('--flake-speed', duration + 's');
    flake.style.setProperty('--flake-delay', -random() * duration + 's');
    flake.style.setProperty('--flake-still', (1 + random() * 98) + 'vh');
    flakes.append(flake);
  }

  snow.replaceChildren(flakes);
}

function restartFlight(replaying = false) {
  christmas.toggleAttribute('data-replay', replaying);
  christmas.removeAttribute('data-ready');
  // Recalculate styles so the browser restarts the flight animation.
  flight.getBoundingClientRect();
  christmas.setAttribute('data-ready', '');
}

function setPaused(paused) {
  christmas.toggleAttribute('data-paused', paused);
  pause.setAttribute('aria-pressed', String(paused));
}

pause.addEventListener('click', () => {
  setPaused(!christmas.hasAttribute('data-paused'));
});

replay.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  setPaused(false);
  restartFlight(true);
});

makeSnow();
restartFlight();

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function prepareGallop() {
  if (motionPreference.matches || christmas.hasAttribute('data-gallop')) return;

  const frames = new Image();
  frames.src = 'images/noel/nuit-galop.webp';
  frames.decode().then(() => {
    christmas.setAttribute('data-gallop', '');
  }).catch(() => {
    // The still image remains available if the animation fails to load.
  });
}

prepareGallop();
motionPreference.addEventListener('change', prepareGallop);
controls.hidden = false;
