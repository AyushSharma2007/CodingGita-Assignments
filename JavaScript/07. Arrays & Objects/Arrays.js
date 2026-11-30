// Section 1: What Is an Array?

// 1. What is the definition of an array in JavaScript?
// Answer: An array is an ordered collection used to store multiple values inside a single variable.

// 2. What is the technical term for the position of a value inside an array?
// Answer: Index.

// 3. At which number does the index of an array always start?
// Answer: 0.

// 4. Given var numbers = [10, 20, 30, 40]; what value is stored at index 2?
// Answer: 30.

// 5. For var numbers = [10, 20, 30, 40]; what is the index of 40?
// Answer: 3.


// Section 2: Creating Arrays

// 1. What are the two ways to create an array in JavaScript?
// Answer: Array literal ([]) and Array constructor (new Array()).

// 2. Which method of creating an array is recommended?
// Answer: Array literal ([]).

// 3. Create an array named students with "Jenil", "Mahir", "Priyesha", "Yashvi" using the recommended method.
var students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];

// 4. Create an array named marks with 85, 90, 78 using the Array constructor.
var marks = new Array(85, 90, 78);

// 5. What keyword is used when instantiating an array using the constructor approach?
// Answer: new.


// Section 3: Accessing Values in an Array

// 1. What do you use to access a specific value stored in an array?
// Answer: Square brackets with the index number, e.g., arrayName[index].

// 2. Given var students = ["Jenil", "Mahir", "Priyesha"]; what does console.log(students[0]); output?
// Output: Jenil

// 3. For the same array, what does console.log(students[2]); output?
// Output: Priyesha

// 4. What value does JavaScript return for a non-existent index like students[10]?
// Answer: undefined.

// 5. Write a line of code to log the first element of an array named colors.
var colors = ["Red", "Blue", "Green"];
console.log(colors[0]);


// Section 4: Updating Values

// 1. How do you update a specific value inside an existing JavaScript array?
// Answer: Access the element using its index and assign a new value: arrayName[index] = newValue.

// 2. Given var marks = [80, 75, 90]; change the second element (75) to 95.
var marksUpdate = [80, 75, 90];
marksUpdate[1] = 95;

// 3. After executing the update, what will console.log(marks); output?
console.log(marksUpdate); // Output: [ 80, 95, 90 ]

// 4. True or False: You need a built-in method like update() to change an array element's value.
// Answer: False.

// 5. Can you update a value at an index outside current bounds? What happens at a much higher index?
// Answer: Yes. JavaScript expands the array length and creates empty slots (undefined when accessed) in between, forming a sparse array.


// Section 5: Array Length

// 1. Name of the built-in property that tells how many items an array contains?
// Answer: length.

// 2. Given var arr = [1, 2, 3, 4]; what does console.log(arr.length); output?
// Output: 4

// 3. If an array is empty, what is its length property equal to?
// Answer: 0.

// 4. Why is the length property useful when working with arrays?
// Answer: It dynamically gives the total element count, which helps control loops and access the last element without hard-coding sizes.

// 5. Is length a function call or a property?
// Answer: Property.


// Section 6: Looping Through Arrays

// 1. What are the two types of loops demonstrated for iterating through an array?
// Answer: for loop and while loop.

// 2. In a standard for loop, what condition prevents going out of bounds?
// Answer: i < array.length.

// 3. In the while loop example, where is i++ placed relative to the array access statement?
// Answer: After the array access statement inside the while loop body.

// 4. Write a for loop that prints every element of an array named students.
for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

// 5. What happens if the loop condition uses <= instead of < with students.length?
// Answer: On the last iteration (i === students.length), it accesses an invalid index and prints undefined.

// 6. Write a for...of loop that prints every element of an array named subject.
const subject = ["Math", "Science", "JavaScript"];
for (const sub of subject) {
    console.log(sub);
}

// 7. Main advantage of for...of over a traditional for loop when only values are needed?
// Answer: Cleaner syntax without managing an index counter, condition, or bracket notation.

// 8. Given const colors = ["Red", "Blue", "Green"]; what will the given for...of snippet output?
// Error: SyntaxError: missing ) after argument list
// Explanation: The console.log statement is missing a closing parenthesis. Even after fixing that,
// calling indexOf(color) instead of colors.indexOf(color) throws ReferenceError: indexOf is not defined.


// Section 7: Adding Elements to Arrays

// 1. Method used to add an element at the end of an array?
// Answer: push().

// 2. Method used to add an element at the beginning of an array?
// Answer: unshift().

// 3. Given let nums = [1, 2, 3]; add 4 at the end and log nums.
let numsAdd = [1, 2, 3];
numsAdd.push(4);
console.log(numsAdd); // Output: [ 1, 2, 3, 4 ]

// 4. Continuing from Q3, add 0 at the beginning and log nums.
numsAdd.unshift(0);
console.log(numsAdd); // Output: [ 0, 1, 2, 3, 4 ]

// 5. True or False: push() and unshift() both modify the original array.
// Answer: True.


// Section 8: Removing Elements

// 1. Method that removes the last element of an array?
// Answer: pop().

// 2. Method that removes the first element of an array?
// Answer: shift().

// 3. Given let nums = [100, 200, 300, 400, 500]; what does nums.pop() do and what remains?
let numsRemove = [100, 200, 300, 400, 500];
numsRemove.pop(); // Removes 500 from the end
console.log(numsRemove); // Output: [ 100, 200, 300, 400 ]

// 4. After Q3, what does nums.shift() do and what remains?
numsRemove.shift(); // Removes 100 from the beginning
console.log(numsRemove); // Output: [ 200, 300, 400 ]

// 5. Do pop() and shift() return the removed element, or only modify the array?
// Answer: They both modify the original array and return the removed element.


// Section 9: Searching in Arrays

// 1. What does indexOf() return when the value is found?
// Answer: The index of the first matching element.

// 2. What does indexOf() return when the value is not present?
// Answer: -1.

// 3. Given const names = ["Jenil", "Mahir", "Arjun"]; what does console.log(names.indexOf("Mahir")) output?
// Output: 1

// 4. For the same array, what does console.log(names.indexOf("Krishna")) output?
// Output: -1

// 5. Write a line of code to find the index of "Priyesha" in an array named students.
console.log(students.indexOf("Priyesha"));


// Section 10: Array with Different Data Types

// 1. Can a JavaScript array store values of different data types in the same array?
// Answer: Yes.

// 2. Create an array named data containing a number, string, boolean, and null.
const data = [100, "Hello", true, null];

// 3. How can you check the data type of each element in such an array?
// Answer: Using the typeof operator on each element (e.g., typeof data[i] inside a loop).

// 4. For const data = [100, "Hello", true, null]; what does typeof data[0] return?
// Output: number

// 5. What does typeof data[2] return for the same array?
// Output: boolean


// Section 11: Array of Arrays (Matrix) - 2D Arrays

// 1. Create a 4x2 matrix and print all elements of the second column.
const matrix4x2 = [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8]
];
for (let i = 0; i < matrix4x2.length; i++) {
    console.log(matrix4x2[i][1]);
}

// 2. Print only the marks of the third student from the given matrix.
const marksMatrix = [
    [85, 90, 78],
    [70, 75, 80],
    [88, 82, 95],
    [60, 65, 70]
];
console.log(marksMatrix[2]);

// 3. Find and print the total number of elements in a 3x4 matrix.
const matrix3x4 = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
];
let totalElements = 0;
for (let i = 0; i < matrix3x4.length; i++) {
    totalElements += matrix3x4[i].length;
}
console.log("Total elements:", totalElements);

// 4. Create a 3x3 matrix filled with 1 to 9, update center element [1][1] to 0, and print it.
const matrix3x3 = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
matrix3x3[1][1] = 0;
console.log(matrix3x3);

// 5. Access and print the element at the first row and last column of a 3x3 matrix.
console.log("First row, last column:", matrix3x3[0][matrix3x3[0].length - 1]);


// Section 12: Real-World Example

// 1. What does marks[i] represent inside the loop?
// Answer: The inner array containing the subject marks of one student (student i + 1).

// 2. Why use marks.length in the outer loop instead of hard-coding 3?
// Answer: So the loop automatically adjusts if students are added or removed.

// 3. What happens if one student has only 2 subject marks instead of 3?
// Answer: studentMarks[2] becomes undefined, so total and avg evaluate to NaN.


// Section 13: Common Mistakes

// 1. Output of const arr = [10, 20, 30]; console.log(arr[3]);
// Output: undefined

// 3. Why is arr[arr.length] = 10 considered wrong when trying to update the last element?
// Answer: arr.length is one past the last valid index (arr.length - 1), so it appends a new element instead of updating the last one.

// 4. Correct the code so 40 replaces 30 at the end of the array:
let arrFix = [10, 20, 30];
arrFix[arrFix.length - 1] = 40;
console.log(arrFix);

// 5. What is a sparse array? Give one example of how it can be created accidentally.
// Answer: An array with empty slots (gaps between indices). Example: let a = [1, 2]; a[5] = 10; leaves indices 2, 3, and 4 empty.

// 6. True or False: Accessing an invalid index throws an error in JavaScript.
// Answer: False (it returns undefined).

// 7. Key difference between an array and an object in JavaScript?
// Answer: Arrays store ordered values accessed by numeric indices (0, 1, 2...), whereas objects store key-value pairs accessed by named keys.


// Section 14: Practice Exercises

// 1. Print only the even numbers using a loop.
const numbers = [12, 7, 18, 25, 4, 9, 30];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}

// 2. Print all city names in reverse order using a loop.
const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
for (let i = cities.length - 1; i >= 0; i--) {
    console.log(cities[i]);
}

// 3. Find and print the second largest number.
const scores = [12, 45, 7, 89, 23];
let largest = -Infinity;
let secondLargest = -Infinity;
for (let i = 0; i < scores.length; i++) {
    if (scores[i] > largest) {
        secondLargest = largest;
        largest = scores[i];
    } else if (scores[i] > secondLargest && scores[i] !== largest) {
        secondLargest = scores[i];
    }
}
console.log("Second largest:", secondLargest);

// 4. Add "Purple" at the end with push() and "Black" at the beginning with unshift().
const pracColors = ["Red", "Blue", "Green", "Yellow"];
pracColors.push("Purple");
pracColors.unshift("Black");
console.log(pracColors);

// 5. Calculate and print the sum of all elements in the matrix.
const sumMatrix = [
    [10, 20, 30],
    [40, 50, 60]
];
let matrixSum = 0;
for (let i = 0; i < sumMatrix.length; i++) {
    for (let j = 0; j < sumMatrix[i].length; j++) {
        matrixSum += sumMatrix[i][j];
    }
}
console.log("Matrix sum:", matrixSum);

// 6. Count how many numbers are greater than 50 and print the count.
const pracMarks = [45, 67, 89, 32, 76, 91, 54];
let countAbove50 = 0;
for (let i = 0; i < pracMarks.length; i++) {
    if (pracMarks[i] > 50) {
        countAbove50++;
    }
}
console.log("Count greater than 50:", countAbove50);

// 7. Print only the main diagonal elements (1, 5, 9).
const diagMatrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
for (let i = 0; i < diagMatrix.length; i++) {
    console.log(diagMatrix[i][i]);
}


// Section 15: Multiple Choice Questions

// Q1. d) 20
// Q2. c) arr.unshift(5)
// Q3. c) -1
// Q4. c) Arrays can store mixed data types
// Q5. b) [1, 2, 4]
// Q6. d) 60
// Q7. b) string


// Section 16-A: Mini Assignment 1 - Shopping Cart Calculator

const cart = [
    ["Laptop", 45000, 1],
    ["Mouse", 800, 2],
    ["Keyboard", 1500, 1],
    ["Headphones", 2500, 1]
];

let grandTotal = 0;
for (let i = 0; i < cart.length; i++) {
    const product = cart[i][0];
    const price = cart[i][1];
    const quantity = cart[i][2];
    const itemTotal = price * quantity;
    grandTotal += itemTotal;

    console.log("Product: " + product);
    console.log("Price: " + price);
    console.log("Quantity: " + quantity);
    console.log("Item Total: " + itemTotal);
    console.log();
}

console.log("Grand Total: " + grandTotal);
if (grandTotal > 50000) {
    const discount = grandTotal * 0.10;
    const finalPayable = grandTotal - discount;
    console.log("Discount (10%): " + discount);
    console.log("Final Payable Amount: " + finalPayable);
}


// Section 16-B: Mini Assignment 2 - Classroom Attendance Tracker

const attendance = [
    ["Jenil", ["P", "P", "A", "P", "P"]],
    ["Mahir", ["P", "A", "P", "P", "A"]],
    ["Yashvi", ["P", "P", "P", "P", "P"]],
    ["Arjun", ["A", "A", "P", "P", "A"]]
];

let highestAttendance = -1;
let topStudent = "";

for (let i = 0; i < attendance.length; i++) {
    const name = attendance[i][0];
    const records = attendance[i][1];
    let present = 0;
    let absent = 0;

    for (let j = 0; j < records.length; j++) {
        if (records[j] === "P") {
            present++;
        } else {
            absent++;
        }
    }

    const percentage = (present / records.length) * 100;
    const status = percentage >= 75 ? "Good" : "Low Attendance";

    if (percentage > highestAttendance) {
        highestAttendance = percentage;
        topStudent = name;
    }

    console.log("Name: " + name);
    console.log("Present: " + present);
    console.log("Absent: " + absent);
    console.log("Attendance: " + percentage + "%");
    console.log("Status: " + status);
    console.log();
}

console.log("Highest Attendance: " + topStudent + " (" + highestAttendance + "%)");


// Section 16-C: Mini Assignment 3 - Movie Rating Analyzer

const movies = [
    ["Inception", [9, 8, 9, 10, 8]],
    ["Avatar", [7, 8, 7, 6, 8]],
    ["Interstellar", [10, 9, 9, 10, 9]],
    ["Joker", [8, 7, 8, 9, 8]]
];

let highestAvg = -1;
let topMovie = "";

for (let i = 0; i < movies.length; i++) {
    const title = movies[i][0];
    const ratings = movies[i][1];
    let sum = 0;
    let ratingsText = "";

    for (let j = 0; j < ratings.length; j++) {
        sum += ratings[j];
        ratingsText += ratings[j] + (j < ratings.length - 1 ? " " : "");
    }

    const avg = sum / ratings.length;
    let verdict = "Average";
    if (avg >= 9) {
        verdict = "Excellent";
    } else if (avg >= 7) {
        verdict = "Good";
    }

    if (avg > highestAvg) {
        highestAvg = avg;
        topMovie = title;
    }

    console.log("Movie: " + title);
    console.log("Ratings: " + ratingsText);
    console.log("Average Rating: " + avg);
    console.log("Verdict: " + verdict);
    console.log();
}

console.log("Highest Rated Movie: " + topMovie + " (" + highestAvg + ")");


// Section 16-D: Mini Assignment 4 - Temperature of the Week

const temperatures = [
    ["Monday", 32],
    ["Tuesday", 35],
    ["Wednesday", 30],
    ["Thursday", 28],
    ["Friday", 33],
    ["Saturday", 36],
    ["Sunday", 31]
];

let highestTemp = temperatures[0][1];
let highestDay = temperatures[0][0];
let lowestTemp = temperatures[0][1];
let lowestDay = temperatures[0][0];
let totalTemp = 0;

for (let i = 0; i < temperatures.length; i++) {
    const day = temperatures[i][0];
    const temp = temperatures[i][1];
    totalTemp += temp;

    console.log(day + ": " + temp + " C");

    if (temp > highestTemp) {
        highestTemp = temp;
        highestDay = day;
    }
    if (temp < lowestTemp) {
        lowestTemp = temp;
        lowestDay = day;
    }
    if (temp >= 35) {
        console.log("Heat Alert on " + day);
    }
}

const avgTemp = totalTemp / temperatures.length;
console.log("Highest Temperature: " + highestTemp + " C (" + highestDay + ")");
console.log("Lowest Temperature: " + lowestTemp + " C (" + lowestDay + ")");
console.log("Average Temperature: " + avgTemp);
