// Day 01 - JavaScript Basics

// Variables

let name = "Kshitij";
let age = 20;
let college = "PHCET";

console.log("My name is " + name);
console.log("I am " + age + " years old");
console.log("I study at " + college);


// Pass or Fail

let marks = 55;

if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}


// Even or Odd

let number = 5;

if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}


// Age Classification

let studentAge = 25;

if (studentAge < 13) {
    console.log("Child");
} else if (studentAge <= 19) {
    console.log("Teenager");
} else if (studentAge <= 59) {
    console.log("Adult");
} else {
    console.log("Senior Citizen");
}