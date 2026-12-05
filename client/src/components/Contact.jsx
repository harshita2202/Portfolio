import { useState } from 'react';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaCopy,
  FaCheck,
  FaArrowUp,
} from 'react-icons/fa';
import './Contact.css';

const CONTACT_EMAIL = 'khandelwalharshita2205@gmail.com';
const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent('Portfolio Inquiry')}`;

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable on non-HTTPS origins
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-kicker">06 / Contact</span>
          <h2 className="section-title">
            Let&apos;s <em>connect</em>
          </h2>
        </div>

        <div className="contact-editorial-card" data-aos="fade-up">
          <p className="contact-editorial-lead">
            Open to Backend &amp; Java roles. Say hello at{' '}
            <a
              href={EMAIL_COMPOSE_URL}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              <em>{CONTACT_EMAIL}</em>
            </a>.
          </p>

          <div className="contact-primary-row">
            <a
              href={EMAIL_COMPOSE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              <FaEnvelope size={14} /> Email Me
            </a>
            <button
              type="button"
              className="btn secondary"
              onClick={handleCopyEmail}
            >
              {copied ? <><FaCheck size={13} /> Email Copied</> : <><FaCopy size={13} /> Copy Email</>}
            </button>
          </div>

          <div className="contact-meta-grid">
            <div className="contact-meta-item">
              <span className="contact-meta-label">Phone</span>
              <a href="tel:+919116552202" className="contact-meta-link">
                <FaPhoneAlt size={13} /> +91 9116552202
              </a>
            </div>

            <div className="contact-meta-item">
              <span className="contact-meta-label">Location</span>
              <span className="contact-meta-value">
                <FaMapMarkerAlt size={13} /> Jaipur, India
              </span>
            </div>

            <div className="contact-meta-item">
              <span className="contact-meta-label">LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/harshita-khandelwal-418506320/"
                target="_blank"
                rel="noreferrer"
                className="contact-meta-link"
              >
                <FaLinkedin size={15} /> LinkedIn Profile
              </a>
            </div>

            <div className="contact-meta-item">
              <span className="contact-meta-label">GitHub</span>
              <a
                href="https://github.com/harshita2202"
                target="_blank"
                rel="noreferrer"
                className="contact-meta-link"
              >
                <FaGithub size={15} /> harshita2202
              </a>
            </div>
          </div>
        </div>

        <footer className="portfolio-footer">
          <p>© {new Date().getFullYear()} Harshita Khandelwal. All rights reserved.</p>
          <a href="#hero" className="back-top-btn">
            Back to top <FaArrowUp size={11} />
          </a>
        </footer>
      </div>
    </section>
  );
}
