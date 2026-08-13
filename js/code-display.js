(() => {
  const output = document.getElementById('code-output');
  const cursor = document.getElementById('code-cursor');
  if (!output || !cursor) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lines = [
    [['tok-kw', 'const'], ['', ' '], ['tok-var', 'amar'], ['tok-punct', ' = {']],
    [['', '  '], ['tok-prop', 'role'], ['tok-punct', ': '], ['tok-str', '"Platform Developer"'], ['tok-punct', ',']],
    [['', '  '], ['tok-prop', 'level'], ['tok-punct', ': '], ['tok-str', '"3rd Apprenticeship Year"'], ['tok-punct', ',']],
    [['', '  '], ['tok-prop', 'company'], ['tok-punct', ': '], ['tok-str', '"Swisscom"'], ['tok-punct', ',']],
    [['', '  '], ['tok-prop', 'focus'], ['tok-punct', ': ['], ['tok-str', '"Cloud"'], ['tok-punct', ', '], ['tok-str', '"DevOps"'], ['tok-punct', ', '], ['tok-str', '"Infrastructure"'], ['tok-punct', '],']],
    [['', '  '], ['tok-prop', 'languages'], ['tok-punct', ': ['], ['tok-str', '"German"'], ['tok-punct', ', '], ['tok-str', '"English"'], ['tok-punct', ', '], ['tok-str', '"Albanian"'], ['tok-punct', ']']],
    [['tok-punct', '};']]
  ];

  function renderInstant() {
    lines.forEach((segments, i) => {
      segments.forEach(([cls, text]) => {
        const span = document.createElement('span');
        if (cls) span.className = cls;
        span.textContent = text;
        output.appendChild(span);
      });
      if (i < lines.length - 1) output.appendChild(document.createTextNode('\n'));
    });
  }

  if (reduceMotion) {
    renderInstant();
    return;
  }

  let lineIdx = 0;
  let segIdx = 0;
  let charIdx = 0;
  let currentSpan = null;
  let lastTick = 0;
  let acc = 0;
  const CHAR_MS = 26;
  const START_DELAY = 500;
  const start = performance.now();

  function typeStep(now) {
    if (now - start < START_DELAY) {
      requestAnimationFrame(typeStep);
      return;
    }
    if (!lastTick) lastTick = now;
    acc += now - lastTick;
    lastTick = now;

    while (acc >= CHAR_MS) {
      acc -= CHAR_MS;
      if (lineIdx >= lines.length) return;
      const segments = lines[lineIdx];
      if (segIdx >= segments.length) {
        if (lineIdx < lines.length - 1) output.appendChild(document.createTextNode('\n'));
        lineIdx++;
        segIdx = 0;
        charIdx = 0;
        currentSpan = null;
        acc -= CHAR_MS * 2;
        continue;
      }
      const [cls, text] = segments[segIdx];
      if (!currentSpan) {
        currentSpan = document.createElement('span');
        if (cls) currentSpan.className = cls;
        output.appendChild(currentSpan);
      }
      currentSpan.textContent += text[charIdx];
      charIdx++;
      if (charIdx >= text.length) {
        segIdx++;
        charIdx = 0;
        currentSpan = null;
      }
    }
    requestAnimationFrame(typeStep);
  }

  requestAnimationFrame(typeStep);
})();
