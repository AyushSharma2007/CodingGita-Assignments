// Section 1: Primitive Types vs Reference Types

// 1. Predict the output of the following code and explain your answer in one sentence:
var x = 50;
var y = x;
y = 100;
console.log(x);
console.log(y);
console.log(
  "Output: 50 and 100. Primitive values are copied by value, so changing y does not affect x."
);

// 2. Explain the difference between how primitive values and objects are stored in memory. Include what happens when we assign one variable to another in both cases.
console.log(
  "Primitive values are stored directly in the variable's memory location on the stack, so assigning one variable to another creates an independent copy of the value. Objects are stored on the heap while variables hold a memory reference (address) to them, so assigning an object variable to another copies the reference and both variables point to the same object."
);

// 3. Given the following code, complete it so that changing `b` does not affect `a`. Then print both variables.
var a = "Hello";
var b = a;
b = "World";
console.log(a);
console.log(b);

// 4. Write a short program that demonstrates a primitive value being copied and then modified independently. After the code, write two lines describing the difference between storing a value and storing a reference.
var score1 = 10;
var score2 = score1;
score2 = 25;
console.log(score1, score2);
console.log(
  "Storing a value means the variable holds the actual data itself, so copies remain completely independent."
);
console.log(
  "Storing a reference means the variable holds the memory address of shared data, so copies point to the same underlying object."
);

// Section 2: Objects Are Stored by Reference

// 1. Predict the output of the following code:
var student1 = { name: "Arvind", age: 18 };
var student2 = student1;
student2.name = "Chetan";
console.log(student1.name);
console.log(student2.name);
console.log("Output: Chetan and Chetan.");

// 2. Explain what happens in memory when we assign one object variable to another variable. Why do both variables end up pointing to the same data?
console.log(
  "Assigning one object variable to another copies only the memory reference stored in the first variable rather than duplicating the object on the heap. Because both variables hold the exact same memory address, they point to the same object."
);

// 3. Create two more variables that refer to the same object. Change the `course` using the third variable and print the object using the first variable.
var profile = { name: "Vikram", age: 19, course: "CSE" };
var profileRef2 = profile;
var profileRef3 = profileRef2;
profileRef3.course = "AI";
console.log(profile);

// 4. Create one object and three different variables that all refer to it. Change different properties through different variables and print the final state of the object from any one of the variables.
var ref1 = { title: "JS Guide", pages: 200, published: false };
var ref2 = ref1;
var ref3 = ref1;
ref1.title = "Modern JS Guide";
ref2.pages = 350;
ref3.published = true;
console.log(ref1);

// Section 3: Changes Affect the Same Object

// 1. What will be the output of this code? Explain briefly.
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;
s2.marks = 90;
s1.name = "Arvind Patel";
console.log(s1);
console.log(s2);
console.log(
  "Output: Both log { name: 'Arvind Patel', marks: 90 } because s1 and s2 reference the same object in memory."
);

// 2. Explain why changing a property through one reference also updates the value when accessed through another reference. What does this tell us about how many objects actually exist in memory?
console.log(
  "Both references point to the exact same object location, so mutating a property modifies that single shared object directly. This tells us that only one object actually exists in memory."
);

// 3. Given the following code, make changes so that both `name` and `marks` are updated using different variables, then print the final object:
var student = { name: "Chirag", marks: 85 };
var display = student;
student.name = "Chirag Shah";
display.marks = 94;
console.log(student);

// 4. Create an object, make a second reference, change a property through the second reference, then re-assign a brand new object to the second reference. Print both variables and explain which changes affected the original object.
var objA = { city: "Surat", pin: 395001 };
var objB = objA;
objB.city = "Ahmedabad";
objB = { city: "Vadodara", pin: 390001 };
console.log(objA);
console.log(objB);
console.log(
  "Changing objB.city affected objA because both still pointed to the same object, whereas reassigning objB to a new object only broke objB's link and left objA unchanged."
);

// Section 4: Arrays Work the Same Way

// 1. Predict the output:
var arr1 = [10, 20, 30];
var arr2 = arr1;
arr2.push(40);
arr1[0] = 100;
console.log(arr1);
console.log(arr2);
console.log("Output: [100, 20, 30, 40] and [100, 20, 30, 40].");

// 2. Explain why arrays behave like objects when assigned to another variable. What actually gets copied when we write `var b = a` where `a` is an array?
console.log(
  "Arrays are a specialized type of object in JavaScript, so they are stored on the heap and accessed by reference. Writing var b = a copies only the memory reference to the array, not its elements."
);

// 3. Create a second reference to it. Change the value at index 0 and also add a new element using the second reference. Print the original array.
var numbers = [5, 10, 15];
var numbersRef = numbers;
numbersRef[0] = 50;
numbersRef.push(20);
console.log(numbers);

// 4. Create two variables that point to the same array. Modify the array using both variables in different ways (index change and adding an element). Print the array once at the end and confirm all changes are present.
var colors1 = ["Red", "Green", "Blue"];
var colors2 = colors1;
colors1[1] = "Yellow";
colors2.push("Purple");
console.log(colors1);

// Section 5: How to Make an Independent Copy

// 1. What will be the output of the following code? Why?
var s1 = { name: "Harsh", marks: 88 };
var s2 = {};
s2.name = s1.name;
s2.marks = s1.marks;
s2.marks = 95;
console.log(s1.marks);
console.log(s2.marks);
console.log(
  "Output: 88 and 95. Creating s2 with {} allocates a separate object in memory and copies the primitive values into it, so updating s2 does not affect s1."
);

// 2. Explain the difference between a reference copy and a manual independent copy of an object. Why does the manual method keep the two objects separate?
console.log(
  "A reference copy assigns the same memory address to another variable, while a manual independent copy creates a brand new empty object and copies each property value into it. Because two distinct objects exist in memory, modifying one does not affect the other."
);

// 3. First create a reference copy and show that changing it affects the original. Then create a manual independent copy and show that changing the manual copy leaves the original untouched.
var original = { name: "Riya", marks: 92 };
var refCopy = original;
refCopy.marks = 80;
console.log("After reference copy change:", original.marks, refCopy.marks);

var manualCopy = {};
manualCopy.name = original.name;
manualCopy.marks = original.marks;
manualCopy.marks = 99;
console.log("After manual copy change:", original.marks, manualCopy.marks);

// 4. Write a small function that receives an object and returns a new object with the same property values (manual copy). Call the function with a student object, change a property in the returned object, and prove the original object was not modified.
function copyObject(source) {
  var copy = {};
  for (var key in source) {
    copy[key] = source[key];
  }
  return copy;
}
var originalStudent = { name: "Meera", marks: 87 };
var copiedStudent = copyObject(originalStudent);
copiedStudent.marks = 100;
console.log("Original:", originalStudent);
console.log("Copied:", copiedStudent);

// Section 6: Common Mistakes

// 1. Debug the following code. What is the common mistake and what is the actual output?
var obj1 = { score: 50 };
var obj2 = obj1;
obj2.score = 80;
console.log(obj1.score);
console.log(
  "Common mistake: Assuming var obj2 = obj1 creates an independent copy of obj1. Actual output: 80."
);

// 2. Explain the four common mistakes related to object and array references mentioned in the notes. For each mistake, briefly state what developers usually assume versus what actually happens.

//   "1. Object assignment: Developers assume var b = a creates a new object copy, but it actually copies the reference so both point to the same object."

//   "2. Array assignment: Developers assume var arr2 = arr1 duplicates the array, but both variables actually reference and mutate the same array."

//   "3. Passing objects or arrays to functions: Developers assume changes inside a function stay local, but because the reference is passed, mutating properties or elements modifies the original data outside."

//   "4. Comparing objects or arrays with ===: Developers assume === checks whether two objects or arrays have identical contents, but it actually checks whether they share the exact same memory reference."


// 3. First assign it to a second variable and modify it (showing the common mistake). Then create a correct independent copy by manually copying each element into a new array and prove the two arrays are now separate.
var list1 = [1, 2, 3];
var list2 = list1;
list2.push(4);
console.log("Mistake (shared reference):", list1, list2);

var listCopy = [];
for (var i = 0; i < list1.length; i++) {
  listCopy[i] = list1[i];
}
listCopy.push(99);
console.log("Independent copy:", list1, listCopy);

// 4. Write a function that receives an object and changes one of its properties. Call the function with a student object and then print the original object outside the function. Explain why the original object shows the change even though it was not returned from the function.
function promoteStudent(stu) {
  stu.marks = stu.marks + 5;
}
var learner = { name: "Karan", marks: 75 };
promoteStudent(learner);
console.log(learner);
console.log(
  "Passing learner to the function passes its memory reference, so the parameter stu points to the exact same object and mutates it directly in memory without needing a return value."
);