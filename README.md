# CNA · Học tiếng Trung

Ứng dụng học tiếng Trung bằng tiếng Việt cho người mới bắt đầu, hướng đến HSK 1. Có 5 bài nền tảng về Pinyin, thanh điệu, ghép âm, chữ Hán và câu chào; nội dung HSK 2–3 hiện có được giữ làm phần mở rộng.

## Chạy ứng dụng

Mở `index.html` trong trình duyệt hoặc triển khai thư mục này như một website tĩnh. Tệp `index.html` đã chứa toàn bộ JavaScript cần để chạy.

## Triển khai trên Vercel

1. Tạo một repository trên GitHub và tải nội dung thư mục này lên, để `index.html` nằm ở thư mục gốc.
2. Trong Vercel, chọn thêm dự án, nhập repository và chọn kiểu dự án Other.
3. Giữ thư mục gốc của repository làm thư mục dự án và triển khai.
4. Mở đường dẫn HTTPS Vercel cấp trên điện thoại.

## Sửa và tạo lại bản chia sẻ

Chỉnh các tệp HTML nguồn và `cna-*.js`. Chạy `node cna-smoke-test.cjs` để kiểm tra dữ liệu và các trang. Chạy `node build-share.cjs` rồi sao chép `CNA-web/index.html` thành `index.html` trước khi đưa bản cập nhật lên GitHub.

Tiến độ lưu cục bộ trong trình duyệt. Mục Lịch sử cho phép tải và khôi phục bản sao lưu JSON; dữ liệu không tự đồng bộ giữa thiết bị. Micro cần trình duyệt hỗ trợ và quyền truy cập.
