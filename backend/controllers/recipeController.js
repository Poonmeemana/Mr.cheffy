const Recipe = require("../models/Recipe");
const { findMatchingRecipe, matchRecipe } = require("../utils/matching");

const RECIPE_FIELDS = [
  "title",
  "description",
  "image",
  "cookTime",
  "ingredients",
  "instructions",
];

// Accept only recipe fields, not arbitrary database update operators.
function getRecipeChanges(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  const keys = Object.keys(body);

  if (keys.length === 0 || keys.some((key) => !RECIPE_FIELDS.includes(key))) {
    return null;
  }

  return Object.fromEntries(keys.map((key) => [key, body[key]]));
}

// GET all recipes (GET /recipes)
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET a recipe by ID (GET /recipes/:id)
exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// MATCH Recipes by ingredients (POST /recipes/match)
exports.matchRecipes = async (req, res) => {
  try {
    const { ingredients } = req.body;
    const recipes = await Recipe.find();
    const results = findMatchingRecipe(ingredients, recipes);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// MATCH Recipe by ID (POST /recipes/match/:id)
exports.matchRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    const { ingredients } = req.body;
    const result = matchRecipe(ingredients, recipe.ingredients);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE a new recipe (POST /recipes)
exports.createRecipe = async (req, res) => {
  const data = getRecipeChanges(req.body);

  if (!data) {
    return res.status(400).json({
      message: "Provide valid recipe fields only.",
    });
  }

  try {
    const recipe = new Recipe(data);
    const savedRecipe = await recipe.save();

    return res.status(201).json(savedRecipe);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    console.error("Recipe creation failed:", err.name);

    return res.status(500).json({
      message: "Unable to create recipe.",
    });
  }
};

// UPDATE recipe by ID (PATCH /recipes/:id)
exports.updateRecipe = async (req, res) => {
  const changes = getRecipeChanges(req.body);

  if (!changes) {
    return res.status(400).json({
      message: "Provide at least one valid recipe field.",
    });
  }

  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found",
      });
    }

    // Apply changes to the document in memory.
    recipe.set(changes);

    // Check the complete resulting recipe before saving.
    await recipe.validate();

    const updatedRecipe = await recipe.save();

    return res.json(updatedRecipe);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid recipe ID or field value.",
      });
    }

    console.error("Recipe update failed:", err.name);

    return res.status(500).json({
      message: "Unable to update recipe.",
    });
  }
};

// DELETE recipe by ID (DELETE /recipes/:id)
exports.deleteRecipe = async (req, res) => {
  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!deletedRecipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    res.json(deletedRecipe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
