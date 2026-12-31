export function handleAnchorClick(e) {
  const href = e.currentTarget.getAttribute('href');
  if (!href || href === '#' || href.length < 2) return;
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();

  const navMenu = document.getElementById('navMenu');
  if (navMenu && navMenu.classList.contains('show') && window.bootstrap) {
    const collapse = window.bootstrap.Collapse.getInstance(navMenu);
    if (collapse) collapse.hide();
  }

  if (href === '#home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (Math.abs(target.getBoundingClientRect().top) < 8) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
