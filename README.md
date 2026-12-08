# Mộc Handmade – Website bán đồ thủ công (LAB1 Thiết kế web)

Sinh viên: Nguyễn Thị Hồng Nhung – MSSV 6651071050 (làm cá nhân)

Website thương mại điện tử bán đồ thủ công (nến thơm, đồ len móc, gốm trang trí, trang sức, thiệp giấy), viết bằng HTML + CSS + JavaScript thuần, giao diện và chức năng tương đương trang mẫu Ogani. Hình ảnh là SVG tự vẽ, dữ liệu tự tạo.

## Cấu trúc thư mục

```
6651071050_LAB1/
├── index.html            Trang chủ
├── shop-grid.html        Cửa hàng (lọc, tìm kiếm, sắp xếp, phân trang)
├── shop-details.html     Chi tiết sản phẩm (?id=1..12)
├── shoping-cart.html     Giỏ hàng
├── checkout.html         Thanh toán
├── blog.html             Danh sách bài viết
├── blog-details.html     Chi tiết bài viết (?id=1..6)
├── contact.html          Liên hệ
├── css/style.css         Toàn bộ CSS
├── js/                   data.js, main.js, pages.js
├── images/               Ảnh SVG (products, categories, blog, banner)
├── video/                Video demo (.mp4)
└── audio/                File âm thanh (.mp3)
```

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt (không cần cài gì). Dữ liệu giỏ hàng lưu bằng `localStorage`.

## Chức năng

- Trang chủ: banner, danh mục, tab sản phẩm theo danh mục, khuyến mãi có đồng hồ đếm ngược, bài viết mới.
- Cửa hàng: tìm kiếm, lọc theo danh mục / giá / đang giảm giá, sắp xếp, phân trang.
- Chi tiết sản phẩm: thư viện ảnh, chọn số lượng, thêm giỏ / mua ngay, tab mô tả – thông tin – đánh giá, sản phẩm liên quan.
- Giỏ hàng: tăng giảm số lượng, xóa, mã giảm giá `MOC10` (10%) và `HANDMADE20` (20%), miễn phí ship từ 500.000đ.
- Thanh toán: kiểm tra hợp lệ biểu mẫu, chọn phương thức, thông báo đặt hàng thành công.
- Blog (lọc theo chuyên mục, tìm kiếm, bình luận) và Liên hệ (biểu mẫu có kiểm tra, bản đồ).
- Responsive cho điện thoại và máy tính bảng.

## Nộp bài

1. Đẩy toàn bộ thư mục này lên một repository GitHub, kèm video demo đặt trong thư mục `video/`.
2. Chép đường dẫn repository vào một file `.txt` rồi nộp trên LMS.
