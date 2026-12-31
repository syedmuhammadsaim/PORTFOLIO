import { useEffect, useRef, useState } from 'react';
import { handleAnchorClick } from '../utils/scroll.js';

const PHRASES = ['Full Stack Developer', 'AI Developer', 'Problem Solver', 'Software Developer'];

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);

  /* ---------- TYPED TEXT ANIMATION ---------- */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedText(PHRASES[0]);
      return;
    }
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer = 0;

    function step() {
      const currentPhrase = PHRASES[phraseIndex];
      if (isDeleting) {
        charIndex--;
        setTypedText(currentPhrase.substring(0, charIndex));
      } else {
        charIndex++;
        setTypedText(currentPhrase.substring(0, charIndex));
      }
      let delay = isDeleting ? 45 : 90;
      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        delay = 1800;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % PHRASES.length;
        delay = 300;
      }
      timer = window.setTimeout(step, delay);
    }

    step();
    return () => window.clearTimeout(timer);
  }, []);

  /* ---------- PWA INSTALL APP ---------- */
  useEffect(() => {
    function onBeforeInstall(e) {
      e.preventDefault();
      setInstallPrompt(e);
    }
    function onInstalled() {
      setInstallPrompt(null);
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function handleInstall() {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  /* ---------- DRAGGABLE ID CARD WITH ROPE (SNAPS BACK) ---------- */
  const heroVisualRef = useRef(null);
  const cardRef = useRef(null);
  const lanyardRef = useRef(null);
  const ropeRef = useRef(null);
  const ropeStrapRef = useRef(null);
  const ropeStitchRef = useRef(null);
  const drag = useRef({
    dragging: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    curX: 0,
    curY: 0,
    releasedAt: 0,
    raf: 0,
    snapTimer: 0,
    ropeHideTimer: 0,
  });

  useEffect(() => {
    return () => {
      const d = drag.current;
      window.clearTimeout(d.snapTimer);
      window.clearTimeout(d.ropeHideTimer);
      if (d.raf) cancelAnimationFrame(d.raf);
    };
  }, []);

  function drawRope(allowShow) {
    const card = cardRef.current;
    const heroVisual = heroVisualRef.current;
    const lanyard = lanyardRef.current;
    const rope = ropeRef.current;
    const strap = ropeStrapRef.current;
    const stitch = ropeStitchRef.current;
    if (!rope || !heroVisual || !lanyard || !card || !strap || !stitch) return 0;

    const vr = heroVisual.getBoundingClientRect();
    const lr = lanyard.getBoundingClientRect();
    const ax = card.offsetLeft + card.offsetWidth / 2;
    const ay = card.offsetTop + 31;
    const bx = lr.left + lr.width / 2 - vr.left;
    const by = lr.top + lr.height / 2 - vr.top;
    const dx = bx - ax;
    const dy = by - ay;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (allowShow && dist > 6) {
      const bow = Math.min(18, dist * 0.14);
      const nx = dist ? -dy / dist : 0;
      const ny = dist ? dx / dist : 0;
      const cx = (ax + bx) / 2 + nx * bow;
      const cy = (ay + by) / 2 + ny * bow;
      const d =
        'M ' + ax.toFixed(1) + ' ' + ay.toFixed(1) +
        ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
        ' ' + bx.toFixed(1) + ' ' + by.toFixed(1);
      strap.setAttribute('d', d);
      stitch.setAttribute('d', d);
      rope.classList.add('show');
    } else {
      rope.classList.remove('show');
    }
    return dist;
  }

  function runRopeLoop() {
    if (drag.current.raf) return;
    function step() {
      const dist = drawRope(true);
      const d = drag.current;
      const stillFlying = !d.dragging && d.releasedAt && (performance.now() - d.releasedAt < 900) && dist > 4;
      if (d.dragging || stillFlying) {
        d.raf = requestAnimationFrame(step);
      } else {
        d.raf = 0;
        drawRope(false);
      }
    }
    drag.current.raf = requestAnimationFrame(step);
  }

  function renderCard() {
    const card = cardRef.current;
    const d = drag.current;
    if (!card) return;
    const rotation = Math.max(-16, Math.min(16, d.curX * 0.06));
    card.style.transform =
      'translate3d(' + d.curX.toFixed(1) + 'px, ' + d.curY.toFixed(1) + 'px, 0) ' +
      'rotate(' + rotation.toFixed(2) + 'deg) scale(1.02)';
    drawRope(true);
  }

  function finishDrag(e) {
    const d = drag.current;
    const card = cardRef.current;
    if (!d.dragging || !card) return;
    if (e && d.pointerId !== null && e.pointerId !== undefined && e.pointerId !== d.pointerId) return;

    d.dragging = false;
    d.releasedAt = performance.now();
    if (d.pointerId !== null) {
      try { card.releasePointerCapture(d.pointerId); } catch (err) {}
    }
    d.pointerId = null;
    card.classList.remove('dragging');
    card.classList.remove('snapping');
    void card.offsetWidth;
    card.classList.add('snapping');
    card.style.transform = '';
    runRopeLoop();

    window.clearTimeout(d.snapTimer);
    d.snapTimer = window.setTimeout(() => {
      card.classList.remove('snapping');
    }, 900);

    window.clearTimeout(d.ropeHideTimer);
    d.ropeHideTimer = window.setTimeout(() => {
      const current = drag.current;
      const rope = ropeRef.current;
      if (!current.dragging && rope) {
        rope.classList.remove('show');
        if (current.raf) {
          cancelAnimationFrame(current.raf);
          current.raf = 0;
        }
      }
    }, 950);
  }

  function onCardPointerDown(e) {
    const d = drag.current;
    const card = cardRef.current;
    if (!card || d.dragging) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    d.dragging = true;
    d.pointerId = e.pointerId;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.curX = 0;
    d.curY = 0;
    d.releasedAt = 0;
    window.clearTimeout(d.snapTimer);
    window.clearTimeout(d.ropeHideTimer);
    card.classList.remove('snapping');
    card.classList.add('dragging');
    try { card.setPointerCapture(e.pointerId); } catch (err) {}
    runRopeLoop();
    e.preventDefault();
  }

  function onCardPointerMove(e) {
    const d = drag.current;
    if (!d.dragging || e.pointerId !== d.pointerId) return;
    let dx = e.clientX - d.startX;
    let dy = e.clientY - d.startY;
    const limit = Math.max(80, Math.min(window.innerWidth, window.innerHeight) * 0.36);
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance > limit) {
      const ratio = limit / distance;
      dx *= ratio;
      dy *= ratio;
    }
    d.curX = dx;
    d.curY = dy;
    renderCard();
  }

  return (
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
              I am a <span className="hero-typed">{typedText}</span>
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
              <button className="btn-outline" type="button" onClick={handleInstall} style={{ display: installPrompt ? 'inline-flex' : 'none' }}>
                <i className="bi bi-download"></i> Install App
              </button>
              <a href="#contact" className="btn-outline" onClick={handleAnchorClick}>
                <i className="bi bi-envelope"></i> Contact Me
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-visual" ref={heroVisualRef}>
              <svg className="id-rope" ref={ropeRef} aria-hidden="true" focusable="false">
                <path className="id-rope-strap" ref={ropeStrapRef} d="" />
                <path className="id-rope-stitch" ref={ropeStitchRef} d="" />
              </svg>
              <div
                className="id-card"
                ref={cardRef}
                title="Drag me and let go — the card snaps back"
                onPointerDown={onCardPointerDown}
                onPointerMove={onCardPointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                onLostPointerCapture={finishDrag}
              >
                <div className="id-card-top">
                  <div className="id-lanyard" ref={lanyardRef} aria-hidden="true"></div>
                  <div className="id-card-brand">Developer ID Card</div>
                  <div className="id-card-org">Portfolio Identity · Verified</div>
                </div>
                <div className="id-photo-wrap">
                  <div className="id-photo">
                    <div className="id-photo-fallback">
                      <i className="bi bi-person-badge"></i>
                    </div>
                    <img
                      src="assets/images/profile.jpg"
                      alt="Syed Muhammad Saim profile photo"
                      onLoad={(e) => { e.currentTarget.classList.add('loaded'); e.currentTarget.closest('.id-photo')?.classList.add('has-photo'); }}
                      onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.closest('.id-photo')?.classList.remove('has-photo'); }}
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
                      <span style={{ height: '60%' }}></span><span style={{ height: '100%' }}></span><span style={{ height: '75%' }}></span>
                      <span style={{ height: '90%' }}></span><span style={{ height: '55%' }}></span><span style={{ height: '100%' }}></span>
                      <span style={{ height: '70%' }}></span><span style={{ height: '85%' }}></span><span style={{ height: '60%' }}></span>
                      <span style={{ height: '100%' }}></span><span style={{ height: '75%' }}></span><span style={{ height: '90%' }}></span>
                      <span style={{ height: '55%' }}></span><span style={{ height: '100%' }}></span><span style={{ height: '70%' }}></span>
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
  );
}
