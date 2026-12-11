import shopping_utils

price = float(input("Enter product price: "))
quantity = int(input("Enter quantity: "))

subtotal = shopping_utils.calculate_subtotal(price, quantity)
discount = shopping_utils.calculate_discount(subtotal)
final_amount = shopping_utils.calculate_final_amount(subtotal, discount)

print()
shopping_utils.display_bill(subtotal, discount, final_amount)
