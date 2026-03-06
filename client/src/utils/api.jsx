import { mockRecipes } from './mockData';
import axios from 'axios';

// The new real backend logic (Express), running on 5000.
const API_URL = 'http://localhost:5000/api';

// Simulate network delay for Mock Data
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function recommendRecipes(ingredients) {
    try {
        // Try calling the MERN backend! 
        const res = await axios.post(`${API_URL}/recipes/recommend`, { ingredients });
        return res.data;
    } catch (err) {
        console.warn("Backend server not running or API keys missing. Falling back to simple overlap AI mockup.");

        // Fallback to offline mockup
        await delay(500);
        const results = mockRecipes
            .map(r => {
                const overlap = ingredients.filter(i =>
                    r.ingredients.map(x => x.toLowerCase()).includes(i.toLowerCase())
                ).length;
                return { ...r, matchCount: overlap, total: r.ingredients.length, imageUrl: r.image || r.imageUrl };
            })
            .filter(r => r.matchCount > 0)
            .sort((a, b) => b.matchCount - a.matchCount);

        return results;
    }
}
