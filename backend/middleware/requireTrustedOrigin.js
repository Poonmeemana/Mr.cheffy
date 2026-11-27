const trustedOrigin = process.env.FRONTEND_URL;

if (!trustedOrigin) {
  throw new Error("FRONTEND_URL is required.");
}

module.exports = function requireTrustedOrigin(req, res, next) {
  const requestOrigin = req.get("Origin");

  // Reject missing origins and requests from other websites.
  if (requestOrigin !== trustedOrigin) {
    return res.status(403).json({
      message: "Request origin is not allowed.",
    });
  }

  next();
};
