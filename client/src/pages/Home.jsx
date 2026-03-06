import { Link } from 'react-router-dom';
import { useLang } from '../utils/LanguageContext';

function getFallbackImage(title) {
    const kw = (title || 'food').toLowerCase().split(' ').filter(w => w.length > 3).slice(0, 2).join(',');
    return `https://source.unsplash.com/400x300/?food,${encodeURIComponent(kw || 'recipe')}`;
}

function useRealReviews() {
    try {
        const all = JSON.parse(localStorage.getItem('aura_all_reviews') || '[]');
        return all.slice(0, 3);
    } catch { return []; }
}

export default function Home() {
    const { t } = useLang();
    const realReviews = useRealReviews();

    const features = [
        { icon: 'bi-cpu', titleKey: 'feat1_title', descKey: 'feat1_desc', color: 'var(--accent-primary)' },
        { icon: 'bi-basket3-fill', titleKey: 'feat2_title', descKey: 'feat2_desc', color: 'var(--accent-secondary)' },
        { icon: 'bi-stars', titleKey: 'feat3_title', descKey: 'feat3_desc', color: 'var(--gold-accent)' },
    ];

    const steps = [
        { num: '01', titleKey: 'step1_title', descKey: 'step1_desc', icon: 'bi-plus-circle-dotted' },
        { num: '02', titleKey: 'step2_title', descKey: 'step2_desc', icon: 'bi-lightning-charge-fill' },
        { num: '03', titleKey: 'step3_title', descKey: 'step3_desc', icon: 'bi-journal-richtext' },
    ];

    const staticTestimonials = [
        { name: 'Ayesha R.', text: 'I typed in "chicken, tomato, onion" and got 6 amazing recipes in seconds! My family loved the biryani suggestion.', stars: 5 },
        { name: 'Hassan M.', text: 'The step-by-step instructions are incredibly detailed. Even as a beginner, I cooked a restaurant-quality pasta.', stars: 5 },
        { name: 'Sara K.', text: 'Finally an app that works with what I have. No more mid-recipe grocery runs!', stars: 5 },
    ];

    const displayReviews = realReviews.length > 0 ? realReviews : staticTestimonials;

    return (
        <div className="home-page">

            {/* ─── HERO ─── */}
            <section className="hero-section container py-5 mt-5">
                <div className="row align-items-center g-5" style={{ minHeight: '88vh' }}>
                    <div className="col-lg-6 text-start animate-up">
                        <span className="badge badge-gold mb-4 fw-600 d-inline-flex align-items-center gap-2" style={{ padding: '10px 18px', fontSize: '0.8rem', letterSpacing: '1.5px' }}>
                            <i className="bi bi-stars"></i>{t('home_badge')}
                        </span>
                        <h1 className="display-2 fw-700 mb-4" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 1.1 }}>
                            {t('home_headline1')} <br />
                            <span className="gradient-text">{t('home_headline2')}</span><br />
                            {t('home_headline3')}
                        </h1>
                        <p className="lead text-secondary mb-5 animate-up" style={{ animationDelay: '0.3s', maxWidth: '520px', lineHeight: '1.7', fontSize: '1.1rem' }}>
                            {t('home_subtext')}
                        </p>
                        <div className="d-flex flex-wrap gap-3 animate-up" style={{ animationDelay: '0.4s' }}>
                            <Link to="/search" className="btn btn-premium btn-lg px-5 py-3 shadow-lg">
                                <i className="bi bi-magic me-2"></i>{t('home_cta_primary')}
                            </Link>
                            <Link to="/register" className="btn btn-outline-light btn-lg px-5 py-3" style={{ borderRadius: '12px', borderColor: 'rgba(255,255,255,0.15)' }}>
                                {t('home_cta_secondary')} <i className="bi bi-arrow-right ms-2"></i>
                            </Link>
                        </div>
                        <div className="d-flex flex-wrap gap-4 mt-5 pt-3 animate-up border-top border-light border-opacity-10" style={{ animationDelay: '0.5s' }}>
                            {[['500+', 'home_stat_recipes'], ['98%', 'home_stat_match'], ['2 sec', 'home_stat_speed']].map(([val, key]) => (
                                <div key={key}>
                                    <div className="fw-700 fs-4" style={{ color: 'var(--accent-primary)' }}>{val}</div>
                                    <div className="text-secondary small text-uppercase" style={{ letterSpacing: '1px' }}>{t(key)}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-6 animate-up d-none d-lg-block" style={{ animationDelay: '0.6s' }}>
                        <div className="position-relative">
                            <div className="glass-panel p-4 overflow-hidden" style={{ borderRadius: '32px', background: 'rgba(255,255,255,0.03)' }}>
                                <div className="rounded-4 overflow-hidden border border-secondary border-opacity-25 shadow-lg">
                                    <img
                                        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1480&auto=format&fit=crop"
                                        alt="Culinary masterpiece"
                                        className="img-fluid w-100"
                                        style={{ height: '380px', objectFit: 'cover' }}
                                        onError={e => { e.target.onerror = null; e.target.src = 'https://source.unsplash.com/800x500/?food,recipe'; }}
                                    />
                                </div>
                                <div className="mt-4 px-2">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h4 className="fw-700 mb-0" style={{ fontFamily: 'var(--font-serif)' }}>{t('home_dish_label')}</h4>
                                        <span className="badge-gold"><i className="bi bi-fire me-1"></i>Trending</span>
                                    </div>
                                    <p className="text-secondary small mb-3">{t('home_dish_sub')}</p>
                                    <div className="d-flex gap-2">
                                        {['Chicken', 'Rice', 'Onion', 'Spices'].map(ing => (
                                            <span key={ing} className="badge" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-primary)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '20px', padding: '4px 10px', fontSize: '0.75rem' }}>{ing}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="position-absolute" style={{ top: '-20px', right: '-20px', background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.25)', borderRadius: '16px', padding: '12px 20px', backdropFilter: 'blur(10px)' }}>
                                <span style={{ color: 'var(--gold-accent)', fontWeight: 600, fontSize: '0.85rem' }}>{t('home_match_chip')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── FEATURES ─── */}
            <section className="py-6 container" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
                <div className="text-center mb-5">
                    <span className="badge badge-gold mb-3 d-inline-block" style={{ padding: '8px 16px', letterSpacing: '1.5px', fontSize: '0.75rem' }}>{t('features_badge')}</span>
                    <h2 className="display-5 fw-700">{t('features_headline')}</h2>
                    <p className="text-secondary mx-auto mt-3" style={{ maxWidth: '500px', lineHeight: '1.7' }}>{t('features_sub')}</p>
                </div>
                <div className="row g-4">
                    {features.map((f, i) => (
                        <div className="col-md-4" key={i}>
                            <div className="glass-panel p-5 h-100 text-center animate-up" style={{ animationDelay: `${0.1 * i}s` }}>
                                <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: 72, height: 72, background: `${f.color}18`, border: `1px solid ${f.color}30` }}>
                                    <i className={`bi ${f.icon} fs-3`} style={{ color: f.color }}></i>
                                </div>
                                <h5 className="fw-700 mb-3" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>{t(f.titleKey)}</h5>
                                <p className="text-secondary mb-0" style={{ lineHeight: '1.7' }}>{t(f.descKey)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── HOW IT WORKS ─── */}
            <section style={{ paddingTop: '5rem', paddingBottom: '5rem', background: 'rgba(15,23,42,0.4)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="badge badge-gold mb-3 d-inline-block" style={{ padding: '8px 16px', letterSpacing: '1.5px', fontSize: '0.75rem' }}>{t('how_badge')}</span>
                        <h2 className="display-5 fw-700">{t('how_headline')}</h2>
                    </div>
                    <div className="row g-4 align-items-stretch">
                        {steps.map((s, i) => (
                            <div className="col-md-4" key={i}>
                                <div className="glass-panel p-5 h-100 animate-up position-relative overflow-hidden" style={{ animationDelay: `${0.1 * i}s` }}>
                                    <div className="position-absolute top-0 end-0 p-4 opacity-5">
                                        <span style={{ fontSize: '5rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>{s.num}</span>
                                    </div>
                                    <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: 60, height: 60, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
                                        <i className={`bi ${s.icon} fs-4`} style={{ color: 'var(--accent-primary)' }}></i>
                                    </div>
                                    <div className="badge-gold d-inline-block mb-3" style={{ fontSize: '0.7rem', letterSpacing: '1.5px' }}>STEP {s.num}</div>
                                    <h5 className="fw-700 mb-3" style={{ fontFamily: 'var(--font-serif)' }}>{t(s.titleKey)}</h5>
                                    <p className="text-secondary mb-0" style={{ lineHeight: '1.7' }}>{t(s.descKey)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── REVIEWS (real or static) ─── */}
            <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }} className="container">
                <div className="text-center mb-5">
                    <span className="badge badge-gold mb-3 d-inline-block" style={{ padding: '8px 16px', letterSpacing: '1.5px', fontSize: '0.75rem' }}>{t('reviews_badge')}</span>
                    <h2 className="display-5 fw-700">{t('reviews_headline')}</h2>
                    {realReviews.length > 0 && (
                        <p className="text-secondary mt-2" style={{ fontSize: '0.85rem' }}>
                            <i className="bi bi-check-circle-fill me-1" style={{ color: 'var(--accent-primary)' }}></i>
                            Showing real reviews from our members
                        </p>
                    )}
                </div>
                <div className="row g-4">
                    {displayReviews.map((rev, i) => (
                        <div className="col-md-4" key={i}>
                            <div className="glass-panel p-5 h-100 animate-up" style={{ animationDelay: `${0.1 * i}s` }}>
                                <div className="mb-3">
                                    {Array.from({ length: rev.stars || rev.rating || 5 }).map((_, j) => (
                                        <i key={j} className="bi bi-star-fill me-1" style={{ color: 'var(--gold-accent)', fontSize: '0.85rem' }}></i>
                                    ))}
                                </div>
                                <p className="text-secondary mb-4" style={{ lineHeight: '1.8', fontSize: '0.95rem' }}>
                                    "{rev.text || rev.comment}"
                                </p>
                                <div className="d-flex align-items-center gap-3">
                                    <img
                                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(rev.name)}&background=0f172a&color=10b981&size=40&bold=true`}
                                        alt={rev.name} className="rounded-circle"
                                        style={{ width: 40, height: 40, border: '2px solid rgba(16,185,129,0.3)' }}
                                    />
                                    <div>
                                        <div className="fw-600 text-light" style={{ fontSize: '0.9rem' }}>{rev.name}</div>
                                        <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                                            {rev.recipeTitle ? `Reviewed: ${rev.recipeTitle}` : t('verified')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── CTA ─── */}
            <section className="container mb-5 pb-3">
                <div className="glass-panel p-5 text-center animate-up overflow-hidden position-relative" style={{ borderRadius: '32px', background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(6,182,212,0.06))' }}>
                    <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at 30% 50%, rgba(16,185,129,0.1), transparent 60%)', pointerEvents: 'none' }}></div>
                    <span className="badge badge-gold mb-4 d-inline-block" style={{ padding: '8px 16px', letterSpacing: '1.5px', fontSize: '0.75rem' }}>{t('cta_badge')}</span>
                    <h2 className="display-5 fw-700 mb-3">
                        {t('cta_headline').split(' ').map((w, i, arr) =>
                            i === arr.length - 1
                                ? <span key={i} className="gradient-text"> {w}</span>
                                : <span key={i}>{w} </span>
                        )}
                    </h2>
                    <p className="text-secondary mb-5 mx-auto" style={{ maxWidth: '480px', lineHeight: '1.7' }}>{t('cta_sub')}</p>
                    <div className="d-flex flex-wrap gap-3 justify-content-center">
                        <Link to="/search" className="btn btn-premium btn-lg px-5 py-3 shadow-lg">
                            <i className="bi bi-magic me-2"></i>{t('cta_primary')}
                        </Link>
                        <Link to="/register" className="btn btn-outline-light btn-lg px-5 py-3" style={{ borderRadius: '12px', borderColor: 'rgba(255,255,255,0.15)' }}>
                            {t('cta_secondary')}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
