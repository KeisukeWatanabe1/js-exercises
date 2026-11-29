import { describe, it, expect } from "vitest";
import { PositiveNumber } from "./index.js";

describe("PositiveNumber クラス", () => {
  it("0より大きい値で初期化できる", () => {
    const positiveNumber = new PositiveNumber(7);
    expect(positiveNumber.getX()).toBe(7);
  });

  it("0で初期化するとエラーになる", () => {
    expect(() => {
      new PositiveNumber(0);
    }).toThrow("require : x > 0");
  });

  it("0より小さい値で初期化するとエラーになる", () => {
    expect(() => {
      new PositiveNumber(-2);
    }).toThrow("require : x > 0");
  });

  it("0より大きい値で更新できる", () => {
    const positiveNumber = new PositiveNumber(7);
    positiveNumber.setX(3);
    expect(positiveNumber.getX()).toBe(3);
  });

  it("0で更新するとエラーになる", () => {
    const positiveNumber = new PositiveNumber(7);
    expect(() => {
      positiveNumber.setX(0);
    }).toThrow("require : x > 0");
  });

  it("0より小さい値で更新するとエラーになる", () => {
    const positiveNumber = new PositiveNumber(7);
    expect(() => {
      positiveNumber.setX(-3);
    }).toThrow("require : x > 0");
  });

  it("xを直接読むことができない", () => {
    const positiveNumber = new PositiveNumber(7);
    expect(positiveNumber.x).toBeUndefined();
    expect(positiveNumber).not.toHaveProperty("x");
  });

  it("xに直接値をセットできない", () => {
    const positiveNumber = new PositiveNumber(7);
    positiveNumber.x = 3;
    expect(positiveNumber.getX()).toBe(7);
  });
});
