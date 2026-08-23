const mongoose = require('mongoose')

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    image: {
        type: String,
        required: true
    },

    cookTime: {
        type: Number,
        required: true
    },

    ingredients: {
        type: [{
            name: { type: String, required: true },
            weight: { type: Number, required: true }
        }],
        required: true
    },

    instructions: {
        type: [String],
        required: true
    }
})

const Recipe = mongoose.model('Recipe', recipeSchema)

module.exports = Recipe