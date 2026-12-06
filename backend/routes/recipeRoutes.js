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

// Public but limited: protects the AI plan from abuse.
// AI_RATE_LIMIT recipes per AI_RATE_WINDOW_MINUTES for each IP (default 5 per 1 minute).
const aiRateWindowMinutes = Number(process.env.AI_RATE_WINDOW_MINUTES) || 1;

const generateLimiter = rateLimit({
  windowMs: aiRateWindowMinutes * 60 * 1000,
  limit: Number(process.env.AI_RATE_LIMIT) || 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: `You've made a lot of AI recipes. Please wait ${aiRateWindowMinutes} minute${aiRateWindowMinutes === 1 ? "" : "s"} and try again.`,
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
