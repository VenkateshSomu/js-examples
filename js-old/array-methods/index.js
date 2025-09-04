let arr = [1, 2, 3, 4, 5];

// 1) values()
let values = arr.values();
for (let value of values) {
  console.log(value); // 1 2 3 4 5
}

// 2) length
console.log(arr.length); // 5

// 3) reverse()
console.log(arr.reverse()); // [5, 4, 3, 2, 1]

// 4) sort()
console.log(arr.sort((a, b) => b - a)); // [5, 4, 3, 2, 1]

// 5) fill()
console.log(arr.fill(0)); // [0, 0, 0, 0, 0]
console.log(arr.fill(1, 1, 3)); // [0, 1, 1, 0, 0] // fill from index 1 to index 3 with value 1

// 6) push()
arr = [1, 2, 3];
arr.push(4);
console.log(arr); // [1, 2, 3, 4]

// 7) pop()
arr.pop();
console.log(arr); // [1, 2, 3]

// 8) shift()
arr.shift();
console.log(arr); // [2, 3]

// 9) unshift()
arr.unshift(0);
console.log(arr); // [0, 2, 3]

// 10) concat()
let arr2 = [4, 5];
let combined = arr.concat(arr2);
console.log(combined); // [0, 2, 3, 4, 5]

// 11) slice()
console.log(combined.slice(1, 4)); // [2, 3, 4]

// 12) splice()
combined.splice(2, 1, 99); // remove 1 item at index 2, insert 99
console.log(combined); // [0, 2, 99, 4, 5]

// 13) indexOf()
console.log(combined.indexOf(99)); // 2

// 14) includes()
console.log(combined.includes(4)); // true

// 15) forEach()
combined.forEach((item, idx) => {
  console.log(`Index ${idx}: ${item}`);
});

// 16) map()
let doubled = combined.map((x) => x * 2);
console.log(doubled); // [0, 4, 198, 8, 10]

// 17) filter()
let filtered = combined.filter((x) => x > 4);
console.log(filtered); // [99, 5]

// 18) reduce()
let sum = combined.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 110

// 19) find()
let found = combined.find((x) => x > 10);
console.log(found); // 99

// 20) findIndex()
let foundIdx = combined.findIndex((x) => x === 99);
console.log(foundIdx); // 2

// 21) every()
console.log(combined.every((x) => x > 0)); // false

// 22) some()
console.log(combined.some((x) => x > 50)); // true

// 23) join()
console.log(combined.join("-")); // "0-2-99-4-5"

// 24) flat()
let nested = [1, [2, [3, 4]], 5];
console.log(nested.flat()); // [1, 2, [3, 4], 5]
console.log(nested.flat(2)); // [1, 2, 3, 4, 5]

// 25) toString()
console.log(combined.toString()); // "0,2,99,4,5"

// 26) from()
let str = "hello";
let chars = Array.from(str);
console.log(chars); // ['h', 'e', 'l', 'l', 'o']

let numbers = Array.from({ length: 5 }, (_, i) => i + 1);
console.log(numbers); // [1, 2, 3, 4, 5]
