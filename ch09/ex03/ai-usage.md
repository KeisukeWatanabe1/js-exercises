# index.test.js について

- toBe(undefined) よりも toBeUndefined() の方が一般的でわかりやすいと指摘された
- x というプロパティそのものがないことを確かめるべきとアドバイスをもらった。※ x に undefined が設定されている場合もテストが通ってしまうため
