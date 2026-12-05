import './Sections.css';

const items = [
  {
    year: 'May 2025 to Aug 2025',
    title: 'Software Engineering Intern',
    place: 'AI Shipshape · Reading, UK',
    details:
      'Built backend and frontend features using Node.js, Express.js, MongoDB, and React.js, and contributed to the official company website.',
    type: 'exp',
  },
  {
    year: '2023 to 2027',
    title: 'Bachelor of Technology (B.Tech)',
    place: 'JK Lakshmipat University · CGPA 7.82',
    type: 'edu',
  },
  {
    year: '2023',
    title: 'Class XII, Board',
    place: 'MPS International, Jaipur · CGPA 8.9',
    type: 'edu',
  },
  {
    year: '2021',
    title: 'Class X, Board',
    place: 'MPS International, Jaipur · CGPA 8.6',
    type: 'edu',
  },
];

export default function Timeline() {
  return (
    <section id="timeline">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-kicker">04 / Background</span>
          <h2 className="section-title">
            Experience &amp; <em>Education</em>
          </h2>
        </div>

        <div className="ledger-list">
          {items.map((item) => (
            <div key={item.title} className="ledger-row" data-aos="fade-up">
              <div className="ledger-left">
                <span className="ledger-year">{item.year}</span>
                <span className={`ledger-type ${item.type}`}>
                  {item.type === 'exp' ? 'Internship' : 'Education'}
                </span>
              </div>

              <div>
                <h3 className="ledger-title">{item.title}</h3>
                <p className="ledger-place">{item.place}</p>
                {item.details && <p className="ledger-details">{item.details}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
