// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('navToggle');
const header = document.querySelector('.site-header');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('.site-nav a').forEach(link => {
    link.addEventListener('click', () => {
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll('.section .wrap > *');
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

// ---------- Hero terminal typing effect ----------
const logLines = [
  { text: '> BOOT: engineer_profile.init()', cls: '' },
  { text: '> USER: Vaydang Madeu', cls: 'accent' },
  { text: '> ROLE: Software Engineer (Graduate)', cls: '' },
  { text: '> DEGREE: BSc (Hons) Software Engineering', cls: '' },
  { text: '> RESULT: Upper Second-Class Honours', cls: 'amber' },
  { text: '> STACK: Kotlin · JavaScript · SQL · Power Platform', cls: '' },
  { text: '> LATEST: Fitbot — Android shopping app (solo build)', cls: 'accent' },
  { text: '> STATUS: READY. Open to graduate roles.', cls: 'amber' },
];

const typedLogEl = document.getElementById('typedLog');

function typeLog() {
  if (!typedLogEl) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    typedLogEl.innerHTML = logLines
      .map(l => l.cls ? `<span class="${l.cls}">${l.text}</span>` : l.text)
      .join('\n');
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let buffer = '';

  function step() {
    if (lineIndex >= logLines.length) return;
    const line = logLines[lineIndex];

    if (charIndex <= line.text.length) {
      const partial = line.text.slice(0, charIndex);
      const rendered = buffer + (line.cls ? `<span class="${line.cls}">${partial}</span>` : partial);
      typedLogEl.innerHTML = rendered;
      charIndex++;
      setTimeout(step, 14 + Math.random() * 18);
    } else {
      buffer += (line.cls ? `<span class="${line.cls}">${line.text}</span>` : line.text) + '\n';
      typedLogEl.innerHTML = buffer;
      lineIndex++;
      charIndex = 0;
      setTimeout(step, 220);
    }
  }
  step();
}

typeLog();
