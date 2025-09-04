/*
// Ex-1 clousres

// A closure is a function that has access to its own scope, the outer function's scope, and the global scope.
// It allows the inner function to remember the environment in which it was created, even after the
// outer function has finished executing.
// This is useful for data encapsulation and creating private variables.
// Example of a closure

function outerFunner() {
  let outerVar = "I am outer";

  function innerFunction() {
    let innerVar = "I'm inner variable";
    console.log("Outer:", outerVar, ", inner:", innerVar);
  }
  //   innerFunction();
  return innerFunction;
}
const x = outerFunner(); // Outer: I am outer inner: I'm inner variable
console.log(x);
x(); // Outer: I am outer inner: I'm inner variable
 */

// give 10 examples of closures in js

// Example 1: Simple Closure
function makeCounter() {
  let count = 0; // Private variable

  return function () {
    count += 1; // Accessing the private variable
    return count;
  };
}
const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Example 2: Closure with Parameters
function createMultiplier(factor) {
  return function (x) {
    return x * factor; // Accessing the factor variable
  };
}
const double = createMultiplier(2);
console.log(double(5)); // 10
const triple = createMultiplier(3);
console.log(triple(5)); // 15

// Example 3: Closure with Private Variables
function createSecret() {
  let secret = "hidden";
  return {
    getSecret: function () {
      return secret; // Accessing the private variable
    },
    setSecret: function (newSecret) {
      secret = newSecret; // Modifying the private variable
    },
  };
}
const secretObj = createSecret();
console.log(secretObj.getSecret()); // hidden
secretObj.setSecret("revealed");
console.log(secretObj.getSecret()); // revealed

// Example 4: Closure in a Loop
function createFunctions() {
  let functions = [];
  for (let i = 0; i < 3; i++) {
    functions.push(function () {
      return i; // Accessing the loop variable
    });
  }
  return functions;
}
const funcs = createFunctions();
console.log(funcs[0]()); // 0
console.log(funcs[1]()); // 1
console.log(funcs[2]()); // 2

// Example 5: Closure with Event Handlers
function setupButton(buttonId) {
  let count = 0; // Private variable

  document.getElementById(buttonId).addEventListener("click", function () {
    count += 1; // Accessing the private variable
    console.log(`Button clicked ${count} times`);
  });
}

setupButton("myButton"); // Assuming there's a button with id "myButton"

// Example 6: Closure for Data Privacy
// add question or show the question like information before starting the below examples, like add a comment,"Write a function to use the closure something like that"

// Example 6: Closure for Data Privacy

// here I need like create a bank account with deposit, withdraw and get balance methods
// This example demonstrates how closures can be used to create private variables and methods.
function createBankAccount(initialBalance) {
  let balance = initialBalance; // Private variable

  return {
    deposit: function (amount) {
      balance += amount; // Accessing the private variable
      console.log(`Deposited: ${amount}, New Balance: ${balance}`);
    },
    withdraw: function (amount) {
      if (amount <= balance) {
        balance -= amount; // Accessing the private variable
        console.log(`Withdrew: ${amount}, New Balance: ${balance}`);
      } else {
        console.log("Insufficient funds");
      }
    },
    getBalance: function () {
      return balance; // Accessing the private variable
    },
  };
}
const account = createBankAccount(100);
account.deposit(50); // Deposited: 50, New Balance: 150
account.withdraw(30); // Withdrew: 30, New Balance: 120
console.log(account.getBalance()); // 120
account.withdraw(200); // Insufficient funds

// Example 7: Closure for Memoization
function memoize(fn) {
  const cache = {}; // Private cache variable

  return function (...args) {
    const key = JSON.stringify(args); // Create a unique key for the arguments
    if (cache[key]) {
      return cache[key]; // Return cached result if available
    }
    const result = fn(...args); // Call the original function
    cache[key] = result; // Store the result in the cache
    return result;
  };
}

function slowSquare(x) {
  console.log("Calculating square...");
  return x * x;
}
const memoizedSquare = memoize(slowSquare);
console.log(memoizedSquare(5)); // Calculating square... 25
console.log(memoizedSquare(5)); // 25 (cached result, no calculation)
// Example 8: Closure for Function Factories
function createAdder(x) {
  return function (y) {
    return x + y; // Accessing the outer variable x
  };
}
const addFive = createAdder(5);
console.log(addFive(10)); // 15
const addTen = createAdder(10);
console.log(addTen(5)); // 15

// Example 9: Closure for Maintaining State
function createCounter() {
  let count = 0; // Private variable

  return {
    increment: function () {
      count += 1; // Accessing the private variable
      return count;
    },
    decrement: function () {
      count -= 1; // Accessing the private variable
      return count;
    },
    getCount: function () {
      return count; // Accessing the private variable
    },
  };
}
const counterObj = createCounter();
console.log(counterObj.increment()); // 1
console.log(counterObj.increment()); // 2
console.log(counterObj.decrement()); // 1
console.log(counterObj.getCount()); // 1
// Example 10: Closure for Function Composition
function compose(...fns) {
  return function (value) {
    return fns.reduceRight((acc, fn) => fn(acc), value); // Accessing the value through closures
  };
}
function addOne(x) {
  return x + 1;
}
function multiplyByTwo(x) {
  return x * 2;
}
const composedFunction = compose(multiplyByTwo, addOne);
console.log(composedFunction(3)); // (3 + 1) * 2 = 8
// Example 11: Closure for Delayed Execution
function delayedGreeting(name) {
  return function () {
    console.log(`Hello, ${name}!`); // Accessing the name variable
  };
}
const greetJohn = delayedGreeting("John");
setTimeout(greetJohn, 1000); // Hello, John! (after 1 second delay)
// Example 12: Closure for Dynamic Function Creation
function createLogger(prefix) {
  return function (message) {
    console.log(`${prefix}: ${message}`); // Accessing the prefix variable
  };
}
const infoLogger = createLogger("INFO");
infoLogger("This is an info message"); // INFO: This is an info message
const errorLogger = createLogger("ERROR");
errorLogger("This is an error message"); // ERROR: This is an error message
// Example 13: Closure for Custom Iterators
function createRangeIterator(start, end) {
  let current = start; // Private variable

  return {
    next: function () {
      if (current < end) {
        return { value: current++, done: false }; // Accessing the private variable
      } else {
        return { done: true }; // End of iteration
      }
    },
  };
}
const rangeIterator = createRangeIterator(1, 5);
console.log(rangeIterator.next()); // { value: 1, done: false }
console.log(rangeIterator.next()); // { value: 2, done: false }
console.log(rangeIterator.next()); // { value: 3, done: false }
console.log(rangeIterator.next()); // { value: 4, done: false }
console.log(rangeIterator.next()); // { done: true }
// Example 14: Closure for Throttling
function throttle(fn, delay) {
  let lastCall = 0; // Private variable

  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now; // Update the last call time
      return fn(...args); // Call the original function
    }
  };
}
function logMessage(message) {
  console.log(message);
}
const throttledLog = throttle(logMessage, 2000);
throttledLog("Message 1"); // Message 1
setTimeout(() => throttledLog("Message 2"), 1000); // (ignored, within throttle delay)
setTimeout(() => throttledLog("Message 3"), 3000); // Message 3 (after throttle delay)
// Example 15: Closure for Debouncing
function debounce(fn, delay) {
  let timeoutId; // Private variable

  return function (...args) {
    clearTimeout(timeoutId); // Clear previous timeout
    timeoutId = setTimeout(() => {
      fn(...args); // Call the original function after delay
    }, delay);
  };
}
function search(query) {
  console.log(`Searching for: ${query}`);
}
const debouncedSearch = debounce(search, 500);
debouncedSearch("apple"); // (ignored, within debounce delay)
setTimeout(() => debouncedSearch("banana"), 300); // (ignored, within debounce delay)
setTimeout(() => debouncedSearch("cherry"), 600); // Searching for: cherry
// Example 16: Closure for Function Binding
function bindContext(fn, context) {
  return function (...args) {
    return fn.apply(context, args); // Call the original function with the specified context
  };
}
function greet() {
  console.log(`Hello, ${this.name}!`);
}
const person = { name: "Alice" };
const boundGreet = bindContext(greet, person);
boundGreet(); // Hello, Alice!
// Example 17: Closure for Custom Event Emitters
function createEventEmitter() {
  const events = {}; // Private variable to store event listeners

  return {
    on: function (event, listener) {
      if (!events[event]) {
        events[event] = []; // Initialize the event array if it doesn't exist
      }
      events[event].push(listener); // Add the listener to the event
    },
    emit: function (event, ...args) {
      if (events[event]) {
        events[event].forEach((listener) => listener(...args)); // Call each listener for the event
      }
    },
  };
}
const emitter = createEventEmitter();
emitter.on("data", (data) => console.log(`Data received: ${data}`));
emitter.emit("data", "Hello, World!"); // Data received: Hello, World!
emitter.emit("data", "Another message"); // Data received: Another message
// Example 18: Closure for Custom Promises
function createCustomPromise(executor) {
  let resolve, reject; // Private variables

  const promise = new Promise((res, rej) => {
    resolve = res; // Assign the resolve function
    reject = rej; // Assign the reject function
    executor(resolve, reject); // Call the executor with resolve and reject
  });

  return {
    promise,
    resolve,
    reject,
  };
}
function asyncTask(resolve, reject) {
  setTimeout(() => {
    resolve("Task completed successfully!"); // Resolve the promise after 1 second
  }, 1000);
}
const customPromise = createCustomPromise(asyncTask);
customPromise.promise.then((result) => console.log(result)); // Task completed successfully!
customPromise.resolve("Manually resolved!"); // Manually resolve the promise
customPromise.promise.then((result) => console.log(result)); // Manually resolved!
// Example 19: Closure for Custom Setters and Getters
function createPerson(name) {
  let age = 0; // Private variable

  return {
    getName: function () {
      return name; // Accessing the name variable
    },
    getAge: function () {
      return age; // Accessing the private variable
    },
    setAge: function (newAge) {
      if (newAge >= 0) {
        age = newAge; // Modifying the private variable
      } else {
        console.log("Invalid age");
      }
    },
  };
}
const person2 = createPerson("Bob");
console.log(person2.getName()); // Bob
console.log(person2.getAge()); // 0
person2.setAge(25);
console.log(person2.getAge()); // 25
person2.setAge(-5); // Invalid age

// Example 20: Closure for Custom Iterables
function createIterable(arr) {
  let index = 0; // Private variable

  return {
    next: function () {
      if (index < arr.length) {
        return { value: arr[index++], done: false }; // Accessing the private variable
      } else {
        return { done: true }; // End of iteration
      }
    },
    [Symbol.iterator]: function () {
      return this; // Return the iterable itself
    },
  };
}
const iterable = createIterable([1, 2, 3]);
for (const value of iterable) {
  console.log(value); // 1 2 3
}
