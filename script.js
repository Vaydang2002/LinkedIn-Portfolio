// ---------- Theme toggle (persisted) ----------
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  if (themeToggle) themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
}

(function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('vm-theme'); } catch (e) { /* storage unavailable */ }
  if (saved === 'light' || saved === 'dark') {
    applyTheme(saved);
  } else {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(prefersLight ? 'light' : 'dark');
  }
})();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try { localStorage.setItem('vm-theme', next); } catch (e) { /* ignore */ }
  });
}

// ---------- Mobile nav drawer ----------
const navToggle = document.getElementById('navToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
if (navToggle && mobileDrawer) {
  navToggle.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Scroll progress bar ----------
const progressBar = document.getElementById('progressBar');
function updateProgress() {
  if (!progressBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// ---------- Scrollspy for sidebar nav ----------
const sections = document.querySelectorAll('main .section[id]');
const sideLinks = document.querySelectorAll('.side-link');

function setActiveLink(id) {
  sideLinks.forEach(link => {
    link.classList.toggle('is-active', link.dataset.nav === id);
  });
}

if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActiveLink(entry.target.id);
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => spy.observe(sec));
}

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll('.about-card, .skill-card, .project-card, .timeline-item, .contact-card, .grade-table, .cert-block');
revealTargets.forEach(el => el.setAttribute('data-reveal', ''));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

// ---------- Code editor tabs ----------
const editorTabs = document.querySelectorAll('.editor-tab');
const editorPanes = document.querySelectorAll('.editor-pane');

editorTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const file = tab.dataset.file;
    editorTabs.forEach(t => {
      t.classList.toggle('is-active', t === tab);
      t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
    });
    editorPanes.forEach(pane => {
      pane.classList.toggle('is-active', pane.dataset.pane === file);
    });
  });
});

// ---------- Animate skill meters when in view ----------
const meterFills = document.querySelectorAll('.meter-fill');
if (!prefersReducedMotion && 'IntersectionObserver' in window && meterFills.length) {
  const meterIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-filled');
        meterIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  meterFills.forEach(el => meterIo.observe(el));
} else {
  meterFills.forEach(el => el.classList.add('is-filled'));
}
