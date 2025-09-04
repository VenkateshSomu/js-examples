//string + number = string
console.log("10" + 5); // 105
//number + string = string
console.log(10 + "5"); // 105

//number + number = number
console.log(10 + 5); // 15

//string - number = NaN
console.log("10" - 5); // 5
//number - string = NaN
console.log(10 - "5"); // 5
//string * number = NaN
console.log("10" * 5); // 50
//number * string = NaN
console.log(10 * "5"); // 50
//string / number = NaN
console.log("10" / 5); // 2
//number / string = NaN
console.log(10 / "5"); // 2
//string % number = NaN
console.log("10" % 5); // 0
//number % string = NaN
console.log(10 % "5"); // 0
//string + boolean = string
console.log("10" + true); // 10true
//boolean + string = string
console.log(true + "10"); // true10
//string - boolean = NaN
console.log("10" - true); // 9
//boolean - string = NaN
console.log(true - "10"); // -9
//string * boolean = NaN
console.log("10" * true); // 10

// toString conversion;

console.log(typeof (10).toString()); // string;
