# Q1. Create and Display a List
student_details = ["Aarav", 18, "B.Tech", 1]
print("Student details:", student_details)
print("Data type:", type(student_details))
print("Number of elements:", len(student_details))


# Q2. Access Elements Using Positive and Negative Indexing
languages = ["Python", "Java", "C", "C++", "JavaScript", "PHP"]
print("First element:", languages[0])
print("Third element:", languages[2])
print("Last element:", languages[-1])
print("Second-last element:", languages[-2])
print("Element at index -4:", languages[-4])


# Q3. Modify List Elements
cities = ["Delhi", "Mumbai", "Pune", "Jaipur", "Surat", "Kolkata"]
cities[1] = "Ahmedabad"
cities[-1] = "Chennai"
text = "Python"

print("Updated cities:", cities)
print("Original string:", text)


# Q4. List Slicing Practice
numbers = [10, 20, 30, 40, 50, 60, 70, 80]
print("First four:", numbers[:4])
print("Index 2 to 5:", numbers[2:6])
print("Last three:", numbers[-3:])
print("Alternate elements:", numbers[::2])
print("Reverse:", numbers[::-1])


# Q5. Display Each Element with Its Index
numbers = [8, 12, 16, 20, 24]

print("Using for loop:")
for i in range(len(numbers)):
    print(f"Index {i}: {numbers[i]}")

print("\nUsing while loop:")
i = 0
while i < len(numbers):
    print(f"Index {i}: {numbers[i]}")
    i += 1


# Q6. Calculate Sum and Average
marks = [78, 85, 92, 66, 89]
total = 0

for mark in marks:
    total += mark

average = total / len(marks)
print("Total marks:", total)
print("Average marks:", average)


# Q7. Create a Reverse Number String
digits = [1, 2, 3, 4, 5, 6]
reverse_num = ""

for i in range(len(digits) - 1, -1, -1):
    reverse_num += str(digits[i])

print("Reverse number:", reverse_num)


# Q8. Display Even Elements in Reverse Order
numbers = [1, 2, 3, 4, 5, 6, 7, 8]
even_reverse = ""

for i in range(len(numbers) - 1, -1, -1):
    if numbers[i] % 2 == 0:
        even_reverse += str(numbers[i])

print("Even numbers in reverse order:", even_reverse)


# Q9. Count Positive, Negative, and Zero Values
numbers = [10, -4, 0, 8, -2, 0, 5]
positive = 0
negative = 0
zeros = 0

for num in numbers:
    if num > 0:
        positive += 1
    elif num < 0:
        negative += 1
    else:
        zeros += 1

print("Positive numbers:", positive)
print("Negative numbers:", negative)
print("Zeros:", zeros)


# Q10. Separate Even and Odd Values into Two Lists
numbers = [3, 8, 1, 6, 9, 4]
even_list = []
odd_list = []

for num in numbers:
    if num % 2 == 0:
        even_list = even_list + [num]
    else:
        odd_list = odd_list + [num]

print("Even list:", even_list)
print("Odd list:", odd_list)


# Q11. Find the Largest and Smallest Elements
numbers = [14, 5, 29, -3, 18, 10]
largest = numbers[0]
smallest = numbers[0]

for num in numbers:
    if num > largest:
        largest = num
    if num < smallest:
        smallest = num

print("Largest:", largest)
print("Smallest:", smallest)


# Q12. Check Whether a List Is a Palindrome
first = [1, 2, 3, 2, 1]
second = [1, 2, 2, 3]

print("First list is a palindrome:", first == first[::-1])
print("Second list is a palindrome:", second == second[::-1])


# Q13. Compare Two Lists
first = [10, 20, 30, 40]
second = [10, 20, 30, 40]
third = [10, 20, 40, 30]

print("first == second:", first == second)
print("first == third:", first == third)
print("second == third:", second == third)


# Q14. Understand Equality and Identity
first = []
second = []
third = first

print("first == second:", first == second)
print("first is second:", first is second)
print("first == third:", first == third)
print("first is third:", first is third)
# `==` checks whether two objects have the same values/contents.
# `is` checks whether two variables point to the exact same object in memory.


# Q15. Create a List Without Duplicate Values
numbers = [2, 4, 2, 5, 4, 6, 5, 7]
unique = []

for num in numbers:
    if num not in unique:
        unique = unique + [num]

print("Original list:", numbers)
print("List without duplicates:", unique)