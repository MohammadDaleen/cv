(function () {
  'use strict';

  const VFS = window.VFS;
  if (!VFS) {
    throw new Error('VFS module not loaded.');
  }

  const MOBILE_BREAKPOINT = 768;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const PANEL_TABS = ['problems', 'output', 'debug', 'terminal'];

  function isMobileViewport() {
    return window.innerWidth < MOBILE_BREAKPOINT;
  }

  function isSafeHref(href) {
    return typeof href === 'string' && (href.startsWith('https://') || href.startsWith('mailto:'));
  }

  const ALL_VISIBLE_NAMES = VFS.VISIBLE_FILES.map(function (f) { return f.name; });

  const state = {
    openTabs: ALL_VISIBLE_NAMES.slice(),
    activeTab: 'README.md',
    sidebarOpen: !isMobileViewport(),
    sidebarWidth: 272,
    terminalOpen: !isMobileViewport(),
    terminalMaximized: false,
    terminalHeight: 225,
    activePanelTab: 'terminal',
    viewMode: 'code',
    wordWrap: true,
    imageZoom: 'fit',
    history: [],
    historyIdx: -1
  };

  // DOM References (Shared Contract §6.1)
  const el = {
    workbench: document.getElementById('workbench'),
    sidebar: document.getElementById('sidebar'),
    sidebarResizer: document.getElementById('sidebar-resizer'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    explorerTree: document.getElementById('explorer-tree'),
    filesSection: document.getElementById('files-section'),
    filesSectionToggle: document.getElementById('files-section-toggle'),
    contactSection: document.getElementById('contact-section'),
    contactSectionToggle: document.getElementById('contact-section-toggle'),
    contactList: document.getElementById('contact-list'),
    tabBar: document.getElementById('tab-bar'),
    crumbFile: document.getElementById('crumb-file'),
    breadcrumbsBar: document.getElementById('breadcrumbs-bar'),
    viewModeToggle: document.getElementById('view-mode-toggle'),
    modeCodeBtn: document.getElementById('mode-code-btn'),
    modeReaderBtn: document.getElementById('mode-reader-btn'),
    wrapToggleBtn: document.getElementById('wrap-toggle-btn'),
    editorColumn: document.getElementById('editor-column'),
    editorArea: document.getElementById('editor-area'),
    editorViewport: document.getElementById('editor-viewport'),
    codeView: document.getElementById('code-view'),
    readerView: document.getElementById('reader-view'),
    imagePreview: document.getElementById('image-preview'),
    imageMeta: document.getElementById('image-meta'),
    imageCanvas: document.getElementById('image-canvas'),
    previewImg: document.getElementById('preview-img'),
    zoomFitBtn: document.getElementById('zoom-fit-btn'),
    zoom100Btn: document.getElementById('zoom-100-btn'),
    zoom150Btn: document.getElementById('zoom-150-btn'),
    emptyWatermark: document.getElementById('empty-watermark'),
    reopenAllBtn: document.getElementById('reopen-all-btn'),
    reopenTabsSidebarBtn: document.getElementById('reopen-tabs-sidebar-btn'),
    terminalPanel: document.getElementById('terminal-panel'),
    terminalResizer: document.getElementById('terminal-resizer'),
    problemsTabBtn: document.getElementById('problems-tab-btn'),
    outputTabBtn: document.getElementById('output-tab-btn'),
    debugTabBtn: document.getElementById('debug-tab-btn'),
    terminalTabBtn: document.getElementById('terminal-tab-btn'),
    problemsView: document.getElementById('problems-view'),
    outputView: document.getElementById('output-view'),
    debugView: document.getElementById('debug-view'),
    terminalBody: document.getElementById('terminal-body'),
    terminalOutput: document.getElementById('terminal-output'),
    terminalForm: document.getElementById('terminal-form'),
    terminalInput: document.getElementById('terminal-input'),
    terminalClearBtn: document.getElementById('terminal-clear-btn'),
    terminalMaxBtn: document.getElementById('terminal-max-btn'),
    terminalCloseBtn: document.getElementById('terminal-close-btn'),
    statusLang: document.getElementById('status-lang'),
    statusDiagBtn: document.getElementById('status-diag-btn'),
    statusTerminalBtn: document.getElementById('status-terminal-btn'),
    statusGitBtn: document.getElementById('status-git-btn'),
    activityExplorer: document.getElementById('activity-explorer'),
    activitySearch: document.getElementById('activity-search'),
    activityGit: document.getElementById('activity-git'),
    activityTerminal: document.getElementById('activity-terminal'),
    mobileSidebarBtn: document.getElementById('mobile-sidebar-btn'),
    closeSidebarBtn: document.getElementById('close-sidebar-btn'),
    titleSidebarToggle: document.getElementById('title-sidebar-toggle'),
    titleTerminalToggle: document.getElementById('title-terminal-toggle'),
    commandSearchBtn: document.getElementById('command-search-btn'),
    menuFileBtn: document.getElementById('menu-file-btn'),
    menuEditBtn: document.getElementById('menu-edit-btn'),
    menuViewBtn: document.getElementById('menu-view-btn'),
    menuTerminalBtn: document.getElementById('menu-terminal-btn'),
    menuHelpBtn: document.getElementById('menu-help-btn')
  };

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    return node;
  }

  // Crisp Colored Inline SVG File Icons (§4.3)
  function createFileIcon(iconType) {
    const svg = svgEl('svg', {
      viewBox: '0 0 16 16',
      width: 16,
      height: 16,
      'aria-hidden': 'true',
      class: 'file-icon file-icon-' + (iconType || 'default')
    });
    svg.style.flexShrink = '0';

    switch (iconType) {
      case 'md': {
        svg.appendChild(svgEl('rect', {
          x: 1, y: 2.5, width: 14, height: 11, rx: 1.6,
          fill: 'none', stroke: '#519aba', 'stroke-width': 1.3
        }));
        svg.appendChild(svgEl('path', {
          d: 'M3.4 10.5V5.5L5.2 7.8L7 5.5V10.5',
          fill: 'none', stroke: '#519aba', 'stroke-width': 1.25,
          'stroke-linecap': 'round', 'stroke-linejoin': 'round'
        }));
        svg.appendChild(svgEl('path', {
          d: 'M10.8 5.4V10.2M10.8 10.2L9.1 8.5M10.8 10.2L12.5 8.5',
          fill: 'none', stroke: '#519aba', 'stroke-width': 1.25,
          'stroke-linecap': 'round', 'stroke-linejoin': 'round'
        }));
        break;
      }

      case 'ts': {
        svg.appendChild(svgEl('rect', {
          x: 1.5, y: 1.5, width: 13, height: 13, rx: 2.2,
          fill: '#3178c6'
        }));
        svg.appendChild(svgEl('path', {
          d: 'M4.2 7.3H8.2M6.2 7.3V12.2',
          fill: 'none', stroke: '#ffffff', 'stroke-width': 1.35,
          'stroke-linecap': 'square'
        }));
        svg.appendChild(svgEl('path', {
          d: 'M12.3 8.1C12.3 7.5 11.7 7.2 10.9 7.2C10.1 7.2 9.5 7.6 9.5 8.2C9.5 8.9 10.2 9.2 11 9.5C11.8 9.8 12.4 10.1 12.4 10.9C12.4 11.7 11.7 12.2 10.8 12.2C9.9 12.2 9.3 11.8 9.2 11.2',
          fill: 'none', stroke: '#ffffff', 'stroke-width': 1.25,
          'stroke-linecap': 'round'
        }));
        break;
      }

      case 'yaml': {
        svg.appendChild(svgEl('rect', { x: 2, y: 3.1, width: 2, height: 2, rx: 0.6, fill: '#cb4b4b' }));
        svg.appendChild(svgEl('rect', { x: 5.2, y: 3.2, width: 8.8, height: 1.8, rx: 0.9, fill: '#e06c75' }));
        svg.appendChild(svgEl('rect', { x: 4, y: 7, width: 2, height: 2, rx: 0.6, fill: '#e06c75' }));
        svg.appendChild(svgEl('rect', { x: 7.2, y: 7.1, width: 6.8, height: 1.8, rx: 0.9, fill: '#cb4b4b' }));
        svg.appendChild(svgEl('rect', { x: 4, y: 10.9, width: 2, height: 2, rx: 0.6, fill: '#cb4b4b' }));
        svg.appendChild(svgEl('rect', { x: 7.2, y: 11, width: 5.4, height: 1.8, rx: 0.9, fill: '#e06c75' }));
        break;
      }

      case 'py': {
        svg.appendChild(svgEl('path', {
          d: 'M7.9 1.5C5.2 1.5 5.4 2.7 5.4 2.7V4H8.1V4.5H4.2C4.2 4.5 2 4.3 2 7C2 9.7 3.9 9.6 3.9 9.6H5.1V8.2C5.1 8.2 5 6.3 6.9 6.3H9.7C9.7 6.3 11.3 6.3 11.3 4.8V2.9C11.3 2.9 11.5 1.5 7.9 1.5ZM6.4 2.4A0.55 0.55 0 1 1 6.4 3.5A0.55 0.55 0 1 1 6.4 2.4Z',
          fill: '#3776ab'
        }));
        svg.appendChild(svgEl('path', {
          d: 'M8.1 14.5C10.8 14.5 10.6 13.3 10.6 13.3V12H7.9V11.5H11.8C11.8 11.5 14 11.7 14 9C14 6.3 12.1 6.4 12.1 6.4H10.9V7.8C10.9 7.8 11 9.7 9.1 9.7H6.3C6.3 9.7 4.7 9.7 4.7 11.2V13.1C4.7 13.1 4.5 14.5 8.1 14.5ZM9.6 13.6A0.55 0.55 0 1 1 9.6 12.5A0.55 0.55 0 1 1 9.6 13.6Z',
          fill: '#ffd43b'
        }));
        break;
      }

      case 'sql': {
        svg.appendChild(svgEl('ellipse', {
          cx: 8, cy: 4, rx: 5.2, ry: 1.8,
          fill: 'none', stroke: '#e38c00', 'stroke-width': 1.3
        }));
        svg.appendChild(svgEl('path', {
          d: 'M2.8 4V12C2.8 13 5.1 13.8 8 13.8C10.9 13.8 13.2 13 13.2 12V4',
          fill: 'none', stroke: '#e38c00', 'stroke-width': 1.3
        }));
        svg.appendChild(svgEl('path', {
          d: 'M2.8 8C2.8 9 5.1 9.8 8 9.8C10.9 9.8 13.2 9 13.2 8',
          fill: 'none', stroke: '#e38c00', 'stroke-width': 1.3
        }));
        break;
      }

      case 'img': {
        svg.appendChild(svgEl('rect', {
          x: 1.8, y: 2.5, width: 12.4, height: 11, rx: 1.6,
          fill: 'none', stroke: '#a074c4', 'stroke-width': 1.3
        }));
        svg.appendChild(svgEl('circle', {
          cx: 5.4, cy: 6, r: 1.15,
          fill: '#a074c4'
        }));
        svg.appendChild(svgEl('path', {
          d: 'M3.2 11.8L6.5 8.4L8.8 10.6L10.7 8.8L13.1 11.8Z',
          fill: '#a074c4'
        }));
        break;
      }

      case 'cfg': {
        svg.appendChild(svgEl('path', {
          d: 'M9.2 1.8H6.8L6.4 3.3C6 3.5 5.6 3.7 5.2 3.9L3.8 3.2L2.1 4.9L2.8 6.3C2.6 6.7 2.4 7.1 2.2 7.5L0.8 7.9V10.1L2.2 10.5C2.4 10.9 2.6 11.3 2.8 11.7L2.1 13.1L3.8 14.8L5.2 14.1C5.6 14.3 6 14.5 6.4 14.7L6.8 16.2H9.2L9.6 14.7C10 14.5 10.4 14.3 10.8 14.1L12.2 14.8L13.9 13.1L13.2 11.7C13.4 11.3 13.6 10.9 13.8 10.5L15.2 10.1V7.9L13.8 7.5C13.6 7.1 13.4 6.7 13.2 6.3L13.9 4.9L12.2 3.2L10.8 3.9C10.4 3.7 10 3.5 9.6 3.3L9.2 1.8ZM8 11.2A2.2 2.2 0 1 1 8 6.8A2.2 2.2 0 1 1 8 11.2Z',
          fill: '#8b949e',
          transform: 'translate(0 -1)'
        }));
        break;
      }

      default: {
        svg.appendChild(svgEl('path', {
          d: 'M3.5 2H9.5L12.5 5V14H3.5V2Z',
          fill: 'none', stroke: '#8b949e', 'stroke-width': 1.3, 'stroke-linejoin': 'round'
        }));
      }
    }

    return svg;
  }

  function createCloseIcon() {
    const svg = svgEl('svg', {
      viewBox: '0 0 16 16',
      width: 12,
      height: 12,
      fill: 'currentColor',
      'aria-hidden': 'true'
    });
    svg.appendChild(svgEl('path', {
      d: 'M8 7.293l3.646-3.647.708.708L8.707 8l3.647 3.646-.708.708L8 8.707l-3.646 3.647-.708-.708L7.293 8 3.646 4.354l.708-.708L8 7.293z'
    }));
    return svg;
  }

  function createSafeLink(href, label, className) {
    if (!isSafeHref(href)) {
      const span = document.createElement('span');
      if (className) span.className = className;
      span.textContent = label || '';
      return span;
    }
    const a = document.createElement('a');
    if (className) a.className = className;
    a.href = href;
    a.textContent = label || href;
    if (!href.startsWith('mailto:')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }

  // Rendering: Sidebar & Tabs
  function renderExplorer() {
    if (!el.explorerTree) return;
    el.explorerTree.textContent = '';
    VFS.VISIBLE_FILES.forEach(function (file) {
      const li = document.createElement('li');
      li.setAttribute('role', 'treeitem');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'explorer-item' + (state.activeTab === file.name ? ' is-active' : '');
      btn.dataset.file = file.name;
      btn.title = file.name + ' (' + file.modeLabel + ')';

      btn.appendChild(createFileIcon(file.iconType));

      const nameSpan = document.createElement('span');
      nameSpan.className = 'explorer-item-name';
      nameSpan.textContent = file.name;
      btn.appendChild(nameSpan);

      const langSpan = document.createElement('span');
      langSpan.className = 'explorer-item-lang';
      langSpan.textContent = file.language === 'image' ? 'png' : file.name.split('.').pop();
      btn.appendChild(langSpan);

      btn.addEventListener('click', function () {
        openFile(file.name);
        if (isMobileViewport()) {
          setSidebarOpen(false);
        }
      });

      li.appendChild(btn);
      el.explorerTree.appendChild(li);
    });
  }

  function renderTabs() {
    if (!el.tabBar) return;
    el.tabBar.textContent = '';
    state.openTabs.forEach(function (fileName) {
      const file = VFS.FILE_MAP[fileName];
      if (!file) return;

      const isActive = state.activeTab === fileName;
      const tab = document.createElement('div');
      tab.className = 'editor-tab' + (isActive ? ' is-active' : '');
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
      tab.dataset.file = fileName;

      tab.appendChild(createFileIcon(file.iconType));

      const label = document.createElement('span');
      label.className = 'tab-label';
      label.textContent = file.name;
      tab.appendChild(label);

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'tab-close';
      closeBtn.setAttribute('aria-label', 'Close ' + file.name);
      closeBtn.title = 'Close ' + file.name;
      closeBtn.appendChild(createCloseIcon());

      closeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeTab(fileName);
      });

      tab.addEventListener('click', function () {
        setActiveTab(fileName);
      });

      tab.addEventListener('keydown', function (e) {
        if (e.target !== tab) return;
        const idx = state.openTabs.indexOf(fileName);
        if (idx === -1) return;

        let nextIdx = null;
        if (e.key === 'ArrowRight') {
          nextIdx = (idx + 1) % state.openTabs.length;
        } else if (e.key === 'ArrowLeft') {
          nextIdx = (idx - 1 + state.openTabs.length) % state.openTabs.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = state.openTabs.length - 1;
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveTab(fileName, true);
          return;
        }

        if (nextIdx !== null) {
          e.preventDefault();
          setActiveTab(state.openTabs[nextIdx], true);
        }
      });

      tab.addEventListener('auxclick', function (e) {
        if (e.button === 1) {
          e.preventDefault();
          closeTab(fileName);
        }
      });

      tab.appendChild(closeBtn);
      el.tabBar.appendChild(tab);
    });
  }

  function renderCodeView(file) {
    if (!el.codeView) return;
    el.codeView.classList.toggle('is-wrapped', state.wordWrap);
    el.codeView.textContent = '';

    const fragment = document.createDocumentFragment();
    file.lines.forEach(function (tokens, idx) {
      const row = document.createElement('div');
      row.className = 'code-line';

      const gutter = document.createElement('span');
      gutter.className = 'line-num';
      gutter.textContent = String(idx + 1);
      row.appendChild(gutter);

      const content = document.createElement('span');
      content.className = 'line-content';

      if (!tokens || tokens.length === 0) {
        content.textContent = ' ';
      } else {
        tokens.forEach(function (tok) {
          const kind = tok[0];
          const text = tok[1];
          const href = tok[2];

          if (kind === 'link' && isSafeHref(href)) {
            content.appendChild(createSafeLink(href, text, 'tok-link'));
          } else if (kind === 'file' && href) {
            const fbtn = document.createElement('button');
            fbtn.type = 'button';
            fbtn.className = 'tok-file-btn';
            fbtn.textContent = text;
            fbtn.title = 'Open ' + href;
            fbtn.addEventListener('click', function () {
              openFile(href);
            });
            content.appendChild(fbtn);
          } else {
            const span = document.createElement('span');
            if (kind !== 'plain') {
              span.className = 'tok-' + kind;
            }
            span.textContent = text;
            content.appendChild(span);
          }
        });
      }

      row.appendChild(content);
      fragment.appendChild(row);
    });

    el.codeView.appendChild(fragment);
  }

  function renderReaderView(file) {
    if (!el.readerView) return;
    el.readerView.textContent = '';

    const data = file.readerData;
    const container = document.createElement('article');
    container.className = 'reader-container';

    if (!data) {
      const header = document.createElement('header');
      header.className = 'reader-header';
      const h1 = document.createElement('h1');
      h1.className = 'reader-title';
      h1.textContent = file.name;
      header.appendChild(h1);
      container.appendChild(header);

      const prose = document.createElement('div');
      prose.className = 'reader-prose';
      file.plainLines.forEach(function (line) {
        if (line.trim()) {
          const p = document.createElement('p');
          p.textContent = line;
          prose.appendChild(p);
        }
      });
      container.appendChild(prose);
      el.readerView.appendChild(container);
      return;
    }

    const header = document.createElement('header');
    header.className = 'reader-header';

    if (data.badge) {
      const badge = document.createElement('div');
      badge.className = 'reader-badge';
      badge.textContent = data.badge;
      header.appendChild(badge);
    }

    if (data.title) {
      const h1 = document.createElement('h1');
      h1.className = 'reader-title';
      h1.textContent = data.title;
      header.appendChild(h1);
    }

    if (data.subtitle) {
      const sub = document.createElement('p');
      sub.className = 'reader-subtitle';
      sub.textContent = data.subtitle;
      header.appendChild(sub);
    }

    container.appendChild(header);

    const sections = Array.isArray(data.sections) ? data.sections : [];
    sections.forEach(function (sec) {
      const sectionEl = document.createElement('section');
      sectionEl.className = 'reader-section';

      if (sec.heading) {
        const h2 = document.createElement('h2');
        h2.className = 'reader-section-title';
        h2.textContent = sec.heading;
        sectionEl.appendChild(h2);
      }

      if (sec.kind === 'prose' && Array.isArray(sec.paragraphs)) {
        const proseWrap = document.createElement('div');
        proseWrap.className = 'reader-prose';
        sec.paragraphs.forEach(function (text) {
          const p = document.createElement('p');
          p.textContent = text;
          proseWrap.appendChild(p);
        });
        sectionEl.appendChild(proseWrap);
      } else if (sec.kind === 'links' && Array.isArray(sec.items)) {
        const linksGrid = document.createElement('div');
        linksGrid.className = 'reader-links';
        sec.items.forEach(function (item) {
          const row = document.createElement('div');
          row.className = 'reader-link-item';

          if (item.label) {
            const labelEl = document.createElement('span');
            labelEl.className = 'reader-link-label';
            labelEl.textContent = item.label;
            row.appendChild(labelEl);
          }

          if (item.fileTarget) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'reader-link-action';
            btn.textContent = item.value || item.fileTarget;
            btn.title = 'Open ' + item.fileTarget;
            btn.addEventListener('click', function () {
              openFile(item.fileTarget);
            });
            row.appendChild(btn);
          } else if (isSafeHref(item.href)) {
            row.appendChild(createSafeLink(item.href, item.value || item.href, 'reader-link-action'));
          } else if (item.value) {
            const valEl = document.createElement('span');
            valEl.className = 'reader-link-value';
            valEl.textContent = item.value;
            row.appendChild(valEl);
          }

          if (item.note) {
            const noteEl = document.createElement('span');
            noteEl.className = 'reader-link-note';
            noteEl.textContent = item.note;
            row.appendChild(noteEl);
          }

          linksGrid.appendChild(row);
        });
        sectionEl.appendChild(linksGrid);
      } else if (sec.kind === 'cards' && Array.isArray(sec.cards)) {
        const cardsGrid = document.createElement('div');
        cardsGrid.className = 'reader-cards';
        sec.cards.forEach(function (card) {
          const cardEl = document.createElement('article');
          cardEl.className = 'reader-card';

          const head = document.createElement('div');
          head.className = 'reader-card-header';

          const titleEl = document.createElement('h3');
          titleEl.className = 'reader-card-title';
          titleEl.textContent = card.title || '';
          head.appendChild(titleEl);

          if (card.meta) {
            const metaEl = document.createElement('span');
            metaEl.className = 'reader-card-meta';
            metaEl.textContent = card.meta;
            head.appendChild(metaEl);
          }
          cardEl.appendChild(head);

          if (card.subtitle) {
            const subEl = document.createElement('div');
            subEl.className = 'reader-card-subtitle';
            subEl.textContent = card.subtitle;
            cardEl.appendChild(subEl);
          }

          if (card.description) {
            const descEl = document.createElement('p');
            descEl.className = 'reader-card-desc';
            descEl.textContent = card.description;
            cardEl.appendChild(descEl);
          }

          if (Array.isArray(card.tags) && card.tags.length > 0) {
            const tagsWrap = document.createElement('div');
            tagsWrap.className = 'reader-tags';
            card.tags.forEach(function (tagText) {
              const tag = document.createElement('span');
              tag.className = 'reader-tag';
              tag.textContent = tagText;
              tagsWrap.appendChild(tag);
            });
            cardEl.appendChild(tagsWrap);
          }

          if (isSafeHref(card.href)) {
            cardEl.appendChild(createSafeLink(card.href, card.linkLabel || card.href, 'reader-card-link'));
          }

          cardsGrid.appendChild(cardEl);
        });
        sectionEl.appendChild(cardsGrid);
      } else if (sec.kind === 'list' && Array.isArray(sec.items)) {
        const ul = document.createElement('ul');
        ul.className = 'reader-list';
        sec.items.forEach(function (item) {
          const li = document.createElement('li');
          li.className = 'reader-list-item';

          const mainRow = document.createElement('div');
          mainRow.className = 'reader-list-main';

          const titleEl = document.createElement('span');
          titleEl.className = 'reader-list-title';
          titleEl.textContent = item.title || '';
          mainRow.appendChild(titleEl);

          if (item.note) {
            const noteEl = document.createElement('div');
            noteEl.className = 'reader-list-note';
            noteEl.textContent = item.note;
            mainRow.appendChild(noteEl);
          }
          li.appendChild(mainRow);

          if (item.value || isSafeHref(item.href)) {
            const sideRow = document.createElement('div');
            sideRow.className = 'reader-list-side';

            if (item.value) {
              const valEl = document.createElement('span');
              valEl.className = 'reader-list-value';
              valEl.textContent = item.value;
              sideRow.appendChild(valEl);
            }

            if (isSafeHref(item.href)) {
              sideRow.appendChild(createSafeLink(item.href, item.linkLabel || item.href, 'reader-list-link'));
            }
            li.appendChild(sideRow);
          }

          ul.appendChild(li);
        });
        sectionEl.appendChild(ul);
      }

      container.appendChild(sectionEl);
    });

    el.readerView.appendChild(container);
  }

  function updateViewModeUI() {
    const isCode = state.viewMode === 'code';
    if (el.modeCodeBtn) {
      el.modeCodeBtn.classList.toggle('is-active', isCode);
      el.modeCodeBtn.setAttribute('aria-pressed', isCode ? 'true' : 'false');
    }
    if (el.modeReaderBtn) {
      el.modeReaderBtn.classList.toggle('is-active', !isCode);
      el.modeReaderBtn.setAttribute('aria-pressed', !isCode ? 'true' : 'false');
    }
  }

  function renderEditor() {
    const file = state.activeTab ? VFS.FILE_MAP[state.activeTab] : null;

    if (!file) {
      if (el.codeView) el.codeView.classList.add('hidden');
      if (el.readerView) el.readerView.classList.add('hidden');
      if (el.imagePreview) el.imagePreview.classList.add('hidden');
      if (el.emptyWatermark) el.emptyWatermark.classList.remove('hidden');
      if (el.breadcrumbsBar) el.breadcrumbsBar.classList.add('hidden');
      if (el.viewModeToggle) el.viewModeToggle.classList.add('hidden');
      if (el.wrapToggleBtn) el.wrapToggleBtn.classList.add('hidden');
      if (el.statusLang) el.statusLang.textContent = 'Plain Text';
      return;
    }

    if (el.emptyWatermark) el.emptyWatermark.classList.add('hidden');
    if (el.breadcrumbsBar) el.breadcrumbsBar.classList.remove('hidden');
    if (el.crumbFile) el.crumbFile.textContent = file.name;
    if (el.statusLang) el.statusLang.textContent = file.modeLabel;

    if (file.type === 'image') {
      if (el.codeView) el.codeView.classList.add('hidden');
      if (el.readerView) el.readerView.classList.add('hidden');
      if (el.viewModeToggle) el.viewModeToggle.classList.add('hidden');
      if (el.wrapToggleBtn) el.wrapToggleBtn.classList.add('hidden');
      if (el.imagePreview) el.imagePreview.classList.remove('hidden');
      updateImagePreviewMeta();
      updateImageZoomUI();
      return;
    }

    if (el.imagePreview) el.imagePreview.classList.add('hidden');
    if (el.viewModeToggle) el.viewModeToggle.classList.remove('hidden');
    updateViewModeUI();

    if (state.viewMode === 'reader') {
      if (el.codeView) el.codeView.classList.add('hidden');
      if (el.wrapToggleBtn) el.wrapToggleBtn.classList.add('hidden');
      if (el.readerView) el.readerView.classList.remove('hidden');
      renderReaderView(file);
    } else {
      if (el.readerView) el.readerView.classList.add('hidden');
      if (el.codeView) el.codeView.classList.remove('hidden');
      if (el.wrapToggleBtn) el.wrapToggleBtn.classList.remove('hidden');
      updateWrapUI();
      renderCodeView(file);
    }

    if (el.editorViewport) {
      el.editorViewport.scrollTop = 0;
    }
  }

  function updateImagePreviewMeta() {
    if (!el.imageMeta || !el.previewImg) return;
    const file = VFS.FILE_MAP['profile.png'];
    const kb = file ? Math.round(file.size / 1024) : 596;
    const w = el.previewImg.naturalWidth;
    const h = el.previewImg.naturalHeight;
    if (w > 0 && h > 0) {
      el.imageMeta.textContent = 'PNG · ' + w + ' × ' + h + ' px · ' + kb + ' KB';
    } else {
      el.imageMeta.textContent = 'PNG · ' + kb + ' KB';
    }
  }

  function updateImageZoomUI() {
    if (!el.imageCanvas) return;
    el.imageCanvas.classList.remove('zoom-fit', 'zoom-100', 'zoom-150');
    el.imageCanvas.classList.add('zoom-' + state.imageZoom);
    if (el.zoomFitBtn) el.zoomFitBtn.classList.toggle('is-active', state.imageZoom === 'fit');
    if (el.zoom100Btn) el.zoom100Btn.classList.toggle('is-active', state.imageZoom === '100');
    if (el.zoom150Btn) el.zoom150Btn.classList.toggle('is-active', state.imageZoom === '150');
  }

  function updateWrapUI() {
    if (el.wrapToggleBtn) {
      el.wrapToggleBtn.textContent = state.wordWrap ? 'Wrap: On' : 'Wrap: Off';
      el.wrapToggleBtn.classList.toggle('is-active', state.wordWrap);
      el.wrapToggleBtn.setAttribute('aria-pressed', state.wordWrap ? 'true' : 'false');
    }
    if (el.codeView) {
      el.codeView.classList.toggle('is-wrapped', state.wordWrap);
    }
  }

  function updateSidebarUI() {
    if (el.sidebar) {
      el.sidebar.classList.toggle('is-collapsed', !state.sidebarOpen);
      if (!isMobileViewport()) {
        el.sidebar.style.width = state.sidebarWidth + 'px';
        el.sidebar.style.minWidth = state.sidebarWidth + 'px';
      } else {
        el.sidebar.style.width = '';
        el.sidebar.style.minWidth = '';
      }
    }
    if (el.sidebarBackdrop) el.sidebarBackdrop.classList.toggle('is-open', state.sidebarOpen && isMobileViewport());
    if (el.activityExplorer) el.activityExplorer.classList.toggle('is-active', state.sidebarOpen);
    if (el.titleSidebarToggle) el.titleSidebarToggle.classList.toggle('is-active', state.sidebarOpen);
  }

  function updateTerminalMaxChevron() {
    if (!el.terminalMaxBtn) return;
    const isMax = state.terminalOpen && state.terminalMaximized;
    el.terminalMaxBtn.classList.toggle('is-active', isMax);
    el.terminalMaxBtn.setAttribute('aria-pressed', isMax ? 'true' : 'false');
    el.terminalMaxBtn.setAttribute('aria-label', isMax ? 'Restore Panel Size' : 'Maximize Panel Size');
    el.terminalMaxBtn.title = isMax ? 'Restore Panel Size' : 'Maximize Panel Size';
  }

  function updateTerminalUI() {
    if (el.terminalPanel) {
      el.terminalPanel.classList.toggle('is-collapsed', !state.terminalOpen);
      el.terminalPanel.classList.toggle('is-maximized', state.terminalOpen && state.terminalMaximized);
      if (!isMobileViewport() && !state.terminalMaximized) {
        el.terminalPanel.style.height = state.terminalHeight + 'px';
      } else if (isMobileViewport() || state.terminalMaximized) {
        el.terminalPanel.style.height = '';
      }
    }
    if (el.workbench) {
      el.workbench.classList.toggle('mobile-terminal-open', state.terminalOpen && isMobileViewport());
    }
    if (el.activityTerminal) el.activityTerminal.classList.toggle('is-active', state.terminalOpen);
    if (el.statusTerminalBtn) el.statusTerminalBtn.classList.toggle('is-active', state.terminalOpen);
    if (el.titleTerminalToggle) el.titleTerminalToggle.classList.toggle('is-active', state.terminalOpen);
    updateTerminalMaxChevron();
    updatePanelTabsUI();
  }

  function getPanelTabElements() {
    return {
      problems: { btn: el.problemsTabBtn, view: el.problemsView },
      output: { btn: el.outputTabBtn, view: el.outputView },
      debug: { btn: el.debugTabBtn, view: el.debugView },
      terminal: { btn: el.terminalTabBtn, view: el.terminalBody }
    };
  }

  function updatePanelTabsUI() {
    const map = getPanelTabElements();
    PANEL_TABS.forEach(function (key) {
      const entry = map[key];
      const isActive = state.activePanelTab === key;
      if (entry.btn) {
        entry.btn.classList.toggle('is-active', isActive);
        entry.btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        entry.btn.setAttribute('tabindex', isActive ? '0' : '-1');
      }
      if (entry.view) {
        entry.view.classList.toggle('hidden', !isActive);
      }
    });
  }

  function setActivePanelTab(tabName, focusTabBtn) {
    const normalized = PANEL_TABS.indexOf(tabName) !== -1 ? tabName : 'terminal';
    state.activePanelTab = normalized;
    updatePanelTabsUI();

    if (focusTabBtn) {
      const entry = getPanelTabElements()[normalized];
      if (entry && entry.btn) {
        entry.btn.focus();
      }
    } else if (state.activePanelTab === 'terminal' && state.terminalOpen && el.terminalInput) {
      el.terminalInput.focus();
    }
  }

  // Tab & Panel Actions
  function setActiveTab(fileName, focusTab) {
    if (!VFS.FILE_MAP[fileName]) return;
    if (state.openTabs.indexOf(fileName) === -1) {
      state.openTabs.push(fileName);
    }
    state.activeTab = fileName;
    renderTabs();
    renderExplorer();
    renderEditor();

    if (el.tabBar) {
      const activeTabEl = el.tabBar.querySelector('.editor-tab.is-active');
      if (activeTabEl) {
        if (typeof activeTabEl.scrollIntoView === 'function') {
          activeTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
        if (focusTab) {
          activeTabEl.focus();
        }
      }
    }
  }

  function openFile(fileName) {
    const file = VFS.FILE_MAP[fileName];
    if (!file) return false;
    setActiveTab(file.name);
    return true;
  }

  function closeTab(fileName) {
    const idx = state.openTabs.indexOf(fileName);
    if (idx === -1) return;
    state.openTabs.splice(idx, 1);

    if (state.activeTab === fileName) {
      if (state.openTabs.length === 0) {
        state.activeTab = null;
      } else {
        const nextIdx = idx < state.openTabs.length ? idx : state.openTabs.length - 1;
        state.activeTab = state.openTabs[nextIdx];
      }
    }
    renderTabs();
    renderExplorer();
    renderEditor();
  }

  function closeAllTabs() {
    state.openTabs = [];
    state.activeTab = null;
    renderTabs();
    renderExplorer();
    renderEditor();
  }

  function reopenAllTabs() {
    state.openTabs = ALL_VISIBLE_NAMES.slice();
    state.activeTab = 'README.md';
    renderTabs();
    renderExplorer();
    renderEditor();
  }

  function setSidebarOpen(open) {
    state.sidebarOpen = Boolean(open);
    updateSidebarUI();
  }

  function setTerminalOpen(open, focusInput, preservedPanelTab) {
    state.terminalOpen = Boolean(open);
    if (state.terminalOpen) {
      if (preservedPanelTab && PANEL_TABS.indexOf(preservedPanelTab) !== -1) {
        state.activePanelTab = preservedPanelTab;
      } else {
        state.activePanelTab = 'terminal';
      }
    }
    updateTerminalUI();
    if (state.terminalOpen && focusInput && state.activePanelTab === 'terminal' && el.terminalInput) {
      setTimeout(function () {
        el.terminalInput.focus();
      }, 20);
    }
  }

  // Simulated Bash Terminal (XSS-safe DOM creation)
  function appendTermLine(text, variant) {
    if (!el.terminalOutput) return;
    const div = document.createElement('div');
    div.className = 'term-line' + (variant ? ' is-' + variant : '');
    div.textContent = text;
    el.terminalOutput.appendChild(div);
  }

  function appendTermSegments(segments, variant) {
    if (!el.terminalOutput) return;
    const div = document.createElement('div');
    div.className = 'term-line' + (variant ? ' is-' + variant : '');
    segments.forEach(function (seg) {
      if (typeof seg === 'string') {
        div.appendChild(document.createTextNode(seg));
      } else if (seg.type === 'file') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'term-file-link';
        btn.textContent = seg.label;
        btn.title = 'Open ' + seg.target;
        btn.addEventListener('click', function () {
          openFile(seg.target);
        });
        div.appendChild(btn);
      } else if (seg.type === 'catfile') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'term-file-link';
        btn.textContent = seg.label;
        btn.title = 'Run cat ' + seg.target;
        btn.addEventListener('click', function () {
          runCommand('cat ' + seg.target);
        });
        div.appendChild(btn);
      } else if (seg.type === 'url') {
        div.appendChild(createSafeLink(seg.href, seg.label, 'term-ext-link'));
      } else if (seg.type === 'text') {
        div.appendChild(document.createTextNode(seg.label));
      }
    });
    el.terminalOutput.appendChild(div);
  }

  function appendCommandEcho(rawCmd) {
    if (!el.terminalOutput) return;
    const row = document.createElement('div');
    row.className = 'term-cmd-echo';

    const promptMeta = document.createElement('div');
    promptMeta.className = 'prompt-meta';

    const user = document.createElement('span');
    user.className = 'prompt-user';
    user.textContent = 'Mohammad@Moe';

    const env = document.createElement('span');
    env.className = 'prompt-env';
    env.textContent = 'MINGW64';

    const path = document.createElement('span');
    path.className = 'prompt-path';
    path.textContent = '~/portfolio';

    const branch = document.createElement('span');
    branch.className = 'prompt-branch';
    branch.textContent = '(' + VFS.PROFILE.branch + ')';

    promptMeta.appendChild(user);
    promptMeta.appendChild(document.createTextNode(' '));
    promptMeta.appendChild(env);
    promptMeta.appendChild(document.createTextNode(' '));
    promptMeta.appendChild(path);
    promptMeta.appendChild(document.createTextNode(' '));
    promptMeta.appendChild(branch);

    const cmdLine = document.createElement('div');
    cmdLine.className = 'term-cmd-line';

    const dollar = document.createElement('span');
    dollar.className = 'prompt-dollar';
    dollar.textContent = '$';

    const cmdSpan = document.createElement('span');
    cmdSpan.className = 'term-cmd-text';
    cmdSpan.textContent = rawCmd;

    cmdLine.appendChild(dollar);
    cmdLine.appendChild(document.createTextNode(' '));
    cmdLine.appendChild(cmdSpan);

    row.appendChild(promptMeta);
    row.appendChild(cmdLine);
    el.terminalOutput.appendChild(row);
  }

  function scrollTerminalToBottom() {
    if (el.terminalBody) {
      el.terminalBody.scrollTop = el.terminalBody.scrollHeight;
    }
  }

  function tokenizeCommand(input) {
    const tokens = [];
    let current = '';
    let quote = null;
    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (quote) {
        if (ch === quote) {
          quote = null;
        } else {
          current += ch;
        }
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (/\s/.test(ch)) {
        if (current.length > 0) {
          tokens.push(current);
          current = '';
        }
      } else {
        current += ch;
      }
    }
    if (current.length > 0) {
      tokens.push(current);
    }
    return tokens;
  }

  function resolveFileName(arg) {
    if (!arg) return null;
    const cleaned = arg.replace(/^\.\//, '');
    if (VFS.FILE_MAP[cleaned]) return VFS.FILE_MAP[cleaned];
    const lower = cleaned.toLowerCase();
    for (let i = 0; i < VFS.FILES.length; i++) {
      if (VFS.FILES[i].name.toLowerCase() === lower) {
        return VFS.FILES[i];
      }
    }
    return null;
  }

  function renderTextWithAutoLinks(text) {
    const urlRegex = /(https:\/\/[^\s"',)]+|mailto:[^\s"',)]+)/g;
    const segments = [];
    let lastIndex = 0;
    let match;
    while ((match = urlRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        segments.push(text.slice(lastIndex, match.index));
      }
      segments.push({ type: 'url', label: match[0], href: match[0] });
      lastIndex = urlRegex.lastIndex;
    }
    if (lastIndex < text.length) {
      segments.push(text.slice(lastIndex));
    }
    if (segments.length === 0) {
      appendTermLine(text);
    } else {
      appendTermSegments(segments);
    }
  }

  const READ_ONLY_COMMANDS = [
    'rm', 'rmdir', 'touch', 'mv', 'cp', 'mkdir', 'nano', 'vi', 'vim', 'chmod', 'chown', 'tee', 'ln', 'dd'
  ];

  const COMMAND_DOCS = {
    help: 'help — show available read-only bash commands and fun shortcuts',
    ls: 'ls [-a] [-l] — list portfolio workspace files (-a includes dotfiles, -l long format)',
    ll: 'll — alias for ls -la',
    tree: 'tree [-a] — display workspace directory tree',
    pwd: 'pwd — print working directory (/home/mohammad/portfolio)',
    cat: 'cat <file> — print file contents to terminal',
    head: 'head [-n N] <file> — show first N lines of a file (default 10)',
    tail: 'tail [-n N] <file> — show last N lines of a file (default 10)',
    open: 'open <file|--all> — open a file tab in the VS Code editor',
    code: 'code <file|.> — open a file tab or `code .` to reopen all tabs',
    close: 'close [file|--all] — close active tab, named tab, or all tabs',
    grep: 'grep [-i] [-n] <pattern> [file] — search across workspace files',
    find: 'find [pattern] — search filenames in the workspace',
    wc: 'wc [-l|-w|-c] [file] — count lines, words, and bytes',
    history: 'history — display command history',
    clear: 'clear — clear terminal output (or Ctrl+L)',
    whoami: 'whoami — display active user',
    id: 'id — display user & group identity',
    uname: 'uname [-a] — display system information',
    date: 'date — display current date/time',
    echo: 'echo <text> — safely echo text',
    neofetch: 'neofetch — display Mohammad Daleen developer profile summary',
    git: 'git <status|log> — inspect portfolio repository status and commits',
    ping: 'ping <project|domain> — check live *.moe.is-a.dev or internal AXAG project status',
    cowsay: 'cowsay [message] — print an ASCII cow saying your message',
    fortune: 'fortune — print a random engineering quote',
    sudo: 'sudo hire-me — run elevated portfolio easter eggs'
  };

  const ALL_COMMANDS = Object.keys(COMMAND_DOCS).concat(['fastfetch', 'man']);

  function runCommand(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    state.history.push(trimmed);
    state.historyIdx = state.history.length;
    appendCommandEcho(trimmed);

    // Block shell redirections safely
    if (/(^|\s)(>{1,2}|<)(\s|$)/.test(trimmed)) {
      appendTermLine('bash: read-only filesystem: redirection operators are disabled.', 'error');
      scrollTerminalToBottom();
      return;
    }

    const args = tokenizeCommand(trimmed);
    const cmd = args[0];
    const rest = args.slice(1);

    if (READ_ONLY_COMMANDS.indexOf(cmd) !== -1) {
      appendTermLine(cmd + ': cannot modify workspace: Read-only portfolio filesystem (chmod 444)', 'error');
      scrollTerminalToBottom();
      return;
    }

    switch (cmd) {
      case 'help': {
        appendTermLine('Available Read-Only Bash Commands:', 'info');
        appendTermLine('  Navigation & Files : ls [-a] [-l], ll, tree [-a], pwd, find [pattern]');
        appendTermLine('  Inspect & Search   : cat <file>, head [-n N] <file>, tail [-n N] <file>, grep [-i] <pat> [file], wc [file]');
        appendTermLine('  Editor Tabs        : open <file|--all>, code <file|.>, close [file|--all]');
        appendTermLine('  System & Git       : whoami, id, uname [-a], date, echo <text>, history, clear, git status, git log');
        appendTermLine('  Fun & Live Checks  : neofetch, fastfetch, ping <project>, cowsay [msg], fortune, sudo hire-me');
        appendTermLine('  Tip: Click any highlighted filename in output to open it in the editor. Press Tab to autocomplete.', 'muted');
        break;
      }

      case 'man': {
        const topic = rest[0];
        if (!topic) {
          appendTermLine('What manual page do you want? Try `man grep` or `help`.', 'warn');
        } else if (COMMAND_DOCS[topic]) {
          appendTermLine(COMMAND_DOCS[topic], 'info');
        } else {
          appendTermLine('No manual entry for ' + topic, 'error');
        }
        break;
      }

      case 'pwd': {
        appendTermLine('/home/mohammad/portfolio');
        break;
      }

      case 'whoami': {
        appendTermLine('mohammad');
        break;
      }

      case 'id': {
        appendTermLine('uid=1000(mohammad) gid=1000(developers) groups=1000(developers),27(ai-enthusiasts),42(axag-delivery)');
        break;
      }

      case 'uname': {
        if (rest.indexOf('-a') !== -1) {
          appendTermLine('PortfolioOS moe 6.8.0-vscode-modern #1 SMP x86_64 GNU/Linux (Cloudflare Pages)');
        } else {
          appendTermLine('PortfolioOS');
        }
        break;
      }

      case 'date': {
        appendTermLine(new Date().toString());
        break;
      }

      case 'echo': {
        appendTermLine(rest.join(' '));
        break;
      }

      case 'clear': {
        if (el.terminalOutput) {
          el.terminalOutput.textContent = '';
        }
        break;
      }

      case 'history': {
        state.history.forEach(function (item, idx) {
          appendTermLine('  ' + String(idx + 1).padStart(3, ' ') + '  ' + item);
        });
        break;
      }

      case 'ls':
      case 'll': {
        let showHidden = cmd === 'll';
        let longFmt = cmd === 'll';
        rest.forEach(function (flag) {
          if (flag.startsWith('-')) {
            if (flag.indexOf('a') !== -1) showHidden = true;
            if (flag.indexOf('l') !== -1) longFmt = true;
          }
        });
        const list = VFS.FILES.filter(function (f) { return showHidden || !f.hidden; });
        if (longFmt) {
          appendTermLine('total ' + list.length, 'muted');
          list.forEach(function (f) {
            const sizeStr = String(f.size).padStart(7, ' ');
            appendTermSegments([
              f.permissions + '  1 mohammad staff ' + sizeStr + ' ' + f.modified + ' ',
              f.hidden ? { type: 'text', label: f.name } : { type: 'file', label: f.name, target: f.name }
            ]);
          });
        } else {
          const segs = [];
          list.forEach(function (f, idx) {
            if (idx > 0) segs.push('   ');
            if (f.hidden) {
              segs.push({ type: 'text', label: f.name });
            } else {
              segs.push({ type: 'file', label: f.name, target: f.name });
            }
          });
          appendTermSegments(segs);
        }
        break;
      }

      case 'tree': {
        const showAll = rest.indexOf('-a') !== -1;
        const list = VFS.FILES.filter(function (f) { return showAll || !f.hidden; });
        appendTermLine('mohammad-daleen/', 'info');
        list.forEach(function (f, idx) {
          const prefix = idx === list.length - 1 ? '└── ' : '├── ';
          if (f.hidden) {
            appendTermLine(prefix + f.name);
          } else {
            appendTermSegments([prefix, { type: 'file', label: f.name, target: f.name }, '  (' + f.modeLabel + ')']);
          }
        });
        break;
      }

      case 'cat': {
        if (!rest[0]) {
          appendTermLine('cat: missing file operand. Try `cat README.md`.', 'error');
          break;
        }
        const file = resolveFileName(rest[0]);
        if (!file) {
          appendTermLine('cat: ' + rest[0] + ': No such file in workspace', 'error');
          break;
        }
        file.plainLines.forEach(function (line) {
          renderTextWithAutoLinks(line);
        });
        break;
      }

      case 'head':
      case 'tail': {
        let count = 10;
        let targetName = null;
        let invalidCount = null;
        for (let i = 0; i < rest.length; i++) {
          const arg = rest[i];
          if (arg === '-n') {
            const nextVal = rest[i + 1];
            if (nextVal === undefined || !/^\d+$/.test(nextVal)) {
              invalidCount = nextVal === undefined ? "option requires an argument -- 'n'" : nextVal;
              break;
            }
            count = parseInt(nextVal, 10);
            i++;
          } else if (arg.startsWith('-n') && arg.length > 2) {
            const inlineVal = arg.slice(2);
            if (!/^\d+$/.test(inlineVal)) {
              invalidCount = inlineVal;
              break;
            }
            count = parseInt(inlineVal, 10);
          } else if (arg.startsWith('-')) {
            const numPart = arg.slice(1);
            if (!/^\d+$/.test(numPart)) {
              invalidCount = numPart;
              break;
            }
            count = parseInt(numPart, 10);
          } else {
            targetName = arg;
          }
        }
        if (invalidCount !== null) {
          appendTermLine(cmd + ': invalid number of lines: ' + invalidCount, 'error');
          break;
        }
        if (!targetName) {
          appendTermLine(cmd + ': missing file operand', 'error');
          break;
        }
        const file = resolveFileName(targetName);
        if (!file) {
          appendTermLine(cmd + ': ' + targetName + ': No such file in workspace', 'error');
          break;
        }
        const lines = count === 0
          ? []
          : cmd === 'head'
            ? file.plainLines.slice(0, count)
            : file.plainLines.slice(Math.max(0, file.plainLines.length - count));
        lines.forEach(function (line) { renderTextWithAutoLinks(line); });
        break;
      }

      case 'open':
      case 'code': {
        const target = rest[0];
        if (!target) {
          appendTermLine(cmd + ': specify a filename or `.` / `--all`', 'warn');
          break;
        }
        if (target === '.' || target === '--all' || target === 'all') {
          reopenAllTabs();
          appendTermLine('Opened all ' + ALL_VISIBLE_NAMES.length + ' portfolio tabs in editor.', 'success');
          break;
        }
        const file = resolveFileName(target);
        if (!file || file.hidden) {
          appendTermLine(cmd + ': `' + target + '` is not an openable editor file (try `cat ' + target + '` for dotfiles).', 'error');
          break;
        }
        openFile(file.name);
        appendTermSegments(['Opened ', { type: 'file', label: file.name, target: file.name }, ' in editor.'], 'success');
        break;
      }

      case 'close': {
        const target = rest[0];
        if (!target) {
          if (!state.activeTab) {
            appendTermLine('No active tab to close.', 'muted');
          } else {
            const closing = state.activeTab;
            closeTab(closing);
            appendTermLine('Closed ' + closing, 'info');
          }
          break;
        }
        if (target === '--all' || target === 'all') {
          closeAllTabs();
          appendTermLine('Closed all editor tabs.', 'info');
          break;
        }
        const file = resolveFileName(target);
        if (!file || state.openTabs.indexOf(file.name) === -1) {
          appendTermLine('close: tab `' + target + '` is not open.', 'warn');
          break;
        }
        closeTab(file.name);
        appendTermLine('Closed ' + file.name, 'info');
        break;
      }

      case 'grep': {
        let ignoreCase = false;
        let showLineNum = false;
        const positional = [];
        rest.forEach(function (arg) {
          if (arg.startsWith('-') && arg.length > 1) {
            if (arg.indexOf('i') !== -1) ignoreCase = true;
            if (arg.indexOf('n') !== -1) showLineNum = true;
          } else {
            positional.push(arg);
          }
        });
        const pattern = positional[0];
        const fileArg = positional[1];
        if (!pattern) {
          appendTermLine('Usage: grep [-i] [-n] <pattern> [file]', 'warn');
          break;
        }
        let searchFiles = VFS.VISIBLE_FILES;
        if (fileArg) {
          const single = resolveFileName(fileArg);
          if (!single) {
            appendTermLine('grep: ' + fileArg + ': No such file', 'error');
            break;
          }
          searchFiles = [single];
        }
        const needle = ignoreCase ? pattern.toLowerCase() : pattern;
        let matches = 0;
        searchFiles.forEach(function (f) {
          f.plainLines.forEach(function (line, idx) {
            const haystack = ignoreCase ? line.toLowerCase() : line;
            if (haystack.indexOf(needle) !== -1) {
              matches++;
              const lineTag = showLineNum ? ':' + (idx + 1) : '';
              const fileSeg = f.hidden
                ? { type: 'catfile', label: f.name, target: f.name }
                : { type: 'file', label: f.name, target: f.name };
              appendTermSegments([
                fileSeg,
                lineTag + ': ' + line.trim()
              ]);
            }
          });
        });
        if (matches === 0) {
          appendTermLine('No matches found for "' + pattern + '".', 'muted');
        }
        break;
      }

      case 'find': {
        const query = (rest[0] || '').toLowerCase();
        const found = VFS.FILES.filter(function (f) {
          return !query || f.name.toLowerCase().indexOf(query) !== -1;
        });
        if (found.length === 0) {
          appendTermLine('find: no files matching "' + rest[0] + '"', 'muted');
        } else {
          found.forEach(function (f) {
            if (f.hidden) {
              appendTermLine('./' + f.name);
            } else {
              appendTermSegments(['./', { type: 'file', label: f.name, target: f.name }]);
            }
          });
        }
        break;
      }

      case 'wc': {
        let mode = 'all';
        let fileArg = null;
        rest.forEach(function (arg) {
          if (arg === '-l') mode = 'l';
          else if (arg === '-w') mode = 'w';
          else if (arg === '-c') mode = 'c';
          else fileArg = arg;
        });
        const targets = fileArg ? [resolveFileName(fileArg)].filter(Boolean) : VFS.VISIBLE_FILES;
        if (fileArg && targets.length === 0) {
          appendTermLine('wc: ' + fileArg + ': No such file', 'error');
          break;
        }
        let totalL = 0;
        let totalW = 0;
        let totalC = 0;
        targets.forEach(function (f) {
          const l = f.plainLines.length;
          const w = f.plainText.trim() ? f.plainText.trim().split(/\s+/).length : 0;
          const c = f.size;
          totalL += l;
          totalW += w;
          totalC += c;
          const cols = mode === 'l' ? String(l) : mode === 'w' ? String(w) : mode === 'c' ? String(c) : (String(l).padStart(4, ' ') + ' ' + String(w).padStart(5, ' ') + ' ' + String(c).padStart(7, ' '));
          appendTermLine(cols + '  ' + f.name);
        });
        if (targets.length > 1) {
          const tot = mode === 'l' ? String(totalL) : mode === 'w' ? String(totalW) : mode === 'c' ? String(totalC) : (String(totalL).padStart(4, ' ') + ' ' + String(totalW).padStart(5, ' ') + ' ' + String(totalC).padStart(7, ' '));
          appendTermLine(tot + '  total', 'info');
        }
        break;
      }

      case 'neofetch':
      case 'fastfetch': {
        const lines = [
          '  __  __  ____   | Mohammad@Moe (moe.is-a.dev)',
          ' |  \\/  |/ __ \\  | ------------------------------------------',
          ' | |\\/| | |  | | | Name     : Mohammad Abdou Daleen',
          ' | |  | | |__| | | Role     : Developer - Delivery @ AX Advisory Group',
          ' |_|  |_|\\____/  | Degree   : B.Sc. Computer Science (AOU, 3.81 GPA)',
          '                 | Location : Riyadh, Saudi Arabia',
          '                 | Focus    : Full-Stack · RAG & Voice AI · .NET / Python / TS',
          '                 | Certs    : CS50x · CS50W · CS50AI · PL-900 · McKinsey Forward',
          '                 | Apps     : 8 live apps on *.moe.is-a.dev + AXAG delivery projects',
          '                 | Shell    : MINGW64 ~/portfolio (' + VFS.PROFILE.branch + ', read-only)'
        ];
        lines.forEach(function (l, i) {
          appendTermLine(l, i < 2 ? 'info' : null);
        });
        break;
      }

      case 'git': {
        const sub = rest[0] || 'status';
        if (sub === 'status') {
          appendTermLine('On branch ' + VFS.PROFILE.branch, 'info');
          appendTermLine("Your branch is up to date with 'origin/" + VFS.PROFILE.branch + "'.");
          appendTermLine('nothing to commit, working tree clean (6 portfolio files tracked)', 'success');
        } else if (sub === 'log') {
          VFS.GIT_LOG.forEach(function (entry) {
            const refStr = entry.ref ? ' (' + entry.ref + ')' : '';
            appendTermLine(entry.hash + refStr + ' [' + entry.date + '] ' + entry.msg, entry.ref ? 'info' : null);
          });
        } else {
          appendTermLine("git: '" + sub + "' is disabled in read-only mode. Try `git status` or `git log`.", 'warn');
        }
        break;
      }

      case 'ping': {
        const target = (rest[0] || 'moe.is-a.dev').toLowerCase();
        if (Object.prototype.hasOwnProperty.call(VFS.PING_TARGETS, target)) {
          const url = VFS.PING_TARGETS[target];
          if (!url) {
            appendTermLine(
              'PING ' + target + '.internal (AX Advisory Group): internal delivery project — no public endpoint.',
              'warn'
            );
          } else {
            appendTermSegments([
              'PING ',
              { type: 'url', label: url, href: url },
              ' — 200 OK (Cloudflare Edge · TLS 1.3 · HTTPS live)'
            ], 'success');
          }
        } else {
          appendTermLine(
            'ping: unknown host `' + target + '`. Try: broom, search, wiki, auctions, mail, aou, fusedocs, ai, spark, moallem-ai, lmsapp, coraeroexam',
            'error'
          );
        }
        break;
      }

      case 'cowsay': {
        const msg = rest.length > 0 ? rest.join(' ') : 'Open projects.py or run `neofetch`!';
        const border = '-'.repeat(msg.length + 2);
        appendTermLine(' ' + border);
        appendTermLine('< ' + msg + ' >');
        appendTermLine(' ' + border);
        appendTermLine('        \\   ^__^');
        appendTermLine('         \\  (oo)\\_______');
        appendTermLine('            (__)\\       )\\/\\');
        appendTermLine('                ||----w |');
        appendTermLine('                ||     ||');
        break;
      }

      case 'fortune': {
        const quote = VFS.FORTUNES[Math.floor(Math.random() * VFS.FORTUNES.length)];
        appendTermLine('"' + quote + '"', 'info');
        break;
      }

      case 'sudo': {
        const sub = rest.join(' ');
        if (sub === 'hire-me') {
          appendTermLine('[sudo] granting interview access for Mohammad Abdou Daleen...', 'success');
          appendTermSegments([
            '  Personal Email : ',
            { type: 'url', label: VFS.PROFILE.emails.personal, href: 'mailto:' + VFS.PROFILE.emails.personal }
          ]);
          appendTermSegments([
            '  Work Email     : ',
            { type: 'url', label: VFS.PROFILE.emails.work, href: 'mailto:' + VFS.PROFILE.emails.work }
          ]);
          appendTermSegments([
            '  GitHub         : ',
            { type: 'url', label: VFS.PROFILE.links.github, href: VFS.PROFILE.links.github }
          ]);
          appendTermSegments([
            '  LinkedIn       : ',
            { type: 'url', label: VFS.PROFILE.links.linkedin, href: VFS.PROFILE.links.linkedin }
          ]);
        } else if (sub.indexOf('rm -rf /') !== -1) {
          appendTermLine('Nice try! Read-only portfolio shield active — CV files remain safely intact.', 'warn');
        } else {
          appendTermLine('mohammad is not in the sudoers file for `' + (sub || 'unknown') + '`. Try `sudo hire-me`!', 'error');
        }
        break;
      }

      default: {
        appendTermLine('bash: ' + cmd + ': command not found. Type `help` to see available commands.', 'error');
      }
    }

    scrollTerminalToBottom();
  }

  function handleAutocomplete() {
    if (!el.terminalInput) return;
    const val = el.terminalInput.value;
    const parts = val.split(/\s+/);
    if (parts.length <= 1) {
      const prefix = parts[0];
      const matches = ALL_COMMANDS.filter(function (c) { return c.startsWith(prefix); });
      if (matches.length === 1) {
        el.terminalInput.value = matches[0] + ' ';
      } else if (matches.length > 1) {
        appendCommandEcho(val);
        appendTermLine(matches.join('  '), 'muted');
        scrollTerminalToBottom();
      }
    } else {
      const cmd = parts[0];
      const last = parts[parts.length - 1];
      let candidates = VFS.FILES.map(function (f) { return f.name; });
      if (cmd === 'open' || cmd === 'code' || cmd === 'close') {
        candidates = candidates.concat(['--all']);
      }
      const matches = candidates.filter(function (name) {
        return name.toLowerCase().startsWith(last.toLowerCase());
      });
      if (matches.length === 1) {
        parts[parts.length - 1] = matches[0];
        el.terminalInput.value = parts.join(' ');
      } else if (matches.length > 1) {
        appendCommandEcho(val);
        appendTermLine(matches.join('  '), 'muted');
        scrollTerminalToBottom();
      }
    }
  }

  function printWelcomeBanner() {
    appendTermLine('Welcome to Mohammad Daleen Portfolio Shell (MINGW64 · read-only bash)', 'info');
    appendTermSegments([
      'Type ',
      { type: 'text', label: '`help`' },
      ' for commands, ',
      { type: 'text', label: '`ls -la`' },
      ' to list files, or ',
      { type: 'text', label: '`neofetch`' },
      ' for a quick summary.'
    ], 'muted');
  }

  // Wire Event Listeners
  function bindEvents() {
    // Explorer accordion sections collapse/expand
    if (el.filesSectionToggle && el.explorerTree) {
      el.filesSectionToggle.addEventListener('click', function () {
        const expanded = el.filesSectionToggle.getAttribute('aria-expanded') === 'true';
        const nextCollapsed = expanded;
        el.filesSectionToggle.setAttribute('aria-expanded', nextCollapsed ? 'false' : 'true');
        el.explorerTree.classList.toggle('hidden', nextCollapsed);
        if (el.filesSection) {
          el.filesSection.classList.toggle('is-section-collapsed', nextCollapsed);
        }
      });
    }

    if (el.contactSectionToggle && el.contactList) {
      el.contactSectionToggle.addEventListener('click', function () {
        const expanded = el.contactSectionToggle.getAttribute('aria-expanded') === 'true';
        const nextCollapsed = expanded;
        el.contactSectionToggle.setAttribute('aria-expanded', nextCollapsed ? 'false' : 'true');
        el.contactList.classList.toggle('hidden', nextCollapsed);
        if (el.contactSection) {
          el.contactSection.classList.toggle('is-section-collapsed', nextCollapsed);
        }
      });
    }

    // Sidebar toggles
    if (el.activityExplorer) {
      el.activityExplorer.addEventListener('click', function () {
        setSidebarOpen(!state.sidebarOpen);
      });
    }
    if (el.titleSidebarToggle) {
      el.titleSidebarToggle.addEventListener('click', function () {
        setSidebarOpen(!state.sidebarOpen);
      });
    }
    if (el.mobileSidebarBtn) {
      el.mobileSidebarBtn.addEventListener('click', function () {
        setSidebarOpen(!state.sidebarOpen);
      });
    }
    if (el.closeSidebarBtn) {
      el.closeSidebarBtn.addEventListener('click', function () {
        setSidebarOpen(false);
      });
    }
    if (el.sidebarBackdrop) {
      el.sidebarBackdrop.addEventListener('click', function () {
        setSidebarOpen(false);
      });
    }

    // Title-bar Menus (§6.1)
    if (el.menuFileBtn) {
      el.menuFileBtn.addEventListener('click', reopenAllTabs);
    }
    if (el.menuEditBtn) {
      el.menuEditBtn.addEventListener('click', function () {
        state.wordWrap = !state.wordWrap;
        updateWrapUI();
      });
    }
    if (el.menuViewBtn) {
      el.menuViewBtn.addEventListener('click', function () {
        setSidebarOpen(!state.sidebarOpen);
      });
    }
    if (el.menuTerminalBtn) {
      el.menuTerminalBtn.addEventListener('click', function () {
        setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
      });
    }
    if (el.menuHelpBtn) {
      el.menuHelpBtn.addEventListener('click', function () {
        setTerminalOpen(true, true, 'terminal');
        runCommand('help');
      });
    }

    // Search & Git quick shortcuts -> open terminal onto 'terminal' tab
    function triggerSearchPrompt() {
      setTerminalOpen(true, true, 'terminal');
      if (el.terminalInput) {
        if (!el.terminalInput.value.trim()) {
          el.terminalInput.value = 'grep -i ';
        }
        el.terminalInput.focus();
      }
    }

    if (el.activitySearch) el.activitySearch.addEventListener('click', triggerSearchPrompt);
    if (el.commandSearchBtn) el.commandSearchBtn.addEventListener('click', triggerSearchPrompt);

    if (el.activityGit) {
      el.activityGit.addEventListener('click', function () {
        setTerminalOpen(true, true, 'terminal');
        runCommand('git status');
      });
    }

    if (el.statusGitBtn) {
      el.statusGitBtn.addEventListener('click', function () {
        setTerminalOpen(true, true, 'terminal');
        runCommand('git log');
      });
    }

    if (el.statusDiagBtn) {
      el.statusDiagBtn.addEventListener('click', function () {
        setTerminalOpen(true, false, 'problems');
      });
    }

    // Terminal toggles
    if (el.activityTerminal) {
      el.activityTerminal.addEventListener('click', function () {
        setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
      });
    }
    if (el.titleTerminalToggle) {
      el.titleTerminalToggle.addEventListener('click', function () {
        setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
      });
    }
    if (el.statusTerminalBtn) {
      el.statusTerminalBtn.addEventListener('click', function () {
        setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
      });
    }
    if (el.terminalCloseBtn) {
      el.terminalCloseBtn.addEventListener('click', function () {
        setTerminalOpen(false, false);
      });
    }

    if (el.terminalClearBtn) {
      el.terminalClearBtn.addEventListener('click', function () {
        if (state.activePanelTab !== 'terminal') {
          setActivePanelTab('terminal');
        }
        if (el.terminalOutput) {
          el.terminalOutput.textContent = '';
        }
        if (el.terminalInput) {
          el.terminalInput.focus();
        }
      });
    }

    // 4-Tab Bottom Panel click + keyboard navigation
    const panelTabButtons = [
      { key: 'problems', btn: el.problemsTabBtn },
      { key: 'output', btn: el.outputTabBtn },
      { key: 'debug', btn: el.debugTabBtn },
      { key: 'terminal', btn: el.terminalTabBtn }
    ];

    panelTabButtons.forEach(function (entry, idx) {
      if (!entry.btn) return;
      entry.btn.addEventListener('click', function () {
        setActivePanelTab(entry.key);
      });
      entry.btn.addEventListener('keydown', function (e) {
        let nextIdx = null;
        if (e.key === 'ArrowRight') {
          nextIdx = (idx + 1) % PANEL_TABS.length;
        } else if (e.key === 'ArrowLeft') {
          nextIdx = (idx - 1 + PANEL_TABS.length) % PANEL_TABS.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = PANEL_TABS.length - 1;
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActivePanelTab(entry.key, true);
          return;
        }

        if (nextIdx !== null) {
          e.preventDefault();
          setActivePanelTab(PANEL_TABS[nextIdx], true);
        }
      });
    });

    if (el.terminalMaxBtn) {
      el.terminalMaxBtn.addEventListener('click', function () {
        state.terminalMaximized = !state.terminalMaximized;
        updateTerminalUI();
      });
    }

    // Explorer sidebar & Terminal resize drag (desktop)
    let isResizingSidebar = false;
    let isResizingTerminal = false;

    if (el.sidebarResizer) {
      el.sidebarResizer.addEventListener('mousedown', function (e) {
        if (isMobileViewport() || !state.sidebarOpen) return;
        isResizingSidebar = true;
        el.sidebarResizer.classList.add('is-resizing');
        document.body.style.userSelect = 'none';
        e.preventDefault();
      });
    }

    if (el.terminalResizer) {
      el.terminalResizer.addEventListener('mousedown', function (e) {
        if (isMobileViewport()) return;
        isResizingTerminal = true;
        state.terminalMaximized = false;
        el.terminalResizer.classList.add('is-resizing');
        document.body.style.userSelect = 'none';
        e.preventDefault();
      });
    }

    window.addEventListener('mousemove', function (e) {
      if (isResizingSidebar && el.sidebar) {
        const newWidth = e.clientX - el.sidebar.getBoundingClientRect().left;
        state.sidebarWidth = Math.max(190, Math.min(480, newWidth));
        updateSidebarUI();
      }
      if (isResizingTerminal) {
        const columnBottom = el.editorColumn
          ? el.editorColumn.getBoundingClientRect().bottom
          : window.innerHeight;
        const newHeight = columnBottom - e.clientY;
        state.terminalHeight = Math.max(130, Math.min(window.innerHeight * 0.7, newHeight));
        updateTerminalUI();
      }
    });

    window.addEventListener('mouseup', function () {
      if (isResizingSidebar) {
        isResizingSidebar = false;
        if (el.sidebarResizer) {
          el.sidebarResizer.classList.remove('is-resizing');
        }
      }
      if (isResizingTerminal) {
        isResizingTerminal = false;
        if (el.terminalResizer) {
          el.terminalResizer.classList.remove('is-resizing');
        }
      }
      document.body.style.userSelect = '';
    });

    // Terminal form & keyboard navigation
    if (el.terminalBody) {
      el.terminalBody.addEventListener('click', function (e) {
        if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && el.terminalInput) {
          el.terminalInput.focus();
        }
      });
    }

    if (el.terminalForm && el.terminalInput) {
      el.terminalForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const val = el.terminalInput.value;
        el.terminalInput.value = '';
        runCommand(val);
      });

      el.terminalInput.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (state.history.length === 0) return;
          state.historyIdx = Math.max(0, state.historyIdx - 1);
          el.terminalInput.value = state.history[state.historyIdx] || '';
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (state.history.length === 0) return;
          state.historyIdx = Math.min(state.history.length, state.historyIdx + 1);
          el.terminalInput.value = state.historyIdx >= state.history.length ? '' : state.history[state.historyIdx];
        } else if (e.key === 'Tab') {
          e.preventDefault();
          handleAutocomplete();
        } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
          e.preventDefault();
          if (el.terminalOutput) {
            el.terminalOutput.textContent = '';
          }
        }
      });
    }

    // Reader View / Code View Segmented Toggle (§3.2)
    if (el.modeCodeBtn) {
      el.modeCodeBtn.addEventListener('click', function () {
        if (state.viewMode !== 'code') {
          state.viewMode = 'code';
          renderEditor();
        }
      });
    }

    if (el.modeReaderBtn) {
      el.modeReaderBtn.addEventListener('click', function () {
        if (state.viewMode !== 'reader') {
          state.viewMode = 'reader';
          renderEditor();
        }
      });
    }

    // Word Wrap & Reopen All
    if (el.wrapToggleBtn) {
      el.wrapToggleBtn.addEventListener('click', function () {
        state.wordWrap = !state.wordWrap;
        updateWrapUI();
      });
    }

    if (el.reopenAllBtn) el.reopenAllBtn.addEventListener('click', reopenAllTabs);
    if (el.reopenTabsSidebarBtn) el.reopenTabsSidebarBtn.addEventListener('click', reopenAllTabs);

    // Image preview zoom & metadata
    if (el.previewImg) el.previewImg.addEventListener('load', updateImagePreviewMeta);
    if (el.zoomFitBtn) {
      el.zoomFitBtn.addEventListener('click', function () {
        state.imageZoom = 'fit';
        updateImageZoomUI();
      });
    }
    if (el.zoom100Btn) {
      el.zoom100Btn.addEventListener('click', function () {
        state.imageZoom = '100';
        updateImageZoomUI();
      });
    }
    if (el.zoom150Btn) {
      el.zoom150Btn.addEventListener('click', function () {
        state.imageZoom = '150';
        updateImageZoomUI();
      });
    }

    // Global VS Code Keyboard Shortcuts
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen(!state.sidebarOpen);
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '`' || e.code === 'Backquote')) {
        e.preventDefault();
        setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
      } else if (e.altKey && e.key.toLowerCase() === 'z') {
        const activeFile = state.activeTab ? VFS.FILE_MAP[state.activeTab] : null;
        if (activeFile && activeFile.type === 'code' && state.viewMode === 'code') {
          e.preventDefault();
          state.wordWrap = !state.wordWrap;
          updateWrapUI();
        }
      } else if (e.key === 'Escape' && isMobileViewport() && state.sidebarOpen) {
        setSidebarOpen(false);
      }
    });

    // Viewport resize adaptation (preserves state.wordWrap!)
    let prevMobile = isMobileViewport();
    window.addEventListener('resize', function () {
      const nowMobile = isMobileViewport();
      if (nowMobile !== prevMobile) {
        prevMobile = nowMobile;
        state.sidebarOpen = !nowMobile;
        state.terminalOpen = !nowMobile;
        updateSidebarUI();
        updateTerminalUI();
      }
    });
  }

  // Initialize Workbench
  function init() {
    updateSidebarUI();
    updateTerminalUI();
    updateWrapUI();
    updateViewModeUI();
    renderExplorer();
    renderTabs();
    renderEditor();
    printWelcomeBanner();
    bindEvents();
  }

  init();
})();
