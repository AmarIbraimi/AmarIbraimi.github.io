(() => {
  const overlay = document.getElementById('terminal-overlay');
  const hint = document.getElementById('terminal-hint');
  const closeBtn = document.getElementById('terminal-close');
  const log = document.getElementById('terminal-log');
  const input = document.getElementById('terminal-input');
  if (!overlay || !hint || !closeBtn || !log || !input) return;

  const STORAGE_KEY = 'portfolio-lang';
  function currentLang() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && responses[stored]) return stored;
    } catch (e) {}
    return 'en';
  }

  const responses = {
    en: {
      help: 'Available commands: whoami, skills, experience, contact, sudo hire-me, cd dobridol, clear, exit',
      whoami: 'Amar Ibraimi — Platform Development Apprentice @ Swisscom, 3rd year. Currently in the beem App team, looking for an IPA project from Aug 2027.',
      skills: 'Docker · Kubernetes · Helm · Azure · AWS · Windows Server · Active Directory · Linux · ESXi/vCenter · Git · Bash · Python · GitLab CI/CD · Test Automation',
      experience: 'Swisscom: ICT Bootcamp -> CodemiX -> Recruiting -> cablex Fieldservices -> beem App (now) -> [IPA project from Aug 2027?]. See the Experience section for details.',
      contact: 'email: amar.ibraimi@swisscom.com · github.com/AmarIbraimi · linkedin.com/in/amar-ibraimi-638056356',
      hireStep1: '[sudo] password for visitor: ********',
      hireStep2: 'Permission granted. Redirecting to #contact ...',
      dobridol: 'Welcome home. 41.9° N, 20.9° E',
      notFound: (cmd) => `command not found: ${cmd} — type 'help' for a list of commands`,
      welcome: "Type 'help' to see what this thing can do."
    },
    de: {
      help: 'Verfügbare Befehle: whoami, skills, experience, contact, sudo hire-me, cd dobridol, clear, exit',
      whoami: 'Amar Ibraimi — Lernender Plattformentwicklung @ Swisscom, 3. Lehrjahr. Aktuell im beem-App-Team, suche ab Aug 2027 ein IPA-Projekt.',
      skills: 'Docker · Kubernetes · Helm · Azure · AWS · Windows Server · Active Directory · Linux · ESXi/vCenter · Git · Bash · Python · GitLab CI/CD · Test Automation',
      experience: 'Swisscom: ICT Bootcamp -> CodemiX -> Recruiting -> cablex Fieldservices -> beem App (jetzt) -> [IPA-Projekt ab Aug 2027?]. Details im Erfahrungs-Bereich.',
      contact: 'E-Mail: amar.ibraimi@swisscom.com · github.com/AmarIbraimi · linkedin.com/in/amar-ibraimi-638056356',
      hireStep1: '[sudo] Passwort für visitor: ********',
      hireStep2: 'Zugriff gewährt. Weiterleitung zu #contact ...',
      dobridol: 'Willkommen zu Hause. 41.9° N, 20.9° E',
      notFound: (cmd) => `Befehl nicht gefunden: ${cmd} — 'help' zeigt alle Befehle`,
      welcome: "Tippe 'help', um zu sehen, was hier geht."
    },
    al: {
      help: 'Komandat në dispozicion: whoami, skills, experience, contact, sudo hire-me, cd dobridol, clear, exit',
      whoami: 'Amar Ibraimi — Praktikant në Zhvillim Platformash @ Swisscom, viti i 3-të. Aktualisht në ekipin e beem App, kërkoj projekt IPA nga gushti 2027.',
      skills: 'Docker · Kubernetes · Helm · Azure · AWS · Windows Server · Active Directory · Linux · ESXi/vCenter · Git · Bash · Python · GitLab CI/CD · Test Automation',
      experience: 'Swisscom: ICT Bootcamp -> CodemiX -> Recruiting -> cablex Fieldservices -> beem App (tani) -> [projekt IPA nga gush 2027?]. Detaje te seksioni Përvoja.',
      contact: 'email: amar.ibraimi@swisscom.com · github.com/AmarIbraimi · linkedin.com/in/amar-ibraimi-638056356',
      hireStep1: '[sudo] fjalëkalimi për visitor: ********',
      hireStep2: 'Qasja u lejua. Duke ridrejtuar te #contact ...',
      dobridol: 'Mirë se erdhe në shtëpi. 41.9° N, 20.9° E',
      notFound: (cmd) => `komandë e panjohur: ${cmd} — shkruaj 'help' për listën e komandave`,
      welcome: "Shkruaj 'help' për të parë çfarë bën kjo."
    }
  };

  const history = [];
  let historyIdx = -1;

  function addLine(text, cls) {
    const line = document.createElement('div');
    line.className = 'terminal-line ' + cls;
    line.textContent = text;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
  }

  function open() {
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    if (!log.children.length) addLine(responses[currentLang()].welcome, 'terminal-line-out');
    setTimeout(() => input.focus(), 50);
  }

  function close() {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    hint.focus();
  }

  function isOpen() {
    return overlay.classList.contains('show');
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    const dict = responses[currentLang()];
    addLine(cmd, 'terminal-line-cmd');
    if (!cmd) return;
    history.push(cmd);
    historyIdx = history.length;

    const lower = cmd.toLowerCase();
    if (lower === 'help') {
      addLine(dict.help, 'terminal-line-out');
    } else if (lower === 'whoami') {
      addLine(dict.whoami, 'terminal-line-out');
    } else if (lower === 'skills') {
      addLine(dict.skills, 'terminal-line-accent');
    } else if (lower === 'experience') {
      addLine(dict.experience, 'terminal-line-out');
    } else if (lower === 'contact') {
      addLine(dict.contact, 'terminal-line-accent');
    } else if (lower === 'sudo hire-me' || lower === 'sudo hire me') {
      addLine(dict.hireStep1, 'terminal-line-out');
      addLine(dict.hireStep2, 'terminal-line-accent');
      setTimeout(() => {
        close();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      }, 900);
    } else if (lower === 'cd dobridol') {
      addLine(dict.dobridol, 'terminal-line-accent');
      const played = typeof window.playDobridol === 'function' && window.playDobridol();
      if (!played) {
        window.dispatchEvent(new CustomEvent('dobridol:start'));
        setTimeout(() => window.dispatchEvent(new CustomEvent('dobridol:end')), 3500);
      }
    } else if (lower === 'clear') {
      log.innerHTML = '';
    } else if (lower === 'exit') {
      close();
    } else {
      addLine(dict.notFound(cmd), 'terminal-line-error');
    }
  }

  hint.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  closeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      close();
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = input.value;
      input.value = '';
      runCommand(val);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = history[historyIdx];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        historyIdx++;
        input.value = history[historyIdx];
      } else {
        historyIdx = history.length;
        input.value = '';
      }
    } else if (e.key === 'Escape') {
      close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (isOpen()) {
      if (e.key === 'Escape') close();
      return;
    }
    if (e.key !== '/') return;
    const active = document.activeElement;
    const tag = active && active.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (active && active.isContentEditable)) return;
    e.preventDefault();
    open();
  });
})();
