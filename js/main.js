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

if (isChristmasSeason()) {
  // Resolve from this file and load a classic script, including on file:// pages.
  const noelScript = document.createElement('script');
  noelScript.src = new URL('noel.js', document.currentScript.src).href;
  noelScript.addEventListener('load', () => noelScript.remove(), { once: true });
  noelScript.addEventListener('error', () => {
    noelScript.remove();
    console.error('Impossible de charger l’animation de Noël.', noelScript.src);
  }, { once: true });
  document.head.append(noelScript);
}

function isChristmasSeason() {
  const dateParts = new Intl.DateTimeFormat('fr-CH', {
    timeZone: 'Europe/Zurich',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date());
  const month = Number(dateParts.find(part => part.type === 'month').value);
  const day = Number(dateParts.find(part => part.type === 'day').value);

  return month === 12 && day >= 5 && day <= 25;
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


