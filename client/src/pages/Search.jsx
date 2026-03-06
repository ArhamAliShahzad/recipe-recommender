import { useState } from 'react';
import { Link } from 'react-router-dom';
import IngredientInput from '../components/IngredientInput';
import RecipeCard from '../components/RecipeCard';
import { recommendRecipes } from '../utils/api';
import { useLang } from '../utils/LanguageContext';

export default function Search() {
    const { t } = useLang();
    const [ingredients, setIngredients] = useState([]);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const [limitReached, setLimitReached] = useState(false);

    const handleSearch = async () => {
        if (ingredients.length === 0) return;

        // Daily limit check (50 searches)
        const today = new Date().toDateString();
        const lastDate = localStorage.getItem('aura_last_search_date');
        let count = parseInt(localStorage.getItem('aura_daily_search_count') || '0', 10);

        if (lastDate !== today) {
            count = 0;
            localStorage.setItem('aura_last_search_date', today);
        }

        if (count >= 50) {
            setLimitReached(true);
            return;
        }

        setLoading(true);
        setSearched(true);
        setLimitReached(false);

        // Track search count for dev dashboard
        const prevTotal = parseInt(localStorage.getItem('aura_total_searches') || '0', 10);
        localStorage.setItem('aura_total_searches', String(prevTotal + 1));
        localStorage.setItem('aura_daily_search_count', String(count + 1));

        try {
            const recs = await recommendRecipes(ingredients);
            setResults(recs);

            // Track which recipes appeared
            const counts = JSON.parse(localStorage.getItem('aura_recipe_counts') || '{}');
            recs.forEach(r => { counts[r.title] = (counts[r.title] || 0) + 1; });
            localStorage.setItem('aura_recipe_counts', JSON.stringify(counts));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5 animate-up">
            <div className="row justify-content-center mb-5 mt-4">
                <div className="col-lg-10 col-xl-8 text-center">
                    <h2 className="display-4 fw-700 mb-3">
                        {t('search_headline').split(' ').map((w, i, arr) =>
                            i === arr.length - 1
                                ? <span key={i} className="gradient-text"> {w}</span>
                                : <span key={i}>{w} </span>
                        )}
                    </h2>
                    <p className="text-secondary fs-5 mb-5 px-lg-5">{t('search_sub')}</p>

                    <div className="glass-panel p-4 p-md-5 mt-4 text-start position-relative overflow-hidden">
                        <div className="position-absolute top-0 end-0 p-3 opacity-25">
                            <i className="bi bi-magic display-3 text-secondary"></i>
                        </div>
                        <label className="form-label mb-3 fw-600 fs-5" style={{ color: 'var(--accent-primary)' }}>
                            <i className="bi bi-basket3 me-2"></i>{t('search_label')}
                        </label>

                        <IngredientInput onChange={setIngredients} />

                        {limitReached && (
                            <div className="alert alert-warning bg-warning bg-opacity-10 border-warning border-opacity-25 text-warning mt-4 animate-up" role="alert">
                                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                                <strong>Daily Limit Reached!</strong> As a Home Chef (Free) user, you've used your 50 searches for today. Upgrade to Culinary Pro for unlimited matches.
                                <div className="mt-2">
                                    <Link to="/about#pricing" className="btn btn-sm btn-outline-warning">View Professional Plans</Link>
                                </div>
                            </div>
                        )}

                        <div className="d-flex flex-column align-items-center mt-4">
                            <button
                                onClick={handleSearch}
                                className="btn btn-premium btn-lg w-100 py-3 mt-2 fs-5 shadow-2xl"
                                disabled={loading || ingredients.length === 0}
                            >
                                {loading ? (
                                    <span className="d-flex align-items-center justify-content-center">
                                        <span className="spinner-border spinner-border-sm me-3" role="status" aria-hidden="true"></span>
                                        {t('search_loading')}
                                    </span>
                                ) : (
                                    <span><i className="bi bi-search me-2"></i>{t('search_btn')}</span>
                                )}
                            </button>
                            <p className="small text-secondary mt-3">
                                <i className="bi bi-info-circle me-1 opacity-50"></i>
                                {t('search_hint')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {searched && (
                <div className="mt-5 pt-4 animate-up">
                    <div className="d-flex justify-content-between align-items-end mb-5 border-bottom border-light border-opacity-10 pb-3">
                        <div>
                            <h3 className="mb-0 fw-700">
                                {t('search_results_title')} <span className="gradient-text">{t('search_results_highlight')}</span>
                            </h3>
                            <p className="text-secondary small mt-1 mb-0">{t('search_results_sub')}</p>
                        </div>
                        <span className="badge-gold fs-6">{results.length} Suggestions Found</span>
                    </div>

                    {results.length > 0 ? (
                        <div className="row g-4 mb-5 pb-5">
                            {results.map((r, index) => (
                                <div className="col-md-6 col-lg-4" key={r.id || index} style={{ animationDelay: `${index * 0.1}s` }}>
                                    <RecipeCard recipe={r} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        !loading && (
                            <div className="text-center py-5 glass-panel">
                                <i className="bi bi-emoji-expressionless display-1 text-secondary opacity-25 mb-4 d-block"></i>
                                <h4 className="fw-600 mb-2">No matching masterpieces found</h4>
                                <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px' }}>
                                    Try removing specialized items or adding more pantry basics.
                                </p>
                                <button onClick={() => { setIngredients([]); setSearched(false); }} className="btn btn-outline-light px-4">
                                    Clear Selection
                                </button>
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
}
