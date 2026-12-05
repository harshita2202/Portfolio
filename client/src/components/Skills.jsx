import { useState } from 'react';
import './Sections.css';

const skillGroups = [
  {
    category: 'Languages',
    items: ['Java', 'C', 'JavaScript'],
  },
  {
    category: 'Core CS',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'SQL', 'Exception Handling'],
  },
  {
    category: 'Software Engineering',
    items: ['SDLC', 'Requirements Engineering', 'Software Design', 'UML', 'OOAD', 'Software Testing'],
  },
  {
    category: 'Backend',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'Maven'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'HTML', 'CSS'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export default function Skills() {
  const [selected, setSelected] = useState('All');
  const categories = ['All', ...skillGroups.map((g) => g.category)];

  const visibleGroups =
    selected === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.category === selected);

  return (
    <section id="skills">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-kicker">02 / Technical Skills</span>
          <h2 className="section-title">
            Tools &amp; <em>Foundations</em>
          </h2>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected === cat}
              className={`filter-pill ${selected === cat ? 'active' : ''}`}
              onClick={() => setSelected(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => (
            <div key={group.category} className="skill-card" data-aos="fade-up">
              <div className="skill-card-head">
                <h3 className="skill-card-title">{group.category}</h3>
                <span className="skill-count">0{group.items.length}</span>
              </div>

              <ul className="skill-pill-list">
                {group.items.map((skill) => (
                  <li key={skill} className="skill-pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
