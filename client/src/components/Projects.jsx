import { useState } from 'react';
import { FaGithub, FaArrowUp } from 'react-icons/fa';
import './Sections.css';

const projects = [
  {
    title: 'Intelligent API Abuse Detection System',
    category: 'Backend & Java',
    desc: 'Spring Boot middleware that logs API traffic and flags abnormal access patterns using a transformer anomaly model, severity responses, and JWT security.',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'JWT', 'Machine Learning'],
    github: 'https://github.com/AayanA20/intelligent-api-monitoring-system',
  },
  {
    title: 'AI Exam Proctoring System',
    category: 'Software Dev',
    desc: 'Real-time online exam proctoring tool with webcam face/gaze tracking, multiple-person detection, tab-switch alerts, and violation logs.',
    tech: ['Python', 'OpenCV', 'Computer Vision', 'React.js', 'Node.js'],
    github: 'https://github.com/harshita2202',
  },
  {
    title: 'Event Vibes: College Event Moodboard',
    category: 'Software Dev',
    desc: 'Event-sharing platform for college students with authentication, REST APIs, media uploads, reactions, comments, and notifications.',
    tech: ['Node.js', 'Express', 'MongoDB', 'React', 'Cloudinary'],
    github: 'https://github.com/harshita2202/Event-Vibes',
  },
  {
    title: 'Phishing Shield: Cybersecurity Project',
    category: 'Cybersecurity',
    desc: 'Real-time phishing detector and site categorizer powered by XGBoost, Random Forest, a Flask API, and a privacy-preserving Chrome extension.',
    tech: ['Python', 'Flask', 'JavaScript', 'XGBoost', 'Random Forest'],
    github: 'https://github.com/harshita2202/CyberProject',
  },
  {
    title: 'AI Shipshape: Official Company Website',
    category: 'Software Dev',
    desc: 'Contributed to AI Shipshape’s official website during my UK internship, improving component structure, responsiveness, and usability.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'CSS'],
    github: 'https://github.com/harshita2202/ai-shipshape-landing',
  },
];

const filters = ['All', 'Backend & Java', 'Software Dev', 'Cybersecurity'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="alt-bg">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-kicker">03 / Selected Work</span>
          <h2 className="section-title">
            Featured <em>Projects</em>
          </h2>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Project categories">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={activeFilter === f}
              className={`filter-pill ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((p, i) => (
            <article key={p.title} className="project-card" data-aos="fade-up">
              <div className="project-top">
                <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="project-category-tag">{p.category}</span>
              </div>

              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>

              <div className="project-tech-list">
                {p.tech.map((t) => (
                  <span key={t} className="project-tech-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <FaGithub size={15} /> View on GitHub
                  <FaArrowUp size={11} style={{ transform: 'rotate(45deg)' }} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
