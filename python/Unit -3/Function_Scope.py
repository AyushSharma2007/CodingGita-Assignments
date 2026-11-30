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
# Explanation: Because x = 20 is assigned inside demo(), Python treats x as a local variable throughout the entire function.
# When print(x) runs before the assignment, local x has no value yet, so Python raises UnboundLocalError instead of printing global 10.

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

# Q12. Variable Created Inside a while Loop
# Output:
# 8

# Q13. A while Loop That Does Not Execute
# Error: NameError

# Q14. Loop Variable Inside a Function
# Output:
# 2

# Q15. Accessing a Function's Local Variable Outside the Function
# Output before error:
# 25
# Error: NameError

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
    print("Addition:", result)

def subtract(num1, num2):
    result = num1 - num2
    print("Subtraction:", result)

def multiply(num1, num2):
    result = num1 * num2
    print("Multiplication:", result)

def divide(num1, num2):
    if num2 != 0:
        result = num1 / num2
        print("Division:", result)
    else:
        print("Division by zero is not allowed.")

add(20, 5)
subtract(20, 5)
multiply(20, 5)
divide(20, 5)


# Q21. Student Marks and Result Display
# Write display_result() accepting name and marks, calculating percentage out of 100,
# printing name, marks, and percentage, and call it for at least three students.

def display_result(name, marks):
    percentage = (marks / 100) * 100
    print(f"Name: {name} | Marks: {marks} | Percentage: {percentage:.1f}%")

display_result("Rahul", 85)
display_result("Priya", 92)
display_result("Aman", 74)


# Q22. Counter Using a Global Variable
# Create global visitor_count = 0 and record_visit() using global to increment by 1 and print it.
# Call at least five times, then print total visitors outside.

visitor_count = 0

def record_visit():
    global visitor_count
    visitor_count += 1
    print("Updated visitor count:", visitor_count)

record_visit()
record_visit()
record_visit()
record_visit()
record_visit()
print("Total visitors:", visitor_count)


# Q23. Shopping Cart Total Using a Global Variable
# Create global total_amount = 0 and add_item(price) using global to add price and print updated total.
# Call for at least four items, then print the final bill outside.

total_amount = 0

def add_item(price):
    global total_amount
    total_amount += price
    print("Updated total:", total_amount)

add_item(250)
add_item(499)
add_item(150)
add_item(300)
print("Final bill:", total_amount)


# Q24. Temperature Conversion Functions
# Create celsius_to_fahrenheit() and fahrenheit_to_celsius() using local variables for
# intermediate calculations, print converted values, and call both multiple times.

def celsius_to_fahrenheit(celsius):
    step1 = (9 / 5) * celsius
    fahrenheit = step1 + 32
    print(f"{celsius} C = {fahrenheit:.2f} F")

def fahrenheit_to_celsius(fahrenheit):
    step1 = fahrenheit - 32
    celsius = (5 / 9) * step1
    print(f"{fahrenheit} F = {celsius:.2f} C")

celsius_to_fahrenheit(0)
celsius_to_fahrenheit(25)
celsius_to_fahrenheit(100)
fahrenheit_to_celsius(32)
fahrenheit_to_celsius(98.6)
fahrenheit_to_celsius(212)


# Q25. Find the Largest of Three Numbers Using a Function
# Write find_largest() accepting three numbers, store result in a local variable, print it,
# and call at least three times without using a global variable.

def find_largest(num1, num2, num3):
    if num1 >= num2 and num1 >= num3:
        largest = num1
    elif num2 >= num1 and num2 >= num3:
        largest = num2
    else:
        largest = num3
    print("Largest number:", largest)

find_largest(12, 45, 30)
find_largest(90, 20, 55)
find_largest(-5, -2, -10)


# Q26. Employee Salary Calculator
# Write calculate_salary() accepting basic salary, computing HRA (20%), travel allowance (10%),
# and gross salary using local variables, printing a formatted summary for at least three employees.

def calculate_salary(basic_salary):
    hra = basic_salary * 0.20
    travel_allowance = basic_salary * 0.10
    gross_salary = basic_salary + hra + travel_allowance
    print("--------------------------")
    print(f"Basic Salary     : {basic_salary:.2f}")
    print(f"HRA (20%)        : {hra:.2f}")
    print(f"Travel Allow(10%): {travel_allowance:.2f}")
    print(f"Gross Salary     : {gross_salary:.2f}")
    print("--------------------------")

calculate_salary(20000)
calculate_salary(35000)
calculate_salary(50000)


# Q27. Exam Attempt Tracker
# Create global attempt_count = 0 and record_attempt() using global to increment and print attempt number.
# Record four attempts and print final attempt count outside.

attempt_count = 0

def record_attempt():
    global attempt_count
    attempt_count += 1
    print("Attempt number:", attempt_count)

record_attempt()
record_attempt()
record_attempt()
record_attempt()
print("Final attempt count:", attempt_count)


# Q28. Login System with a Nested Function
# Write login_system() storing correct username and password in the outer function,
# with nested check_credentials() called at least three times.

def login_system():
    correct_username = "admin"
    correct_password = "password123"

    def check_credentials(entered_username, entered_password):
        if entered_username == correct_username and entered_password == correct_password:
            print("Login successful")
        else:
            print("Invalid username or password")

    check_credentials("admin", "wrongpass")
    check_credentials("user", "password123")
    check_credentials("admin", "password123")

login_system()


# Q29. Bank Account with a Nested Function
# Write bank_account() storing initial balance in the outer function, nested show_balance() to display it,
# deposit by updating the outer balance, and call show_balance() again.

def bank_account():
    balance = 2000

    def show_balance():
        print("Current balance:", balance)

    show_balance()
    balance = balance + 1500
    show_balance()

bank_account()


# Q30. Bank Deposit and Withdrawal Using nonlocal
# Write bank_account() with initial balance 5000 and nested deposit(amount) and withdraw(amount)
# using nonlocal to update balance and printing balance after each successful transaction.

def bank_account():
    balance = 5000

    def deposit(amount):
        nonlocal balance
        balance += amount
        print(f"Deposited {amount}. Updated balance: {balance}")

    def withdraw(amount):
        nonlocal balance
        if amount <= balance:
            balance -= amount
            print(f"Withdrew {amount}. Updated balance: {balance}")
        else:
            print(f"Insufficient funds for withdrawal of {amount}. Current balance: {balance}")

    deposit(1500)
    withdraw(2000)
    withdraw(6000)
    deposit(1000)
    withdraw(3000)

bank_account()


# Q31. Student Performance Analyzer with Nested Functions
# Write analyze_student() accepting name and three marks, with nested calculate_total(),
# calculate_average(), and display_report(), called for at least two students.

def analyze_student(name, mark1, mark2, mark3):
    total = 0
    average = 0

    def calculate_total():
        nonlocal total
        total = mark1 + mark2 + mark3
        print("Total marks:", total)

    def calculate_average():
        nonlocal average
        average = total / 3
        print(f"Average marks: {average:.2f}")

    def display_report():
        print(f"Student: {name} | Total: {total} | Average: {average:.2f}")
        print()

    calculate_total()
    calculate_average()
    display_report()

analyze_student("Rahul", 78, 85, 82)
analyze_student("Neha", 91, 88, 95)


# Q32. Digital Wallet with Nested Functions
# Write digital_wallet() storing initial balance, with nested add_money(amount),
# spend_money(amount), and show_balance() using nonlocal. Perform at least two deposits and two spends.

def digital_wallet():
    balance = 1000

    def show_balance():
        print("Wallet balance:", balance)

    def add_money(amount):
        nonlocal balance
        balance += amount
        print(f"Added {amount} to wallet.")
        show_balance()

    def spend_money(amount):
        nonlocal balance
        if amount <= balance:
            balance -= amount
            print(f"Spent {amount} from wallet.")
            show_balance()
        else:
            print(f"Insufficient wallet balance to spend {amount}.")
            show_balance()

    show_balance()
    add_money(500)
    spend_money(300)
    add_money(800)
    spend_money(1200)

digital_wallet()


# Q33. Electricity Bill Calculator with Nested Functions
# Write electricity_bill() accepting customer name and units, with nested calculate_charge(),
# calculate_surcharge() (5%), and display_bill(). Slabs: first 100 @ Rs.2, next 100 @ Rs.3, above 200 @ Rs.5.
# Test with at least three customers.

def electricity_bill(customer_name, units):
    charge = 0
    surcharge = 0

    def calculate_charge():
        nonlocal charge
        if units <= 100:
            charge = units * 2
        elif units <= 200:
            charge = (100 * 2) + ((units - 100) * 3)
        else:
            charge = (100 * 2) + (100 * 3) + ((units - 200) * 5)

    def calculate_surcharge():
        nonlocal surcharge
        surcharge = charge * 0.05

    def display_bill():
        calculate_charge()
        calculate_surcharge()
        final_bill =
