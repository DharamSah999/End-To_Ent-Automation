// let i = 10
// for (let i = 0; i <= 5; i++) {
//     console.log(i)
// }

// // for--loop
// for (let i = 1; i <= 5; i++) {
//     // console.log("Hello QA Tester");
// }

// // let i = 1;

// // while loop
// while (i <= 5) {
//     // console.log(i);
//     // i++;
// }

// do..while
// let i = 1;
// do {
//     console.log(i);
//     i++;
// } while (i <= 5);

let number = 10;

// while (number < 5) {
//     console.log(number);
// }

do {
    console.log(number);
} while (number < 5);
// Note: The do...while loop executes the code at least once, even if the condition is false.

for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        break; // Break: Loop ko completely stop karta hai.
    }

    // console.log(i);
}

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue; // Continue: Current iteration skip karta hai aur next iteration par chala jata hai.
    }

    // console.log(i);
}

// Real-world QA Automation Example
// Suppose you have five test cases and want to execute each one.

const testCases = [
    "Login Test",
    "Resgisteration Test",
    "Search Test",
    "Cart Test",
    "Checkout Test"
];

for (let i = 0; i < testCases.length; i++){
    // console.log("Runnig: " + testCases[i]);
}

// This is a basic JavaScript example. Playwright has its own test runner for managing real automated test cases.

//  Print even numbers from 2 to 20 using a for loop.
for (let i = 2; i <= 20; i+=2) {
   console.log(i);
}

// Print numbers from 10 to 1 using a while loop.
let nums = 10

while (nums >= 1) {
    console.log(nums);
    nums--;
}

// Print numbers from 1 to 10, but skip number 5 using continue.
