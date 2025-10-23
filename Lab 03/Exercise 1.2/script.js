// Data sản phẩm
const products = [
    { id: 1, name: 'Laptop', price: 999.99, image: '💻' },
    { id: 2, name: 'Smartphone', price: 699.99, image: '📱' },
    { id: 3, name: 'Headphones', price: 199.99, image: '🎧' },
    { id: 4, name: 'Smartwatch', price: 299.99, image: '⌚' },
];

// Mảng chứa giỏ hàng (trạng thái của ứng dụng)
let cart = [];

// Lấy các phần tử DOM
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const cartSection = document.getElementById('cartSection');

//Hiển thị tất cả sản phẩm ra trang web
function renderProducts() {
    productsGrid.innerHTML = ''; // Xóa nội dung cũ
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsGrid.appendChild(productCard);
    });
}

//Thêm sản phẩm vào giỏ hàng

function addToCart(productId) {
    // 1. Kiểm tra xem sản phẩm đã có trong giỏ hàng chưa
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // 2. Nếu đã có, tăng số lượng
        existingItem.quantity++;
    } else {
        // 3. Nếu chưa có, tìm sản phẩm từ mảng 'products' và thêm vào giỏ hàng với số lượng là 1
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity: 1 });
    }

    // 4. Cập nhật lại giao diện giỏ hàng
    renderCart();
}

//Hiển thị các mặt hàng trong giỏ hàng

function renderCart() {
    cartItems.innerHTML = ''; // Xóa nội dung cũ

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            const subtotal = item.price * item.quantity;
            
            cartItem.innerHTML = `
                <span>${item.image} ${item.name} - $${subtotal.toFixed(2)}</span>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">[Remove]</button>
                
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }

    // Cập nhật tổng tiền và số lượng trên icon
    calculateTotal();
}

//Cập nhật số lượng của một mặt hàng 'change' có thể là 1 (tăng) hoặc -1 (giảm)

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity += change;
        
        // Nếu số lượng giảm xuống 0 hoặc ít hơn, xóa khỏi giỏ hàng
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            // Ngược lại, chỉ cần render lại giỏ hàng
            renderCart();
        }
    }
}

/**
 * Xóa một mặt hàng khỏi giỏ hàng
 */
function removeFromCart(itemId) {
    // Tạo một mảng mới không chứa mặt hàng có 'itemId'
    cart = cart.filter(item => item.id !== itemId);
    
    // Render lại giỏ hàng
    renderCart();
}

/**
 * Tính tổng tiền và cập nhật tổng số lượng trên icon
 */
function calculateTotal() {
    // Tính tổng tiền
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;

    // Tính tổng số lượng
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function toggleCart() {
    if (cartSection.style.display === 'none') {
        cartSection.style.display = 'block';
    } else {
        cartSection.style.display = 'none';
    }
}

renderProducts();