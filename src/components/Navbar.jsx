import { useEffect, useState } from 'react';
import { handleAnchorClick } from '../utils/scroll.js';

const LINKS = [
  ['#home', 'Home'],
  ['#about', 'About'],
  ['#skills', 'Skills'],
  ['#projects', 'Projects'],
  ['#education', 'Education'],
  ['#certifications', 'Certifications'],
  ['#experience', 'Experience'],
  ['#contact', 'Contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg sticky-top${scrolled ? ' scrolled' : ''}`} id="mainNavbar">
      <div className="container">
        <a className="navbar-brand" href="#home" onClick={handleAnchorClick}>
          <img src="assets/images/logo-wide.png" alt="SMS logo" className="brand-logo" />
          SYED MUHAMMAD SAIM<span>.</span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
          <i className="bi bi-list" style={{ fontSize: '1.8rem', color: 'var(--text)' }}></i>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-center gap-1">
            {LINKS.map(([href, label]) => (
              <li className="nav-item" key={href}>
                <a className="nav-link" href={href} onClick={handleAnchorClick}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
