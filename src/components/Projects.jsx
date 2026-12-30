import React from 'react';

export default function Projects() {
  return (
    <>
  <section id="projects" className="section-padding projects-section">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-label">Featured Projects</span>
        <h2 className="section-title">Work That Speaks</h2>
        <p className="section-desc">Real projects built with real technologies — explore the details behind each one.</p>
      </div>
      <div className="projects-stack">

        
        <article className="project-showcase reveal-left">
          <div className="project-media">
            <div className="project-media-fallback">
              <i className="bi bi-globe2"></i>
              <span>NGEOS Preview</span>
            </div>
            <img
              src="assets/images/ngeos.png"
              alt="NGEOS web platform dashboard preview"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display="none"; e.currentTarget.closest(".project-media")?.classList.remove("has-image"); }}
              onLoad={(e) => { e.currentTarget.closest(".project-media")?.classList.add("has-image"); }}
             />
          </div>
          <div className="project-info">
            <span className="project-kicker"><i className="bi bi-globe2"></i> NGO &amp; Welfare Platform · ASP.NET Core</span>
            <h3 className="project-name">NGEOS</h3>
            <p className="project-desc">
              An NGO and welfare platform built with ASP.NET Core MVC and SQL Server. It includes charity campaigns, a Zakat calculator, digital donations with receipts, Google OAuth sign-in, PBKDF2-secured passwords, and a full admin portal.
            </p>
            <div className="project-tech">
              <span className="tech-badge">ASP.NET Core</span>
              <span className="tech-badge">C#</span>
              <span className="tech-badge">.NET 10</span>
              <span className="tech-badge">SQL Server</span>
              <span className="tech-badge">Entity Framework Core</span>
              <span className="tech-badge">Bootstrap 5</span>
            </div>
            <div className="project-actions">
              <a href="https://github.com/syedmuhammadsaim/NGEOS" target="_blank" rel="noopener" className="btn-ghost">
                <i className="bi bi-github"></i> GitHub
              </a>
              <a href="https://ngeos.runasp.net" target="_blank" rel="noopener" className="btn-emerald">
                <i className="bi bi-box-arrow-up-right"></i> Live Demo
              </a>
              <button className="btn-outline" data-bs-toggle="modal" data-bs-target="#modalNgeos">
                <i className="bi bi-info-circle"></i> Details
              </button>
            </div>
          </div>
        </article>

        
        <article className="project-showcase reverse reveal-right">
          <div className="project-media">
            <div className="project-media-fallback">
              <i className="bi bi-file-earmark-code"></i>
              <span>CODE-SCOPE Preview</span>
            </div>
            <img
              src="assets/images/code-scope.png"
              alt="CODE-SCOPE code analyzer dashboard preview"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display="none"; e.currentTarget.closest(".project-media")?.classList.remove("has-image"); }}
              onLoad={(e) => { e.currentTarget.closest(".project-media")?.classList.add("has-image"); }}
             />
          </div>
          <div className="project-info">
            <span className="project-kicker"><i className="bi bi-cpu"></i> Code Analyzer · FastAPI &amp; Python</span>
            <h3 className="project-name">CODE-SCOPE</h3>
            <p className="project-desc">
              A ZIP and GitHub project analyzer built with Python and FastAPI. It counts files, lines of code and comments for 35+ languages, detects dependencies and hardcoded secrets, scores code quality, and exports PDF and JSON reports.
            </p>
            <div className="project-tech">
              <span className="tech-badge">Python</span>
              <span className="tech-badge">FastAPI</span>
              <span className="tech-badge">Chart.js</span>
              <span className="tech-badge">Docker</span>
              <span className="tech-badge">Railway</span>
            </div>
            <div className="project-actions">
              <a href="https://github.com/syedmuhammadsaim/CODE-SCOPE" target="_blank" rel="noopener" className="btn-ghost">
                <i className="bi bi-github"></i> GitHub
              </a>
              <a href="https://code-scope-production.up.railway.app/" target="_blank" rel="noopener" className="btn-emerald">
                <i className="bi bi-box-arrow-up-right"></i> Live Demo
              </a>
              <button className="btn-outline" data-bs-toggle="modal" data-bs-target="#modalCodeScope">
                <i className="bi bi-info-circle"></i> Details
              </button>
            </div>
          </div>
        </article>

        
        <article className="project-showcase reveal-left">
          <div className="project-media">
            <div className="project-media-fallback">
              <i className="bi bi-diagram-3"></i>
              <span>MAP-MIND Preview</span>
            </div>
            <img
              src="assets/images/map-mind.png"
              alt="MAP-MIND AI-powered mind mapping application built with React and .NET"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display="none"; e.currentTarget.closest(".project-media")?.classList.remove("has-image"); }}
              onLoad={(e) => { e.currentTarget.closest(".project-media")?.classList.add("has-image"); }}
             />
          </div>
          <div className="project-info">
            <span className="project-kicker"><i className="bi bi-diagram-3"></i> AI Mind Mapping · React &amp; .NET</span>
            <h3 className="project-name">MAP-MIND</h3>
            <p className="project-desc">
              An AI diagram workspace built with React 19 and ASP.NET Core (.NET 10). It generates six diagram types with Gemini AI, edits them on an interactive canvas, works as an installable PWA, and exports PNG, SVG, PDF and JSON.
            </p>
            <div className="project-tech">
              <span className="tech-badge">React 19</span>
              <span className="tech-badge">ASP.NET Core</span>
              <span className="tech-badge">.NET 10</span>
              <span className="tech-badge">Gemini AI</span>
              <span className="tech-badge">SQLite</span>
              <span className="tech-badge">Docker</span>
            </div>
            <div className="project-actions">
              <a href="https://github.com/syedmuhammadsaim/MAP-MIND" target="_blank" rel="noopener" className="btn-ghost">
                <i className="bi bi-github"></i> GitHub
              </a>
              <a href="https://map-mind-production.up.railway.app/" className="btn-emerald">
                <i className="bi bi-box-arrow-up-right"></i> Live Demo
              </a>
              <button className="btn-outline" data-bs-toggle="modal" data-bs-target="#modalMapMind">
                <i className="bi bi-info-circle"></i> Details
              </button>
            </div>
          </div>
        </article>

        
        <article className="project-showcase reverse reveal-right">
          <div className="project-media">
            <div className="project-media-fallback">
              <i className="bi bi-chat-dots"></i>
              <span>AIDEN Preview</span>
            </div>
            <img
              src="assets/images/aiden.png"
              alt="AIDEN AI chat assistant interface preview"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display="none"; e.currentTarget.closest(".project-media")?.classList.remove("has-image"); }}
              onLoad={(e) => { e.currentTarget.closest(".project-media")?.classList.add("has-image"); }}
             />
          </div>
          <div className="project-info">
            <span className="project-kicker"><i className="bi bi-chat-dots"></i> AI Chat Assistant · Multi-Provider AI</span>
            <h3 className="project-name">AIDEN</h3>
            <p className="project-desc">
              A multi-provider AI chat assistant built with React and Firebase. It uses Google Gemini first with automatic Groq and OpenRouter fallback, streaming replies, Google sign-in, and cloud-synced chat history with incognito mode.
            </p>
            <div className="project-tech">
              <span className="tech-badge">React</span>
              <span className="tech-badge">JavaScript</span>
              <span className="tech-badge">Firebase</span>
              <span className="tech-badge">Gemini AI</span>
              <span className="tech-badge">Firestore</span>
              <span className="tech-badge">Groq</span>
            </div>
            <div className="project-actions">
              <a href="https://github.com/syedmuhammadsaim/AIDEN" target="_blank" rel="noopener" className="btn-ghost">
                <i className="bi bi-github"></i> GitHub
              </a>
              <a href="https://aiden-76b0b.web.app" target="_blank" rel="noopener" className="btn-emerald">
                <i className="bi bi-box-arrow-up-right"></i> Live Demo
              </a>
              <button className="btn-outline" data-bs-toggle="modal" data-bs-target="#modalAiden">
                <i className="bi bi-info-circle"></i> Details
              </button>
            </div>
          </div>
        </article>

        
        <article className="project-showcase reveal-left">
          <div className="project-media">
            <div className="project-media-fallback">
              <i className="bi bi-mic"></i>
              <span>RYDER-CALLIX Preview</span>
            </div>
            <img
              src="assets/images/ryder-callix.png"
              alt="RYDER-CALLIX real-time voice assistant interface preview"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display="none"; e.currentTarget.closest(".project-media")?.classList.remove("has-image"); }}
              onLoad={(e) => { e.currentTarget.closest(".project-media")?.classList.add("has-image"); }}
             />
          </div>
          <div className="project-info">
            <span className="project-kicker"><i className="bi bi-mic"></i> Real-Time Voice Assistant · React &amp; FastAPI</span>
            <h3 className="project-name">RYDER-CALLIX</h3>
            <p className="project-desc">
              A real-time voice assistant built with a React PWA frontend and a FastAPI Python backend. It streams live microphone audio over WebSocket, answers with Gemini AI and natural Deepgram voices, and shows live captions with barge-in interruption.
            </p>
            <div className="project-tech">
              <span className="tech-badge">React</span>
              <span className="tech-badge">FastAPI</span>
              <span className="tech-badge">Python</span>
              <span className="tech-badge">WebSocket</span>
              <span className="tech-badge">Deepgram</span>
              <span className="tech-badge">Gemini AI</span>
              <span className="tech-badge">PWA</span>
            </div>
            <div className="project-actions">
              <a href="https://github.com/syedmuhammadsaim/RYDER-CALLIX" target="_blank" rel="noopener" className="btn-ghost">
                <i className="bi bi-github"></i> GitHub
              </a>
              <a href="https://ryder-callix-942g8x.freebuff.site" target="_blank" rel="noopener" className="btn-emerald">
                <i className="bi bi-box-arrow-up-right"></i> Live Demo
              </a>
              <button className="btn-outline" data-bs-toggle="modal" data-bs-target="#modalRyderCallix">
                <i className="bi bi-info-circle"></i> Details
              </button>
            </div>
          </div>
        </article>

      </div>
    </div>
  </section>

    </>
  );
}
