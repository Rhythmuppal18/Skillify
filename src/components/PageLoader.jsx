import React, { useState, useEffect } from 'react';

const BOOT_LOGS = [
  '> Loading CS Question Bank...',
  '> Syncing CyberBot AI Arena...',
  '> Launching Skillify React UI...',
  '> Welcome to Skillify! [READY]'
];

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    // Only show boot splash once per session so page refresh/hash switches feel snappy
    if (sessionStorage.getItem('skillify_booted')) {
      setVisible(false);
      return undefined;
    }
    const t1 = setTimeout(() => setStepIdx(1), 450);
    const t2 = setTimeout(() => setStepIdx(2), 950);
    const t3 = setTimeout(() => setStepIdx(3), 1400);
    const tFade = setTimeout(() => setFading(true), 1750);
    const tDone = setTimeout(() => {
      sessionStorage.setItem('skillify_booted', '1');
      setVisible(false);
    }, 2300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(tFade);
      clearTimeout(tDone);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`page-loader-overlay${fading ? ' is-hidden' : ''}`}
      onClick={() => {
        sessionStorage.setItem('skillify_booted', '1');
        setVisible(false);
      }}
      title="Click anywhere to skip"
    >
      <div className="loader-glow-ambient"></div>
      <div className="loader-card-box" aria-live="polite">
        <div className="loader-badge-tag">
          <span className="pulse-dot-light"></span>
          Initializing Platform
        </div>
        <div className="loader-logo-title">
          <span className="prompt">&gt;</span>&nbsp;Skillify<span className="cursor"></span>
        </div>
        <p className="loader-sub-text">CS Academic Evaluation &amp; Assessment Arena</p>
        <div>
          <div className="loader-progress-info">
            <span>Status: Preparing React Engine</span>
            <span>{Math.min(100, (stepIdx + 1) * 25)}%</span>
          </div>
          <div className="loader-bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="100">
            <div className="loader-bar-fill"></div>
          </div>
        </div>
        <div className="loader-console-box">
          <span>{BOOT_LOGS[stepIdx]}</span>
        </div>
      </div>
    </div>
  );
}
