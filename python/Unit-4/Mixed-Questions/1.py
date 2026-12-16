# Q1. Create a Set and Remove Duplicates
n = int(input("How many integers? "))
s = set()
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    s.add(x)

print(s)

# Q2. Count Unique Elements
n = int(input("How many words? "))
s = set()
for i in range(1, n + 1):
    w = input(f"Enter Word-{i} : ")
    s.add(w)

print(len(s))

# Q3. Check Whether an Element Exists
n = int(input("How many integers? "))
s = set()
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    s.add(x)

target = int(input("Enter target integer: "))
if target in s:
    print("Found")
else:
    print("Not Found")

# Q4. Find Common Subjects
n1 = int(input("How many subjects in Group A? "))
group_a = set()
for i in range(1, n1 + 1):
    group_a.add(input(f"Enter Group A Subject-{i} : "))

n2 = int(input("How many subjects in Group B? "))
group_b = set()
for i in range(1, n2 + 1):
    group_b.add(input(f"Enter Group B Subject-{i} : "))

print(group_a & group_b)

# Q5. Find Subjects Selected Only by Group A
n1 = int(input("How many subjects in Group A? "))
group_a = set()
for i in range(1, n1 + 1):
    group_a.add(input(f"Enter Group A Subject-{i} : "))

n2 = int(input("How many subjects in Group B? "))
group_b = set()
for i in range(1, n2 + 1):
    group_b.add(input(f"Enter Group B Subject-{i} : "))

print(group_a - group_b)

# Q6. Find All Unique Participants
n1 = int(input("How many participants in Class A? "))
class_a = set()
for i in range(1, n1 + 1):
    class_a.add(input(f"Enter Class A Name-{i} : "))

n2 = int(input("How many participants in Class B? "))
class_b = set()
for i in range(1, n2 + 1):
    class_b.add(input(f"Enter Class B Name-{i} : "))

print(class_a | class_b)

# Q7. Find Participants Who Joined Exactly One Event
n1 = int(input("How many participants in Event A? "))
event_a = set()
for i in range(1, n1 + 1):
    event_a.add(input(f"Enter Event A Name-{i} : "))

n2 = int(input("How many participants in Event B? "))
event_b = set()
for i in range(1, n2 + 1):
    event_b.add(input(f"Enter Event B Name-{i} : "))

print(event_a ^ event_b)

# Q8. Check Whether All Required Skills Are Available
n1 = int(input("How many required skills? "))
required = set()
for i in range(1, n1 + 1):
    required.add(input(f"Enter Required Skill-{i} : "))

n2 = int(input("How many candidate skills? "))
candidate = set()
for i in range(1, n2 + 1):
    candidate.add(input(f"Enter Candidate Skill-{i} : "))

if required.issubset(candidate):
    print("Eligible")
else:
    print("Not Eligible")

# Q9. Find the Number of Common and Unique Values
n1 = int(input("How many integers in Set 1? "))
s1 = set()
for i in range(1, n1 + 1):
    s1.add(int(input(f"Enter Set 1 Element-{i} : ")))

n2 = int(input("How many integers in Set 2? "))
s2 = set()
for i in range(1, n2 + 1):
    s2.add(int(input(f"Enter Set 2 Element-{i} : ")))

print("Common elements:", len(s1 & s2))
print("Elements in exactly one set:", len(s1 ^ s2))

# Q10. Find Unique Words in a Sentence
sentence = input("Enter a sentence: ")
words = sentence.lower().split()
unique_words = set(words)

print(len(unique_words))

# Q11. Create a Tuple and Display Its Elements
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
print("\nTuple: ", tup)

# Q12. Find the First and Last Elements
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
print("\nFirst Element: ", tup[0])
print("\nLast Element: ", tup[len(tup) - 1])

# Q13. Print a Tuple in Reverse Order
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
print("\nReverse Tuple: ", tup[::-1])

# Q14. Find the Sum and Average
n = int(input("How many integers? "))
l = []
total = 0
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    total += x
    l.append(x)

tup = tuple(l)
print("\nSum of all Elements: ", total)
print(f"\nAverage of all Elements: {total / len(tup):.2f}")

# Q15. Count Occurrences of an Element
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
target = int(input("\nEnter Integer to count: "))
ctr = 0
for i in tup:
    if target == i:
        ctr += 1

print(f"\n{target} appeared {ctr} times in {tup}" if ctr > 1 else f"\n{target} appeared {ctr} time in {tup}")

# Q16. Find the Position of an Element
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
target2 = int(input("\nEnter integer to get index: "))

ifFound = False
for i in range(len(tup)):
    if target2 == tup[i]:
        ifFound = True
        break

if ifFound:
    print(f"\nIndex of {target2} in {tup} is {i}")
else:
    print(f"\n{target2} not found in {tup}")

# Q17. Extract Elements Using Slicing
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
print("\nFirst Three: ", tup[0:3])
print("\nLast Three: ", tup[-3:])
print("\nWithout First and Last: ", tup[1:-1])

# Q18. Unpack Student Details
name = input("Enter Name: ")
age = int(input("Enter Age: "))
city = input("Enter City: ")

student = (name, age, city)
s_name, s_age, s_city = student

print("Name:", s_name)
print("Age:", s_age)
print("City:", s_city)

# Q19. Swap Two Values Using Tuple Unpacking
a = int(input("Enter First Integer: "))
b = int(input("Enter Second Integer: "))

print("Before swapping:", a, b)

a, b = b, a

print("After swapping:")
print(f"a = {a}")
print(f"b = {b}")

# Q20. Find the Largest and Smallest Values
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
max_val = tup[0]
min_val = tup[0]

for i in tup:
    if i > max_val:
        max_val = i
    if i < min_val:
        min_val = i

print("\nMax: ", max_val)
print("\nMin: ", min_val)

# Q21. Remove Duplicates but Keep the Original List Unchanged
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

set1 = set(l)
l1 = list(set1)
print("Original list:", l)
print("Unique values:", l1)

# Q22. Find Common Elements in Two Lists
n = int(input("How many integers in List 1? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

n2 = int(input("How many integers in List 2? "))
l2 = []
for i in range(1, n2 + 1):
    x = int(input(f"Enter Element-{i} : "))
    l2.append(x)

output = []
for i in l:
    if i in l2:
        output.append(i)
output = set(output)
print("Common Elements: ", output)

# Q23. Convert a List into a Tuple and Extract Values
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

tup = tuple(l)
print("\nTuple: ", tup)
print("First Element: ", tup[0])
print("Last Element: ", tup[-1])

# Q24. Store Unique Names in a List and a Tuple
n = int(input("How many names? "))
l = []
for i in range(1, n + 1):
    x = input(f"Enter Name-{i} : ")
    l.append(x)

print("Org List: ", l)

seen = set()
unique_list = []
for name in l:
    if name not in seen:
        seen.add(name)
        unique_list.append(name)

unique_tuple = tuple(unique_list)
print("Unique List: ", unique_list)
print("Unique Tuple: ", unique_tuple)

# Q25. Find Numbers Present in Only One List
n = int(input("How many integers in List 1? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

n2 = int(input("How many integers in List 2? "))
l2 = []
for i in range(1, n2 + 1):
    x = int(input(f"Enter Element-{i} : "))
    l2.append(x)

l, l2 = set(l), set(l2)
print("Unique Elements of both: ", l ^ l2)

# Q26. Separate Even and Odd Numbers
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

even, odd = [], []
for i in l:
    if i % 2 == 0:
        even.append(i)
    else:
        odd.append(i)

print("\nEven Tuple: ", tuple(even))
print("\nOdd Tuple: ", tuple(odd))

# Q27. Find the Common Subjects of Three Students
n1 = int(input("How many subjects for Student 1? "))
s1 = set()
for i in range(1, n1 + 1):
    s1.add(input(f"Enter Student 1 Subject-{i} : "))

n2 = int(input("How many subjects for Student 2? "))
s2 = set()
for i in range(1, n2 + 1):
    s2.add(input(f"Enter Student 2 Subject-{i} : "))

n3 = int(input("How many subjects for Student 3? "))
s3 = set()
for i in range(1, n3 + 1):
    s3.add(input(f"Enter Student 3 Subject-{i} : "))

print(s1 & s2 & s3)

# Q28. Find the Second Largest Unique Number
n = int(input("How many integers? "))
l = []
for i in range(1, n + 1):
    x = int(input(f"Enter Element-{i} : "))
    l.append(x)

unique_nums = set(l)
if len(unique_nums) < 2:
    print("Not Possible")
else:
    sorted_nums = sorted(unique_nums)
    print(sorted_nums[-2])

# Q29. Compare Two Class Attendance Records
n1 = int(input("How many roll numbers in Class 1? "))
l1 = []
for i in range(1, n1 + 1):
    l1.append(int(input(f"Enter Class 1 Roll-{i} : ")))

n2 = int(input("How many roll numbers in Class 2? "))
l2 = []
for i in range(1, n2 + 1):
    l2.append(int(input(f"Enter Class 2 Roll-{i} : ")))

s1 = set(l1)
s2 = set(l2)

print("Present in both:", s1 & s2)
print("Only in first record:", s1 - s2)
print("Total unique students:", len(s1 | s2))

# Q30. Manage a Student's Subject Records
n = int(input("How many subjects? "))
l = []
for i in range(1, n + 1):
    l.append(input(f"Enter Subject-{i} : "))

original_subjects = tuple(l)
unique_subjects = set(original_subjects)

extra = input("Enter additional subject: ")
unique_subjects.add(extra)

print("Original subjects:", original_subjects)
print("Updated unique subjects:", unique_subjects)
print("Total unique subjects:", len(unique_subjects))
