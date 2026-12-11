def calculate_subtotal(price, quantity):
    return price * quantity


def calculate_discount(subtotal):
    return subtotal * 0.10


def calculate_final_amount(subtotal, discount):
    return subtotal - discount


def display_bill(subtotal, discount, final_amount):
    print("----- SHOPPING BILL -----")
    print(f"Subtotal: {subtotal}")
    print(f"Discount: {discount}")
    print(f"Final Amount: {final_amount}")
