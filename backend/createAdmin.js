const path = require("node:path");
const dns = require("node:dns");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

// Apply your local DNS workaround to this script too.
if (process.env.DNS_SERVERS) {
  const servers = process.env.DNS_SERVERS.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  dns.setServers(servers);
}

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!process.env.MONGODB_URI?.trim()) {
    throw new Error("MONGODB_URI is missing.");
  }

  if (!email || !email.includes("@")) {
    throw new Error("Set a valid ADMIN_EMAIL.");
  }

  if (!password || password.length < 15) {
    throw new Error("ADMIN_PASSWORD must contain at least 15 characters.");
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("ADMIN_PASSWORD must not exceed 72 UTF-8 bytes.");
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });

  // Ensure the unique email index exists.
  await User.init();

  // Do not overwrite an existing account or change its role.
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("This email already exists. No account was changed.");
  }

  // Hash the password before saving it.
  const passwordHash = await bcrypt.hash(password, 12);

  await User.create({
    email,
    passwordHash,
    role: "admin",
  });

  console.log("Admin account created successfully.");
}

createAdmin()
  .catch((error) => {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
