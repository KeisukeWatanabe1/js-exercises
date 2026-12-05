import { describe, it, expect } from "vitest";
import { instanceOf } from "./index.js";

describe("instanceOf 関数", () => {
  class A {
    constructor(a) {
      this.a = a;
    }
  }
  class B extends A {
    constructor(a, b) {
      super(a);
      this.b = b;
    }
  }
  class C extends B {
    constructor(a, b, c) {
      super(a, b);
      this.c = c;
    }
  }
  class D extends C {
    constructor(a, b, c, d) {
      super(a, b, c);
      this.d = d;
    }
  }
  class X {
    constructor(x) {
      this.x = x;
    }
  }

  it("インスタンスとそのクラスを渡すとtrueになる", () => {
    expect(instanceOf(new A(), A)).toBe(true);
  });

  it("インスタンスとプロトタイプチェーンの中間にあるクラスを渡すとtrueになる", () => {
    expect(instanceOf(new D(1, 2, 3, 4), B)).toBe(true);
  });

  it("多段に継承したインスタンスと基底クラスを渡すとtrueになる", () => {
    expect(instanceOf(new D(1, 2, 3, 4), A)).toBe(true);
  });

  it("親クラスのインスタンスと子クラスを渡すとfalseになる", () => {
    expect(instanceOf(new A(1), C)).toBe(false);
  });

  it("継承関係に無いインスタンスとクラスを渡すとfalseになる", () => {
    expect(instanceOf(new X(1), A)).toBe(false);
  });
});
