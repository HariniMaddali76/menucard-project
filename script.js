// Menu data
const menuItems = [
    {
        id: 1,
        name: "Bruschetta Trio",
        category: "appetizer",
        price: 8.99,
        description: "Toasted bread topped with tomatoes, garlic, fresh basil, and mozzarella.",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Vegetarian", "Gluten-Free Option"]
    },
    {
        id: 2,
        name: "Crispy Calamari",
        category: "appetizer",
        price: 12.99,
        description: "Tender squid rings lightly battered and fried to perfection, served with marinara sauce.",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Seafood"]
    },
    {
        id: 3,
        name: "Grilled Salmon",
        category: "main",
        price: 24.99,
        description: "Fresh Atlantic salmon fillet grilled with herbs, served with seasonal vegetables.",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Seafood", "Gluten-Free"]
    },
    {
        id: 4,
        name: "Filet Mignon",
        category: "main",
        price: 32.99,
        description: "8oz premium beef tenderloin, cooked to your preference, with garlic mashed potatoes.",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Beef", "Gluten-Free"]
    },
    {
        id: 5,
        name: "Mushroom Risotto",
        category: "main",
        price: 18.99,
        description: "Creamy Arborio rice with wild mushrooms, white wine, and Parmesan cheese.",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Vegetarian", "Gluten-Free"]
    },
    {
        id: 6,
        name: "Tiramisu",
        category: "dessert",
        price: 7.99,
        description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Vegetarian"]
    },
    {
        id: 7,
        name: "Chocolate Lava Cake",
        category: "dessert",
        price: 8.99,
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Vegetarian"]
    },
    {
        id: 8,
        name: "Fresh Lemonade",
        category: "beverage",
        price: 4.99,
        description: "Freshly squeezed lemons with a hint of mint and natural sweetener.",
        image: "https://images.unsplash.com/photo-1523371683702-309cffa2e52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Vegetarian", "Vegan", "Gluten-Free"]
    },
    {
        id: 9,
        name: "Craft Beer Flight",
        category: "beverage",
        price: 12.99,
        description: "Sample four of our local craft beers in 4oz portions.",
        image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Alcohol"]
    },
    {
        id: 10,
        name: "Caprese Salad",
        category: "appetizer",
        price: 10.99,
        description: "Fresh mozzarella, tomatoes, and basil drizzled with balsamic glaze.",
        image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        tags: ["Vegetarian", "Gluten-Free"]
    }
];

// Cart state
let cart = [];

// DOM elements
const menuContainer = document.getElementById('menu-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchBox = document.querySelector('.search-box');
const cartSummary = document.getElementById('cart-summary');
const cartCount = cartSummary.querySelector('.cart-count');
const cartTotal = cartSummary.querySelector('.cart-total');

// Initialize the menu
function initializeMenu() {
    displayMenuItems(menuItems);
    setupEventListeners();
    updateCartSummary();
}

// Display menu items
function displayMenuItems(items) {
    menuContainer.innerHTML = '';
    
    if (items.length === 0) {
        menuContainer.innerHTML = '<div class="no-items">No items match your search criteria.</div>';
        return;
    }
    
    items.forEach(item => {
        const menuItemElement = document.createElement('div');
        menuItemElement.className = 'menu-item';
        menuItemElement.setAttribute('data-category', item.category);
        
        menuItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <div class="item-header">
                    <h3 class="item-name">${item.name}</h3>
                    <span class="item-price">$${item.price.toFixed(2)}</span>
                </div>
                <p class="item-description">${item.description}</p>
                <div class="item-tags">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="item-footer">
                    <div class="quantity-controls">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity" data-id="${item.id}">0</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        `;
        
        menuContainer.appendChild(menuItemElement);
    });
    
    // Add event listeners to the newly created buttons
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', handleQuantityChange);
    });
    
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', handleQuantityChange);
    });
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilterClick);
    });
    
    // Search box
    searchBox.addEventListener('input', handleSearch);
    
    // Cart summary click
    cartSummary.addEventListener('click', () => {
        alert(`Your cart contains ${cart.reduce((sum, item) => sum + item.quantity, 0)} items. Total: $${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}`);
    });
}

// Handle filter button clicks
function handleFilterClick(e) {
    const filter = e.target.getAttribute('data-filter');
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter items
    let filteredItems = menuItems;
    if (filter !== 'all') {
        filteredItems = menuItems.filter(item => item.category === filter);
    }
    
    // Apply search filter if any
    const searchTerm = searchBox.value.toLowerCase();
    if (searchTerm) {
        filteredItems = filteredItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm) || 
            item.description.toLowerCase().includes(searchTerm)
        );
    }
    
    displayMenuItems(filteredItems);
}

// Handle search input
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    
    let filteredItems = menuItems;
    
    // Apply category filter
    if (activeFilter !== 'all') {
        filteredItems = menuItems.filter(item => item.category === activeFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filteredItems = filteredItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm) || 
            item.description.toLowerCase().includes(searchTerm)
        );
    }
    
    displayMenuItems(filteredItems);
}

// Handle quantity changes
function handleQuantityChange(e) {
    const itemId = parseInt(e.target.getAttribute('data-id'));
    const isPlus = e.target.classList.contains('plus');
    const quantityElement = document.querySelector(`.quantity[data-id="${itemId}"]`);
    
    let currentQuantity = parseInt(quantityElement.textContent);
    
    if (isPlus) {
        currentQuantity++;
    } else {
        currentQuantity = Math.max(0, currentQuantity - 1);
    }
    
    quantityElement.textContent = currentQuantity;
}

// Handle add to cart
function handleAddToCart(e) {
    const itemId = parseInt(e.target.getAttribute('data-id'));
    const quantityElement = document.querySelector(`.quantity[data-id="${itemId}"]`);
    const quantity = parseInt(quantityElement.textContent);
    
    if (quantity === 0) {
        alert('Please select at least one item');
        return;
    }
    
    const menuItem = menuItems.find(item => item.id === itemId);
    const existingCartItem = cart.find(item => item.id === itemId);
    
    if (existingCartItem) {
        existingCartItem.quantity += quantity;
    } else {
        cart.push({
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            quantity: quantity
        });
    }
    
    // Reset quantity display
    quantityElement.textContent = '0';
    
    updateCartSummary();
    
    // Show confirmation
    alert(`Added ${quantity} ${menuItem.name} to cart!`);
}

// Update cart summary
function updateCartSummary() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = `Total: $${totalPrice.toFixed(2)}`;
}

// Initialize the menu when the page loads
document.addEventListener('DOMContentLoaded', initializeMenu);