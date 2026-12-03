import React, { useState, useEffect, useCallback } from 'react';
import { SkillifyProvider, useSkillify } from './context/SkillifyContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ParticleCanvas from './components/ParticleCanvas.jsx';
import PageLoader from './components/PageLoader.jsx';
import CertificateModal from './components/CertificateModal.jsx';
import ChallengeModal from './components/ChallengeModal.jsx';
import HomePage from './pages/HomePage.jsx';
import QuizArenaPage from './pages/QuizArenaPage.jsx';
import QuestionStudioPage from './pages/QuestionStudioPage.jsx';
import LeaderboardPage from './pages/LeaderboardPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { LoginPage, RegisterPage } from './pages/AuthPages.jsx';
import { decodeChallenge } from './utils/qrChallenge.js';
import { QUIZ_DATA } from './data/questionBank.js';

const VALID_PAGES = new Set(['home', 'quiz', 'studio', 'leaderboard', 'about', 'contact', 'login', 'register']);

function readPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  return VALID_PAGES.has(hash) ? hash : 'home';
}

function SkillifyShell() {
  const { toastMsg, showToast } = useSkillify();
  const [activePage, setActivePage] = useState(readPageFromHash);
  const [launchIntent, setLaunchIntent] = useState(null);

  const navigate = useCallback((page) => {
    const clean = VALID_PAGES.has(page) ? page : 'home';
    setActivePage(clean);
    window.location.hash = clean === 'home' ? '#/' : `#/${clean}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLaunchQuiz = useCallback(
    (intent) => {
      setLaunchIntent(intent);
      navigate('quiz');
    },
    [navigate]
  );

  const handleAcceptChallenge = useCallback(
    (rawToken) => {
      const decoded = decodeChallenge(rawToken);
      if (!decoded || !QUIZ_DATA[decoded.s]) {
        showToast('Invalid challenge link or SKL-... code.');
        return;
      }
      showToast(`Loaded Challenge vs ${decoded.n || 'Peer'} (${decoded.c}/${decoded.t})!`);
      handleLaunchQuiz({ ghostChallenge: decoded });
    },
    [handleLaunchQuiz, showToast]
  );

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHash = () => setActivePage(readPageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Parse incoming ?c=... Challenge Links on initial load
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const token = params.get('c') || params.get('challenge');
      const mode = params.get('mode');
      const pick = params.get('pick');

      if (token) {
        const decoded = decodeChallenge(token);
        if (decoded && QUIZ_DATA[decoded.s]) {
          setLaunchIntent({ ghostChallenge: decoded });
          setActivePage('quiz');
        }
      } else if (mode || pick) {
        setLaunchIntent({ mode: mode || 'standard', pickSubject: pick || null });
        setActivePage('quiz');
      }
    } catch (_) {
      // ignore invalid URL params
    }
  }, []);

  return (
    <div className="app-shell">
      <PageLoader />
      <ParticleCanvas />
      <Navbar activePage={activePage} onNavigate={navigate} />

      <div className="app-main">
        {activePage === 'home' && <HomePage onNavigate={navigate} onLaunchQuiz={handleLaunchQuiz} />}
        {activePage === 'quiz' && (
          <QuizArenaPage
            launchIntent={launchIntent}
            onConsumeIntent={() => setLaunchIntent(null)}
            onNavigate={navigate}
            onAcceptChallenge={handleAcceptChallenge}
          />
        )}
        {activePage === 'studio' && <QuestionStudioPage onNavigate={navigate} />}
        {activePage === 'leaderboard' && <LeaderboardPage onNavigate={navigate} />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'login' && <LoginPage onNavigate={navigate} />}
        {activePage === 'register' && <RegisterPage onNavigate={navigate} />}
      </div>

      <Footer onNavigate={navigate} />
      <CertificateModal />
      <ChallengeModal onAcceptChallenge={handleAcceptChallenge} />

      {toastMsg && <div className="toast-msg">{toastMsg}</div>}
    </div>
  );
}

export default function App() {
  return (
    <SkillifyProvider>
      <SkillifyShell />
    </SkillifyProvider>
  );
}
