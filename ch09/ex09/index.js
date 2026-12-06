{
  /**
   * 単一責任原則を満たさないコード
   *
   * 図書館の本を表す Book クラス
   * 以下のメソッドを持つ
   * 貸出期限（deadline）を計算する getDeadline メソッド
   * 本を借りる rental メソッド
   * 貸出期限が近付いたらリマインドを行う remaind メソッド
   *
   * 単一責任原則を満たしていない点：
   * この Book クラスでは、getDeadline メソッドを rental, remaind メソッドが利用している
   * 仮に、remaind メソッドが 貸出期限の2日前にリマインドしたいとする
   * そこで、getDeadline メソッドの計算を、this.#rentedAt + 12 に変更することが考えられる
   * この変更を行うと、rental メソッドでの貸出期限の設定が変わってしまい、これは意図しない変更となってしまう
   */
  class Book {
    #title;
    #rented;
    #rentedAt;
    constructor(title) {
      this.#title = title;
      this.#rented = false;
      this.#rentedAt = null;
    }

    getDeadline() {
      return this.#rentedAt + 14;
    }

    rental(today) {
      this.#rented = true;
      this.#rentedAt = today;
      console.log(`返却日は ${this.getDeadline()} です`);
    }

    remind(today) {
      if (today >= this.getDeadline()) {
        console.log("返却してください");
      }
    }
  }
}

{
  /**
   * 単一責任を満たすコード
   *
   * 貸出期限の設定を RentalService クラスの rental メソッドに
   * リマインドのタイミングの設定を RemindService クラスの remind メソッド内で
   * それぞれ行うようにしている。
   * 貸出期限の設定を変えたい時は、rental メソッドのみ変更すれば良く、
   * リマインドのタイミングを変えたいときは、remind メソッドのみ変更すればよい
   * また、それぞれの変更はお互いに影響を与えないため、単一責任を満たしている
   */

  class Book {
    constructor(title) {
      this.title = title;
      this.rented = false;
      this.rentedAt = null;
      this.deadline = null;
    }
  }

  class RentalService {
    rental(book, today) {
      book.rented = true;
      book.rentedAt = today;
      book.deadline = today + 14;
      console.log(`返却日は ${book.deadline} です`);
    }
  }

  class RemindService {
    remind(book, today) {
      if (today >= book.deadline) {
        console.log("返却してください");
      }
    }
  }
}
