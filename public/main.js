(function () {
  'use strict';

  const VFS = window.VFS;
  if (!VFS) {
    throw new Error('VFS module not loaded.');
  }

  const MOBILE_BREAKPOINT = 768;

  function isMobileViewport() {
    return window.innerWidth < MOBILE_BREAKPOINT;
  }

  const ALL_VISIBLE_NAMES = VFS.VISIBLE_FILES.map(function (f) { return f.name; });

  const state = {
    openTabs: ALL_VISIBLE_NAMES.slice(),
    activeTab: 'README.md',
    sidebarOpen: !isMobileViewport(),
    terminalOpen: !isMobileViewport(),
    terminalMaximized: false,
    terminalHeight: 225,
    activePanelTab: 'terminal',
    wordWrap: isMobileViewport(),
    imageZoom: 'fit',
    history: [],
    historyIdx: -1
  };

  // DOM References
  const el = {
    workbench: document.getElementById('workbench'),
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    explorerTree: document.getElementById('explorer-tree'),
    filesSectionToggle: document.getElementById('files-section-toggle'),
    contactSectionToggle: document.getElementById('contact-section-toggle'),
    contactList: document.getElementById('contact-list'),
    tabBar: document.getElementById('tab-bar'),
    crumbFile: document.getElementById('crumb-file'),
    breadcrumbsBar: document.getElementById('breadcrumbs-bar'),
    wrapToggleBtn: document.getElementById('wrap-toggle-btn'),
    editorViewport: document.getElementById('editor-viewport'),
    codeView: document.getElementById('code-view'),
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
    terminalTabBtn: document.getElementById('terminal-tab-btn'),
    problemsView: document.getElementById('problems-view'),
    terminalBody: document.getElementById('terminal-body'),
    terminalOutput: document.getElementById('terminal-output'),
    terminalForm: document.getElementById('terminal-form'),
    terminalInput: document.getElementById('terminal-input'),
    terminalClearBtn: document.getElementById('terminal-clear-btn'),
    terminalMaxBtn: document.getElementById('terminal-max-btn'),
    terminalCloseBtn: document.getElementById('terminal-close-btn'),
    statusLang: document.getElementById('status-lang'),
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
    commandSearchBtn: document.getElementById('command-search-btn')
  };

  // Safe File Icon SVG Builder (no raw HTML from untrusted sources)
  const ICON_COLORS = {
    md: '#519aba',
    ts: '#3178c6',
    yaml: '#cb171e',
    py: '#ffd43b',
    sql: '#e38c00',
    img: '#a074c4',
    cfg: '#8b949e'
  };

  const ICON_BADGES = {
    md: 'M↓',
    ts: 'TS',
    yaml: 'Y',
    py: 'PY',
    sql: 'SQL',
    img: 'IMG',
    cfg: '⚙'
  };

  function createFileIcon(iconType) {
    const span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');
    span.style.display = 'inline-flex';
    span.style.alignItems = 'center';
    span.style.justifyContent = 'center';
    span.style.width = '18px';
    span.style.height = '16px';
    span.style.fontFamily = 'var(--font-mono)';
    span.style.fontSize = iconType === 'sql' || iconType === 'img' ? '8.5px' : '9.5px';
    span.style.fontWeight = '700';
    span.style.borderRadius = '3px';
    span.style.flexShrink = '0';
    span.style.color = ICON_COLORS[iconType] || '#cccccc';
    span.textContent = ICON_BADGES[iconType] || '•';
    return span;
  }

  function createCloseIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('width', '12');
    svg.setAttribute('height', '12');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M8 7.293l3.646-3.647.708.708L8.707 8l3.647 3.646-.708.708L8 8.707l-3.646 3.647-.708-.708L7.293 8 3.646 4.354l.708-.708L8 7.293z');
    svg.appendChild(path);
    return svg;
  }

  // Rendering: Sidebar & Tabs
  function renderExplorer() {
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

  function renderEditor() {
    const file = state.activeTab ? VFS.FILE_MAP[state.activeTab] : null;

    if (!file) {
      el.codeView.classList.add('hidden');
      el.imagePreview.classList.add('hidden');
      el.emptyWatermark.classList.remove('hidden');
      el.breadcrumbsBar.classList.add('hidden');
      el.statusLang.textContent = 'Plain Text';
      return;
    }

    el.emptyWatermark.classList.add('hidden');
    el.breadcrumbsBar.classList.remove('hidden');
    el.crumbFile.textContent = file.name;
    el.statusLang.textContent = file.modeLabel;

    if (file.type === 'image') {
      el.codeView.classList.add('hidden');
      el.imagePreview.classList.remove('hidden');
      el.wrapToggleBtn.classList.add('hidden');
      updateImagePreviewMeta();
      updateImageZoomUI();
      return;
    }

    el.imagePreview.classList.add('hidden');
    el.codeView.classList.remove('hidden');
    el.wrapToggleBtn.classList.remove('hidden');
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

          if (kind === 'link' && href) {
            const a = document.createElement('a');
            a.className = 'tok-link';
            a.href = href;
            a.textContent = text;
            if (!href.startsWith('mailto:')) {
              a.target = '_blank';
              a.rel = 'noopener noreferrer';
            }
            content.appendChild(a);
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
    el.editorViewport.scrollTop = 0;
  }

  function updateImagePreviewMeta() {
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
    el.imageCanvas.classList.remove('zoom-fit', 'zoom-100', 'zoom-150');
    el.imageCanvas.classList.add('zoom-' + state.imageZoom);
    el.zoomFitBtn.classList.toggle('is-active', state.imageZoom === 'fit');
    el.zoom100Btn.classList.toggle('is-active', state.imageZoom === '100');
    el.zoom150Btn.classList.toggle('is-active', state.imageZoom === '150');
  }

  function updateWrapUI() {
    el.wrapToggleBtn.textContent = state.wordWrap ? 'Wrap: On' : 'Wrap: Off';
    el.wrapToggleBtn.classList.toggle('is-active', state.wordWrap);
    el.wrapToggleBtn.setAttribute('aria-pressed', state.wordWrap ? 'true' : 'false');
    el.codeView.classList.toggle('is-wrapped', state.wordWrap);
  }

  function updateSidebarUI() {
    el.sidebar.classList.toggle('is-collapsed', !state.sidebarOpen);
    el.sidebarBackdrop.classList.toggle('is-open', state.sidebarOpen && isMobileViewport());
    el.activityExplorer.classList.toggle('is-active', state.sidebarOpen);
    el.titleSidebarToggle.classList.toggle('is-active', state.sidebarOpen);
  }

  function updateTerminalUI() {
    el.terminalPanel.classList.toggle('is-collapsed', !state.terminalOpen);
    el.terminalPanel.classList.toggle('is-maximized', state.terminalOpen && state.terminalMaximized);
    el.workbench.classList.toggle('mobile-terminal-open', state.terminalOpen && isMobileViewport());
    if (!isMobileViewport() && !state.terminalMaximized) {
      el.terminalPanel.style.height = state.terminalHeight + 'px';
    } else if (isMobileViewport()) {
      el.terminalPanel.style.height = '';
    }
    el.activityTerminal.classList.toggle('is-active', state.terminalOpen);
    el.statusTerminalBtn.classList.toggle('is-active', state.terminalOpen);
    el.titleTerminalToggle.classList.toggle('is-active', state.terminalOpen);
    updatePanelTabsUI();
  }

  function updatePanelTabsUI() {
    const isProblems = state.activePanelTab === 'problems';
    el.problemsTabBtn.classList.toggle('is-active', isProblems);
    el.problemsTabBtn.setAttribute('aria-selected', isProblems ? 'true' : 'false');
    el.terminalTabBtn.classList.toggle('is-active', !isProblems);
    el.terminalTabBtn.setAttribute('aria-selected', !isProblems ? 'true' : 'false');
    el.problemsView.classList.toggle('hidden', !isProblems);
    el.terminalBody.classList.toggle('hidden', isProblems);
  }

  function setActivePanelTab(tabName) {
    state.activePanelTab = tabName === 'problems' ? 'problems' : 'terminal';
    updatePanelTabsUI();
    if (state.activePanelTab === 'terminal' && state.terminalOpen) {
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

  function setTerminalOpen(open, focusInput) {
    state.terminalOpen = Boolean(open);
    if (state.terminalOpen) {
      state.activePanelTab = 'terminal';
    }
    updateTerminalUI();
    if (state.terminalOpen && focusInput) {
      setTimeout(function () {
        el.terminalInput.focus();
      }, 20);
    }
  }

  // Simulated Bash Terminal (XSS-safe DOM creation)
  function appendTermLine(text, variant) {
    const div = document.createElement('div');
    div.className = 'term-line' + (variant ? ' is-' + variant : '');
    div.textContent = text;
    el.terminalOutput.appendChild(div);
  }

  function appendTermSegments(segments, variant) {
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
        const a = document.createElement('a');
        a.className = 'term-ext-link';
        a.href = seg.href;
        a.textContent = seg.label;
        if (!seg.href.startsWith('mailto:')) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        div.appendChild(a);
      } else if (seg.type === 'text') {
        div.appendChild(document.createTextNode(seg.label));
      }
    });
    el.terminalOutput.appendChild(div);
  }

  function appendCommandEcho(rawCmd) {
    const row = document.createElement('div');
    row.className = 'term-cmd-echo';

    const promptSpan = document.createElement('span');
    promptSpan.className = 'terminal-prompt';

    const user = document.createElement('span');
    user.className = 'prompt-user';
    user.textContent = 'mohammad@moe';
    const sep = document.createElement('span');
    sep.className = 'prompt-sep';
    sep.textContent = ':';
    const path = document.createElement('span');
    path.className = 'prompt-path';
    path.textContent = '~/portfolio';
    const dollar = document.createElement('span');
    dollar.className = 'prompt-dollar';
    dollar.textContent = '$';

    promptSpan.appendChild(user);
    promptSpan.appendChild(sep);
    promptSpan.appendChild(path);
    promptSpan.appendChild(dollar);

    const cmdSpan = document.createElement('span');
    cmdSpan.className = 'term-cmd-text';
    cmdSpan.textContent = rawCmd;

    row.appendChild(promptSpan);
    row.appendChild(cmdSpan);
    el.terminalOutput.appendChild(row);
  }

  function scrollTerminalToBottom() {
    el.terminalBody.scrollTop = el.terminalBody.scrollHeight;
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
    ping: 'ping <project|domain> — check live *.moe.is-a.dev project endpoint',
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
        el.terminalOutput.textContent = '';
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
          appendTermLine('Opened all 6 portfolio tabs in editor.', 'success');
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
          '  __  __  ____   | mohammad@moe.is-a.dev',
          ' |  \\/  |/ __ \\  | ------------------------------------------',
          ' | |\\/| | |  | | | Name     : Mohammad Abdou Daleen',
          ' | |  | | |__| | | Role     : Developer - Delivery @ AX Advisory Group',
          ' |_|  |_|\\____/  | Degree   : B.Sc. Computer Science (AOU, 3.81 GPA)',
          '                 | Location : Riyadh, Saudi Arabia',
          '                 | Focus    : Full-Stack · RAG / Agentic AI · .NET / Python / TS',
          '                 | Certs    : CS50x · CS50W · CS50AI · PL-900 · McKinsey Forward',
          '                 | Live Apps: 8 projects on *.moe.is-a.dev + SPARK (AXAG)',
          '                 | Shell    : portfolio-bash (read-only)'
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
            appendTermLine('PING spark.internal (AX Advisory Group): private enterprise RAG instance — no public endpoint.', 'warn');
          } else {
            appendTermSegments([
              'PING ',
              { type: 'url', label: url, href: url },
              ' — 200 OK (Cloudflare Edge · TLS 1.3 · HTTPS live)'
            ], 'success');
          }
        } else {
          appendTermLine('ping: unknown host `' + target + '`. Try: broom, search, wiki, auctions, mail, aou, fusedocs, ai, spark', 'error');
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
    appendTermLine('Welcome to Mohammad Daleen Portfolio Shell (read-only bash)', 'info');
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
    // Sidebar sections collapse/expand
    el.filesSectionToggle.addEventListener('click', function () {
      const expanded = el.filesSectionToggle.getAttribute('aria-expanded') === 'true';
      el.filesSectionToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      el.explorerTree.classList.toggle('hidden', expanded);
    });

    el.contactSectionToggle.addEventListener('click', function () {
      const expanded = el.contactSectionToggle.getAttribute('aria-expanded') === 'true';
      el.contactSectionToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      el.contactList.classList.toggle('hidden', expanded);
    });

    // Sidebar toggles
    el.activityExplorer.addEventListener('click', function () {
      setSidebarOpen(!state.sidebarOpen);
    });
    el.titleSidebarToggle.addEventListener('click', function () {
      setSidebarOpen(!state.sidebarOpen);
    });
    el.mobileSidebarBtn.addEventListener('click', function () {
      setSidebarOpen(!state.sidebarOpen);
    });
    el.closeSidebarBtn.addEventListener('click', function () {
      setSidebarOpen(false);
    });
    el.sidebarBackdrop.addEventListener('click', function () {
      setSidebarOpen(false);
    });

    // Search & Git quick shortcuts -> open terminal with helpful command
    function triggerSearchPrompt() {
      setTerminalOpen(true, true);
      if (!el.terminalInput.value.trim()) {
        el.terminalInput.value = 'grep -i ';
      }
      el.terminalInput.focus();
    }

    el.activitySearch.addEventListener('click', triggerSearchPrompt);
    el.commandSearchBtn.addEventListener('click', triggerSearchPrompt);

    el.activityGit.addEventListener('click', function () {
      setTerminalOpen(true, true);
      runCommand('git status');
    });

    el.statusGitBtn.addEventListener('click', function () {
      setTerminalOpen(true, true);
      runCommand('git log');
    });

    // Terminal toggles
    el.activityTerminal.addEventListener('click', function () {
      setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
    });
    el.titleTerminalToggle.addEventListener('click', function () {
      setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
    });
    el.statusTerminalBtn.addEventListener('click', function () {
      setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
    });
    el.terminalCloseBtn.addEventListener('click', function () {
      setTerminalOpen(false, false);
    });

    el.terminalClearBtn.addEventListener('click', function () {
      if (state.activePanelTab !== 'terminal') {
        setActivePanelTab('terminal');
      }
      el.terminalOutput.textContent = '';
      el.terminalInput.focus();
    });

    el.problemsTabBtn.addEventListener('click', function () {
      setActivePanelTab('problems');
    });

    el.terminalTabBtn.addEventListener('click', function () {
      setActivePanelTab('terminal');
    });

    el.terminalMaxBtn.addEventListener('click', function () {
      state.terminalMaximized = !state.terminalMaximized;
      updateTerminalUI();
    });

    // Terminal resize drag (desktop)
    let isResizing = false;
    el.terminalResizer.addEventListener('mousedown', function (e) {
      if (isMobileViewport()) return;
      isResizing = true;
      state.terminalMaximized = false;
      e.preventDefault();
    });

    window.addEventListener('mousemove', function (e) {
      if (!isResizing) return;
      const newHeight = window.innerHeight - e.clientY - 24;
      state.terminalHeight = Math.max(130, Math.min(window.innerHeight * 0.7, newHeight));
      updateTerminalUI();
    });

    window.addEventListener('mouseup', function () {
      isResizing = false;
    });

    // Terminal form & keyboard navigation
    el.terminalBody.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
        el.terminalInput.focus();
      }
    });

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
        el.terminalOutput.textContent = '';
      }
    });

    // Word Wrap & Reopen All
    el.wrapToggleBtn.addEventListener('click', function () {
      state.wordWrap = !state.wordWrap;
      updateWrapUI();
    });

    el.reopenAllBtn.addEventListener('click', reopenAllTabs);
    el.reopenTabsSidebarBtn.addEventListener('click', reopenAllTabs);

    // Image preview zoom & metadata
    el.previewImg.addEventListener('load', updateImagePreviewMeta);
    el.zoomFitBtn.addEventListener('click', function () {
      state.imageZoom = 'fit';
      updateImageZoomUI();
    });
    el.zoom100Btn.addEventListener('click', function () {
      state.imageZoom = '100';
      updateImageZoomUI();
    });
    el.zoom150Btn.addEventListener('click', function () {
      state.imageZoom = '150';
      updateImageZoomUI();
    });

    // Global VS Code Keyboard Shortcuts
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen(!state.sidebarOpen);
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '`' || e.code === 'Backquote')) {
        e.preventDefault();
        setTerminalOpen(!state.terminalOpen, !state.terminalOpen);
      } else if (e.altKey && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        state.wordWrap = !state.wordWrap;
        updateWrapUI();
      }
    });

    // Viewport resize adaptation
    let prevMobile = isMobileViewport();
    window.addEventListener('resize', function () {
      const nowMobile = isMobileViewport();
      if (nowMobile !== prevMobile) {
        prevMobile = nowMobile;
        state.sidebarOpen = !nowMobile;
        state.terminalOpen = !nowMobile;
        state.wordWrap = nowMobile;
        updateSidebarUI();
        updateTerminalUI();
        updateWrapUI();
      }
    });
  }

  // Initialize Workbench
  function init() {
    updateSidebarUI();
    updateTerminalUI();
    updateWrapUI();
    renderExplorer();
    renderTabs();
    renderEditor();
    printWelcomeBanner();
    bindEvents();
  }

  init();
})();
