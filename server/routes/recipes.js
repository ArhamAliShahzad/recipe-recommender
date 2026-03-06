const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');
const Recipe = require('../models/Recipe');

// @route   POST api/recipes/recommend
// @desc    Get recipe recommendations based on ingredients
router.post('/recommend', async (req, res) => {
    const { ingredients } = req.body;
    console.log(`[API] Recommend request received for: ${ingredients ? ingredients.join(', ') : 'null'}`);

    if (!ingredients || ingredients.length === 0) {
        console.warn('[API] Request rejected: No ingredients provided.');
        return res.status(400).json({ msg: 'Please provide ingredients' });
    }

    if (!process.env.SPOONACULAR_API_KEY || process.env.SPOONACULAR_API_KEY === 'your_spoonacular_api_key_here') {
        // Mock Response if API key is not provided yet by the user
        const mockRecipes = [
            { id: 101, title: 'AI Mock Pasta', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1', ingredients: ingredients, missedIngredientCount: 1 },
            { id: 102, title: 'Mock Vegan Salad', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd', ingredients: ingredients, missedIngredientCount: 2 }
        ];
        return res.json(mockRecipes);
    }

    try {
        const query = ingredients.join(',+');
        const response = await axios.get(`https://api.spoonacular.com/recipes/findByIngredients?ingredients=${query}&number=12&apiKey=${process.env.SPOONACULAR_API_KEY}`);
        res.json(response.data);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error fetching recipes from API');
    }
});

// @route   GET api/recipes
// @desc    Get user saved recipes
router.get('/', auth, async (req, res) => {
    try {
        const recipes = await Recipe.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(recipes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/recipes
// @desc    Save a recipe
router.post('/', auth, async (req, res) => {
    const { title, image, spoonacularId, ingredients, instructions } = req.body;

    try {
        const newRecipe = new Recipe({
            userId: req.user.id,
            title,
            image,
            spoonacularId,
            ingredients,
            instructions
        });

        const recipe = await newRecipe.save();
        res.json(recipe);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/recipes/:id
// @desc    Delete saved recipe
router.delete('/:id', auth, async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ msg: 'Recipe not found' });
        }

        if (recipe.userId.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await recipe.deleteOne();
        res.json({ msg: 'Recipe removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
