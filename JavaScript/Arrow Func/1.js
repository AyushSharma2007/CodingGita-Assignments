// Section 1: What Are Arrow Functions?

// 1. Guess the output
// Hello Students!

// 2. Debug the code
const welcome = () => {
    console.log("Welcome to JavaScript");
};
welcome();

// 3. What is an arrow function? How is it different in appearance from a normal function?
// An arrow function is a shorter way to write a function using => instead of the function keyword, usually stored in a variable.

// 4. Write an arrow function named sayHello that prints "Hello Students!" when called.
const sayHello = () => {
    console.log("Hello Students!");
};
sayHello();

// 5. Convert the normal function introduce() into an arrow function.
const introduce = () => {
    console.log("I am learning arrow functions");
};
introduce();


// Section 2: Arrow Function Syntax

// 1. Guess the output
// 40

// 2. Debug the code
const multiply = (a, b) => {
    console.log(a * b);
};
multiply(4, 5);

// 3. Explain the basic syntax of an arrow function (const, parameters, =>, and {}).
// const: declares the variable holding the function.
// parameters: inputs placed inside ().
// =>: separates parameters from the function body.
// {}: holds the code block to execute.

// 4. Write an arrow function named subtract that accepts two numbers and prints their difference.
const subtract = (a, b) => {
    console.log(a - b);
};
subtract(20, 8);

// 5. Create an arrow function that accepts three numbers and prints their sum.
const sumThree = (a, b, c) => {
    console.log(a + b + c);
};
sumThree(10, 20, 30);


// Section 3: Arrow Functions with Different Parameters

// 1. Guess the output
// 36

// 2. Debug the code
const greet = name => {
    console.log("Hello " + name);
};
greet("Rahul");

// 3. When are parentheses around parameters optional vs compulsory?
// Optional: single parameter (without a default value).
// Compulsory: zero parameters () or two or more parameters (a, b).

// 4. Write an arrow function without any parameters that prints "Learning JavaScript is fun!".
const showMessage = () => {
    console.log("Learning JavaScript is fun!");
};
showMessage();

// 5. Write three arrow functions: no parameters, single parameter (cube), two parameters (product).
const sayHi = () => {
    console.log("Hi!");
};

const cube = num => {
    console.log(num * num * num);
};

const product = (a, b) => {
    console.log(a * b);
};

sayHi();
cube(3);
product(4, 5);


// Section 4: Arrow Function with Return

// 1. Guess the output
// 56

// 2. Debug the code
const divide = (a, b) => {
    return a / b;
};
console.log(divide(20, 5));

// 3. What is the purpose of return? What happens if we forget return inside curly braces?
// return sends a value back to the caller. Without return inside {}, the function returns undefined.

// 4. Write an arrow function that accepts a number and returns its square.
const findSquare = num => {
    return num * num;
};
console.log(findSquare(5));

// 5. Write an arrow function that accepts marks and returns "Pass" if >= 40, else "Fail".
const checkResult = marks => {
    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
};
console.log(checkResult(55));


// Section 5: Implicit Return (Short Arrow Function)

// 1. Guess the output
// 24

// 2. Debug the code
const add = (a, b) => a + b;
console.log(add(10, 15));

// 3. What is implicit return? How is it different from using curly braces and return?
// Implicit return returns a single expression automatically without {} or return. With {}, return must be written explicitly.

// 4. Convert square into an implicit return arrow function.
const square = num => num * num;
console.log(square(6));

// 5. Write an arrow function using implicit return that returns the average of two numbers.
const average = (a, b) => (a + b) / 2;
console.log(average(10, 20));


// Section 6: Returning an Object in Arrow Functions

// 1. Guess the output
// { name: 'Rahul', age: 20 }

// 2. Debug the code
const getStudent = () => ({
    name: "Rahul",
    age: 20
});
console.log(getStudent());

// 3. Why do we wrap an object in () when using implicit return?
// Without (), JavaScript treats {} as a function body instead of an object literal.

// 4. Write an arrow function named createBook that returns an object with title and author.
const createBook = () => ({
    title: "Atomic Habits",
    author: "James Clear"
});
console.log(createBook());

// 5. Convert getUser into an arrow function returning an object with implicit return.
const getUser = () => ({
    id: 101,
    name: "Krishna"
});
console.log(getUser());


// Section 7: Arrow Functions with Default Parameters

// 1. Guess the output
// Hello Guest
// Hello Arjun

// 2. Debug the code
const greetUser = (name = "Guest") => {
    console.log("Hello " + name);
};
greetUser();

// 3. What are default parameters and when does the default value get used?
// Default parameters assign a fallback value to a parameter, used when no argument or undefined is passed.

// 4. Write an arrow function with default name "Student" that prints "Welcome, [name]!".
const welcomeStudent = (name = "Student") => {
    console.log("Welcome, " + name + "!");
};
welcomeStudent();
welcomeStudent("Riya");

// 5. Create an arrow function with a and b (default 10) that returns their sum.
const addWithDefault = (a, b = 10) => {
    return a + b;
};
console.log(addWithDefault(5));
console.log(addWithDefault(5, 20));


// Section 8A: forEach()

// 1. Guess the output
// 10
// 20
// 30
// 40

// 2. Debug the code
const numbersA2 = [5, 10, 15];
numbersA2.forEach(num => {
    console.log(num * 2);
});

// 3. What is the purpose of forEach()? Does it return a new array?
// forEach() runs a function once for each array element. It does not return a new array (returns undefined).

// 4. Use forEach() to print each element of fruits.
const fruits = ["Apple", "Banana", "Mango"];
fruits.forEach(fruit => {
    console.log(fruit);
});

// 5. Use forEach() to print the square of every number in [2, 4, 6, 8].
const numsA5 = [2, 4, 6, 8];
numsA5.forEach(num => {
    console.log(num * num);
});

// 6. Use forEach() to print each student's name and marks.
const studentsA6 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];
studentsA6.forEach(student => {
    console.log(student.name + " scored " + student.marks + " marks");
});

// 7. Use forEach() to print the total price (price * quantity) of each product in cart.
const cartA7 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};
cartA7.items.forEach(item => {
    console.log(item.product + ": " + (item.price * item.quantity));
});


// Section 8B: map()

// 1. Guess the output
// [ 1, 4, 9, 16 ]

// 2. Debug the code
const numbersB2 = [10, 20, 30];
const resultB2 = numbersB2.map(num => {
    return num + 5;
});
console.log(resultB2);

// 3. What is the difference between map() and forEach()?
// map() returns a new array of modified elements; forEach() only runs a function per element and returns undefined.

// 4. Use map() to create a new array where each number in [5, 10, 15, 20] is increased by 10.
const numsB4 = [5, 10, 15, 20];
const plusTen = numsB4.map(num => num + 10);
console.log(plusTen);

// 5. Use map() to convert ["rahul", "krishna", "arjun"] into uppercase names.
const namesB5 = ["rahul", "krishna", "arjun"];
const upperNames = namesB5.map(name => name.toUpperCase());
console.log(upperNames);

// 6. Use map() to create a new array containing only movie titles in uppercase.
const moviesB6 = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];
const movieTitles = moviesB6.map(movie => movie.title.toUpperCase());
console.log(movieTitles);

// 7. Use map() to create a new array of objects with 5 bonus marks (name and updatedMarks).
const studentsB7 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];
const updatedStudents = studentsB7.map(student => ({
    name: student.name,
    updatedMarks: student.marks + 5
}));
console.log(updatedStudents);


// Section 8C: filter()

// 1. Guess the output
// [ 20, 25, 30 ]

// 2. Debug the code
const numbersC2 = [5, 12, 18, 7, 25];
const resultC2 = numbersC2.filter(num => {
    return num > 10;
});
console.log(resultC2);

// 3. What is the purpose of filter()? What does it return?
// filter() selects elements matching a condition and returns them in a new array.

// 4. Use filter() to get all even numbers from [11, 14, 17, 20, 23, 26].
const numsC4 = [11, 14, 17, 20, 23, 26];
const evens = numsC4.filter(num => num % 2 === 0);
console.log(evens);

// 5. Use filter() to select marks greater than 80.
const marksC5 = [75, 88, 92, 60, 85, 70];
const highMarks = marksC5.filter(mark => mark > 80);
console.log(highMarks);

// 6. Use filter() to get all movies with rating 8.5 or higher.
const moviesC6 = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];
const topMovies = moviesC6.filter(movie => movie.rating >= 8.5);
console.log(topMovies);

// 7. Use filter() to get products whose total price (price * quantity) is greater than 2000.
const cartC7 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};
const expensiveItems = cartC7.items.filter(item => item.price * item.quantity > 2000);
console.log(expensiveItems);


// Section 8D: reduce()

// 1. Guess the output
// Apple Banana Mango Apple Orange 

// 2. Debug the code
const numbersD2 = [5, 10, 15, 20];
const totalD2 = numbersD2.reduce((sum, num) => {
    return sum + num;
}, 0);
console.log(totalD2);

// 3. What is the purpose of reduce()? What does it return?
// reduce() combines all elements of an array into a single accumulated value and returns it.

// 4. Count the frequency of each character in "CodingGita" using reduce().
const str = "CodingGita";
const freq = str.split("").reduce((acc, ch) => {
    if (acc[ch]) {
        acc[ch] = acc[ch] + 1;
    } else {
        acc[ch] = 1;
    }
    return acc;
}, {});

for (let ch in freq) {
    console.log(ch + " : " + freq[ch]);
}

// 5. Calculate the product of [2, 3, 4, 5] using reduce().
const numsD5 = [2, 3, 4, 5];
const totalProduct = numsD5.reduce((acc, num) => {
    return acc * num;
}, 1);
console.log(totalProduct);

// 6. Calculate the total cost of the cart using reduce().
const cartD6 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};
const totalCartCost = cartD6.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
}, 0);
console.log(totalCartCost);

// 7. Group movies by release year using reduce().
const data = {
    movies: [
        { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
        { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
        { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
        { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
        { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
    ]
};

const groupedMovies = data.movies.reduce((acc, movie) => {
    const year = movie.yearOfRelease;
    if (!acc[year]) {
        acc[year] = [];
    }
    acc[year].push(movie.name);
    return acc;
}, {});

for (let year in groupedMovies) {
    console.log(year + " : " + groupedMovies[year].join(", "));
}
