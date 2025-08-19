document.getElementById('send-button').addEventListener('click', function() {
    const messageInput = document.getElementById('message-input');
    const messageText = messageInput.value.trim();

    if (messageText) {
        // Hiển thị tin nhắn của người dùng
        displayMessage(messageText, 'user');

        // Xóa nội dung input
        messageInput.value = '';

        // Tự động trả lời sau một khoảng thời gian
        setTimeout(() => {
            const botResponse = getBotResponse(messageText);
            displayMessage(botResponse, 'bot');
        }, 1000); // Thời gian chờ 1 giây
    }
});

// Hàm hiển thị tin nhắn
function displayMessage(text, sender) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    messageDiv.textContent = text;
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Cuộn xuống dưới cùng
}

// Hàm trả lời của bot
function getBotResponse(userMessage) {
    userMessage = userMessage.toLowerCase(); // Chuyển đổi tin nhắn thành chữ thường

    if (userMessage.includes("hi") || userMessage.includes("hello")) {
        return "Bot: Hello! How can I help you?";
    } else if (userMessage.includes("Tôi cần mua điện thoại")) {
        return "Bot: Điện thoại trong  tầm giá bao nhiêu";
    } else if (userMessage.includes("Tồi cần 10 triệu")) {
        return "Bot:Điện thoại trong tầm giá 10 triệu như là : Iphone 13, Samsung S22, Oppo Reno 7";
    } else if (userMessage.includes("Iphone")) {
        return "Bot: Goodbye! Have a great day!";
    } else {
        return "Bot: I'm not sure how to respond to that.";
    }
}

// Optional: Cho phép gửi tin nhắn bằng phím Enter
document.getElementById('message-input').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        document.getElementById('send-button').click();
    }
});
// slider.js

let currentIndex = 0;
let slides = null;
let totalSlides = 0;

window.addEventListener('DOMContentLoaded', () => {
  // Khi trang tải xong, ta mới gán slides, totalSlides
  slides = document.querySelectorAll('#slider-track img');
  totalSlides = slides.length;
});

/**
 * Di chuyển đến slide currentIndex
 */
function updateSlide() {
  const sliderTrack = document.getElementById('slider-track');
  if (sliderTrack) {
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  }
}

/**
 * Chuyển về slide trước
 */
function prevSlide() {
  currentIndex = (currentIndex === 0) ? totalSlides - 1 : currentIndex - 1;
  updateSlide();
}

/**
 * Chuyển sang slide sau
 */
function nextSlide() {
  currentIndex = (currentIndex === totalSlides - 1) ? 0 : currentIndex + 1;
  updateSlide();
}
