import React, { useState } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';
import MotionCard from '../components/MotionCard.jsx';

export default function ContactPage() {
  const { inquiries, submitInquiryWithPromise, deleteInquiry, clearInquiries } = useSkillify();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!name.trim()) nextErr.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErr.email = 'Enter a valid email address';
    if (!subject.trim()) nextErr.subject = 'Subject is required';
    if (!message.trim()) nextErr.message = 'Message cannot be empty';

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setLoading(true);
    setStatusMsg({ text: '', type: '' });

    submitInquiryWithPromise({ name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim() })
      .then(() => {
        setStatusMsg({ text: 'Thank you! Your message has been saved to the Team PID-6 inbox.', type: 'success' });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <main id="top" className="main-content">
      <div className="wrap">
        <div className="auth-grid">
          <div className="hero-side">
            <div className="hero-badge">GET IN TOUCH</div>
            <h1 className="hero-title">
              We&apos;d love to hear your <span className="accent-text">feedback &amp; ideas.</span>
            </h1>
            <p className="hero-desc">
              Have questions regarding question accuracy, suggestions for new CSE modules, or technical inquiries? Reach out directly to Team PID-6.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', marginBottom: '26px' }}>
              <div className="kpi-pill" style={{ flexDirection: 'row', alignItems: 'center', gap: '14px', textAlign: 'left', padding: '16px 20px' }}>
                <div style={{ fontSize: '24px' }}>📬</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '14px' }}>Direct Project Support</div>
                  <div style={{ fontSize: '13px', color: 'var(--ink-soft)' }}>pid6-fee2@chitkara.edu.in</div>
                </div>
              </div>
              <div className="kpi-pill" style={{ flexDirection: 'row', alignItems: 'center', gap: '14px', textAlign: 'left', padding: '16px 20px' }}>
                <div style={{ fontSize: '24px' }}>🏛️</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '14px' }}>Academic Affiliation</div>
                  <div style={{ fontSize: '13px', color: 'var(--ink-soft)' }}>Department of CSE · FEE-II (25CSE0203)</div>
                </div>
              </div>
            </div>

            <div className="stat-badge">
              <span className="pulse-dot"></span>
              <span>Active Response Time: Within 24 Hours</span>
            </div>
          </div>

          <MotionCard className="auth-box" ariaLabel="Contact inquiry form">
              <span className="eyebrow">Send Message</span>
              <h1>Contact Us</h1>
              <p className="sub">Submit your inquiry or feedback to Team PID-6.</p>

              {statusMsg.text && <div className={`form-msg ${statusMsg.type}`}>{statusMsg.text}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className={`field${errors.name ? ' invalid' : ''}`}>
                  <label htmlFor="contactName">Your Name</label>
                  <input
                    id="contactName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    required
                  />
                  {errors.name && <div className="field-error">{errors.name}</div>}
                </div>

                <div className={`field${errors.email ? ' invalid' : ''}`}>
                  <label htmlFor="contactEmail">Email Address</label>
                  <input
                    id="contactEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@chitkara.edu.in"
                    required
                  />
                  {errors.email && <div className="field-error">{errors.email}</div>}
                </div>

                <div className={`field${errors.subject ? ' invalid' : ''}`}>
                  <label htmlFor="contactSubject">Subject</label>
                  <input
                    id="contactSubject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Feedback on DBMS module / Feature suggestion"
                    required
                  />
                  {errors.subject && <div className="field-error">{errors.subject}</div>}
                </div>

                <div className={`field${errors.message ? ' invalid' : ''}`}>
                  <label htmlFor="contactMessage">Message</label>
                  <textarea
                    id="contactMessage"
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your detailed message here..."
                    required
                  />
                  {errors.message && <div className="field-error">{errors.message}</div>}
                </div>

                <button type="submit" className="btn btn-primary btn-motion" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Sending Message...' : 'Send Message →'}
                </button>
              </form>
          </MotionCard>
        </div>

        {inquiries.length > 0 && (
          <section className="inquiries-log" aria-label="Submitted inquiries inbox">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="eyebrow">Local Persistence Inbox</span>
                <h2 style={{ fontSize: '20px', marginTop: '4px' }}>📬 Your Sent Inquiries ({inquiries.length})</h2>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => {
                  if (window.confirm('Clear all saved contact inquiries?')) clearInquiries();
                }}
              >
                Clear Inbox
              </button>
            </div>
            <div>
              {inquiries.map((item) => (
                <article className="inquiry-item" key={item.id}>
                  <div className="inquiry-meta">
                    <span>
                      <strong>{item.subject}</strong> — from {item.name} ({item.email})
                    </span>
                    <time>{item.timestamp}</time>
                  </div>
                  <p style={{ fontSize: '13.5px', margin: '4px 0 8px' }}>{item.message}</p>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => deleteInquiry(item.id)}
                  >
                    Delete
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
