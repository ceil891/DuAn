let currentIndex = 0;

// Chuyển slide tiếp theo
function nextSlide() {
    const track = document.getElementById('slider-track');
    const slides = track.children.length;
    currentIndex = (currentIndex + 1) % slides;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Chuyển slide trước
function prevSlide() {
    const track = document.getElementById('slider-track');
    const slides = track.children.length;
    currentIndex = (currentIndex - 1 + slides) % slides;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Tự động chuyển slide sau 3 giây
setInterval(nextSlide, 3000);

// Chuyển đến trang thanh toán
function redirectToCheckout() {
    window.location.href = "GioHang.html";
}

// Lấy giỏ hàng từ localStorage
function getCartFromStorage() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Lưu giỏ hàng vào localStorage
function saveCartToStorage(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Thêm sản phẩm vào giỏ hàng
function addToCart(productName, price, image) {
    let cart = getCartFromStorage();
    let product = cart.find(item => item.name === productName);
    
    if (product) {
        product.quantity += 1;
    } else {
        cart.push({ name: productName, price: parseFloat(price.replace(/\D/g, '')), quantity: 1, image });
    }
    
    saveCartToStorage(cart);
    updateCartBadge();
    renderCart();
    alert("Sản phẩm đã được thêm vào giỏ hàng!");
}

// Cập nhật số lượng sản phẩm trong giỏ hàng
function updateQuantity(index, change) {
    let cart = getCartFromStorage();

    if (cart[index]) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
    }

    saveCartToStorage(cart);
    updateCartBadge();
    renderCart();
}

// Hiển thị giỏ hàng trên trang
function renderCart() {
    const cart = getCartFromStorage();
    const cartContainer = document.getElementById("cart-items");
    const totalPriceElement = document.getElementById("total-price");

    if (!cartContainer || !totalPriceElement) return;

    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartContainer.innerHTML += `
            <div class="flex flex-col items-center border-b pb-4 mb-4">
                <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-cover rounded-lg mb-2">
                <p class="font-semibold">${item.name}</p>
                
                <div class="flex items-center mt-2">
                    <button class="bg-gray-200 px-2 py-1 rounded" onclick="updateQuantity(${index}, -1)">-</button>
                    <p class="mx-2">${item.quantity}</p>
                    <button class="bg-gray-200 px-2 py-1 rounded" onclick="updateQuantity(${index}, 1)">+</button>
                </div>

                <p class="text-red-500 font-bold">${(item.price * item.quantity).toLocaleString()}đ</p>
                <button class="text-gray-500 mt-2" onclick="removeItem(${index})"><i class="fas fa-trash"></i></button>
            </div>`;
    });

    totalPriceElement.innerText = total.toLocaleString() + "đ";
}

// Xóa sản phẩm khỏi giỏ hàng
function removeItem(index) {
    let cart = getCartFromStorage();
    cart.splice(index, 1);
    saveCartToStorage(cart);
    updateCartBadge();
    renderCart();
}

// Cập nhật số lượng sản phẩm trong giỏ hàng (hiển thị trên icon)
function updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    let cart = getCartFromStorage();
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (badge) {
        badge.textContent = totalItems;
        badge.classList.toggle("hidden", totalItems === 0);
    }
}

// Hiển thị thông tin sản phẩm khi tải trang
document.addEventListener("DOMContentLoaded", function() {
    renderCart();
    updateCartBadge();

    const productName = localStorage.getItem('productName');
    const productPrice = localStorage.getItem('productPrice');
    const productImage = localStorage.getItem('productImage');

    if (productName && productPrice && productImage) {
        document.getElementById('productName').innerText = productName;
        document.getElementById('productPrice').innerText = productPrice;
        document.getElementById('productImage').src = productImage;
        document.getElementById('productOldPrice').innerText = "34.990.000đ"; // Giá cũ
    }
});

// Hiển thị thông tin đơn hàng
function showOrderInfo() {
    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const email = document.getElementById('customer-email').value;
    const city = document.getElementById('city').value;
    const district = document.getElementById('district').value;
    const storeAddress = document.getElementById('store-address').value;
    const note = document.getElementById('note').value;

    const orderDetails = `
        <p><strong>Tên khách hàng:</strong> ${name}</p>
        <p><strong>SDT:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Tỉnh / Thành phố:</strong> ${city}</p>
        <p><strong>Chọn quận/huyện:</strong> ${district}</p>
        <p><strong>Chọn địa chỉ cửa hàng:</strong> ${storeAddress}</p>
        <p><strong>Ghi chú khác:</strong> ${note}</p>
    `;

    document.getElementById('order-details').innerHTML = orderDetails;
    document.getElementById('order-info').classList.remove('hidden');
}

const districtsByCity = {
    ttp: [ "Quận/HuyệnHuyện"

    ],
      hcm: [
            "Quận 1", "Quận 2", "Quận 3", "Quận 4", "Quận 5", "Quận 6", "Quận 7", "Quận 8", 
            "Quận 9", "Quận 10", "Quận 11", "Quận 12", "Bình Thạnh", "Phú Nhuận", "Tân Bình", 
            "Tân Phú", "Bình Tân", "Thủ Đức", "Hóc Môn", "Củ Chi", "Bình Chánh", "Nhà Bè", "Cần Giờ"
        ],
        hanoi: [
            "Ba Đình", "Hoàn Kiếm", "Hai Bà Trưng", "Đống Đa", "Tây Hồ", "Cầu Giấy", "Thanh Xuân", 
            "Hoàng Mai", "Long Biên", "Nam Từ Liêm", "Bắc Từ Liêm", "Hà Đông", "Thanh Trì", 
            "Gia Lâm", "Đông Anh", "Sóc Sơn", "Mê Linh", "Hoài Đức", "Quốc Oai", "Thạch Thất", 
            "Chương Mỹ", "Thanh Oai", "Thường Tín", "Phú Xuyên", "Ứng Hòa", "Mỹ Đức"
        ],
        danang: [
            "Hải Châu", "Thanh Khê", "Sơn Trà", "Ngũ Hành Sơn", "Liên Chiểu", "Cẩm Lệ", "Hòa Vang"
        ],
        haiphong: [
            "Hồng Bàng", "Ngô Quyền", "Lê Chân", "Kiến An", "Hải An", "Dương Kinh", "Đồ Sơn", 
            "Thủy Nguyên", "An Dương", "An Lão", "Kiến Thụy", "Tiên Lãng", "Vĩnh Bảo", "Cát Hải", "Bạch Long Vĩ"
        ],
        cantho: [
            "Ninh Kiều", "Bình Thủy", "Cái Răng", "Ô Môn", "Thốt Nốt", "Vĩnh Thạnh", "Phong Điền", 
            "Cờ Đỏ", "Thới Lai"
        ],
        angiang: [
            "Long Xuyên", "Châu Đốc", "An Phú", "Châu Phú", "Châu Thành", "Phú Tân", "Thoại Sơn", 
            "Tịnh Biên", "Tri Tôn"
        ],
        bacgiang: [
            "Bắc Giang", "Lạng Giang", "Lục Nam", "Lục Ngạn", "Sơn Động", "Tân Yên", "Việt Yên", 
            "Yên Dũng", "Yên Thế"
        ],
        baclieu: [
            "Bạc Liêu", "Đông Hải", "Giá Rai", "Hòa Bình", "Hồng Dân", "Phước Long", "Vĩnh Lợi"
        ],
        bacninh: [
            "Bắc Ninh", "Gia Bình", "Lương Tài", "Quế Võ", "Thuận Thành", "Tiên Du", "Từ Sơn", "Yên Phong"
        ],
        binhduong: [
            "Thủ Dầu Một", "Bến Cát", "Dầu Tiếng", "Dĩ An", "Phú Giáo", "Tân Uyên", "Thuận An"
        ],
        binhphuoc: [
            "Đồng Xoài", "Bù Đăng", "Bù Đốp", "Bù Gia Mập", "Chơn Thành", "Đồng Phú", "Hớn Quản", 
            "Lộc Ninh", "Phú Riềng"
        ],
        binhthuan: [
            "Phan Thiết", "Bắc Bình", "Đức Linh", "Hàm Tân", "Hàm Thuận Bắc", "Hàm Thuận Nam", 
            "Phú Quý", "Tánh Linh", "Tuy Phong"
        ],
        camau: [
            "Cà Mau", "Cái Nước", "Đầm Dơi", "Năm Căn", "Ngọc Hiển", "Phú Tân", "Thới Bình", "Trần Văn Thời", "U Minh"
        ],
        daklak: [
            "Buôn Ma Thuột", "Buôn Đôn", "Cư Kuin", "Cư M’gar", "Ea H’leo", "Ea Kar", "Ea Súp", 
            "Krông Ana", "Krông Bông", "Krông Buk", "Krông Năng", "Krông Pắk", "Lắk", "M’Đrắk"
        ],
        dongnai: [
            "Biên Hòa", "Long Khánh", "Cẩm Mỹ", "Định Quán", "Long Thành", "Nhơn Trạch", 
            "Tân Phú", "Thống Nhất", "Trảng Bom", "Vĩnh Cửu", "Xuân Lộc"
        ],
        dongthap: [
            "Cao Lãnh", "Sa Đéc", "Hồng Ngự", "Châu Thành", "Lấp Vò", "Tam Nông", 
            "Tân Hồng", "Thanh Bình", "Tháp Mười"
        ],
        hatinh: [
            "Hà Tĩnh", "Cẩm Xuyên", "Can Lộc", "Đức Thọ", "Hương Khê", "Hương Sơn", 
            "Kỳ Anh", "Lộc Hà", "Nghi Xuân", "Thạch Hà", "Vũ Quang"
        ],
        khanhhoa: [
            "Nha Trang", "Cam Lâm", "Cam Ranh", "Diên Khánh", "Khánh Sơn", "Khánh Vĩnh", "Ninh Hòa", "Vạn Ninh"
        ],
        lamdong: [
            "Đà Lạt", "Bảo Lâm", "Bảo Lộc", "Cát Tiên", "Di Linh", "Đạ Huoai", 
            "Đạ Tẻh", "Đam Rông", "Đơn Dương", "Đức Trọng", "Lạc Dương", "Lâm Hà"
        ],
        quangnam: [
            "Tam Kỳ", "Hội An", "Bắc Trà My", "Đại Lộc", "Điện Bàn", "Duy Xuyên", 
            "Hiệp Đức", "Nam Giang", "Nông Sơn", "Núi Thành", "Phú Ninh", "Phước Sơn", 
            "Quế Sơn", "Tây Giang", "Thăng Bình", "Tiên Phước"
        ],
        thanhhoa: [
            "Thanh Hóa", "Bỉm Sơn", "Sầm Sơn", "Ba Thước", "Cẩm Thủy", "Đông Sơn", 
            "Hà Trung", "Hậu Lộc", "Hoằng Hóa", "Lang Chánh", "Mường Lát", "Nga Sơn", 
            "Ngọc Lặc", "Nông Cống", "Quan Hóa", "Quan Sơn", "Quảng Xương", "Thạch Thành", 
            "Thiệu Hóa", "Thọ Xuân", "Thường Xuân", "Tĩnh Gia", "Triệu Sơn", "Vĩnh Lộc", "Yên Định"
        ],
    };

// Cập nhật danh sách quận/huyện dựa trên tỉnh/thành phố
function updateDistricts() {
    const citySelect = document.getElementById("city");
    const districtSelect = document.getElementById("district");
    const selectedCity = citySelect.value;

    districtSelect.innerHTML = '<option value="">Chọn quận/huyện</option>';

    if (selectedCity && districtsByCity[selectedCity]) {
        districtsByCity[selectedCity].forEach(district => {
            const option = document.createElement("option");
            option.value = district.toLowerCase().replace(/ /g, "-");
            option.textContent = district;
            districtSelect.appendChild(option);
        });
    }
}

// Lấy danh sách sản phẩm từ API
async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:3000/products');
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error('Lỗi khi tải sản phẩm:', error);
    }
}

// Hiển thị sản phẩm lên giao diện
function renderProducts(products) {
    const container = document.querySelector('.product-grid');
    container.innerHTML = products.map(product => `
        <div class="product-item">
            <h3>${product.name}</h3>
            <p>Giá: ${product.price}đ</p>
            <button onclick="addToCart('${product.name}', '${product.price}', '${product.image}')">Mua ngay</button>
        </div>
    `).join('');
}

// Gọi hàm khi trang tải xong
document.addEventListener('DOMContentLoaded', fetchProducts);

// Xử lý sự kiện tìm kiếm
document.querySelector('input').addEventListener('input', function(e) {
    const searchTerm = e.target.value;
    fetch(`/products/search?q=${encodeURIComponent(searchTerm)}`)
        .then(response => response.json())
        .then(products => updateProductList(products));
});

// Cập nhật danh sách sản phẩm tìm kiếm
function updateProductList(products) {
    const container = document.querySelector('.product-grid');
    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<p>Không tìm thấy sản phẩm nào.</p>';
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="product-item">
            <h3>${product.name}</h3>
            <p>Giá: ${product.price}đ</p>
            <button onclick="addToCart('${product.name}', '${product.price}', '${product.image}')">Mua ngay</button>
        </div>
    `).join('');
}
function updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    let cart = getCartFromStorage();
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (badge) {
        badge.textContent = totalItems;
        badge.classList.toggle("hidden", totalItems === 0);
    }
}
async function fetchProducts() {
    try {
        const response = await fetch('/api/products'); // Gọi API Backend
        const products = await response.json(); // Chuyển dữ liệu JSON

        const productContainer = document.querySelector('.grid');
        productContainer.innerHTML = ''; // Xóa dữ liệu cũ

        products.forEach(product => {
            const productHTML = `
                <div class="bg-white p-4 shadow-md text-center">
                    <img src="${product.imageURL}" alt="${product.name}" class="mx-auto">
                    <h3 class="text-md font-bold mt-2">${product.name}</h3>
                    <p class="text-red-600 font-bold mt-2">${product.price.toLocaleString()}đ</p>
                    <p class="text-gray-600 line-through mt-1">${product.oldPrice.toLocaleString()}đ</p>
                    <div class="flex justify-center items-center mt-2 gap-2">
                        <button class="text-gray-700"><i class="fas fa-heart"></i> Yêu thích</button>
                        <button class="text-gray-700" onclick="addToCart('${product.name}', ${product.price}, '${product.imageURL}')">
                            <i class="fas fa-shopping-cart"></i> Mua ngay
                        </button>
                    </div>
                </div>
            `;
            productContainer.innerHTML += productHTML;
        });
    } catch (error) {
        console.error('Lỗi khi lấy sản phẩm:', error);
    }
}

// Gọi hàm khi trang tải
fetchProducts();
