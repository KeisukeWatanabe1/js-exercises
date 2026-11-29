export class C {
  // C.method() で呼ばれる
  // C はクラスであるため、この静的メソッドが呼ばれる
  static method() {
    return 1;
  }

  // new C().method() で呼ばれる
  // C クラスのインスタンスのため、このインスタンスメソッドが呼ばれる
  method() {
    return 2;
  }

  // C.C で参照される
  // C はクラスであるため、静的プロパティの C が参照される
  static C = class {
    // C.C.method() で呼ばれる
    // C.C はクラスであるため、この静的メソッドが呼ばれる
    static method() {
      return 3;
    }

    // new C.C().method() で呼ばれる
    // new C.C() は C.C() クラスのインスタンスであるため、このインスタンスメソッドが呼ばれる
    method() {
      return 4;
    }
  };

  // new C().C で参照される
  // new C() は C クラスのインスタンスであるため、この C プロパティが参照される
  C = class {
    // new C().C.method() で呼ばれる
    // new C().C は C クラスのインスタンスの C プロパティであり、これはクラスであるため、この静的メソッドが呼ばれる
    static method() {
      return 5;
    }

    // new new C().C().method() で呼ばれる
    // new (new C()).C() となっており、インスタンスの C プロパティを new している
    // new new C().C().method() は new C().C クラスのインスタンスのため、このインスタンスメソッドが呼ばれる
    method() {
      return 6;
    }
  };
}
