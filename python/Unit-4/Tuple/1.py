# Problem 1: Create a tuple containing the numbers 4, 7, and 9, then print the tuple.
nums = (4, 7, 9)
print(nums)

# Problem 2: Given a tuple of four colors, print its first and last elements.
colors = ("red", "blue", "green", "yellow")
print(colors[0])
print(colors[-1])

# Problem 3: Given a tuple of numbers, print the number of elements in it.
nums = (12, 5, 8, 20, 3)
print(len(nums))

# Problem 4: Given a tuple of fruits and a fruit name, print True if the fruit is in the tuple; otherwise print False.
fruits = ("apple", "mango", "pear")
fruit_name = "mango"
print(fruit_name in fruits)

# Problem 5: Given a tuple of six numbers, print the elements from index 1 up to, but not including, index 4.
nums = (2, 4, 6, 8, 10, 12)
print(nums[1:4])

# Problem 6: Given two tuples, join them in order and print the resulting tuple.
t1 = (1, 3, 5)
t2 = (2, 4)
result = t1 + t2
print(result)

# Problem 7: Given a tuple and a number, repeat the tuple that many times and print the result.
words = ("ha", "ho")
times = 3
result = words * times
print(result)

# Problem 8: Given a tuple of numbers and a target number, print how many times the target appears.
nums = (5, 2, 5, 7, 5, 9)
target = 5
print(nums.count(target))

# Problem 9: Given a tuple of numbers, print the smallest, largest, and sum of its values, each on a separate line.
nums = (14, 3, 9, 6)
print(min(nums))
print(max(nums))
print(sum(nums))

# Problem 10: Given a tuple of a person's name, age, and city, unpack the values and print each on a separate line in that order.
person = ("Mina", 21, "Pune")
name, age, city = person
print(name)
print(age)
print(city)

# Problem 11: Given a tuple of numbers, print a new tuple with its elements in reverse order using slicing.
nums = (3, 6, 9, 12, 15)
reversed_nums = nums[::-1]
print(reversed_nums)

# Problem 12: Given a tuple of numbers, unpack the first value, the middle values, and the last value. Print them on separate lines.
nums = (10, 20, 30, 40, 50)
first, *middle, last = nums
print(first)
print(middle)
print(last)

# Problem 13: Given a tuple of numbers and a value to find, print the index of the value's first occurrence.
nums = (8, 4, 6, 4, 2)
target = 4
print(nums.index(target))

# Problem 14: Given a tuple of numbers, create and print a new tuple with the value 25 added to its end. Do not change the original tuple in place.
nums = (5, 10, 15, 20)
new_nums = nums + (25,)
print(new_nums)

# Problem 15: Given two numbers, swap their values using tuple unpacking. Print the swapped values on separate lines.
a = 7
b = 12
a, b = b, a
print(a)
print(b)