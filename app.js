/* shared.js — Meliha SOP Training Site */

// Toggle detail panels
function tog(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const isOpen = el.classList.contains('open');
  // close all in same container
  const container = el.closest('.section') || document.body;
  container.querySelectorAll('.dp.open').forEach(d => { if (d !== el) d.classList.remove('open'); });
  el.classList.toggle('open', !isOpen);
  if (!isOpen) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
}

// Scroll reveal
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.06 });
document.querySelectorAll('.rv,.rv2,.rv3').forEach(el => revObs.observe(el));

// Active nav highlight
const allNavLinks = document.querySelectorAll('.nav-links a');
allNavLinks.forEach(a => {
  if (a.href === location.href) a.classList.add('on');
});

// Section strip scroll highlight
const stripBtns = document.querySelectorAll('.ss-btn[data-target]');
if (stripBtns.length) {
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        stripBtns.forEach(b => b.classList.remove('on'));
        const btn = document.querySelector(`.ss-btn[data-target="${e.target.id}"]`);
        if (btn) btn.classList.add('on');
      }
    });
  }, { threshold: 0.25 });
  stripBtns.forEach(b => {
    const sec = document.getElementById(b.dataset.target);
    if (sec) secObs.observe(sec);
    b.addEventListener('click', () => {
      const sec = document.getElementById(b.dataset.target);
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// Animate responsibility bars after panel opens
document.addEventListener('click', e => {
  const closeBtn = e.target.closest('.cls-btn');
  if (closeBtn) {
    const dp = closeBtn.closest('.dp');
    if (dp) dp.classList.remove('open');
  }
});
