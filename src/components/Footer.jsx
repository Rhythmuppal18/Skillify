import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-team">
            <span className="foot-team-title">Project Team PID-6</span>
            <div className="team-members">
              <span className="member-badge">Rhythm Uppal (TL)</span>
              <span className="member-badge">Heemanshu Singh</span>
              <span className="member-badge">Pehoo Angrish</span>
            </div>
          </div>
        </div>
        <div className="foot-row">
          <span>© 2026 Skillify · FEE-II (25CSE0203) React Phase 3</span>
          <div className="foot-links">
            <button type="button" onClick={() => onNavigate('quiz')}>Quiz Arena</button>
            <button type="button" onClick={() => onNavigate('leaderboard')}>Leaderboard</button>
            <button type="button" onClick={() => onNavigate('about')}>About Us</button>
            <button type="button" onClick={() => onNavigate('contact')}>Contact Us</button>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
