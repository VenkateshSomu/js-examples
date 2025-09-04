let sname = "Venkatesh";
let res = "MR. ".concat(sname); // MR. Venkatesh
console.log(res);

let res2 = "MR. ".concat(sname, " Somu Garu");
console.log(res2); // MR. Venkatesh Somu Garu

console.log(sname.indexOf("e")); // 1 // first occurrence of 'e'
console.log(sname.indexOf("e", 2)); // 6 // -1 (search starts from index 2)
console.log(sname.lastIndexOf("e")); // 6 // last occurrence of 'e'
console.log(sname.lastIndexOf("e", 5)); // 1 // -1 (search starts from index 5)
