**# Day 06 - Object Methods and `this`**



**## 🎯 Today's Goal**



**Learn how to add behavior to objects using methods and understand how the `this` keyword works.**



**## 📚 Topics Learned**



**### 1. Object Methods**



**Learned how to store functions inside objects.**



**```javascript**

**let student = {**

    **name: "Apurva",**



    **introduce: function() {**

        **console.log("Hi, I am " + this.name);**

    **}**

**};**



**student.introduce();**

