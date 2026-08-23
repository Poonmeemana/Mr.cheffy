require('dotenv').config()

const mongoose = require('mongoose')
const Recipe = require('./models/Recipe')
const recipes = require('./data/recipes.js')

async function seed() {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected. Seeding...')

    await Recipe.deleteMany({})
    await Recipe.insertMany(recipes)

    console.log(`Seeded ${recipes.length} recipes.`)
    await mongoose.disconnect()
}

seed().catch(err => {
    console.error(err)
    process.exit(1)
})