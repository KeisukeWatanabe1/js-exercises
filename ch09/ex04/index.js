export function WarriorPrototype(atk) {
  this.atk = atk;
}

WarriorPrototype.prototype.attack = function () {
  return this.atk * 2;
};

export function MagicWarriorPrototype(atk, mgc) {
  WarriorPrototype.call(this, atk);
  this.mgc = mgc;
}

MagicWarriorPrototype.prototype = Object.create(WarriorPrototype.prototype);
MagicWarriorPrototype.prototype.constructor = MagicWarriorPrototype;
MagicWarriorPrototype.prototype.attack = function () {
  return WarriorPrototype.prototype.attack.call(this) + this.mgc;
};

export class WarriorClass {
  constructor(atk) {
    this.atk = atk;
  }

  attack() {
    return this.atk * 2;
  }
}

export class MagicWarriorClass extends WarriorClass {
  constructor(atk, mgc) {
    super(atk);
    this.mgc = mgc;
  }

  attack() {
    return super.attack() + this.mgc;
  }
}
