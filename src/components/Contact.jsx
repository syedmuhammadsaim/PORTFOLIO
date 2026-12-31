import { useEffect, useRef, useState } from 'react';

const WHATSAPP_NUMBER = '923378034564';
const EMAIL = 'syedmuhammadsaim.contact@gmail.com';
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const FIELDS = ['name', 'email', 'subject', 'message'];
const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [invalid, setInvalid] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  function handleChange(e) {
    const { id, value } = e.target;
    setValues((prev) => ({ ...prev, [id]: value }));
    setInvalid((prev) => ({ ...prev, [id]: false }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextInvalid = {};
    let valid = true;
    FIELDS.forEach((id) => {
      const value = values[id].trim();
      let ok = value.length > 0;
      if (id === 'email') ok = EMAIL_REGEX.test(value);
      nextInvalid[id] = !ok;
      if (!ok) valid = false;
    });
    setInvalid(nextInvalid);

    if (!valid) {
      setFeedback('error');
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();
    const whatsappText =
      '*New Portfolio Message*%0A%0A' +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Email:* ${encodeURIComponent(email)}%0A` +
      `*Subject:* ${encodeURIComponent(subject)}%0A` +
      `*Message:* ${encodeURIComponent(message)}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`, '_blank');
    setFeedback('success');
    setValues(EMPTY_FORM);
  }

  function handleCopy() {
    function showCopied() {
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1600);
    }
    function fallbackCopy() {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove();
      showCopied();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(showCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  const fieldClass = (id) => `form-control${invalid[id] ? ' is-invalid' : ''}`;

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-label">Contact Me</span>
          <h2 className="section-title">Let's Build Something Together</h2>
          <p className="section-desc">Have a project in mind or want to connect? Drop a message and I'll get back to you.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-form-card reveal-left">
            <form id="contactForm" noValidate onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input type="text" className={fieldClass('name')} id="name" placeholder="Your name" required value={values.name} onChange={handleChange} />
                <div className="invalid-feedback">Please enter your name.</div>
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input type="email" className={fieldClass('email')} id="email" placeholder="you@example.com" required value={values.email} onChange={handleChange} />
                <div className="invalid-feedback">Please enter a valid email.</div>
              </div>
              <div className="mb-3">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input type="text" className={fieldClass('subject')} id="subject" placeholder="Subject" required value={values.subject} onChange={handleChange} />
                <div className="invalid-feedback">Please enter a subject.</div>
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea className={fieldClass('message')} id="message" rows="4" placeholder="Your message..." required value={values.message} onChange={handleChange}></textarea>
                <div className="invalid-feedback">Please enter a message.</div>
              </div>
              <button type="submit" className="btn-emerald w-100">
                <i className="bi bi-send"></i> Send Message
              </button>
              <div className="mt-3 text-center small" aria-live="polite">
                {feedback === 'success' && (
                  <span className="text-emerald"><i className="bi bi-whatsapp me-1"></i>Opening WhatsApp with your message...</span>
                )}
                {feedback === 'error' && (
                  <span style={{ color: '#b45309' }}>Please fill all fields correctly.</span>
                )}
              </div>
            </form>
          </div>
          <div className="contact-info-card reveal-right">
            <div className="ci-head">
              <h3 className="ci-title">Open to Work<span>.</span></h3>
              <p className="ci-sub">Open to internship, freelance, and full-time opportunities where I can build impactful applications, solve real-world problems, and grow as a Full Stack & AI Developer.</p>
              <span className="ci-location"><i className="bi bi-geo-alt"></i> Karachi, Pakistan</span>
            </div>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`} className="btn-emerald ci-mail-btn" target="_blank" rel="noopener noreferrer">
              Send an Email <i className="bi bi-arrow-up-right"></i>
            </a>
            <div className="ci-list">
              <a className="ci-row" href="https://github.com/syedmuhammadsaim" target="_blank" rel="noopener noreferrer">
                <span className="ci-row-main"><i className="bi bi-github"></i> GitHub</span>
                <i className="bi bi-arrow-up-right ci-row-end"></i>
              </a>
              <a className="ci-row" href="https://www.linkedin.com/in/syed-muhammad-saim-dev/" target="_blank" rel="noopener noreferrer">
                <span className="ci-row-main"><i className="bi bi-linkedin"></i> LinkedIn</span>
                <i className="bi bi-arrow-up-right ci-row-end"></i>
              </a>
              <div className="ci-row">
                <a className="ci-row-main" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`} target="_blank" rel="noopener noreferrer"><i className="bi bi-envelope"></i> Email</a>
                <button className={`ci-copy${copied ? ' copied' : ''}`} type="button" onClick={handleCopy} aria-label="Copy email address" title="Copy email"><i className={`bi ${copied ? 'bi-check2' : 'bi-copy'}`}></i></button>
              </div>
              <a className="ci-row" href="https://wa.me/923378034564" target="_blank" rel="noopener noreferrer">
                <span className="ci-row-main"><i className="bi bi-whatsapp"></i> WhatsApp</span>
                <i className="bi bi-arrow-up-right ci-row-end"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
