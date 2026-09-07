require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const recipeRoutes = require('./routes/recipeRoutes')

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(express.json())
app.use(cors())

// Health check / Welcome route
app.get('/', (req, res) => {
    res.json({ message: 'Mr. Cheffy API is running!' })
})

// Mount API routes
app.use('/recipes', recipeRoutes)

// Connect to MongoDB and start server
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