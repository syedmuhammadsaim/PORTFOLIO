import React from 'react';

export default function Experience() {
  return (
    <>
  <section id="experience" className="section-padding exp-section on-dark">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-label">Practical Development</span>
        <h2 className="section-title">Experience</h2>
        <p className="section-desc">
          Building real-world applications, AI-powered solutions, and freelance projects through independent development and client-focused work.
        </p>
      </div>

      <div className="exp-intro reveal">
        <p className="exp-intro-desc">
          Practical experience developing full-stack web applications and intelligent tools using ASP.NET Core, C#, React, Python, and modern frontend technologies.
        </p>
      </div>

      <div className="exp-duo stagger reveal">
        <div className="exp-duo-card">
          <div className="exp-duo-head">
            <div className="exp-duo-icon"><i className="bi bi-code-slash"></i></div>
            <div>
              <h4 className="exp-duo-title">Independent Project Development</h4>
              <div className="exp-duo-sub">Personal · Self-Driven</div>
            </div>
          </div>
          <ul className="exp-duo-list">
            <li><i className="bi bi-check-circle-fill"></i><span><strong>NGEOS</strong> — an NGO and welfare platform built with ASP.NET Core MVC, Entity Framework Core, and SQL Server.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span><strong>CODE-SCOPE</strong> — a ZIP and GitHub project analyzer built with Python, FastAPI, and Docker.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span><strong>MAP-MIND</strong> — an AI diagram workspace built with React 19, ASP.NET Core, and SQLite, with Gemini AI.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span><strong>AIDEN</strong> — a multi-provider AI chat assistant built with React and Firebase, using Gemini, Groq, and OpenRouter.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span><strong>RYDER-CALLIX</strong> — a real-time voice assistant built with React PWA, FastAPI, WebSocket, Deepgram, and Gemini.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span>Full-stack architecture, clean UI, and real-world problem solving.</span></li>
          </ul>
        </div>

        <div className="exp-duo-card">
          <div className="exp-duo-head">
            <div className="exp-duo-icon"><i className="bi bi-people"></i></div>
            <div>
              <h4 className="exp-duo-title">Freelance Development</h4>
              <div className="exp-duo-sub">Client-Focused Work</div>
            </div>
          </div>
          <ul className="exp-duo-list">
            <li><i className="bi bi-check-circle-fill"></i><span>Helping clients build websites and customized web solutions.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span>Understanding client requirements and delivering practical solutions.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span>Building responsive, clean, and user-focused interfaces.</span></li>
            <li><i className="bi bi-check-circle-fill"></i><span>Clear communication and reliable project delivery.</span></li>
          </ul>
        </div>
      </div>

      <div className="exp-summary reveal">
        <p>
          Focused on delivering <strong>practical solutions</strong>, understanding client needs, exploring new technologies, and continuously improving development skills.
        </p>
      </div>
    </div>
  </section>

    </>
  );
}
