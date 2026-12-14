function hello() {
  console.log("hello, world");
}

class Dog {
  constructor(name) {
    this.name = name;
  }
  bark() {
    console.log(`${this.name}：わんわん`);
  }
}

module.exports = { hello, Dog };
