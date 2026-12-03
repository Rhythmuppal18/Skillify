import React, { useEffect } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';

export default function CertificateModal() {
  const { certData, setCertData } = useSkillify();

  useEffect(() => {
    if (!certData) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setCertData(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certData, setCertData]);

  if (!certData) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Certificate of Excellence"
      onClick={(e) => {
        if (e.target === e.currentTarget) setCertData(null);
      }}
    >
      <div className="modal-content">
        <button
          type="button"
          className="modal-close"
          onClick={() => setCertData(null)}
          aria-label="Close modal"
        >
          &times;
        </button>

        <article className="certificate-frame">
          <div className="cert-header">SKILLIFY ACADEMIC EXCELLENCE</div>
          <h2 className="cert-title">Certificate of Mastery</h2>
          <p className="cert-body">
            This is to certify that
            <span className="cert-recipient">{certData.recipientName}</span>
            has successfully completed the evaluation in{' '}
            <strong>{certData.subjectTitle}</strong> demonstrating outstanding performance with{' '}
            <strong>
              {certData.scorePct}% Accuracy ({certData.correct}/{certData.total})
            </strong>
            .
          </p>

          <div className="cert-verify-chip">
            Verification ID: <strong>{certData.verifyId}</strong> · Mode:{' '}
            <strong>{String(certData.mode || 'STANDARD').toUpperCase()}</strong>
          </div>

          <div className="cert-footer-stamp">
            <div>
              <span>
                Issued Date: <strong>{certData.dateStr}</strong>
              </span>
              <br />
              <span>
                Evaluation Authority: <strong>Skillify Engine</strong>
              </span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span>Verified Project Team</span>
              <br />
              <strong style={{ color: 'var(--accent)' }}>PID-6</strong>
            </div>
          </div>
        </article>

        <div className="modal-actions" style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px', flexWrap: 'wrap' }}>
          <button type="button" className="btn" onClick={() => setCertData(null)}>
            Close
          </button>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            🖨️ Print / Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
