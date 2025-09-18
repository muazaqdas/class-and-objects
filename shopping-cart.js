class ShoppingCart {
    constructor() {
        this.items = [];
    }
    
    addItem(name, price, quantity) {
        // Add item or update quantity if exists
    }
    
    removeItem(name) {
        // Remove item completely
    }
    
    updateQuantity(name, newQuantity) {
        // Update item quantity
    }
    
    calculateTotal() {
        // Return total price using reduce()
    }
    
    getCartSummary() {
        // Return formatted summary using map()
    }
}