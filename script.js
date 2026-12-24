(function () {
  const byId = (id) => document.getElementById(id);
  const fake = byId('fake');
  const sel = byId('sel');
  const log = byId('log');
  const run = byId('run');
  const brk = byId('brk');
  const copy = byId('copy');
  const themeToggle = byId('theme-toggle');
  const progressBar = byId('scroll-progress');

  // Theme toggle (persists in localStorage, respects prefers-color-scheme by default)
  const root = document.documentElement;
  const themeLabel = themeToggle ? themeToggle.querySelector('.theme-label') : null;
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');

  function getActiveTheme() {
    const saved = root.getAttribute('data-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return mediaDark.matches ? 'dark' : 'light';
  }

  function syncThemeUI() {
    if (!themeToggle || !themeLabel) return;
    const current = getActiveTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    themeLabel.textContent = current === 'dark' ? 'Light' : 'Dark';
    themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }

  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      root.setAttribute('data-theme', stored);
    }
  } catch (_) {}

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (_) {}
      syncThemeUI();
    });
  }

  mediaDark.addEventListener('change', () => {
    if (!root.hasAttribute('data-theme')) {
      syncThemeUI();
    }
  });

  // Scroll progress bar
  function updateProgress() {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    progressBar.style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Subtle scroll reveal (progressive enhancement)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    root.classList.add('js-ready');
    const items = Array.from(document.querySelectorAll('.reveal'));
    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      items.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= vh + 40) {
          el.classList.add('is-visible');
        }
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );
    items.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    revealVisibleOrPassed();
  }

  // PhoenixRPA interactive simulation
  let broken = false;
  let busy = false;
  const wait = () => new Promise((resolve) => setTimeout(resolve, reducedMotion ? 0 : 650));

  function say(text, cls) {
    const li = document.createElement('li');
    li.textContent = text;
    if (cls) {
      li.className = cls;
    }
    log.appendChild(li);
  }

  brk.addEventListener('click', () => {
    broken = !broken;
    fake.className = 'fake' + (broken ? ' moved' : '');
    fake.textContent = broken ? 'Find filings' : 'Search records';
    sel.textContent = broken ? '<button id="q-submit-7f">' : '<button id="search-btn">';
    brk.textContent = broken ? 'Restore the page' : 'Break the page';
    log.textContent = '';
    say(
      broken ? 'The page changed. The bot has not been told.' : 'The page is back to normal.',
      'mute'
    );
  });

  run.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    run.disabled = true;
    brk.disabled = true;
    log.textContent = '';

    const steps = broken
      ? [
          ['click #search-btn'],
          ['Failed: element not found', 'bad'],
          ['Trying rule-based healing: no match'],
          ['Sending the failed selector and page context to the LLM'],
          ['Suggested selector #q-submit-7f, validated in Playwright'],
          ['Recovered. Step complete.', 'good']
        ]
      : [
          ['click #search-btn'],
          ['Step complete.', 'good']
        ];

    for (const [text, cls] of steps) {
      say(text, cls);
      await wait();
    }

    fake.classList.add('ok');
    busy = false;
    run.disabled = false;
    brk.disabled = false;
  });

  // Clipboard copy with temporary feedback
  let copyTimer = null;
  const copyLabel = copy ? copy.querySelector('span') : null;
  copy.addEventListener('click', async () => {
    if (copyTimer) clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText('charish7968@gmail.com');
      if (copyLabel) copyLabel.textContent = 'Email address copied';
    } catch (_) {
      if (copyLabel) copyLabel.textContent = 'Select the address above to copy';
    }
    copyTimer = setTimeout(() => {
      if (copyLabel) copyLabel.textContent = 'Copy email address';
    }, 2500);
  });
})();
