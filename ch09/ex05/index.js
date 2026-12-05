export function instanceOf(object, constructor) {
  while (object) {
    if (Object.getPrototypeOf(object) === constructor.prototype) {
      return true;
    }
    object = Object.getPrototypeOf(object);
  }
  return false;
}
