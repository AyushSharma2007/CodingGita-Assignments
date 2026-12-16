// Section 1: What is an Error?

// 1. Output of the code:
// Start
// Uncaught ReferenceError: studentName is not defined
// "End" doesn't print because the program stops when the error happens

// 2. What is an error in JS and why is it important to learn finding and fixing them?
// An error is a mistake in the code that stops it from running or gives the wrong output.
// Every programmer needs to know how to fix errors so the code actually works and doesn't break.

// 3. Print "Application started", use undeclared score, print "Application ended"
console.log("Application started");
console.log(score);
console.log("Application ended");
// Output:
// Application started
// Uncaught ReferenceError: score is not defined

// 4. Store name in variable, print with wrong spelling, then fix it
// wrong:
let myName = "Ayush";
console.log(myNmae); // Uncaught ReferenceError: myNmae is not defined

// fixed:
let myNameFixed = "Ayush";
console.log(myNameFixed);

// 5. Call displayResult() which doesn't exist, show error, then fix it
// wrong:
displayResult(); // Uncaught ReferenceError: displayResult is not defined

// fixed:
function displayResult() {
  console.log("Result is ready");
}
displayResult();


// Section 2: Types of Errors

// 1. Output of average code:
// 20
// b / 2 happens first (20 / 2 = 10), then 10 + 10 = 20. It should be (a + b) / 2 to get 15.

// 2. Difference between Syntax Error, Runtime Error, and Logical Error
// Syntax Error: grammar mistake in code, so JS won't run it at all. ex: console.log("hi"
// Runtime Error: happens while the code is running. ex: console.log(x) when x isn't declared
// Logical Error: code runs fine without crashing, just gives the wrong answer. ex: a + b / 2 instead of (a + b) / 2

// 3. One Syntax Error program and one ReferenceError program
// Syntax Error:
// console.log("hello";
// Uncaught SyntaxError: missing ) after argument list

// ReferenceError:
console.log(price);
// Uncaught ReferenceError: price is not defined

// 4. TypeError using null and RangeError using .toFixed()
let d = null;
console.log(d.length);
// Uncaught TypeError: Cannot read properties of null (reading 'length')

let n = 10;
console.log(n.toFixed(200));
// Uncaught RangeError: toFixed() digits argument must be between 0 and 100

// 5. Loop over [10, 20, 30, 40] skipping first element, then fix it
let arr = [10, 20, 30, 40];

// wrong:
for (let i = 1; i < arr.length; i++) {
  console.log(arr[i]);
}
// output: 20, 30, 40

// fixed:
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
// output: 10, 20, 30, 40


// Section 3: Reading Error Messages

// 1. Uncaught ReferenceError: discount is not defined at script.js:9
// Error type: ReferenceError
// Problem: discount is not defined
// Line number: 9 (in script.js)

// 2. Why read full error messages and what 3 things do they give?
// Reading the message saves time because you don't have to guess what broke.
// It gives the error type, what the problem is, and the file name + line number.

// 3. Program causing ReferenceError with labeled parts
console.log(totalPrice);
// Uncaught ReferenceError: totalPrice is not defined at script.js:1
// error type: ReferenceError
// description: totalPrice is not defined
// location: script.js line 1

// 4. TypeError reading property from null and explanation
let u = null;
console.log(u.name);
// Uncaught TypeError: Cannot read properties of null (reading 'name') at script.js:2
// Uncaught -> not handled with try...catch
// TypeError -> wrong data type used
// Cannot read properties of null (reading 'name') -> tried to get .name from null
// at script.js:2 -> file and line where it broke

// 5. Program with error, error message, then fixed version
// wrong:
console.log(city);
// Uncaught ReferenceError: city is not defined

// fixed:
let city = "Agra";
console.log(city);


// Section 4: try...catch (Basic)

// 1. Output of the code:
// Something went wrong
// Program continues

// 2. Purpose of try...catch and what happens to remaining code in try?
// try...catch catches runtime errors so the whole program doesn't stop.
// When an error happens in try, the lines after it inside try are skipped and it jumps straight to catch.

// 3. try...catch printing undeclared variable username
try {
  console.log(username);
} catch (error) {
  console.log("Username is not defined");
}

// 4. Variable set to null, call method, handle with try...catch, print error.message
try {
  let str = null;
  str.toUpperCase();
} catch (error) {
  console.log(error.message);
}

// 5. parseInt("Hello"), if NaN handle in try...catch and continue
try {
  let val = parseInt("Hello");
  if (isNaN(val)) {
    throw "Please enter a valid number";
  }
  console.log(val);
} catch (error) {
  console.log("Please enter a valid number");
}
console.log("Program continues");


// Section 5: try...catch...finally

// 1. Output of test():
// Finally runs
// From try

// 2. Why use finally? What happens on return in try or re-throw in catch?
// finally is for code that has to run no matter what, whether there is an error or not (like cleanup).
// Even if try has a return or catch re-throws the error, finally still runs first before returning or stopping.

// 3. Function returning from try and printing "Cleanup done" in finally
function getData() {
  try {
    return "Done";
  } finally {
    console.log("Cleanup done");
  }
}
console.log(getData());
// Output order:
// Cleanup done
// Done

// 4. try...catch...finally where catch re-throws the error
try {
  console.log(abc);
} catch (error) {
  console.log("Caught error");
  throw error;
} finally {
  console.log("Finally still runs");
}
// Output order:
// Caught error
// Finally still runs
// Uncaught ReferenceError: abc is not defined

// 5. Print "Task started", cause error, catch it, print "Task finished" in finally
console.log("Task started");
try {
  console.log(noVar);
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Task finished");
}


// Section 6: throw - Creating Your Own Errors

// 1. Output of throw "Invalid input":
// Caught: Invalid input

// 2. Purpose of throw and when to use it?
// throw lets us make our own errors manually and send them to catch.
// We use it when a value breaks our own rules (like negative age or dividing by 0) and JS wouldn't stop it on its own.

// 3. parseInt("ABC"), if NaN throw "Invalid marks" and catch it
try {
  let m = parseInt("ABC");
  if (isNaN(m)) {
    throw "Invalid marks";
  }
  console.log(m);
} catch (error) {
  console.log(error);
}

// 4. divide(a, b) throwing "Cannot divide by zero" when b is 0
function divide(a, b) {
  if (b === 0) {
    throw "Cannot divide by zero";
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log(error);
}

// 5. checkAge(age) throwing if age < 0 or > 120, test with -5 and 150
function checkAge(age) {
  if (age < 0 || age > 120) {
    throw "Invalid age";
  }
  console.log("Valid age:", age);
}

try {
  checkAge(-5);
} catch (error) {
  console.log(error);
}

try {
  checkAge(150);
} catch (error) {
  console.log(error);
}


// Section 7: The Error Object

// 1. Output:
// ReferenceError
// x is not defined

// 2. What info does Error object give and what are its main properties?
// It gives info about what went wrong.
// name: type of error (like ReferenceError or TypeError)
// message: short description of what happened
// stack: shows which file, function, and line caused the error

// 3. try...catch causing any error, print error.name and error.message
try {
  console.log(testVar);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

// 4. RangeError using .toFixed(200), catch and print name and message
try {
  let num = 5;
  console.log(num.toFixed(200));
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

// 5. Two separate try...catch blocks for ReferenceError and TypeError
try {
  console.log(someVar);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

try {
  let obj = null;
  console.log(obj.val);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}


// Section 8: Debugging Techniques

// 1. What shows in the console:
// "Total calculated" prints normally
// "Value is missing" shows as a yellow warning
// "Calculation failed" shows as a red error

// 2. Difference between console.log, console.warn, console.error, and debugger
// console.log(): normal output, used to check variable values
// console.warn(): yellow warning for things that might be wrong but don't crash the code
// console.error(): red error message for actual failures
// debugger: pauses the code when DevTools is open so you can check variables line by line

// 3. Sum of 45, 55, and 65 with three console.log() statements
let sum = 0;
sum = sum + 45;
console.log("sum is", sum);
sum = sum + 55;
console.log("sum is", sum);
sum = sum + 65;
console.log("final sum is", sum);

// 4. console.warn() for missing value and console.error() for serious problem
let email = "";
let bal = -100;

if (email === "") {
  console.warn("Email is missing");
}
if (bal < 0) {
  console.error("Balance cannot be negative");
}

// 5. Function with debugger and steps in Chrome DevTools
function multiply(a, b) {
  let res = a * b;
  debugger;
  return res;
}
console.log(multiply(5, 4));
// Steps in Chrome DevTools:
// 1. Open the page in Chrome and press F12 to open DevTools.
// 2. Reload the page while DevTools is open.
// 3. The code will pause on the debugger line in the Sources tab.
// 4. Hover on a, b, and res (or look at Scope on the right) to see their values.
// 5. Press F8 to resume or F10 to go to the next line.


// Section 9: Common Beginner Mistakes

// 1. Output/error:
// Uncaught ReferenceError: username is not defined
// JS is case-sensitive so userName and username are not the same

// 2. Common beginner mistakes in JS
// Wrong spelling or capital letters (userName vs username) -> ReferenceError
// Missing brackets, quotes, or parentheses -> SyntaxError
// Wrong loop start/end (starting at 1 or using <= length) -> skips first item or gives undefined
// Using = instead of == or === in if -> assigns value instead of comparing
// Using properties on null or undefined -> TypeError

// 3. Fix firstName code
let firstName = "Aarav";
console.log(firstName);

// 4. Fix loop for scores = [70, 80, 90]
let scores = [70, 80, 90];

// wrong:
for (let i = 1; i <= scores.length; i++) {
  console.log(scores[i]);
}
// output: 80, 90, undefined

// fixed:
for (let i = 0; i < scores.length; i++) {
  console.log(scores[i]);
}
// output: 70, 80, 90

// 5. Program with one spelling mistake and one missing bracket, then fixed
// broken:
// let cnt = 5;
// if (cunt > 0 {
//   console.log(cnt);
// }

// fixed:
let cnt = 5;
if (cnt > 0) {
  console.log(cnt);
}


// Section 10: Debugging Strategy & Best Practices

// 1. First thing to do when an error shows up in console:
// Read the full error message to check the error type, what's wrong, and which line it's on.

// 2. Five steps of debugging in order
// 1. Read the error message - tells you what went wrong
// 2. Go to the line number - so you check the right spot
// 3. Check variable values with console.log or debugger - see what's actually inside them
// 4. Fix the actual cause - solve the real mistake
// 5. Run and test again - make sure it works properly

// 3. Fix console.log(totalMarks)
let totalMarks = 85;
console.log(totalMarks);

// 4. Marks validation (< 0 or > 100 throws error, handle with try...catch)
let marks = 120;
try {
  if (marks < 0 || marks > 100) {
    throw "Marks must be between 0 and 100";
  }
  console.log("Valid marks:", marks);
} catch (error) {
  console.log("Error:", error);
}

// 5. Age check (< 16 or > 60 throws error, console.error(), finally prints "Process finished")
let age = 14;
try {
  if (age < 16 || age > 60) {
    throw "Age must be between 16 and 60";
  }
  console.log("Valid age:", age);
} catch (error) {
  console.error(error);
} finally {
  console.log("Process finished");
}