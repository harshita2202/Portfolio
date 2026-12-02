import { useEffect } from 'react';
import AOS from 'aos';

const items = [
  {
    year: 'May 2025 – Aug 2025',
    title: 'Intern — AI Shipshape',
    place: 'Reading, UK',
    details: 'Worked on full-stack web development using React.js, Node.js, Express.js, and MongoDB across frontend and backend components, and contributed to the official company website.',
    type: 'exp',
  },
  {
    year: '2023 – 2027',
    title: 'B.Tech',
    place: 'JK Lakshmipat University • CGPA: 7.82',
    type: 'edu',
  },
  {
    year: '2023',
    title: 'Class XII, BOARD',
    place: 'MPS International, Jaipur • CGPA: 8.9',
    type: 'edu',
  },
  {
    year: '2021',
    title: 'Class X, BOARD',
    place: 'MPS International, Jaipur • CGPA: 8.6',
    type: 'edu',
  },
];

export default function Timeline() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section id="timeline" style={{ background: 'var(--bg)' }}>
      <h2 className="section-title">Education & <span>Experience</span></h2>
      <div style={{ position: 'relative', maxWidth: '720px', margin: '0 auto' }}>
        <div style={{
          position: 'absolute',
          left: '20px',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'var(--accent)',
          opacity: 0.3,
        }} />

        {items.map((item, i) => (
          <div
            key={item.title}
            data-aos="fade-right"
            data-aos-delay={i * 100}
            style={{
              display: 'flex',
              gap: '28px',
              marginBottom: '32px',
              paddingLeft: '52px',
              position: 'relative',
            }}
          >
            <div style={{
              position: 'absolute',
              left: '11px',
              top: '6px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: item.type === 'edu' ? 'var(--accent)' : '#1D9E75',
              border: '3px solid var(--bg)',
            }} />

            <div style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '18px 22px',
              flex: 1,
            }}>
              <span style={{
                fontSize: '0.78rem',
                color: 'var(--accent)',
                fontWeight: 700,
                display: 'block',
                marginBottom: '6px',
                fontFamily: 'monospace',
              }}>
                {item.year}
              </span>

              <h3 style={{
                fontSize: '1.05rem',
                marginBottom: '4px',
                color: 'var(--text)',
                fontWeight: 600,
              }}>
                {item.title}
              </h3>

              <p style={{
                color: '#878585',
                fontSize: '0.88rem',
                fontWeight: 'bold',
              }}>
                {item.place}
              </p>

              {item.details && (
                <p style={{
                  color: 'var(--text2)',
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  marginTop: '8px',
                }}>
                  {item.details}
                </p>
              )}

              <span style={{
                display: 'inline-block',
                marginTop: '10px',
                fontSize: '0.72rem',
                fontWeight: 600,
                padding: '2px 10px',
                borderRadius: '99px',
                background: item.type === 'edu' ? 'rgba(127, 119, 221, 0.14)' : 'rgba(29, 158, 117, 0.14)',
                color: item.type === 'edu' ? 'var(--accent)' : '#1D9E75',
                border: item.type === 'edu' ? '1px solid var(--accent)' : '1px solid #1D9E75',
              }}>
                {item.type === 'edu' ? 'Education' : 'Experience'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
