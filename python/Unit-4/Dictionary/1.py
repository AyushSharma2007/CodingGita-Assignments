# Problem 1
# Create a dictionary from the given name and age, then print the dictionary.
name = "Asha"
age = 19
person = {"name": name, "age": age}
print(person)

# Problem 2
# Given a dictionary and a key, print the value for that key.
data = {"name": "Ravi", "city": "Pune"}
key = "city"
print(data[key])

# Problem 3
# Given a dictionary of a product and its price, update the price and print the dictionary.
product = {"item": "pen", "price": 10}
product["price"] = 15
print(product)

# Problem 4
# Given a dictionary and a new key-value pair, add the pair and print the dictionary.
student = {"name": "Mina"}
student["course"] = "Python"
print(student)

# Problem 5
# Given a dictionary and a key, remove that key and its value. Print the updated dictionary. The key is guaranteed to exist.
colors = {"red": "#f00", "green": "#0f0", "blue": "#00f"}
key = "green"
del colors[key]
print(colors)

# Problem 6
# Given a dictionary of subject marks, print each subject and mark on a separate line in the input order.
marks = {"Math": 90, "Science": 85, "English": 88}
for subject, score in marks.items():
    print(subject, score)

# Problem 7
# Given a dictionary and a key that may be missing, print its value. If the key is missing, print Unknown.
data = {"name": "Arun", "age": 20}
key = "city"
print(data.get(key, "Unknown"))

# Problem 8
# Given a dictionary of item names and prices, print the total price of all items.
prices = {"book": 120, "pen": 15, "bag": 500}
print(sum(prices.values()))

# Problem 9
# Given two dictionaries, combine them and print the result. If a key appears in both, use the value from the second dictionary.
d1 = {"a": 1, "b": 2}
d2 = {"b": 5, "c": 3}
merged = d1 | d2
print(merged)

# Problem 10
# Given a list of words, count how many times each word appears. Print the word-count dictionary.
words = "apple pear apple mango pear apple".split()
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)

# Problem 11
# Given a dictionary of students and their marks, print the name and marks of the student with the highest marks. The highest score is unique.
students = {"Asha": 82, "Ravi": 95, "Mina": 88}
top_student = max(students, key=students.get)
print(top_student, students[top_student])

# Problem 12
# Given a dictionary of students with nested dictionaries of subject marks, print the named student's mark in the requested subject.
records = {
    "Asha": {"Math": 90, "Science": 85},
    "Ravi": {"Math": 78, "Science": 92},
}
student_name = "Ravi"
subject = "Science"
print(records[student_name][subject])

# Problem 13
# Given a dictionary mapping names to unique ID numbers, create and print a new dictionary mapping each ID number to its name.
name_to_id = {"Asha": 101, "Ravi": 102, "Mina": 103}
id_to_name = {}
for name, emp_id in name_to_id.items():
    id_to_name[emp_id] = name
print(id_to_name)

# Problem 14
# Given a dictionary of products and prices, print the names of all products whose price is at least the given minimum. Print the names in alphabetical order, one per line.
products = {"tea": 40, "coffee": 80, "juice": 60, "water": 20}
min_price = 60
filtered = sorted(item for item, price in products.items() if price >= min_price)
for item in filtered:
    print(item)

# Problem 15
# Given a dictionary of departments and employee lists, print each employee with their department. Print one employee: department pair per line, sorting lines alphabetically by employee name.
departments = {"Sales": ["Asha", "Ravi"], "Tech": ["Mina", "Ravi"]}
emp_depts = {}
for dept, employees in departments.items():
    for emp in employees:
        if emp not in emp_depts:
            emp_depts[emp] = []
        emp_depts[emp].append(dept)

for emp in sorted(emp_depts):
    print(f"{emp}: {', '.join(emp_depts[emp])}")
