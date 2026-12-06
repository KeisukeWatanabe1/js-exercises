function f(input) {
  const f = new Function(`return "Hello, " + ${input}`);
  console.log(f());
}

f("function() {console.log(process.env)} ()");
// 出力：
// 環境変数の一覧が表示される
// Hello, undefined
// ※ undefined となるのは上記の関数が返り値を返さないため

try {
  f("Watanabe");
} catch (err) {
  console.log(err);
  // 出力：
  // ReferenceError: Watanabe is not defined
}

// 無限ループとなる
f("function() {while (true) {1 + 1} } ()");
