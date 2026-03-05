// src/utils/api.js
import { mockRecipes } from './mockData';

// Simulate network delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function recommendRecipes(ingredients) {
    // ingredients: array of strings
    await delay(500); // simulate latency
    // simple overlap scoring
    const results = mockRecipes
        .map(r => {
            const overlap = ingredients.filter(i =>
                r.ingredients.map(x => x.toLowerCase()).includes(i.toLowerCase())
            ).length;
            return { ...r, matchCount: overlap, total: r.ingredients.length };
        })
        .filter(r => r.matchCount > 0)
        .sort((a, b) => b.matchCount - a.matchCount);
    return results;
}
