# 1. Add Two Numbers
add = lambda a, b: a + b
print(add(10, 20))

# 2. Find the Square
square = lambda x: x ** 2
print(square(6))

# 3. Find the Cube
cube = lambda x: x ** 3
print(cube(3))

# 4. Check Even or Odd
even_or_odd = lambda x: "Even" if x % 2 == 0 else "Odd"
print(even_or_odd(7))

# 5. Find the Greater Number
greater = lambda a, b: a if a > b else b
print(greater(45, 32))

# 6. Convert Celsius to Fahrenheit
c_to_f = lambda c: (c * 9 / 5) + 32
print(c_to_f(25))

# 7. Calculate the Length of a String
str_length = lambda s: len(s)
print(str_length("Python"))

# 8. Convert a String to Uppercase
to_upper = lambda s: s.upper()
print(to_upper("hello world"))

# 9. Find the Last Character
last_char = lambda s: s[-1]
print(last_char("Coding"))

# 10. Calculate the Final Price
final_price = lambda price, discount: price - (price * discount / 100)
print(final_price(1000, 10))