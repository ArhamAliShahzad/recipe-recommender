import { useState } from 'react';
import { useAuth } from '../utils/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register: registerUser } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Call the auth context register
    const res = await registerUser(name, email, password);
    if (res.success) {
      nav('/dashboard');
    } else {
      setError(res.msg);
    }
    setLoading(false);
  };

  return (
    <div className="container py-5 mt-5 d-flex justify-content-center animate-up">
      <div className="glass-panel p-5 shadow-2xl position-relative overflow-hidden" style={{ maxWidth: '480px', width: '100%' }}>
        <div className="position-absolute top-0 end-0 w-100 h-1" style={{ background: 'linear-gradient(to left, transparent, var(--accent-secondary), transparent)', height: '2px' }}></div>

        <div className="text-center mb-5">
          <div className="d-inline-flex p-3 rounded-circle mb-4" style={{ background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
            <i className="bi bi-person-plus-fill display-5" style={{ color: 'var(--accent-secondary)' }}></i>
          </div>
          <h2 className="fw-700 text-light mb-1">Join the Elite</h2>
          <p className="text-secondary small">Begin your culinary AI journey today</p>
        </div>

        {error && (
          <div className="alert alert-danger bg-danger bg-opacity-10 border-danger border-opacity-25 text-danger animate-up" role="alert" style={{ fontSize: '0.9rem' }}>
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4">
          <div className="mb-4">
            <label className="form-label text-secondary small fw-600">FULL NAME</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-glass border-end-0">
                <i className="bi bi-person text-secondary"></i>
              </span>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                className="form-control premium-input border-start-0"
                placeholder="Chef Augustus"
                style={{ height: '55px' }}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label text-secondary small fw-600">CONTACT EMAIL</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-glass border-end-0">
                <i className="bi bi-envelope-at text-secondary"></i>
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
            <label className="form-label text-secondary small fw-600">SECURE PASSKEY</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-glass border-end-0">
                <i className="bi bi-shield-check text-secondary"></i>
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

          <button type="submit" className="btn btn-premium w-100 btn-lg mb-4 py-3 shadow-lg" disabled={loading} style={{ background: 'linear-gradient(135deg, var(--accent-secondary), #0891b2)' }}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Initializing Account...
              </>
            ) : (
              <>Create Elite Account <i className="bi bi-person-check ms-1 fs-5"></i></>
            )}
          </button>

          <div className="text-center">
            <p className="text-secondary small mb-0">
              Already have an account? <Link to="/login" className="fw-bold text-decoration-none" style={{ color: 'var(--accent-secondary)' }}>Sign In Here</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
