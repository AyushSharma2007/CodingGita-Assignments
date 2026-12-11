from number_tools import basic, advanced

num = int(input("Enter a number: "))

print()
print(f"Even: {basic.is_even(num)}")
print(f"Odd: {basic.is_odd(num)}")
print(f"Square: {basic.find_square(num)}")
print(f"Factorial: {advanced.find_factorial(num)}")
print(f"Prime: {advanced.is_prime(num)}")
