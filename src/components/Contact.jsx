import React from 'react';

export default function Contact() {
  return (
    <>
  <section id="contact" className="section-padding">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-label">Contact Me</span>
        <h2 className="section-title">Let's Build Something Together</h2>
        <p className="section-desc">Have a project in mind or want to connect? Drop a message and I'll get back to you.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-form-card reveal-left">
          <form id="contactForm" novalidate>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input type="text" className="form-control" id="name" placeholder="Your name" required />
              <div className="invalid-feedback">Please enter your name.</div>
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
              <div className="invalid-feedback">Please enter a valid email.</div>
            </div>
            <div className="mb-3">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input type="text" className="form-control" id="subject" placeholder="Subject" required />
              <div className="invalid-feedback">Please enter a subject.</div>
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-control" id="message" rows="4" placeholder="Your message..." required></textarea>
              <div className="invalid-feedback">Please enter a message.</div>
            </div>
            <button type="submit" className="btn-emerald w-100">
              <i className="bi bi-send"></i> Send Message
            </button>
            <div id="formFeedback" className="mt-3 text-center small"></div>
          </form>
        </div>
        <div className="contact-info-card reveal-right">
          <div className="ci-head">
            <h3 className="ci-title">Open to Work<span>.</span></h3>
            <p className="ci-sub">Open to internship, freelance, and full-time opportunities where I can build impactful applications, solve real-world problems, and grow as a Full Stack & AI Developer.</p>
            <span className="ci-location"><i className="bi bi-geo-alt"></i> Karachi, Pakistan</span>
          </div>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=syedmuhammadsaim.contact@gmail.com" className="btn-emerald ci-mail-btn" target="_blank" rel="noopener noreferrer">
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
              <a className="ci-row-main" href="https://mail.google.com/mail/?view=cm&fs=1&to=syedmuhammadsaim.contact@gmail.com" target="_blank" rel="noopener noreferrer"><i className="bi bi-envelope"></i> Email</a>
              <button className="ci-copy" type="button" data-copy="syedmuhammadsaim.contact@gmail.com" aria-label="Copy email address" title="Copy email"><i className="bi bi-copy"></i></button>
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

    </>
  );
}
