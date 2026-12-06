const express = require("express");
const { rateLimit } = require("express-rate-limit");
const router = express.Router();

const recipeController = require("../controllers/recipeController");
const aiController = require("../controllers/aiController");
const { requireLogin, requireAdmin } = require("../middleware/authMiddleware");
const requireTrustedOrigin = require("../middleware/requireTrustedOrigin");

// Public: anyone can view and match recipes.
router.get("/", recipeController.getAllRecipes);
router.get("/:id", recipeController.getRecipeById);
router.post("/match", recipeController.matchRecipes);
router.post("/match/:id", recipeController.matchRecipeById);

// Public but limited: each AI call costs money, so cap it per IP.
const generateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.AI_RATE_LIMIT) || 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "You've made a lot of AI recipes. Please try again in 15 minutes.",
  },
});

router.post(
  "/generate",
  requireTrustedOrigin,
  generateLimiter,
  aiController.generateRecipe,
);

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
