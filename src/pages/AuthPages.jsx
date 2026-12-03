import React, { useState } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';
import MotionCard from '../components/MotionCard.jsx';

export function LoginPage({ onNavigate }) {
  const { loginWithPromise, playTone } = useSkillify();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!email.trim()) nextErr.email = 'Email is required';
    if (!password) nextErr.password = 'Password is required';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setLoading(true);
    setStatusMsg({ text: '', type: '' });

    loginWithPromise(email, password, rememberMe)
      .then(() => {
        playTone('correct');
        setStatusMsg({ text: 'Welcome back! Entering Quiz Arena...', type: 'success' });
        setTimeout(() => onNavigate('quiz'), 650);
      })
      .catch((err) => {
        playTone('wrong');
        setStatusMsg({ text: err.message, type: 'error' });
      })
      .finally(() => setLoading(false));
  };

  return (
    <main id="top" className="main-content">
      <div className="wrap">
        <div className="auth-grid">
          <div className="hero-side">
            <div className="hero-badge">COMPUTER SCIENCE QUIZZES</div>
            <h1 className="hero-title">
              Level up your CS fundamentals with <span className="accent-text">real-time duels.</span>
            </h1>
            <p className="hero-desc">
              Challenge peers with QR Ghost Links, inspect buggy code lines, track Topic Analytics, and earn verifiable academic certificates.
            </p>
            <div className="feature-chips">
              <div className="chip float-1">🔗 1v1 QR Challenge Links</div>
              <div className="chip float-2">🤖 CyberBot AI Duels</div>
              <div className="chip float-3">🐛 Line-Click Debugger</div>
              <div className="chip float-4">📈 Topic Skill Analytics</div>
            </div>
            <div className="stat-badge">
              <span className="pulse-dot"></span>
              <span>50+ Questions Across HTML, SQL, Java, C &amp; OS</span>
            </div>
          </div>

          <MotionCard className="auth-box" ariaLabel="Sign in form">
              <span className="eyebrow">Welcome Back</span>
              <h1>Sign In</h1>
              <p className="sub">Access your Skillify account, live leaderboard rankings, and certificates.</p>

              {statusMsg.text && <div className={`form-msg ${statusMsg.type}`}>{statusMsg.text}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className={`field${errors.email ? ' invalid' : ''}`}>
                  <label htmlFor="loginEmail">Email Address</label>
                  <input
                    id="loginEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@chitkara.edu.in"
                    required
                  />
                  {errors.email && <div className="field-error">{errors.email}</div>}
                </div>

                <div className={`field${errors.password ? ' invalid' : ''}`}>
                  <label htmlFor="loginPassword">Password</label>
                  <input
                    id="loginPassword"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                  {errors.password && <div className="field-error">{errors.password}</div>}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', fontSize: '13.5px', color: 'var(--ink-soft)' }}>
                  <input
                    id="rememberMe"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    style={{ width: 'auto', cursor: 'pointer' }}
                  />
                  <label htmlFor="rememberMe" style={{ margin: 0, cursor: 'pointer' }}>
                    Remember me on this device
                  </label>
                </div>

                <button type="submit" className="btn btn-primary btn-motion" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Authenticating...' : 'Sign In →'}
                </button>
              </form>

              <div className="auth-switch">
                Don&apos;t have an account?{' '}
                <button type="button" onClick={() => onNavigate('register')}>
                  Sign up here
                </button>
              </div>
          </MotionCard>
        </div>
      </div>
    </main>
  );
}

export function RegisterPage({ onNavigate }) {
  const { registerWithPromise, playTone } = useSkillify();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!name.trim()) nextErr.name = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErr.email = 'Enter a valid email address';
    if (password.length < 6) nextErr.password = 'Password must be at least 6 characters';
    if (password !== confirm) nextErr.confirm = 'Passwords do not match';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setLoading(true);
    setStatusMsg({ text: '', type: '' });

    registerWithPromise(name, email, password)
      .then(() => {
        playTone('correct');
        setStatusMsg({ text: 'Account created! Launching Quiz Arena...', type: 'success' });
        setTimeout(() => onNavigate('quiz'), 650);
      })
      .catch((err) => {
        playTone('wrong');
        setStatusMsg({ text: err.message, type: 'error' });
      })
      .finally(() => setLoading(false));
  };

  return (
    <main id="top" className="main-content">
      <div className="wrap">
        <div className="auth-grid">
          <div className="hero-side">
            <div className="hero-badge">JOIN THE ARENA</div>
            <h1 className="hero-title">
              Start your journey to <span className="accent-text">CS excellence.</span>
            </h1>
            <p className="hero-desc">
              Create your free student profile to put your real name on the 3D Medal Leaderboard and claim verified certificates.
            </p>
            <div className="feature-chips">
              <div className="chip float-1">📜 Verifiable Certificates</div>
              <div className="chip float-2">⚡ 20s Timed Attempts</div>
              <div className="chip float-3">🧩 SQL Sequence Drag &amp; Drop</div>
              <div className="chip float-4">🔒 Local Privacy Secured</div>
            </div>
            <div className="stat-badge">
              <span className="pulse-dot"></span>
              <span>100% Client-Side React · Zero Server Tracking</span>
            </div>
          </div>

          <MotionCard className="auth-box" ariaLabel="Create account form">
              <span className="eyebrow">Create Account</span>
              <h1>Sign Up</h1>
              <p className="sub">Register to log real quiz attempts and claim your certificates.</p>

              {statusMsg.text && <div className={`form-msg ${statusMsg.type}`}>{statusMsg.text}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className={`field${errors.name ? ' invalid' : ''}`}>
                  <label htmlFor="regName">Full Name</label>
                  <input
                    id="regName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    required
                  />
                  {errors.name && <div className="field-error">{errors.name}</div>}
                </div>

                <div className={`field${errors.email ? ' invalid' : ''}`}>
                  <label htmlFor="regEmail">Email Address</label>
                  <input
                    id="regEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@chitkara.edu.in"
                    required
                  />
                  {errors.email && <div className="field-error">{errors.email}</div>}
                </div>

                <div className={`field${errors.password ? ' invalid' : ''}`}>
                  <label htmlFor="regPassword">Password</label>
                  <input
                    id="regPassword"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    required
                  />
                  {errors.password && <div className="field-error">{errors.password}</div>}
                </div>

                <div className={`field${errors.confirm ? ' invalid' : ''}`}>
                  <label htmlFor="regConfirm">Confirm Password</label>
                  <input
                    id="regConfirm"
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Re-enter password"
                    required
                  />
                  {errors.confirm && <div className="field-error">{errors.confirm}</div>}
                </div>

                <button type="submit" className="btn btn-primary btn-motion" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Creating Account...' : 'Create Account →'}
                </button>
              </form>

              <div className="auth-switch">
                Already have an account?{' '}
                <button type="button" onClick={() => onNavigate('login')}>
                  Sign in here
                </button>
              </div>
          </MotionCard>
        </div>
      </div>
    </main>
  );
}
