// Section 1: What Is an Object?

// 1. Create an object named book with three properties: title, author, and pages.
const book = {
  title: "Atomic Habits",
  author: "James Clear",
  pages: 320,
};

// 2. Create an object that stores a string, a number, and a boolean value.
const user = {
  username: "arjun07",
  score: 95,
  isOnline: true,
};

// 3. Create an object named person that contains a string, a number, a boolean, an array, and a nested object.
const person = {
  name: "Meera",
  age: 22,
  isStudent: true,
  hobbies: ["reading", "cycling", "music"],
  address: {
    city: "Pune",
    state: "Maharashtra",
  },
};

// 4. Create an object that includes all six types of values: string, number, boolean, array, nested object, and a method.
const profile = {
  name: "Kabir",
  age: 24,
  isVerified: true,
  skills: ["HTML", "CSS", "JavaScript"],
  location: { city: "Jaipur", country: "India" },
  introduce() {
    return `Hi, I am ${this.name} from ${this.location.city}.`;
  },
};

// 5. Write an object named student that has a method returning a greeting message using the student's name.
const student = {
  name: "Aarav",
  greet() {
    return `Hello, ${this.name}! Welcome back.`;
  },
};

// Section 2: Why Do We Need Objects?

// 1. Convert these three variables into one object: name = "Rahul", age = 20, city = "Delhi".
const rahul = {
  name: "Rahul",
  age: 20,
  city: "Delhi",
};

// 2. Create one object to store details of a product (name, price, and availability).
const product = {
  name: "Wireless Mouse",
  price: 1299,
  isAvailable: true,
};

// 3. Explain in one or two lines why using an object is better than using many separate variables.
// An object groups related data under one variable name, keeping code organized and easier to manage and pass around.

// 4. Create objects for a student and a book. Show how related data is grouped together.
const collegeStudent = {
  name: "Riya",
  rollNo: 14,
  course: "B.Tech CSE",
};

const textbook = {
  title: "Clean Code",
  author: "Robert C. Martin",
  price: 550,
};

// 5. Given five separate variables about a car, convert them into a single well-structured object.
const car = {
  brand: "Honda",
  model: "Civic",
  year: 2024,
  color: "White",
  fuelType: "Petrol",
};

// Section 3: Creating Objects

// 1. Create a student object using object literal syntax.
const studentLiteral = {
  name: "Neha",
  age: 19,
  grade: "A",
};

// 2. Create an empty object using new Object() and add three properties to it.
const laptop = new Object();
laptop.brand = "ASUS";
laptop.ram = "16GB";
laptop.ssd = "512GB";

// 3. Create a constructor function named Car that accepts brand and model, then create two car objects using it.
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}
const car1 = new Car("Toyota", "Corolla");
const car2 = new Car("Hyundai", "Creta");

// 4. Create the same employee data once using object literal and once using a constructor function.
const empLiteral = {
  name: "Vikram",
  role: "Developer",
  salary: 65000,
};

function Employee(name, role, salary) {
  this.name = name;
  this.role = role;
  this.salary = salary;
}
const empConstructed = new Employee("Vikram", "Developer", 65000);

// 5. Create three student objects using a constructor function and store them in an array.
function StudentModel(name, marks) {
  this.name = name;
  this.marks = marks;
}
const constructedStudents = [
  new StudentModel("Asha", 88),
  new StudentModel("Rohan", 76),
  new StudentModel("Karan", 92),
];

// Section 4: Accessing Object Properties

// 1. Access and print the name and age of a student object using dot notation.
const s4 = { name: "Aman", age: 20 };
console.log(s4.name);
console.log(s4.age);

// 2. Access a property that has a space in its key using bracket notation.
const course = { "course name": "JavaScript Fundamentals" };
console.log(course["course name"]);

// 3. Store a property name in a variable and access its value using that variable.
const key4 = "age";
console.log(s4[key4]);

// 4. Create an object with five properties and print all values using both dot and bracket notation.
const mobile = {
  brand: "Samsung",
  model: "Galaxy A16",
  storage: "128GB",
  is5G: true,
  price: 18999,
};
console.log(mobile.brand, mobile.model, mobile.storage, mobile.is5G, mobile.price);
console.log(mobile["brand"], mobile["model"], mobile["storage"], mobile["is5G"], mobile["price"]);

// 5. Write code that correctly accesses a property when the key is stored in a variable (show both correct and incorrect ways).
const propName = "brand";
console.log(mobile.propName);
console.log(mobile[propName]);

// Section 5: Adding New Properties

// 1. Create an object with two properties and then add a third property to it.
const item = { name: "Pen", price: 20 };
item.color = "Blue";

// 2. Add a property whose key contains a space to an existing object.
item["made in"] = "India";

// 3. Start with an empty object and add four properties one by one.
const movie = {};
movie.title = "Ford v Ferrari";
movie.year = 2019;
movie.genre = "Drama";
movie.rating = 8.1;

// 4. Create a student object and add both a normal property and a property with a space in the key.
const s5 = { name: "Diya" };
s5.age = 19;
s5["roll number"] = 104;

// 5. Add multiple properties to an object using both dot notation and bracket notation in the same program.
const account = {};
account.holder = "Dev";
account.balance = 5000;
account["account type"] = "Savings";
account["branch code"] = "SBIN001";

// Section 6: Updating Property Values

// 1. Update the age of a student object and print the object.
const s6 = { name: "Priya", age: 18 };
s6.age = 19;
console.log(s6);

// 2. Update one property using dot notation and another using bracket notation.
const b6 = { title: "Dune", "page count": 412 };
b6.title = "Dune Messiah";
b6["page count"] = 350;

// 3. Create an object, print it, update two properties, and print it again to show the changes.
const player = { name: "Rohit", level: 3, score: 150 };
console.log(player);
player.level = 4;
player.score = 240;
console.log(player);

// 4. Change the value of a property that was originally a number into a string and observe the result.
const order = { id: 101, amount: 500 };
order.amount = "Five Hundred";
console.log(order.amount, typeof order.amount);

// 5. Write a small program that updates properties of an object based on user-defined new values.
const userProfile = { name: "Guest", city: "Unknown" };
function updateProfile(obj, newName, newCity) {
  obj.name = newName;
  obj.city = newCity;
}
updateProfile(userProfile, "Siddharth", "Agra");
console.log(userProfile);

// Section 7: Deleting Properties

// 1. Delete one property from a student object and print the object.
const s7 = { name: "Ananya", age: 20, grade: "A" };
delete s7.grade;
console.log(s7);

// 2. Try deleting a property that does not exist and observe the result.
console.log(delete s7.address, s7);

// 3. Create an object with four properties, delete two of them, and print the final object.
const c7 = { brand: "Tata", model: "Nexon", year: 2024, color: "Grey" };
delete c7.year;
delete c7.color;
console.log(c7);

// 4. Write code that deletes a property only if it exists in the object.
const keyToDelete = "model";
if (keyToDelete in c7) {
  delete c7[keyToDelete];
}

// 5. Create an object, delete a property, and then try to access the deleted property. Explain what happens.
const gadget = { name: "Watch", price: 1500 };
delete gadget.price;
console.log(gadget.price);
// Accessing a deleted property returns undefined because the key no longer exists on the object.

// Section 8: Objects Can Store Anything

// 1. Create an object that contains an array as one of its properties.
const playlist = {
  title: "Workout Mix",
  songs: ["Track 1", "Track 2", "Track 3"],
};

// 2. Create an object that contains another object inside it.
const emp8 = {
  name: "Manish",
  department: {
    name: "Engineering",
    floor: 3,
  },
};

// 3. Create a product object that has an array of colors and a nested manufacturer object.
const shoe = {
  name: "Sneakers",
  colors: ["Black", "White", "Red"],
  manufacturer: {
    name: "StrideCo",
    country: "India",
  },
};

// 4. Add a method to an object that returns information using other properties of the same object.
const rectangle = {
  width: 10,
  height: 5,
  getArea() {
    return `Area is ${this.width * this.height}`;
  },
};

// 5. Create one object that contains a string, number, array, nested object, and a method. Call the method and print selected values.
const phone = {
  name: "Pixel",
  price: 55000,
  features: ["OLED", "5G", "Fast Charge"],
  specs: { ram: "8GB", battery: "4700mAh" },
  summary() {
    return `${this.name} (${this.specs.ram} RAM) costs ${this.price}`;
  },
};
console.log(phone.summary());
console.log(phone.features[0], phone.specs.battery);

// Section 9: Methods & the this Keyword

// 1. Create an object with a method that prints a simple message.
const printer = {
  printMessage() {
    console.log("Hello from the object method!");
  },
};

// 2. Create an object with a method that uses this to access the object's name.
const dog = {
  name: "Bruno",
  speak() {
    console.log(`My name is ${this.name}`);
  },
};

// 3. Create a student object with a method getDetails that returns name and marks using this.
const s9a = {
  name: "Kavya",
  marks: 86,
  getDetails() {
    return `Name: ${this.name}, Marks: ${this.marks}`;
  },
};

// 4. Write a method that checks whether a student has passed (marks >= 40) using this.
const s9b = {
  name: "Varun",
  marks: 38,
  hasPassed() {
    return this.marks >= 40 ? "Passed" : "Failed";
  },
};

// 5. Create an object with two methods: one returns the full name and the other checks adult status using this.
const citizen = {
  firstName: "Aarav",
  lastName: "Verma",
  age: 21,
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  isAdult() {
    return this.age >= 18;
  },
};

// Section 10: Looping Through an Object

const scores10 = {
  name: "Rohan",
  math: 90,
  physics: 85,
  grade: "A",
  chemistry: 78,
};

// 1. Use a for...in loop to print all keys of an object.
for (let key in scores10) {
  console.log(key);
}

// 2. Use a for...in loop to print all values of an object.
for (let key in scores10) {
  console.log(scores10[key]);
}

// 3. Write a for...in loop that prints both key and value in the format key: value.
for (let key in scores10) {
  console.log(`${key}: ${scores10[key]}`);
}

// 4. Count the total number of properties in an object using a for...in loop.
let propCount = 0;
for (let key in scores10) {
  propCount++;
}
console.log(propCount);

// 5. Write a loop that prints only those properties whose values are numbers.
for (let key in scores10) {
  if (typeof scores10[key] === "number") {
    console.log(`${key}: ${scores10[key]}`);
  }
}

// Section 11: Nested Objects

// 1. Create a student object that contains an address object with city and pincode.
const s11 = {
  name: "Ishaan",
  address: {
    city: "Ahmedabad",
    pincode: 380001,
  },
};

// 2. Access and print the city from a nested address object.
console.log(s11.address.city);

// 3. Create a company object with a nested address and an array of employees.
const company = {
  name: "TechNova",
  address: {
    city: "Bengaluru",
    pincode: 560001,
  },
  employees: ["Asha", "Karan", "Meera"],
};

// 4. Use a for...in loop to print all properties of a nested object.
for (let key in company.address) {
  console.log(`${key}: ${company.address[key]}`);
}

// 5. Create a deeply nested object (object inside object inside object) and access the innermost value.
const university = {
  department: {
    lab: {
      systemName: "AI-Workstation-01",
    },
  },
};
console.log(university.department.lab.systemName);

// Section 12: Array of Objects

// 1. Create an array of three student objects and print the name of the first student.
const students12 = [
  { name: "Riya", marks: 82 },
  { name: "Aman", marks: 91 },
  { name: "Neha", marks: 76 },
];
console.log(students12[0].name);

// 2. Loop through an array of student objects and print name and marks of each.
for (let s of students12) {
  console.log(`${s.name}: ${s.marks}`);
}

// 3. Create an array of product objects and print the names of all products.
const products12 = [
  { name: "Keyboard", price: 1500 },
  { name: "Monitor", price: 12000 },
  { name: "Headphones", price: 2500 },
];
for (let p of products12) {
  console.log(p.name);
}

// 4. From an array of student objects, find and print the student with the highest marks.
let topStudent = students12[0];
for (let s of students12) {
  if (s.marks > topStudent.marks) {
    topStudent = s;
  }
}
console.log(topStudent.name, topStudent.marks);

// 5. Create an array of five student objects and calculate the average marks of all students.
const fiveStudents = [
  { name: "Aarav", marks: 80 },
  { name: "Meera", marks: 90 },
  { name: "Kabir", marks: 70 },
  { name: "Diya", marks: 85 },
  { name: "Dev", marks: 75 },
];
let totalMarks = 0;
for (let s of fiveStudents) {
  totalMarks += s.marks;
}
const avgMarks = totalMarks / fiveStudents.length;

// Section 13: Objects vs Arrays

// 1. Write one example where an object is the correct choice.
const bankAccount = {
  accountNumber: "1234567890",
  holderName: "Rahul",
  balance: 15000,
};

// 2. Write one example where an array is the correct choice.
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// 3. Create one object representing a single book and one array containing three books.
const singleBook = { title: "1984", author: "George Orwell", pages: 328 };
const bookLibrary = [
  { title: "1984", author: "George Orwell" },
  { title: "The Hobbit", author: "J.R.R. Tolkien" },
  { title: "Sapiens", author: "Yuval Noah Harari" },
];

// 4. Explain the main difference between an object and an array in one or two lines with examples.
// An object stores key-value pairs for a single entity (e.g., { name: "Pen", price: 10 }),
// whereas an array stores an ordered list accessed by index (e.g., ["Pen", "Pencil", "Eraser"]).

// 5. Given a real-world situation (list of employees vs details of one employee), decide whether to use an object or an array and justify.
// Use an object for details of one employee because each attribute has a named key (id, name, role);
// use an array for a list of employees because it stores an ordered collection of multiple employee objects.

// Section 14: Checking Properties & Getting Keys / Values

const p14 = {
  name: "Kiran",
  age: 23,
  city: "Surat",
};

// 1. Check whether a property named "age" exists in an object using the in operator.
console.log("age" in p14);

// 2. Use Object.keys() to print all keys of an object.
console.log(Object.keys(p14));

// 3. Use Object.values() and Object.entries() on the same object and print both results.
console.log(Object.values(p14));
console.log(Object.entries(p14));

// 4. Write code that prints the value of a property only if it exists, otherwise prints "Not found".
const searchKey = "email";
if (searchKey in p14) {
  console.log(p14[searchKey]);
} else {
  console.log("Not found");
}

// 5. Create an object and write a program that prints the number of properties it has using Object.keys().
console.log(Object.keys(p14).length);

// Section 15: Complete Example

// 1. Create a student object with a scores array and a method that returns the total of all scores.
const s15 = {
  name: "Rohan",
  scores: [85, 90, 78, 92],
  getTotal() {
    let total = 0;
    for (let score of this.scores) {
      total += score;
    }
    return total;
  },
};

// 2. Modify the getAverage method so that it works for any number of scores.
s15.getAverage = function () {
  if (this.scores.length === 0) return 0;
  return this.getTotal() / this.scores.length;
};

// 3. Create an object with a method that returns both total and average of marks.
const report = {
  marks: [70, 80, 90],
  getSummary() {
    let total = 0;
    for (let m of this.marks) {
      total += m;
    }
    return { total, average: total / this.marks.length };
  },
};

// 4. Write a method that returns the highest score from the scores array using this.
const exam = {
  scores: [64, 91, 77, 88, 95],
  getHighest() {
    let max = this.scores[0];
    for (let score of this.scores) {
      if (score > max) {
        max = score;
      }
    }
    return max;
  },
};

// 5. Create a student object with name, scores array, and two methods: one for average and one for grade (A/B/C based on average).
const gradedStudent = {
  name: "Meera",
  scores: [88, 92, 81, 85],
  getAverage() {
    let total = 0;
    for (let score of this.scores) {
      total += score;
    }
    return total / this.scores.length;
  },
  getGrade() {
    const avg = this.getAverage();
    if (avg >= 80) return "A";
    if (avg >= 60) return "B";
    return "C";
  },
};

// Section 16: Common Mistakes

// 1. Show the wrong and correct way of accessing a property when the key is stored in a variable.
const u16 = { name: "Amit", role: "Admin" };
const key16 = "role";
console.log(u16.key16);
console.log(u16[key16]);

// 2. Create an object that has a property with a space in its key and access it correctly.
const ticket = { "seat number": "14A" };
console.log(ticket["seat number"]);

// 3. Explain why we should not depend on the order of properties in an object. Give a short example.
// JavaScript lists non-negative integer keys in ascending numeric order first before string keys, regardless of insertion order.
const mixedKeys = { b: "second", "2": "two", a: "first", "1": "one" };
console.log(Object.keys(mixedKeys));

// 4. Write code that incorrectly uses this and then correct it.
const badUser = {
  name: "Neha",
  greet: () => `Hello, ${this?.name}`,
};

const goodUser = {
  name: "Neha",
  greet() {
    return `Hello, ${this.name}`;
  },
};

// 5. Identify and fix three common mistakes in a given incorrect object-related code snippet (you can create the incorrect code yourself).
/*
const badLaptop = {
  brand = "Dell",
  "screen size": 15.6,
  showBrand: () => this.brand,
};
console.log(badLaptop.screen size);
*/
const fixedLaptop = {
  brand: "Dell",
  "screen size": 15.6,
  showBrand() {
    return this.brand;
  },
};
console.log(fixedLaptop["screen size"]);
console.log(fixedLaptop.showBrand());