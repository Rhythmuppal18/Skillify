import React, { useState } from 'react';
import { QUIZ_DATA, MODE_META } from '../data/questionBank.js';
import { useSkillify } from '../context/SkillifyContext.jsx';

export default function GhostChallengePanel({ onAcceptCode }) {
  const { activeDisplayName, setChallengeData, showToast } = useSkillify();
  const [activeTab, setActiveTab] = useState('create'); // 'create' | 'join'
  const [pasteInput, setPasteInput] = useState('');
  const [genSubject, setGenSubject] = useState('frontend');
  const [genMode, setGenMode] = useState('standard');

  const handleInstantCreate = () => {
    const seed = Math.floor(Math.random() * 900000) + 100000;
    setChallengeData({
      v: 3,
      s: genSubject,
      m: genMode,
      seed,
      n: activeDisplayName.slice(0, 20),
      c: 0,
      t: 10,
      tm: 999,
      hasScore: false
    });
  };

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    if (!pasteInput.trim()) {
      showToast('Please paste a Challenge URL or SKL-... code first.');
      return;
    }
    onAcceptCode(pasteInput.trim());
  };

  const playableModes = ['standard', 'speed_tf', 'find_bug', 'drag_drop', 'code_blank'];

  return (
    <div className="ghost-join-panel">
      <div className="ghost-tabs" role="tablist">
        <button
          type="button"
          className={`mode-chip${activeTab === 'create' ? ' active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          🔗 Create Challenge Link &amp; QR Now
        </button>
        <button
          type="button"
          className={`mode-chip${activeTab === 'join' ? ' active' : ''}`}
          onClick={() => setActiveTab('join')}
        >
          ⚔️ Accept Friend&apos;s Code
        </button>
      </div>

      {activeTab === 'create' ? (
        <div className="ghost-join-head">
          <span className="eyebrow">Instant Seed Generator</span>
          <h3>Generate a Seeded 1v1 Challenge Link &amp; QR Code</h3>
          <p>
            Pick a subject &amp; mode below to generate a shareable <code>SKL-...</code> code and QR instantly—or finish any quiz below and click <strong>🔗 Challenge Friend</strong> on Results to lock in your score as the target!
          </p>
          <div className="ghost-join-form">
            <select
              className="ghost-select"
              value={genSubject}
              onChange={(e) => setGenSubject(e.target.value)}
              aria-label="Challenge Subject"
            >
              {Object.entries(QUIZ_DATA).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.title}
                </option>
              ))}
            </select>
            <select
              className="ghost-select"
              value={genMode}
              onChange={(e) => setGenMode(e.target.value)}
              aria-label="Challenge Mode"
            >
              {playableModes.map((mKey) => (
                <option key={mKey} value={mKey}>
                  {MODE_META[mKey]?.chip || mKey}
                </option>
              ))}
            </select>
            <button type="button" className="btn btn-primary" onClick={handleInstantCreate}>
              🔗 Generate QR &amp; Code
            </button>
          </div>
        </div>
      ) : (
        <div className="ghost-join-head">
          <span className="eyebrow">Peer Challenge Arena</span>
          <h3>Join a Friend&apos;s Seeded 1v1 Ghost Duel</h3>
          <p>
            Paste a friend&apos;s Challenge URL (<code>?c=...</code>) or <code>SKL-...</code> code to race on the exact same shuffled question sequence.
          </p>
          <form className="ghost-join-form" onSubmit={handleJoinSubmit}>
            <input
              type="text"
              className="search-input"
              value={pasteInput}
              onChange={(e) => setPasteInput(e.target.value)}
              placeholder="Paste Challenge Link (?c=...) or SKL-... code here"
              aria-label="Challenge code input"
            />
            <button type="submit" className="btn btn-primary">
              ⚔️ Accept Challenge &rarr;
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
