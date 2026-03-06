import { useState } from 'react';
import { useLang } from '../utils/LanguageContext';

export default function ReviewSection({ recipeId, recipeTitle }) {
    const { t } = useLang();
    const storageKey = `aura_reviews_${recipeId}`;

    const [reviews, setReviews] = useState(() => {
        try { return JSON.parse(localStorage.getItem(storageKey) || '[]'); }
        catch { return []; }
    });
    const [name, setName] = useState('');
    const [comment, setComment] = useState('');
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const submitReview = () => {
        if (!name.trim() || !comment.trim() || rating === 0) return;
        const newReview = {
            id: Date.now(),
            recipeId,
            recipeTitle,
            name: name.trim(),
            comment: comment.trim(),
            rating,
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        };
        const updated = [newReview, ...reviews];
        setReviews(updated);
        localStorage.setItem(storageKey, JSON.stringify(updated));

        // Also store in global reviews for dev dashboard + home page
        const globalKey = 'aura_all_reviews';
        const existing = JSON.parse(localStorage.getItem(globalKey) || '[]');
        localStorage.setItem(globalKey, JSON.stringify([newReview, ...existing].slice(0, 100)));

        setName('');
        setComment('');
        setRating(0);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    const avgRating = reviews.length > 0
        ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
        : null;

    return (
        <div style={{ marginTop: 32, borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 28 }}>
            {/* Average rating summary */}
            {avgRating && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, padding: '12px 16px', background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.12)', borderRadius: 14 }}>
                    <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--gold-accent)' }}>{avgRating}</span>
                    <div>
                        <div>
                            {[1, 2, 3, 4, 5].map(s => (
                                <i key={s} className={`bi bi-star${parseFloat(avgRating) >= s ? '-fill' : ''}`}
                                    style={{ color: 'var(--gold-accent)', fontSize: '0.9rem', marginRight: 2 }}></i>
                            ))}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                            {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                        </div>
                    </div>
                </div>
            )}

            {/* Submit form */}
            <h6 style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <i className="bi bi-pencil-square" style={{ color: 'var(--accent-primary)' }}></i> {t('review_title')}
            </h6>

            {/* Star picker */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
                {[1, 2, 3, 4, 5].map(s => (
                    <i
                        key={s}
                        className={`bi bi-star${(hoverRating || rating) >= s ? '-fill' : ''}`}
                        onMouseEnter={() => setHoverRating(s)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(s)}
                        style={{ fontSize: '1.6rem', color: 'var(--gold-accent)', cursor: 'pointer', transition: 'transform 0.15s', transform: (hoverRating || rating) >= s ? 'scale(1.15)' : 'scale(1)' }}
                    ></i>
                ))}
            </div>

            <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={t('review_name_placeholder')}
                style={{ width: '100%', background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: 'white', padding: '10px 14px', fontSize: '0.9rem', marginBottom: 10, outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = 'var(--accent-primary)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
            <textarea
                rows={3}
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder={t('review_comment_placeholder')}
                style={{ width: '100%', background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: 'white', padding: '10px 14px', fontSize: '0.9rem', marginBottom: 12, outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = 'var(--accent-primary)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />

            {submitted ? (
                <div style={{ padding: '10px 16px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10, color: 'var(--accent-primary)', fontSize: '0.9rem', display: 'flex', gap: 8, alignItems: 'center' }}>
                    <i className="bi bi-check-circle-fill"></i> {t('review_success')}
                </div>
            ) : (
                <button
                    onClick={submitReview}
                    disabled={!name.trim() || !comment.trim() || rating === 0}
                    className="btn btn-premium btn-sm px-4"
                >
                    <i className="bi bi-send me-2"></i>{t('review_submit')}
                </button>
            )}

            {/* Existing reviews */}
            {reviews.length > 0 && (
                <div style={{ marginTop: 28 }}>
                    <h6 style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <i className="bi bi-chat-quote-fill" style={{ color: 'var(--accent-secondary)' }}></i> {t('review_existing')}
                    </h6>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {reviews.map(r => (
                            <div key={r.id} style={{ padding: '14px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <img
                                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=0f172a&color=10b981&size=32&bold=true`}
                                            alt={r.name}
                                            style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid rgba(16,185,129,0.25)' }}
                                        />
                                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{r.name}</span>
                                    </div>
                                    <div>
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <i key={s} className={`bi bi-star${r.rating >= s ? '-fill' : ''}`}
                                                style={{ color: 'var(--gold-accent)', fontSize: '0.75rem', marginRight: 1 }}></i>
                                        ))}
                                    </div>
                                </div>
                                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r.comment}</p>
                                <div style={{ fontSize: '0.72rem', color: 'rgba(148,163,184,0.4)', marginTop: 6 }}>{r.date}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {reviews.length === 0 && (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 16, textAlign: 'center', opacity: 0.6 }}>
                    <i className="bi bi-chat-dots me-1"></i>{t('review_empty')}
                </p>
            )}
        </div>
    );
}
