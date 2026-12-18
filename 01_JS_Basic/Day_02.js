
// if statement
// The if statement executes code when a condition is true.

let age = 17;

// if (age >= 18) {
//     console.log("You can vote");
// } else {
//     console.log("You could not Vote");
// }

// if...else statement
// Use else when you want to execute another block if the condition is false.

if (age >= 18) {
    // console.log("Adult");
} else {
    // console.log("Minor");
}

// if...else if...else
// Use this when you have multiple conditions.

let marks = 54;

if (marks >= 90) {
    // console.log("Grade A");
} else if(marks >= 70){
    // console.log("Grade B");
} else if(marks >= 50){
    // console.log("Grade C");
} else {
    // console.log("Fail");
}

// Logical operators
// Logical operators combine or reverse conditions.

// | Operator | Meaning | Example |


// |---|---|---|


// | && | AND | Both conditions true |
let username = "admin"
let password = "12345"

if (username === "admin" && password === "12345") {
    // console.log("Login Succeessful");
} else {
    // console.log("Invalid Log");
}

// | || | OR | At least one true |
let isEmail = false
let isPhone = false

if (isEmail || isPhone) {
    // console.log("User can continue")
}
// | ! | NOT | Reverses true/false |
let isLoggedIn = true

if (!isLoggedIn) {
    // console.log("Please Login");
} else {
    // console.log("Logged In")
}


let expectedUsername = "admin"
let actualUsername = "admin"

let expectedPassword = "123"
let actualPassword = "123"

if (actualUsername === expectedUsername && actualPassword === expectedPassword) {
    // console.log("TEST PASSED: Login Successful");
} else {
    // console.log("TEST FAILED: Invalid Credentials");
}

console.log(10 > 5);
