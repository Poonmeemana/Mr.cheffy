const Recipe = require('../models/Recipe')
const { findMatchingRecipe, matchRecipe } = require('../utils/matching')

// GET all recipes (GET /recipes)
exports.getAllRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find()
        res.json(recipes)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// GET a recipe by ID (GET /recipes/:id)
exports.getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' })
        }
        res.json(recipe)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// MATCH Recipes by ingredients (POST /recipes/match)
exports.matchRecipes = async (req, res) => {
    try {
        const { ingredients } = req.body
        const recipes = await Recipe.find()
        const results = findMatchingRecipe(ingredients, recipes)
        res.json(results)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// MATCH Recipe by ID (POST /recipes/match/:id)
exports.matchRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' })
        }

        const { ingredients } = req.body
        const result = matchRecipe(ingredients, recipe.ingredients)
        res.json(result)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// CREATE a new recipe (POST /recipes)
exports.createRecipe = async (req, res) => {
    try {
        const newRecipe = new Recipe(req.body)
        const savedRecipe = await newRecipe.save()
        res.status(201).json(savedRecipe)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// UPDATE recipe by ID (PATCH /recipes/:id)
exports.updateRecipe = async (req, res) => {
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!updatedRecipe) {
            return res.status(404).json({ message: 'Recipe not found' })
        }
        res.json(updatedRecipe)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// DELETE recipe by ID (DELETE /recipes/:id)
exports.deleteRecipe = async (req, res) => {
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id)
        if (!deletedRecipe) {
            return res.status(404).json({ message: 'Recipe not found' })
        }
        res.json(deletedRecipe)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}
