// Section 1: What Is Scope?

// Q1. Consider the code:
// var city = "Surat";
// function display() {
//     var country = "India";
//     console.log(city);
//     console.log(country);
// }
// display();
// Questions: Which variable is global? Which is inside the function? Can both be accessed inside display()?
// Answer:
// - Global scope: city
// - Inside the function: country
// - Yes, both can be accessed inside display() because country is local and city is in the global scope.

// Q2. Predict the output:
// var price = 500;
// function calculate() {
//     var tax = 50;
//     console.log(price + tax);
// }
// calculate();
// console.log(price);
// Output:
// 550
// 500

// Q3. Classify college, name, age, and subject as global or function-scoped:
// var college = "ABC College";
// function student() { var name = "Rahul"; var age = 20; }
// function teacher() { var subject = "JavaScript"; }
// Answer:
// - college: Global scope
// - name: Function scope (inside student)
// - age: Function scope (inside student)
// - subject: Function scope (inside teacher)

// Q4. What will happen when you execute this code? Explain why.
// function first() { var number = 100; }
// function second() { console.log(number); }
// first();
// second();
// Error: ReferenceError: number is not defined
// Explanation: number is declared with var inside first(), so it is function-scoped to first() and inaccessible inside second().

// Q5. Write a program with one global variable and one local variable inside a function,
// print both inside the function, and print the global variable outside.
var globalCity = "Surat";
function showLocations() {
    var localArea = "Adajan";
    console.log(globalCity);
    console.log(localArea);
}
showLocations();
console.log(globalCity);


// Section 2: Global Scope

// Q6. Predict the output:
// var game = "Cricket";
// function play() { console.log("I like " + game); }
// play();
// console.log(game);
// Output:
// I like Cricket
// Cricket

// Q7. What will be the output? Explain why the output changes.
// var language = "English";
// function showLanguage() { console.log(language); }
// function changeLanguage() { language = "Gujarati"; }
// showLanguage();
// changeLanguage();
// showLanguage();
// console.log(language);
// Output:
// English
// Gujarati
// Gujarati
// Explanation: language is global, and changeLanguage() reassigns it without var, updating the global variable for all subsequent reads.

// Q8. Find the error, if any:
// function displayMarks() { console.log(marks); }
// var marks = 75;
// displayMarks();
// Output: 75 (No error)
// Explanation: marks is declared and assigned 75 in the global scope before displayMarks() is called, so it is available when the function runs.

// Q9. Predict the output. Which statement causes an error, and why?
// var color = "Red";
// function showColor() {
//     var message = "Favorite color: ";
//     console.log(message + color);
// }
// showColor();
// console.log(color);
// console.log(message);
// Output:
// Favorite color: Red
// Red
// ReferenceError: message is not defined
// Explanation: console.log(message) causes the error because message is function-scoped to showColor() and cannot be accessed globally.

// Q10. Declare global school = "Sunrise School". Create showSchool() to print it and
// updateSchool() to change it to "Green Valley School". Call both in order and print final value.
var school = "Sunrise School";
function showSchool() {
    console.log(school);
}
function updateSchool() {
    school = "Green Valley School";
}
showSchool();
updateSchool();
showSchool();
console.log(school);


// Section 3: Function Scope

// Q11. Predict the output and explain the behavior of the last statement:
// function calculateTotal() {
//     var first = 100;
//     var second = 200;
//     console.log(first + second);
// }
// calculateTotal();
// console.log(first);
// Output:
// 300
// ReferenceError: first is not defined
// Explanation: first is function-scoped to calculateTotal(), so accessing it outside throws a ReferenceError.

// Q12. Find and explain the error:
// function employee() { var salary = 30000; }
// employee();
// console.log(salary);
// Error: ReferenceError: salary is not defined
// Explanation: salary is local to employee() and cannot be accessed outside the function.

// Q13. What will be the output? Why does the function not change the global variable?
// var number = 15;
// function test() {
//     var number = 25;
//     console.log(number);
// }
// test();
// console.log(number);
// Output:
// 25
// 15
// Explanation: var number = 25 creates a separate local variable inside test(), leaving the global number unchanged.

// Q14. Consider the code:
// function calculate() {
//     var result = 40;
//     result = result + 10;
//     console.log(result);
// }
// calculate();
// calculate();
// Output:
// 50
// 50
// Answers:
// - Yes, a new local variable result is created each time calculate() is called.
// - No, the local variable is destroyed and inaccessible after the function finishes executing.

// Q15. Write calculateArea() with local length = 8 and width = 4, print the area,
// keeping both variables inaccessible outside the function.
function calculateArea() {
    var length = 8;
    var width = 4;
    console.log("Area:", length * width);
}
calculateArea();


// Section 4: No Block Scope with var

// Q16. Predict the output and explain why result is accessible outside the if block:
// if (10 > 5) { var result = "Success"; }
// console.log(result);
// Output: Success
// Explanation: var does not have block scope, so result belongs to the outer global scope.

// Q17. What will be printed? Why does it differ from block-scoped behavior?
// var number = 1;
// if (true) { var number = 2; }
// console.log(number);
// Output: 2
// Explanation: var ignores the if block, so var number = 2 redeclares and overwrites the global number.

// Q18. Predict the output. Does the standalone block create a separate scope for var?
// var message = "Start";
// { var message = "End"; }
// console.log(message);
// Output: End
// Explanation: No, a standalone block does not create a separate scope for var.

// Q19. Find the output and explain the scope. Does false prevent var from being hoisted?
// if (false) { var result = 100; }
// console.log(result);
// Output: undefined
// Explanation: No, var result is still hoisted to the global scope and initialized to undefined; false only skips the assignment result = 100.

// Q20. Rewrite so secret cannot be accessed outside the if block using a block-scoped declaration. Explain why it works.
if (true) {
    let secret = "Hidden";
}
// console.log(secret); // ReferenceError: secret is not defined
// Explanation: let is block-scoped, so secret exists only inside the if block and cannot be accessed outside.


// Section 5: Block Scope with Loops

// Q21. Predict the complete output and explain why number can be accessed after the loop:
// for (var number = 2; number <= 6; number += 2) { console.log(number); }
// console.log("Final:", number);
// Output:
// 2
// 4
// 6
// Final: 8
// Explanation: var ignores loop block scope, so number stays accessible in the enclosing scope after the loop stops at 8.

// Q22. What will be printed? Explain what happens to the original value of count:
// var count = 10;
// for (var count = 1; count <= 3; count++) { console.log(count); }
// console.log("Count:", count);
// Output:
// 1
// 2
// 3
// Count: 4
// Explanation: var count inside the loop shares the same global variable, overwriting 10 and ending at 4.

// Q23. Predict the output. Is i accessible after the loop? Why?
// var i = 5;
// while (i > 2) { console.log(i); i--; }
// console.log("After loop:", i);
// Output:
// 5
// 4
// 3
// After loop: 2
// Explanation: Yes, i is accessible after the loop because it was declared in the global scope outside the loop.

// Q24. Find the error, if any. Does the final statement cause an error? What value does item contain?
// for (var item = 1; item <= 3; item++) { console.log("Item:", item); }
// console.log("Last item:", item);
// Output:
// Item: 1
// Item: 2
// Item: 3
// Last item: 4
// Explanation: No error occurs because var has no block scope; item holds 4 when the loop ends.

// Q25. Rewrite the loop so step is not accessible outside using a block-scoped declaration. Explain the difference.
for (let step = 1; step <= 4; step++) {
    console.log(step);
}
// console.log(step); // ReferenceError: step is not defined
// Explanation: With var, step leaks into the outer scope and prints 5; with let, step is restricted to the loop block.


// Section 6: Function Scope Inside Loops

// Q26. Predict the output and explain why number is accessible after the loop but not outside the function:
// function calculate() {
//     for (var number = 1; number <= 3; number++) { console.log(number * 10); }
//     console.log("Final:", number);
// }
// calculate();
// Output:
// 10
// 20
// 30
// Final: 4
// Explanation: var ignores the loop block and attaches to the calculate() function scope, so it is visible after the loop inside calculate() but not outside it.

// Q27. Identify which statements cause errors and explain each occurrence of marks:
// function student() {
//     for (var marks = 60; marks <= 80; marks += 10) { console.log(marks); }
//     console.log(marks);
// }
// student();
// console.log(marks);
// Output:
// 60
// 70
// 80
// 90
// ReferenceError: marks is not defined
// Explanation:
// - Inside the loop: valid (prints 60, 70, 80).
// - After the loop inside student(): valid (prints 90) because var is function-scoped.
// - Outside student(): throws ReferenceError because marks does not exist in global scope.

// Q28. Predict the output. How many times does the loop execute?
// function test() {
//     var value = 5;
//     while (value < 8) { console.log(value); value++; }
//     console.log("Final value:", value);
// }
// test();
// Output:
// 5
// 6
// 7
// Final value: 8
// Loop executions: 3 times (when value is 5, 6, and 7).

// Q29. Find and explain the error. Why does the order of statements matter?
// function calculate() {
//     for (var i = 1; i <= 2; i++) { console.log(i); }
// }
// console.log(i);
// calculate();
// Error: ReferenceError: i is not defined
// Explanation: i is function-scoped to calculate() and inaccessible globally. Because console.log(i) runs before calculate(), the error stops execution before calculate() ever runs.

// Q30. Write printNumbers() using a for loop (1 to 5) with var, print the loop variable after the loop inside,
// call it, and demonstrate that accessing it outside causes an error.
function printNumbers() {
    for (var loopVar = 1; loopVar <= 5; loopVar++) {
        console.log(loopVar);
    }
    console.log("After loop inside function:", loopVar);
}
printNumbers();
// console.log(loopVar); // ReferenceError: loopVar is not defined (loopVar is scoped to printNumbers)


// Section 7: Hoisting with var

// Q31. Predict the output and explain why the first statement does not produce a ReferenceError:
// console.log(score);
// var score = 90;
// console.log(score);
// Output:
// undefined
// 90
// Explanation: var score is hoisted to the top of its scope and initialized to undefined, while score = 90 stays in place.

// Q32. What will be the output? Why does the first console.log() not print the global value of a?
// var a = 10;
// function test() {
//     console.log(a);
//     var a = 20;
//     console.log(a);
// }
// test();
// Output:
// undefined
// 20
// Explanation: Local var a is hoisted to the top of test() with value undefined, shadowing the global a.

// Q33. Identify which statements produce undefined and explain why:
// console.log(first);
// console.log(second);
// var first = 100;
// var second = 200;
// console.log(first);
// console.log(second);
// Output:
// undefined
// undefined
// 100
// 200
// Explanation: The first two console.log statements produce undefined because var first and var second are hoisted before their assignments run.

// Q34. Predict the output and rewrite to show how hoisting handles the declaration:
// function calculate() {
//     console.log(total);
//     var total = 50;
//     console.log(total);
// }
// calculate();
// Output:
// undefined
// 50
// Hoisted equivalent:
// function calculate() {
//     var total;
//     console.log(total);
//     total = 50;
//     console.log(total);
// }
// calculate();

// Q35. Find and explain the issue:
// var price = 100;
// function showPrice() {
//     console.log(price);
//     var price = 500;
// }
// showPrice();
// console.log(price);
// Answers:
// - First console.log() inside showPrice() prints: undefined
// - Final console.log() outside prints: 100
// - Hoisting moves local var price to the top of showPrice() initialized to undefined, shadowing global price inside the function without modifying global price.


// Section 8: Function Declaration Hoisting

// Q36. Predict the output and explain why this works before the function is written:
// sayHello();
// function sayHello() { console.log("Hello from CodingGita"); }
// Output: Hello from CodingGita
// Explanation: Function declarations are hoisted completely (both name and body) to the top of their scope before execution.

// Q37. What will be the output? Explain the difference from a normal var variable:
// display();
// function display() { console.log("Function is hoisted completely"); }
// Output: Function is hoisted completely
// Explanation: var variables are hoisted with value undefined until assigned, whereas function declarations are hoisted with their complete body and can be called immediately.

// Q38. Find and explain the issue:
// greet();
// var greet = function() { console.log("Hi"); };
// Error: TypeError: greet is not a function
// Explanation: This is a function expression assigned to var. Only var greet is hoisted as undefined, so calling undefined() throws a TypeError.

// Q39. Predict the output:
// console.log(typeof myFunc);
// function myFunc() { return "I am hoisted"; }
// console.log(myFunc());
// Output:
// function
// I am hoisted

// Q40. Write a program calling a function before its declaration that prints a global variable,
// demonstrating full function hoisting.
var hoistedMsg = "Hoisting makes the full function available!";
printHoistedMessage();
function printHoistedMessage() {
    console.log(hoistedMsg);
}


// Section 9: Scope Chain

// Q41. Predict the output and explain the lookup process:
// var institute = "CodingGita";
// function department() {
//     var dept = "CSE";
//     function batch() {
//         var year = 2025;
//         console.log(year);
//         console.log(dept);
//         console.log(institute);
//     }
//     batch();
// }
// department();
// Output:
// 2025
// CSE
// CodingGita
// Lookup process: year is found locally in batch(); dept is found one level up in department(); institute is found in the global scope.

// Q42. What will happen when this code runs? Explain using the scope chain:
// var globalVar = "I am global";
// function outer() {
//     var outerVar = "I am outer";
//     function inner() {
//         console.log(globalVar);
//         console.log(outerVar);
//         console.log(innerVar);
//     }
//     inner();
// }
// outer();
// Output:
// I am global
// I am outer
// ReferenceError: innerVar is not defined
// Explanation: JavaScript resolves globalVar and outerVar by walking up the scope chain, then checks inner(), outer(), and global scope for innerVar before throwing a ReferenceError.

// Q43. Identify which variables are accessible inside deep() and which are not:
// var a = 1;
// function level1() {
//     var b = 2;
//     function level2() {
//         var c = 3;
//         function deep() { console.log(a, b, c); }
//         deep();
//     }
//     level2();
// }
// level1();
// Output: 1 2 3
// Answer: All three variables (a, b, and c) are accessible inside deep() via the scope chain; none of them are inaccessible inside deep().

// Q44. Predict the output and explain why x changes depending on the location of console.log:
// var x = "global";
// function first() {
//     var x = "first";
//     function second() { console.log(x); }
//     second();
// }
// first();
// console.log(x);
// Output:
// first
// global
// Explanation: Inside second(), the scope chain finds x = "first" in first() before reaching global scope. Outside first(), only global x = "global" is visible.

// Q45. Write a 3-level nested function structure printing a variable from innermost, middle, and global scope.
var outerScopeVar = "Global Scope";
function middleScope() {
    var middleScopeVar = "Middle Scope";
    function innerScope() {
        var innerScopeVar = "Innermost Scope";
        console.log(innerScopeVar);
        console.log(middleScopeVar);
        console.log(outerScopeVar);
    }
    innerScope();
}
middleScope();


// Section 10: Variable Shadowing

// Q46. Predict the output and explain what shadowing means in this example:
// var score = 50;
// function test() {
//     var score = 90;
//     console.log(score);
// }
// test();
// console.log(score);
// Output:
// 90
// 50
// Explanation: Shadowing occurs when a local variable (score = 90) uses the same name as an outer variable (score = 50), hiding the outer variable inside that function.

// Q47. What will be printed? Does the local variable permanently change the global one?
// var name = "Global Name";
// function show() {
//     var name = "Local Name";
//     console.log(name);
// }
// show();
// console.log(name);
// Output:
// Local Name
// Global Name
// Explanation: No, because var name inside show() declares a separate local variable and leaves the global variable untouched.

// Q48. Find the output and compare with using var inside the function:
// var value = 10;
// function update() {
//     value = 20;
//     console.log(value);
// }
// update();
// console.log(value);
// Output:
// 20
// 20
// Explanation: Without var, value = 20 reassigns the global variable permanently instead of creating a shadowed local variable.

// Q49. Predict the complete output:
// var color = "Blue";
// function changeColor() {
//     var color = "Red";
//     console.log("Inside:", color);
// }
// changeColor();
// console.log("Outside:", color);
// Output:
// Inside: Red
// Outside: Blue

// Q50. Write a program demonstrating variable shadowing with global marks = 70 and local marks = 95.
var marks = 70;
function showMarks() {
    var marks = 95;
    console.log("Inside function:", marks);
}
showMarks();
console.log("Outside function:", marks);


// Section 11: Nested Functions

// Q51. Predict the output. Can you access teacher or student outside outer()? Explain.
// function outer() {
//     var teacher = "Kartik Sir";
//     function inner() {
//         var student = "Jenil";
//         console.log(student);
//         console.log(teacher);
//     }
//     inner();
// }
// outer();
// Output:
// Jenil
// Kartik Sir
// Explanation: Neither teacher nor student can be accessed outside outer() because teacher is scoped to outer() and student is scoped to inner().

// Q52. What will this code print? Explain the accessibility of each variable:
// function parent() {
//     var a = "Parent";
//     function child() {
//         var b = "Child";
//         function grandchild() {
//             var c = "Grandchild";
//             console.log(a);
//             console.log(b);
//             console.log(c);
//         }
//         grandchild();
//     }
//     child();
// }
// parent();
// Output:
// Parent
// Child
// Grandchild
// Explanation: a is accessible in parent, child, and grandchild; b is accessible in child and grandchild; c is accessible only in grandchild.

// Q53. Find the error(s). Why does the order and placement of the function call matter?
// function outer() {
//     var secret = "Hidden";
//     function inner() { console.log(secret); }
// }
// inner();
// outer();
// Error: ReferenceError: inner is not defined
// Explanation: inner() is scoped to outer(), so it cannot be called from global scope at all. Calling inner() before outer() also halts execution before outer() runs.

// Q54. Predict the output and explain how the inner function still has access to greeting:
// function createMessage() {
//     var greeting = "Hello";
//     function show() { console.log(greeting + " students"); }
//     return show;
// }
// var messageFunc = createMessage();
// messageFunc();
// Output: Hello students
// Explanation: show() forms a closure, retaining access to its lexical scope (greeting) even after createMessage() has finished executing.

// Q55. Write studentInfo() with local variables name and course, an inner display() function
// printing both, and call display() from inside studentInfo().
function studentInfo() {
    var name = "Rahul";
    var course = "B.Tech CSE";
    function display() {
        console.log("Name:", name);
        console.log("Course:", course);
    }
    display();
}
studentInfo();


// Section 12: Common Errors with var

// Q56. What is the problem in this code? Explain the unintended side effect:
// function test() { x = 100; }
// test();
// console.log(x);
// Output: 100
// Problem: Omitting var/let/const creates an accidental global variable in non-strict mode, polluting the global scope and exposing x outside test().

// Q57. Predict the output and explain why beginners often expect an error here:
// if (true) { var x = 20; }
// console.log(x);
// Output: 20
// Explanation: Beginners expect curly braces to create block scope and cause a ReferenceError, but var ignores block scope and leaks into the outer scope.

// Q58. What happens here? Explain why there is no ReferenceError and what value is printed:
// console.log(a);
// var a = 10;
// Output: undefined
// Explanation: var a is hoisted to the top of its scope and initialized to undefined before console.log(a) executes, preventing a ReferenceError.

// Q59. Find the issue. Is this allowed with var? Why can it become confusing?
// var x = 10;
// var x = 20;
// console.log(x);
// Output: 20
// Explanation: Yes, var allows redeclaration in the same scope without error, which can silently overwrite existing values and cause hard-to-trace bugs.

// Q60. Rewrite to avoid creating an accidental global variable and scope variables properly:
function calculate() {
    let total = 0;
    for (let i = 1; i <= 5; i++) {
        total = total + i;
    }
    console.log(total);
}
calculate();
// console.log(total); // ReferenceError: total is not defined
