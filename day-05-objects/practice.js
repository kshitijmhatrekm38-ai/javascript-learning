// ========================================
// Day 05 - JavaScript Objects
// Intermediate Object Concepts
// ========================================


// 1. Checking if a Property Exists

let student = {
    name: "Apurva",
    age: 20,
    course: "IT",
    marks: 85
};

console.log("name" in student);
console.log("marks" in student);
console.log("college" in student);


// 2. Checking Property Using a Function

function checkProperty(student, property) {
    return property in student;
}

console.log(checkProperty(student, "name"));
console.log(checkProperty(student, "college"));


// 3. Object.keys()

let keys = Object.keys(student);

console.log(keys);

keys.forEach(function(key) {
    console.log(key, student[key]);
});


// 4. Object.values()

let values = Object.values(student);

console.log(values);

values.forEach(function(value) {
    console.log(value);
});


// 5. Object.entries()

let entries = Object.entries(student);

console.log(entries);


// 6. Using Object.entries() with Destructuring

entries.forEach(function([key, value]) {
    console.log(key, value);
});


// 7. Nested Objects

let studentDetails = {
    name: "Apurva",
    age: 20,
    address: {
        city: "Alibag",
        state: "Maharashtra"
    }
};

console.log(studentDetails.name);
console.log(studentDetails.address.city);
console.log(studentDetails.address.state);


// 8. Updating a Nested Property

studentDetails.address.city = "Mumbai";

console.log(studentDetails.address.city);


// 9. Adding a Property to a Nested Object

studentDetails.address.pincode = 402201;

console.log(studentDetails.address.pincode);


// 10. Nested Object + Function

function printStudentDetails(student) {
    console.log(`Student: ${student.name}`);
    console.log(`Age: ${student.age}`);
    console.log(`City: ${student.address.city}`);
    console.log(`State: ${student.address.state}`);
}

printStudentDetails(studentDetails);


// ========================================
// Day 05 Complete
// Next: Object Methods + this keyword
// ========================================