// ========================================
// Day 06 - JavaScript Object Methods
// ========================================


// ========================================
// 1. Object Method + this
// ========================================

let student = {
    name: "Apurva",
    marks: 85,

    introduce: function() {
        console.log(
            "Hi, I am " + this.name +
            " and I scored " + this.marks + " marks."
        );
    }
};

student.introduce();


// ========================================
// 2. Object Method to Calculate Average
// ========================================

student = {
    name: "Apurva",
    marks: [82, 74, 91, 68, 85],

    calculateAverage: function() {
        let sum = 0;
        let marks = this.marks;

        for (let i = 0; i < marks.length; i++) {
            sum += marks[i];
        }

        return sum / marks.length;
    }
};

console.log(student.calculateAverage());


// ========================================
// 3. Object Method to Modify Data
// ========================================

student = {
    name: "Apurva",
    marks: 85,

    addBonus: function() {
        this.marks += 5;
        return this.marks;
    }
};

console.log(student.addBonus());


// ========================================
// 4. Multiple Methods Working Together
// ========================================

student = {
    name: "Apurva",
    marks: [82, 74, 91, 68, 85],

    calculateAverage: function() {
        let sum = 0;
        let marks = this.marks;

        for (let i = 0; i < marks.length; i++) {
            sum += marks[i];
        }

        return sum / marks.length;
    },

    getGrade: function() {
        let average = this.calculateAverage();

        if (average >= 90) {
            return "A";
        } else if (average >= 75) {
            return "B";
        } else if (average >= 60) {
            return "C";
        } else if (average >= 40) {
            return "D";
        } else {
            return "F";
        }
    },

    isPassed: function() {
        return this.calculateAverage() >= 40;
    }
};

console.log(student.calculateAverage());
console.log(student.getGrade());
console.log(student.isPassed());


// ========================================
// 5. Multiple Students + Object Methods
// ========================================

let students = [
    {
        name: "Apurva",
        marks: [82, 74, 91, 68, 85],

        calculateAverage: function() {
            let marks = this.marks;
            let sum = 0;

            for (let i = 0; i < marks.length; i++) {
                sum += marks[i];
            }

            return sum / marks.length;
        },

        isPassed: function() {
            return this.calculateAverage() >= 40;
        },

        getGrade: function() {
            let average = this.calculateAverage();

            if (average >= 90) {
                return "A";
            } else if (average >= 75) {
                return "B";
            } else if (average >= 60) {
                return "C";
            } else if (average >= 40) {
                return "D";
            } else {
                return "F";
            }
        }
    },

    {
        name: "Rahul",
        marks: [35, 42, 38, 45, 40],

        calculateAverage: function() {
            let marks = this.marks;
            let sum = 0;

            for (let i = 0; i < marks.length; i++) {
                sum += marks[i];
            }

            return sum / marks.length;
        },

        isPassed: function() {
            return this.calculateAverage() >= 40;
        },

        getGrade: function() {
            let average = this.calculateAverage();

            if (average >= 90) {
                return "A";
            } else if (average >= 75) {
                return "B";
            } else if (average >= 60) {
                return "C";
            } else if (average >= 40) {
                return "D";
            } else {
                return "F";
            }
        }
    },

    {
        name: "Sneha",
        marks: [65, 78, 72, 81, 69],

        calculateAverage: function() {
            let marks = this.marks;
            let sum = 0;

            for (let i = 0; i < marks.length; i++) {
                sum += marks[i];
            }

            return sum / marks.length;
        },

        isPassed: function() {
            return this.calculateAverage() >= 40;
        },

        getGrade: function() {
            let average = this.calculateAverage();

            if (average >= 90) {
                return "A";
            } else if (average >= 75) {
                return "B";
            } else if (average >= 60) {
                return "C";
            } else if (average >= 40) {
                return "D";
            } else {
                return "F";
            }
        }
    }
];

students.forEach(function(student) {
    console.log(
        student.name +
        " - Average: " + student.calculateAverage() +
        " - Grade: " + student.getGrade() +
        " - Passed: " + student.isPassed()
    );
});


// ========================================
// Day 06 Complete
// Next: Object Constructors
// ========================================