from utilities import calculator

num1 = int(input("Enter first number: "))
num2 = int(input("Enter second number: "))

print()
print(f"Addition: {calculator.add(num1, num2)}")
print(f"Subtraction: {calculator.subtract(num1, num2)}")
print(f"Multiplication: {calculator.multiply(num1, num2)}")
print(f"Division: {calculator.divide(num1, num2)}")
