# # Q1
# True
# False
# True
# False

# # Q2
# True
# False
# True
# False

# # Q3
# GoodMorning
# Good Morning

# # Q4
# [1, 2, 3, 4]
# [1, 2]
# [3, 4]

# # Q5
# [10, 20, 30]
# 3

# # Q6
# ['Aarav', 18, True, 75.5]
# <class 'int'>
# <class 'bool'>

# # Q7
# 10
# 11

# # Q8
# [1, 2, 3, 4]
# [1, 2, 3, 4]
# True

# # Q9
# [5, 10, 15, 20]
# [5, 10, 15, 20]
# True

# # Q10
# [1, 2, 3]
# [1, 2, 3, 4]
# False
# False

# # Q11
# True
# False
# False

# # Q12
# [5, 10, 20, 30, 40]

# # Q13
# [0, 1, 2]
# 2

# # Q14
# [1, 2, 3, 4]
# [3, 4]

# # Q15
# [1, 2, [3, 4]]
# 3
# [3, 4]

# # Q16
# [10, 20, 30]
# 40

# # Q17
# [10, 30, 40, 50]
# 20

# # Q18
# [1, 2, 3, 2, 4]
# 2

# # Q19
# [10, 30, 40, 50]

# # Q20
# [10, 50, 60]

# # Q21
# []
# 0

# # Q22
# 1
# 4

# # Q23
# 3
# 2
# 0

# # Q24
# [5, 10, 10, 13, 20, 34]
# ['apple', 'ball', 'cat']

# # Q25
# [1, 2, 5, 8]
# [8, 5, 2, 1]
# [1, 8, 2, 5]

# Q26. Search for a Character in a String
word = input("Enter a word: ")
ch = input("Enter a character: ")

if ch in word:
    print(f"{ch} is present in {word}.")
else:
    print(f"{ch} is not present in {word}.")


# Q27. Check Whether a Number Exists in a List
numbers = [12, 25, 38, 45, 50, 63]
num = int(input("Enter a number: "))

if num in numbers:
    print(f"{num} is present in the list.")
else:
    print(f"{num} is not present in the list.")


# Q28. Join Two Strings
first_name = input("Enter first name: ")
last_name = input("Enter last name: ")
full_name = first_name + " " + last_name

print("Full name:", full_name)


# Q29. Combine Two Lists
first = [10, 20, 30]
second = [40, 50, 60]
combined = first + second

print("First list:", first)
print("Second list:", second)
print("Combined list:", combined)


# Q30. Create a List of Numbers
n = int(input("How many numbers do you want to enter? "))
numbers = []

for i in range(1, n + 1):
    val = int(input(f"Enter {i}-number: "))
    numbers.append(val)

print("Final list:", numbers)
print("Total elements:", len(numbers))


# Q31. Create a List of Student Names
n = int(input("How many students? "))
students = []

for i in range(1, n + 1):
    name = input(f"Enter student {i} name: ")
    students.append(name)

print("Student names:", students)


# Q32. Create a List of Even Numbers
n = int(input("How many numbers? "))
numbers = []

for i in range(1, n + 1):
    val = int(input(f"Enter number {i}: "))
    numbers.append(val)

evens = []
for num in numbers:
    if num % 2 == 0:
        evens.append(num)

print("Original list:", numbers)
print("Even numbers:", evens)


# Q33. Observe Changes Through Two References
first = [10, 20, 30]
second = first
second.append(40)

print("First list:", first)
print("Second list:", second)
print("Same object:", first is second)


# Q34. Create an Independent Copy
original = [2, 4, 6, 8]
copied = original.copy()
copied.append(10)

print("Original list:", original)
print("Copied list:", copied)
print("Same object:", id(original) == id(copied))


# Q35. Observe Shallow Copy with a Nested List
original = [[1, 2], [3, 4]]
copied = original.copy()

copied[0].append(5)
copied[1] = [7, 8]

print("Original:", original)
print("Copied:", copied)


# Q36. Insert an Element at a Given Position
numbers = [10, 20, 40, 50]
num = int(input("Enter a number: "))
idx = int(input("Enter an index: "))

numbers.insert(idx, num)
print("Updated list:", numbers)


# Q37. Insert an Element at the Beginning
names = ["Riya", "Aman", "Karan"]
name = input("Enter a name: ")

names.insert(0, name)
print("Updated names:", names)


# Q38. Extend One List with Another
morning_batch = ["Aarav", "Riya", "Kabir"]
evening_batch = ["Meera", "Dev"]

morning_batch.extend(evening_batch)
print("Morning batch:", morning_batch)
print("Evening batch:", evening_batch)


# Q39. Extend a List with Multiple Values
numbers = []
numbers.extend([10, 20])
numbers.extend([30, 40, 50])

print("Final list:", numbers)
print("Length:", len(numbers))


# Q40. Remove the Last Element Using pop()
numbers = [10, 20, 30, 40, 50]
removed = numbers.pop()

print("Updated list:", numbers)
print("Removed value:", removed)


# Q41. Remove an Element at a Given Index
numbers = [5, 10, 15, 20, 25, 30]
idx = int(input("Enter index to remove: "))
removed = numbers.pop(idx)

print("Removed value:", removed)
print("Updated list:", numbers)


# Q42. Remove a Particular Value
numbers = [10, 20, 30, 20, 40, 20]
val = int(input("Enter value to remove: "))
numbers.remove(val)

print("Updated list:", numbers)


# Q43. Delete an Element and a Slice
numbers = [10, 20, 30, 40, 50, 60, 70]
del numbers[1]
del numbers[2:4]

print("Final list:", numbers)


# Q44. Clear a List
subjects = ["Python", "Maths", "English", "Physics"]
subjects.clear()

print("Subjects:", subjects)
print("Length:", len(subjects))


# Q45. Find the First Position of a Value
numbers = [12, 25, 18, 25, 30, 25]
val = int(input("Enter number to search: "))

print("First occurrence index:", numbers.index(val))


# Q46. Count Occurrences of a Number
numbers = [2, 4, 2, 6, 2, 8, 4, 10]
val = int(input("Enter number: "))

print(f"{val} occurs {numbers.count(val)} times.")


# Q47. Sort Numbers in Ascending and Descending Order
numbers = [45, 12, 78, 23, 9, 56]

numbers.sort()
print("Ascending order:", numbers)

numbers.sort(reverse=True)
print("Descending order:", numbers)


# Q48. Sort Student Names Alphabetically
names = ["Rohan", "Aman", "Meera", "Karan", "Asha"]
names.sort()

print("Sorted names:", names)


# Q49. Reverse a List Without Sorting
numbers = [10, 30, 20, 50, 40]
print("Before reverse:", numbers)

numbers.reverse()
print("After reverse:", numbers)


# Q50. Work with a 3 x 3 Matrix
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print("First element:", matrix[0][0])
matrix[0][0] = 10
print("\nUpdated matrix:", matrix)

print("\nMatrix elements:")
for row in matrix:
    for elem in row:
        print(elem)