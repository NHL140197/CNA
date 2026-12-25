# CNA · Học tiếng Trung

Ứng dụng học tiếng Trung bằng tiếng Việt cho người mới bắt đầu, từ số 0 đến HSK 1. Có 5 bài nền tảng về Pinyin, thanh điệu, ghép âm, chữ Hán và câu chào; nội dung HSK 2–3 được giữ làm phần mở rộng.

## Chạy ứng dụng

Mở `index.html` hoặc triển khai repository này như một website tĩnh. Tệp đã đóng gói JavaScript; các tệp âm thanh được tải từ `assets/hsk1-audio`.

## Triển khai trên GitHub Pages

Repository có sẵn `index.html` và thư mục `assets` ở gốc. Trong **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main` và thư mục `/(root)`, rồi lưu. Sau khi Pages hoàn tất triển khai, mở URL được hiển thị tại trang cài đặt.

## Sửa và tạo lại bản phát hành

Chỉnh `Lộ trình tiếng Trung CNA.html` và các tệp nguồn `cna-*.js`. Chạy `node cna-smoke-test.cjs` để kiểm tra ứng dụng, sau đó `node build-pwa.cjs` để tạo bản PWA. Để triển khai bản mới, sao chép nội dung bên trong `CNA-pwa` vào gốc repository, giữ nguyên thư mục `assets`.

Chi tiết tính năng, nguồn học liệu và giới hạn OCR nằm trong `Lộ trình tiếng Trung CNA.md`. Tiến độ được lưu cục bộ trong trình duyệt; mục Lịch sử cho phép sao lưu/khôi phục JSON. Nhập giọng nói cần trình duyệt hỗ trợ và quyền micro.
