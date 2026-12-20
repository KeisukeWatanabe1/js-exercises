export default class Complex {
  constructor(re, im) {
    this.re = re;
    this.im = im;
  }
  abs() {
    return Math.hypot(this.re, this.im);
  }
}
