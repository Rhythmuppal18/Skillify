import React, { useMemo } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';
import { QUIZ_DATA } from '../data/questionBank.js';
import { buildCertVerifyId } from '../utils/quizEval.js';

export default function TopicAnalytics({ onNavigate }) {
  const { scoreHistory, clearScoreHistory, setCertData, activeDisplayName } = useSkillify();

  const analytics = useMemo(() => {
    if (!scoreHistory.length) return null;
    const totalAttempts = scoreHistory.length;
    const avgPct = Math.round(scoreHistory.reduce((s, r) => s + (Number(r.scorePct) || 0), 0) / totalAttempts);
    const bestPct = Math.max(...scoreHistory.map((r) => Number(r.scorePct) || 0));
    const certCount = scoreHistory.filter((r) => (Number(r.scorePct) || 0) >= 80).length;

    const subjectBars = Object.keys(QUIZ_DATA).map((key) => {
      const title = QUIZ_DATA[key].title;
      const matches = scoreHistory.filter((r) => r.subjectKey === key || r.subject === title);
      const subjAvg = matches.length
        ? Math.round(matches.reduce((s, r) => s + (Number(r.scorePct) || 0), 0) / matches.length)
        : 0;
      return { key, title, count: matches.length, avg: subjAvg };
    });

    const unattempted = subjectBars.find((s) => s.count === 0);
    const weak = [...subjectBars].filter((s) => s.count > 0).sort((a, b) => a.avg - b.avg)[0];

    let reco =
      '🏆 All-Round Mastery: You are maintaining 80%+ distinction accuracy across every attempted CSE module! Challenge a peer using a 1v1 Ghost QR Link.';
    if (unattempted) {
      reco = `🎯 Recommended Focus: You have not attempted ${unattempted.title} yet. Launch a quick quiz to benchmark all 5 CSE modules!`;
    } else if (weak && weak.avg < 80) {
      reco = `📈 Study Coaching: Your lowest average accuracy is in ${weak.title} (${weak.avg}%). Try "Retake with Shuffled Questions" or "Find the Bug" mode to cross 80%!`;
    }

    return { totalAttempts, avgPct, bestPct, certCount, subjectBars, reco };
  }, [scoreHistory]);

  return (
    <section className="history-section" aria-label="Skill analytics and local performance score history">
      <div className="history-head">
        <div>
          <span className="eyebrow">Topic Skill Analytics &amp; Local Persistence</span>
          <h3>Performance Mastery &amp; Recent Attempts</h3>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-sm" onClick={() => onNavigate('leaderboard')}>
            🏆 Live Leaderboard
          </button>
          {scoreHistory.length > 0 && (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => {
                if (window.confirm('Clear all your local score history?')) clearScoreHistory();
              }}
            >
              Clear History
            </button>
          )}
        </div>
      </div>

      {analytics && (
        <div className="analytics-dashboard">
          <div className="analytics-kpis">
            <div className="kpi-pill">
              <span className="kpi-val">{analytics.totalAttempts}</span>
              <span className="kpi-lbl">Attempts</span>
            </div>
            <div className="kpi-pill">
              <span className="kpi-val">{analytics.avgPct}%</span>
              <span className="kpi-lbl">Avg Accuracy</span>
            </div>
            <div className="kpi-pill">
              <span className="kpi-val">{analytics.bestPct}%</span>
              <span className="kpi-lbl">Personal Best</span>
            </div>
            <div className="kpi-pill">
              <span className="kpi-val">{analytics.certCount}</span>
              <span className="kpi-lbl">Certificates Earned</span>
            </div>
          </div>

          <div className="analytics-bars-container">
            {analytics.subjectBars.map((bar) => {
              const barColor =
                bar.avg >= 80 ? 'var(--accent)' : bar.avg >= 50 ? '#F59E0B' : 'var(--bad)';
              return (
                <div className="topic-bar-row" key={bar.key}>
                  <div className="topic-bar-meta">
                    <span>
                      {bar.title}{' '}
                      <span style={{ opacity: 0.65 }}>
                        ({bar.count} {bar.count === 1 ? 'run' : 'runs'})
                      </span>
                    </span>
                    <span>{bar.count ? `${bar.avg}%` : 'Not attempted'}</span>
                  </div>
                  <div className="topic-bar-track">
                    <div className="topic-bar-fill" style={{ width: `${bar.avg}%`, background: barColor }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="analytics-recommendations">{analytics.reco}</div>
        </div>
      )}

      {scoreHistory.length === 0 ? (
        <div className="studio-empty">
          No quiz attempts logged yet. Complete any quiz above to populate Topic Analytics, earn Certificates, and rank on the live Leaderboard!
        </div>
      ) : (
        <div className="history-grid">
          {scoreHistory.map((item) => (
            <article className="history-card" key={item.id}>
              <div className="h-subject">
                {item.subject}{' '}
                <span style={{ fontSize: '11px', opacity: 0.8 }}>({item.mode || 'standard'})</span>
              </div>
              <div className="h-meta">
                <span>
                  Score: <strong>{item.scorePct}%</strong> ({item.correct}/{item.total})
                </span>
                <time>{item.timestamp}</time>
              </div>
              {Number(item.scorePct) >= 80 && (
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ width: 'fit-content', marginTop: '4px' }}
                  onClick={() =>
                    setCertData({
                      recipientName: item.userName || activeDisplayName,
                      subjectTitle: item.subject,
                      scorePct: item.scorePct,
                      correct: item.correct,
                      total: item.total,
                      dateStr: item.timestamp,
                      mode: item.mode,
                      verifyId:
                        item.verifyId ||
                        buildCertVerifyId(item.userName || activeDisplayName, item.subjectKey || item.subject, item.scorePct, item.seed)
                    })
                  }
                >
                  📜 View Certificate
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
