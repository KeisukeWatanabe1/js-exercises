# 問題

CommonJS と ES Module 以外の JavaScript のモジュール方式名を調べて記述しなさい

# 回答

JavaScript のモジュール方式として、AMD(Asynchronous Module Definition)がある。

ブラウザ上でJavaScriptモジュールを非同期に読み込むための仕様である。

もしも同期的に、インターネット越しにモジュールを読み込むのを待っていると、ページが固まってしまうため、モジュールの読み込みが終わるのを待たずに、他の処理を進める、非同期が採用された。

現在は、ES ModuleがJavaScriptの標準のモジュール方式となっており、ブラウザが非同期にモジュールを読み込むため、AMDはあまり使われなくなっている。

その他にも、UMD(Universal Module Definition)という、実行環境によって、使うモジュール方式(AMD, CommonJS等)を切り変えられるモジュール方式がある。
