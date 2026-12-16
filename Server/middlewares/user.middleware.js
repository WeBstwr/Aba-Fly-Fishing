import prisma from "../lib/prisma.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,30}$/;

const clean = (value) => (typeof value === "string" ? value.trim() : "");

// Checks the sign-up form and makes sure the user name and email are free.
export const validateInfo = async (req, res, next) => {
  try {
    const userName = clean(req.body.userName);
    const firstName = clean(req.body.firstName);
    const lastName = clean(req.body.lastName);
    const email = clean(req.body.email).toLowerCase();
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!userName || !firstName || !lastName || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    if (!USERNAME_PATTERN.test(userName)) {
      return res.status(400).json({
        success: false,
        message:
          "User name must be 3-30 characters: letters, numbers or underscores",
      });
    }
    if (!EMAIL_PATTERN.test(email)) {
      return res
        .status(400)
        .json({ success: false, message: "Enter a valid email address" });
    }
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const userWithUserName = await prisma.user.findUnique({
      where: { userName },
    });
    if (userWithUserName) {
      return res
        .status(400)
        .json({ success: false, message: "User name is already taken" });
    }

    const userWithEmail = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
    });
    if (userWithEmail) {
      return res
        .status(400)
        .json({ success: false, message: "Email already exists" });
    }

    req.body = { userName, firstName, lastName, email, password };
    next();
  } catch (error) {
    next(error);
  }
};
