import React, { useState, useEffect } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';

export default function Navbar({ activePage, onNavigate }) {
  const {
    theme,
    toggleTheme,
    fxEnabled,
    toggleFx,
    soundEnabled,
    toggleSound,
    currentUser,
    activeDisplayName,
    logout
  } = useSkillify();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header id="site-header" className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <nav className="navbar wrap">
        <a
          className="logo"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="prompt">&gt;</span>&nbsp;Skillify<span className="cursor"></span>
        </a>

        <div className="nav-tools">
          <ul id="nav-links" className={`nav-links${menuOpen ? ' open' : ''}`}>
            <li>
              <button
                type="button"
                className={`nav-link-btn${activePage === 'home' ? ' active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-link-btn${activePage === 'quiz' ? ' active' : ''}`}
                onClick={() => handleNavClick('quiz')}
              >
                Quiz Arena
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-link-btn${activePage === 'studio' ? ' active' : ''}`}
                onClick={() => handleNavClick('studio')}
              >
                Studio
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-link-btn${activePage === 'leaderboard' ? ' active' : ''}`}
                onClick={() => handleNavClick('leaderboard')}
              >
                Leaderboard
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-link-btn${activePage === 'about' ? ' active' : ''}`}
                onClick={() => handleNavClick('about')}
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-link-btn${activePage === 'contact' ? ' active' : ''}`}
                onClick={() => handleNavClick('contact')}
              >
                Contact
              </button>
            </li>

            {!currentUser ? (
              <>
                <li>
                  <button
                    type="button"
                    className={`nav-link-btn${activePage === 'register' ? ' active' : ''}`}
                    onClick={() => handleNavClick('register')}
                  >
                    Sign Up
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className={`nav-link-btn${activePage === 'login' ? ' active' : ''}`}
                    onClick={() => handleNavClick('login')}
                  >
                    Sign In
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <span className="user-name">👤 {activeDisplayName}</span>
                </li>
                <li>
                  <button
                    type="button"
                    className="nav-link-btn nav-logout-btn"
                    onClick={() => {
                      logout();
                      handleNavClick('home');
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>

          <button
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
            title="Toggle light/dark theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <button
            type="button"
            className="theme-btn"
            onClick={toggleFx}
            style={{ opacity: fxEnabled ? 1 : 0.45 }}
            aria-label="Toggle background particles"
            title="Toggle background particles"
          >
            ✨
          </button>

          <button
            type="button"
            className="theme-btn"
            onClick={toggleSound}
            style={{ opacity: soundEnabled ? 1 : 0.45 }}
            aria-label="Toggle sound effects"
            title="Toggle sound effects"
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
