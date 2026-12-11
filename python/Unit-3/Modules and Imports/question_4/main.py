import temperature as temp

celsius = float(input("Enter temperature in Celsius: "))
fahrenheit = float(input("Enter temperature in Fahrenheit: "))

converted_f = temp.celsius_to_fahrenheit(celsius)
converted_c = temp.fahrenheit_to_celsius(fahrenheit)

print()
print(f"{celsius} Celsius = {converted_f:.2f} Fahrenheit")
print(f"{fahrenheit} Fahrenheit = {converted_c:.2f} Celsius")
