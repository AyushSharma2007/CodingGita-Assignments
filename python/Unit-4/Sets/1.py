# Problem 1: Create a set from the given numbers and print it. Duplicate values should appear only once.
nums = {4, 2, 4, 7}
print(nums)

# Problem 2: Given a set and a value, print True if the value is in the set; otherwise print False.
nums = {1, 3, 5, 7}
val = 5
print(val in nums)

# Problem 3: Given a set and a value, add the value to the set and print the resulting set.
nums = {2, 4, 6}
val = 8
nums.add(val)
print(nums)

# Problem 4: Given a set and a value, remove the value if it is present. Print the resulting set.
nums = {10, 20, 30, 40}
val = 20
nums.remove(val)
print(nums)

# Problem 5: Given a set, print the number of unique values in it.
words = {"red", "blue", "red", "green", "blue"}
print(len(words))

# Problem 6: Given two sets, print their union: all values that appear in either set.
s1 = {1, 2, 3}
s2 = {3, 4, 5}
print(s1 | s2)

# Problem 7: Given two sets, print their intersection: values that appear in both sets.
s1 = {2, 4, 6, 8}
s2 = {1, 2, 3, 4}
print(s1 & s2)

# Problem 8: Given two sets, print the difference of the first set minus the second set.
s1 = {1, 2, 3, 4}
s2 = {3, 4, 5}
print(s1 - s2)

# Problem 9: Given two sets, print their symmetric difference: values that appear in exactly one of the sets.
s1 = {1, 2, 3, 4}
s2 = {3, 4, 5, 6}
print(s1 ^ s2)

# Problem 10: Given a set and a list of values to remove, discard each value if present. Print the remaining set.
s = {5, 10, 15, 20}
to_remove = [10, 25]
for val in to_remove:
    s.discard(val)
print(s)

# Problem 11: Given two sets of student IDs, print the number of IDs that are in both sets.
s1 = {101, 102, 103, 104, 105}
s2 = {103, 104, 105, 106}
print(len(s1 & s2))

# Problem 12: Given two sets, print the values that are in the first set but not the second, followed by the values in the second set but not the first.
s1 = {1, 2, 3, 4}
s2 = {3, 4, 5, 6}
print(s1 - s2)
print(s2 - s1)

# Problem 13: Given two groups of participants, print the number of unique participants who appear in either group.
group1 = {"Asha", "Ben", "Dev"}
group2 = {"Ben", "Cara", "Dev", "Eli"}
print(len(group1 | group2))

# Problem 14: Given a set of required skills and a set of a candidate's skills, print the missing required skills.
required = {"Python", "SQL", "Git"}
candidate = {"Python", "Git", "HTML"}
print(required - candidate)

# Problem 15: Given three sets, print the values that appear in exactly two of the sets.
s1 = {1, 2, 3, 4}
s2 = {2, 3, 5}
s3 = {3, 4, 6}
result = ((s1 & s2) | (s2 & s3) | (s1 & s3)) - (s1 & s2 & s3)
print(result)
