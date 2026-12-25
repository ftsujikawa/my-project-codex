import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { type AuthRequest, JwtGuard } from "../auth/jwt.guard.js";

@Controller("api")
@UseGuards(JwtGuard)
export class MeController {
  @Get("me")
  me(@Req() request: AuthRequest) {
    return { user: request.user };
  }
}
