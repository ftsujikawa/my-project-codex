import assert from "node:assert/strict";
import { test } from "node:test";
import { type ExecutionContext, UnauthorizedException } from "@nestjs/common";
import jwt from "jsonwebtoken";
import { type AuthRequest, JwtGuard } from "../../src/auth/jwt.guard.js";

test("JwtGuard verifies signatures, expiration and missing credentials", (t) => {
  const previous = process.env.JWT_SECRET;
  t.after(() => {
    if (previous === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previous;
  });
  const secret = "unit-test-only";
  process.env.JWT_SECRET = secret;
  const guard = new JwtGuard();
  const request = { headers: {} } as AuthRequest;
  const context = {
    switchToHttp: () => ({ getRequest: () => request }),
  } as ExecutionContext;
  const payload = { userId: "42" };
  const token = jwt.sign(payload, secret, { noTimestamp: true });
  for (const authorization of [token, `Bearer ${token}`]) {
    request.headers.authorization = authorization;
    assert.equal(guard.canActivate(context), true);
    assert.deepEqual(request.user, payload);
  }
  for (const authorization of [
    undefined,
    "Bearer ",
    "bad",
    jwt.sign(payload, "other"),
    jwt.sign({ ...payload, exp: 1 }, secret),
    token,
  ]) {
    if (authorization === token) delete process.env.JWT_SECRET;
    request.headers.authorization = authorization;
    assert.throws(
      () => guard.canActivate(context),
      (error) => {
        assert.ok(error instanceof UnauthorizedException);
        assert.equal(error.getStatus(), 401);
        assert.deepEqual(error.getResponse(), {
          error:
            !authorization || authorization === "Bearer "
              ? "no token"
              : "invalid token",
        });
        return true;
      },
    );
  }
});
