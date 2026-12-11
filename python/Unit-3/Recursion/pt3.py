# 1. Print a Message N Times
def print_message(message, n):
    if n <= 0:
        return
    print(message)
    print_message(message, n - 1)

print_message("Hello", 3)


# 2. Print Even Numbers from 2 to N
def print_even(n):
    if n < 2:
        return
    if n % 2 != 0:
        print_even(n - 1)
        return
    print_even(n - 2)
    print(n, end=" ")

print_even(10)
print()


# 3. Find the Sum of Odd Numbers from 1 to N
def sum_odd(n):
    if n <= 0:
        return 0
    if n % 2 == 0:
        return sum_odd(n - 1)
    return n + sum_odd(n - 2)

print(sum_odd(7))


# 4. Count How Many Times a Digit Appears
def count_digit(number, target):
    if number < 10:
        return 1 if number == target else 0
    match = 1 if number % 10 == target else 0
    return match + count_digit(number // 10, target)

print(count_digit(52525, 5))


# 5. Find the Product of Digits
def product_of_digits(n):
    if n < 10:
        return n
    return (n % 10) * product_of_digits(n // 10)

print(product_of_digits(234))


# 6. Find the First Digit of a Number
def first_digit(n):
    if n < 10:
        return n
    return first_digit(n // 10)

print(first_digit(5837))


# 7. Check Whether a Number Contains a Digit
def contains_digit(number, target):
    if number < 10:
        return number == target
    if number % 10 == target:
        return True
    return contains_digit(number // 10, target)

print(contains_digit(4826, 8))


# 8. Find the Length of a String
def string_length(text):
    if text == "":
        return 0
    return 1 + string_length(text.replace(text[0], "", 1))

print(string_length("coding"))


# 9. Count Vowels in a String
def count_vowels(text, index=0):
    if index == len(text):
        return 0
    is_vowel = 1 if text[index] in "aeiou" else 0
    return is_vowel + count_vowels(text, index + 1)

print(count_vowels("education"))


# 10. Check Whether a String Is a Palindrome
def is_palindrome(word):
    def check(left, right):
        if left >= right:
            return True
        if word[left] != word[right]:
            return False
        return check(left + 1, right - 1)

    return check(0, len(word) - 1)

print(is_palindrome("level"))
