export class LinkedList {
  #head = null;
  #tail = null;

  constructor() {
    this.#head = null;
    this.#tail = null;
  }

  push(value) {
    const newNode = { value, next: null };
    if (!this.#head) {
      this.#head = newNode;
      this.#tail = newNode;
    } else {
      this.#tail.next = newNode;
      this.#tail = newNode;
    }
  }

  pushAll(...items) {
    items.forEach((item) => this.push(item));
  }

  toString() {
    let current = this.#head;
    const values = [];
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    return "[" + values.join(", ") + "]";
  }
}

export class InstrumentedLinkedList {
  #pushCount = 0;
  #linkedList;
  constructor() {
    this.#linkedList = new LinkedList();
  }

  get pushCount() {
    return this.#pushCount;
  }

  push(item) {
    this.#linkedList.push(item);
    this.#pushCount++;
  }

  pushAll(...items) {
    this.#linkedList.pushAll(...items);
    this.#pushCount += items.length;
  }

  toString() {
    return this.#linkedList.toString();
  }
}

/**
 * 要素のpush回数を記録するLinkedList
 *
 * pushAllのテストで失敗する理由：
 *
 * list.pushAll("A", "B") を呼んだ時の流れ ↓
 * 1. InstrumentedLinkedList.pushAll から super.pushAll("A", "B") を呼ぶ
 * 2. LinkedList.pushAll で this.push(item) が2回呼ばれれる
 * 3. 2.の this はInstrumentedLinkedList を指す。2.で呼ばれる push は InstrumentedLinkedList.push となる
 * 4. 2.によって、pushCount が2になる
 * 5. 1.の続きで、pushCount がさらに2足されて4になる
 *
 *
 */
// export class InstrumentedLinkedList extends LinkedList {
//   #pushCount = 0;

//   /**
//    * 要素のpush操作が行われた回数
//    */
//   get pushCount() {
//     return this.#pushCount;
//   }

//   push(item) {
//     super.push(item);
//     this.#pushCount++;
//   }

//   pushAll(...items) {
//     super.pushAll(...items);
//     this.#pushCount += items.length;
//   }
// }
