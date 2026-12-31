import React from 'react';

export default function Modals() {
  return (
    <>
  <div className="modal fade" id="modalNgeos" tabIndex="-1" aria-labelledby="modalNgeosLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="modalNgeosLabel">NGEOS — Project Details</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <div className="modal-shot">
            <img src="assets/images/ngeos.png" alt="NGEOS NGO platform home page preview" loading="lazy" onError={(e) => { const shot = e.currentTarget.closest('.modal-shot'); if (shot) shot.style.display = 'none'; }} />
          </div>
          <h5><i className="bi bi-info-circle"></i> Project Overview</h5>
          <p>NGEOS is an NGO and welfare platform built with ASP.NET Core MVC (.NET 10), Entity Framework Core, and SQL Server. It runs live on MonsterASP.NET with a Let's Encrypt SSL certificate.</p>
          <h5><i className="bi bi-stars"></i> Key Features</h5>
          <ul>
            <li>Charity campaigns, Zakat management, and volunteer enrolment</li>
            <li>Online donations through four payment gateways: Safepay, JazzCash, Easypaisa, and PayFast</li>
            <li>Print-ready PDF donation receipts sent by email</li>
            <li>Autonomous AI assistant powered by Groq (Llama 3.3) and Google Gemini 2.0 Flash</li>
            <li>SignalR real-time alerts and an admin control center for campaigns and donations</li>
            <li>Google OAuth 2.0 sign-in, PBKDF2 hashed passwords, and cookie plus JWT authentication</li>
          </ul>
          <h5><i className="bi bi-code-square"></i> Technologies</h5>
          <p>ASP.NET Core MVC (.NET 10) · C# · Entity Framework Core · SQL Server · Python FastAPI · Groq · Gemini AI · SignalR · Bootstrap 5 · Google OAuth</p>
          <h5><i className="bi bi-bullseye"></i> Project Purpose</h5>
          <p>Built to help NGOs and welfare organizations run campaigns, collect donations, and keep records in one secure platform.</p>
        </div>
        <div className="modal-footer">
          <a href="https://github.com/syedmuhammadsaim/NGEOS" target="_blank" rel="noopener" className="btn-ghost">
            <i className="bi bi-github"></i> GitHub Repository
          </a>
          <a href="https://ngeos.runasp.net" target="_blank" rel="noopener" className="btn-emerald">
            <i className="bi bi-box-arrow-up-right"></i> Live Demo
          </a>
        </div>
      </div>
    </div>
  </div>

  
  <div className="modal fade" id="modalCodeScope" tabIndex="-1" aria-labelledby="modalCodeScopeLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="modalCodeScopeLabel">CODE-SCOPE — Project Details</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <div className="modal-shot">
            <img src="assets/images/code-scope.png" alt="CODE-SCOPE project analyzer home page preview" loading="lazy" onError={(e) => { const shot = e.currentTarget.closest('.modal-shot'); if (shot) shot.style.display = 'none'; }} />
          </div>
          <h5><i className="bi bi-info-circle"></i> Project Overview</h5>
          <p>CODE-SCOPE is a ZIP and GitHub project analyzer built with Python and FastAPI. Upload a ZIP file up to 150 MB or paste a public GitHub repository URL.</p>
          <h5><i className="bi bi-stars"></i> Key Features</h5>
          <ul>
            <li>Counts folders, files, lines of code, and comments for 35+ languages</li>
            <li>Parses dependencies and detects API and database signals</li>
            <li>Estimates AI-written vs human-written code</li>
            <li>Scans for hardcoded secrets (AWS, GitHub, Stripe, private keys)</li>
            <li>Quality score from A+ to D with Chart.js stack chart</li>
            <li>One-click PDF and JSON export, with zip-slip and archive-bomb guards</li>
          </ul>
          <h5><i className="bi bi-code-square"></i> Technologies</h5>
          <p>Python 3.10+ · FastAPI · Uvicorn · Jinja2 · Chart.js · Docker · Railway</p>
          <h5><i className="bi bi-bullseye"></i> Project Purpose</h5>
          <p>Helps developers quickly understand a codebase without opening every file.</p>
        </div>
        <div className="modal-footer">
          <a href="https://github.com/syedmuhammadsaim/CODE-SCOPE" target="_blank" rel="noopener" className="btn-ghost">
            <i className="bi bi-github"></i> GitHub Repository
          </a>
          <a href="https://code-scope-production.up.railway.app/" target="_blank" rel="noopener" className="btn-emerald">
            <i className="bi bi-box-arrow-up-right"></i> Live Demo
          </a>
        </div>
      </div>
    </div>
  </div>

  
  <div className="modal fade" id="modalMapMind" tabIndex="-1" aria-labelledby="modalMapMindLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="modalMapMindLabel">MAP-MIND — Project Details</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <div className="modal-shot">
            <img src="assets/images/map-mind.png" alt="MAP-MIND diagram workspace home page preview" loading="lazy" onError={(e) => { const shot = e.currentTarget.closest('.modal-shot'); if (shot) shot.style.display = 'none'; }} />
          </div>
          <h5><i className="bi bi-info-circle"></i> Project Overview</h5>
          <p>MAP-MIND is a visual planning and diagram generation workspace built with React 19 and ASP.NET Core Web API (.NET 10), with Gemini AI for diagram generation.</p>
          <h5><i className="bi bi-stars"></i> Key Features</h5>
          <ul>
            <li>Six diagram types: flowcharts, mind maps, process diagrams, decision trees, study plans, and project workflows</li>
            <li>Interactive React Flow canvas with drag-and-drop editing, undo, and redo</li>
            <li>Server-side Gemini AI generation with review-first improve and explain suggestions</li>
            <li>Export to PNG, SVG, PDF, and JSON, plus JSON project import</li>
            <li>Guest workspace with zero-login flow and installable PWA</li>
            <li>SQLite database on Railway and SQL Server locally, running in Docker</li>
          </ul>
          <h5><i className="bi bi-code-square"></i> Technologies</h5>
          <p>React 19 · Vite · ASP.NET Core Web API (.NET 10) · C# · Entity Framework Core · SQLite · SQL Server · Gemini AI · Docker · PWA</p>
          <h5><i className="bi bi-bullseye"></i> Project Purpose</h5>
          <p>Helps users turn ideas into clear, structured diagrams and plans with AI help.</p>
        </div>
        <div className="modal-footer">
          <a href="https://github.com/syedmuhammadsaim/MAP-MIND" target="_blank" rel="noopener" className="btn-ghost">
            <i className="bi bi-github"></i> GitHub Repository
          </a>
          <a href="https://map-mind-production.up.railway.app/" target="_blank" rel="noopener" className="btn-emerald">
            <i className="bi bi-box-arrow-up-right"></i> Live Demo
          </a>
        </div>
      </div>
    </div>
  </div>

  
  <div className="modal fade" id="modalAiden" tabIndex="-1" aria-labelledby="modalAidenLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="modalAidenLabel">AIDEN — Project Details</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <div className="modal-shot">
            <img src="assets/images/aiden.png" alt="AIDEN AI chat assistant home screen preview" loading="lazy" onError={(e) => { const shot = e.currentTarget.closest('.modal-shot'); if (shot) shot.style.display = 'none'; }} />
          </div>
          <h5><i className="bi bi-info-circle"></i> Project Overview</h5>
          <p>AIDEN is a multi-provider AI chat assistant built with React 19 and hosted on Firebase. It gives fast, reliable answers with streaming replies and optional Google sign-in for cloud-synced chat history.</p>
          <h5><i className="bi bi-stars"></i> Key Features</h5>
          <ul>
            <li>Google Gemini first, with automatic Groq and OpenRouter fallback</li>
            <li>Streaming replies with configurable model, system prompt, temperature, and verbosity</li>
            <li>Optional Google sign-in with cloud-synced chat history</li>
            <li>History sidebar with search, date groups, rename, delete, and clear all</li>
            <li>Incognito mode, themes, Markdown and code highlighting</li>
            <li>Edit, resend, regenerate, and stop reply controls</li>
          </ul>
          <h5><i className="bi bi-code-square"></i> Technologies</h5>
          <p>React 19 · JavaScript · Firebase Hosting · Google Authentication · Firestore · Gemini AI · Groq · OpenRouter</p>
          <h5><i className="bi bi-bullseye"></i> Project Purpose</h5>
          <p>Built to provide a dependable AI chat workspace that stays online even when one AI provider is busy, with private, synced history for each user.</p>
        </div>
        <div className="modal-footer">
          <a href="https://github.com/syedmuhammadsaim/AIDEN" target="_blank" rel="noopener" className="btn-ghost">
            <i className="bi bi-github"></i> GitHub Repository
          </a>
          <a href="https://aiden-76b0b.web.app" target="_blank" rel="noopener" className="btn-emerald">
            <i className="bi bi-box-arrow-up-right"></i> Live Demo
          </a>
        </div>
      </div>
    </div>
  </div>

  
  <div className="modal fade" id="modalRyderCallix" tabIndex="-1" aria-labelledby="modalRyderCallixLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="modalRyderCallixLabel">RYDER-CALLIX — Project Details</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <div className="modal-shot">
            <img src="assets/images/ryder-callix.png" alt="RYDER-CALLIX voice assistant start screen preview" loading="lazy" onError={(e) => { const shot = e.currentTarget.closest('.modal-shot'); if (shot) shot.style.display = 'none'; }} />
          </div>
          <h5><i className="bi bi-info-circle"></i> Project Overview</h5>
          <p>RYDER-CALLIX is a real-time voice assistant built with a React PWA frontend and a FastAPI Python backend. Users speak into the microphone and get natural voice answers with live captions.</p>
          <h5><i className="bi bi-stars"></i> Key Features</h5>
          <ul>
            <li>Live microphone streaming over WebSocket</li>
            <li>Deepgram Nova-3 speech-to-text and Gemini AI answers</li>
            <li>Natural Deepgram Aura-2 voices with four named voice choices</li>
            <li>Barge-in auto stop and manual "Stop and listen" control</li>
            <li>Live captions and saved call records with transcript</li>
            <li>JWT and bcrypt authentication with installable desktop PWA</li>
          </ul>
          <h5><i className="bi bi-code-square"></i> Technologies</h5>
          <p>React · Vite PWA · FastAPI · Python · WebSocket · Deepgram · Gemini AI · SQLite / PostgreSQL · Docker</p>
          <h5><i className="bi bi-bullseye"></i> Project Purpose</h5>
          <p>Built to explore real-time voice AI: low-latency speech input, natural spoken answers, and a simple call-style interface that runs in the browser.</p>
        </div>
        <div className="modal-footer">
          <a href="https://github.com/syedmuhammadsaim/RYDER-CALLIX" target="_blank" rel="noopener" className="btn-ghost">
            <i className="bi bi-github"></i> GitHub Repository
          </a>
          <a href="https://ryder-callix-942g8x.freebuff.site" target="_blank" rel="noopener" className="btn-emerald">
            <i className="bi bi-box-arrow-up-right"></i> Live Demo
          </a>
        </div>
      </div>
    </div>
  </div>

    </>
  );
}
