// ========================================
// Day 04 - JavaScript Objects
// ========================================


// 1. Creating an Object

let student = {
    name: "Apurva",
    age: 20,
    course: "EXTC",
    marks: 85
};


// 2. Accessing Object Properties - Dot Notation

console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.marks);


// 3. Accessing Object Properties - Bracket Notation

console.log(student["name"]);
console.log(student["age"]);
console.log(student["course"]);
console.log(student["marks"]);


// 4. Updating Object Properties

student.marks = 90;
student.course = "IT";

console.log(student);


// 5. Adding a New Property

student.college = "PHCET";

console.log(student);


// 6. Deleting a Property

delete student.age;

console.log(student);


// 7. Passing an Object to a Function

function printStudent(student) {
    console.log("Student: " + student.name);
    console.log("Marks: " + student.marks);
}

printStudent(student);


// 8. Object Containing an Array

let studentData = {
    name: "Apurva",
    marks: [82, 74, 91, 68, 85]
};

function calculateAverage(student) {
    let sum = 0;
    let marks = student.marks;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

let average = calculateAverage(studentData);

console.log(`${studentData.name}'s average: ${average}`);


// 9. Array of Objects

let students = [
    { name: "Apurva", marks: 85 },
    { name: "Rahul", marks: 32 },
    { name: "Sneha", marks: 76 },
    { name: "Amit", marks: 41 },
    { name: "Priya", marks: 28 }
];


// 10. Filter Students Based on Marks

let passedStudents = students.filter(function(student) {
    return student.marks >= 40;
});

console.log("Passed Students:", passedStudents);


// 11. Map Student Names

let studentNames = passedStudents.map(function(student) {
    return student.name;
});

console.log("Student Names:", studentNames);


// 12. Method Chaining
// Find students scoring 50+ and return their names

let highScorers = students
    .filter(function(student) {
        return student.marks >= 50;
    })
    .map(function(student) {
        return student.name;
    });

console.log("Students scoring 50+:", highScorers);