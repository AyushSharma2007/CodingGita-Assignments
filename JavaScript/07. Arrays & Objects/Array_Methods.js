// 1. push()

// 1. Create an array of 3 colors, add 2 more using push(), and print.
let colors = ["Red", "Blue", "Green"];
colors.push("Yellow", "Purple");
console.log(colors);

// 2. Start with an empty array and use push() three times to add 5, 10, and 15.
let pushedNums = [];
pushedNums.push(5);
pushedNums.push(10);
pushedNums.push(15);
console.log(pushedNums);

// 3. Add "Eraser" and "Scale" to ["Pen", "Book"] in a single push() call.
let items = ["Pen", "Book"];
items.push("Eraser", "Scale");
console.log(items);

// 4. Where does push() add the new element(s) in the array?
// Answer: At the end of the array.

// 5. Does push() change the original array? Explain in one sentence.
// Answer: Yes, push() mutates the original array directly by appending the new elements to its end.


// 2. pop()

// 1. Create an array of 5 numbers, use pop() twice, and print the modified array and removed values.
let popNums = [10, 20, 30, 40, 50];
let removed1 = popNums.pop();
let removed2 = popNums.pop();
console.log("Modified array:", popNums, "| Removed:", removed1, removed2);

// 2. Remove the last element from ["Red", "Blue", "Green"] and print both.
let popColors = ["Red", "Blue", "Green"];
let removedColor = popColors.pop();
console.log("Array:", popColors, "| Removed:", removedColor);

// 3. Call pop() once on [100, 200, 300, 400], store in a variable, and print both.
let bigNums = [100, 200, 300, 400];
let lastNum = bigNums.pop();
console.log("Removed:", lastNum, "| Array:", bigNums);

// 4. What does pop() return?
// Answer: The removed last element of the array.

// 5. What happens if you call pop() on an empty array?
// Answer: The array stays empty and pop() returns undefined.


// 3. unshift()

// 1. Add "HTML" at the beginning of ["CSS", "JavaScript"] using unshift().
let webTech = ["CSS", "JavaScript"];
webTech.unshift("HTML");
console.log(webTech);

// 2. Add 5 and 10 at the beginning of [20, 30] using unshift().
let unshiftNums = [20, 30];
unshiftNums.unshift(5, 10);
console.log(unshiftNums);

// 3. Start with an empty array and use unshift() to add three city names one by one.
let unshiftCities = [];
unshiftCities.unshift("Surat");
unshiftCities.unshift("Rajkot");
unshiftCities.unshift("Ahmedabad");
console.log(unshiftCities);

// 4. Where does unshift() add the new element(s)?
// Answer: At the beginning (index 0) of the array.

// 5. Can unshift() add more than one element at the same time? Give a short explanation.
// Answer: Yes, passing multiple arguments separated by commas inserts all of them at the start in the same order.


// 4. shift()

// 1. Remove the first city from an array of 4 city names and print both.
let shiftCities = ["Agra", "Surat", "Ahmedabad", "Pune"];
let removedCity = shiftCities.shift();
console.log("Remaining:", shiftCities, "| Removed:", removedCity);

// 2. Call shift() twice on [10, 20, 30, 40] and print the final array and removed values.
let shiftNums = [10, 20, 30, 40];
let firstRemoved = shiftNums.shift();
let secondRemoved = shiftNums.shift();
console.log("Final array:", shiftNums, "| Removed:", firstRemoved, secondRemoved);

// 3. Remove the first element from ["Apple", "Banana", "Mango"], store in a variable, and print both.
let shiftFruits = ["Apple", "Banana", "Mango"];
let firstFruit = shiftFruits.shift();
console.log("Removed:", firstFruit, "| Array:", shiftFruits);

// 4. How is shift() different from pop()?
// Answer: shift() removes the first element of an array, whereas pop() removes the last element.

// 5. What does shift() return?
// Answer: The removed first element (or undefined if the array is empty).


// 5. indexOf()

// 1. Find the index of an existing fruit and a non-existing fruit in an array of 6 fruits.
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Kiwi"];
console.log("Exists:", fruits.indexOf("Mango"), "| Not found:", fruits.indexOf("Papaya"));

// 2. Print the index of "B" in ["A", "B", "C", "B", "D"].
let letters = ["A", "B", "C", "B", "D"];
console.log(letters.indexOf("B"));

// 3. Check the index of a name in an array of 4 student names.
let studentNames = ["Jenil", "Mahir", "Ayush", "Arjun"];
console.log(studentNames.indexOf("Ayush"));

// 4. What does indexOf() return if the element is not found?
// Answer: -1.

// 5. What will indexOf() return if the element appears more than once in the array?
// Answer: The index of its first occurrence.


// 6. lastIndexOf()

// 1. Find the last occurrence of an element repeated 3 times.
let repeatedArr = ["JS", "Python", "JS", "C++", "JS"];
console.log(repeatedArr.lastIndexOf("JS"));

// 2. Print the last index of "Y" and "X" in ["X", "Y", "Z", "Y", "X"].
let xyz = ["X", "Y", "Z", "Y", "X"];
console.log("Last Y:", xyz.lastIndexOf("Y"), "| Last X:", xyz.lastIndexOf("X"));

// 3. Find the last index of a repeated number in an array of 5 numbers.
let repeatNums = [5, 12, 8, 12, 20];
console.log(repeatNums.lastIndexOf(12));

// 4. How is lastIndexOf() different from indexOf()?
// Answer: indexOf() searches from left to right and returns the first match; lastIndexOf() searches from right to left and returns the last match.

// 5. When would you prefer lastIndexOf() over indexOf()?
// Answer: When an array contains duplicate values and you need the position of the most recent (last) occurrence.


// 7. includes()

// 1. Check whether a friend's name is present using includes() and print a message.
let friends = ["Rahul", "Aman", "Priya", "Neha"];
if (friends.includes("Aman")) {
    console.log("Aman is in the friends list.");
} else {
    console.log("Aman is not in the friends list.");
}

// 2. Check if 33 and 55 are present in [11, 22, 33, 44].
let incNums = [11, 22, 33, 44];
console.log("33:", incNums.includes(33), "| 55:", incNums.includes(55));

// 3. Check for one existing and one non-existing subject in an array of 4 subjects.
let subjects = ["Math", "Physics", "Python", "JavaScript"];
console.log("Python:", subjects.includes("Python"), "| Biology:", subjects.includes("Biology"));

// 4. What does includes() return?
// Answer: A boolean value (true if the element exists, false otherwise).

// 5. Does includes() work the same way for both numbers and strings?
// Answer: Yes, it checks for an exact match (case-sensitive for strings) for both numbers and strings.


// 8. reverse()

// 1. Reverse an array of 5 numbers and print before and after.
let revNums = [1, 2, 3, 4, 5];
console.log("Before:", revNums);
revNums.reverse();
console.log("After:", revNums);

// 2. Reverse ["A", "B", "C", "D"] and print.
let revLetters = ["A", "B", "C", "D"];
revLetters.reverse();
console.log(revLetters);

// 3. Reverse an array of 4 city names and print.
let revCities = ["Delhi", "Mumbai", "Jaipur", "Goa"];
revCities.reverse();
console.log(revCities);

// 4. Does reverse() create a new array or modify the original one?
// Answer: It modifies the original array directly.

// 5. What is the meaning of "in-place" when we say reverse() works in-place?
// Answer: It changes the elements directly inside the existing array in memory without creating a new copy.


// 9. sort() - Basic Version

// 1. Sort an array of 5 student names alphabetically.
let sortStudents = ["Yashvi", "Arjun", "Priyesha", "Jenil", "Mahir"];
sortStudents.sort();
console.log(sortStudents);

// 2. Sort ["Dog", "Cat", "Elephant", "Ant"] and print.
let animals = ["Dog", "Cat", "Elephant", "Ant"];
animals.sort();
console.log(animals);

// 3. Sort [40, 100, 5, 25] and print.
let sortNums = [40, 100, 5, 25];
sortNums.sort();
console.log(sortNums);

// 4. Why does sort() give an incorrect order for [40, 100, 5, 25]?
// Answer: By default, sort() converts numbers to strings and sorts them alphabetically ("100", "25", "40", "5") instead of numerically.

// 5. Does sort() change the original array?
// Answer: Yes, it sorts the original array in-place.


// 10. join()

// 1. Convert 4 programming languages into a string separated by " | ".
let langs = ["Python", "JavaScript", "C", "Java"];
console.log(langs.join(" | "));

// 2. Join ["HTML", "CSS", "JavaScript"] with " - ".
let frontend = ["HTML", "CSS", "JavaScript"];
console.log(frontend.join(" - "));

// 3. Join 3 favorite subjects using " / ".
let favSubjects = ["AI", "DSA", "Web Dev"];
console.log(favSubjects.join(" / "));

// 4. What happens if you do not pass any separator to join()?
// Answer: It joins the elements using a comma (",") by default.

// 5. What does join() return - an array or a string?
// Answer: A string.


// 11. concat()

// 1. Combine two number arrays using concat() and print the new array and both originals.
let numSet1 = [10, 20];
let numSet2 = [30, 40];
let combinedNums = numSet1.concat(numSet2);
console.log("New:", combinedNums, "| Original 1:", numSet1, "| Original 2:", numSet2);

// 2. Combine arr1 = [1, 2] and arr2 = [3, 4] using concat().
let arr1 = [1, 2];
let arr2 = [3, 4];
console.log(arr1.concat(arr2));

// 3. Combine three small arrays in a single concat() call.
let part1 = ["A", "B"];
let part2 = ["C", "D"];
let part3 = ["E", "F"];
console.log(part1.concat(part2, part3));

// 4. Does concat() change the original arrays?
// Answer: No, it returns a new array without modifying the original arrays.

// 5. Can you combine more than two arrays using one concat() call?
// Answer: Yes, you can pass multiple arrays as comma-separated arguments.


// 12. slice()

// 1. Extract elements from index 2 to 5 of [5, 10, 15, 20, 25, 30] using slice().
let sliceArr1 = [5, 10, 15, 20, 25, 30];
console.log(sliceArr1.slice(2, 5));

// 2. Use slice(1, 4) on [10, 20, 30, 40, 50] and print both new and original arrays.
let sliceArr2 = [10, 20, 30, 40, 50];
let slicedPart = sliceArr2.slice(1, 4);
console.log("New:", slicedPart, "| Original:", sliceArr2);

// 3. Extract the first 3 elements from an array of 6 numbers using slice().
let sixNums = [2, 4, 6, 8, 10, 12];
console.log(sixNums.slice(0, 3));

// 4. Does slice() modify the original array?
// Answer: No, it returns a new array containing the extracted portion.

// 5. What happens if you omit the second argument in slice()?
// Answer: It extracts elements from the starting index all the way to the end of the array.


// 13. splice()

// 1. Insert "Krishna" between "Jenil" and "Mahir" in ["Jenil", "Mahir", "Arjun"].
let spliceNames = ["Jenil", "Mahir", "Arjun"];
spliceNames.splice(1, 0, "Krishna");
console.log(spliceNames);

// 2. Remove 2 elements starting from index 1 of [10, 20, 30, 40, 50] and insert a new number.
let spliceNums = [10, 20, 30, 40, 50];
spliceNums.splice(1, 2, 99);
console.log(spliceNums);

// 3. Replace 200 with 250 in [100, 200, 300] using splice().
let replaceNums = [100, 200, 300];
replaceNums.splice(1, 1, 250);
console.log(replaceNums);

// 4. What is the main difference between slice() and splice()?
// Answer: slice() copies a portion into a new array without changing the original, whereas splice() modifies the original array by adding, removing, or replacing elements.

// 5. Does splice() change the original array?
// Answer: Yes.


// 14. toString()

// 1. Convert 4 favorite movies into a string using toString().
let favMovies = ["Inception", "Interstellar", "Ford v Ferrari", "Joker"];
console.log(favMovies.toString());

// 2. Convert [1, 2, 3, 4] to a string using toString().
let strNums = [1, 2, 3, 4];
console.log(strNums.toString());

// 3. Convert 3 subject names to a string using toString().
let strSubjects = ["Maths", "Python", "JavaScript"];
console.log(strSubjects.toString());

// 4. How is toString() different from join()?
// Answer: join() lets you specify any custom separator, while toString() always uses a comma and does not accept a separator.

// 5. What separator does toString() use by default?
// Answer: A comma (",").


// 15. fill()

// 1. Fill an array of 6 numbers entirely with 10.
let fillArr1 = [1, 2, 3, 4, 5, 6];
fillArr1.fill(10);
console.log(fillArr1);

// 2. Fill [1, 2, 3, 4, 5] with 0 and print.
let fillArr2 = [1, 2, 3, 4, 5];
fillArr2.fill(0);
console.log(fillArr2);

// 3. Fill an array of 4 elements with "Hello".
let fillArr3 = ["a", "b", "c", "d"];
fillArr3.fill("Hello");
console.log(fillArr3);

// 4. Does fill() change the original array?
// Answer: Yes, it modifies the original array in-place.

// 5. Can fill() change only a part of the array?
// Answer: Yes, by providing optional start and end indices: fill(value, start, end).
