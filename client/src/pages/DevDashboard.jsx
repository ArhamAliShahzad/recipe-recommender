import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../utils/LanguageContext';
import { mockRecipes } from '../utils/mockData';

function getStats() {
    // Users
    const users = JSON.parse(localStorage.getItem('aura_users') || '[]');
    // Searches (tracked per search event)
    const searches = parseInt(localStorage.getItem('aura_total_searches') || '0', 10);
    // All reviews
    const allReviews = JSON.parse(localStorage.getItem('aura_all_reviews') || '[]');
    // Top recipe by search count
    const recipeCounts = JSON.parse(localStorage.getItem('aura_recipe_counts') || '{}');
    let topRecipe = 'N/A';
    let topCount = 0;
    for (const [title, count] of Object.entries(recipeCounts)) {
        if (count > topCount) { topCount = count; topRecipe = title; }
    }
    return { users, searches, allReviews, topRecipe, topCount };
}

function StatCard({ icon, label, value, color }) {
    return (
        <div className="glass-panel p-4 text-center h-100" style={{ borderColor: `${color}25` }}>
            <i className={`bi ${icon} d-block mb-2`} style={{ fontSize: '2rem', color }}></i>
            <div style={{ fontSize: '2.2rem', fontWeight: 700, color: 'white', lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: 6 }}>{label}</div>
        </div>
    );
}

export default function DevDashboard() {
    const { t } = useLang();
    const navigate = useNavigate();
    const [stats, setStats] = useState(getStats());

    useEffect(() => {
        if (sessionStorage.getItem('devSession') !== 'true') navigate('/dev');
    }, [navigate]);

    const refresh = () => setStats(getStats());

    const handleLogout = () => {
        sessionStorage.removeItem('devSession');
        navigate('/dev');
    };

    const { users, searches, allReviews, topRecipe, topCount } = stats;

    // Top 5 mock recipes by matchCount (simulate)
    const recipeCounts = JSON.parse(localStorage.getItem('aura_recipe_counts') || '{}');

    return (
        <div className="container py-5 mt-5 animate-up">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-5 pb-4 border-bottom border-light border-opacity-10">
                <div>
                    <span className="badge badge-gold mb-2 d-inline-block" style={{ fontSize: '0.7rem', letterSpacing: '1.5px' }}>DEVELOPER ONLY</span>
                    <h2 className="fw-700 mb-0" style={{ fontFamily: 'var(--font-serif)' }}>
                        {t('dev_dashboard_title')} <span className="gradient-text">AuraCuisine</span>
                    </h2>
                </div>
                <div className="d-flex gap-2">
                    <button onClick={refresh} className="btn btn-outline-secondary btn-sm px-3" style={{ borderRadius: '10px', borderColor: 'rgba(255,255,255,0.1)' }}>
                        <i className="bi bi-arrow-clockwise me-2"></i>Refresh
                    </button>
                    <button onClick={handleLogout} className="btn btn-outline-danger btn-sm px-3" style={{ borderRadius: '10px' }}>
                        <i className="bi bi-box-arrow-right me-2"></i>{t('dev_logout')}
                    </button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="row g-4 mb-5">
                <div className="col-6 col-md-3">
                    <StatCard icon="bi-people-fill" label={t('dev_total_users')} value={users.length} color="var(--accent-secondary)" />
                </div>
                <div className="col-6 col-md-3">
                    <StatCard icon="bi-search" label={t('dev_total_searches')} value={searches} color="var(--accent-primary)" />
                </div>
                <div className="col-6 col-md-3">
                    <StatCard icon="bi-star-fill" label={t('dev_total_reviews')} value={allReviews.length} color="var(--gold-accent)" />
                </div>
                <div className="col-6 col-md-3">
                    <StatCard icon="bi-trophy-fill" label={t('dev_top_recipe')} value={topCount > 0 ? topCount : 0} color="#a855f7" />
                </div>
            </div>

            <div className="row g-4">
                {/* Users Table */}
                <div className="col-lg-6">
                    <div className="glass-panel p-4 h-100">
                        <h5 className="fw-700 mb-4 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-serif)' }}>
                            <i className="bi bi-people-fill" style={{ color: 'var(--accent-secondary)' }}></i> Registered Users
                        </h5>
                        {users.length === 0 ? (
                            <p className="text-secondary small text-center py-4">No users registered yet.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {users.slice(0, 10).map((u, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 12 }}>
                                        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(u.name || u.email || 'U')}&background=0f172a&color=10b981&size=32&bold=true`} alt="" style={{ borderRadius: '50%', width: 32, height: 32 }} />
                                        <div>
                                            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{u.name || 'Unknown'}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{u.email}</div>
                                        </div>
                                        <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'var(--accent-primary)', background: 'rgba(16,185,129,0.08)', padding: '3px 8px', borderRadius: 8 }}>Free</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Top Recipes */}
                <div className="col-lg-6">
                    <div className="glass-panel p-4 mb-4">
                        <h5 className="fw-700 mb-4 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-serif)' }}>
                            <i className="bi bi-bar-chart-fill" style={{ color: 'var(--accent-primary)' }}></i> Recipe Search Activity
                        </h5>
                        {mockRecipes.map((r, i) => {
                            const count = recipeCounts[r.title] || 0;
                            const maxCount = Math.max(...mockRecipes.map(x => recipeCounts[x.title] || 0), 1);
                            const pct = Math.round((count / maxCount) * 100);
                            return (
                                <div key={r.id} style={{ marginBottom: 14 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{r.title}</span>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-primary)' }}>{count} searches</span>
                                    </div>
                                    <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))', borderRadius: 4, transition: 'width 0.5s ease' }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Recent Reviews */}
                    <div className="glass-panel p-4">
                        <h5 className="fw-700 mb-4 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-serif)' }}>
                            <i className="bi bi-chat-quote-fill" style={{ color: 'var(--gold-accent)' }}></i> {t('dev_recent_reviews')}
                        </h5>
                        {allReviews.length === 0 ? (
                            <p className="text-secondary small text-center py-3">{t('dev_no_reviews')}</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {allReviews.slice(0, 5).map((r, i) => (
                                    <div key={i} style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 12 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                            <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{r.name}</span>
                                            <div>{[1, 2, 3, 4, 5].map(s => <i key={s} className={`bi bi-star${r.rating >= s ? '-fill' : ''}`} style={{ color: 'var(--gold-accent)', fontSize: '0.7rem' }}></i>)}</div>
                                        </div>
                                        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r.comment}</p>
                                        <div style={{ fontSize: '0.7rem', color: 'rgba(148,163,184,0.35)', marginTop: 4 }}>
                                            on: {r.recipeTitle} · {r.date}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
