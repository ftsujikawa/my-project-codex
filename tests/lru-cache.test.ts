import assert from "node:assert/strict";
import { test } from "node:test";
import { LRUCache } from "../src/lru-cache.js";

test("未登録キーは undefined を返し、登録値を取得できる", () => {
  const cache = new LRUCache<string, number>(2);
  assert.equal(cache.get("missing"), undefined);
  cache.put("a", 1);
  assert.equal(cache.get("a"), 1);
  assert.equal(cache.size, 1);
});

test("get で利用順が更新され、容量超過時は最も古いキーが削除される", () => {
  const cache = new LRUCache<string, number>(2);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.get("a");
  cache.get("missing");
  cache.put("c", 3);
  assert.equal(cache.get("b"), undefined);
  assert.equal(cache.get("a"), 1);
  assert.equal(cache.get("c"), 3);
  assert.equal(cache.size, 2);
});

test("上書きは容量を増やさず、利用順を更新する", () => {
  const cache = new LRUCache<string, number>(2);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.put("a", 10);
  assert.equal(cache.size, 2);
  cache.put("c", 3);
  assert.equal(cache.get("b"), undefined);
  assert.equal(cache.get("a"), 10);
});

test("容量 0 は保持せず、容量 1 は最後のエントリーだけ保持する", () => {
  for (const capacity of [0, 1]) {
    const cache = new LRUCache<string, number>(capacity);
    cache.put("a", 1);
    cache.put("b", 2);
    assert.equal(cache.size, capacity);
    assert.equal(cache.get("a"), undefined);
    assert.equal(cache.get("b"), capacity === 0 ? undefined : 2);
  }
});

test("undefined の値とキー、オブジェクトキーでも利用順を維持する", () => {
  const cache = new LRUCache<object | undefined, number | undefined>(2);
  const key = {};
  cache.put(undefined, undefined);
  cache.put(key, 1);
  cache.get(undefined);
  cache.put({}, 2);
  assert.equal(cache.get(key), undefined);
  assert.equal(cache.size, 2);
});

test("負数、小数、非有限値、安全でない整数の容量を拒否する", () => {
  for (const capacity of [
    -1,
    1.5,
    NaN,
    Infinity,
    Number.MAX_SAFE_INTEGER + 1,
  ]) {
    assert.throws(() => new LRUCache(capacity), RangeError);
  }
});
