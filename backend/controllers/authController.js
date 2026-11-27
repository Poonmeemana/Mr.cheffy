const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Must match the cookie settings in server.js, otherwise logout
// cannot clear the cookie in production.
const isProd = process.env.NODE_ENV === "production";

/* auth/login */
exports.login = async (req, res) => {
  res.set("Cache-Control", "no-store");

  const { email, password } = req.body || {};

  // 1. ตรวจข้อมูลก่อนนำไปใช้งาน
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    email.length > 254 ||
    !password ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    return res.status(400).json({
      message: "Please provide a valid email and password.",
    });
  }

  try {
    // 2. ค้นหาบัญชี พร้อมขอ passwordHash สำหรับตรวจรหัสผ่าน
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+passwordHash");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // 3. เปรียบเทียบรหัสผ่านที่กรอกกับ hash ในฐานข้อมูล
    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // 4. เปลี่ยน session ID หลังตรวจรหัสผ่านสำเร็จ
    req.session.regenerate((error) => {
      if (error) {
        return res.status(500).json({
          message: "Unable to log in.",
        });
      }

      req.session.userId = user._id.toString();

      // 5. รอให้บันทึก session ก่อนตอบกลับ
      req.session.save((error) => {
        if (error) {
          return res.status(500).json({
            message: "Unable to save login session.",
          });
        }

        return res.json({
          message: "Logged in successfully.",
          user: {
            id: user._id,
            email: user.email,
            role: user.role,
          },
        });
      });
    });
  } catch (error) {
    console.error("Login failed:", error.name);

    return res.status(500).json({
      message: "Unable to log in.",
    });
  }
};

/* auth/me */
exports.me = async (req, res) => {
  res.set("Cache-Control", "no-store");

  // No user ID means this session is not logged in.
  if (!req.session.userId) {
    return res.status(401).json({
      message: "You are not logged in.",
    });
  }

  try {
    // Find the account and return only its public account fields.
    const user = await User.findById(req.session.userId).select(
      "_id email role",
    );

    if (!user) {
      return res.status(401).json({
        message: "Account no longer exists.",
      });
    }

    return res.json({ user });
  } catch (error) {
    console.error("Account lookup failed:", error.name);

    return res.status(500).json({
      message: "Unable to check login status.",
    });
  }
};

/* auth/logout */
exports.logout = (req, res) => {
  res.set("Cache-Control", "no-store");

  // Delete the server-side session.
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to log out.",
      });
    }

    // Clear the cookie using the same name and settings as server.js.
    res.clearCookie("mrcheffy.sid", {
      path: "/",
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
    });

    return res.json({
      message: "Logged out successfully.",
    });
  });
};
