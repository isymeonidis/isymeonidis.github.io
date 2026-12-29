// ===== Theme toggle (system pref + persistent user choice) =====
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (btn) {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.textContent = isDark ? '☀️ Light mode' : '🌙 Dark mode';
    }
    // update browser UI theme color
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0E4D64' : '#EBF5F0');
    }
  }
  // Initialize theme
  apply(saved ? saved : (prefersDark ? 'dark' : 'light'));

  if (btn) {
    btn.addEventListener('click', () => {
      const next = (root.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      apply(next);
    });
  }
})();

(function () {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;

  function toggleBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 400);
  }

  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
})();
