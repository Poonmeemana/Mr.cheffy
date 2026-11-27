const path = require("node:path");

// Load environment variables from backend/.env.
require("dotenv").config({ path: path.join(__dirname, ".env") });

// Use custom DNS only when configured; otherwise keep the default.
if (process.env.DNS_SERVERS) {
  const dns = require("node:dns");

  // Convert the comma-separated setting into a list of DNS servers.
  const servers = process.env.DNS_SERVERS.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  dns.setServers(servers);
}

// Stop startup if the MongoDB connection string is missing.
if (!process.env.MONGODB_URI || !process.env.MONGODB_URI.trim()) {
  console.error(
    "Startup failed: set MONGODB_URI in backend/.env or the hosting environment.",
  );
  process.exit(1);
}

// Stop startup if session signing is not configured.
if (!process.env.SESSION_SECRET?.trim()) {
  console.error("Startup failed: set SESSION_SECRET.");
  process.exit(1);
}

const isProd = process.env.NODE_ENV === "production";

// In production the frontend (Vercel) is on a different domain,
// so CORS needs its exact URL.
if (isProd && !process.env.FRONTEND_URL?.trim()) {
  console.error(
    "Startup failed: set FRONTEND_URL to your frontend's exact URL (no trailing slash).",
  );
  process.exit(1);
}

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const recipeRoutes = require("./routes/recipeRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Render (and most hosts) put a proxy in front of the app.
// Without this, Express thinks requests are HTTP and never sends
// a "secure" session cookie.
app.set("trust proxy", 1);

// Middlewares
app.use(express.json());

// Allow the frontend to send session cookies.
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// Store login sessions in MongoDB.
const sessionStore = MongoStore.create({
  mongoUrl: process.env.MONGODB_URI,
  collectionName: "sessions",
});

sessionStore.on("error", (error) => {
  console.error("Session store error:", error.code || error.name);
});

// Make req.session available to routes below this middleware.
app.use(
  session({
    name: "mrcheffy.sid",
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProd, // HTTPS in production, HTTP on localhost.
      sameSite: isProd ? "none" : "lax", // "none" lets Vercel -> Render send the cookie.
      maxAge: 1000 * 60 * 60 * 8, // 8 hours.
    },
  }),
);

// Health check / Welcome route
app.get("/", (req, res) => {
  res.json({ message: "Mr. Cheffy API is running!" });
});

// Mount API routes
app.use("/auth", authRoutes);
app.use("/recipes", recipeRoutes);

// Connect to MongoDB and start server
mongoose
  .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    // Do not print the connection string or credentials in deployment logs.
    console.error(
      `MongoDB connection failed (${error.code || error.name}). Check MONGODB_URI, database credentials, and network access.`,
    );
    process.exit(1);
  });
