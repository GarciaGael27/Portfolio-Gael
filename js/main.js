// ── THEME TOGGLE ──
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  html.classList.toggle('dark');
  html.classList.toggle('light');
  themeBtn.textContent = html.classList.contains('dark') ? '🌙' : '☀️';
  localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
});
// restore theme
const saved = localStorage.getItem('theme');
if (saved === 'light') {
  document.documentElement.classList.remove('dark');
  document.documentElement.classList.add('light');
  themeBtn.textContent = '☀️';
}

// ── TYPED EFFECT ──
const roles = ['Software Engineer', 'Backend Developer', 'Frontend Developer' ];
let ri = 0, ci = 0, deleting = false;
const el = document.getElementById('typedRole');
function type() {
  const word = roles[ri];
  if (!deleting) {
    el.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(type, 2000); return; }
  } else {
    el.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(type, deleting ? 40 : 80);
}
setTimeout(type, 1200);

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── ACTIVE NAV ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => navObserver.observe(s));

// ── DEMO MODAL ──
const demoModal    = document.getElementById('demoModal');
const demoIframe   = document.getElementById('demoIframe');
const demoTitle    = document.getElementById('demoModalTitle');
const demoExtLink  = document.getElementById('demoOpenExternal');
const demoLoader   = document.getElementById('demoLoader');
const demoClose    = document.getElementById('demoModalClose');
const demoBackdrop = document.getElementById('demoBackdrop');

function openDemo(url, title) {
  demoTitle.textContent = title;
  demoExtLink.href = url;
  demoLoader.classList.remove('hidden');
  demoIframe.src = '';
  demoModal.classList.add('open');
  demoModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  demoIframe.onload = () => demoLoader.classList.add('hidden');
  demoIframe.src = url;
}

function closeDemo() {
  demoModal.classList.remove('open');
  demoModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(() => { demoIframe.src = ''; }, 300);
}

document.querySelectorAll('.demo-btn').forEach(btn => {
  btn.addEventListener('click', () => openDemo(btn.dataset.demo, btn.dataset.title));
});
demoClose.addEventListener('click', closeDemo);
demoBackdrop.addEventListener('click', closeDemo);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDemo(); });

// ── CURSOR GLOW ──
const glow = document.getElementById('cursorGlow');
let glowVisible = false;
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
  if (!glowVisible) { glow.style.opacity = '1'; glowVisible = true; }
});
document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; glowVisible = false; });
