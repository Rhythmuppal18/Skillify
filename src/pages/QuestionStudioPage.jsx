import React, { useState } from 'react';
import { QUIZ_DATA } from '../data/questionBank.js';
import { useSkillify } from '../context/SkillifyContext.jsx';

export default function QuestionStudioPage({ onNavigate }) {
  const {
    customQuestions,
    addCustomQuestion,
    deleteCustomQuestion,
    importCustomQuestionsList,
    clearCustomQuestions,
    showToast
  } = useSkillify();

  const [subject, setSubject] = useState('frontend');
  const [questionText, setQuestionText] = useState('');
  const [opts, setOpts] = useState(['', '', '', '']);
  const [correctIdx, setCorrectIdx] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [filter, setFilter] = useState('all');

  const handleSave = (e) => {
    e.preventDefault();
    if (!questionText.trim() || opts.some((o) => !o.trim())) {
      showToast('Please enter the question prompt and all 4 options.');
      return;
    }
    addCustomQuestion({
      subject,
      q: questionText.trim(),
      options: opts.map((o) => o.trim()),
      answer: Number(correctIdx) || 0,
      explanation: explanation.trim() || 'Added via Skillify Custom Question Studio.'
    });
    setQuestionText('');
    setOpts(['', '', '', '']);
    setCorrectIdx(0);
    setExplanation('');
  };

  const handleExport = () => {
    if (!customQuestions.length) {
      showToast('Add at least one custom question before exporting.');
      return;
    }
    const blob = new Blob([JSON.stringify(customQuestions, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'skillify-custom-questions.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Exported custom questions JSON!');
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) throw new Error('Invalid JSON');
        const valid = parsed.filter(
          (it) => it && it.subject && QUIZ_DATA[it.subject] && it.q && Array.isArray(it.options) && it.options.length === 4
        );
        importCustomQuestionsList(valid);
      } catch (_) {
        showToast('Invalid JSON format. Expected an array of Skillify questions.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const filtered = filter === 'all' ? customQuestions : customQuestions.filter((item) => item.subject === filter);
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <main id="top" className="quiz-arena">
      <div className="wrap">
        <div
          className="section-head"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '16px',
            flexWrap: 'wrap',
            maxWidth: '100%'
          }}
        >
          <div>
            <span className="eyebrow">100% React Client-Side Authoring</span>
            <h2>🛠️ Custom Question Studio</h2>
            <p className="selection-desc">
              Create, manage, export, or import custom CS MCQs saved locally. Added questions automatically merge into Quiz Arena &amp; shuffle seamlessly!
            </p>
          </div>
          <button type="button" className="btn" onClick={() => onNavigate('quiz')}>
            &larr; Open Quiz Arena
          </button>
        </div>

        <div className="studio-grid">
          <article className="studio-card">
            <h3>➕ Add New Question</h3>
            <form onSubmit={handleSave}>
              <div className="field">
                <label htmlFor="studioSubject">Target CS Subject</label>
                <select id="studioSubject" value={subject} onChange={(e) => setSubject(e.target.value)}>
                  {Object.entries(QUIZ_DATA).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="studioPrompt">Question Prompt</label>
                <textarea
                  id="studioPrompt"
                  rows="2"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Enter your technical CS question..."
                  required
                />
              </div>
              <div className="studio-options-2col">
                {letters.map((lbl, idx) => (
                  <div className="field" key={lbl}>
                    <label htmlFor={`studioOpt${idx}`}>Option {lbl}</label>
                    <input
                      id={`studioOpt${idx}`}
                      type="text"
                      value={opts[idx]}
                      onChange={(e) => {
                        const copy = [...opts];
                        copy[idx] = e.target.value;
                        setOpts(copy);
                      }}
                      placeholder={`Option ${lbl}`}
                      required
                    />
                  </div>
                ))}
              </div>
              <div className="field">
                <label htmlFor="studioCorrect">Correct Answer Option</label>
                <select id="studioCorrect" value={correctIdx} onChange={(e) => setCorrectIdx(Number(e.target.value))}>
                  {letters.map((lbl, idx) => (
                    <option key={lbl} value={idx}>
                      Option {lbl}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="studioExp">Explanation (Shown in Review Accordion)</label>
                <input
                  id="studioExp"
                  type="text"
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Briefly explain why this answer is correct..."
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                💾 Save to Local Bank
              </button>
            </form>
          </article>

          <article className="studio-card">
            <div className="studio-bank-hdr">
              <h3>📚 Your Custom Question Bank ({customQuestions.length})</h3>
              <div className="studio-bank-tools">
                <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by subject">
                  <option value="all">All Subjects</option>
                  {Object.entries(QUIZ_DATA).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.shortTag}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn btn-sm" onClick={handleExport}>
                  ⬇ Export JSON
                </button>
                <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
                  ⬆ Import JSON
                  <input type="file" accept=".json,application/json" style={{ display: 'none' }} onChange={handleImport} />
                </label>
                {customQuestions.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => {
                      if (window.confirm(`Delete all ${customQuestions.length} custom questions?`)) clearCustomQuestions();
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="studio-list-wrap">
              {filtered.length === 0 ? (
                <div className="studio-empty">
                  No custom questions saved{filter !== 'all' ? ' for this subject' : ''} yet. Author your own MCQs on the left!
                </div>
              ) : (
                filtered.map((item) => (
                  <div className="studio-item" key={item.id}>
                    <div className="studio-item-top">
                      <span className="drag-badge">{QUIZ_DATA[item.subject]?.title || item.subject}</span>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteCustomQuestion(item.id)}
                      >
                        🗑 Delete
                      </button>
                    </div>
                    <p className="studio-item-q">{item.q}</p>
                    <div className="studio-item-opts">
                      {item.options.map((o, idx) => (
                        <span key={idx} className={`studio-opt-pill${idx === item.answer ? ' is-ans' : ''}`}>
                          {letters[idx]}: {o}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
