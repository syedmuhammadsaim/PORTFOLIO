import React from 'react';

export default function About() {
  return (
    <>
  <section id="about" className="section-padding">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-label">About Me</span>
        <h2 className="section-title">The Mind Behind the Code</h2>
        <p className="section-desc">A developer driven by curiosity, precision, and the pursuit of intelligent digital solutions.</p>
      </div>
      <div className="about-grid">
        <div className="about-text reveal-left">
          <p>
            I'm SYED MUHAMMAD SAIM, a Full Stack Developer and AI Developer passionate about building modern web applications and intelligent software solutions.
          </p>
          <p>
            I work with technologies such as C#, ASP.NET Core, Python, JavaScript, React, and SQL databases to develop practical, scalable, and user-focused applications.
          </p>
          <p>
            My development journey includes NGEOS, an NGO and welfare platform built with ASP.NET Core; CODE-SCOPE, a Python and FastAPI code analyzer; MAP-MIND, an AI diagram workspace built with React and .NET; AIDEN, a multi-provider AI chat assistant; and RYDER-CALLIX, a real-time voice assistant. I also take on freelance development work, turning client requirements into functional web solutions.
          </p>
          <p>
            I believe in clean code, problem-solving, continuous learning, and exploring new technologies, especially AI and intelligent automation.
          </p>
          <p>
            My goal is to grow as an AI-driven Full Stack Developer and build meaningful products that combine modern software engineering with practical AI capabilities.
          </p>
        </div>
        <div className="about-highlights stagger reveal-right">
          <div className="highlight-item">
            <div className="highlight-icon"><i className="bi bi-code-slash"></i></div>
            <div>
              <h5>Developer Mindset</h5>
              <p>Clean code, scalable systems, user-first design.</p>
            </div>
          </div>
          <div className="highlight-item">
            <div className="highlight-icon"><i className="bi bi-robot"></i></div>
            <div>
              <h5>AI Passion</h5>
              <p>Agents, LLMs, automation, generative AI.</p>
            </div>
          </div>
          <div className="highlight-item">
            <div className="highlight-icon"><i className="bi bi-lightbulb"></i></div>
            <div>
              <h5>Continuous Learning</h5>
              <p>Always exploring emerging technologies.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

    </>
  );
}
