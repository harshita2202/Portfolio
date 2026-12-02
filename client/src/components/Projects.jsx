import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';
import AOS from 'aos';
import 'aos/dist/aos.css';

const projects = [
  {
    title: 'Intelligent API Abuse Detection System',
    desc: 'Designed and developed a Spring Boot middleware to monitor and log API usage and identify abnormal application-layer behavior. Implemented detection logic for endpoint looping, excessive use of expensive APIs, and automated access patterns with severity-based responses, integrating a transformer-based anomaly detection model and JWT authentication.',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'JWT', 'Machine Learning'],
    github: 'https://github.com/AayanA20/intelligent-api-monitoring-system',
  },
  {
    title: 'AI Exam Proctoring System',
    desc: 'Developed an automated online exam proctoring system to safeguard assessment integrity in real time. Features webcam-based face and gaze tracking, multiple-person detection, tab-switching and window-blur alerts, and automated violation logging for review.',
    tech: ['Python', 'OpenCV', 'Computer Vision', 'React.js', 'Node.js'],
    github: 'https://github.com/harshita2202',
  },
  {
    title: 'Event Vibes – College Event Moodboard',
    desc: 'Built a full-stack event-sharing platform for students to post event photos, reactions, and comments. Implemented authentication, media uploads, notifications, and database-backed content management structured across modular frontend, backend, and database layers.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    github: 'https://github.com/harshita2202/Event-Vibes',
  },
  {
    title: 'Phishing Shield – Cybersecurity Project',
    desc: 'Developed a real-time phishing detection and website categorization system using machine-learning models and a Flask REST API. Built a Chrome extension for website analysis, real-time security alerts, category-based website blocking, and privacy-preserving local analysis.',
    tech: ['Python', 'Flask', 'JavaScript', 'XGBoost', 'Random Forest'],
    github: 'https://github.com/harshita2202/CyberProject',
  },
  {
    title: 'AI Shipshape – Official Company Website',
    desc: 'Contributed to the development of the official AI Shipshape company website during my internship, improving layout, usability, responsiveness, and visual consistency across full-stack frontend and backend components.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'CSS'],
    github: 'https://github.com/harshita2202/ai-shipshape-landing',
  },
];

function TiltCard({ children, style, aos, aosDelay }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    VanillaTilt.init(node, {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.18,
      scale: 1.03,
    });

    return () => node?.vanillaTilt?.destroy();
  }, []);

  return (
    <div
      ref={ref}
      style={style}
      data-aos={aos}
      data-aos-delay={aosDelay}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section id="projects" style={{ background: 'var(--bg2)' }}>
      <h2 className="section-title">
        My <span>Projects</span>
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '28px',
        alignItems: 'stretch',
      }}>
        {projects.map((p, i) => (
          <TiltCard
            key={p.title}
            aos="fade-up"
            aosDelay={i * 80}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '14px',
              padding: '28px',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              minHeight: '320px',
            }}
          >
            <div style={{ flexGrow: 1 }}>
              <h3 style={{
                fontSize: '1.18rem',
                marginBottom: '12px',
                color: 'var(--accent)',
              }}>
                {p.title}
              </h3>

              <p style={{
                color: 'var(--text2)',
                fontSize: '0.92rem',
                lineHeight: 1.7,
                marginBottom: '18px',
              }}>
                {p.desc}
              </p>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '20px',
              }}>
                {p.tech.map((t) => (
                  <span key={t} style={{
                    background: 'transparent',
                    color: 'var(--accent)',
                    padding: '3px 10px',
                    borderRadius: '99px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    border: '1px solid var(--accent)',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '12px',
              marginTop: 'auto',
            }}>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--accent)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                }}
              >
                GitHub →
              </a>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
