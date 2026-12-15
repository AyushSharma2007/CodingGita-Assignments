# 1. First and Last Item: Given a list of numbers, print its first and last items using indexing.
n = int(input())
parts = input().split()
nums = []
for x in parts:
    nums.append(int(x))
print("First:", nums[0])
print("Last:", nums[-1])

# 2. Find an Item by Position: Given a list of colors and a position, print the color at that position. Positions start at 0.
n = int(input())
colors = input().split()
pos = int(input())
print(colors[pos])

# 3. Access from the End: Given a list of foods, print the second item from the end using a negative index.
n = int(input())
foods = input().split()
print(foods[-2])

# 4. Update a List Item: Given a list of scores, a position, and a new score, replace the item at that position and print the list.
n = int(input())
parts = input().split()
scores = []
for x in parts:
    scores.append(int(x))
pos = int(input())
new_score = int(input())
scores[pos] = new_score
print(scores)

# 5. Get the First Three Items: Given a list of numbers, use slicing to print its first three items.
n = int(input())
parts = input().split()
nums = []
for x in parts:
    nums.append(int(x))
print(nums[0:3])

# 6. Get Items from the Middle to the End: Given a list of letters, use slicing to print items from index 2 through the end.
n = int(input())
letters = input().split()
print(letters[2:])

# 7. Pick Every Second Number: Given a list of numbers, use slicing with a step to print every second item, starting with the first.
n = int(input())
parts = input().split()
nums = []
for x in parts:
    nums.append(int(x))
print(nums[::2])

# 8. Reverse a List with Slicing: Given a list of letters, use slicing to print the items in reverse order.
n = int(input())
letters = input().split()
print(letters[::-1])

# 9. Add a New Item: Given a list of numbers and one more number, add the new number to the end with append() and print the list.
n = int(input())
parts = input().split()
nums = []
for x in parts:
    nums.append(int(x))
new_num = int(input())
nums.append(new_num)
print(nums)

# 10. Add Several Items: Given two lists of numbers, add all items from the second list to the first using extend().
n1 = int(input())
parts1 = input().split()
list1 = []
for x in parts1:
    list1.append(int(x))
n2 = int(input())
parts2 = input().split()
list2 = []
for x in parts2:
    list2.append(int(x))
list1.extend(list2)
print(list1)

# 11. Count a Value: Given a list of numbers and a target number, use count() to print how many times the target appears.
n = int(input())
parts = input().split()
nums = []
for x in parts:
    nums.append(int(x))
target = int(input())
print(nums.count(target))

# 12. Sort Numbers: Given a list of numbers, use the sort() method to arrange them from smallest to largest.
n = int(input())
parts = input().split()
nums = []
for x in parts:
    nums.append(int(x))
nums.sort()
print(nums)

# 13. Read a Nested List: A nested list holds two rows of numbers. Print the number in the second row and first column.
size = input().split()
rows = int(size[0])
cols = int(size[1])
matrix = []
for i in range(rows):
    parts = input().split()
    row = []
    for x in parts:
        row.append(int(x))
    matrix.append(row)
print(matrix[1][0])

# 14. Sum Each Matrix Row: Given a 2 x 3 matrix, print the sum of each row on a separate line.
size = input().split()
rows = int(size[0])
cols = int(size[1])
matrix = []
for i in range(rows):
    parts = input().split()
    row = []
    for x in parts:
        row.append(int(x))
    matrix.append(row)
for i in range(rows):
    total = 0
    for j in range(cols):
        total = total + matrix[i][j]
    print(total)

# 15. Add Two Matrices: Given two 2 x 2 matrices, add numbers at matching row and column positions. Print the result matrix.
size = input().split()
rows = int(size[0])
cols = int(size[1])
matrix1 = []
for i in range(rows):
    parts = input().split()
    row = []
    for x in parts:
        row.append(int(x))
    matrix1.append(row)
matrix2 = []
for i in range(rows):
    parts = input().split()
    row = []
    for x in parts:
        row.append(int(x))
    matrix2.append(row)
result = []
for i in range(rows):
    row = []
    for j in range(cols):
        row.append(matrix1[i][j] + matrix2[i][j])
    result.append(row)
for i in range(rows):
    for j in range(cols):
        if j == cols - 1:
            print(result[i][j])
        else:
            print(result[i][j], end=" ")