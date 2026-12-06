const { generateRecipeWithAI } = require("../services/aiService");
const { fetchFoodImage } = require("../services/unsplashService");
const { matchRecipe } = require("../utils/matching");

const MAX_USER_INGREDIENTS = 20;
const MAX_NAME_LENGTH = 40;

// GENERATE a recipe with AI from the user's ingredients (POST /recipes/generate)
// The result is NOT saved; an admin can save it through POST /recipes.
exports.generateRecipe = async (req, res) => {
  const { ingredients } = req.body ?? {};

  if (!Array.isArray(ingredients)) {
    return res.status(400).json({
      message: '"ingredients" must be a list of ingredient names.',
    });
  }

  const cleaned = [
    ...new Set(
      ingredients
        .filter((item) => typeof item === "string")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
    ),
  ];

  if (cleaned.length === 0) {
    return res.status(400).json({ message: "Add at least one ingredient." });
  }

  if (cleaned.length > MAX_USER_INGREDIENTS) {
    return res.status(400).json({
      message: `Use at most ${MAX_USER_INGREDIENTS} ingredients.`,
    });
  }

  if (cleaned.some((item) => item.length > MAX_NAME_LENGTH)) {
    return res.status(400).json({
      message: `Ingredient names must be at most ${MAX_NAME_LENGTH} characters.`,
    });
  }

  try {
    const { imageSearch, ...recipe } = await generateRecipeWithAI(cleaned);
    const image = await fetchFoodImage(imageSearch);
    const { score, missing } = matchRecipe(cleaned, recipe.ingredients);

    return res.json({
      recipe: { ...recipe, image: image.url },
      imageCredit: image.credit,
      score,
      missing,
    });
  } catch (err) {
    if (!err.status) {
      console.error("AI recipe generation failed:", err.name);
    }

    return res.status(err.status || 500).json({
      message: err.status ? err.message : "Unable to generate a recipe.",
    });
  }
};
