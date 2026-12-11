# 1. Predict the output
# 2
# 1
# Stop
# 1
# 2

# 2. Find the base case
# Base case: if n == 0: return 0
# Stops recursion by returning 0 directly without making another recursive call.

# 3. Find the bug
# count(n + 1) moves away from 0, causing infinite recursion (RecursionError).
# Fix: count(n - 1)

# 4. Print or return?
# Raises TypeError (int + NoneType) because the recursive line is missing `return`.

# 5. Count down
def countdown(n):
    if n == 0:
        print("Done!")
        return

    print(n)
    countdown(n - 1)

countdown(3)
countdown(0)

# 6. Count up
def count_up(n):
    if n == 0:
        return

    count_up(n - 1)
    print(n)

count_up(4)
count_up(0)

# 7. Sum from 1 to n
def sum_to(n):
    if n == 0:
        return 0

    return n + sum_to(n - 1)

print(sum_to(5))
print(sum_to(0))

# 8. Factorial
def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)

print(factorial(4))
print(factorial(0))

# 9. Sum of digits
def digit_sum(n):
    if n < 10:
        return n

    return (n % 10) + digit_sum(n // 10)

print(digit_sum(583))
print(digit_sum(7))
print(digit_sum(0))

# 10. Power
def power(base, exponent):
    if exponent == 0:
        return 1

    return base * power(base, exponent - 1)

print(power(2, 5))
print(power(9, 0))
print(power(3, 1))

# 11. Count digits
def count_digits(n):
    if n < 10:
        return 1

    return 1 + count_digits(n // 10)

print(count_digits(5382))
print(count_digits(6))
print(count_digits(0))

# 12. Reverse a number as a string
def reverse_text(text):
    if len(text) <= 1:
        return text

    return text[-1] + reverse_text(text[:-1])

print(reverse_text("cat"))
print(reverse_text("a"))
print(reverse_text(""))

# 13. Fibonacci number
def fibonacci(n):
    if n == 0:
        return 0
    if n == 1:
        return 1

    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(0))
print(fibonacci(1))
print(fibonacci(6))

# 14. Find the maximum digit
def max_digit(n):
    if n < 10:
        return n

    last_digit = n % 10
    rest_max = max_digit(n // 10)

    if last_digit > rest_max:
        return last_digit
    return rest_max

print(max_digit(4729))
print(max_digit(555))
print(max_digit(0))

# 15. Trace the return values
# mystery(0) = 0, mystery(1) = 1, mystery(2) = 1
# mystery(3) = 1 + 1 = 2
# mystery(4) = 2 + 1 = 3

# 16. Fix the factorial
def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)

print(factorial(4))
print(factorial(0))

# 17. Make progress
def stop_at_zero(n):
    if n == 0:
        return

    stop_at_zero(n - 1)

stop_at_zero(3)
stop_at_zero(0)

# 18. State the limitation
# Exceeding the call stack limit (default 1000) raises RecursionError.
# A loop uses O(1) memory with no extra stack frames, avoiding stack overflow.