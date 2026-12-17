// Variables


let testerName = "Alex";
let age = 25;

const country = "Nepal";

// console.log(testerName); // Alex
// console.log(age); // 25
// console.log(country); // Nepal


// Data Types

let tool = "Playwright";
let price = 100;
let isWorking = true;
let result = null;

// console.log(typeof tool); // String
// console.log(typeof price); // number
// console.log(typeof isWorking); // boolean


// Operators


let a = 20;
let b = 10;

// console.log(a + b); // 30
// console.log(a - b); // 10
// console.log(a * b); // 200
// console.log(a / b); // 2
// console.log(a % b); // 0

// Comparision Operator

// console.log(10 > 5);   // true
// console.log(10 < 5);   // false
// console.log(10 === 10); // true
// console.log(10 !== 5);  // true


// Practical QA example - Suppose ek login test mein expected username "admin" hai.
let expectedUserNameResult = "admin"
let actualUserNameResult = "admin"

// console.log(expectedUserNameResult === actualUserNameResult); // true
// console.log(expectedUserNameResult !== actualUserNameResult); // false


// 1. Create a variable named studentName and store your name.
const studentName = "Manoj";

// 2. Create two numbers and print their addition.
let valueA = 10
let valueB = 30
// console.log(valueA + valueB);

// 3. Create expectedResult and actualResult variables and compare them using ===.
// let expectedUserName = "admin"
// let actualUserName = "admin"

// console.log(expectedUserName === actualUserName); // true
// console.log(expectedUserName !== actualUserName); // false

let expectedResult = "Login Succeeful"
let actualResult = "Login Succeeful"

if (expectedResult !== actualResult) {
    console.log("TEST PASSED");
} else {
    console.log("TEST FAIL");
}