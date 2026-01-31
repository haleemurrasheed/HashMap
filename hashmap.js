/**
 * HashMap Implementation
 * Data structure that stores key-value pairs using hash function
 */

class HashMap {
  constructor(initialCapacity = 16, loadFactor = 0.75) {
    this.buckets = new Array(initialCapacity);
    this.capacity = initialCapacity;
    this.loadFactor = loadFactor;
    this.size = 0;
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    
    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);
    
    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }
    
    // Check if key exists (update)
    for (let i = 0; i < this.buckets[index].length; i++) {
      if (this.buckets[index][i][0] === key) {
        this.buckets[index][i][1] = value;
        return;
      }
    }
    
    // Add new entry
    this.buckets[index].push([key, value]);
    this.size++;
    
    // Check if resize needed
    if (this.size / this.capacity >= this.loadFactor) {
      this.resize();
    }
  }

  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);
    this.size = 0;
    
    for (let bucket of oldBuckets) {
      if (bucket) {
        for (let [key, value] of bucket) {
          this.set(key, value);
        }
      }
    }
  }

  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    if (!bucket) return null;
    
    for (let [storedKey, storedValue] of bucket) {
      if (storedKey === key) return storedValue;
    }
    
    return null;
  }

  has(key) {
    return this.get(key) !== null;
  }

  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    if (!bucket) return false;
    
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    
    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  keys() {
    const keysArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let [key] of bucket) {
          keysArray.push(key);
        }
      }
    }
    return keysArray;
  }

  values() {
    const valuesArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let [, value] of bucket) {
          valuesArray.push(value);
        }
      }
    }
    return valuesArray;
  }

  entries() {
    const entriesArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let entry of bucket) {
          entriesArray.push(entry);
        }
      }
    }
    return entriesArray;
  }
}

module.exports = HashMap;
