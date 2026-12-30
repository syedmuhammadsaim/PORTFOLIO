import React from 'react';

export default function Skills() {
  return (
    <>
  <section id="skills" className="section-padding skills-section on-dark">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-label">My Skills</span>
        <h2 className="section-title">Technologies I Work With</h2>
        <p className="section-desc">A versatile toolkit spanning frontend, backend, databases, and artificial intelligence.</p>
      </div>
      <div className="skills-grid stagger reveal">
        <div className="skill-card">
          <div className="skill-icon"><i className="bi bi-window-stack"></i></div>
          <h4>Frontend</h4>
          <div className="skill-tags">
            <span className="skill-tag"><i className="devicon-html5-plain colored"></i>HTML5</span>
            <span className="skill-tag"><i className="devicon-css3-plain colored"></i>CSS3</span>
            <span className="skill-tag"><i className="devicon-javascript-plain colored"></i>JavaScript</span>
            <span className="skill-tag"><i className="devicon-bootstrap-plain colored"></i>Bootstrap</span>
            <span className="skill-tag"><i className="devicon-react-original colored"></i>React</span>
          </div>
        </div>
        <div className="skill-card">
          <div className="skill-icon"><i className="bi bi-hdd-stack"></i></div>
          <h4>Backend</h4>
          <div className="skill-tags">
            <span className="skill-tag"><i className="devicon-csharp-plain colored"></i>C#</span>
            <span className="skill-tag"><i className="devicon-dotnetcore-plain colored"></i>ASP.NET Core</span>
            <span className="skill-tag"><i className="devicon-dotnet-plain colored"></i>.NET</span>
            <span className="skill-tag"><i className="devicon-php-plain colored"></i>PHP</span>
            <span className="skill-tag"><i className="devicon-python-plain colored"></i>Python</span>
          </div>
        </div>
        <div className="skill-card">
          <div className="skill-icon"><i className="bi bi-database-fill"></i></div>
          <h4>Database</h4>
          <div className="skill-tags">
            <span className="skill-tag"><i className="devicon-microsoftsqlserver-plain colored"></i>SQL Server</span>
            <span className="skill-tag"><i className="devicon-microsoftsqlserver-plain colored"></i>SSMS</span>
            <span className="skill-tag"><i className="devicon-mysql-plain colored"></i>MySQL</span>
          </div>
        </div>
        <div className="skill-card">
          <div className="skill-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                 aria-hidden="true">
              <path d="M12 2a4 4 0 0 0-4 4v1a4 4 0 0 0-2 3.46V13a4 4 0 0 0 2 3.46V17a4 4 0 0 0 8 0v-.54A4 4 0 0 0 18 13v-2.54A4 4 0 0 0 16 7V6a4 4 0 0 0-4-4Z"/>
              <path d="M9 9h6"/>
              <path d="M9 13h6"/>
              <path d="M12 9v8"/>
            </svg>
          </div>
          <h4>AI Development</h4>
          <div className="skill-tags">
            <span className="skill-tag"><i className="bi bi-robot"></i>AI Agents</span>
            <span className="skill-tag"><i className="bi bi-stars"></i>Generative AI</span>
            <span className="skill-tag"><i className="bi bi-chat-dots"></i>Prompt Engineering</span>
            <span className="skill-tag"><i className="bi bi-gear"></i>AI Automation</span>
            <span className="skill-tag"><i className="bi bi-cpu"></i>LLM Integration</span>
          </div>
        </div>
      </div>
    </div>
  </section>

    </>
  );
}
