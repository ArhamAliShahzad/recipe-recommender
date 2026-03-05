import { useState } from 'react';
import IngredientInput from '../components/IngredientInput';
import RecipeCard from '../components/RecipeCard';
import { recommendRecipes } from '../utils/api';

export default function Search() {
    const [ingredients, setIngredients] = useState([]);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (ingredients.length === 0) return;
        setLoading(true);
        try {
            const recs = await recommendRecipes(ingredients);
            setResults(recs);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Find Recipes</h2>
            <IngredientInput onChange={setIngredients} />
            <button
                onClick={handleSearch}
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                disabled={loading || ingredients.length === 0}
            >
                {loading ? 'Searching...' : 'Search'}
            </button>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.map(r => (
                    <RecipeCard key={r.id} recipe={r} />
                ))}
                {!loading && results.length === 0 && ingredients.length > 0 && (
                    <p className="col-span-full text-gray-500">No matching recipes found.</p>
                )}
            </div>
        </div>
    );
}
