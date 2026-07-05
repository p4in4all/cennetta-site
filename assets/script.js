// CENNETTA — Shared JS

// Reveal on scroll
const ob = new IntersectionObserver((es) => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      ob.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.reveal').forEach(el => ob.observe(el));

// Set active nav based on current page
const path = window.location.pathname.split('/').pop() || 'index.html';
const navMap = {
  'index.html': 'work',
  '': 'work',
  'work.html': 'work',
  'reel.html': 'reel',
  'studio.html': 'studio',
  'contact.html': 'contact'
};
const activeKey = navMap[path] || (path.startsWith('work/') ? 'work' : null);
if (activeKey) {
  document.querySelectorAll(`.nav-links a[data-nav="${activeKey}"]`).forEach(a => a.classList.add('active'));
}
