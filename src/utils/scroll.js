export function handleAnchorClick(e) {
  const href = e.currentTarget.getAttribute('href');
  if (!href || href === '#' || href.length < 2) return;
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();

  const navMenu = document.getElementById('navMenu');
  const menuOpen = !!(navMenu && navMenu.classList.contains('show'));

  const doScroll = () => {
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const navbar = document.getElementById('mainNavbar');
    const navHeight = navbar ? navbar.getBoundingClientRect().height : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
    if (Math.abs(target.getBoundingClientRect().top - navHeight - 12) < 8) return;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  if (menuOpen && window.bootstrap) {
    const collapse = window.bootstrap.Collapse.getInstance(navMenu);
    if (collapse) collapse.hide();
    // wait for collapse animation so layout is stable before scrolling
    window.setTimeout(doScroll, 320);
  } else {
    doScroll();
  }
}
