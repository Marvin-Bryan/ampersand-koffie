// Mode terang/gelap. Kunci localStorage: ak-theme.
const KEY = 'ak-theme';
const LOGOS = { light: 'assets/logo-light.webp', dark: 'assets/logo-dark.webp' };

function stored() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

function systemTheme() {
  return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('img.logo').forEach((img) => {
    img.src = LOGOS[theme];
  });
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    const next = theme === 'dark' ? 'terang' : 'gelap';
    btn.setAttribute('aria-label', `Ganti ke mode ${next}`);
    btn.setAttribute('title', `Ganti ke mode ${next}`);
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#000000' : '#FEF2BD';
}

export function initTheme() {
  apply(stored() || systemTheme());
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch { /* abaikan */ }
      apply(next);
    });
  }
}
