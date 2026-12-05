import { ReactTyped } from 'react-typed';
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import FlipProfileCard from './FlipProfileCard';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-kicker">
            <span className="hero-kicker-dot" />
            <span>Jaipur, India · Open to Opportunities</span>
          </div>

          <h1 className="hero-title">
            Harshita <em>Khandelwal</em>
          </h1>

          <p className="hero-role">
            <ReactTyped
              strings={[
                'Backend Developer',
                'Java Developer',
                'Software Developer',
              ]}
              typeSpeed={55}
              backSpeed={34}
              backDelay={1600}
              loop
              showCursor={true}
              cursorChar="|"
            />
          </p>

          <p className="hero-bio">
            Building reliable backend systems, Java applications, and practical software.
          </p>

          <div className="hero-buttons">
            <a
              href="/Harshita_Khandelwal_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              <FaDownload size={13} /> View Resume
            </a>
            <a href="#projects" className="btn secondary">
              Explore Work <FaArrowRight size={12} />
            </a>
          </div>

          <div className="hero-links">
            <a
              href="https://github.com/harshita2202"
              target="_blank"
              rel="noreferrer"
              className="hero-text-link"
            >
              <FaGithub size={15} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/harshita-khandelwal-418506320/"
              target="_blank"
              rel="noreferrer"
              className="hero-text-link"
            >
              <FaLinkedin size={15} /> LinkedIn
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=khandelwalharshita2205%40gmail.com&su=Portfolio%20Inquiry"
              target="_blank"
              rel="noreferrer"
              className="hero-text-link"
            >
              <FaEnvelope size={14} /> khandelwalharshita2205@gmail.com
            </a>
          </div>
        </div>

        <div className="hero-right">
          <FlipProfileCard />
        </div>
      </div>
    </section>
  );
}
