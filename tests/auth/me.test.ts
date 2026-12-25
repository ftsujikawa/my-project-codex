import assert from "node:assert/strict";
import { test } from "node:test";
import jwt from "jsonwebtoken";
import { createApp } from "../../src/app.js";

test("GET /api/me preserves response bodies and applies Helmet", async (t) => {
  const previous = process.env.JWT_SECRET;
  const secret = "http-test-only";
  process.env.JWT_SECRET = secret;
  t.after(() => {
    if (previous === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previous;
  });
  const app = await createApp();
  t.after(() => app.close());
  await app.listen(0, "127.0.0.1");
  const url = `${await app.getUrl()}/api/me`;
  const user = { userId: "42" };
  const token = jwt.sign(user, secret, { noTimestamp: true });
  for (const [authorization, status, body] of [
    ["", 401, { error: "no token" }],
    ["Bearer invalid", 401, { error: "invalid token" }],
    [`Bearer ${token}`, 200, { user }],
  ] as const) {
    const response = await fetch(url, {
      headers: authorization ? { authorization } : {},
    });
    assert.equal(response.status, status);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.deepEqual(await response.json(), body);
  }
});
