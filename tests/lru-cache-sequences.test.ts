import assert from "node:assert/strict";
import { test } from "node:test";
import { LRUCache } from "../src/lru-cache.js";

test("取得と上書きを繰り返しても、利用順に連続して追い出す", () => {
  const cache = new LRUCache<string, number>(3);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.put("c", 3);
  assert.equal(cache.get("a"), 1);
  cache.put("b", 20);
  cache.put("d", 4);
  assert.equal(cache.get("c"), undefined);
  cache.put("e", 5);
  assert.equal(cache.get("a"), undefined);
  assert.equal(cache.get("b"), 20);
  assert.equal(cache.get("d"), 4);
  assert.equal(cache.get("e"), 5);
  assert.equal(cache.size, 3);
});

test("同じ内容のオブジェクトでも別のキーとして保持する", () => {
  const cache = new LRUCache<object, string>(2);
  const first = { id: 1 };
  const second = { id: 1 };
  cache.put(first, "first");
  cache.put(second, "second");
  assert.equal(cache.get({ id: 1 }), undefined);
  assert.equal(cache.get(first), "first");
  assert.equal(cache.get(second), "second");
  assert.equal(cache.size, 2);
});

test("追い出されたキーを再登録すると最新のエントリーになる", () => {
  const cache = new LRUCache<string, number>(2);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.put("c", 3);
  cache.put("a", 10);
  assert.equal(cache.get("b"), undefined);
  assert.equal(cache.get("c"), 3);
  assert.equal(cache.get("a"), 10);
  assert.equal(cache.size, 2);
});

test("別々のキャッシュは値と追い出し状態を共有しない", () => {
  const first = new LRUCache<string, number>(1);
  const second = new LRUCache<string, number>(1);
  first.put("a", 1);
  second.put("a", 2);
  first.put("b", 3);
  assert.equal(first.get("a"), undefined);
  assert.equal(first.get("b"), 3);
  assert.equal(second.get("a"), 2);
  assert.equal(second.get("b"), undefined);
  assert.equal(first.size, 1);
  assert.equal(second.size, 1);
});
