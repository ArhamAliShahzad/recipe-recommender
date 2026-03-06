import { useEffect } from 'react';
import { useLang } from '../utils/LanguageContext';
import ReviewSection from './ReviewSection';

function parseInstructions(instructions) {
    if (!instructions) return [];
    const clean = instructions.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const numbered = clean.split(/(?:\d+\.\s+|Step\s+\d+[:.]\s*)/i).filter(s => s.trim().length > 5);
    if (numbered.length > 1) return numbered.map(s => s.trim());
    const sentences = clean.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 10);
    return sentences.length > 1 ? sentences : [clean];
}

function normalizeIngredients(recipe) {
    if (recipe.usedIngredients || recipe.missedIngredients) {
        const used = (recipe.usedIngredients || []).map(i => ({ name: i.name || i.original, amount: `${i.amount || ''} ${i.unit || ''}`.trim(), available: true }));
        const missed = (recipe.missedIngredients || []).map(i => ({ name: i.name || i.original, amount: `${i.amount || ''} ${i.unit || ''}`.trim(), available: false }));
        return [...used, ...missed];
    }
    if (recipe.ingredients && typeof recipe.ingredients[0] === 'string') {
        return recipe.ingredients.map(i => ({ name: i, amount: '', available: true }));
    }
    if (recipe.extendedIngredients) {
        return recipe.extendedIngredients.map(i => ({ name: i.name, amount: `${i.amount} ${i.unit}`, available: true }));
    }
    return [];
}

function getCookingTips(recipe) {
    const title = (recipe.title || '').toLowerCase();
    const tips = [];
    if (title.includes('chicken') || title.includes('lamb') || title.includes('beef')) {
        tips.push('Let meat rest for 5–10 minutes after cooking for maximum juiciness.');
        tips.push('Use a meat thermometer: chicken should reach 75°C (165°F) internally.');
    }
    if (title.includes('pasta') || title.includes('noodle')) {
        tips.push('Salt your pasta water generously — it should taste like the sea.');
        tips.push('Reserve a cup of pasta water before draining; it helps emulsify the sauce.');
    }
    if (title.includes('biryani') || title.includes('rice')) {
        tips.push('Rinse rice until the water runs clear to remove excess starch.');
        tips.push('Let rice steam off-heat with the lid on for 10 minutes after cooking.');
    }
    if (tips.length === 0) {
        tips.push('Taste and adjust seasoning at every stage of cooking.');
        tips.push('Prep all ingredients before you start — this is called "mise en place".');
    }
    return tips;
}

// Get a smart fallback image from Unsplash based on recipe title
function getFallbackImage(title) {
    const keywords = title.toLowerCase().split(' ').filter(w => w.length > 3).slice(0, 2).join(',');
    return `https://source.unsplash.com/800x500/?food,${encodeURIComponent(keywords || 'recipe')}`;
}

export default function RecipeModal({ recipe, onClose }) {
    const { t } = useLang();
    const imageToUse = recipe.image || recipe.imageUrl;
    const ingredients = normalizeIngredients(recipe);
    const steps = parseInstructions(recipe.instructions || recipe.summary || '');
    const tips = getCookingTips(recipe);

    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', handler);
        document.body.style.overflow = 'hidden';
        return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
    }, [onClose]);

    const usedCount = ingredients.filter(i => i.available).length;
    const missedCount = ingredients.filter(i => !i.available).length;

    return (
        <div onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(2,6,23,0.92)', backdropFilter: 'blur(16px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', animation: 'fadeIn 0.25s ease' }}>
            <div onClick={e => e.stopPropagation()}
                style={{ background: 'rgba(15,23,42,0.98)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '28px', boxShadow: '0 40px 120px rgba(0,0,0,0.8)', width: '100%', maxWidth: '900px', maxHeight: '92vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', animation: 'slideUp 0.3s cubic-bezier(0.16,1,0.3,1)' }}>

                {/* Hero Image */}
                <div className="position-relative" style={{ flexShrink: 0, height: '260px', overflow: 'hidden' }}>
                    <img
                        src={imageToUse || getFallbackImage(recipe.title)}
                        alt={recipe.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => { e.target.onerror = null; e.target.src = getFallbackImage(recipe.title); }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, rgba(15,23,42,0.98) 100%)' }}></div>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 32px' }}>
                        <h2 className="fw-700 mb-1" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.4rem,3vw,2rem)', color: 'white', lineHeight: 1.2 }}>{recipe.title}</h2>
                        <div className="d-flex flex-wrap gap-3 align-items-center">
                            <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                                <i className="bi bi-clock-fill"></i> {recipe.readyInMinutes || 30} {t('modal_min')}
                            </span>
                            {usedCount > 0 && <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}><i className="bi bi-check-circle-fill"></i> {usedCount} {t('modal_you_have')}</span>}
                            {missedCount > 0 && <span style={{ color: '#fbbf24', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}><i className="bi bi-cart-plus-fill"></i> {t('modal_need')} {missedCount} {t('modal_more')}</span>}
                        </div>
                    </div>
                    {/* Close */}
                    <button onClick={onClose}
                        style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(2,6,23,0.7)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white', fontSize: '1.1rem', backdropFilter: 'blur(10px)', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.8)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(2,6,23,0.7)'; }}>
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>

                {/* Body */}
                <div style={{ overflowY: 'auto', flex: 1, padding: '24px 32px 32px' }}>
                    <div className="row g-4">
                        {/* Ingredients */}
                        <div className="col-md-5">
                            <div style={{ background: 'rgba(16,185,129,0.04)', border: '1px solid rgba(16,185,129,0.12)', borderRadius: '20px', padding: '24px' }}>
                                <h5 className="fw-700 mb-4 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-primary)' }}>
                                    <i className="bi bi-basket3-fill"></i> {t('modal_ingredients')}
                                    <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', marginLeft: 'auto' }}>{ingredients.length} {t('modal_total')}</span>
                                </h5>
                                {ingredients.length === 0 ? <p className="text-secondary small">No ingredients listed.</p> : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {ingredients.map((ing, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: '12px', background: ing.available ? 'rgba(16,185,129,0.06)' : 'rgba(251,191,36,0.04)', border: `1px solid ${ing.available ? 'rgba(16,185,129,0.12)' : 'rgba(251,191,36,0.12)'}` }}>
                                                <i className={`bi ${ing.available ? 'bi-check-circle-fill' : 'bi-plus-circle'}`} style={{ color: ing.available ? 'var(--accent-primary)' : '#fbbf24', fontSize: '0.9rem', flexShrink: 0 }}></i>
                                                <span style={{ fontSize: '0.9rem', color: ing.available ? 'var(--text-primary)' : 'var(--text-secondary)', flex: 1, textTransform: 'capitalize' }}>{ing.name}</span>
                                                {ing.amount && <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{ing.amount}</span>}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="d-flex gap-3 mt-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>
                                    <span style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: 4 }}><i className="bi bi-check-circle-fill"></i> {t('modal_have')}</span>
                                    <span style={{ color: '#fbbf24', display: 'flex', alignItems: 'center', gap: 4 }}><i className="bi bi-plus-circle"></i> {t('modal_buy')}</span>
                                </div>
                            </div>
                        </div>

                        {/* Steps */}
                        <div className="col-md-7">
                            <h5 className="fw-700 mb-4 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-serif)' }}>
                                <i className="bi bi-journal-richtext" style={{ color: 'var(--accent-secondary)' }}></i> {t('modal_how_to_cook')}
                            </h5>
                            {steps.length === 0 ? (
                                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
                                    <i className="bi bi-info-circle text-secondary" style={{ fontSize: '2rem' }}></i>
                                    <p className="text-secondary mt-3 mb-0">{t('modal_no_instructions')}</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {steps.map((step, i) => (
                                        <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                            <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg, var(--accent-primary), #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: 'white', boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }}>{i + 1}</div>
                                            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.95rem', paddingTop: '4px' }}>{step}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Pro Tips */}
                            <div style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.15)', borderRadius: '20px', padding: '20px', marginTop: '24px' }}>
                                <h6 className="fw-700 mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--gold-accent)', fontFamily: 'var(--font-serif)' }}>
                                    <i className="bi bi-lightbulb-fill"></i> {t('modal_tips')}
                                </h6>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {tips.map((tip, i) => (
                                        <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                            <i className="bi bi-star-fill" style={{ color: 'var(--gold-accent)', fontSize: '0.7rem', marginTop: '5px', flexShrink: 0 }}></i>
                                            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{tip}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Reviews */}
                            <ReviewSection recipeId={recipe.id || recipe.title} recipeTitle={recipe.title} />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div style={{ padding: '16px 32px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '12px', justifyContent: 'flex-end', background: 'rgba(2,6,23,0.5)', flexShrink: 0 }}>
                    <button onClick={onClose} className="btn btn-outline-secondary px-4" style={{ borderRadius: '12px', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)' }}>{t('modal_close')}</button>
                    <button className="btn btn-premium px-5"><i className="bi bi-heart me-2"></i>{t('modal_save')}</button>
                </div>
            </div>

            <style>{`
                @keyframes fadeIn { from{opacity:0} to{opacity:1} }
                @keyframes slideUp { from{opacity:0;transform:translateY(40px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
            `}</style>
        </div>
    );
}
