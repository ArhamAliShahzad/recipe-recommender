import { useState } from 'react';
import { useAuth } from '../utils/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await login(email, password);
    if (res.success) {
      nav('/dashboard');
    } else {
      setError(res.msg);
    }
    setLoading(false);
  };

  return (
    <div className="container py-5 mt-5 d-flex justify-content-center animate-up">
      <div className="glass-panel p-5 shadow-2xl position-relative overflow-hidden" style={{ maxWidth: '440px', width: '100%' }}>
        <div className="position-absolute top-0 start-0 w-100 h-1" style={{ background: 'linear-gradient(to right, transparent, var(--accent-primary), transparent)', height: '2px' }}></div>

        <div className="text-center mb-5">
          <div className="d-inline-flex p-3 rounded-circle mb-4" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <i className="bi bi-shield-lock-fill display-5 text-accent-primary" style={{ color: 'var(--accent-primary)' }}></i>
          </div>
          <h2 className="fw-700 text-light mb-1">Elite Access</h2>
          <p className="text-secondary small">Enter your culinary credentials</p>
        </div>

        {error && (
          <div className="alert alert-danger bg-danger bg-opacity-10 border-danger border-opacity-25 text-danger animate-up" role="alert" style={{ fontSize: '0.9rem' }}>
            <i className="bi bi-exclamation-octagon-fill me-2"></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4">
          <div className="mb-4">
            <label className="form-label text-secondary small fw-600">IDENTITY EMAIL</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-glass border-end-0">
                <i className="bi bi-envelope text-secondary"></i>
              </span>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="form-control premium-input border-start-0"
                placeholder="chef@auracuisine.com"
                style={{ height: '55px' }}
              />
            </div>
          </div>

          <div className="mb-5">
            <div className="d-flex justify-content-between">
              <label className="form-label text-secondary small fw-600">SECRET PASSKEY</label>
              <a href="#" className="small text-decoration-none" style={{ color: 'var(--accent-primary)' }}>Forgot?</a>
            </div>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-glass border-end-0">
                <i className="bi bi-key text-secondary"></i>
              </span>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="form-control premium-input border-start-0"
                placeholder="••••••••"
                style={{ height: '55px' }}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-premium w-100 btn-lg mb-4 py-3 shadow-lg" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Authenticating...
              </>
            ) : (
              <>Authorize Access <i className="bi bi-arrow-right-short ms-1 fs-4"></i></>
            )}
          </button>

          <div className="text-center">
            <p className="text-secondary small mb-0">
              New to the platform? <Link to="/register" className="fw-bold text-decoration-none" style={{ color: 'var(--accent-primary)' }}>Initialize Account</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
