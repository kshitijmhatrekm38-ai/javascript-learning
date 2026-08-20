// Day 02 - Loops, Functions and Arrays


// Sum from 1 to 10

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("Sum:", sum);


// Multiples of 7

for (let i = 7; i <= 70; i++) {
    if (i % 7 === 0) {
        console.log(i);
    }
}


// Function - Square

function square(a) {
    return a * a;
}

console.log("Square:", square(5));


// Function - Even

function isEven(a) {
    return a % 2 === 0;
}

console.log(isEven(3));
console.log(isEven(4));


// Find largest number

function findLargest(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    }

    if (b >= a && b >= c) {
        return b;
    }

    return c;
}

console.log("Largest:", findLargest(10, 25, 15));


// Count even numbers

function countEven(start, end) {
    let count = 0;

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            count++;
        }
    }

    return count;
}

console.log("Even numbers:", countEven(1, 10));


// Arrays

let languages = ["JavaScript", "Java", "Python", "C++", "C"];

console.log(languages);
console.log(languages[0]);
console.log(languages[languages.length - 1]);
console.log(languages.length);


// Array loop

let numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}


// Find largest in array

function findLargestInArray(numbers) {
    let largest = numbers[0];

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }

    return largest;
}

console.log(findLargestInArray(numbers));