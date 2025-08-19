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
