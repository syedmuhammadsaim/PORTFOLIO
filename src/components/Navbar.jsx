import React from 'react';

export default function Navbar() {
  return (
    <>
  <nav className="navbar navbar-expand-lg sticky-top" id="mainNavbar">
    <div className="container">
      <a className="navbar-brand" href="#home">
        <img src="assets/images/logo-wide.png" alt="SMS logo" className="brand-logo" />
        SYED MUHAMMAD SAIM<span>.</span>
      </a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
        <i className="bi bi-list" style={{fontSize: '1.8rem', color: 'var(--text)'}}></i>
      </button>
      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav ms-auto align-items-center gap-1">
          <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
          <li className="nav-item"><a className="nav-link" href="#skills">Skills</a></li>
          <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
          <li className="nav-item"><a className="nav-link" href="#education">Education</a></li>
          <li className="nav-item"><a className="nav-link" href="#certifications">Certifications</a></li>
          <li className="nav-item"><a className="nav-link" href="#experience">Experience</a></li>
          <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
          <li className="nav-item" id="navDownloadPortfolio"><a className="nav-link" href="portfolio.zip" download="Saim-Portfolio.zip"><i className="bi bi-download me-1"></i>Download Portfolio</a></li>
        </ul>
      </div>
    </div>
  </nav>
    </>
  );
}
