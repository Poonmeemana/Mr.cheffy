const User = require("../models/User");

// Check whether the session belongs to an existing account.
exports.requireLogin = async (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "Please log in.",
    });
  }

  try {
    const user = await User.findById(req.session.userId).select(
      "_id email role",
    );

    if (!user) {
      return res.status(401).json({
        message: "Please log in.",
      });
    }

    // Make the account available to the next middleware.
    req.user = user;

    next();
  } catch (error) {
    console.error("Authentication check failed:", error.name);

    return res.status(500).json({
      message: "Unable to verify your account.",
    });
  }
};

// Run this after requireLogin.
exports.requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required.",
    });
  }

  next();
};
