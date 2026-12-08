# 問題

「SOLID 原則」とは、オブジェクト指向の設計原則として従うべき 5 つの原則である。

- 単一責任の原則 (single-responsibility principle)
- 開放閉鎖の原則（open/closed principle）
- リスコフの置換原則（Liskov substitution principle）
- インターフェース分離の原則 (Interface segregation principle)
- 依存性逆転の原則（dependency inversion principle）

1. これら 5 つの原則についてそれぞれ説明しなさい
2. 5 つの原則から任意の 1 つ以上を選び、原則を満たさないコードと原則を満たすコードの例を書きなさい
   - コードは各原則を説明するためのスケルトンコードで良く、実際に動作する必要はない

# 回答

## 単一責任の原則 (single-responsibility principle)

単一責任の原則とは、「クラスを変更する理由は1つだけであるべき」という原則である。このクラスの変更を要求するのをアクターと呼ぶ。
アクターはそのクラスを利用する者であり、人・モジュール・他のシステムを含む。
単一責任の原則を満たしていない場合、クラスの一部の修正が他の部分に影響を与えてしまう問題がある。
そのため、1つのクラスへの変更の理由は、1つ（1つのアクター）だけになるべきである。

## 開放閉鎖の原則（open/closed principle）

開放閉鎖の原則とは、「新しい機能の追加などは行いやすく、既存のコードは変更しないようにすべき」という原則である。
開放閉鎖の原則に反していると、新しい機能の追加のたびに既存コードを変更する必要があり、バグが発生したり、テストを追加する必要が出てしまう。

## リスコフの置換原則（Liskov substitution principle）

リスコフの置換原則とは、「子クラスは親クラスと置換可能でなければならない」つまり、子クラスは親クラスと同じように振舞わないといけないという原則である。利用者は親クラスの振舞を前提にコードを書くため、この原則が守られないと、どの子クラスが渡されるかによってプログラムが壊れてしまう。

## インターフェース分離の原則 (Interface segregation principle)

インターフェース分離の原則とは、「インターフェースには、それを使う側が必要とするメソッドだけを持つように小さくわけるべき」という原則である。

## 依存性逆転の原則（dependency inversion principle）

依存性逆転の原則は、2つの定義からなる。

- 上位のモジュールは下位のモジュールに依存してはならない。どちらも抽象に依存すべき
- 抽象は実装の詳細に依存してはいけない。詳細が抽象に依存すべき

例えば、以下のコードは、OrderService (上位のモジュール)がCreditCardPayment（下位のモジュール）に依存しており、依存性逆転の原則を満たしていない。
このコードでは、他の支払い方法を使いたい時、`this.payment = new CreditCardPayment()` の部分を書き換える必要がある。

```javascript
class CreditCardPayment {
  pay(amount) {}
}

class OrderService {
  constructor() {
    this.payment = new CreditCardPayment();
  }
  processOrder(amount) {
    this.payment.pay(amount);
  }
}
```

上記のコードを依存性逆転の原則を満たすようにする。1つ目の定義を満たすために、OrderService (上位のモジュール)とCreditCardPayment（下位のモジュール）を PaymentMethod（抽象）に依存するようにする。そして、2つ目の定義を満たすために、CreditCardPayment / PayPalPayment （詳細）がPaymentMethod（抽象）に依存するようにする。
これにより、修正前は、OrderService が CreditCardPayment に直接依存していたが、修正後は上位・下位のどちらも PaymentMethod に依存するようになる。下位の CreditCardPayment は、依存される側から依存する側に変わり、依存の向きが逆転している。

```javascript
class PaymentMethod {
  pay(amount) {}
}

class CreditCardPayment extends PaymentMethod {
  pay(amount) {}
}

class PayPalPayment extends PaymentMethod {
  pay(amount) {}
}

class OrderService {
  constructor(payment) {
    this.payment = payment;
  }

  processOrder(amount) {
    this.payment.pay(amount);
  }
}
```

OrderService のインスタンスを組み立てる時は以下のように書く。もしも、支払い方法を変える時は、`new OrderService(new PayPalPayment())` と変更するだけでよく、OrderService 自体は変更しなくて済むため、簡単に変更を行うことができる。

```Javascript
// OrderService のインスタンスを組み立てる時：
const service = new OrderService(new CreditCardPayment());
service.processOrder(1000);
```

## 参考

- [単一責任の原則 (Single Responsibility Principle)](https://shuji-bonji.github.io/Notes-on-SOLID-Principle/single-responsibility-principle.html)
- [オープンクローズドの原則 (Open-Closed Principle)](https://shuji-bonji.github.io/Notes-on-SOLID-Principle/open-closed-principle.html)
- [リスコフの置換原則 (Liskov Substitution Principle)](https://shuji-bonji.github.io/Notes-on-SOLID-Principle/liskov-substitution-principle.html)
- [インターフェース分離の原則 (Interface Segregation Principle)](https://shuji-bonji.github.io/Notes-on-SOLID-Principle/interface-segregation-principle.html)
- [依存性逆転の原則 (Dependency Inversion Principle)](https://shuji-bonji.github.io/Notes-on-SOLID-Principle/dependency-inversion-principle.html)
