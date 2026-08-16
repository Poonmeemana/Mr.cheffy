require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const Recipe = require('./models/Recipe')
const { findMatchingRecipe,matchRecipe } = require('./utils/matching')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB')
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.log('MongoDB Error:', error)
    })


// GET all recipes (GET/recipes)
app.get('/recipes', async (req, res) => {
    try {
        const recipes = await Recipe.find()
        res.json(recipes)
    } catch (err) {
        res.status(500).json({ message: err.message})
    }
})

// GET a recipe by ID (GET/recipes/:id)
app.get('/recipes/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
        if(!recipe) {
            return res.status(400).json({ message: 'Recipe not found' })
        }
        res.json(recipe)
    } catch (err) {
        res.status(500).json({ message: err.message})
    }
})

// MATCH Recipe (POST/recipes/match)
app.post('/recipes/match', async (req, res) => {
    try {
        const { ingredients } = req.body
        const recipes = await Recipe.find()
        const results = findMatchingRecipe(ingredients,recipes)
        res.json(results)
        
    } catch (err) {
        res.status(500).json({ message: err.message})
    }
})

    // MATCH Recipe by ID (POST/recipes/match/:id)
    app.post('/recipes/match/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' })
        }

        const { ingredients } = req.body
        const result = matchRecipe(ingredients, recipe.ingredients)
        res.json(result)

    } catch (err) {
        res.status(500).json({ message: err.message})
    }
})

//  CREATE a new recipe (POST/recipes)
app.post('/recipes', async (req, res) => {
    try {
        // นำข้อมูลที่ส่งมาจาก request body มาสร้างเป็น Recipe ใหม่
        const newRecipe = new Recipe(req.body)

        // บันทึก Recipe ลง MongoDB
        const savedRecipe = await newRecipe.save()

        res.status(201).json(savedRecipe)
    } catch (err) {
        res.status(400).json({ message: err.message})
    }
})

// UPDATE recipe by id (PATCH/recipes/:id)
app.patch('/recipes/:id', async (req, res) => {
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if(!updatedRecipe) {
            return res.status(400).json({ message: 'Recipe not found' })
        }
        res.json(updatedRecipe)

    } catch (err) {
        res.status(500).json({ message: err.message})
    }
})

// DELETE recipe by id (DELETE/recipes/:id)
app.delete('/recipes/:id', async (req, res) => {
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id)
        if(!deletedRecipe) {
            return res.status(400).json({ message: 'Recipe not found' })
        }
        res.json(deletedRecipe)

    } catch (err) {
        res.status(500).json({ message: err.message})
    }
})