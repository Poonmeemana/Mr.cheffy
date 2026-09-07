const express = require('express')
const router = express.Router()
const recipeController = require('../controllers/recipeController')

// Recipe CRUD endpoints
router.get('/', recipeController.getAllRecipes)
router.get('/:id', recipeController.getRecipeById)
router.post('/', recipeController.createRecipe)
router.patch('/:id', recipeController.updateRecipe)
router.delete('/:id', recipeController.deleteRecipe)

// Smart Matching endpoints
router.post('/match', recipeController.matchRecipes)
router.post('/match/:id', recipeController.matchRecipeById)

module.exports = router
