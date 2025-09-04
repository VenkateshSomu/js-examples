// https://www.youtube.com/watch?v=Ohwr_gngBeA
function createSecret() {
  let secret = "venkatesh";
  return {
    getSecret: function () {
      return secret;
    },
    setSecret: function (str) {
      secret = str;
    },
  };
}

const x = createSecret();
console.log(x.getSecret());
console.log(x.setSecret("Somu"));
console.log(x.getSecret());

//
function myFunctions() {
  let functions = [];
  for (let i = 0; i < 3; i++) {
    functions.push(function () {
      return i;
    });
  }
  return functions;
}

const x2 = myFunctions();
console.log(x2);
console.log(x2[0]());
console.log(x2[1]());
console.log(x2[2]());

// Write a program to scan the name of the user and say hello to them.
function greetUser() {
  let name = prompt("Enter your name:");
  return function () {
    return `Hello, ${name}!`;
  };
}
