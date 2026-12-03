import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { playSkillifyTone } from '../utils/audioSynth.js';
import { simulateDelay } from '../utils/quizEval.js';

const SkillifyContext = createContext(null);

function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

export function SkillifyProvider({ children }) {
  // 1. Theme, Particle FX, Sound FX (Dark Forest Green default)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('skillify_theme') || localStorage.getItem('quizze_theme') || 'dark';
  });
  const [fxEnabled, setFxEnabled] = useState(() => {
    return (localStorage.getItem('skillify_fx') || localStorage.getItem('quizze_fx') || 'on') !== 'off';
  });
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return (localStorage.getItem('skillify_sound') || 'on') !== 'off';
  });

  // 2. Auth Session
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const s = sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser');
      return s ? JSON.parse(s) : null;
    } catch (_) {
      return null;
    }
  });

  // 3. Persistent Collections (Real Data Only)
  const [scoreHistory, setScoreHistory] = useState(() => {
    const val = safeReadJson('skillify_score_history', null) || safeReadJson('quizze_score_history', []);
    return Array.isArray(val) ? val : [];
  });

  const [customQuestions, setCustomQuestions] = useState(() => {
    const val = safeReadJson('skillify_custom_questions', []);
    return Array.isArray(val) ? val : [];
  });

  const [inquiries, setInquiries] = useState(() => {
    const val = safeReadJson('skillify_inquiries', []);
    return Array.isArray(val) ? val : [];
  });

  // 4. Shared Modals & Toast
  const [certData, setCertData] = useState(null);
  const [challengeData, setChallengeData] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Sync theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-theme');
    } else {
      root.classList.remove('dark-theme');
    }
    localStorage.setItem('skillify_theme', theme);
  }, [theme]);

  // Sync FX class to <body>
  useEffect(() => {
    if (fxEnabled) {
      document.body.classList.remove('fx-off');
    } else {
      document.body.classList.add('fx-off');
    }
    localStorage.setItem('skillify_fx', fxEnabled ? 'on' : 'off');
  }, [fxEnabled]);

  useEffect(() => {
    localStorage.setItem('skillify_sound', soundEnabled ? 'on' : 'off');
  }, [soundEnabled]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return undefined;
    const t = setTimeout(() => setToastMsg(''), 3000);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const playTone = useCallback(
    (type) => {
      playSkillifyTone(type, soundEnabled);
    },
    [soundEnabled]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleFx = useCallback(() => {
    setFxEnabled((prev) => !prev);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playSkillifyTone('click', true);
      return next;
    });
  }, []);

  // Promise-Based Authentication Helpers
  const loginWithPromise = useCallback((email, password, rememberMe = false) => {
    return simulateDelay(550).then(() => {
      const users = safeReadJson('skillify_users', null) || safeReadJson('quizze_users', []);
      const found = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (!found) {
        throw new Error('Invalid email or password.');
      }
      if (rememberMe) {
        localStorage.setItem('currentUser', JSON.stringify(found));
      } else {
        sessionStorage.setItem('currentUser', JSON.stringify(found));
      }
      setCurrentUser(found);
      return found;
    });
  }, []);

  const registerWithPromise = useCallback((name, email, password) => {
    return simulateDelay(550).then(() => {
      const users = safeReadJson('skillify_users', null) || safeReadJson('quizze_users', []);
      const normalizedEmail = email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        throw new Error('An account with this email already exists.');
      }
      const newUser = { name: name.trim(), email: normalizedEmail, password };
      const updated = [...users, newUser];
      localStorage.setItem('skillify_users', JSON.stringify(updated));
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      setCurrentUser(newUser);
      return newUser;
    });
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('currentUser');
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  }, []);

  // Score History CRUD
  const addScoreRecord = useCallback((record) => {
    setScoreHistory((prev) => {
      const next = [record, ...prev].slice(0, 30);
      localStorage.setItem('skillify_score_history', JSON.stringify(next));
      return next;
    });
  }, []);

  const clearScoreHistory = useCallback(() => {
    localStorage.removeItem('skillify_score_history');
    localStorage.removeItem('quizze_score_history');
    setScoreHistory([]);
    showToast('Score history cleared.');
  }, [showToast]);

  // Custom Questions CRUD
  const addCustomQuestion = useCallback(
    (qObj) => {
      setCustomQuestions((prev) => {
        const next = [{ ...qObj, id: Date.now() }, ...prev];
        localStorage.setItem('skillify_custom_questions', JSON.stringify(next));
        return next;
      });
      showToast('Question added to your local CS bank!');
    },
    [showToast]
  );

  const deleteCustomQuestion = useCallback(
    (id) => {
      setCustomQuestions((prev) => {
        const next = prev.filter((item) => item.id !== id);
        localStorage.setItem('skillify_custom_questions', JSON.stringify(next));
        return next;
      });
      showToast('Custom question deleted.');
    },
    [showToast]
  );

  const importCustomQuestionsList = useCallback(
    (imported) => {
      setCustomQuestions((prev) => {
        const stamped = imported.map((v, idx) => ({ ...v, id: Date.now() + idx }));
        const next = [...stamped, ...prev];
        localStorage.setItem('skillify_custom_questions', JSON.stringify(next));
        return next;
      });
      showToast(`Imported ${imported.length} custom question(s)!`);
    },
    [showToast]
  );

  const clearCustomQuestions = useCallback(() => {
    localStorage.removeItem('skillify_custom_questions');
    setCustomQuestions([]);
    showToast('Custom question bank cleared.');
  }, [showToast]);

  // Inquiries Inbox CRUD (Promise-based)
  const submitInquiryWithPromise = useCallback(
    (entry) => {
      return simulateDelay(500).then(() => {
        const stamped = {
          ...entry,
          id: Date.now(),
          timestamp:
            new Date().toLocaleDateString() +
            ' ' +
            new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setInquiries((prev) => {
          const next = [stamped, ...prev].slice(0, 20);
          localStorage.setItem('skillify_inquiries', JSON.stringify(next));
          return next;
        });
        playTone('correct');
        return stamped;
      });
    },
    [playTone]
  );

  const deleteInquiry = useCallback((id) => {
    setInquiries((prev) => {
      const next = prev.filter((item) => item.id !== id);
      localStorage.setItem('skillify_inquiries', JSON.stringify(next));
      return next;
    });
  }, []);

  const clearInquiries = useCallback(() => {
    localStorage.removeItem('skillify_inquiries');
    setInquiries([]);
  }, []);

  const activeDisplayName = currentUser ? currentUser.name || currentUser.email : 'Guest Candidate';

  const value = {
    theme,
    toggleTheme,
    fxEnabled,
    toggleFx,
    soundEnabled,
    toggleSound,
    playTone,
    currentUser,
    activeDisplayName,
    loginWithPromise,
    registerWithPromise,
    logout,
    scoreHistory,
    addScoreRecord,
    clearScoreHistory,
    customQuestions,
    addCustomQuestion,
    deleteCustomQuestion,
    importCustomQuestionsList,
    clearCustomQuestions,
    inquiries,
    submitInquiryWithPromise,
    deleteInquiry,
    clearInquiries,
    certData,
    setCertData,
    challengeData,
    setChallengeData,
    toastMsg,
    showToast
  };

  return <SkillifyContext.Provider value={value}>{children}</SkillifyContext.Provider>;
}

export function useSkillify() {
  const ctx = useContext(SkillifyContext);
  if (!ctx) throw new Error('useSkillify must be used inside SkillifyProvider');
  return ctx;
}
