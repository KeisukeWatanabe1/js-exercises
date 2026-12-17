# 問題

以下のページに対応する sets.cjs、stats.cjs、index.cjs を書き写して作成し、それらを Webpack で mode を none、developemnt、production のそれぞれでバンドルし、各結果が、p.276 の上のコードに対してどの様な差異があるかを、それぞれ 1 行程度で記述しなさい。

| ページ                                    | ファイル名 |
| :---------------------------------------- | :--------- |
| p.266-271 (BitSet の export の追記が必要) | sets.cjs   |
| p.277                                     | stats.cjs  |
| p.276 の下                                | index.cjs  |

なお、Webpack での各 mode でのバンドルは package.json のあるディレクトリで以下の手順で実行できます。

```sh
npm i -D webpack webpack-cli # Webpackインストール
# 以下それぞれ ./ch10/ex01/dist/main.jsが出力される
npx webpack --mode=none ./ch10/ex01/index.cjs -o ./ch10/ex01/dist
npx webpack --mode=development ./ch10/ex01/index.cjs -o ./ch10/ex01/dist
npx webpack --mode=production ./ch10/ex01/index.cjs -o ./ch10/ex01/dist
```

# 回答

## none

p.276 の上のコードでは modules というオブジェクトにファイル名をキーにしてモジュールを定義しているが、none では、`__webpack_modules__` という配列の中に定義しており、モジュールを使う時は配列のインデックスで指定している。

## development

development では p.276 の上のコードと同じく、モジュールをオブジェクト（`__webpack_modules__`）に入れている。キーはファイル名ではなくパス名で定義している。各モジュールの中身は文字列として eval で実行される。各 eval の最後の `//# sourceURL=webpack:...` でどのモジュールかが分かるようになっている。

## production

production では p.276 の上のコードと同じく、モジュールをオブジェクトに入れている。キーはファイル名ではなく数字で定義している。production は配信向けにサイズが削減される。よって、クラス名や変数名は r や e などの1文字となっている。使われないクラス (NotSet や RangeSet) が消えている。また、1行で書かれるようになっている。

## 補足：webpack のインストールと実行方法

pnpm を使っているため以下のコマンドで webpack のインストールと実行を行った

```
pnpm add -D webpack webpack-cli

pnpm exec webpack --mode=none        ./ch10/ex01/index.cjs -o ./ch10/ex01/dist/none
pnpm exec webpack --mode=development ./ch10/ex01/index.cjs -o ./ch10/ex01/dist/development
pnpm exec webpack --mode=production  ./ch10/ex01/index.cjs -o ./ch10/ex01/dist/production
```
