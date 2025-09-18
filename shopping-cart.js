// Task 3: Shopping Cart System (25 points)
// Build a shopping cart with the specified methods

class ShoppingCart {
    constructor() {
        // Initialize cart items array
        // TODO: Implement constructor
    }

    addItem(name, price, quantity) {
        // Add item to cart or update quantity if item exists
        // TODO: Implement this method
    }

    removeItem(name) {
        // Remove item completely from cart
        // TODO: Implement this method
    }

    updateQuantity(name, newQuantity) {
        // Update quantity of existing item
        // TODO: Implement this method
    }

    calculateTotal() {
        // Calculate total price of all items in cart
        // Use reduce() method
        // TODO: Implement this method
    }

    getCartSummary() {
        // Return formatted summary of cart contents
        // Use map() method to format each item
        // TODO: Implement this method
    }

    clearCart() {
        // Empty the cart
        // TODO: Implement this method
    }
}

// Export for testing (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShoppingCart;
}