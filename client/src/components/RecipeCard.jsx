import { useState } from 'react';
import RecipeModal from './RecipeModal';
import { useLang } from '../utils/LanguageContext';

function getFallbackImage(title) {
    const kw = (title || 'food').toLowerCase().split(' ').filter(w => w.length > 3).slice(0, 2).join(',');
    return `https://source.unsplash.com/800x500/?food,${encodeURIComponent(kw || 'recipe')}`;
}

const RecipeCard = ({ recipe }) => {
    const { t } = useLang();
    const [showModal, setShowModal] = useState(false);
    const imageToUse = recipe.image || recipe.imageUrl;

    return (
        <>
            <div
                className="glass-panel h-100 overflow-hidden d-flex flex-column"
                style={{ cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)' }}
                onClick={() => setShowModal(true)}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(16,185,129,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
            >
                {/* Image */}
                <div className="position-relative overflow-hidden" style={{ flexShrink: 0 }}>
                    <img
                        src={imageToUse || getFallbackImage(recipe.title)}
                        alt={recipe.title}
                        className="w-100"
                        style={{ height: '220px', objectFit: 'cover', transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)', display: 'block' }}
                        onError={e => { e.target.onerror = null; e.target.src = getFallbackImage(recipe.title); }}
                        onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                        onMouseLeave={e => e.target.style.transform = ''}
                    />
                    <div className="position-absolute top-0 end-0 p-3">
                        <span className="badge-gold shadow-sm" style={{ backdropFilter: 'blur(10px)' }}>
                            <i className="bi bi-clock me-1"></i>{recipe.readyInMinutes || 25} {t('card_min')}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4 d-flex flex-column flex-grow-1">
                    <h5 className="fw-700 mb-3 line-clamp-2" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', lineHeight: '1.4' }}>
                        {recipe.title}
                    </h5>

                    <div className="d-flex flex-wrap gap-2 mb-3">
                        {recipe.usedIngredientCount !== undefined && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                <i className="bi bi-check-circle-fill"></i> {recipe.usedIngredientCount} {t('card_matched')}
                            </span>
                        )}
                        {recipe.missedIngredientCount !== undefined && recipe.missedIngredientCount > 0 && (
                            <span style={{ fontSize: '0.8rem', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: 4 }}>
                                <i className="bi bi-exclamation-triangle-fill"></i> {recipe.missedIngredientCount} {t('card_missing')}
                            </span>
                        )}
                        {'matchCount' in recipe && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                <i className="bi bi-check-circle-fill"></i> {recipe.matchCount} {t('card_matched')}
                            </span>
                        )}
                    </div>

                    {recipe.ingredients && recipe.ingredients.length > 0 && (
                        <div className="d-flex flex-wrap gap-1 mb-3">
                            {recipe.ingredients.slice(0, 3).map((ing, i) => (
                                <span key={i} style={{ fontSize: '0.7rem', padding: '3px 10px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                    {typeof ing === 'string' ? ing : ing.name}
                                </span>
                            ))}
                            {recipe.ingredients.length > 3 && (
                                <span style={{ fontSize: '0.7rem', padding: '3px 10px', borderRadius: '20px', background: 'rgba(16,185,129,0.08)', color: 'var(--accent-primary)', border: '1px solid rgba(16,185,129,0.15)' }}>
                                    +{recipe.ingredients.length - 3} {t('card_more')}
                                </span>
                            )}
                        </div>
                    )}

                    <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                        <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                            {t('card_view')} <i className="bi bi-arrow-right ms-1"></i>
                        </span>
                        <button className="btn btn-sm p-1 px-2 border-0" style={{ opacity: 0.4, color: 'white', transition: 'opacity 0.2s' }} onClick={e => e.stopPropagation()}
                            onMouseEnter={e => e.currentTarget.style.opacity = 1} onMouseLeave={e => e.currentTarget.style.opacity = 0.4}>
                            <i className="bi bi-heart"></i>
                        </button>
                    </div>
                </div>
            </div>

            {showModal && <RecipeModal recipe={recipe} onClose={() => setShowModal(false)} />}

            <style>{`
                .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
            `}</style>
        </>
    );
};

export default RecipeCard;
