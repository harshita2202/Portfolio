import { useState } from 'react';
import { FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import './Sections.css';

const certs = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    year: 'Dec 2026 - Dec 2029',
    pdf: '/aws-cloud-practitioner.pdf',
  },
  { title: 'Java Certification', issuer: 'SpringBoard', year: '2025', image: '/java.jpeg' },
  { title: 'Cybersecurity Certification', issuer: 'College', year: '2026' },
  {
    title: 'German - I',
    issuer: 'NPTEL · IIT Madras',
    year: 'Jan-Apr 2026',
    pdf: '/nptel-german.pdf',
  },
  {
    title: 'Entrepreneurship and IP Strategy (Elite)',
    issuer: 'NPTEL · IIT Kharagpur',
    year: 'Jul-Sep 2026',
    pdf: '/nptel-entrepreneurship-ip.pdf',
  },
];

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certifications" className="alt-bg">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-kicker">05 / Credentials</span>
          <h2 className="section-title">
            Certifications &amp; <em>Coursework</em>
          </h2>
        </div>

        <div className="certs-grid">
          {certs.map((c) => (
            <div key={c.title} className="cert-card" data-aos="fade-up">
              <div>
                <p className="cert-meta-kicker">{c.year}</p>
                <h3 className="cert-title">{c.title}</h3>
                <p className="cert-issuer">{c.issuer}</p>
              </div>

              {(c.image || c.pdf) && (
                <button
                  type="button"
                  className="cert-action-btn"
                  onClick={() => setPreviewCert(c)}
                >
                  View
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {previewCert && (
        <div
          className="cert-modal-overlay"
          onClick={() => setPreviewCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
        >
          <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-head">
              <h4>{previewCert.title} ({previewCert.issuer})</h4>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
              >
                <FaTimes />
              </button>
            </div>
            <div className="cert-modal-body">
              {previewCert.image && (
                <img src={previewCert.image} alt={previewCert.title} />
              )}
              {previewCert.pdf && (
                <iframe
                  src={`${previewCert.pdf}#toolbar=0&navpanes=0&view=FitH`}
                  title={previewCert.title}
                  className="cert-modal-pdf"
                />
              )}
              <a
                href={previewCert.image || previewCert.pdf}
                target="_blank"
                rel="noreferrer"
                className="btn secondary"
              >
                <FaExternalLinkAlt size={12} /> Open Full Certificate
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
