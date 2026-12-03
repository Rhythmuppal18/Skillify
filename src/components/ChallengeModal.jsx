import React, { useEffect, useMemo } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';
import { buildQrMatrix, encodeChallenge } from '../utils/qrChallenge.js';
import { QUIZ_DATA } from '../data/questionBank.js';

function QrSvg({ text, size = 196 }) {
  const grid = useMemo(() => {
    try {
      return buildQrMatrix(text);
    } catch (_) {
      return null;
    }
  }, [text]);

  if (!grid) {
    return (
      <div style={{ padding: '16px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-soft)' }}>
        Payload exceeds QR limit — use Copy Link or Challenge Code below.
      </div>
    );
  }

  const n = grid.length;
  const quiet = 3;
  const total = n + quiet * 2;
  const cells = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 1) cells.push({ x: c + quiet, y: r + quiet });
    }
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Skillify 1v1 Challenge QR Code"
    >
      <rect width={total} height={total} fill="#FFFFFF" rx="1" />
      {cells.map((cell, idx) => (
        <rect key={idx} x={cell.x} y={cell.y} width="1" height="1" fill="#0B120E" />
      ))}
    </svg>
  );
}

export default function ChallengeModal({ onAcceptChallenge }) {
  const { challengeData, setChallengeData, showToast } = useSkillify();

  useEffect(() => {
    if (!challengeData) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setChallengeData(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [challengeData, setChallengeData]);

  const encoded = useMemo(() => {
    if (!challengeData) return null;
    const token = encodeChallenge(challengeData);
    const base = window.location.href.split('?')[0].split('#')[0];
    const url = `${base}?c=${token}#/quiz`;
    const code = `SKL-${token}`;
    return { token, url, code };
  }, [challengeData]);

  if (!challengeData || !encoded) return null;

  const subjectTitle = QUIZ_DATA[challengeData.s]?.title || challengeData.s;
  const qrPayload = encoded.url.length <= 220 ? encoded.url : encoded.code;

  const copyText = (text, label) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => showToast(label));
    } else {
      showToast(label);
    }
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Challenge a Friend Link and QR Code"
      onClick={(e) => {
        if (e.target === e.currentTarget) setChallengeData(null);
      }}
    >
      <div className="modal-content" style={{ maxWidth: '560px', textAlign: 'center' }}>
        <button
          type="button"
          className="modal-close"
          onClick={() => setChallengeData(null)}
          aria-label="Close modal"
        >
          &times;
        </button>

        <span className="eyebrow">Deterministic Seeded 1v1 Duel</span>
        <h2 style={{ margin: '6px 0 8px' }}>⚔️ Challenge a Friend</h2>
        <p style={{ color: 'var(--ink-soft)', fontSize: '14px', marginBottom: '18px' }}>
          {subjectTitle} · {challengeData.hasScore ? `Target: ${challengeData.c}/${challengeData.t} in ${challengeData.tm}s` : 'Fresh Seeded Race'} (Seed #{challengeData.seed}). Exact same shuffled questions guaranteed!
        </p>

        <div className="challenge-qr-box">
          <QrSvg text={qrPayload} size={196} />
        </div>

        <div style={{ textAlign: 'left', marginBottom: '12px' }}>
          <label className="eyebrow" style={{ display: 'block', marginBottom: '4px' }}>
            Direct Challenge Link
          </label>
          <div className="challenge-copy-group">
            <input type="text" value={encoded.url} readOnly aria-label="Shareable challenge URL" />
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => copyText(encoded.url, 'Challenge URL copied!')}
            >
              Copy Link
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'left' }}>
          <label className="eyebrow" style={{ display: 'block', marginBottom: '4px' }}>
            Short Challenge Code (Paste in Peer Challenge Arena)
          </label>
          <div className="challenge-copy-group">
            <input type="text" value={encoded.code} readOnly aria-label="Short challenge code" />
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => copyText(encoded.code, 'Challenge Code copied!')}
            >
              Copy Code
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '20px' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              const code = encoded.code;
              setChallengeData(null);
              if (onAcceptChallenge) onAcceptChallenge(code);
            }}
          >
            🧪 Test Challenge in Arena
          </button>
          <button type="button" className="btn" onClick={() => setChallengeData(null)}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
