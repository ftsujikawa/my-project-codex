import assert from "node:assert/strict";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import OpenAI from "openai";

test("作業ディレクトリに依存せず .env のキーで初期化する", async (t) => {
  const root = mkdtempSync(join(import.meta.dirname, "fixture-"));
  const original = process.env.OPENAI_API_KEY;
  t.after(() => {
    if (original === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = original;
    rmSync(root, { recursive: true, force: true });
  });
  delete process.env.OPENAI_API_KEY;
  mkdirSync(join(root, "src"));
  const script = join(root, "src/sample.js");
  copyFileSync(new URL("../src/sample.js", import.meta.url), script);
  writeFileSync(join(root, ".env"), "OPENAI_API_KEY=test-key\n");
  const create = t.mock.method(OpenAI.Responses.prototype, "create", () => ({
    output_text: "{}",
  }));
  await import(script);
  assert.equal(process.env.OPENAI_API_KEY, "test-key");
  assert.equal(create.mock.callCount(), 1);
});
