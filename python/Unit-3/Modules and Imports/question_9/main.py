from student.student_utils import calculate_total, calculate_percentage, check_pass

name = input("Enter student name: ")
python_marks = int(input("Enter marks in Python: "))
java_marks = int(input("Enter marks in Java: "))
c_marks = int(input("Enter marks in C: "))

total = calculate_total(python_marks, java_marks, c_marks)
percentage = calculate_percentage(total)
result = check_pass(python_marks, java_marks, c_marks)

print()
print("----- STUDENT RESULT -----")
print(f"Name: {name}")
print(f"Total Marks: {total}")
print(f"Percentage: {percentage}")
print(f"Result: {result}")
