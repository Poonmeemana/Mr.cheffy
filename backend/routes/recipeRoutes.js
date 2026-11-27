const express = require("express");
const router = express.Router();

const recipeController = require("../controllers/recipeController");
const { requireLogin, requireAdmin } = require("../middleware/authMiddleware");
const requireTrustedOrigin = require("../middleware/requireTrustedOrigin");

// Public: anyone can view and match recipes.
router.get("/", recipeController.getAllRecipes);
router.get("/:id", recipeController.getRecipeById);
router.post("/match", recipeController.matchRecipes);
router.post("/match/:id", recipeController.matchRecipeById);

// Protected: only logged-in Admins can change recipes.
router.post(
  "/",
  requireTrustedOrigin,
  requireLogin,
  requireAdmin,
  recipeController.createRecipe,
);

router.patch(
  "/:id",
  requireTrustedOrigin,
  requireLogin,
  requireAdmin,
  recipeController.updateRecipe,
);

router.delete(
  "/:id",
  requireTrustedOrigin,
  requireLogin,
  requireAdmin,
  recipeController.deleteRecipe,
);

module.exports = router;
