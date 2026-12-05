import { useState } from 'react';
import './FlipProfileCard.css';

export default function FlipProfileCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="portrait-wrap">
      <button
        type="button"
        className={`portrait-frame ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((prev) => !prev)}
        aria-label="Flip portrait to view summary card"
      >
        <div className="portrait-inner">
          <div className="portrait-front">
            <img src="/photo3.jpeg" alt="Harshita Khandelwal" />
          </div>

          <div className="portrait-back">
            <div>
              <p className="portrait-back-kicker">Profile Index</p>
              <h3 className="portrait-back-title">At a Glance</h3>
              <ul className="portrait-facts">
                <li>
                  <span>University</span>
                  <strong>JKLU, Jaipur</strong>
                </li>
                <li>
                  <span>Graduation</span>
                  <strong>B.Tech 2027</strong>
                </li>
                <li>
                  <span>CGPA</span>
                  <strong>7.82</strong>
                </li>
                <li>
                  <span>Focus</span>
                  <strong>Backend &amp; Java Dev</strong>
                </li>
              </ul>
            </div>

            <span className="portrait-back-note">Tap to return to portrait</span>
          </div>
        </div>
      </button>

      <span className="portrait-caption">Tap portrait for quick details</span>
    </div>
  );
}
