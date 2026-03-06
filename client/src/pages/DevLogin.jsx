import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../utils/LanguageContext';

const DEV_USER = 'devadmin';
const DEV_PASS = 'aura2026dev';

export default function DevLogin() {
    const { t } = useLang();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [shake, setShake] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        if (username.trim() === DEV_USER && password === DEV_PASS) {
            sessionStorage.setItem('devSession', 'true');
            navigate('/dev/dashboard');
        } else {
            setError(t('dev_error'));
            setShake(true);
            setTimeout(() => setShake(false), 600);
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <div
                style={{
                    width: '100%', maxWidth: '400px',
                    background: 'rgba(15,23,42,0.9)',
                    border: '1px solid rgba(16,185,129,0.15)',
                    borderRadius: '24px',
                    padding: '44px 40px',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
                    animation: shake ? 'shake 0.5s ease' : 'slideUp 0.5s cubic-bezier(0.16,1,0.3,1)',
                }}
            >
                {/* Icon */}
                <div style={{ textAlign: 'center', marginBottom: 28 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', marginBottom: 16 }}>
                        <i className="bi bi-terminal-fill" style={{ fontSize: '1.8rem', color: 'var(--accent-primary)' }}></i>
                    </div>
                    <h2 className="fw-700 mb-1" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem' }}>{t('dev_title')}</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: 0 }}>{t('dev_subtitle')}</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: 14 }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {t('dev_username')}
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            autoComplete="username"
                            style={{ width: '100%', background: 'rgba(2,6,23,0.6)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', padding: '12px 16px', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box', fontFamily: 'monospace' }}
                            onFocus={e => e.target.style.borderColor = 'var(--accent-primary)'}
                            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                        />
                    </div>
                    <div style={{ marginBottom: 20 }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {t('dev_password')}
                        </label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showPass ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                                style={{ width: '100%', background: 'rgba(2,6,23,0.6)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', padding: '12px 44px 12px 16px', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box', fontFamily: 'monospace' }}
                                onFocus={e => e.target.style.borderColor = 'var(--accent-primary)'}
                                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                            />
                            <i
                                className={`bi bi-eye${showPass ? '-slash' : ''}`}
                                onClick={() => setShowPass(v => !v)}
                                style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '1rem' }}
                            ></i>
                        </div>
                    </div>

                    {error && (
                        <div style={{ padding: '10px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '10px', color: '#f87171', fontSize: '0.85rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                            <i className="bi bi-shield-x"></i> {error}
                        </div>
                    )}

                    <button type="submit" className="btn btn-premium w-100 py-3" style={{ fontSize: '0.95rem' }}>
                        <i className="bi bi-lock-fill me-2"></i>{t('dev_login')}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.72rem', color: 'rgba(148,163,184,0.3)' }}>
                    This panel is for authorized developers only.
                </p>
            </div>

            <style>{`
                @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
                @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
            `}</style>
        </div>
    );
}
