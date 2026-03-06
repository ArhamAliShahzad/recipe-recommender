import { useLang } from '../utils/LanguageContext';

const PLANS = [
    {
        key: 'free',
        price: '$0',
        titleKey: 'plan_free',
        color: 'rgba(148,163,184,0.15)',
        accent: 'var(--text-secondary)',
        features: [
            { en: '50 searches/day', available: true },
            { en: 'English, Hindi & Urdu', available: true },
            { en: 'Standard AI matching', available: true },
            { en: 'Save favorite recipes', available: true },
            { en: 'Voice search', available: false },
            { en: 'Professional nutrition data', available: false },
            { en: 'Commercial usage license', available: false },
        ],
    },
    {
        key: 'pro',
        price: '$29',
        titleKey: 'plan_pro',
        color: 'rgba(16,185,129,0.1)',
        accent: 'var(--accent-primary)',
        popular: true,
        features: [
            { en: 'Unlimited searches', available: true },
            { en: 'Multi-lingual support', available: true },
            { en: 'Advanced AI analytics', available: true },
            { en: 'Professional nutrition data', available: true },
            { en: 'Commercial usage license', available: true },
            { en: 'Voice & text search', available: true },
            { en: 'Bulk ingredient processing', available: false },
            { en: 'Custom branding for blogs', available: false },
        ],
    },
    {
        key: 'premium',
        price: '$99',
        titleKey: 'plan_premium',
        color: 'rgba(251,191,36,0.08)',
        accent: 'var(--gold-accent)',
        features: [
            { en: 'Unlimited searches', available: true },
            { en: 'Everything in Professional', available: true },
            { en: 'Bulk ingredient processing', available: true },
            { en: 'Custom branding & exports', available: true },
            { en: 'Recipe API access', available: true },
            { en: 'Priority AI modeling', available: true },
            { en: 'Early access to innovations', available: true },
            { en: 'Dedicated account manager', available: true },
        ],
    },
];

export default function About() {
    const { t } = useLang();

    return (
        <div className="container py-5 mt-5 animate-up">

            {/* ─── HERO ─── */}
            <div className="text-center mb-5 pt-4">
                <span className="badge badge-gold mb-3 d-inline-block" style={{ padding: '8px 16px', letterSpacing: '1.5px', fontSize: '0.75rem' }}>OUR STORY</span>
                <h1 className="display-4 fw-700 mb-3">{t('about_hero')}</h1>
                <p className="text-secondary mx-auto" style={{ maxWidth: '600px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                    {t('about_mission_text')}
                </p>
            </div>

            {/* ─── MISSION CARDS ─── */}
            <div className="row g-4 mb-5 pb-3">
                {[
                    { icon: 'bi-cpu', title: 'AI at the Core', desc: 'Built on intelligent ingredient matching — not keyword search. Our engine understands culinary relationships between flavors and techniques.', color: 'var(--accent-primary)' },
                    { icon: 'bi-globe2', title: 'Made for Everyone', desc: 'From Urdu-speaking grandmothers to Hindi home cooks to English food bloggers — AuraCuisine speaks your language.', color: 'var(--accent-secondary)' },
                    { icon: 'bi-shield-check', title: 'Zero Waste Philosophy', desc: 'We start with what you have. No forced grocery lists. No extra spending. Just great meals from your existing pantry.', color: 'var(--gold-accent)' },
                ].map((item, i) => (
                    <div className="col-md-4" key={i}>
                        <div className="glass-panel p-5 h-100 text-center">
                            <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: 64, height: 64, background: `${item.color}18`, border: `1px solid ${item.color}30` }}>
                                <i className={`bi ${item.icon} fs-3`} style={{ color: item.color }}></i>
                            </div>
                            <h5 className="fw-700 mb-3" style={{ fontFamily: 'var(--font-serif)' }}>{item.title}</h5>
                            <p className="text-secondary mb-0" style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ─── PRICING ─── */}
            <div id="pricing" className="text-center mb-5">
                <span className="badge badge-gold mb-3 d-inline-block" style={{ padding: '8px 16px', letterSpacing: '1.5px', fontSize: '0.75rem' }}>{t('pricing_badge')}</span>
                <h2 className="display-5 fw-700 mb-3">{t('pricing_headline')}</h2>
                <p className="text-secondary mx-auto mb-5" style={{ maxWidth: '450px', lineHeight: '1.7' }}>{t('pricing_sub')}</p>
            </div>

            <div className="row g-4 mb-5 justify-content-center">
                {PLANS.map((plan, i) => (
                    <div className="col-md-4" key={plan.key}>
                        <div
                            className="glass-panel h-100 overflow-hidden"
                            style={{ background: plan.color, border: `1px solid ${plan.accent}25`, borderRadius: '28px', position: 'relative', transform: plan.popular ? 'scale(1.03)' : 'scale(1)', boxShadow: plan.popular ? `0 20px 60px ${plan.accent}20` : undefined }}
                        >
                            {plan.popular && (
                                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: `linear-gradient(135deg, var(--accent-primary), #059669)`, padding: '8px', textAlign: 'center', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '1px', color: 'white' }}>
                                    {t('plan_popular')}
                                </div>
                            )}
                            <div style={{ padding: '36px 28px 28px', paddingTop: plan.popular ? '48px' : '36px' }}>
                                <div style={{ marginBottom: 24 }}>
                                    <h4 className="fw-700 mb-1" style={{ fontFamily: 'var(--font-serif)', color: plan.accent }}>{t(plan.titleKey)}</h4>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                        <span style={{ fontSize: '3rem', fontWeight: 700, color: 'white', lineHeight: 1.1 }}>{plan.price}</span>
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{t('plan_per_mo')}</span>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                                    {plan.features.map((f, j) => (
                                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                            <i className={`bi ${f.available ? 'bi-check-circle-fill' : 'bi-x-circle'}`}
                                                style={{ color: f.available ? plan.accent : 'rgba(148,163,184,0.3)', fontSize: '0.95rem', flexShrink: 0 }}></i>
                                            <span style={{ fontSize: '0.9rem', color: f.available ? 'var(--text-primary)' : 'rgba(148,163,184,0.4)' }}>{f.en}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    className={plan.popular ? 'btn btn-premium w-100 py-3' : 'btn btn-outline-secondary w-100 py-3'}
                                    style={{ borderRadius: '14px', fontWeight: 600, borderColor: plan.popular ? undefined : `${plan.accent}40`, color: plan.popular ? undefined : plan.accent }}
                                >
                                    {plan.key === 'free' ? t('plan_select') : `${t('plan_select')} — ${plan.price}${t('plan_per_mo')}`}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ─── DEVELOPER NOTE (subtle) ─── */}
            <div className="text-center pb-5">
                <p style={{ fontSize: '0.78rem', color: 'rgba(148,163,184,0.35)', fontStyle: 'italic' }}>
                    Developer access is always free & unrestricted. Ask the team for details.
                </p>
            </div>
        </div>
    );
}
