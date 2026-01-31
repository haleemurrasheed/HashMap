/**
 * HashSet Implementation (Extra Credit)
 * Stores only unique keys (no values)
 * Uses HashMap internally
 */

const HashMap = require('./hashmap');

class HashSet {
  constructor(initialCapacity = 16, loadFactor = 0.75) {
    this.map = new HashMap(initialCapacity, loadFactor);
  }

  add(key) {
    this.map.set(key, true);
  }

  has(key) {
    return this.map.has(key);
  }

  remove(key) {
    return this.map.remove(key);
  }

  size() {
    return this.map.length();
  }

  clear() {
    this.map.clear();
  }

  keys() {
    return this.map.keys();
  }

  values() {
    return this.map.keys();
  }

  entries() {
    return this.map.keys();
  }
}

module.exports = HashSet;
