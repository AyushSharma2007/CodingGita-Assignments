# Section A - Predict the Output (Q1-Q18)

# Q1. Local Variable in a Function
# Output:
# 6
# 6

# Q2. Local and Global Variables with the Same Name
# Output:
# Inside: 50
# Outside: 100

# Q3. Reading a Global Variable
# Output:
# Welcome to ABC College
# ABC College

# Q4. Reading a Global Variable Before Assigning the Same Name Locally
# Error: UnboundLocalError
# Explanation: Assigning x = 20 inside demo() makes x local to the entire function,
# so reading x before assignment raises UnboundLocalError instead of printing global 10.

# Q5. Using a Different Local Variable Name
# Output:
# 10
# 20
# 10

# Q6. Updating a Global Variable
# Output:
# Inside: 20
# Outside: 20

# Q7. Local Variables in Different Functions
# Output:
# 10
# 25
# 10

# Q8. Variable Created Inside an if Block
# Output:
# Python is easy

# Q9. Variable Created Inside a for Loop
# Output:
# 3

# Q10. An Existing Variable Used by a for Loop
# Output:
# 4

# Q11. A Loop That Does Not Execute
# Error: NameError
# Explanation: range(0) produces no iterations, so count is never assigned a value.

# Q12. Variable Created Inside a while Loop
# Output:
# 8

# Q13. A while Loop That Does Not Execute
# Error: NameError
# Explanation: The condition count < 5 (5 < 5) is False, so the loop never runs and result is never created.

# Q14. Loop Variable Inside a Function
# Output:
# 2

# Q15. Accessing a Function's Local Variable Outside the Function
# Output before error:
# 25
# Error: NameError
# Explanation: result is a local variable inside calculate() and cannot be accessed outside it.

# Q16. Nested Function and Enclosing Scope
# Output:
# 40

# Q17. Local, Enclosing, and Global Variables
# Output:
# Inner: 20
# Outer: 50
# Global: 100

# Q18. Updating an Enclosing Variable with nonlocal
# Output:
# Inner: 8
# Outer: 8


# Section B - Statement-Based Programming Questions (Q19-Q35)

# Q19. Personal Greeting Function
# Write greet_student() with local variable student_name, print a welcome message, and call it twice.

def greet_student():
    student_name = "Rahul"
    print(f"Welcome to Python, {student_name}!")

greet_student()
greet_student()


# Q20. Simple Calculator Using Functions
# Create four separate functions (add, subtract, multiply, divide) taking two numbers,
# printing each result without using a global variable, and call all four with the same numbers.

def add(num1, num2):
    result = num1 + num2
    print(f"{'Addition':>14}: {result}")

def subtract(num1, num2):
    result = num1 - num2
    print(f"{'Subtraction':>14}: {result}")

def multiply(num1, num2):
    result = num1 * num2
    print(f"{'Multiplication':>14}: {result}")

def divide(num1, num2):
    if num2 != 0:
