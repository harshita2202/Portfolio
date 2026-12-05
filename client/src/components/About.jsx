import './Sections.css';

export default function About() {
  return (
    <section id="about" className="alt-bg">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-kicker">01 / About</span>
          <h2 className="section-title">
            Curious by nature, <em>builder by habit</em>
          </h2>
        </div>

        <div className="about-grid">
          <div data-aos="fade-up">
            <p className="about-lead">
              Curious about how systems work, and eager to build them myself.
            </p>
            <p className="about-body">
              I enjoy turning ideas into reliable backend and Java applications, and I&apos;m looking for software development opportunities to keep learning and solving real problems.
            </p>
          </div>

          <div className="about-meta-card" data-aos="fade-up" data-aos-delay="80">
            <ul className="about-meta-list">
              <li>
                <span>Location</span>
                <strong>Jaipur, India</strong>
              </li>
              <li>
                <span>University</span>
                <strong>JK Lakshmipat University</strong>
              </li>
              <li>
                <span>Degree</span>
                <strong>B.Tech (Class of 2027)</strong>
              </li>
              <li>
                <span>CGPA</span>
                <strong>7.82</strong>
              </li>
              <li>
                <span>Open To</span>
                <strong>Backend · Java · Software Dev</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
