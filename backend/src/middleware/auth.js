import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: { message: "Authorization token is required" } });
  }

  const token = header.slice(7).trim();
  if (!token) {
    return res
      .status(401)
      .json({ error: { message: "Authorization token is required" } });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload?.sub) {
      return res
        .status(401)
        .json({ error: { message: "Invalid or expired token" } });
    }

    req.user = { id: payload.sub };
    next();
  } catch {
    return res
      .status(401)
      .json({ error: { message: "Invalid or expired token" } });
  }
}