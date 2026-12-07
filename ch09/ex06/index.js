export class TypedMap {
  #map;
  #keyType;
  #valueType;
  constructor(keyType, valueType, entries) {
    this.#map = new Map();
    if (entries) {
      for (const [k, v] of entries) {
        if (typeof k !== keyType || typeof v !== valueType) {
          throw new TypeError(`Wrong type for entry [${k}, ${v}]`);
        }
        this.#map.set(k, v);
      }
    }
    this.#keyType = keyType;
    this.#valueType = valueType;
  }

  set(key, value) {
    if (typeof key !== this.#keyType) {
      throw new TypeError(`${key} is not of type ${this.#keyType}`);
    }
    if (typeof value !== this.#valueType) {
      throw new TypeError(`${value} is not of type ${this.#valueType}`);
    }
    this.#map.set(key, value);
    return this;
  }

  get(key) {
    return this.#map.get(key);
  }
}
