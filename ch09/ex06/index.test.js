import { describe, it, expect } from "vitest";
import { TypedMap } from "./index.js";

describe("TypedMap クラス", () => {
  it("keyType と entries のキーの型が異なって初期化すると TypeError となる", () => {
    expect(() => {
      new TypedMap("string", "number", [[1, 1]]);
    }).toThrow("Wrong type for entry [1, 1]");
  });

  it("valueType と entries の値の型が異なって初期化すると TypeError となる", () => {
    expect(() => {
      new TypedMap("string", "number", [["a", "b"]]);
    }).toThrow("Wrong type for entry [a, b]");
  });

  it("初期化時に渡した entries を get で取り出せる", () => {
    const m = new TypedMap("string", "number", [
      ["a", 1],
      ["b", 2],
    ]);
    expect(m.get("b")).toBe(2);
  });

  it("set した値を get で取り出せる", () => {
    const m = new TypedMap("string", "number", [
      ["a", 1],
      ["b", 2],
    ]);
    m.set("c", 3);
    expect(m.get("c")).toBe(3);
  });

  it("初期化時に渡した keyType と 異なるキーの型を set すると TypeError となる", () => {
    const m = new TypedMap("string", "number");
    expect(() => {
      m.set(1, 1);
    }).toThrow("1 is not of type string");
  });

  it("初期化時に渡した valueType と 異なる値の型を set すると TypeError となる", () => {
    const m = new TypedMap("string", "number");
    expect(() => {
      m.set("a", "b");
    }).toThrow("b is not of type number");
  });

  it("TypedMap は Map を継承していない", () => {
    expect(new TypedMap()).not.toBeInstanceOf(Map);
  });

  it("set は自分自身を返す", () => {
    const m = new TypedMap("string", "number");
    expect(m.set("a", 1)).toBe(m);
  });

  it("forEach のコールバックは、(値、キー、TypedMap 自身) を受け取る", () => {
    const m = new TypedMap("string", "number", [
      ["a", 1],
      ["b", 2],
    ]);
    const calls = [];
    m.forEach((value, key, map) => {
      calls.push([value, key, map]);
    });
    expect(calls).toEqual([
      [1, "a", m],
      [2, "b", m],
    ]);
  });
});
