const { hello, Dog } = require("./module.cjs");

hello();

const dog = new Dog("ハチ公");
dog.bark();
