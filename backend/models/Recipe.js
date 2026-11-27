const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },

  weight: {
    type: Number,
    required: true,
    validate: {
      validator: (value) => Number.isFinite(value) && value > 0,
      message: "Ingredient weight must be greater than zero.",
    },
  },
});

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String,
    required: true,
    trim: true,
  },

  image: {
    type: String,
    required: true,
    trim: true,
  },    

  cookTime: {
    type: Number,
    required: true,
    validate: {
      validator: (value) => Number.isFinite(value) && value > 0,
      message: "Cooking time must be greater than zero.",
    },
  },

  ingredients: {
    type: [ingredientSchema],
    required: true,
    validate: [
      {
        validator: (items) => Array.isArray(items) && items.length > 0,
        message: "Add at least one ingredient.",
      },
      {
        validator: (items) => {
          if (!Array.isArray(items)) return false;

          const names = items.map((item) => item?.name);

          return new Set(names).size === names.length;
        },
        message: "Ingredient names must not repeat.",
      },
      {
        validator: (items) => {
          if (!Array.isArray(items)) return false;

          const total = items.reduce(
            (sum, item) => sum + (item?.weight ?? 0),
            0,
          );

          return Math.abs(total - 100) < 0.000001;
        },
        message: "Ingredient weights must total 100.",
      },
    ],
  },

  instructions: {
    type: [
      {
        type: String,
        required: true,
        trim: true,
      },
    ],
    required: true,
    validate: {
      validator: (steps) => Array.isArray(steps) && steps.length > 0,
      message: "Add at least one instruction.",
    },
  },
});

module.exports = mongoose.model("Recipe", recipeSchema);
