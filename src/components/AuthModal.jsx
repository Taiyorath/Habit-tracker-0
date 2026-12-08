import React, { useState } from 'react';
import { Sparkles, Zap, X } from 'lucide-react';
import { auth, firebase } from '../firebase';

export default function AuthModal({
  isOpen,
  onClose,
  onGuestLogin,
  onSuccessLogin,
  canClose = false
}) {
  const [authMode, setAuthMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    if (!auth) {
      onGuestLogin();
      return;
    }

    setIsLoading(true);
    try {
      if (authMode === 'signin') {
        const result = await auth.signInWithEmailAndPassword(email, password);
        onSuccessLogin(result.user);
      } else {
        const result = await auth.createUserWithEmailAndPassword(email, password);
        if (name && result.user.updateProfile) {
          await result.user.updateProfile({ displayName: name });
        }
        onSuccessLogin(result.user);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    if (!auth) {
      setErrorMsg('Firebase Auth is not available.');
      return;
    }

    setIsLoading(true);
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.addScope('profile');
      provider.addScope('email');
      const result = await auth.signInWithPopup(provider);
      onSuccessLogin(result.user);
    } catch (err) {
      if (err.code === 'auth/popup-blocked' || err.code === 'auth/popup-closed-by-user') {
        try {
          const provider = new firebase.auth.GoogleAuthProvider();
          await auth.signInWithRedirect(provider);
        } catch (redirErr) {
          setErrorMsg(redirErr.message || 'Google Sign-In failed.');
        }
      } else {
        setErrorMsg(err.message || 'Google Sign-In failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={canClose ? onClose : undefined}>
      <div className="modal-card auth-card" onClick={(e) => e.stopPropagation()} style={{ position: 'relative' }}>
        {canClose && (
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close sign in"
            style={{ position: 'absolute', top: 16, right: 16 }}
          >
            <X size={16} />
          </button>
        )}

        <div className="auth-header">
          <div className="brand-circle" style={{ width: 52, height: 52, fontSize: 24 }}>
            H
          </div>
          <h2>HabitOS</h2>
          <p>Build daily momentum. Track weekly goals. Sync everywhere.</p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${authMode === 'signin' ? 'active' : ''}`}
            onClick={() => { setAuthMode('signin'); setErrorMsg(''); }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab ${authMode === 'signup' ? 'active' : ''}`}
            onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {errorMsg && <div className="auth-error">{errorMsg}</div>}

          {authMode === 'signup' && (
            <div className="form-field">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="auth-email">Email Address</label>
            <input
              id="auth-email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', minHeight: 44 }} disabled={isLoading}>
            {isLoading ? 'Processing...' : authMode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="btn btn-secondary"
            style={{ width: '100%', minHeight: 44 }}
            disabled={isLoading}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            Continue with Google
          </button>

          <button
            type="button"
            onClick={onGuestLogin}
            className="btn btn-ghost"
            style={{ width: '100%', minHeight: 44 }}
          >
            <Zap size={16} color="#b4f469" /> Continue as Guest (Local Demo)
          </button>
        </div>
      </div>
    </div>
  );
}
