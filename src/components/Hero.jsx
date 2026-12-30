import React from 'react';

export default function Hero() {
  return (
    <>
  <section id="home" className="hero">
    <div className="hero-bg" aria-hidden="true">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
    </div>
    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <div className="hero-eyebrow">
            <span className="dot"></span>
            Available for opportunities
          </div>
          <h1 className="hero-title">
            SYED MUHAMMAD
            <span className="emerald-line"></span>
            <span className="gradient-text">SAIM</span>
          </h1>
          <div className="hero-typed-wrap">
            I am a <span className="hero-typed" id="typedText"></span>
          </div>
          <p className="hero-desc">
            Building intelligent solutions and creating digital experiences — full stack engineering meets AI innovation.
          </p>
          <div className="hero-actions">
            <a href="https://wa.me/923378034564?text=Hello%20Saim%2C%20I%20found%20your%20portfolio%20and%20want%20to%20talk." target="_blank" rel="noopener noreferrer" className="btn-emerald">
              <i className="bi bi-whatsapp"></i> WhatsApp Me
            </a>
            <a href="assets/cv.pdf" className="btn-outline" download="Syed_Muhammad_Saim_CV.pdf">
              <i className="bi bi-file-earmark-person"></i> Download CV
            </a>
            <button id="installAppBtn" className="btn-outline" type="button" style={{display: 'none'}}>
              <i className="bi bi-download"></i> Install App
            </button>
            <a href="#contact" className="btn-outline">
              <i className="bi bi-envelope"></i> Contact Me
            </a>
          </div>
        </div>

        
        <div className="col-lg-5">
          <div className="hero-visual">
            <svg className="id-rope" id="idRope" aria-hidden="true" focusable="false">
              <path className="id-rope-strap" id="idRopeStrap" d="" />
              <path className="id-rope-stitch" id="idRopeStitch" d="" />
            </svg>
            <div className="id-card" title="Drag me and let go — the card snaps back">
              <div className="id-card-top">
                <div className="id-lanyard" aria-hidden="true"></div>
                <div className="id-card-brand">Developer ID Card</div>
                <div className="id-card-org">Portfolio Identity · Verified</div>
              </div>
              <div className="id-photo-wrap">
                <div className="id-photo" id="idPhotoBox">
                  <div className="id-photo-fallback">
                    <i className="bi bi-person-badge"></i>
                  </div>
                  <img
                    src="assets/images/profile.jpg"
                    alt="Syed Muhammad Saim profile photo"
                    onLoad={(e) => { e.currentTarget.classList.add("loaded"); e.currentTarget.closest(".id-photo")?.classList.add("has-photo"); }}
                    onError={(e) => { e.currentTarget.style.display="none"; e.currentTarget.closest(".id-photo")?.classList.remove("has-photo"); }}
                   />
                </div>
                <span className="id-online" title="Available"></span>
              </div>
              <div className="id-body">
                <div className="id-name">SYED MUHAMMAD SAIM</div>
                <div className="id-role">Full Stack &amp; AI Developer</div>
                <div className="id-meta">
                  <div className="id-meta-item"><small>ID No.</small><span>#SMS-2025</span></div>
                  <div className="id-meta-item"><small>Role</small><span className="emerald">Developer</span></div>
                  <div className="id-meta-item"><small>Stack</small><span>Full Stack</span></div>
                  <div className="id-meta-item"><small>Focus</small><span>AI &amp; Web</span></div>
                </div>
                <div className="id-chips">
                  <span className="id-chip">Problem Solver</span>
                  <span className="id-chip">Fast Learner</span>
                  <span className="id-chip">Clean Code</span>
                  <span className="id-chip">AI Enthusiast</span>
                  <span className="id-chip">Open to Work</span>
                </div>
                <div className="id-bottom">
                  <div className="id-barcode" aria-hidden="true">
                    <span style={{height: '60%'}}></span><span style={{height: '100%'}}></span><span style={{height: '75%'}}></span>
                    <span style={{height: '90%'}}></span><span style={{height: '55%'}}></span><span style={{height: '100%'}}></span>
                    <span style={{height: '70%'}}></span><span style={{height: '85%'}}></span><span style={{height: '60%'}}></span>
                    <span style={{height: '100%'}}></span><span style={{height: '75%'}}></span><span style={{height: '90%'}}></span>
                    <span style={{height: '55%'}}></span><span style={{height: '100%'}}></span><span style={{height: '70%'}}></span>
                  </div>
                  <span className="id-verified"><svg className="verified-seal" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#1D9BF0" d="M12 3.1Q15.21 0.02 16.45 4.29Q20.77 3.23 19.71 7.55Q23.98 8.79 20.9 12Q23.98 15.21 19.71 16.45Q20.77 20.77 16.45 19.71Q15.21 23.98 12 20.9Q8.79 23.98 7.55 19.71Q3.23 20.77 4.29 16.45Q0.02 15.21 3.1 12Q0.02 8.79 4.29 7.55Q3.23 3.23 7.55 4.29Q8.79 0.02 12 3.1Z"/><path fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M7.4 12.4l3 3 6.2-6.3"/></svg> Verified</span>
                </div>
              </div>
            </div>
            <div className="float-badge fb-1"><i className="bi bi-code-slash"></i> Full Stack</div>
            <div className="float-badge fb-2"><i className="bi bi-robot"></i> AI Developer</div>
            <div className="float-badge fb-3"><i className="bi bi-stars"></i> Problem Solver</div>
          </div>
        </div>
      </div>
    </div>
  </section>

    </>
  );
}
