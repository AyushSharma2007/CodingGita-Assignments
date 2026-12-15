// Section 1: Reference Datatype & Value Datatype

// 1. Create a number variable `score` with value 85. Assign it to another variable `newScore`. Change `newScore` to 95. Print both variables and observe the result.
var score = 85;
var newScore = score;
newScore = 95;
console.log(score, newScore);

// 2. Create an object `student` with properties `name: "Chetan"` and `age: 21`. Assign it to another variable `temp`. Change the name using `temp`. Print both variables.
var student = { name: "Chetan", age: 21 };
var temp = student;
temp.name = "Rohan";
console.log(student, temp);

// 3. Create an array `marks = [70, 80, 90]`. Assign it to another variable `copyMarks`. Add 95 to `copyMarks` using `push()`. Print both arrays.
var marks = [70, 80, 90];
var copyMarks = marks;
copyMarks.push(95);
console.log(marks, copyMarks);

// 4. Create a string variable `city = "Pune"`. Assign it to another variable `newCity`. Change `newCity` to `"Mumbai"`. Print both variables.
var city = "Pune";
var newCity = city;
newCity = "Mumbai";
console.log(city, newCity);

// 5. Predict the output of the following code and explain the reason:
var a = 40;
var b = a;
b = 60;
console.log(a);
console.log(b);
console.log(
  "Output: 40 and 60. Numbers are primitive value types, so b gets an independent copy of 40 and changing b does not affect a."
);

// 6. Predict the output of the following code:
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name);
console.log("Output: Sneha");

// 7. What is the main difference between Value Datatype and Reference Datatype in JavaScript? Explain with one example of each.
//   "Value datatypes (primitives like number, string, boolean) store the actual value directly and are copied independently (e.g., var x = 10; var y = x;). Reference datatypes (objects, arrays, functions) store a memory reference to the data, so copying shares the same underlying object (e.g., var o1 = { a: 1 }; var o2 = o1;)."


// Section 2: Call by Value & Call by Reference (Call by Sharing)

// 1. Write a function `updateNumber` that takes a number and sets it to 100 inside the function. Call the function with a variable and print the variable after calling.
function updateNumber(n) {
  n = 100;
}
var originalNum = 25;
updateNumber(originalNum);
console.log(originalNum);

// 2. Write a function `updateStudent` that takes a student object and changes its `marks` to 95. Call the function and print the original object.
function updateStudent(s) {
  s.marks = 95;
}
var studentObj = { name: "Aarav", marks: 75 };
updateStudent(studentObj);
console.log(studentObj);

// 3. Create a function that receives an array and adds a new element `"JavaScript"` to it. Call the function and print the original array.
function addLanguage(arr) {
  arr.push("JavaScript");
}
var languages = ["HTML", "CSS"];
addLanguage(languages);
console.log(languages);

// 4. Write a function that receives an object and tries to reassign a completely new object to the parameter. Check whether the original variable changes or not.
function reassignObject(obj) {
  obj = { name: "New Object" };
}
var sampleObj = { name: "Original Object" };
reassignObject(sampleObj);
console.log(sampleObj);

// 5. Predict the output:
function change(x) {
  x = 200;
}
var num = 50;
change(num);
console.log(num);
console.log("Output: 50");

// 6. Predict the output:
function update(obj) {
  obj.city = "Delhi";
}
var person = { city: "Jaipur" };
update(person);
console.log(person.city);
console.log("Output: Delhi");

// 7. Why do we say that JavaScript has only “Call by Value” even when working with objects? What is meant by Call by Sharing?
//   "JavaScript always passes a copy of the argument's value to a function: for primitives it copies the value, and for objects it copies the reference value. Call by Sharing means the function receives a copy of the object's reference, so mutating properties affects the original object, while reassigning the parameter does not."


// Section 3: Immutability & Mutability

// 1. Create an object `user` with `name: "Meera"`. Change the name to `"Ananya"` and print the object to show it is mutable.
var user = { name: "Meera" };
user.name = "Ananya";
console.log(user);

// 2. Create an array `colors = ["Red", "Blue"]`. Add `"Green"` using `push()` and print the array.
var colors = ["Red", "Blue"];
colors.push("Green");
console.log(colors);

// 3. Create an object `student` with `name` and `marks`. Use `Object.freeze()` on it. Try to change the marks and add a new property `city`. Print the object.
var student = { name: "Neha", marks: 88 };
Object.freeze(student);
student.marks = 99;
student.city = "Surat";
console.log(student);

// 4. Create an array `numbers = [10, 20, 30]`. Freeze it using `Object.freeze()`. Try to push 40 and change the first element. Print the array.
var numbers = [10, 20, 30];
Object.freeze(numbers);
try {
  numbers.push(40);
} catch (err) {
  console.log(err.message);
}
numbers[0] = 99;
console.log(numbers);

// 5. Predict the output:
var str = "Hello";
str[0] = "h";
console.log(str);
console.log("Output: Hello");

// 6. Predict the output:
var book = { title: "JS" };
Object.freeze(book);
book.title = "JavaScript";
book.pages = 300;
console.log(book);
console.log("Output: { title: 'JS' }");

// 7. What is the difference between mutable and immutable data? How can we make an object immutable in JavaScript?
//   "Mutable data can be modified in place after creation (objects, arrays), while immutable data cannot be changed once created (primitives like strings and numbers). We can make an object shallowly immutable using Object.freeze(obj)."


// Section 4: Useful Object Built-in Methods

// 1. Create an object `student` with three properties. Use `Object.keys()` and print all property names.
var student = { name: "Karan", age: 20, course: "CSE" };
console.log(Object.keys(student));

// 2. Create an object and use `Object.values()` to print all values.
var gadget = { brand: "Sony", price: 15000, inStock: true };
console.log(Object.values(gadget));

// 3. Create an object and use `Object.entries()` to print all key-value pairs using a loop.
var profile = { username: "dev_01", role: "Admin", active: true };
var entries = Object.entries(profile);
for (var i = 0; i < entries.length; i++) {
  console.log(entries[i][0] + ": " + entries[i][1]);
}

// 4. Create two objects. Use `Object.assign()` to copy properties from both into a new empty object and print the result.
var part1 = { name: "Riya", age: 21 };
var part2 = { city: "Ahmedabad", grade: "A" };
var merged = Object.assign({}, part1, part2);
console.log(merged);

// 5. Predict the output:
var car = {
  brand: "Tata",
  model: "Nexon",
  info: function () {
    console.log(this.brand + " " + this.model);
  }
};
car.info();
console.log("Output: Tata Nexon");

// 6. Predict the output:
var user = { name: "Rohan", age: 22 };
console.log("name" in user);
console.log("city" in user);
console.log("Output: true and false");

// 7. What is the use of `this` keyword inside an object method? Explain with a small example.
var laptop = {
  brand: "ASUS",
  showBrand: function () {
    return this.brand;
  }
};
console.log(laptop.showBrand());
console.log(
  "Inside an object method, `this` refers to the object that called the method, allowing access to its own properties and methods."
);

// Section 5: Copying Objects & Arrays

// 1. Create an object `s1` with `name` and `marks`. Create a copy using `Object.assign()`. Change the marks in the copy and print both objects.
var s1 = { name: "Diya", marks: 82 };
var s2 = Object.assign({}, s1);
s2.marks = 95;
console.log(s1, s2);

// 2. Create an object and make a copy using the spread operator. Change the name in the copy and print both.
var emp1 = { name: "Vikram", role: "Developer" };
var emp2 = { ...emp1 };
emp2.name = "Arjun";
console.log(emp1, emp2);

// 3. Create an array `arr1 = [10, 20, 30]`. Create a copy using `slice()`. Add 40 to the copy and print both arrays.
var arr1 = [10, 20, 30];
var arr2 = arr1.slice();
arr2.push(40);
console.log(arr1, arr2);

// 4. Create an array and make a copy using the spread operator. Change the first element of the copy and print both arrays.
var nums1 = [5, 10, 15];
var nums2 = [...nums1];
nums2[0] = 50;
console.log(nums1, nums2);

// 5. Predict the output:
var obj1 = { x: 10 };
var obj2 = Object.assign({}, obj1);
obj2.x = 20;
console.log(obj1.x);
console.log(obj2.x);
console.log("Output: 10 and 20");

// 6. Predict the output:
var a = [1, 2, 3];
var b = [...a];
b.push(4);
console.log(a);
console.log(b);
console.log("Output: [1, 2, 3] and [1, 2, 3, 4]");

// 7. What is the difference between copying an object using assignment (`=`) and using `Object.assign()` or spread operator?
//   "Assignment (=) copies only the memory reference so both variables point to the same object, whereas Object.assign() and the spread operator create a new object and copy top-level properties into it."


// Section 6: JSON

// 1. Create a JavaScript object with `name`, `age`, and `city`. Convert it into a JSON string using `JSON.stringify()` and print it.
var personObj = { name: "Amit", age: 24, city: "Indore" };
var personJson = JSON.stringify(personObj);
console.log(personJson);

// 2. Take the JSON string from the previous question and convert it back to an object using `JSON.parse()`. Print the name.
var parsedPerson = JSON.parse(personJson);
console.log(parsedPerson.name);

// 3. Create an object, convert it to JSON, and then parse it back. Change one property in the parsed object and print both.
var itemObj = { title: "Keyboard", price: 1500 };
var itemParsed = JSON.parse(JSON.stringify(itemObj));
itemParsed.price = 1800;
console.log(itemObj, itemParsed);

// 4. Write a JSON string manually (with name and marks) and convert it into a JavaScript object. Print the marks.
var manualJson = '{"name":"Kiran","marks":89}';
var manualObj = JSON.parse(manualJson);
console.log(manualObj.marks);

// 5. Predict the output:
var student = { name: "Sneha", marks: 91 };
var str = JSON.stringify(student);
console.log(str);
console.log('Output: {"name":"Sneha","marks":91}');

// 6. Predict the output:
var jsonStr = '{"name":"Ravi","age":23}';
var obj = JSON.parse(jsonStr);
console.log(obj.name);
console.log("Output: Ravi");

// 7. What is the main difference between a JavaScript object and JSON? Why can’t we store functions in JSON?
//   "A JavaScript object is an in-memory data structure that can hold methods, functions, and unquoted keys, whereas JSON is a language-independent text format requiring double-quoted keys and pure data values. JSON cannot store functions because it is strictly for data interchange across different languages, not executable code."


// Section 7: Shallow Copy vs Deep Copy

// 1. Create an object with a nested `address` object. Make a shallow copy using `Object.assign()`. Change the city in the copy and print the original object.
var userOriginal1 = { name: "Kabir", address: { city: "Pune" } };
var userShallow = Object.assign({}, userOriginal1);
userShallow.address.city = "Mumbai";
console.log(userOriginal1);

// 2. Create the same nested object. Make a deep copy using `JSON.parse(JSON.stringify())`. Change the city in the deep copy and print the original.
var userOriginal2 = { name: "Kabir", address: { city: "Pune" } };
var userDeep = JSON.parse(JSON.stringify(userOriginal2));
userDeep.address.city = "Mumbai";
console.log(userOriginal2);

// 3. Create an object containing an array. Make a shallow copy and push a new element into the array through the copy. Check the original.
var coder = { name: "Dev", skills: ["JS", "Python"] };
var coderShallow = { ...coder };
coderShallow.skills.push("SQL");
console.log(coder);

// 4. Create a nested object and make both shallow and deep copies. Modify both copies and compare the effect on the original.
var account = { user: "Tara", settings: { theme: "light" } };
var accountShallow = Object.assign({}, account);
var accountDeep = JSON.parse(JSON.stringify(account));
accountDeep.settings.theme = "blue";
console.log("After deep copy change:", account.settings.theme);
accountShallow.settings.theme = "dark";
console.log("After shallow copy change:", account.settings.theme);

// 5. Predict the output:
var original = { name: "Priya", address: { city: "Surat" } };
var shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original.address.city);
console.log("Output: Ahmedabad");

// 6. Predict the output:
var original = { name: "Priya", address: { city: "Surat" } };
var deep = JSON.parse(JSON.stringify(original));
deep.address.city = "Rajkot";
console.log(original.address.city);
console.log("Output: Surat");

// 7. What is the difference between Shallow Copy and Deep Copy? When should we prefer a deep copy?
//   "A shallow copy duplicates only top-level properties while keeping shared references to nested objects or arrays; a deep copy recursively duplicates every nested level into completely independent data. Prefer a deep copy whenever an object contains nested objects or arrays that will be modified independently."


// Section 8: Nested Objects, Arrays of Objects & Complex Structures

// 1. Create a nested object for a student containing `name` and an `address` object (with `city` and `pincode`). Print the city.
var nestedStudent = {
  name: "Raghav",
  address: { city: "Gandhinagar", pincode: 382010 }
};
console.log(nestedStudent.address.city);

// 2. Create an array of 3 student objects (each with `name` and `marks`). Print the name of the second student.
var studentList = [
  { name: "Meera", marks: 85 },
  { name: "Rohan", marks: 90 },
  { name: "Isha", marks: 78 }
];
console.log(studentList[1].name);

// 3. Add a new student object to the array using `push()`. Then update the marks of the first student.
studentList.push({ name: "Kabir", marks: 88 });
studentList[0].marks = 92;
console.log(studentList);

// 4. Create a batch object that contains `batchName` and an array of student objects. Print the name of the first student.
var batch = {
  batchName: "CSE-AI 2026",
  students: [
    { name: "Ananya", marks: 91 },
    { name: "Vikram", marks: 84 }
  ]
};
console.log(batch.students[0].name);

// 5. Predict the output:
var student = {
  name: "Rohan",
  address: { city: "Pune", pincode: 411001 }
};
console.log(student.address.city);
student.address.city = "Mumbai";
console.log(student.address.city);
console.log("Output: Pune and Mumbai");

// 6. Predict the output:
var students = [
  { name: "Meera", marks: 88 },
  { name: "Kabir", marks: 76 }
];
students.push({ name: "Ananya", marks: 92 });
console.log(students[2].name);
console.log("Output: Ananya");

// 7. What is a nested object? How is an array of objects useful in real-life applications? Give one example.
//   "A nested object is an object stored as a property value inside another object to represent hierarchical data. An array of objects is useful for storing collections of structured records, such as a list of products in an e-commerce catalog."


// Section 8 (Additional Assignment Questions)

// a. Nested Objects

// 1. Create a nested object for a `book` that contains `title` and a `publisher` object (with `name` and `year`). Print the publisher name.
var book = {
  title: "Clean Code",
  publisher: { name: "Prentice Hall", year: 2008 }
};
console.log(book.publisher.name);

// 2. Given the following nested object, update the city to `"Hyderabad"` and add a new property `landmark` inside the address.
var order = {
  orderId: 101,
  customer: {
    name: "Kabir",
    address: {
      city: "Pune",
      pincode: 411001
    }
  }
};
order.customer.address.city = "Hyderabad";
order.customer.address.landmark = "Near City Mall";
console.log(order);

// 3. Given this object, delete the `pincode` and print the complete object after deletion.
var hotel = {
  name: "Sea View",
  location: {
    city: "Goa",
    pincode: 403001,
    state: "Goa"
  }
};
delete hotel.location.pincode;
console.log(hotel);

// 4. Predict the output:
var movie = {
  title: "Inception",
  details: {
    director: "Nolan",
    year: 2010
  }
};
movie.details.year = 2010;
movie.details.rating = 8.8;
console.log(movie.details);
console.log("Output: { director: 'Nolan', year: 2010, rating: 8.8 }");

// 5. Predict the output:
var product = {
  id: 501,
  info: {
    brand: "Sony",
    price: 45000
  }
};
delete product.info.price;
console.log(product.info.brand);
console.log(product.info.price);
console.log("Output: Sony and undefined");

// b. Arrays of Objects

// 1. Create an array of 4 `book` objects. Each book should have `title` and `price`. Print the title of the third book.
var bookList = [
  { title: "Atomic Habits", price: 400 },
  { title: "Deep Work", price: 350 },
  { title: "Sapiens", price: 500 },
  { title: "Dune", price: 450 }
];
console.log(bookList[2].title);

// 2. Given the following array, add a new product and then update the price of the first product to 55000.
var products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Tablet", price: 15000 }
];
products.push({ name: "Smartwatch", price: 8000 });
products[0].price = 55000;
console.log(products);

// 3. Given this array of movies, create a new array of movies whose rating is 8 or above and sort an array in descending order.
var movies = [
  { title: "Interstellar", rating: 8.6 },
  { title: "Inception", rating: 8.8 },
  { title: "Tenet", rating: 7.5 },
  { title: "Dunkirk", rating: 7.8 },
  { title: "Gravity", rating: 8.7 }
];
var topMovies = movies
  .filter(function (m) {
    return m.rating >= 8;
  })
  .sort(function (a, b) {
    return b.rating - a.rating;
  });
console.log(topMovies);

// 4. Sort the following array of cars in ascending order of price and print the sorted array.
var cars = [
  { brand: "Hyundai", price: 900000 },
  { brand: "Tata", price: 750000 },
  { brand: "Honda", price: 1100000 },
  { brand: "Maruti", price: 650000 }
];
cars.sort(function (a, b) {
  return a.price - b.price;
});
console.log(cars);

// 5. From the given array of courses, calculate the total fees of all courses and also find the average fee.
var courses = [
  { name: "HTML", fees: 3000 },
  { name: "CSS", fees: 2500 },
  { name: "JavaScript", fees: 5000 },
  { name: "React", fees: 7000 }
];
var totalFees = 0;
for (var i = 0; i < courses.length; i++) {
  totalFees += courses[i].fees;
}
var averageFee = totalFees / courses.length;
console.log(totalFees, averageFee);

// 6. Predict the output:
var books = [
  { title: "Atomic Habits", price: 400 },
  { title: "Deep Work", price: 350 }
];
books.push({ title: "Ikigai", price: 300 });
books[0].price = 450;
console.log(books[2].title);
console.log(books[0].price);
console.log("Output: Ikigai and 450");

// 7. Predict the output:
var orders = [
  { id: 1, amount: 1500 },
  { id: 2, amount: 2200 },
  { id: 3, amount: 1800 }
];
var result = [];
for (var i = 0; i < orders.length; i++) {
  if (orders[i].amount > 1600) {
    result.push(orders[i]);
  }
}
console.log(result.length);
console.log("Output: 2");

// c. Objects Inside Objects and Arrays

// 1. Create a `library` object that contains `name` and an array of `books`. Each book should have `title` and `author`. Print the author of the second book.
var library = {
  name: "Central Library",
  books: [
    { title: "1984", author: "George Orwell" },
    { title: "The Alchemist", author: "Paulo Coelho" }
  ]
};
console.log(library.books[1].author);

// 2. Given the following data, print the city of the second customer.
var store = {
  name: "Tech World",
  customers: [
    { name: "Ravi", city: "Delhi" },
    { name: "Sneha", city: "Jaipur" },
    { name: "Harsh", city: "Mumbai" }
  ]
};
console.log(store.customers[1].city);

// 3. Given this complex structure, update the price of the second item and then print the complete items array.
var shop = {
  shopName: "Gadget Hub",
  items: [
    { name: "Mouse", price: 800 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
  ]
};
shop.items[1].price = 1800;
console.log(shop.items);

// 4. Predict the output:
var college = {
  name: "Code Institute",
  batches: [
    { id: "A1", strength: 30 },
    { id: "B1", strength: 25 }
  ]
};
college.batches[1].strength = 28;
console.log(college.batches[1].id);
console.log(college.batches[1].strength);
console.log("Output: B1 and 28");

// 5. Predict the output:
var platform = {
  name: "LearnHub",
  courses: [
    { title: "Python", duration: 40 },
    { title: "Java", duration: 50 },
    { title: "C++", duration: 45 }
  ]
};
var total = 0;
for (var i = 0; i < platform.courses.length; i++) {
  total += platform.courses[i].duration;
}
console.log(total);
console.log("Output: 135");

// Extra Mixed Questions (Focus on Filtering & Sorting)

// 6. From the given array of products, filter the products whose price is less than 20000 and then sort the filtered products in ascending order of price.
var products = [
  { name: "Headphones", price: 2500 },
  { name: "Smartwatch", price: 8000 },
  { name: "Speaker", price: 3500 },
  { name: "Camera", price: 22000 },
  { name: "Powerbank", price: 1500 }
];
var filteredSortedProducts = products
  .filter(function (p) {
    return p.price < 20000;
  })
  .sort(function (a, b) {
    return a.price - b.price;
  });
console.log(filteredSortedProducts);

// 7. Given an array of movies, sort them in descending order of rating. Then create a new array that contains only the titles of movies with rating greater than or equal to 8.
var movies = [
  { title: "Avatar", rating: 7.8 },
  { title: "Endgame", rating: 8.4 },
  { title: "Joker", rating: 8.4 },
  { title: "Tenet", rating: 7.4 },
  { title: "Dune", rating: 8.0 }
];
movies.sort(function (a, b) {
  return b.rating - a.rating;
});
var highRatedTitles = movies
  .filter(function (m) {
    return m.rating >= 8;
  })
  .map(function (m) {
    return m.title;
  });
console.log(highRatedTitles);