// ================================
// JavaScript Array Methods
// Day 03
// ================================


// 1. forEach()

let marks = [45, 72, 89, 34, 91, 67];

marks.forEach(function(mark) {
    console.log("Mark: " + mark);
});


// 2. map()

let bonusMarks = marks.map(function(mark) {
    return mark + 5;
});

console.log("Bonus Marks:", bonusMarks);


// 3. filter()

let passingMarks = marks.filter(function(mark) {
    return mark >= 40;
});

console.log("Passing Marks:", passingMarks);


// 4. Combining filter + map + forEach()

let studentsMarks = [35, 42, 67, 78, 91, 28, 84];

let passing = studentsMarks.filter(function(mark) {
    return mark >= 40;
});

let bonus = passing.map(function(mark) {
    return mark + 5;
});

bonus.forEach(function(mark) {
    console.log("Passing mark after bonus: " + mark);
});