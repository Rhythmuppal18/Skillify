import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { QUIZ_DATA, INTERACTIVE_DATA, MODE_META } from '../data/questionBank.js';
import { SUBJECT_IMAGE_MAP } from '../data/subjectImages.js';
import { useSkillify } from '../context/SkillifyContext.jsx';
import { shuffleArraySeeded } from '../utils/shuffle.js';
import { evaluateQuestionAnswer, formatAnswerComparison, buildCertVerifyId, simulateDelay } from '../utils/quizEval.js';
import GhostChallengePanel from '../components/GhostChallengePanel.jsx';
import TopicAnalytics from '../components/TopicAnalytics.jsx';

export default function QuizArenaPage({ launchIntent, onConsumeIntent, onNavigate, onAcceptChallenge }) {
  const {
    customQuestions,
    activeDisplayName,
    addScoreRecord,
    setCertData,
    setChallengeData,
    playTone,
    showToast
  } = useSkillify();

  const [view, setView] = useState('selection'); // 'selection' | 'guidelines' | 'active' | 'results'
  const [gameMode, setGameMode] = useState('standard');
  const [baseChallengeMode, setBaseChallengeMode] = useState('standard');
  const [categoryKey, setCategoryKey] = useState('frontend');
  const [searchQuery, setSearchQuery] = useState('');

  // Active Quiz Runtime State
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timerSeconds, setTimerSeconds] = useState(20);
  const [currentSeed, setCurrentSeed] = useState(100000);
  const [ghostChallenge, setGhostChallenge] = useState(null);
  const [totalTimeSeconds, setTotalTimeSeconds] = useState(0);

  // CyberBot AI State (Managed via Promise async loop)
  const [aiScore, setAiScore] = useState(0);
  const [aiAnsweredCount, setAiAnsweredCount] = useState(0);
  const [aiStatusText, setAiStatusText] = useState('Ready');

  // Drag & Drop pointer/touch index
  const [draggedIdx, setDraggedIdx] = useState(null);
  const startTimeRef = useRef(0);
  const aiAnsweredMapRef = useRef({});
  const isFinishedRef = useRef(false);

  const effectiveMode = gameMode === 'ghost_duel' ? baseChallengeMode || 'standard' : gameMode;
  const maxQuestionTime = MODE_META[effectiveMode]?.timerSeconds || 20;

  const getPool = useCallback(
    (catKey, mode) => {
      if (['find_bug', 'drag_drop', 'code_blank', 'speed_tf'].includes(mode)) {
        return INTERACTIVE_DATA[mode]?.[catKey] || [];
      }
      const builtIn = QUIZ_DATA[catKey]?.questions || [];
      const custom = customQuestions
        .filter((item) => item.subject === catKey)
        .map((item) => ({
          q: item.q,
          options: item.options,
          answer: item.answer,
          explanation: item.explanation || 'Added via Custom Question Studio.',
          isCustom: true
        }));
      return [...builtIn, ...custom];
    },
    [customQuestions]
  );

  // Sync body class for compact active quiz mode
  useEffect(() => {
    if (view === 'active') document.body.classList.add('in-quiz');
    else document.body.classList.remove('in-quiz');
    return () => document.body.classList.remove('in-quiz');
  }, [view]);

  // Handle deep-link / homepage / challenge launch intents
  useEffect(() => {
    if (!launchIntent) return;
    if (launchIntent.ghostChallenge) {
      setGameMode('ghost_duel');
      setBaseChallengeMode(launchIntent.ghostChallenge.m || 'standard');
      setGhostChallenge(launchIntent.ghostChallenge);
      setCategoryKey(launchIntent.ghostChallenge.s || 'frontend');
      setView('guidelines');
    } else if (launchIntent.pickSubject) {
      setGameMode(launchIntent.mode || 'standard');
      setBaseChallengeMode(launchIntent.mode || 'standard');
      setGhostChallenge(null);
      setCategoryKey(launchIntent.pickSubject);
      setView('guidelines');
    } else if (launchIntent.mode) {
      setGameMode(launchIntent.mode);
      setBaseChallengeMode(launchIntent.mode);
      setGhostChallenge(null);
      setView('selection');
    }
    onConsumeIntent();
  }, [launchIntent, onConsumeIntent]);

  const countCorrect = useCallback(
    (answersArr = userAnswers) => {
      let c = 0;
      questions.forEach((q, idx) => {
        if (evaluateQuestionAnswer(q, answersArr[idx], effectiveMode)) c++;
      });
      return c;
    },
    [questions, userAnswers, effectiveMode]
  );

  const finishQuiz = useCallback(
    (finalAnswers = userAnswers) => {
      isFinishedRef.current = true;
      const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      setTotalTimeSeconds(elapsed);

      const total = questions.length || 1;
      const correctCount = countCorrect(finalAnswers);
      const scorePct = Math.round((correctCount / total) * 100);

      if (scorePct >= 80) playTone('win');
      else playTone('correct');

      const subjectName = QUIZ_DATA[categoryKey]?.title || gameMode.toUpperCase();
      const verifyId = buildCertVerifyId(activeDisplayName, categoryKey, scorePct, currentSeed);

      addScoreRecord({
        id: Date.now(),
        subjectKey: categoryKey,
        subject: subjectName,
        mode: gameMode,
        scorePct,
        correct: correctCount,
        total,
        timeSec: elapsed,
        seed: currentSeed,
        userName: activeDisplayName,
        verifyId,
        timestamp:
          new Date().toLocaleDateString() +
          ' ' +
          new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });

      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [userAnswers, questions, countCorrect, playTone, categoryKey, gameMode, activeDisplayName, currentSeed, addScoreRecord]
  );

  const handleStartQuiz = useCallback(
    (keepGhostSeed = false) => {
      const pool = getPool(categoryKey, effectiveMode);
      const seed =
        keepGhostSeed && ghostChallenge?.seed
          ? ghostChallenge.seed
          : Math.floor(Math.random() * 900000) + 100000;

      const shuffled = shuffleArraySeeded(pool, seed);
      setCurrentSeed(seed);
      setQuestions(shuffled);
      setCurrentIndex(0);
      setUserAnswers(new Array(shuffled.length).fill(null));
      isFinishedRef.current = false;
      startTimeRef.current = Date.now();
      setAiScore(0);
      setAiAnsweredCount(0);
      setAiStatusText('Thinking...');
      aiAnsweredMapRef.current = {};

      const maxTime = MODE_META[effectiveMode]?.timerSeconds || 20;
      setTimerSeconds(maxTime);
      setView('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [categoryKey, effectiveMode, getPool, ghostChallenge]
  );

  // Per-question countdown tick (StrictMode-pure: never side-effect inside setState updater)
  useEffect(() => {
    if (view !== 'active') return undefined;
    const intervalId = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [view, currentIndex]);

  // Handle timer expiration cleanly outside state updater
  useEffect(() => {
    if (view !== 'active' || timerSeconds > 0 || isFinishedRef.current) return;
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setTimerSeconds(maxQuestionTime);
    } else {
      finishQuiz(userAnswers);
    }
  }, [view, timerSeconds, currentIndex, questions.length, maxQuestionTime, finishQuiz, userAnswers]);

  // Promise-Based CyberBot AI Turn Effect
  useEffect(() => {
    if (view !== 'active' || gameMode !== 'ai_duel' || isFinishedRef.current) return undefined;
    if (aiAnsweredMapRef.current[currentIndex]) return undefined;

    let cancelled = false;
    setAiStatusText('Thinking...');
    const delay = Math.floor(Math.random() * 1200) + 1200;

    simulateDelay(delay).then(() => {
      if (cancelled || isFinishedRef.current || aiAnsweredMapRef.current[currentIndex]) return;
      aiAnsweredMapRef.current[currentIndex] = true;
      const hit = Math.random() < 0.7;
      if (hit) setAiScore((s) => s + 1);
      setAiAnsweredCount((c) => Math.max(c, currentIndex + 1));
      setAiStatusText(hit ? 'Answered ✔' : 'Answered ✖');
    });

    return () => {
      cancelled = true;
    };
  }, [view, gameMode, currentIndex]);

  // Keyboard hotkeys for Speed T/F Round
  const updateAnswer = useCallback(
    (idx, value, silent = false) => {
      setUserAnswers((prev) => {
        const next = [...prev];
        next[idx] = value;
        return next;
      });
      if (!silent) playTone('click');
    },
    [playTone]
  );

  useEffect(() => {
    if (view !== 'active' || effectiveMode !== 'speed_tf') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 't' || e.key === 'T' || e.key === 'ArrowLeft') updateAnswer(currentIndex, true);
      else if (e.key === 'f' || e.key === 'F' || e.key === 'ArrowRight') updateAnswer(currentIndex, false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, effectiveMode, currentIndex, updateAnswer]);

  // Filtered Subjects
  const filteredSubjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return Object.entries(QUIZ_DATA).filter(
      ([, cat]) => !q || cat.title.toLowerCase().includes(q) || cat.desc.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const currentQuestion = questions[currentIndex];
  const currentMeta = MODE_META[gameMode] || MODE_META.standard;

  // Drag & Drop helpers
  const dragItems = useMemo(() => {
    if (effectiveMode !== 'drag_drop' || !currentQuestion) return [];
    const saved = userAnswers[currentIndex];
    return Array.isArray(saved) ? saved : [...currentQuestion.items];
  }, [effectiveMode, currentQuestion, userAnswers, currentIndex]);

  const moveDragItem = (fromIdx, toIdx) => {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= dragItems.length) return;
    const copy = [...dragItems];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    updateAnswer(currentIndex, copy);
  };

  const correctCount = countCorrect();
  const totalQ = questions.length || 1;
  const scorePct = Math.round((correctCount / totalQ) * 100);

  return (
    <main id="top" className="quiz-arena">
      <div className="wrap">
        {/* Game Mode Chips Bar */}
        {view !== 'active' && (
          <div className="arena-mode-bar">
            <span className="mode-bar-label">GAME MODES:</span>
            <div className="mode-chips-scroll">
              {Object.values(MODE_META).map((m) => (
                <button
                  key={m.key}
                  type="button"
                  className={`mode-chip${gameMode === m.key ? ' active' : ''}`}
                  onClick={() => {
                    setGameMode(m.key);
                    if (m.key !== 'ghost_duel') {
                      setGhostChallenge(null);
                      setBaseChallengeMode(m.key);
                    }
                    setView('selection');
                  }}
                >
                  {m.chip}
                </button>
              ))}
              <button
                type="button"
                className="mode-chip mode-chip-studio"
                onClick={() => onNavigate('studio')}
              >
                🛠️ Question Studio
              </button>
            </div>
          </div>
        )}

        {/* VIEW 1: SUBJECT SELECTION */}
        {view === 'selection' && (
          <section aria-label="Subject selection view">
            <div className="section-head">
              <span className="eyebrow">Select Module</span>
              <h2>{currentMeta.heading}</h2>
              <p className="selection-desc">{currentMeta.desc}</p>
            </div>

            {gameMode === 'ghost_duel' && <GhostChallengePanel onAcceptCode={onAcceptChallenge} />}

            <div className="search-bar-wrap">
              <input
                type="text"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="🔍 Search subjects by keyword (e.g., HTML, SQL, Pointers, OOPs, Threads)..."
                aria-label="Search subjects"
              />
            </div>

            <div className="categories-grid">
              {filteredSubjects.length === 0 ? (
                <p className="eyebrow" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '28px 0' }}>
                  No subjects match &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                filteredSubjects.map(([key, cat]) => {
                  const pool = getPool(key, effectiveMode);
                  const customCount = ['standard', 'ai_duel', 'ghost_duel'].includes(gameMode)
                    ? customQuestions.filter((c) => c.subject === key).length
                    : 0;
                  const imgEntry = SUBJECT_IMAGE_MAP[key];
                  return (
                    <article key={key} className="subject-card" style={{ '--card-color': cat.color }}>
                      <div className="subject-card-top">
                        <span className="file">
                          {key.toUpperCase()}
                          {customCount > 0 ? ` · +${customCount} CUSTOM` : ''}
                        </span>
                        {imgEntry && (
                          <img
                            src={imgEntry.image}
                            alt={imgEntry.alt}
                            className="subject-card-img"
                            width="44"
                            height="44"
                            loading="lazy"
                          />
                        )}
                      </div>
                      <h3>{cat.title}</h3>
                      <p>{cat.desc}</p>
                      <div className="card-meta">
                        <span>{pool.length} Questions</span>
                        <span>{currentMeta.timeLabel} / Q</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary card-link"
                        onClick={() => {
                          setCategoryKey(key);
                          if (gameMode !== 'ghost_duel') setGhostChallenge(null);
                          setView('guidelines');
                        }}
                      >
                        {currentMeta.action}
                      </button>
                    </article>
                  );
                })
              )}
            </div>

            <TopicAnalytics onNavigate={onNavigate} />
          </section>
        )}

        {/* VIEW 2: PRE-QUIZ GUIDELINES */}
        {view === 'guidelines' && (
          <section aria-label="Pre-quiz guidelines">
            <article className="guidelines-card">
              <span className="eyebrow">Pre-Quiz Guidelines</span>
              <h2>
                {QUIZ_DATA[categoryKey]?.title} (
                {ghostChallenge
                  ? `GHOST DUEL vs ${ghostChallenge.n || 'Challenger'}`
                  : gameMode.toUpperCase().replace('_', ' ')}
                )
              </h2>
              <p>Review the test instructions below before beginning your timed attempt.</p>

              <div className="guidelines-list">
                <div className="guidelines-item">
                  <span>⏱️</span>
                  <div>
                    <strong>{maxQuestionTime} Seconds Per Question:</strong> Automatic progression when timer expires.
                  </div>
                </div>
                <div className="guidelines-item">
                  <span>🎲</span>
                  <div>
                    <strong>{ghostChallenge ? `Seeded Fair Match (#${ghostChallenge.seed})` : 'Fisher-Yates Randomized'}:</strong>{' '}
                    {getPool(categoryKey, effectiveMode).length} curated questions with zero negative marking.
                  </div>
                </div>
                <div className="guidelines-item">
                  <span>📜</span>
                  <div>
                    <strong>Verified Certificate Threshold:</strong> Achieve <strong>80% or higher</strong> to unlock your printable Certificate of Mastery.
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                <button type="button" className="btn" onClick={() => setView('selection')}>
                  &larr; Back to Subjects
                </button>
                <button type="button" className="btn btn-primary" onClick={() => handleStartQuiz(true)}>
                  Begin Quiz &rarr;
                </button>
              </div>
            </article>
          </section>
        )}

        {/* VIEW 3: ACTIVE QUIZ RUNNER */}
        {view === 'active' && currentQuestion && (
          <section aria-label="Active quiz view">
            {(gameMode === 'ai_duel' || (gameMode === 'ghost_duel' && ghostChallenge)) && (
              <div className="duel-hud-card">
                <div className="duel-player-box player-user">
                  <div className="duel-player-header">
                    <span className="duel-name">👤 You</span>
                    <span className="duel-score">Score: {correctCount}</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill fill-user"
                      style={{ width: `${((currentIndex + 1) / totalQ) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="duel-vs-badge">VS</div>
                <div className="duel-player-box player-opponent">
                  <div className="duel-player-header">
                    <span className="duel-name">
                      {gameMode === 'ghost_duel' ? `👻 ${ghostChallenge.n || 'Challenger'}` : '🤖 CyberBot AI'}
                    </span>
                    <span className="duel-score">
                      {gameMode === 'ghost_duel'
                        ? `Pace: ${Math.round(((currentIndex + 1) / totalQ) * (Number(ghostChallenge.c) || 0))} (Target: ${ghostChallenge.c}/${ghostChallenge.t || totalQ})`
                        : `Score: ${aiScore} (${aiStatusText})`}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill fill-opponent"
                      style={{
                        width: `${
                          gameMode === 'ghost_duel'
                            ? ((currentIndex + 1) / totalQ) * 100
                            : (aiAnsweredCount / totalQ) * 100
                        }%`
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            <article className="active-quiz-box">
              <div className="quiz-hud">
                <span className="hud-topic">
                  {QUIZ_DATA[categoryKey]?.title} [{gameMode.toUpperCase()}]
                </span>
                <div
                  className={`hud-timer${
                    timerSeconds <= 5 ? ' danger' : timerSeconds <= 10 ? ' warning' : ''
                  }`}
                >
                  ⏱️ <output>{timerSeconds}s</output>
                </div>
              </div>

              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${((currentIndex + 1) / totalQ) * 100}%` }} />
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--ink-soft)', marginBottom: '10px' }}>
                {effectiveMode === 'drag_drop'
                  ? 'Drag & Drop Challenge (Single Screen)'
                  : `Question ${currentIndex + 1} of ${totalQ}`}
              </div>

              <h3 className="question-text">
                {currentIndex + 1}. {currentQuestion.q}
              </h3>

              {/* Speed T/F Circular Ring */}
              {effectiveMode === 'speed_tf' && (
                <div style={{ textAlign: 'center', margin: '12px 0' }}>
                  <svg className="speed-ring-svg" width="80" height="80">
                    <circle className="speed-ring-bg" cx="40" cy="40" r="34"></circle>
                    <circle
                      className="speed-ring-circle"
                      cx="40"
                      cy="40"
                      r="34"
                      style={{ strokeDashoffset: 213.6 - (timerSeconds / maxQuestionTime) * 213.6 }}
                    ></circle>
                  </svg>
                  <div className="speed-timer-number">{timerSeconds}s</div>
                </div>
              )}

              {/* Mode-Specific Question Renderers */}
              {effectiveMode === 'find_bug' && (
                <div className="code-bug-container">
                  {currentQuestion.codeLines.map((line, lineIdx) => (
                    <div
                      key={lineIdx}
                      className={`code-bug-line${userAnswers[currentIndex] === lineIdx ? ' wrong-bug-line' : ''}`}
                      onClick={() => {
                        updateAnswer(currentIndex, lineIdx);
                        showToast(`Selected Line ${lineIdx + 1}`);
                      }}
                    >
                      <span className="line-num">{lineIdx + 1}</span>
                      <span className="line-code">{line}</span>
                    </div>
                  ))}
                </div>
              )}

              {effectiveMode === 'drag_drop' && (
                <div className="drag-drop-container">
                  <div className="drag-drop-header">
                    <div>
                      <span className="drag-badge">ARRAY SEQUENCE ({dragItems.length} ITEMS)</span>
                      <div className="drag-sub-tip">💡 Drag items or use ▲ / ▼ buttons to reorder sequence</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => updateAnswer(currentIndex, [...currentQuestion.items])}
                    >
                      🔄 Reset Order
                    </button>
                  </div>
                  <div className="drag-sequence-wrap" role="list">
                    {dragItems.map((itemText, idx) => (
                      <div
                        key={`${idx}-${itemText}`}
                        className="drag-item"
                        draggable
                        tabIndex={0}
                        role="listitem"
                        onDragStart={() => setDraggedIdx(idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (draggedIdx !== null) moveDragItem(draggedIdx, idx);
                          setDraggedIdx(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            moveDragItem(idx, idx - 1);
                          } else if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            moveDragItem(idx, idx + 1);
                          }
                        }}
                      >
                        <div className="drag-item-left">
                          <span className="drag-step-num">{String(idx + 1).padStart(2, '0')}</span>
                          <span className="drag-item-text">
                            <code>{itemText}</code>
                          </span>
                        </div>
                        <div className="drag-controls-btn-group">
                          <button
                            type="button"
                            className="drag-move-btn"
                            disabled={idx === 0}
                            onClick={() => moveDragItem(idx, idx - 1)}
                            aria-label="Move item up"
                          >
                            ▲
                          </button>
                          <button
                            type="button"
                            className="drag-move-btn"
                            disabled={idx === dragItems.length - 1}
                            onClick={() => moveDragItem(idx, idx + 1)}
                            aria-label="Move item down"
                          >
                            ▼
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {effectiveMode === 'code_blank' && (
                <div className="code-blank-box">
                  {currentQuestion.snippet.split('________').map((part, idx, arr) => (
                    <React.Fragment key={idx}>
                      {part}
                      {idx < arr.length - 1 && (
                        <input
                          type="text"
                          className="code-blank-input"
                          value={userAnswers[currentIndex] || ''}
                          onChange={(e) => updateAnswer(currentIndex, e.target.value, true)}
                          placeholder="Type keyword..."
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {effectiveMode === 'speed_tf' && (
                <div className="options-grid">
                  {[
                    { val: true, key: 'T', text: 'TRUE (Press Left Arrow / T)' },
                    { val: false, key: 'F', text: 'FALSE (Press Right Arrow / F)' }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      className={`option-btn${userAnswers[currentIndex] === opt.val ? ' selected' : ''}`}
                      onClick={() => updateAnswer(currentIndex, opt.val)}
                    >
                      <span className="opt-label">{opt.key}</span>
                      <span>{opt.text}</span>
                    </button>
                  ))}
                </div>
              )}

              {['standard', 'ai_duel', 'ghost_duel'].includes(effectiveMode) && (
                <div className="options-grid">
                  {(currentQuestion.options || []).map((optText, optIdx) => {
                    const letters = ['A', 'B', 'C', 'D'];
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        className={`option-btn${userAnswers[currentIndex] === optIdx ? ' selected' : ''}`}
                        onClick={() => updateAnswer(currentIndex, optIdx)}
                      >
                        <span className="opt-label">{letters[optIdx]}</span>
                        <span>{optText}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="quiz-controls">
                {effectiveMode !== 'drag_drop' && (
                  <button
                    type="button"
                    className="btn"
                    disabled={currentIndex === 0}
                    onClick={() => {
                      setCurrentIndex((i) => i - 1);
                      setTimerSeconds(maxQuestionTime);
                    }}
                  >
                    &larr; Previous
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary"
                  style={effectiveMode === 'drag_drop' ? { marginLeft: 'auto' } : undefined}
                  onClick={() => {
                    if (currentIndex < totalQ - 1) {
                      setCurrentIndex((i) => i + 1);
                      setTimerSeconds(maxQuestionTime);
                    } else {
                      finishQuiz();
                    }
                  }}
                >
                  {effectiveMode === 'drag_drop'
                    ? 'Submit Drag & Drop Sequence →'
                    : currentIndex === totalQ - 1
                    ? 'Submit Quiz'
                    : 'Next Question →'}
                </button>
              </div>
            </article>
          </section>
        )}

        {/* VIEW 4: RESULTS */}
        {view === 'results' && (
          <section aria-label="Quiz results breakdown">
            <article className="results-card">
              <span className="eyebrow">Attempt Summary</span>
              <h2 style={{ marginBottom: '12px' }}>Quiz Completed</h2>

              {gameMode === 'ai_duel' && (
                <div className="duel-winner-box">
                  <div className="winner-trophy">
                    {correctCount > aiScore ? '🏆' : correctCount === aiScore ? '🤝' : '⚡'}
                  </div>
                  <h3>
                    {correctCount > aiScore
                      ? 'VICTORY! You defeated CyberBot AI!'
                      : correctCount === aiScore
                      ? "IT'S A DRAW! Equal Score!"
                      : 'CyberBot AI Won the Duel!'}
                  </h3>
                  <div className="duel-stat-comparison">
                    <div>
                      <strong>Your Score:</strong> {correctCount} / {totalQ} ({totalTimeSeconds}s)
                    </div>
                    <div>
                      <strong>CyberBot AI:</strong> {aiScore} / {totalQ}
                    </div>
                  </div>
                </div>
              )}

              {gameMode === 'ghost_duel' && ghostChallenge && (
                <div className="duel-winner-box">
                  <div className="winner-trophy">
                    {correctCount > (Number(ghostChallenge.c) || 0) ||
                    (correctCount === (Number(ghostChallenge.c) || 0) &&
                      totalTimeSeconds < (Number(ghostChallenge.tm) || 999))
                      ? '🏆'
                      : correctCount === (Number(ghostChallenge.c) || 0) &&
                        totalTimeSeconds === (Number(ghostChallenge.tm) || 999)
                      ? '🤝'
                      : '👻'}
                  </div>
                  <h3>
                    {correctCount > (Number(ghostChallenge.c) || 0)
                      ? `VICTORY! You defeated ${ghostChallenge.n || 'Challenger'}!`
                      : correctCount === (Number(ghostChallenge.c) || 0) &&
                        totalTimeSeconds < (Number(ghostChallenge.tm) || 999)
                      ? `SPEED VICTORY! Faster time beats ${ghostChallenge.n || 'Challenger'}!`
                      : correctCount === (Number(ghostChallenge.c) || 0) &&
                        totalTimeSeconds === (Number(ghostChallenge.tm) || 999)
                      ? `DEAD HEAT! Tied with ${ghostChallenge.n || 'Challenger'}!`
                      : `${ghostChallenge.n || 'Challenger'}'s Ghost Defended the Record!`}
                  </h3>
                  <div className="duel-stat-comparison">
                    <div>
                      <strong>Your Run:</strong> {correctCount} / {totalQ} ({totalTimeSeconds}s)
                    </div>
                    <div>
                      <strong>{ghostChallenge.n || 'Challenger'} (Ghost):</strong> {ghostChallenge.c} /{' '}
                      {ghostChallenge.t || totalQ} ({ghostChallenge.tm}s)
                    </div>
                  </div>
                </div>
              )}

              {gameMode !== 'ai_duel' && !(gameMode === 'ghost_duel' && ghostChallenge) && (
                <div className="score-badge-ring">
                  <span className="score-num">{scorePct}%</span>
                  <span className="score-denom">
                    {correctCount} / {totalQ} Correct
                  </span>
                </div>
              )}

              <p className="lede" style={{ margin: '0 auto 24px', color: 'var(--ink-soft)' }}>
                {scorePct >= 80
                  ? '🏆 Outstanding Performance! You scored above 80% and unlocked your verified Certificate of Excellence!'
                  : 'Good effort! Inspect the detailed explanations below and retake with freshly shuffled questions.'}
              </p>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '28px' }}>
                <button type="button" className="btn" onClick={() => handleStartQuiz(false)}>
                  🔄 Retake with Shuffled Questions
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    setChallengeData({
                      v: 3,
                      s: categoryKey,
                      m: effectiveMode,
                      seed: currentSeed,
                      n: activeDisplayName.slice(0, 20),
                      c: correctCount,
                      t: totalQ,
                      tm: totalTimeSeconds,
                      hasScore: true
                    })
                  }
                >
                  🔗 Challenge Friend (QR &amp; Link)
                </button>
                <button type="button" className="btn" onClick={() => setView('selection')}>
                  &larr; Choose Another Subject
                </button>
                {scorePct >= 80 && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      playTone('cert');
                      setCertData({
                        recipientName: activeDisplayName,
                        subjectTitle: QUIZ_DATA[categoryKey]?.title || gameMode.toUpperCase(),
                        scorePct,
                        correct: correctCount,
                        total: totalQ,
                        dateStr: new Date().toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }),
                        mode: gameMode,
                        verifyId: buildCertVerifyId(activeDisplayName, categoryKey, scorePct, currentSeed)
                      });
                    }}
                  >
                    📜 Claim Certificate of Excellence
                  </button>
                )}
              </div>

              {/* Answer Review Accordion */}
              <section style={{ textAlign: 'left' }} aria-label="Detailed answer review">
                <h3 style={{ fontSize: '18px', marginBottom: '14px', paddingBottom: '8px', borderBottom: '1px solid var(--rule)' }}>
                  Detailed Answer Review &amp; Explanations
                </h3>
                <div className="review-accordion">
                  {questions.map((qObj, idx) => {
                    const ans = userAnswers[idx];
                    const isCorrect = evaluateQuestionAnswer(qObj, ans, effectiveMode);
                    const comp = formatAnswerComparison(qObj, ans, effectiveMode);

                    return (
                      <article key={idx} className={`review-item ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                        <div className="review-q">
                          {idx + 1}. {qObj.q}
                        </div>
                        <div className="review-ans">
                          <strong>Result:</strong> {isCorrect ? '✔ Correct' : '✖ Incorrect'}
                          <br />
                          {effectiveMode === 'drag_drop' && Array.isArray(ans) ? (
                            <div className="drag-review-grid">
                              <div>
                                <strong>Your Submitted Sequence:</strong>
                                <div className="review-seq-wrap">
                                  {ans.map((it, i) => (
                                    <div
                                      key={i}
                                      className={`review-seq-item ${it === qObj.correctOrder[i] ? 'seq-match' : 'seq-mismatch'}`}
                                    >
                                      {i + 1}. {it} {it === qObj.correctOrder[i] ? '✔' : '✖'}
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <strong>Target Correct Sequence:</strong>
                                <div className="review-seq-wrap">
                                  {qObj.correctOrder.map((it, i) => (
                                    <div key={i} className="review-seq-item">
                                      {i + 1}. {it}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <>
                              Your Answer: <strong>{comp.userLabel}</strong> · Correct Answer:{' '}
                              <strong style={{ color: 'var(--accent)' }}>{comp.correctLabel}</strong>
                            </>
                          )}
                        </div>
                        <div className="review-exp">💡 Explanation: {qObj.explanation}</div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </article>
          </section>
        )}
      </div>
    </main>
  );
}
