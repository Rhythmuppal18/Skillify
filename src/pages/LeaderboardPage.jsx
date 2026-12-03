import React, { useState, useMemo } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';
import { QUIZ_DATA } from '../data/questionBank.js';
import { buildCertVerifyId } from '../utils/quizEval.js';

function getInitials(name) {
  const parts = String(name || 'GC').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return String(name || 'GC').slice(0, 2).toUpperCase();
}

function inferSubjectKey(record) {
  if (record.subjectKey && QUIZ_DATA[record.subjectKey]) return record.subjectKey;
  const s = String(record.subject || '').toLowerCase();
  if (s.includes('front')) return 'frontend';
  if (s.includes('dbms') || s.includes('sql')) return 'dbms';
  if (s.includes('java')) return 'java';
  if (s.includes('operating') || s === 'os') return 'os';
  if (s.includes('c prog') || s.includes('c-prog')) return 'cprog';
  return 'frontend';
}

export default function LeaderboardPage({ onNavigate }) {
  const { scoreHistory, clearScoreHistory, setCertData, activeDisplayName } = useSkillify();
  const [filter, setFilter] = useState('all');

  const rankedEntries = useMemo(() => {
    const normalized = scoreHistory.map((item, idx) => {
      const sKey = inferSubjectKey(item);
      return {
        ...item,
        sKey,
        displayName: item.userName || activeDisplayName || 'Guest Candidate',
        displayId: item.verifyId || `RUN-${String(item.id || idx).slice(-6)}`,
        scoreNum: Number(item.scorePct) || 0,
        correctNum: Number(item.correct) || 0,
        totalNum: Number(item.total) || 10,
        timeNum: Number(item.timeSec) || 0
      };
    });

    const filtered = filter === 'all' ? normalized : normalized.filter((e) => e.sKey === filter);

    return filtered.sort((a, b) => {
      if (b.scoreNum !== a.scoreNum) return b.scoreNum - a.scoreNum;
      if (b.correctNum !== a.correctNum) return b.correctNum - a.correctNum;
      if (a.timeNum && b.timeNum && a.timeNum !== b.timeNum) return a.timeNum - b.timeNum;
      return (b.id || 0) - (a.id || 0);
    });
  }, [scoreHistory, filter, activeDisplayName]);

  const stats = useMemo(() => {
    if (!rankedEntries.length) {
      return { top: '—', avg: '—', total: 0, distinction: '—' };
    }
    const top = Math.max(...rankedEntries.map((e) => e.scoreNum));
    const avg = Math.round(rankedEntries.reduce((s, e) => s + e.scoreNum, 0) / rankedEntries.length);
    const dist = Math.round(
      (rankedEntries.filter((e) => e.scoreNum >= 80).length / rankedEntries.length) * 100
    );
    return {
      top: `${top}%`,
      avg: `${avg}%`,
      total: rankedEntries.length,
      distinction: `${dist}%`
    };
  }, [rankedEntries]);

  return (
    <main id="top" className="main-content" style={{ paddingTop: '20px' }}>
      <div className="wrap">
        <section className="leaderboard-hero">
          <span className="eyebrow">Live Academic Standings · Verified Local Attempts</span>
          <h1 style={{ margin: '10px 0 8px' }}>
            Evaluation <span style={{ color: 'var(--accent)' }}>Leaderboard.</span>
          </h1>
          <p className="lede" style={{ margin: '0 auto', maxWidth: '620px', color: 'var(--ink-soft)' }}>
            Real-time React rankings built strictly from actual completed quizzes—no hardcoded or synthetic sample rows. Complete any evaluation to claim your podium spot!
          </p>

          <div className="stat-cards-row">
            <div className="summary-card">
              <div className="summary-val">{stats.top}</div>
              <div className="summary-lbl">Top Score</div>
            </div>
            <div className="summary-card">
              <div className="summary-val">{stats.avg}</div>
              <div className="summary-lbl">Cohort Average</div>
            </div>
            <div className="summary-card">
              <div className="summary-val">{stats.total}</div>
              <div className="summary-lbl">Real Attempts</div>
            </div>
            <div className="summary-card">
              <div className="summary-val">{stats.distinction}</div>
              <div className="summary-lbl">Distinction Rate (80%+)</div>
            </div>
          </div>
        </section>

        <article className="leaderboard-table-card">
          <div className="card-top-bar">
            <div>
              <h2>
                <span>🏆</span> Real Evaluation Standings
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
                {rankedEntries.length > 0
                  ? `Showing ${rankedEntries.length} verified ${rankedEntries.length === 1 ? 'attempt' : 'attempts'} ordered by Score % & Completion Speed`
                  : 'No real attempts logged yet — complete a quiz in Quiz Arena to populate rankings!'}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="button" className="btn btn-sm btn-primary" onClick={() => onNavigate('quiz')}>
                + Take Quiz
              </button>
              {scoreHistory.length > 0 && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => {
                    if (window.confirm('Clear all real attempts from local leaderboard?')) clearScoreHistory();
                  }}
                >
                  Clear Standings
                </button>
              )}
            </div>
          </div>

          <div className="lb-filters-bar" role="tablist" aria-label="Filter standings by subject">
            <button
              type="button"
              className={`mode-chip${filter === 'all' ? ' active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Subjects
            </button>
            {Object.entries(QUIZ_DATA).map(([k, v]) => (
              <button
                key={k}
                type="button"
                className={`mode-chip${filter === k ? ' active' : ''}`}
                onClick={() => setFilter(k)}
              >
                {v.shortTag}
              </button>
            ))}
          </div>

          {rankedEntries.length === 0 ? (
            <div style={{ padding: '56px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: '42px', marginBottom: '12px' }}>🏆</div>
              <h3 style={{ marginBottom: '8px' }}>No Real Quiz Attempts Recorded Yet</h3>
              <p style={{ color: 'var(--ink-soft)', maxWidth: '46ch', margin: '0 auto 22px', fontSize: '14.5px' }}>
                Play a timed quiz, AI Bot duel, Ghost challenge, or debugging round in Quiz Arena. Your score, accuracy %, and speed rank here automatically!
              </p>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('quiz')}>
                🚀 Launch Quiz Arena &rarr;
              </button>
            </div>
          ) : (
            <table className="skillify-table">
              <thead>
                <tr>
                  <th style={{ width: '150px' }}>Podium Rank</th>
                  <th>Candidate Profile</th>
                  <th>Subject &amp; Mode</th>
                  <th>Score</th>
                  <th style={{ textAlign: 'right' }}>Accuracy &amp; Cert</th>
                </tr>
              </thead>
              <tbody>
                {rankedEntries.map((entry, idx) => {
                  const rank = idx + 1;
                  const rowCls = rank <= 3 ? `row-rank-${rank}` : '';
                  const avatarCls =
                    rank === 1 ? 'avatar-gold' : rank === 2 ? 'avatar-silver' : rank === 3 ? 'avatar-bronze' : '';
                  const accColor =
                    entry.scoreNum >= 90
                      ? '#4ADE80'
                      : entry.scoreNum >= 80
                      ? '#6EE7B7'
                      : entry.scoreNum >= 70
                      ? '#A7F3D0'
                      : '#FBBF24';

                  return (
                    <tr key={entry.id || idx} className={rowCls}>
                      <td data-label="Podium Rank">
                        {rank === 1 && (
                          <span className="medal-podium-chip chip-gold">
                            <span>🥇</span> 1st Place
                          </span>
                        )}
                        {rank === 2 && (
                          <span className="medal-podium-chip chip-silver">
                            <span>🥈</span> 2nd Place
                          </span>
                        )}
                        {rank === 3 && (
                          <span className="medal-podium-chip chip-bronze">
                            <span>🥉</span> 3rd Place
                          </span>
                        )}
                        {rank > 3 && (
                          <span className="medal-podium-chip chip-standard">#{rank} Rank</span>
                        )}
                      </td>
                      <td data-label="Candidate">
                        <div className="candidate-cell">
                          <span className={`candidate-avatar ${avatarCls}`}>{getInitials(entry.displayName)}</span>
                          <div className="candidate-info">
                            <span className="candidate-name">{entry.displayName}</span>
                            <span className="candidate-id">
                              {entry.displayId}
                              {entry.timeNum ? ` · ${entry.timeNum}s` : ''} · {entry.timestamp}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td data-label="Subject">
                        {entry.subject}{' '}
                        <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
                          ({entry.mode || 'standard'})
                        </span>
                      </td>
                      <td data-label="Score">
                        <span className="score-chip">
                          {entry.correctNum} / {entry.totalNum}
                        </span>
                      </td>
                      <td data-label="Accuracy" style={{ textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                          <span style={{ fontWeight: 800, fontFamily: 'var(--font-mono)', color: accColor }}>
                            {entry.scoreNum === 100 ? '100% (Perfect)' : `${entry.scoreNum}%`}
                          </span>
                          {entry.scoreNum >= 80 && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() =>
                                setCertData({
                                  recipientName: entry.displayName,
                                  subjectTitle: entry.subject,
                                  scorePct: entry.scoreNum,
                                  correct: entry.correctNum,
                                  total: entry.totalNum,
                                  dateStr: entry.timestamp,
                                  mode: entry.mode,
                                  verifyId:
                                    entry.verifyId ||
                                    buildCertVerifyId(entry.displayName, entry.sKey, entry.scoreNum, entry.seed)
                                })
                              }
                            >
                              📜 Cert
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </article>
      </div>
    </main>
  );
}
