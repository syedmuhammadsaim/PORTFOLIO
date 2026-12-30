import React from 'react';

export default function Education() {
  return (
    <>
  <section id="education" className="section-padding edu-section on-dark">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-label">Academic Foundation</span>
        <h2 className="section-title">Education</h2>
        <p className="section-desc">
          The educational journey that built my technical knowledge, programming skills, and problem-solving foundation.
        </p>
      </div>
      <div className="edu-grid stagger reveal">
        <div className="edu-card">
          <div className="edu-top">
            <div className="edu-icon"><i className="bi bi-building"></i></div>
            <div>
              <span className="edu-tag">Intermediate</span>
              <h4>Karachi Institute</h4>
            </div>
          </div>
          <div className="edu-qualification">
            <i className="bi bi-mortarboard-fill"></i>
            <span>Intermediate Education – 12th Year</span>
          </div>
          <p className="edu-detail">Result Awaited.</p>
          <span className="edu-status"><i className="bi bi-hourglass-split"></i> In Progress</span>
        </div>

        <div className="edu-card">
          <div className="edu-top">
            <div className="edu-icon"><i className="bi bi-mortarboard"></i></div>
            <div>
              <span className="edu-tag">Diploma</span>
              <h4>Aptech Learning – Main Branch Karachi</h4>
            </div>
          </div>
          <div className="edu-qualification">
            <i className="bi bi-award-fill"></i>
            <span>ACCP AI Diploma – Advanced Certificate in Computer Programming</span>
          </div>
          <p className="edu-detail">
            Currently developing practical skills in software development, programming, and emerging AI technologies.
          </p>
          <span className="edu-status"><i className="bi bi-lightning-charge-fill"></i> Currently Developing</span>
        </div>
      </div>
    </div>
  </section>

    </>
  );
}
