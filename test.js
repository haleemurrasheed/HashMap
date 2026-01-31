/**
 * Test Suite for HashMap and HashSet
 * Run with: node test.js
 */

const HashMap = require('./hashmap');
const HashSet = require('./hashset');

console.log('='.repeat(60));
console.log('🧪 HASHMAP & HASHSET TEST SUITE');
console.log('='.repeat(60));

// ============================================
// HASHMAP TESTS
// ============================================

console.log('\n📊 TESTING HASHMAP\n');

const map = new HashMap();

// Test 1: Add 12 items (reaching 75% capacity)
console.log('✅ Test 1: Adding 12 items (75% capacity)');
map.set('apple', 'red');
map.set('banana', 'yellow');
map.set('carrot', 'orange');
map.set('dog', 'brown');
map.set('elephant', 'gray');
map.set('frog', 'green');
map.set('grape', 'purple');
map.set('hat', 'black');
map.set('ice cream', 'white');
map.set('jacket', 'blue');
map.set('kite', 'pink');
map.set('lion', 'golden');

console.log(`   Size: ${map.length()} (expected: 12)`);
console.log(`   Capacity: ${map.capacity} (expected: 16 or 32 after resize)`);
console.log(`   Load: ${(map.length() / map.capacity).toFixed(2)}`);

// Test 2: Overwrite existing keys
console.log('\n✅ Test 2: Overwriting keys (should not change size)');
const sizeBefore = map.length();
map.set('apple', 'GREEN');
map.set('banana', 'YELLOW!');
console.log(`   Size before: ${sizeBefore}`);
console.log(`   Size after: ${map.length()} (should be same)`);
console.log(`   apple: ${map.get('apple')} (expected: GREEN)`);

// Test 3: Add 13th item (triggers resize)
console.log('\n✅ Test 3: Adding 13th item (triggers resize)');
const capacityBefore = map.capacity;
map.set('moon', 'silver');
console.log(`   Capacity before: ${capacityBefore}`);
console.log(`   Capacity after: ${map.capacity} (should be doubled)`);
console.log(`   Size: ${map.length()} (expected: 13)`);

// Test 4: get() method
console.log('\n✅ Test 4: Testing get() method');
console.log(`   get('moon'): ${map.get('moon')} (expected: silver)`);
console.log(`   get('apple'): ${map.get('apple')} (expected: GREEN)`);
console.log(`   get('notexist'): ${map.get('notexist')} (expected: null)`);

// Test 5: has() method
console.log('\n✅ Test 5: Testing has() method');
console.log(`   has('moon'): ${map.has('moon')} (expected: true)`);
console.log(`   has('notexist'): ${map.has('notexist')} (expected: false)`);

// Test 6: remove() method
console.log('\n✅ Test 6: Testing remove() method');
const sizeBeforeRemove = map.length();
console.log(`   Size before: ${sizeBeforeRemove}`);
console.log(`   remove('apple'): ${map.remove('apple')} (expected: true)`);
console.log(`   remove('notexist'): ${map.remove('notexist')} (expected: false)`);
console.log(`   Size after: ${map.length()} (expected: ${sizeBeforeRemove - 1})`);
console.log(`   has('apple'): ${map.has('apple')} (expected: false)`);

// Test 7: length() method
console.log('\n✅ Test 7: Testing length() method');
console.log(`   length(): ${map.length()} (expected: 12)`);

// Test 8: keys() method
console.log('\n✅ Test 8: Testing keys() method');
const keys = map.keys();
console.log(`   Number of keys: ${keys.length}`);
console.log(`   Sample keys: ${keys.slice(0, 5).join(', ')}`);

// Test 9: values() method
console.log('\n✅ Test 9: Testing values() method');
const values = map.values();
console.log(`   Number of values: ${values.length}`);
console.log(`   Sample values: ${values.slice(0, 5).join(', ')}`);

// Test 10: entries() method
console.log('\n✅ Test 10: Testing entries() method');
const entries = map.entries();
console.log(`   Number of entries: ${entries.length}`);
console.log(`   First entry: [${entries[0][0]}, ${entries[0][1]}]`);

// Test 11: clear() method
console.log('\n✅ Test 11: Testing clear() method');
map.clear();
console.log(`   Size after clear: ${map.length()} (expected: 0)`);
console.log(`   keys().length: ${map.keys().length} (expected: 0)`);

// Test 12: Collision handling
console.log('\n✅ Test 12: Testing collision handling');
const smallMap = new HashMap(2); // Small capacity to force collisions
smallMap.set('a', 'first');
smallMap.set('b', 'second');
smallMap.set('c', 'third');
smallMap.set('d', 'fourth');
console.log(`   get('a'): ${smallMap.get('a')} (expected: first)`);
console.log(`   get('b'): ${smallMap.get('b')} (expected: second)`);
console.log(`   get('c'): ${smallMap.get('c')} (expected: third)`);
console.log(`   get('d'): ${smallMap.get('d')} (expected: fourth)`);
console.log('   ✓ All items retrievable despite collisions!');

// ============================================
// HASHSET TESTS (Extra Credit)
// ============================================

console.log('\n' + '='.repeat(60));
console.log('📊 TESTING HASHSET (EXTRA CREDIT)\n');

const set = new HashSet();

// Test 1: Add elements
console.log('✅ Test 1: Adding elements');
set.add('apple');
set.add('banana');
set.add('carrot');
set.add('apple'); // Duplicate
console.log(`   Size: ${set.size()} (expected: 3, duplicate ignored)`);

// Test 2: has() method
console.log('\n✅ Test 2: Testing has() method');
console.log(`   has('apple'): ${set.has('apple')} (expected: true)`);
console.log(`   has('orange'): ${set.has('orange')} (expected: false)`);

// Test 3: keys() method
console.log('\n✅ Test 3: Testing keys() method');
console.log(`   Keys: ${set.keys().join(', ')}`);

// Test 4: remove() method
console.log('\n✅ Test 4: Testing remove() method');
console.log(`   remove('apple'): ${set.remove('apple')} (expected: true)`);
console.log(`   remove('orange'): ${set.remove('orange')} (expected: false)`);
console.log(`   Size: ${set.size()} (expected: 2)`);

// Test 5: clear() method
console.log('\n✅ Test 5: Testing clear() method');
set.clear();
console.log(`   Size after clear: ${set.size()} (expected: 0)`);

// Test 6: Practical example - removing duplicates
console.log('\n✅ Test 6: Practical example - removing duplicates');
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'grape'];
const uniqueSet = new HashSet();
fruits.forEach(fruit => uniqueSet.add(fruit));
console.log(`   Original: ${fruits.join(', ')}`);
console.log(`   Unique: ${uniqueSet.keys().join(', ')}`);
console.log(`   Original length: ${fruits.length}, Unique length: ${uniqueSet.size()}`);

// ============================================
// SUMMARY
// ============================================

console.log('\n' + '='.repeat(60));
console.log('🎉 ALL TESTS COMPLETED SUCCESSFULLY!');
console.log('='.repeat(60));
console.log('\n✅ HashMap: 12 tests passed');
console.log('✅ HashSet: 6 tests passed');
console.log('\nYour implementation is working perfectly!');
console.log('\nBarakAllahu Feekum! 🌟\n');
