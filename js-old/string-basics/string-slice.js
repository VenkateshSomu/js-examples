let msg = "Hello, How are you doing today?";

console.log(msg.slice(0, 8)); // Hello, H
console.log(msg.slice(7, 10)); // How

console.log(msg.toLowerCase()); // hello, how are you doing today?
console.log(msg.toUpperCase()); // HELLO, HOW ARE YOU DOING TODAY?

console.log(msg.replace("Hello", "Hi"));
console.log(msg); // Hello, How are you doing today?
console.log(msg.replace(/Hello/g, "Hi")); // Hi, How are you doing today?
console.log(msg.replace(/how/i, "where")); // Hello, where are you doing today

let x = "     Ram     S";
console.log(x); //      Ram     S
console.log(x.trim()); // Ram
console.log(x.trimStart()); // Ram    //
console.log(x.trimEnd()); //      Ram // removes spaces from end only
