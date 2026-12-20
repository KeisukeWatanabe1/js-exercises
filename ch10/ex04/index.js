import Complex from "./math/complex.js";
import { mean as average, stddev } from "./math/stats.js";

const c = new Complex(3, 4);
console.log(c.abs());

const arr = [0, 1, 2, 3];
console.log(average(arr));
console.log(stddev(arr));
