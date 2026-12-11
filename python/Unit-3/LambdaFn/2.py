# Q1. Greeting Message
greet = lambda: "Welcome to Python"
print(greet())

# Q2. Square of a Number
square = lambda x: x ** 2
print(square(5))
print(square(8))
print(square(0))

# Q3. Find the Smaller Number
smallest = lambda a, b: a if a < b else b
print(smallest(4, 9))
print(smallest(10, 3))
print(smallest(7, 7))

# Q4. Sort Numbers in Ascending Order
numbers = [8, 3, 6, 1, 9, 2]
print(sorted(numbers))

# Q5. Sort Characters of a String
word = "banana"
print(sorted(word))

# Q6. Sort Numbers by Their Last Digit
numbers = [42, 15, 31, 28, 53, 14]
print(sorted(numbers, key=lambda x: x % 10))

# Q7. Sort Words by Their Length
words = ["elephant", "cat", "tiger", "ox", "lion"]
print(sorted(words, key=len))

# Q8. Convert a String into Uppercase
word = "hello"
print("".join(map(lambda ch: ch.upper(), word)))

# Q9. Add 10 to Every Number
numbers = [5, 12, 20, 7]
print(list(map(lambda x: x + 10, numbers)))

# Q10. Convert Numbers into Strings and Join Them
numbers = [10, 20, 30, 40]
print("-".join(map(str, numbers)))

# Q11. Join Characters with a Separator
word = "CODE"
print("_".join(word))

# Q12. Convert Every Word into Uppercase
words = ["apple", "banana", "mango"]
print(list(map(lambda w: w.upper(), words)))

# Q13. Find the Length of Every Word
words = ["cat", "elephant", "dog", "tiger"]
print(list(map(lambda w: len(w), words)))

# Q14. Filter Vowels from a String
word = "education"
print("".join(filter(lambda ch: ch.lower() in "aeiou", word)))

# Q15. Filter Even Numbers
numbers = [11, 20, 15, 8, 7, 14, 9, 6]
print(list(filter(lambda x: x % 2 == 0, numbers)))

# Q16. Filter Words Starting with a Vowel
words = ["apple", "banana", "orange", "grapes", "umbrella", "kiwi"]
print(list(filter(lambda w: w[0].lower() in "aeiou", words)))

# Q17. Filter Numbers Greater Than 50
numbers = [12, 75, 50, 91, 34, 60, 49]
print(list(filter(lambda x: x > 50, numbers)))

# Q18. Filter Words with More Than Four Characters
words = ["pen", "apple", "book", "orange", "sun", "grapes"]
print(list(filter(lambda w: len(w) > 4, words)))

# Q19. Filter and Join Numbers
numbers = [5, 12, 8, 25, 10, 31, 7, 16]
print(",".join(map(str, filter(lambda x: x > 10, numbers))))

# Q20. Convert Only Even Numbers into Strings
numbers = [3, 8, 11, 14, 5, 20, 7, 22]
print("-".join(map(str, filter(lambda x: x % 2 == 0, numbers))))