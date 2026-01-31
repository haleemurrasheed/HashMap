# HashMap & HashSet Implementation

## 📁 Files

- `hashmap.js` - HashMap implementation (main assignment)
- `hashset.js` - HashSet implementation (extra credit)
- `test.js` - Complete test suite for both

## 🚀 Quick Start

Simply run the test file:

```bash
node test.js
```

That's it! The test file will test both HashMap and HashSet automatically.

## 📚 What is a HashMap?

A **HashMap** stores key-value pairs and allows fast lookups:

```javascript
const map = new HashMap();
map.set('apple', 'red');
map.get('apple');  // Returns: 'red'
```

## 📚 What is a HashSet?

A **HashSet** stores only unique keys (no values):

```javascript
const set = new HashSet();
set.add('apple');
set.add('apple');  // Duplicate - ignored
set.size();        // Returns: 1
```

## ✨ Key Features

### HashMap Features:
- ✅ **Collision handling** using chaining (arrays in buckets)
- ✅ **Automatic resizing** when load factor (0.75) is reached
- ✅ **Overflow prevention** by applying modulo in hash loop
- ✅ **Update existing keys** without adding duplicates

### HashSet Features:
- ✅ **No duplicates** - automatically ignores duplicate adds
- ✅ **Built on HashMap** - reuses HashMap internally
- ✅ **Simple API** - clean and easy to use


## 🧪 Test Coverage

The test suite (`test.js`) includes:

### HashMap Tests (12 tests):
1. ✅ Adding 12 items (reaching 75% capacity)
2. ✅ Overwriting keys without changing size
3. ✅ Adding 13th item triggers resize
4. ✅ get() method returns correct values
5. ✅ has() method checks existence
6. ✅ remove() method deletes entries
7. ✅ length() method returns size
8. ✅ keys() method returns all keys
9. ✅ values() method returns all values
10. ✅ entries() method returns key-value pairs
11. ✅ clear() method empties the map
12. ✅ Collision handling works correctly

### HashSet Tests (6 tests):
1. ✅ Adding elements (duplicates ignored)
2. ✅ has() method checks existence
3. ✅ keys() method returns all keys
4. ✅ remove() method deletes keys
5. ✅ clear() method empties the set
6. ✅ Practical example: removing duplicates

✅ **Required Methods:**
- `hash(key)` - Hash function with overflow prevention
- `set(key, value)` - Add/update with auto-resize
- `get(key)` - Retrieve values
- `has(key)` - Check existence
- `remove(key)` - Delete entries
- `length()` - Get size
- `clear()` - Remove all
- `keys()` - Get all keys
- `values()` - Get all values
- `entries()` - Get all pairs

✅ **Extra Credit:**
- HashSet implementation

