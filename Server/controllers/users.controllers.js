import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";
import { AUTH_COOKIE } from "../middlewares/auth.middleware.js";

const SESSION_DAYS = 1;

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000,
};

const toPublicUser = (user) => ({
  id: user.id,
  userName: user.userName,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
});

export const createUser = async (req, res, next) => {
  try {
    const { userName, firstName, lastName, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: { userName, firstName, lastName, email, password: hashedPassword },
    });
    res.status(201).json({ success: true, message: "Registered Successfully" });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  const userNameOrEmail =
    typeof req.body.userNameOrEmail === "string"
      ? req.body.userNameOrEmail.trim()
      : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!userNameOrEmail || !password) {
    return res.status(400).json({
      success: false,
      message: "User name/email and password are required",
    });
  }

  try {
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: { equals: userNameOrEmail, mode: "insensitive" } },
          { userName: userNameOrEmail },
        ],
      },
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res
        .status(400)
        .json({ success: false, message: "Wrong user name/email or password" });
    }

    const payload = toPublicUser(user);
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: `${SESSION_DAYS}d`,
    });
    res.cookie(AUTH_COOKIE, token, cookieOptions);
    res.status(200).json({ success: true, data: payload });
  } catch (error) {
    next(error);
  }
};

export const logoutUser = (req, res) => {
  const { maxAge, ...clearOptions } = cookieOptions;
  res.clearCookie(AUTH_COOKIE, clearOptions);
  res.status(200).json({ success: true, message: "Logged out" });
};

// Returns the logged-in user, or null for a visitor, so the client can restore
// a session on reload without treating "not logged in" as an error.
export const getCurrentUser = async (req, res, next) => {
  const token = req.cookies[AUTH_COOKIE];
  let payload = null;
  try {
    payload = token ? jwt.verify(token, process.env.JWT_SECRET) : null;
  } catch {
    res.clearCookie(AUTH_COOKIE);
  }
  if (!payload) return res.status(200).json({ success: true, data: null });

  try {
    const user = await prisma.user.findUnique({ where: { id: payload.id } });
    res
      .status(200)
      .json({ success: true, data: user ? toPublicUser(user) : null });
  } catch (error) {
    next(error);
  }
};
