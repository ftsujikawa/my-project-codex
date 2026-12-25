import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

/** @deprecated NestJS では JwtGuard を使用してください。 */
export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "no token" });
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) return res.status(401).json({ error: "invalid token" });
    const payload = jwt.verify(token, secret);
    Object.assign(req, { user: payload });
    next();
  } catch {
    res.status(401).json({ error: "invalid token" });
  }
}
