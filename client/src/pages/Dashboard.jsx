import { useAuth } from '../utils/auth';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5 mt-4 animate-up">
      <div className="d-flex flex-wrap justify-content-between align-items-end mb-5 border-bottom border-light border-opacity-10 pb-4">
        <div>
          <span className="badge-gold mb-2 d-inline-block small fw-600" style={{ letterSpacing: '1px' }}>HOME CHEF (FREE)</span>
          <h2 className="display-5 fw-700 mb-0">
            Welcome, <span className="gradient-text">{user?.name || user?.email?.split('@')[0]}</span>
          </h2>
          <p className="text-secondary mt-1 mb-0">Manage your culinary preferences and 50 daily AI searches.</p>
        </div>
        <div className="d-flex gap-3 mt-3 mt-md-0">
          <Link to="/search" className="btn btn-premium px-4">
            <i className="bi bi-magic me-2"></i>New Discovery
          </Link>
          <button onClick={logout} className="btn btn-outline-danger border-glass px-4" style={{ borderRadius: '12px' }}>
            <i className="bi bi-box-arrow-right me-2"></i>Logout
          </button>
        </div>
      </div>

      <div className="row g-4 mb-5">
        {/* Profile Snapshot */}
        <div className="col-lg-4">
          <div className="glass-panel p-5 h-100 text-center position-relative overflow-hidden">
            <div className="position-absolute top-0 start-0 p-3 opacity-10">
              <i className="bi bi-person-circle display-1 text-light"></i>
            </div>
            <div className="mb-4">
              <div className="rounded-circle d-inline-block p-1" style={{ border: '2px solid var(--accent-primary)', boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)' }}>
                <img
                  src={`https://ui-avatars.com/api/?name=${user?.name || user?.email}&background=0f172a&color=10b981&size=128&bold=true`}
                  alt="Avatar"
                  className="rounded-circle"
                />
              </div>
            </div>
            <h4 className="fw-700 text-light mb-1">{user?.name || 'Chef Anonymous'}</h4>
            <p className="text-secondary small mb-4">{user?.email}</p>

            <div className="pt-4 border-top border-light border-opacity-10 text-start">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary small">Member Since</span>
                <span className="text-light small fw-600">{new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-secondary small">Culinary Level</span>
                <span className="badge-gold p-1 px-2 border-0" style={{ fontSize: '0.7rem' }}>EXECUTIVE CHEF</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Statistics & Collections */}
        <div className="col-lg-8">
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="glass-panel p-4 text-center border-glass hover-gold-border transition-all">
                <i className="bi bi-bookmark-heart text-accent-primary fs-3 mb-2 d-block"></i>
                <h3 className="fw-700 mb-0">0</h3>
                <span className="text-secondary small text-uppercase fw-600" style={{ letterSpacing: '1px' }}>Favorites</span>
              </div>
            </div>
            <div className="col-md-4">
              <div className="glass-panel p-4 text-center border-glass hover-gold-border transition-all">
                <i className="bi bi-lightning-charge text-accent-secondary fs-3 mb-2 d-block"></i>
                <h3 className="fw-700 mb-0">12</h3>
                <span className="text-secondary small text-uppercase fw-600" style={{ letterSpacing: '1px' }}>AI Dreams</span>
              </div>
            </div>
            <div className="col-md-4">
              <div className="glass-panel p-4 text-center border-glass hover-gold-border transition-all">
                <i className="bi bi-clock-history text-gold-accent fs-3 mb-2 d-block"></i>
                <h3 className="fw-700 mb-0">4</h3>
                <span className="text-secondary small text-uppercase fw-600" style={{ letterSpacing: '1px' }}>Search Hist</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: '350px' }}>
            <div className="mb-4 opacity-25">
              <i className="bi bi-folder-plus display-1 text-secondary"></i>
            </div>
            <h4 className="fw-700 text-light mb-2">Your Collection is Waiting</h4>
            <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px' }}>
              You haven't archived any masterpieces yet.
              Start exploring to build your digital cookbook of AI-curated recipes.
            </p>
            <Link to="/search" className="btn btn-premium px-5 py-3">
              Begin Exploration <i className="bi bi-compass ms-2"></i>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hover-gold-border:hover { border-color: var(--accent-primary) !important; background: rgba(16, 185, 129, 0.05) !important; }
        .transition-all { transition: all 0.3s ease; }
      `}</style>
    </div>
  );
}
