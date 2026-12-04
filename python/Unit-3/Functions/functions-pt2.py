# ==================== PART A — OUTPUT GUESSING ====================

# Q1. Function Call with Two Arguments
# Name: Riya
# Age: 19
# Name: Aman
# Age: 20

# Q2. Returning a Value
# Answer: 20
# 12

# Q3. Return Does Not Mean Print
# Function completed

# Q4. Using a Returned Value in Another Calculation
# 25
# 35

# Q5. Returning Multiple Values
# 15
# 20
# 35

# Q6. Calling a Function More Than Once
# Bill 1: 150
# Bill 2: 80
# Total: 230

# Q7. Function Call Inside Another Function Call
# 16

# Q8. Returning Two Calculated Values
# Area: 24
# Perimeter: 20

# Q9. Using the Same Returned Value Twice
# Discount: 50.0
# Final price: 450.0
# Double discount: 100.0

# Q10. Difference Between Print and Return
# 12
# First result: None
# Second result: 12

# Q11. Using a Default Argument
# Welcome Rohan
# Good Morning Meera

# Q12. Default Value Is Used Only When an Argument Is Not Supplied
# 50
# 80
# 25

# Q13. Multiple Default Parameters
# 20500
# 22500
# 22000

# Q14. Default Parameter and Returned Value
# 300
# 600

# Q15. Default Parameters with a String
# Asha is learning Python at ABC College
# Kabir is learning Java at ABC College
# Neha is learning C++ at XYZ Institute

# Q16. Passing Arguments by Keyword
# Arjun
# 18
# B.Tech

# Q17. Keyword Arguments in a Different Order
# 14
# 20

# Q18. Keyword Arguments with Return Values
# Payable amount: 550

# Q19. Positional Arguments with a Default Parameter
# 100
# 300
# 1000

# Q20. Positional and Keyword Arguments Together
# Rahul is 19 years old and lives in Ahmedabad


# ==================== PART B — FIND AND CORRECT THE MISTAKES ====================

# Q21. Input Values Are Strings
def calculate_sum(a, b):
    return a + b

num_1 = int(input("Enter first number: "))
num_2 = int(input("Enter second number: "))

result = calculate_sum(num_1, num_2)
print("Sum:", result)

# Q22. Missing Function Argument
def calculate_total(price, quantity):
    return price * quantity

total = calculate_total(50, 4)
print("Total:", total)

# Q23. Returning a Value vs Displaying a Value
def calculate_square(number):
    return number * number

result = calculate_square(6)
print("Square:", result)

# Q24. Wrong Default Argument Placement
def calculate_price(price, quantity=1):
    return price * quantity

print(calculate_price(100))
print(calculate_price(100, 3))

# Q25. Incorrect Keyword Argument Name
def calculate_total(price, quantity):
    return price * quantity

result = calculate_total(price=80, quantity=5)
print("Total:", result)

# Q26. Positional Argument After a Keyword Argument
def display_student(name, age, course):
    print("Name:", name)
    print("Age:", age)
    print("Course:", course)

display_student("Riya", 19, course="B.Tech")

# Q27. Incorrect Default Value Calculation
def calculate_bill(amount, tax=5):
    tax_amount = amount * tax / 100
    return amount + tax_amount

print("Bill:", calculate_bill(1000))

# Q28. Incorrect Order of Positional Arguments
# Runs without error because positional arguments match by position and both are numbers.
def calculate_final_price(price, discount):
    discount_amount = price * discount / 100
    return price - discount_amount

price = 1000
discount = 10

result = calculate_final_price(price, discount)
print("Final price:", result)

# Q29. Incorrectly Combining Default and Keyword Arguments
def calculate_delivery(amount, delivery_charge=40):
    return amount + delivery_charge

total = calculate_delivery(500, delivery_charge=60)
print("Final amount:", total)

# Q30. Multiple Returned Values Assigned Incorrectly
def calculate_marks(mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    average = total / 3
    return total, average

total, average = calculate_marks(70, 80, 90)

print("Total:", total)
print("Average:", average)


# ==================== PART C — STATEMENT-BASED PROGRAMMING ====================

# Q31. Shopping Bill Calculator
def calculate_bill(price, quantity):
    return price * quantity

print("Bill 1:", calculate_bill(50, 3))
print("Bill 2:", calculate_bill(120, 2))
print("Bill 3:", calculate_bill(75, 4))

# Q32. Convert Minutes into Hours and Minutes
def convert_time(total_minutes):
    hours = total_minutes // 60
    minutes = total_minutes % 60
    return hours, minutes

h, m = convert_time(135)
print("Hours:", h, "Minutes:", m)

h, m = convert_time(60)
print("Hours:", h, "Minutes:", m)

h, m = convert_time(245)
print("Hours:", h, "Minutes:", m)

h, m = convert_time(48)
print("Hours:", h, "Minutes:", m)

# Q33. Calculate Total and Average Marks
def calculate_marks(mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    average = total / 3
    return total, average

total, avg = calculate_marks(70, 80, 90)
print("Total:", total, "Average:", avg)

total, avg = calculate_marks(45, 55, 65)
print("Total:", total, "Average:", avg)

total, avg = calculate_marks(100, 90, 80)
print("Total:", total, "Average:", avg)

# Q34. Find the Final Price After Discount
def calculate_final_price(price, discount):
    discount_amount = price * discount / 100
    final_price = price - discount_amount
    return discount_amount, final_price

d, fp = calculate_final_price(1000, 10)
print("Discount:", d, "Final Price:", fp)

d, fp = calculate_final_price(2500, 20)
print("Discount:", d, "Final Price:", fp)

d, fp = calculate_final_price(800, 5)
print("Discount:", d, "Final Price:", fp)

# Q35. Movie Ticket Booking
def calculate_ticket_price(number_of_tickets, price_per_ticket=200):
    return number_of_tickets * price_per_ticket

print("Total:", calculate_ticket_price(2))
print("Total:", calculate_ticket_price(4))
print("Total:", calculate_ticket_price(3, 250))
print("Total:", calculate_ticket_price(5, 150))

# Q36. Employee Salary Calculator
def calculate_salary(basic_salary, bonus=1500, deduction=500):
    return basic_salary + bonus - deduction

print("Salary 1:", calculate_salary(20000))
print("Salary 2:", calculate_salary(25000, 3000))
print("Salary 3:", calculate_salary(30000, 4000, 1000))

# Q37. Student Profile
def display_profile(name, age, city, course):
    print("--------- STUDENT PROFILE ---------")
    print("Name   :", name)
    print("Age    :", age)
    print("City   :", city)
    print("Course :", course)
    print("-----------------------------------")

display_profile(name="Riya", age=18, city="Ahmedabad", course="B.Tech")
display_profile(course="BCA", name="Aman", city="Surat", age=20)
display_profile(city="Vadodara", age=19, course="B.Sc", name="Neha")

# Q38. Mobile Recharge Calculator
def recharge_details(customer_name, amount, validity=28, data_per_day=1.5):
    print("Customer:", customer_name)
    print("Amount:", amount)
    print("Validity:", validity, "days")
    print("Data per day:", data_per_day, "GB")
    print()

recharge_details("Rohan", 299)
recharge_details("Priya", 399, 56)
recharge_details("Aman", 199, data_per_day=2.0)
recharge_details(data_per_day=3.0, validity=84, amount=599, customer_name="Neha")

# Q39. Online Order Summary
def create_order(item_name, quantity, price_per_item=100, delivery_charge=40):
    item_cost = quantity * price_per_item
    final_amount = item_cost + delivery_charge
    return item_cost, final_amount

cost, total = create_order("Pen", 5)
print("Pen -> Item Cost:", cost, "Final Amount:", total)

cost, total = create_order("Book", 2, price_per_item=150)
print("Book -> Item Cost:", cost, "Final Amount:", total)

cost, total = create_order("Bag", 1, 800, 60)
print("Bag -> Item Cost:", cost, "Final Amount:", total)

cost, total = create_order("Bottle", 3, delivery_charge=30, price_per_item=120)
print("Bottle -> Item Cost:", cost, "Final Amount:", total)

# Q40. Calculate Course Fee
def calculate_course_fee(course_name, base_fee, discount=10, registration_charge=500):
    discount_amount = base_fee * discount / 100
    fee_after_discount = base_fee - discount_amount
    final_payable_fee = fee_after_discount + registration_charge
    return discount_amount, final_payable_fee

disc, payable = calculate_course_fee("Python", 10000)
print("Python -> Discount:", disc, "Payable Fee:", payable)

disc, payable = calculate_course_fee("Java", 15000, discount=20)
print("Java -> Discount:", disc, "Payable Fee:", payable)

disc, payable = calculate_course_fee("Web Development", 20000, discount=15, registration_charge=1000)
print("Web Development -> Discount:", disc, "Payable Fee:", payable)

disc, payable = calculate_course_fee("Data Science", 25000, registration_charge=1500, discount=25)
print("Data Science -> Discount:", disc, "Payable Fee:", payable)