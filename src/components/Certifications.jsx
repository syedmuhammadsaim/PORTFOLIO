import React from 'react';

export default function Certifications() {
  return (
    <>
  <section id="certifications" className="section-padding cert-section">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-label">Verified Skills</span>
        <h2 className="section-title">Certifications</h2>
        <p className="section-desc">
          Skills verified by HackerRank and my Google Developer Program membership.
        </p>
      </div>
      <div className="cert-grid stagger reveal">
        <div className="cert-card">
          <div className="cert-icon"><i className="bi bi-filetype-cs"></i></div>
          <span className="cert-issuer">HackerRank</span>
          <h4>C# (C Sharp) Skill Certificate</h4>
          <p className="cert-desc">Verified C# programming skill through the HackerRank skill test.</p>
          <div className="cert-meta">Credential ID: FFB631D37EFE</div>
          <a href="https://www.hackerrank.com/certificates/ffb631d37efe" target="_blank" rel="noopener noreferrer" className="cert-link">
            Verify Certificate <i className="bi bi-arrow-right"></i>
          </a>
        </div>
        <div className="cert-card">
          <div className="cert-icon"><i className="bi bi-database-check"></i></div>
          <span className="cert-issuer">HackerRank</span>
          <h4>SQL Skill Certificate</h4>
          <p className="cert-desc">Verified SQL and relational database skill through the HackerRank skill test.</p>
          <div className="cert-meta">Credential ID: 7014B0BA5A7E</div>
          <a href="https://www.hackerrank.com/certificates/7014b0ba5a7e" target="_blank" rel="noopener noreferrer" className="cert-link">
            Verify Certificate <i className="bi bi-arrow-right"></i>
          </a>
        </div>
        <div className="cert-card">
          <div className="cert-icon"><i className="bi bi-google"></i></div>
          <span className="cert-issuer">Google</span>
          <h4>Google Developer Program — Level 2 Member</h4>
          <p className="cert-desc">Member of the Google Developer Program at Level 2.</p>
          <div className="cert-meta">Profile: g.dev/syedmuhammadsaim</div>
          <a href="https://g.dev/syedmuhammadsaim" target="_blank" rel="noopener noreferrer" className="cert-link">
            View Profile <i className="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </section>

    </>
  );
}
