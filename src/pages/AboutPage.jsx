import React from 'react';
import { QUIZ_DATA } from '../data/questionBank.js';
import { SUBJECT_IMAGES } from '../data/subjectImages.js';
import MotionCard from '../components/MotionCard.jsx';

export default function AboutPage() {
  return (
    <main id="top" className="section main-content">
      <div className="wrap">
        <div className="section-head" style={{ maxWidth: '720px', textAlign: 'center', margin: '0 auto 48px' }}>
          <span className="eyebrow">Academic Self-Assessment Platform</span>
          <h1 style={{ fontSize: 'clamp(30px, 4vw, 46px)', marginBottom: '14px' }}>CS Evaluation Engine</h1>
          <p className="lede" style={{ fontSize: '17px', color: 'var(--ink-soft)' }}>
            Engineered with <strong>React 18 + Vite</strong> for <strong>Front End Engineering-II (FEE-II / 25CSE0203)</strong>. Skillify unifies 7 quiz modes, seeded 1v1 QR Ghost Duels, Custom Question Studio, Topic Skill Analytics, and a real-attempt Leaderboard.
          </p>
        </div>

        <section style={{ marginBottom: '56px' }} aria-label="Technical Architecture">
          <div style={{ marginBottom: '24px' }}>
            <span className="eyebrow">Phase 3 React Architecture</span>
            <h2 style={{ fontSize: '26px' }}>Architecture &amp; Core Innovations</h2>
          </div>

          <div className="categories-grid">
            <article className="subject-card" style={{ '--card-color': 'var(--accent)' }}>
              <span className="file">REACT 18 + HOOKS</span>
              <h3>Component-Driven SPA</h3>
              <p>Modular JSX components driven by useState, useEffect, useMemo, and Context providers—delivering zero-reload transitions.</p>
            </article>
            <article className="subject-card" style={{ '--card-color': 'var(--web)' }}>
              <span className="file">INTERACTIVE + STUDIO</span>
              <h3>Line Debugging &amp; Question Studio</h3>
              <p>Click buggy code lines, reorder SQL clauses via HTML5 Drag &amp; Drop, and manage custom MCQs with JSON export/import.</p>
            </article>
            <article className="subject-card" style={{ '--card-color': 'var(--c)' }}>
              <span className="file">1v1 ARENA &amp; QR</span>
              <h3>Promise AI &amp; Seeded QR Ghosts</h3>
              <p>Split-screen HUD matching Promise-simulated CyberBot AI or friend ghost challenges encoded in pure-JS SVG QR codes.</p>
            </article>
            <article className="subject-card" style={{ '--card-color': 'var(--java)' }}>
              <span className="file">REAL ANALYTICS</span>
              <h3>Topic Mastery &amp; Live Standings</h3>
              <p>Live 3D Medal Leaderboard ranked exclusively from real attempts, 5-subject progress bars, and verifiable PDF Certificates.</p>
            </article>
          </div>
        </section>

        <section style={{ marginBottom: '56px' }} aria-label="Syllabus topics overview">
          <div style={{ marginBottom: '24px' }}>
            <span className="eyebrow">Curriculum Scope</span>
            <h2 style={{ fontSize: '26px' }}>5 Core Computer Science Modules</h2>
          </div>

          <div className="categories-grid">
            {SUBJECT_IMAGES.map(({ key, image, alt }, idx) => {
              const cat = QUIZ_DATA[key];
              if (!cat) return null;
              return (
                <article key={key} className="subject-card" style={{ '--card-color': cat.color }}>
                  <div className="subject-card-top">
                    <span className="file">MODULE 0{idx + 1}</span>
                    <img src={image} alt={alt} className="subject-card-img" width="44" height="44" loading="lazy" />
                  </div>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                  <div className="card-meta">
                    <span>{cat.questions.length} Core Questions</span>
                    <span>20s Timer</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-label="Development team metadata">
          <MotionCard className="auth-box" style={{ maxWidth: '100%' }} ariaLabel="Development team card">
            <span className="eyebrow">Development Team</span>
            <h2 style={{ fontSize: '26px', marginBottom: '12px' }}>Engineered by Team PID-6</h2>
            <p style={{ color: 'var(--ink-soft)', marginBottom: '22px', maxWidth: '68ch', fontSize: '15px' }}>
              Developed at Chitkara University Institute of Engineering &amp; Technology (CUIET) using React 18, semantic HTML5, responsive CSS3, Promises, Web Storage, and HTML5 Canvas.
            </p>
            <div className="categories-grid">
              <div className="kpi-pill" style={{ textAlign: 'left', padding: '18px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '15px', color: 'var(--accent)' }}>
                  Rhythm Uppal (Team Lead)
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-soft)' }}>
                  React Architecture, Quiz State Engine &amp; Fisher-Yates Shuffler
                </div>
              </div>
              <div className="kpi-pill" style={{ textAlign: 'left', padding: '18px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '15px', color: 'var(--c)' }}>
                  Heemanshu Singh
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-soft)' }}>
                  Interactive Game Modes, QR Challenge Codec &amp; Dark Theme Engine
                </div>
              </div>
              <div className="kpi-pill" style={{ textAlign: 'left', padding: '18px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '15px', color: 'var(--web)' }}>
                  Pehoo Angrish
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-soft)' }}>
                  UI/UX Responsive Design, Live 3D Medal Leaderboard &amp; Certificates
                </div>
              </div>
            </div>
          </MotionCard>
        </section>
      </div>
    </main>
  );
}
