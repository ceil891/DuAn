const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // Thêm CORS

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Bật CORS
app.use(bodyParser.json());

// Dữ liệu mẫu
let products = [
    { id: 1, name: 'iPhone 14 128GB | Chính hãng VN/A', price: 21490000},
    { id: 2, name: ' Samsung Galaxy S24 FE 5G 128GB', price: 19290000 },
];

// Lấy tất cả sản phẩm
app.get('/products', (req, res) => {
    res.json(products);
});

// Lấy sản phẩm theo ID
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.json(product);
});
const API_BASE_URL = 'http://localhost:5000/api'; // Thay đổi URL nếu cần

// Hàm đăng nhập
async function loginUser(username, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    if (response.ok) {
        localStorage.setItem('token', data.token);
        alert('Đăng nhập thành công!');
        window.location.href = 'home.html'; // Chuyển hướng sau khi đăng nhập
    } else {
        alert('Đăng nhập thất bại: ' + data.message);
    }
}

// Hàm đăng ký
async function registerUser(userData) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    
    const data = await response.json();
    if (response.ok) {
        alert('Đăng ký thành công! Vui lòng đăng nhập.');
        window.location.href = 'login.html'; // Chuyển hướng đến trang đăng nhập
    } else {
        alert('Đăng ký thất bại: ' + data.message);
    }
}
// Hàm GET danh sách sản phẩm từ database
async function getProducts() {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
}

// Hàm POST thêm sản phẩm vào database
async function createProduct(productData) {
    const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
    });
    return response.json();
}
// Thêm sự kiện cho form đăng nhập và đăng ký
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector("#login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const username = document.querySelector("#login-username").value;
            const password = document.querySelector("#login-password").value;
            await loginUser(username, password);
        });
    }
    
    const registerForm = document.querySelector("#register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const username = document.querySelector("#register-username").value;
            const password = document.querySelector("#register-password").value;
            const email = document.querySelector("#register-email").value;
            await registerUser({ username, password, email });
        });
    }
});

// Hàm GET danh sách người dùng
async function getUsers() {
    const response = await fetch(`${API_BASE_URL}/users`);
    return response.json();
}

// Hàm GET chi tiết người dùng
async function getUserById(userId) {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    return response.json();
}

// Hàm POST tạo người dùng mới
async function createUser(userData) {
    const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    return response.json();
}

// Hàm PUT cập nhật người dùng
async function updateUser(userId, userData) {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    return response.json();
}

// Hàm DELETE người dùng
async function deleteUser(userId) {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'DELETE'
    });
    return response.json();
}

// Hàm GET danh sách đơn hàng
async function getOrders() {
    const response = await fetch(`${API_BASE_URL}/orders`);
    return response.json();
}

// Hàm GET chi tiết đơn hàng
async function getOrderById(orderId) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`);
    return response.json();
}

// Hàm POST tạo đơn hàng mới
async function createOrder(orderData) {
    const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
    });
    return response.json();
}

// Hàm PUT cập nhật đơn hàng
async function updateOrder(orderId, orderData) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
    });
    return response.json();
}

// Hàm DELETE đơn hàng
async function deleteOrder(orderId) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
        method: 'DELETE'
    });
    return response.json();
}

// Hàm GET danh sách sản phẩm
async function getProducts() {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
}

// Hàm GET chi tiết sản phẩm
async function getProductById(productId) {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`);
    return response.json();
}

// Hàm POST tạo sản phẩm mới
async function createProduct(productData) {
    const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
    });
    return response.json();
}

// Hàm PUT cập nhật sản phẩm
async function updateProduct(productId, productData) {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
    });
    return response.json();
}

// Hàm DELETE sản phẩm
async function deleteProduct(productId) {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'DELETE'
    });
    return response.json();
}

// Gọi thử API
getUsers().then(users => console.log('Users:', users));
getOrders().then(orders => console.log('Orders:', orders));
getProducts().then(products => console.log('Products:', products));
