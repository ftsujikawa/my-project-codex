import { describe, expect, test } from "@jest/globals";
import { applyDiscount } from "../../src/lib/discount.js";

describe("applyDiscount", () => {
  describe("WELCOME10 は10%引き後に小数点以下を切り捨てる", () => {
    test.each([
      [10, 9],
      [11, 9],
      [0, 0],
      [-11, -10],
      [Number.MAX_SAFE_INTEGER, 8_106_479_329_266_892],
    ])("価格 %i なら %i を返す", (price, expected) => {
      expect(applyDiscount(price, "WELCOME10")).toBe(expected);
    });
  });

  describe("SAVE20 は20%引き後に小数点以下を切り捨てる", () => {
    test.each([
      [10, 8],
      [12, 9],
      [0, 0],
      [-11, -9],
      [Number.MAX_SAFE_INTEGER, 7_205_759_403_792_793],
    ])("価格 %i なら %i を返す", (price, expected) => {
      expect(applyDiscount(price, "SAVE20")).toBe(expected);
    });
  });

  describe("FLASH で始まるコードは0を下限に1000引く", () => {
    test.each([
      [-1, 0],
      [0, 0],
      [999, 0],
      [1000, 0],
      [1001, 1],
      [Number.MAX_SAFE_INTEGER, 9_007_199_254_739_991],
    ])("価格 %i なら %i を返す", (price, expected) => {
      expect(applyDiscount(price, "FLASH")).toBe(expected);
    });

    test("接尾辞があっても割引する", () => {
      expect(applyDiscount(1500, "FLASH2026")).toBe(500);
    });
  });

  describe("割引対象外のコード", () => {
    test.each([
      "",
      "UNKNOWN",
      "welcome10",
      "Save20",
      "flash",
      "XFLASH",
      "WELCOME10X",
      "SAVE20X",
    ])("コード %j では元の価格を返す", (code) => {
      expect(applyDiscount(1500, code)).toBe(1500);
    });
  });
});
