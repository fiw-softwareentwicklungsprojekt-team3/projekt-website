(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /** Hilfsfunktion zur sicheren DOM-Erstellung mit Text. */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // 1. Mobile Navigation ein- und ausklappen
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  function setMenuOpen(open) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Navigationsmenü schließen' : 'Navigationsmenü öffnen');
    primaryNav.classList.toggle('is-open', open);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // 2. Interaktive Modulübersicht der FIW-StuPO 2024
  const moduleButtons = Array.from(document.querySelectorAll('.module-tile'));
  const moduleDetails = document.getElementById('module-details');

  if (moduleButtons.length > 0 && moduleDetails) {
    const detailCode = document.getElementById('detail-code');
    const detailTitle = document.getElementById('detail-title');
    const detailSemester = document.getElementById('detail-semester');
    const detailArea = document.getElementById('detail-area');
    const detailLp = document.getElementById('detail-lp');
    const detailPrerequisites = document.getElementById('detail-prerequisites');
    const detailFields = [
      detailCode,
      detailTitle,
      detailSemester,
      detailArea,
      detailLp,
      detailPrerequisites
    ];

    if (detailFields.some((field) => !field)) {
      console.error('Die Modulübersicht benötigt alle Detailfelder in index.html.');
    } else {
      function selectModule(button) {
        moduleButtons.forEach((moduleButton) => {
          moduleButton.setAttribute('aria-pressed', String(moduleButton === button));
        });

        detailCode.textContent = button.dataset.code;
        detailTitle.textContent = button.dataset.title;
        detailSemester.textContent = `${button.dataset.semester}. Semester`;
        detailArea.textContent = button.dataset.area;
        detailLp.textContent = `${button.dataset.lp} LP`;
        detailPrerequisites.textContent = button.dataset.prerequisites;
        moduleDetails.dataset.prerequisiteStatus = button.dataset.prerequisiteStatus;
      }

      moduleButtons.forEach((button) => {
        button.addEventListener('click', () => selectModule(button));
      });

      const preselectedModule = moduleButtons.find(
        (button) => button.getAttribute('aria-pressed') === 'true'
      );

      if (preselectedModule) {
        selectModule(preselectedModule);
      } else {
        console.error('In der Modulübersicht muss ein Beispielmodul vorausgewählt sein.');
      }
    }
  }

  // 3. Aktive Navigations-Hervorhebung (Scroll-Spy) & Scroll-Reveal
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', matches);
    });
  }

  const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reducedMotion) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
