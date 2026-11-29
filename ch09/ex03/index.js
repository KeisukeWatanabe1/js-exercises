export class PositiveNumber {
  constructor(n) {
    if (n <= 0) {
      throw new Error("require : x > 0");
    }
    let x = n;
    this.getX = function () {
      return x;
    };

    this.setX = function (n) {
      if (n <= 0) {
        throw new Error("require : x > 0");
      }
      x = n;
    };
  }
}
