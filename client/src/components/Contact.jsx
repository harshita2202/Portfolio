import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
  FaCopy,
  FaCheck,
} from 'react-icons/fa';
import './Contact.css';

const CONTACT_EMAIL = 'khandelwalharshita2205@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

function getApiBaseUrl() {
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    return 'http://localhost:5000';
  }
  return import.meta.env.VITE_API_URL || 'http://localhost:5000';
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === 'message') {
      e.target.style.height = 'auto';
      e.target.style.height = `${e.target.scrollHeight}px`;
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`,
      message: form.message.trim(),
    };

    const apiBase = getApiBaseUrl();

    // Deliver simultaneously to email inbox (FormSubmit) AND MongoDB backend (/api/contact)
    const [emailResult, backendResult] = await Promise.allSettled([
      fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
          _replyto: payload.email,
          _subject: `Portfolio Contact: ${payload.subject}`,
          _template: 'table',
          _captcha: 'false',
        }),
      }).then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false') {
          throw new Error(data.message || 'Email delivery failed');
        }
        return data;
      }),

      fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.msg || 'Backend save failed');
        }
        return data;
      }),
    ]);

    const emailOk = emailResult.status === 'fulfilled';
    const backendOk = backendResult.status === 'fulfilled';

    if (emailOk || backendOk) {
      setStatus({
        type: 'success',
        text: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus({
        type: 'error',
        text: `Could not send automatically right now. Please email me directly at ${CONTACT_EMAIL}.`,
      });
    }

    setSending(false);
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">
        Contact <span>Me</span>
      </h2>
      <p className="contact-subtitle">
        Have an opportunity, project idea, or just want to say hello? Fill out the form or reach out directly — every message goes straight to my inbox.
      </p>

      <div className="contact-grid">
        {/* Left: Direct Contact Info */}
        <div className="contact-info-card" data-aos="fade-right">
          <h3>Let&apos;s Connect</h3>
          <p className="contact-info-desc">
            I&apos;m currently open to software engineering roles, internships, and collaborative projects. Feel free to reach out via email, phone, or LinkedIn.
          </p>

          <div className="contact-details-list">
            <div className="contact-detail-item">
              <div className="contact-icon-box">
                <FaEnvelope />
              </div>
              <div className="contact-detail-text">
                <span className="contact-detail-label">Email</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="contact-detail-value">
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}
              </button>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon-box">
                <FaPhoneAlt />
              </div>
              <div className="contact-detail-text">
                <span className="contact-detail-label">Phone</span>
                <a href="tel:+919116552202" className="contact-detail-value">
                  +91 9116552202
                </a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon-box">
                <FaMapMarkerAlt />
              </div>
              <div className="contact-detail-text">
                <span className="contact-detail-label">Location</span>
                <span className="contact-detail-value">Jaipur, India</span>
              </div>
            </div>
          </div>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/harshitaaa-khandelwal-418506320/"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <FaLinkedin size={18} /> LinkedIn
            </a>
            <a
              href="https://github.com/harshita2202"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <FaGithub size={18} /> GitHub
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="contact-form-card" data-aos="fade-left">
          <h3>Send a Message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="e.g. Alex Sharma"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="Internship opportunity / Project collaboration"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>

            {status.text && (
              <div className={`contact-status ${status.type}`} role="status">
                {status.text}
              </div>
            )}

            <button
              type="submit"
              className="btn primary contact-submit-btn"
              disabled={sending}
            >
              <FaPaperPlane size={14} />
              {sending ? 'Sending Message...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>

      <footer className="portfolio-footer">
        <p>© {new Date().getFullYear()} Harshita Khandelwal. Built with React &amp; Node.js.</p>
      </footer>
    </section>
  );
}
