import { describe, it, expect } from "vitest";
import {
  WarriorPrototype,
  MagicWarriorPrototype,
  WarriorClass,
  MagicWarriorClass,
} from "./index.js";

describe("WarriorPrototype", () => {
  it("attack メソッドは、atk の 2倍の値を返す", () => {
    const w = new WarriorPrototype(2);
    expect(w.attack()).toBe(4);
  });
});

describe("MagicWarriorPrototype", () => {
  it("attack メソッドは戦士としての attack の値にそのインスタンスの `mgc` の値を加算した値を返す", () => {
    const mw = new MagicWarriorPrototype(2, 5);
    expect(mw.attack()).toBe(9);
  });

  it("MagicWarriorPrototype は WarriorPrototype を継承している", () => {
    const mw = new MagicWarriorPrototype();
    expect(mw instanceof WarriorPrototype).toBe(true);
  });

  it("MagicWarriorPrototype のコンストラクタは、MagicWarriorPrototype である", () => {
    const mw = new MagicWarriorPrototype();
    expect(mw.constructor).toBe(MagicWarriorPrototype);
  });
});

describe("WarriorClass", () => {
  it("attack メソッドは、atk の 2倍の値を返す", () => {
    const w = new WarriorClass(2);
    expect(w.attack()).toBe(4);
  });
});

describe("MagicWarriorClass", () => {
  it("attack メソッドは戦士としての attack の値にそのインスタンスの `mgc` の値を加算した値を返す", () => {
    const mw = new MagicWarriorClass(2, 5);
    expect(mw.attack()).toBe(9);
  });

  it("MagicWarriorClass は WarriorClass を継承している", () => {
    const mw = new MagicWarriorClass();
    expect(mw instanceof WarriorClass).toBe(true);
  });
});
