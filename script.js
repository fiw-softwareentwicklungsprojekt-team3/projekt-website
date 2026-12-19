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

  /** Zentrale FIW-StuPO-2024-Datenbasis (orientiert an V2__stupo_seed.sql & modules.component.ts). */
  const MODULES = [
    {
      code: 'B11',
      name: 'Programmierung 1',
      semester: 1,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 6,
      swsV: 4,
      swsU: 2,
      term: 'WS',
      level: '1a',
      graded: true,
      countsForFinalGrade: false,
      prerequisites: [],
    },
    {
      code: 'B13',
      name: 'Grundlegende Konzepte der Informatik',
      semester: 1,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 5,
      swsV: 4,
      swsU: 0,
      term: 'WS',
      level: '1a',
      graded: true,
      countsForFinalGrade: false,
      prerequisites: [],
    },
    {
      code: 'B21',
      name: 'Programmierung 2',
      semester: 2,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 5,
      swsV: 2,
      swsU: 2,
      term: 'SS',
      level: '1b',
      graded: true,
      countsForFinalGrade: true,
      prerequisites: [
        { kind: 'EMPFOHLEN', moduleCode: 'B11', moduleName: 'Programmierung 1' },
        { kind: 'EMPFOHLEN', moduleCode: 'B13', moduleName: 'Grundlegende Konzepte der Informatik' },
      ],
    },
    {
      code: 'B24',
      name: 'Webtechnologien',
      semester: 2,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 5,
      swsV: 2,
      swsU: 2,
      term: 'SS',
      level: '1b',
      graded: true,
      countsForFinalGrade: true,
      prerequisites: [
        { kind: 'EMPFOHLEN', moduleCode: 'B11', moduleName: 'Programmierung 1' },
      ],
    },
    {
      code: 'B31',
      name: 'Data Science',
      semester: 3,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 5,
      swsV: 2,
      swsU: 2,
      term: 'WS',
      level: '1b',
      graded: true,
      countsForFinalGrade: true,
      prerequisites: [
        { kind: 'EMPFOHLEN', moduleCode: 'B13', moduleName: 'Grundlegende Konzepte der Informatik' },
      ],
    },
    {
      code: 'B32',
      name: 'Software-Engineering 2',
      semester: 3,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 5,
      swsV: 2,
      swsU: 2,
      term: 'WS',
      level: '1b',
      graded: true,
      countsForFinalGrade: true,
      prerequisites: [
        { kind: 'EMPFOHLEN', moduleCode: 'B23', moduleName: 'Software-Engineering 1' },
      ],
    },
    {
      code: 'B33',
      name: 'Datenbanksysteme',
      semester: 3,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 5,
      swsV: 2,
      swsU: 2,
      term: 'WS',
      level: '1b',
      graded: true,
      countsForFinalGrade: true,
      prerequisites: [
        { kind: 'EMPFOHLEN', moduleCode: 'B24', moduleName: 'Webtechnologien' },
      ],
    },
    {
      code: 'B34',
      name: 'Softwareentwicklungsprojekt',
      semester: 3,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 10,
      swsV: 0,
      swsU: 6,
      term: 'WS',
      level: '1b',
      graded: true,
      countsForFinalGrade: true,
      prerequisites: [
        { kind: 'NOTWENDIG', moduleCode: 'B11', moduleName: 'Programmierung 1' },
        { kind: 'EMPFOHLEN', moduleCode: 'B21', moduleName: 'Programmierung 2' },
        { kind: 'EMPFOHLEN', moduleCode: 'B24', moduleName: 'Webtechnologien' },
      ],
    },
    {
      code: 'B41',
      name: 'Wahlpflichtmodul (Wirtschafts-)Informatik 1',
      semester: 4,
      type: 'WP',
      area: 'Fachstudium (FACH)',
      lp: 5,
      swsV: 0,
      swsU: 4,
      term: 'SS',
      level: null,
      graded: true,
      countsForFinalGrade: true,
      prerequisites: [],
    },
    {
      code: 'B43',
      name: 'Fachpraktikum',
      semester: 4,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 20,
      swsV: 0,
      swsU: 0,
      term: 'SS',
      level: null,
      graded: false,
      countsForFinalGrade: false,
      prerequisites: [
        { kind: 'NOTWENDIG', minLp: 60, toleranceLp: 0, note: 'StuPO § 11 Abs. 4' },
      ],
    },
    {
      code: 'B65',
      name: 'Bachelorseminar und Abschlusskolloquium',
      semester: 6,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 3,
      swsV: 0,
      swsU: 1,
      term: 'SS',
      level: '1b',
      graded: true,
      countsForFinalGrade: false,
      prerequisites: [
        { kind: 'NOTWENDIG', moduleCode: 'B66', moduleName: 'Bachelorarbeit' },
        { kind: 'NOTWENDIG', minLp: 177, toleranceLp: 0, note: 'StuPO § 13, inkl. Bachelorarbeit' },
      ],
    },
    {
      code: 'B66',
      name: 'Bachelorarbeit',
      semester: 6,
      type: 'P',
      area: 'Fachstudium (FACH)',
      lp: 12,
      swsV: 0,
      swsU: 0,
      term: 'SS',
      level: '1b',
      graded: true,
      countsForFinalGrade: false,
      prerequisites: [
        { kind: 'NOTWENDIG', minLp: 151, toleranceLp: 10, note: 'StuPO § 12 & RStPO § 25 Abs. 1 Satz 3' },
        { kind: 'NOTWENDIG', note: 'RStPO § 25 Abs. 1 Satz 4: Alle Module der Semester 1–3 bestanden' },
      ],
    },
  ];

  const MODULE_MAP = Object.fromEntries(MODULES.map((m) => [m.code, m]));

  /** Formatiert Semesterwochenstunden kompakt (V/Ü) oder ausführlich fürs Detail-Panel. */
  function formatSws(mod, detailed = false) {
    if (!detailed) {
      return `${mod.swsV}/${mod.swsU}`;
    }
    const total = mod.swsV + mod.swsU;
    return total === 0 ? '0' : `${total} (${mod.swsV}V + ${mod.swsU}Ü)`;
  }

  /** Formatiert eine einzelne StuPO-Voraussetzung analog zu modules.component.ts. */
  function formatPrerequisite(prereq) {
    if (prereq.moduleCode) {
      return prereq.moduleName ? `${prereq.moduleCode} – ${prereq.moduleName}` : prereq.moduleCode;
    }
    if (prereq.minLp != null) {
      const base =
        prereq.toleranceLp != null && prereq.toleranceLp > 0
          ? `Mindestens ${prereq.minLp} LP (Toleranz: ${prereq.toleranceLp} LP)`
          : `Mindestens ${prereq.minLp} LP`;
      return prereq.note ? `${base} (${prereq.note})` : base;
    }
    return prereq.note || '';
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

  // 3. Barrierefreie Tab-Steuerung für #einblicke (ARIA Tabs)
  function initShowcaseTabs() {
    const tabs = Array.from(document.querySelectorAll('.showcase-tab[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('.showcase-panel[role="tabpanel"]'));

    if (tabs.length === 0 || panels.length === 0) return;

    function activateTab(targetTab, focusTab = false) {
      const targetId = targetTab.getAttribute('aria-controls');

      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
      });

      panels.forEach((panel) => {
        const visible = panel.id === targetId;
        panel.classList.toggle('is-active', visible);
        panel.hidden = !visible;
      });

      if (focusTab) {
        targetTab.focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab));

      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  // 4. Wiederverwendbare Modulkatalog-Komponente (für Tab 1 & Hero-Mockup in US-66)
  function buildPrerequisiteGroup(title, kind, items) {
    const isRequired = kind === 'NOTWENDIG';
    const group = createEl('div', 'real-prereq-group');
    group.appendChild(
      createEl(
        'p',
        `real-prereq-group-title ${isRequired ? 'real-prereq-group-title--notwendig' : 'real-prereq-group-title--empfohlen'}`,
        title
      )
    );

    const list = createEl('ul', 'real-prereq-list');
    items.forEach((prereq) => {
      const li = createEl('li', 'real-prereq-item');
      const badgeCls = isRequired ? 'real-kind-badge--notwendig' : 'real-kind-badge--empfohlen';
      li.appendChild(createEl('span', `real-kind-badge ${badgeCls}`, prereq.kind));
      li.appendChild(createEl('span', '', formatPrerequisite(prereq)));
      list.appendChild(li);
    });
    group.appendChild(list);
    return group;
  }

  function mountModulesCatalog(config) {
    const semSelect = document.getElementById(config.semId);
    const typeSelect = document.getElementById(config.typeId);
    const termSelect = document.getElementById(config.termId);
    const resetBtn = config.resetId ? document.getElementById(config.resetId) : null;
    const countBadge = config.countId ? document.getElementById(config.countId) : null;
    const tableWrap = config.tableWrapId ? document.getElementById(config.tableWrapId) : null;
    const tableBody = document.getElementById(config.tableBodyId);
    const cardsContainer = config.cardsId ? document.getElementById(config.cardsId) : null;
    const emptyHint = config.emptyHintId ? document.getElementById(config.emptyHintId) : null;

    if (!tableBody || !semSelect || !typeSelect || !termSelect) return;

    const mobileQuery =
      typeof window.matchMedia === 'function' ? window.matchMedia('(max-width: 600px)') : null;

    const state = {
      semester: '',
      type: '',
      term: '',
      selectedCode: config.initialSelectedCode ?? null,
    };

    function matchesFilters(mod) {
      if (state.semester && String(mod.semester) !== state.semester) return false;
      if (state.type && mod.type !== state.type) return false;
      if (state.term && mod.term !== 'BEIDE' && !mod.term.includes(state.term)) return false;
      return true;
    }

    function buildDetailPanel(mod, restoreFocusCode) {
      const panel = createEl('div', 'real-detail-panel');
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', `Moduldetails zu ${mod.code}`);

      const header = createEl('div', 'real-detail-header');
      header.appendChild(createEl('h5', '', `${mod.code} – ${mod.name}`));

      const closeBtn = createEl('button', 'real-icon-btn', '✕');
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'Detailansicht schließen');
      closeBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        state.selectedCode = null;
        renderCatalog(restoreFocusCode);
      });
      header.appendChild(closeBtn);
      panel.appendChild(header);

      const metaGrid = createEl('div', 'real-meta-grid');
      const items = [
        ['Fachsemester', `${mod.semester}. Semester`],
        ['Modulart', mod.type === 'P' ? 'Pflicht (P)' : 'Wahlpflicht (WP)'],
        ['Bereich', mod.area],
        ['Leistungspunkte', `${mod.lp} LP`],
        ['SWS', formatSws(mod, true)],
        ['Turnus', mod.term],
        ['Niveaustufe', mod.level ?? '–'],
        [
          'Bewertung',
          `${mod.graded ? 'Benotet' : 'Unbenotet'} (${mod.countsForFinalGrade ? 'zählt für Gesamtnote' : 'ohne Gesamtnote'})`,
        ],
      ];

      items.forEach(([label, val]) => {
        const box = createEl('div', 'real-meta-item');
        box.appendChild(createEl('span', 'real-meta-label', label));
        box.appendChild(createEl('span', 'real-meta-value', val));
        metaGrid.appendChild(box);
      });
      panel.appendChild(metaGrid);

      const prereqSection = createEl('div', 'real-prereqs');
      prereqSection.appendChild(createEl('h6', '', 'Voraussetzungen laut StuPO'));

      if (mod.prerequisites.length === 0) {
        prereqSection.appendChild(createEl('p', 'real-no-prereqs', 'Keine Voraussetzungen'));
      } else {
        const required = mod.prerequisites.filter((p) => p.kind === 'NOTWENDIG');
        const recommended = mod.prerequisites.filter((p) => p.kind === 'EMPFOHLEN');

        if (required.length > 0) {
          prereqSection.appendChild(
            buildPrerequisiteGroup('Notwendige Voraussetzungen (NOTWENDIG)', 'NOTWENDIG', required)
          );
        }
        if (recommended.length > 0) {
          prereqSection.appendChild(
            buildPrerequisiteGroup('Empfohlene Voraussetzungen (EMPFOHLEN)', 'EMPFOHLEN', recommended)
          );
        }
      }

      panel.appendChild(prereqSection);
      return panel;
    }

    function renderTableRows(filtered, focusCode) {
      const rowByCode = new Map();

      filtered.forEach((mod) => {
        const isSelected = state.selectedCode === mod.code;
        const tr = createEl('tr', `real-mod-row${isSelected ? ' real-mod-row--selected' : ''}`);
        tr.dataset.code = mod.code;
        tr.tabIndex = 0;
        tr.setAttribute('role', 'button');
        tr.setAttribute('aria-expanded', String(isSelected));
        tr.setAttribute('aria-label', `Details zu Modul ${mod.code} ${isSelected ? 'ausblenden' : 'anzeigen'}`);

        const tdCode = createEl('td');
        tdCode.appendChild(createEl('strong', '', mod.code));
        const tdName = createEl('td', '', mod.name);
        const tdSem = createEl('td', 'col-center', String(mod.semester));
        const tdType = createEl('td');
        tdType.appendChild(
          createEl('span', `real-type-badge${mod.type === 'WP' ? ' real-type-badge--wp' : ''}`, mod.type)
        );
        const tdLp = createEl('td', '', String(mod.lp));
        const tdSws = createEl('td', '', formatSws(mod));
        const tdTerm = createEl('td', '', mod.term);

        tr.append(tdCode, tdName, tdSem, tdType, tdLp, tdSws, tdTerm);

        const toggle = (restoreFocus) => {
          state.selectedCode = state.selectedCode === mod.code ? null : mod.code;
          renderCatalog(restoreFocus ? mod.code : null);
        };

        tr.addEventListener('click', () => toggle(false));
        tr.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggle(true);
          }
        });

        rowByCode.set(mod.code, tr);
        tableBody.appendChild(tr);

        if (isSelected) {
          const detailTr = createEl('tr', 'real-detail-row');
          const detailTd = createEl('td', 'real-detail-cell');
          detailTd.colSpan = 7;
          detailTd.appendChild(buildDetailPanel(mod, mod.code));
          detailTr.appendChild(detailTd);
          tableBody.appendChild(detailTr);
        }
      });

      if (focusCode && rowByCode.has(focusCode)) {
        rowByCode.get(focusCode).focus();
      }
    }

    function renderCardItems(filtered, focusCode) {
      const triggerByCode = new Map();

      filtered.forEach((mod) => {
        const isSelected = state.selectedCode === mod.code;
        const card = createEl('article', `real-mod-card${isSelected ? ' real-mod-card--selected' : ''}`);
        card.setAttribute('role', 'listitem');

        const trigger = createEl('button', 'real-mod-card__trigger');
        trigger.type = 'button';
        trigger.setAttribute('aria-expanded', String(isSelected));
        trigger.setAttribute('aria-label', `Details zu Modul ${mod.code} ${isSelected ? 'ausblenden' : 'anzeigen'}`);

        const top = createEl('div', 'real-mod-card__top');
        top.appendChild(createEl('strong', 'real-mod-card__code', mod.code));
        top.appendChild(
          createEl('span', `real-type-badge${mod.type === 'WP' ? ' real-type-badge--wp' : ''}`, mod.type)
        );
        const chevron = createEl('span', 'real-mod-card__chevron', isSelected ? '▴' : '▾');
        chevron.setAttribute('aria-hidden', 'true');
        top.appendChild(chevron);

        const name = createEl('div', 'real-mod-card__name', mod.name);

        const meta = createEl('div', 'real-mod-card__meta');
        meta.appendChild(createEl('span', '', `${mod.semester}. Sem.`));
        meta.appendChild(createEl('span', '', `${mod.lp} LP`));
        meta.appendChild(createEl('span', 'real-mod-card__term', mod.term));
        meta.appendChild(createEl('span', '', `${formatSws(mod)} SWS`));

        trigger.append(top, name, meta);
        trigger.addEventListener('click', () => {
          state.selectedCode = state.selectedCode === mod.code ? null : mod.code;
          renderCatalog(mod.code);
        });

        triggerByCode.set(mod.code, trigger);
        card.appendChild(trigger);

        if (isSelected) {
          card.appendChild(buildDetailPanel(mod, mod.code));
        }

        cardsContainer.appendChild(card);
      });

      if (focusCode && triggerByCode.has(focusCode)) {
        triggerByCode.get(focusCode).focus();
      }
    }

    function renderCatalog(focusCode = null) {
      const filtered = MODULES.filter(matchesFilters);
      const hasFilters = Boolean(state.semester || state.type || state.term);

      if (resetBtn) resetBtn.disabled = !hasFilters;
      if (countBadge) countBadge.textContent = `${filtered.length} von ${MODULES.length} Modulen`;

      tableBody.replaceChildren();
      if (cardsContainer) cardsContainer.replaceChildren();

      if (filtered.length === 0) {
        if (emptyHint && (tableWrap || cardsContainer)) {
          if (tableWrap) tableWrap.hidden = true;
          if (cardsContainer) cardsContainer.hidden = true;
          emptyHint.hidden = false;
        } else {
          const tr = createEl('tr');
          const td = createEl('td', '', 'Keine Module für die gewählten Filter gefunden.');
          td.colSpan = 7;
          tr.appendChild(td);
          tableBody.appendChild(tr);
        }
        return;
      }

      if (emptyHint) emptyHint.hidden = true;

      const useCards = Boolean(cardsContainer && mobileQuery && mobileQuery.matches);
      if (useCards) {
        if (tableWrap) tableWrap.hidden = true;
        cardsContainer.hidden = false;
        renderCardItems(filtered, focusCode);
      } else {
        if (cardsContainer) cardsContainer.hidden = true;
        if (tableWrap) tableWrap.hidden = false;
        renderTableRows(filtered, focusCode);
      }
    }

    function onFilterChange() {
      state.semester = semSelect.value;
      state.type = typeSelect.value;
      state.term = termSelect.value;
      state.selectedCode = null;
      renderCatalog();
    }

    semSelect.addEventListener('change', onFilterChange);
    typeSelect.addEventListener('change', onFilterChange);
    termSelect.addEventListener('change', onFilterChange);

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        semSelect.value = '';
        typeSelect.value = '';
        termSelect.value = '';
        onFilterChange();
      });
    }

    if (mobileQuery && typeof mobileQuery.addEventListener === 'function') {
      mobileQuery.addEventListener('change', () => renderCatalog());
    }

    renderCatalog();
  }

  initShowcaseTabs();

  mountModulesCatalog({
    semId: 'demo-cat-semester',
    typeId: 'demo-cat-type',
    termId: 'demo-cat-term',
    resetId: 'demo-cat-reset',
    countId: 'demo-catalog-count',
    tableWrapId: 'demo-catalog-table-wrap',
    tableBodyId: 'demo-catalog-table-body',
    cardsId: 'demo-catalog-cards',
    emptyHintId: 'demo-catalog-empty',
    initialSelectedCode: 'B34',
  });

  // 4b. Interaktive Studienplan-Demo mit Live-Regelprüfung (US-70)
  function mountStudyPlanDemo() {
    const columnsContainer = document.getElementById('demo-plan-columns');
    const totalLpEl = document.getElementById('demo-plan-total-lp');
    const passedInfoEl = document.getElementById('demo-plan-passed-info');
    const resetBtn = document.getElementById('demo-plan-reset');
// steht sicher, dass alle Elemente vorhanden sind, bevor wir fortfahren
    if (!columnsContainer || !totalLpEl || !resetBtn) return;
  

    const SEMESTERS = [
      { id: 'WS 2027', art: 'WS', order: 1 },
      { id: 'SS 2028', art: 'SS', order: 2 },
    ];
    const SEMESTER_ORDER = Object.fromEntries(SEMESTERS.map((s) => [s.id, s.order]));
    const MAX_LP_PER_SEMESTER = 30;
    const BASE_PASSED_CODES = ['B11', 'B13', 'B21', 'B24'];
    const INITIAL_PLAN_ENTRIES = [
      { code: 'B31', semester: 'WS 2027' },
      { code: 'B32', semester: 'WS 2027' },
      { code: 'B34', semester: 'WS 2027' },
      { code: 'B41', semester: 'WS 2027' },
      { code: 'B43', semester: 'SS 2028' },
      { code: 'B65', semester: 'SS 2028' },
      { code: 'B33', semester: 'SS 2028' },
    ];
// steht sicher, dass alle Module in INITIAL_PLAN_ENTRIES existieren
    let entries = INITIAL_PLAN_ENTRIES.map((item) => ({ ...item }));
    let passedCodes = new Set(BASE_PASSED_CODES);
    let openAddSemester = null;
    let confirmingDeleteCode = null;

    function getPassedLp() {
      let sum = 0;
      passedCodes.forEach((code) => {
        const mod = MODULE_MAP[code];
        if (mod) sum += mod.lp;
      });
      return sum;
    }

    function allSem1To3Passed() {
      return MODULES.filter((m) => m.semester <= 3).every((m) => passedCodes.has(m.code));
    }
// Prüft, ob eine Voraussetzung erfüllt ist, entweder durch bestandene Module oder geplante Module in früheren Semestern
    function isModuleSatisfied(reqCode, targetSemester) {
      if (passedCodes.has(reqCode)) return true;
      const planned = entries.find((e) => e.code === reqCode);
      if (!planned) return false;
      return (SEMESTER_ORDER[planned.semester] || 0) < (SEMESTER_ORDER[targetSemester] || 0);
    }
// Diese Funktion überprüft die Einhaltung der StuPO-Voraussetzungen und Turnusregelungen für ein Modul im Studienplan.
    function evaluateViolations(entry, semArt, passedLp) {
      const mod = MODULE_MAP[entry.code];
      if (!mod) return [];

      const violations = [];

      if (mod.term !== 'BEIDE' && mod.term !== semArt) {
        violations.push({
          severity: 'WARNUNG',
          message: `Turnus-Abweichung: ${mod.code} wird regulär im ${mod.term} angeboten (nicht im ${semArt}).`,
        });
      }
// Überprüft jede Voraussetzung des Moduls und fügt entsprechende Verstöße hinzu, falls sie nicht erfüllt sind.
      mod.prerequisites.forEach((prereq) => {
        if (prereq.kind === 'NOTWENDIG') {
          if (prereq.moduleCode) {
            if (!isModuleSatisfied(prereq.moduleCode, entry.semester)) {
              violations.push({
                severity: 'FEHLER',
                message: `Notwendige Voraussetzung fehlt: ${prereq.moduleCode} – ${prereq.moduleName}`,
              });
            }
          } else if (prereq.minLp != null) {
            const effectiveMin = prereq.minLp - (prereq.toleranceLp || 0);
            if (passedLp < effectiveMin) {
              violations.push({
                severity: 'FEHLER',
                message: `${formatPrerequisite(prereq)} (aktuell ${passedLp} LP bestanden)`,
              });
            }
          } else if (prereq.note && !allSem1To3Passed()) {
            violations.push({
              severity: 'FEHLER',
              message: prereq.note,
            });
          }
        } else if (prereq.kind === 'EMPFOHLEN') {
          if (prereq.moduleCode && !passedCodes.has(prereq.moduleCode)) {
            violations.push({
              severity: 'HINWEIS',
              message: `Empfohlene Voraussetzung nicht bestanden: ${prereq.moduleCode} – ${prereq.moduleName}`,
            });
          }
        }
      });
// Spezielle Regelprüfung für das Modul B65: Alle Module der Semester 1–3 müssen bestanden sein.
      if (mod.code === 'B65' && !allSem1To3Passed()) {
        violations.push({
          severity: 'FEHLER',
          message: 'RStPO § 25 Abs. 1 Satz 4: Alle Module der Semester 1–3 müssen bestanden sein.',
        });
      }

      return violations;
    }

    function buildEntryCard(entry, semMeta, passedLp) {
      const mod = MODULE_MAP[entry.code];
      if (!mod) return null;

      const isPassed = passedCodes.has(entry.code);
      const violations = evaluateViolations(entry, semMeta.art, passedLp);
      const hasError = violations.some((v) => v.severity === 'FEHLER');

      const cardClasses = ['plan-eintrag'];
      if (isPassed) cardClasses.push('plan-eintrag--bestanden');
      if (hasError) cardClasses.push('plan-eintrag--fehler');

      const card = createEl('article', cardClasses.join(' '));

      const kopf = createEl('div', 'plan-eintrag-kopf');
      const kopfLinks = createEl('div', 'plan-eintrag-kopf-links');
      kopfLinks.appendChild(createEl('strong', '', mod.code));
      kopfLinks.appendChild(createEl('span', 'plan-eintrag-lp', `${mod.lp} LP`));
      if (isPassed) {
        kopfLinks.appendChild(createEl('span', 'plan-badge-bestanden', '✓ bestanden'));
      }
      kopf.appendChild(kopfLinks);

      const fsBadge = createEl('span', 'plan-eintrag-fs', `FS ${mod.semester}`);
      fsBadge.title = 'Empfohlenes Fachsemester laut StuPO';
      kopf.appendChild(fsBadge);
      card.appendChild(kopf);

      card.appendChild(createEl('div', 'plan-eintrag-name', mod.name));
      card.appendChild(
        createEl(
          'div',
          'plan-eintrag-meta',
          `${mod.type === 'P' ? 'Pflicht' : 'Wahlpflicht'} · ${mod.swsV + mod.swsU} SWS · Turnus ${mod.term}`
        )
      );

      if (violations.length > 0) {
        const list = createEl('ul', 'plan-verstoesse');
        violations.forEach((v) => {
          const li = createEl('li', `plan-verstoss plan-verstoss--${v.severity}`);
          li.appendChild(createEl('span', 'plan-schwere', v.severity));
          li.appendChild(document.createTextNode(v.message));
          list.appendChild(li);
        });
        card.appendChild(list);
      }

      if (confirmingDeleteCode === entry.code) {
        const confirmBox = createEl('div', 'plan-bestaetigung');
        confirmBox.setAttribute('role', 'alertdialog');
        confirmBox.setAttribute('aria-label', `Entfernen von ${entry.code} bestätigen`);
        confirmBox.appendChild(createEl('span', '', `${entry.code} wirklich aus dem Plan entfernen?`));

        const yesBtn = createEl('button', 'plan-btn plan-btn--danger-solid', 'Entfernen');
        yesBtn.type = 'button';
        yesBtn.addEventListener('click', () => {
          entries = entries.filter((e) => e.code !== entry.code);
          confirmingDeleteCode = null;
          renderPlan();
        });

        const cancelBtn = createEl('button', 'plan-btn', 'Abbrechen');
        cancelBtn.type = 'button';
        cancelBtn.addEventListener('click', () => {
          confirmingDeleteCode = null;
          renderPlan();
        });

        confirmBox.append(yesBtn, cancelBtn);
        card.appendChild(confirmBox);
      } else {
        const actions = createEl('div', 'plan-aktionen');

        const moveSelect = createEl('select', 'demo-select plan-move-select');
        moveSelect.setAttribute('aria-label', `${entry.code} in anderes Semester verschieben`);
        const placeholderOpt = createEl('option', '', 'Verschieben nach…');
        placeholderOpt.value = '';
        moveSelect.appendChild(placeholderOpt);

        SEMESTERS.filter((s) => s.id !== entry.semester).forEach((target) => {
          const opt = createEl('option', '', target.id);
          opt.value = target.id;
          moveSelect.appendChild(opt);
        });

        moveSelect.addEventListener('change', () => {
          const targetSem = moveSelect.value;
          if (!targetSem) return;
          entries = entries.map((e) => (e.code === entry.code ? { ...e, semester: targetSem } : e));
          confirmingDeleteCode = null;
          renderPlan();
        });

        const passBtn = createEl(
          'button',
          `plan-btn${isPassed ? ' plan-btn--passed-active' : ''}`,
          isPassed ? 'Bestanden ✓' : 'Als bestanden'
        );
        passBtn.type = 'button';
        passBtn.setAttribute('aria-pressed', String(isPassed));
        passBtn.addEventListener('click', () => {
          if (passedCodes.has(entry.code)) {
            passedCodes.delete(entry.code);
          } else {
            passedCodes.add(entry.code);
          }
          renderPlan();
        });

        const deleteBtn = createEl('button', 'plan-btn plan-btn--danger', 'Entfernen');
        deleteBtn.type = 'button';
        deleteBtn.setAttribute('aria-label', `${entry.code} aus dem Plan entfernen`);
        deleteBtn.addEventListener('click', () => {
          confirmingDeleteCode = entry.code;
          openAddSemester = null;
          renderPlan();
        });

        actions.append(moveSelect, passBtn, deleteBtn);
        card.appendChild(actions);
      }

      return card;
    }

    function buildAddForm(semMeta) {
      const form = createEl('form', 'plan-add-form');
      const selectId = `demo-plan-add-select-${semMeta.art.toLowerCase()}`;

      const label = createEl('label', '', `Modul für ${semMeta.id} auswählen`);
      label.setAttribute('for', selectId);

      const select = createEl('select', 'demo-select');
      select.id = selectId;
      const defaultOpt = createEl('option', '', 'Modul wählen…');
      defaultOpt.value = '';
      select.appendChild(defaultOpt);

      const plannedSet = new Set(entries.map((e) => e.code));
      MODULES.forEach((mod) => {
        const isPlanned = plannedSet.has(mod.code);
        const isBasePassed = BASE_PASSED_CODES.includes(mod.code) && !isPlanned;
        let suffix = '';
        if (isPlanned) suffix = ' · schon im Plan';
        else if (isBasePassed) suffix = ' · bereits bestanden';

        const opt = createEl('option', '', `${mod.code} – ${mod.name} (${mod.lp} LP, ${mod.term})${suffix}`);
        opt.value = mod.code;
        if (isPlanned || isBasePassed) opt.disabled = true;
        select.appendChild(opt);
      });

      const actions = createEl('div', 'plan-add-actions');
      const submitBtn = createEl('button', 'plan-btn plan-btn--primary', 'Einplanen');
      submitBtn.type = 'submit';
      submitBtn.disabled = true;

      select.addEventListener('change', () => {
        submitBtn.disabled = !select.value;
      });

      const cancelBtn = createEl('button', 'plan-btn', 'Abbrechen');
      cancelBtn.type = 'button';
      cancelBtn.addEventListener('click', () => {
        openAddSemester = null;
        renderPlan();
      });

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!select.value) return;
        entries.push({ code: select.value, semester: semMeta.id });
        openAddSemester = null;
        renderPlan();
      });

      actions.append(submitBtn, cancelBtn);
      form.append(label, select, actions);
      return form;
    }

    function renderPlan() {
      const passedLp = getPassedLp();
      const totalPlannedLp = entries.reduce((sum, e) => sum + (MODULE_MAP[e.code]?.lp || 0), 0);

      totalLpEl.textContent = `Gesamt: ${totalPlannedLp} LP eingeplant (${passedLp} LP bestanden)`;
      if (passedInfoEl) {
        passedInfoEl.textContent = `Basis bestanden: ${BASE_PASSED_CODES.join(', ')} (${passedLp} LP)`;
      }

      columnsContainer.replaceChildren();

      SEMESTERS.forEach((semMeta) => {
        const semEntries = entries.filter((e) => e.semester === semMeta.id);
        const semLp = semEntries.reduce((sum, e) => sum + (MODULE_MAP[e.code]?.lp || 0), 0);
        const semSws = semEntries.reduce((sum, e) => {
          const mod = MODULE_MAP[e.code];
          return sum + (mod ? mod.swsV + mod.swsU : 0);
        }, 0);
        const isOverload = semLp > MAX_LP_PER_SEMESTER;

        const colCard = createEl('article', `plan-semester-card${isOverload ? ' ueberlast' : ''}`);
        colCard.setAttribute('aria-label', semMeta.id);

        const header = createEl('div', 'plan-semester-header');
        header.appendChild(createEl('h5', '', semMeta.id));

        const summen = createEl('div', 'plan-summen');
        const lpSpan = createEl('span', 'plan-summe plan-summe--lp');
        lpSpan.appendChild(createEl('strong', '', String(semLp)));
        lpSpan.appendChild(document.createTextNode(' LP'));

        const swsSpan = createEl('span', 'plan-summe');
        swsSpan.appendChild(createEl('strong', '', String(semSws)));
        swsSpan.appendChild(document.createTextNode(' SWS'));

        summen.append(lpSpan, swsSpan);
        header.appendChild(summen);
        colCard.appendChild(header);

        if (isOverload) {
          const warnBox = createEl('div', 'plan-warnung');
          warnBox.setAttribute('role', 'status');
          warnBox.appendChild(createEl('span', 'plan-warnung-icon', '⚠'));
          warnBox.appendChild(
            createEl(
              'span',
              '',
              `Überlast: ${semLp} LP überschreiten die empfohlene Grenze von ${MAX_LP_PER_SEMESTER} LP pro Semester.`
            )
          );
          colCard.appendChild(warnBox);
        }

        const list = createEl('div', 'plan-eintraege');
        if (semEntries.length === 0) {
          list.appendChild(createEl('p', 'plan-leer-hinweis', 'Keine Module in diesem Semester eingeplant.'));
        } else {
          semEntries.forEach((entry) => {
            const card = buildEntryCard(entry, semMeta, passedLp);
            if (card) list.appendChild(card);
          });
        }
        colCard.appendChild(list);

        if (openAddSemester === semMeta.id) {
          colCard.appendChild(buildAddForm(semMeta));
        } else {
          const addBtn = createEl('button', 'plan-btn plan-add-trigger', '+ Modul hinzufügen');
          addBtn.type = 'button';
          addBtn.addEventListener('click', () => {
            openAddSemester = semMeta.id;
            confirmingDeleteCode = null;
            renderPlan();
          });
          colCard.appendChild(addBtn);
        }

        columnsContainer.appendChild(colCard);
      });
    }

    resetBtn.addEventListener('click', () => {
      entries = INITIAL_PLAN_ENTRIES.map((item) => ({ ...item }));
      passedCodes = new Set(BASE_PASSED_CODES);
      openAddSemester = null;
      confirmingDeleteCode = null;
      renderPlan();
    });

    renderPlan();
  }

  mountStudyPlanDemo();

  // 5. Aktive Navigations-Hervorhebung (Scroll-Spy) & Scroll-Reveal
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
