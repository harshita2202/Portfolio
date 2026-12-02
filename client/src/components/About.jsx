import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Icons
import {
  FaMapMarkerAlt,
  FaUserGraduate,
  FaBriefcase,
  FaLaptopCode,
} from 'react-icons/fa';

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section id="about" style={{ background: 'var(--bg2)' }}>
      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div
        data-aos="fade-up"
        style={{
          display: 'flex',
          gap: '40px',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        {/* Profile Icon Circle */}
        <div
          style={{
            width: '160px',
            height: '160px',
            borderRadius: '50%',
            background: 'var(--accent)',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 25px rgba(0,0,0,0.2)',
          }}
        >
          <FaLaptopCode size={60} color="white" />
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: '260px' }}>
          <p
            style={{
              fontSize: '1.1rem',
              lineHeight: 1.8,
              color: 'var(--text2)',
              marginBottom: '20px',
            }}
          >
            I&apos;ve always been the kind of person who gets curious about how things work and then ends up trying to build them myself. I enjoy experimenting with ideas, and figuring things out when the first attempt inevitably doesn&apos;t work. My projects and internship experiences have taught me that I enjoy software development not just for writing code, but for the process of turning an idea into something people can actually use. I&apos;m looking for opportunities to keep learning, take on challenging problems, and grow into a strong software engineer.
          </p>

          {/* Info Section */}
          <div
            style={{
              display: 'flex',
              gap: '30px',
              flexWrap: 'wrap',
            }}
          >
            {[
              [<FaMapMarkerAlt key="loc" />, 'Location', 'Jaipur, India'],
              [<FaUserGraduate key="edu" />, 'Education', 'B.Tech 2027 • JKLU (7.82 CGPA)'],
              [<FaBriefcase key="work" />, 'Open To', 'Software Engineering & Internships'],
            ].map(([icon, label, val]) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span
                  style={{
                    color: 'var(--accent)',
                    fontSize: '1.2rem',
                  }}
                >
                  {icon}
                </span>

                <div>
                  <p
                    style={{
                      fontWeight: 600,
                      color: 'var(--accent)',
                    }}
                  >
                    {label}
                  </p>
                  <p style={{ color: 'var(--text2)' }}>
                    {val}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
