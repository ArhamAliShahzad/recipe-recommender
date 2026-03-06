import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import { useLang } from '../utils/LanguageContext';

const LANGS = [
  { code: 'en', label: 'EN', flag: '🇬🇧', name: 'English' },
  { code: 'hi', label: 'HI', flag: '🇮🇳', name: 'हिन्दी' },
  { code: 'ur', label: 'UR', flag: '🇵🇰', name: 'اردو' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, setLang, t } = useLang();
  const nav = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); nav('/'); };
  const isActive = (path) => location.pathname === path;
  const currentLang = LANGS.find(l => l.code === lang) || LANGS[0];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container px-3">
        <Link className="navbar-brand d-flex align-items-center gap-2 py-0" to="/">
          <div className="rounded-circle p-2 d-inline-flex" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <i className="bi bi-stars fs-4" style={{ color: 'var(--gold-accent)' }}></i>
          </div>
          <span className="fw-700" style={{ fontSize: '1.4rem', letterSpacing: '-0.5px' }}>
            AuraCuisine <span style={{ color: 'var(--accent-primary)' }}>AI</span>
          </span>
        </Link>

        <button className="navbar-toggler border-glass" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto align-items-center mb-2 mb-lg-0">
            <li className="nav-item"><Link className={`nav-link px-3 ${isActive('/') ? 'active' : ''}`} to="/">{t('nav_home')}</Link></li>
            <li className="nav-item"><Link className={`nav-link px-3 ${isActive('/search') ? 'active' : ''}`} to="/search">{t('nav_discovery')}</Link></li>
            <li className="nav-item"><Link className={`nav-link px-3 ${isActive('/about') ? 'active' : ''}`} to="/about">{t('nav_pricing')}</Link></li>
          </ul>

          <div className="navbar-nav align-items-center gap-2">
            {/* Language Switcher */}
            <div className="nav-item dropdown">
              <button
                className="btn border-glass d-flex align-items-center gap-2 py-1 px-3"
                style={{ borderRadius: '10px', background: 'rgba(255,255,255,0.05)', fontSize: '0.85rem', color: 'white' }}
                data-bs-toggle="dropdown" aria-expanded="false"
              >
                <span>{currentLang.flag}</span>
                <span className="fw-600">{currentLang.label}</span>
                <i className="bi bi-chevron-down" style={{ fontSize: '0.65rem', opacity: 0.6 }}></i>
              </button>
              <ul className="dropdown-menu dropdown-menu-end" style={{ background: 'rgba(15,23,42,0.97)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', minWidth: '150px', overflow: 'hidden', marginTop: '8px' }}>
                {LANGS.map(l => (
                  <li key={l.code}>
                    <button
                      className="dropdown-item d-flex align-items-center gap-3 py-2 px-3"
                      style={{ background: lang === l.code ? 'rgba(16,185,129,0.1)' : 'transparent', color: lang === l.code ? 'var(--accent-primary)' : 'var(--text-secondary)', fontSize: '0.9rem', border: 'none', width: '100%', cursor: 'pointer' }}
                      onClick={() => setLang(l.code)}
                    >
                      <span style={{ fontSize: '1.1rem' }}>{l.flag}</span>
                      <span>{l.name}</span>
                      {lang === l.code && <i className="bi bi-check-lg ms-auto" style={{ color: 'var(--accent-primary)' }}></i>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {user ? (
              <>
                <li className="nav-item">
                  <Link className={`nav-link px-3 ${isActive('/dashboard') ? 'active' : ''}`} to="/dashboard">
                    <i className="bi bi-grid-fill me-2 small"></i>{t('nav_dashboard')}
                  </Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <button className="btn btn-outline-danger btn-sm border-glass px-3 py-2" style={{ borderRadius: '10px' }} onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right"></i>
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link px-3" to="/login">{t('nav_signin')}</Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link className="btn btn-premium px-4 py-2" to="/register" style={{ fontSize: '0.9rem' }}>
                    {t('nav_membership')}
                  </Link>
                </li>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
