(() => {
  const stopCookie = 'asg_noel_paused';
  const preferenceLifetime = 6 * 60 * 60;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('../css/noel.css', document.currentScript.src).href;
  stylesheet.addEventListener('load', showChristmas, { once: true });
  document.head.append(stylesheet);

  function hasStopCookie() {
    try {
      return document.cookie.split(';').some(cookie => cookie.trim() === stopCookie + '=1');
    } catch {
      return false;
    }
  }

  function hasRememberedStop() {
    if (hasStopCookie()) return true;

    try {
      return Number(window.localStorage.getItem(stopCookie)) > Date.now();
    } catch {
      return false;
    }
  }

  function rememberStop(stopped) {
    const maxAge = stopped ? preferenceLifetime : 0;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    try {
      document.cookie = stopCookie + '=1; Path=/; Max-Age=' + maxAge + '; SameSite=Lax' + secure;
    } catch {
      // The local preview can still remember the choice without cookies.
    }

    try {
      if (stopped && !hasStopCookie()) {
        window.localStorage.setItem(stopCookie, String(Date.now() + preferenceLifetime * 1000));
      } else {
        window.localStorage.removeItem(stopCookie);
      }
    } catch {
      // Keep the controls usable when both storage methods are blocked.
    }
  }

  function showChristmas() {
    const translations = {
      fr: {
        lang: 'fr-CH',
        group: 'Animation de Noël',
        greeting: 'Joyeux Noël',
        stop: 'Arrêter',
        stopLabel: 'Arrêter l’animation de Noël',
        enable: 'Réactiver l’animation de Noël',
        replay: 'Rejouer le vol',
      },
      en: {
        lang: 'en-CH',
        group: 'Christmas animation',
        greeting: 'Merry Christmas',
        stop: 'Stop',
        stopLabel: 'Stop the Christmas animation',
        enable: 'Enable Christmas animation',
        replay: 'Replay flight',
      },
      de: {
        lang: 'de-CH',
        group: 'Weihnachtsanimation',
        greeting: 'Frohe Weihnachten',
        stop: 'Stoppen',
        stopLabel: 'Stoppen der Weihnachtsanimation',
        enable: 'Weihnachtsanimation einschalten',
        replay: 'Flug wiederholen',
      },
    };
    const language = document.documentElement.lang.split('-')[0].toLowerCase();
    const labels = translations[language] ?? translations.fr;
    const christmas = document.createElement('div');
    christmas.className = 'noel-effects';
    christmas.lang = labels.lang;
    christmas.innerHTML = `
      <div class="container noel-controls" role="group" aria-label="${labels.group}" hidden>
        <button type="button" id="noel-stop">${labels.stop}</button>
        <button type="button" id="noel-replay">${labels.replay}</button>
      </div>
      <div id="noel-animation" aria-hidden="true" hidden>
        <div class="noel-airspace">
          <p class="noel-greeting">${labels.greeting}</p>
          <div class="noel-flight">
            <div class="noel-team">
              <div class="noel-gallop"></div>
            </div>
          </div>
        </div>
        <div class="noel-snow"></div>
      </div>
    `;

    const controls = christmas.querySelector('.noel-controls');
    controls.lang = labels.lang;
    const animation = christmas.querySelector('#noel-animation');
    const flight = christmas.querySelector('.noel-flight');
    const team = christmas.querySelector('.noel-team');
    const stop = christmas.querySelector('#noel-stop');
    const replay = christmas.querySelector('#noel-replay');
    const snow = christmas.querySelector('.noel-snow');
    team.style.aspectRatio = '3 / 1';
    christmas.setAttribute('data-gallop', '');

    function setAnimationEnabled(enabled) {
      animation.hidden = !enabled;
      replay.hidden = !enabled;
      stop.textContent = enabled ? labels.stop : labels.enable;
      stop.setAttribute('aria-label', enabled ? labels.stopLabel : labels.enable);
      if (!enabled) christmas.removeAttribute('data-replay');
      if (enabled && !snow.firstElementChild) makeSnow(snow);
      christmas.toggleAttribute('data-ready', enabled);
    }

    stop.addEventListener('click', () => {
      const enabled = animation.hidden;
      setAnimationEnabled(enabled);
      rememberStop(!enabled);
    });

    replay.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      christmas.setAttribute('data-replay', '');
      christmas.removeAttribute('data-ready');
      // Recalculate styles so the browser restarts the flight and greeting.
      flight.getBoundingClientRect();
      christmas.setAttribute('data-ready', '');
    });

    window.addEventListener('pageshow', event => {
      if (event.persisted) setAnimationEnabled(!hasRememberedStop());
    });

    if (window.location.pathname.endsWith('/noel.html')) {
      document.body.classList.add('noel-preview');
    }
    const hero = document.querySelector('section.hero');
    if (hero) hero.prepend(controls);

    const header = document.querySelector('body > .site-header');
    if (header) {
      header.after(christmas);

      function updateHeaderBottom() {
        const bottom = Math.max(0, header.getBoundingClientRect().bottom);
        christmas.style.setProperty('--noel-header-bottom', `${bottom}px`);
      }

      updateHeaderBottom();
      window.addEventListener('scroll', updateHeaderBottom, { passive: true });
      window.addEventListener('resize', updateHeaderBottom);

      const headerObserver = new ResizeObserver(updateHeaderBottom);
      headerObserver.observe(header);
      const topbar = document.querySelector('body > .topbar');
      if (topbar) headerObserver.observe(topbar);
    } else {
      const skipLink = document.querySelector('body > .skip-link');
      if (skipLink) skipLink.after(christmas);
      else document.body.prepend(christmas);
    }
    setAnimationEnabled(!hasRememberedStop());
    controls.hidden = false;
  }

  function makeSnow(snow) {
    let seed = 1225;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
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
      flakes.append(flake);
    }

    snow.append(flakes);
  }
})();
