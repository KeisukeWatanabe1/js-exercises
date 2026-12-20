export function mean(arr) {
  return arr.reduce((acc, cur) => acc + cur, 0) / arr.length;
}
