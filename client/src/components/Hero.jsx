import { ReactTyped } from 'react-typed';
import FlipProfileCard from './FlipProfileCard';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-left">
        <p className="hero-intro">Hello, I&apos;m</p>

        <h1 className="hero-title">
          Harshita Khandelwal
        </h1>

        <h2 className="hero-role">
          <ReactTyped
            strings={[
              'Full Stack Developer',
              'Backend Developer',
              'Software Engineer',
            ]}
            typeSpeed={60}
            backSpeed={40}
            backDelay={1200}
            loop
            showCursor={true}
            cursorChar="|"
          />
        </h2>

        <div className="hero-buttons">
          <a
            href="/Harshita_Khandelwal_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn primary"
          >
            View / Download CV
          </a>
          <a href="#contact" className="btn secondary">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-right">
        <FlipProfileCard />
      </div>
    </section>
  );
}
