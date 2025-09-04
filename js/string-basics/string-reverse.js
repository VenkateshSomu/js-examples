var str = "Venkatesh Somu";

function reverseString() {
  let l = [];
  for (let i = 0; i < str.length; i++) {
    l.push(str[str.length - 1 - i]);
  }
  return l.join("");
}

function reverseString2() {
  let l = [];
  for (let i = str.length; i >= 0; i--) {
    l.push(str[i]);
  }
  return l.join("");
}

function reverseString3() {
  return str.split("").reverse().join("");
  //     let l = str.split("");
  //   l.reverse();
  //   return l.join("");
}

function reverseString4() {
  let l = [];
  for (let i = str.length; i >= 0; i--) {
    l.push(str.charAt(i));
  }
  return l.join("");
}

console.log(reverseString(str));
console.log(reverseString2(str));
console.log(reverseString3(str));
console.log(reverseString4(str));
