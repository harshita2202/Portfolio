import { useEffect } from 'react';
import AOS from 'aos';

const skills = {
  'Languages': ['Java', 'C', 'JavaScript'],

  'Core CS': [
    'Data Structures & Algorithms',
    'OOP',
    'DBMS',
    'SQL',
    'Exception Handling',
  ],

  'Software Engineering': [
    'SDLC',
    'Requirements Engineering',
    'Software Design',
    'UML',
    'OOAD',
    'Software Testing',
  ],

  'Backend': [
    'Spring Boot',
    'Node.js',
    'Express.js',
    'REST APIs',
    'JWT',
    'Maven',
  ],

  'Frontend': ['React.js', 'HTML', 'CSS'],

  'Databases': ['MySQL', 'PostgreSQL', 'MongoDB'],

  'Tools': ['Git', 'GitHub', 'VS Code'],
};

export default function Skills() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section id="skills" style={{ background: 'var(--bg)' }}>
      <h2 className="section-title">My <span>Skills</span></h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '24px',
      }}>
        {Object.entries(skills).map(([cat, list]) => (
          <div
            key={cat}
            data-aos="fade-up"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '24px',
            }}
          >
            <h3 style={{
              color: 'var(--accent)',
              marginBottom: '18px',
              fontSize: '1.1rem',
              fontWeight: 700,
            }}>
              {cat}
            </h3>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
            }}>
              {list.map((skill) => (
                <li
                  key={skill}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: '20px',
                    padding: '6px 14px',
                    fontSize: '0.88rem',
                    color: 'var(--text2)',
                  }}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
