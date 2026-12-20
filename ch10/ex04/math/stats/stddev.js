export function stddev(arr) {
  const mean = arr.reduce((acc, cur) => acc + cur, 0) / arr.length;
  const meanSq = arr.reduce((acc, cur) => acc + cur ** 2, 0) / arr.length;
  const variance = meanSq - mean ** 2;
  return Math.sqrt(variance);
}
