from student_utils.marks import calculate_total, calculate_percentage
from student_utils.result import check_pass, calculate_grade
from student_utils.display import display_report

name = input("Enter student name: ")
python_marks = int(input("Enter marks in Python: "))
java_marks = int(input("Enter marks in Java: "))
c_marks = int(input("Enter marks in C: "))

total = calculate_total(python_marks, java_marks, c_marks)
percentage = calculate_percentage(total)
grade = calculate_grade(percentage)
result = check_pass(python_marks, java_marks, c_marks)

print()
display_report(name, total, percentage, grade, result)
