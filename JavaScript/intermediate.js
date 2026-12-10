// * Write a program to check whether a number is prime.


let number = 4;
let isPrime = true;

if (number <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log(number + " is a prime number");
} else {
    console.log(number + " is not a prime number");
}
console.log("\n");

// * Write a program to find the factorial of a number.


let number1 = 5;
let factorial = 1;

for (let i = 1; i <= number1; i++) {
    factorial = factorial * i;
}

console.log("Factorial is:", factorial);

console.log("\n");

// Write a program to reverse a number.

let number3 = 12345;
let reverse = 0;

while (number3 > 0) {
    let digit = number3 % 10;
    reverse = reverse * 10 + digit;
    number3 = parseInt(number3 / 10);
}

console.log("Reversed number:", reverse);
console.log("\n");

// Write a function to check whether a string is a palindrome.