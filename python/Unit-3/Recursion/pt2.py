# 1. Sum of Digits at Even Positions
def sum_even_position_digits(n):
    if n < 10:
        return 0
    return (n // 10) % 10 + sum_even_position_digits(n // 100)

print(sum_even_position_digits(583246))


# 2. Reverse a Number Without Converting It to a String
def reverse_number(n, rev=0):
    if n == 0:
        return rev
    return reverse_number(n // 10, rev * 10 + n % 10)

print(reverse_number(4827))


# 3. Check Whether a String Is a Palindrome
def is_palindrome(text, left=0, right=None):
    if right is None:
        right = len(text) - 1
    if left >= right:
        return True
    if text[left] != text[right]:
        return False
    return is_palindrome(text, left + 1, right - 1)

print(is_palindrome("level"))


# 4. Count a Character in a String
def count_char(text, target, index=0):
    if index == len(text):
        return 0
    match = 1 if text[index] == target else 0
    return match + count_char(text, target, index + 1)

print(count_char("programming", "m"))


# 5. Find the Greatest Common Divisor
def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)

print(gcd(48, 18))


# 6. Check Whether a Number Is a Prime Number
def is_prime(n, divisor=2):
    if n <= 1:
        return False
    if divisor * divisor > n:
        return True
    if n % divisor == 0:
        return False
    return is_prime(n, divisor + 1)

print(is_prime(29))


# 7. Remove All Occurrences of a Character
def remove_char(text, target, index=0):
    if index == len(text):
        return ""
    current = "" if text[index] == target else text[index]
    return current + remove_char(text, target, index + 1)

print(remove_char("mississippi", "s"))


# 8. Convert a Decimal Number to Binary
def decimal_to_binary(n):
    if n < 2:
        return str(n)
    return decimal_to_binary(n // 2) + str(n % 2)

print(decimal_to_binary(13))


# 9. Check Whether a String Contains Only Digits
def is_all_digits(text, index=0):
    if index == len(text):
        return True
    if not ("0" <= text[index] <= "9"):
        return False
    return is_all_digits(text, index + 1)

print(is_all_digits("50291"))


# 10. Find the Digital Root
def digit_sum(n):
    if n < 10:
        return n
    return (n % 10) + digit_sum(n // 10)

def digital_root(n):
    if n < 10:
        return n
    return digital_root(digit_sum(n))

print(digital_root(9875))