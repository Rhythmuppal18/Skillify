import React, { useState } from 'react';
import { QUIZ_DATA } from '../data/questionBank.js';
import { SUBJECT_IMAGES } from '../data/subjectImages.js';
import { useSkillify } from '../context/SkillifyContext.jsx';
import MotionCard from '../components/MotionCard.jsx';

const PREVIEW_OPTIONS = [
  { label: 'A', text: 'flex-wrap', correct: false },
  { label: 'B', text: 'flex-direction', correct: true },
  { label: 'C', text: 'direction', correct: false },
  { label: 'D', text: 'align-items', correct: false }
];

export default function HomePage({ onNavigate, onLaunchQuiz }) {
  const { playTone, customQuestions } = useSkillify();
  const [pickedIdx, setPickedIdx] = useState(null);

  const handlePreviewClick = (idx, isCorrect) => {
    setPickedIdx(idx);
    playTone(isCorrect ? 'correct' : 'wrong');
  };

  const totalBuiltIn = Object.values(QUIZ_DATA).reduce((s, c) => s + c.questions.length, 0);

  return (
    <main id="top" className="main-content" style={{ paddingTop: '20px' }}>
      {/* Hero Section */}
      <section className="hero wrap" aria-label="Introduction">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-badge">CS QUIZ ARENA · PHASE 3 REACT</div>
            <h1>
              Test what you know.
              <br />
              <span className="accent">See it in one score.</span>
            </h1>
            <p className="lede">
              Interactive quizzes for Frontend, DBMS, Java, C Programming, and Operating Systems across 7 game modes—plus Seeded 1v1 QR Ghost Duels, Custom Question Studio, and live Leaderboard rankings.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-motion"
                onClick={() => onLaunchQuiz({ mode: 'standard' })}
              >
                Start Quiz Arena &rarr;
              </button>
              <a className="btn" href="#categories">
                Browse Subjects
              </a>
            </div>
          </div>

          {/* Interactive Preview Card */}
          <MotionCard className="preview-card" ariaLabel="Sample question preview">
              <div className="card-hdr">
                <span className="card-tag">INTERACTIVE PREVIEW</span>
                <span className="card-progress">Question 1 of 10 · 00:18</span>
              </div>
              <p className="question-title">
                Which CSS property sets the direction of a flex container&apos;s main axis items?
              </p>
              <div className="options-grid">
                {PREVIEW_OPTIONS.map((opt, idx) => {
                  const isPicked = pickedIdx !== null;
                  let cls = 'option-btn';
                  if (isPicked) {
                    if (opt.correct) cls += ' correct';
                    else if (pickedIdx === idx) cls += ' incorrect';
                  }
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      className={cls}
                      disabled={isPicked}
                      onClick={() => handlePreviewClick(idx, opt.correct)}
                    >
                      <span className="opt-label">{opt.label}</span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
              <p className="hint-text">
                {pickedIdx === null
                  ? '💡 Click an option above to preview live interaction.'
                  : PREVIEW_OPTIONS[pickedIdx]?.correct
                  ? '✔ Correct! Instant grading and explanation review await in Quiz Arena.'
                  : '✖ Not quite! flex-direction defines the main axis direction.'}
              </p>
          </MotionCard>
        </div>

        {/* Summary Stats */}
        <aside className="stats-bar" aria-label="Application summary stats">
          <div className="stat-box">
            <span className="stat-num">5 Core</span>
            <span className="stat-label">CSE Curricular Subjects</span>
          </div>
          <div className="stat-box">
            <span className="stat-num">{totalBuiltIn + customQuestions.length}+ Questions</span>
            <span className="stat-label">Curated + Studio Custom Bank</span>
          </div>
          <div className="stat-box">
            <span className="stat-num">7 Modes</span>
            <span className="stat-label">AI Duel, QR Ghost, Debug &amp; Drag-Drop</span>
          </div>
        </aside>
      </section>

      {/* How It Works */}
      <section className="section" aria-label="How it works">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Three simple steps</h2>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-num">01</div>
              <h3>Select Subject &amp; Mode</h3>
              <p>Pick from 5 CS modules or author custom MCQs in Question Studio across 7 challenge formats.</p>
            </article>
            <article className="step">
              <div className="step-num">02</div>
              <h3>Play Seeded / Timed Quiz</h3>
              <p>Questions randomize via Fisher-Yates shuffle, or match exact friend seeds with 1v1 QR Ghost Links.</p>
            </article>
            <article className="step">
              <div className="step-num">03</div>
              <h3>Track Rank &amp; Certificates</h3>
              <p>Review explanations, inspect Topic Analytics, rank on the live Leaderboard, and print verified Certificates (80%+).</p>
            </article>
          </div>
        </div>
      </section>

      {/* Special Game Modes */}
      <section className="section" aria-label="Interactive features">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Game Modes</span>
            <h2>1v1 Battle Arena &amp; Interactive Modes</h2>
          </div>

          <div className="categories-grid">
            <article className="subject-card" style={{ '--card-color': 'var(--os)' }}>
              <span className="file">AI BATTLE</span>
              <h3>⚔️ CyberBot AI Duel</h3>
              <p>Race against a Promise-powered simulated AI bot opponent with live split-screen progress bars!</p>
              <button
                type="button"
                className="card-link-text"
                onClick={() => onLaunchQuiz({ mode: 'ai_duel' })}
              >
                Battle AI Bot &rarr;
              </button>
            </article>

            <article className="subject-card" style={{ '--card-color': 'var(--accent)' }}>
              <span className="file">PEER CHALLENGE</span>
              <h3>🔗 1v1 Ghost QR Duel</h3>
              <p>Create an instant SVG QR code or SKL-... challenge link so classmates race your exact shuffled questions!</p>
              <button
                type="button"
                className="card-link-text"
                onClick={() => onLaunchQuiz({ mode: 'ghost_duel' })}
              >
                Open Peer Challenge &rarr;
              </button>
            </article>

            <article className="subject-card" style={{ '--card-color': 'var(--web)' }}>
              <span className="file">INTERACTIVE</span>
              <h3>🐛 Line-Click Debugging</h3>
              <p>Inspect syntax and logic bugs inside code blocks. Click the exact erroneous line to score points!</p>
              <button
                type="button"
                className="card-link-text"
                onClick={() => onLaunchQuiz({ mode: 'find_bug' })}
              >
                Try Find the Bug &rarr;
              </button>
            </article>

            <article className="subject-card" style={{ '--card-color': 'var(--dbms)' }}>
              <span className="file">INTERACTIVE</span>
              <h3>🧩 Drag &amp; Drop Sequencing</h3>
              <p>Reorder SQL query clauses (SELECT, FROM, WHERE, GROUP BY) or OS lifecycles into valid order.</p>
              <button
                type="button"
                className="card-link-text"
                onClick={() => onLaunchQuiz({ mode: 'drag_drop' })}
              >
                Try Drag &amp; Drop &rarr;
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Subject Categories */}
      <section className="section section-alt" id="categories" aria-label="Quiz categories">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Pick a subject</span>
            <h2>Five core computer science modules</h2>
          </div>

          <div className="categories-grid">
            {SUBJECT_IMAGES.map(({ key, image, alt }) => {
              const cat = QUIZ_DATA[key];
              if (!cat) return null;
              const extra = customQuestions.filter((q) => q.subject === key).length;
              return (
                <article key={key} className="subject-card" style={{ '--card-color': cat.color }}>
                  <div className="subject-card-top">
                    <span className="file">
                      {cat.shortTag}
                      {extra > 0 ? ` · +${extra} CUSTOM` : ''}
                    </span>
                    <img src={image} alt={alt} className="subject-card-img" width="44" height="44" loading="lazy" />
                  </div>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                  <div className="card-meta">
                    <span>{cat.questions.length + extra} Questions</span>
                    <span>20s / Q</span>
                  </div>
                  <button
                    type="button"
                    className="card-link-text"
                    onClick={() => onLaunchQuiz({ mode: 'standard', pickSubject: key })}
                  >
                    Start {cat.shortTag} Quiz &rarr;
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="wrap" style={{ paddingBottom: '72px', paddingTop: '56px' }}>
        <div className="cta-panel">
          <div>
            <span className="eyebrow">Ready to test your knowledge?</span>
            <h2>Launch your first React-powered quiz attempt now</h2>
            <p>
              Pick any CSE subject, race friends via QR Ghost Challenges, track Topic Mastery Analytics, and rank live on the Leaderboard.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-motion" onClick={() => onNavigate('quiz')}>
              Launch Quiz Arena &rarr;
            </button>
            <button type="button" className="btn" onClick={() => onNavigate('studio')}>
              🛠️ Question Studio
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
