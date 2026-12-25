import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";
import jwt from "jsonwebtoken";

export type AuthRequest = Request & { user?: jwt.JwtPayload | string };

@Injectable()
export class JwtGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const token = request.headers.authorization?.replace(/^Bearer /, "");
    if (!token) throw new UnauthorizedException({ error: "no token" });

    const secret = process.env.JWT_SECRET;
    if (!secret) throw new UnauthorizedException({ error: "invalid token" });
    try {
      request.user = jwt.verify(token, secret);
    } catch {
      throw new UnauthorizedException({ error: "invalid token" });
    }
    return true;
  }
}
