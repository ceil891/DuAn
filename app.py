from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Dữ liệu mẫu về điện thoại
products = {
   { "id": 1, "name": "Laptop", "price": 15000000,"Sale": 10000000 },
}

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    user_input = request.json.get('message')
    response = generate_response(user_input)
    return jsonify({"response": response})

def generate_response(message):
    if "giá" in message:
        product_name = extract_product_name(message)
        if product_name in products:
            return f"Giá của {product_name} là {products[product_name]['price']} USD."
        else:
            return "Xin lỗi, sản phẩm không có trong danh sách."
    elif "bảo hành" in message:
        product_name = extract_product_name(message)
        if product_name in products:
            return f"Bảo hành của {product_name} là {products[product_name]['warranty']}."
        else:
            return "Xin lỗi, sản phẩm không có trong danh sách."
    else:
        return "Xin lỗi, tôi không hiểu câu hỏi của bạn."

def extract_product_name(message):
    for product in products.keys():
        if product.lower() in message.lower():
            return product
    return None

if __name__ == '__main__':
    app.run(debug=True)