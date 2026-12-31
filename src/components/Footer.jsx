import { useEffect, useState } from 'react';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const year = new Date().getFullYear();

  return (
    <>
      <footer>
        <div className="container">
          <div className="footer-row">
            <div className="footer-identity">
              <div className="footer-name">
                <img src="assets/images/logo-wide-light.png" alt="SMS logo" className="brand-logo footer-logo" />
                SYED MUHAMMAD SAIM<span>.</span>
              </div>
              <div className="footer-role">Full Stack Developer &amp; AI Developer</div>
            </div>
            <div className="footer-socials">
              <a href="https://github.com/syedmuhammadsaim" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/syed-muhammad-saim-dev/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://wa.me/923378034564" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
                <i className="bi bi-whatsapp"></i>
              </a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=syedmuhammadsaim.contact@gmail.com" aria-label="Email" title="Email" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-envelope-fill"></i>
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            © <span>{year}</span> SYED MUHAMMAD SAIM. All rights reserved.
          </div>
        </div>
      </footer>

      <a className="whatsapp-float" href="https://wa.me/923378034564?text=Hello%20Saim%2C%20I%20found%20your%20portfolio%20and%20want%20to%20talk." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
        <i className="bi bi-whatsapp"></i>
      </a>

      <button
        className={`back-to-top${showTop ? ' show' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="bi bi-arrow-up"></i>
      </button>
    </>
  );
}
