import jwt from "jsonwebtoken";

export const AUTH_COOKIE = "fly_fishing_access_token";

export const authenticateToken = (req, res, next) => {
  const token = req.cookies[AUTH_COOKIE];
  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Please log in to continue" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.clearCookie(AUTH_COOKIE);
    res
      .status(401)
      .json({ success: false, message: "Session expired, please log in again" });
  }
};
