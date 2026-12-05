/**
 * Arbres Services Genève - Script Principal Multilingue (FR / EN / DE)
 * Interactivité légère : Menu mobile accessible, Filtres de galerie
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  trackHeaderHeight();

  const year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();
});

function trackHeaderHeight() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeight = () => {
    document.documentElement.style.setProperty('--site-header-height', `${header.offsetHeight}px`);
  };

  updateHeight();
  new ResizeObserver(updateHeight).observe(header);
}

loadSeasonalAnimation('noel.js');
loadSeasonalAnimation('nouvel-an.js');

function loadSeasonalAnimation(filename) {
  // Chemin relatif à main.js, y compris pour les pages ouvertes avec file://.
  const script = document.createElement('script');
  script.src = new URL(filename, document.currentScript.src).href;
  script.addEventListener('load', () => script.remove(), { once: true });
  script.addEventListener('error', () => {
    script.remove();
    console.error('Impossible de charger l’animation saisonnière.', script.src);
  }, { once: true });
  document.head.append(script);
}

function getSeasonalControls() {
  const host = document.querySelector('main > .hero') ?? document.querySelector('main') ?? document.body;
  let controls = host.querySelector(':scope > .seasonal-controls');
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'container seasonal-controls';
    host.prepend(controls);
  }
  return controls;
}

/**
 * Gestion du menu mobile accessible
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (!toggleBtn || !mainNav) return;

  function closeMenu() {
    mainNav.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', () => {
    if (mainNav.classList.contains('active')) {
      closeMenu();
      return;
    }

    toggleBtn.setAttribute('aria-expanded', 'true');
    mainNav.classList.add('active');
    mainNav.querySelector('a')?.focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('active')) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  function closeWhenOutside(event) {
    if (mainNav.classList.contains('active') && !mainNav.contains(event.target) && !toggleBtn.contains(event.target)) {
      closeMenu();
    }
  }

  document.addEventListener('click', closeWhenOutside);
  document.addEventListener('focusin', closeWhenOutside);
  mainNav.addEventListener('click', (event) => {
    if (mainNav.classList.contains('active') && event.target.closest('a[href]')) closeMenu();
  });
}


