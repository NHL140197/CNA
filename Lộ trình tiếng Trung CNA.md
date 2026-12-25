# Lộ trình tiếng Trung CNA

Mục tiêu: từ số 0 đến HSK 1, mỗi ngày 60 phút\
Bắt đầu với Pinyin, thanh điệu, cách ghép âm và nét chữ Hán.

**0** ngày học liên tiếp

**0/20** từ đã thuộc

## Bắt đầu từ số 0

Hoàn thành 5 bài nền tảng theo thứ tự: làm quen với Pinyin; bốn thanh điệu và thanh nhẹ; thanh mẫu, vận mẫu và ghép âm; nét viết chữ Hán; câu chào và giới thiệu bản thân. Có thể nghe mẫu bằng giọng đọc tiếng Trung của trình duyệt.

## Kế hoạch 60 phút mỗi ngày

Học nền tảng hoặc từ mới (20 phút), nghe/đọc theo và đặt câu (15 phút), chép chữ Hán (15 phút), ôn lại (10 phút). Bộ đếm trên trang chủ ghi tổng thời gian học trong ngày và dừng khi trang chuyển sang nền khác.

## Mở ứng dụng

Mở `Lộ trình tiếng Trung CNA.html` bằng trình duyệt. Giữ `cna-data.js`, `cna-hsk1-course.js`, `cna-app.js`, `cna-practice.js` và thư mục `assets\hsk1-audio` cùng thư mục với HTML.

Để tạo bản web và PWA có audio, chạy `node build-pwa.cjs`. Bản PWA nằm trong `CNA-pwa`; audio được tải theo từng track, không tự tải toàn bộ để lưu offline. Chạy `node serve-phone.cjs` để thử trên điện thoại cùng Wi-Fi; máy chủ hỗ trợ yêu cầu byte-range để tua audio.

## Các mục học

- **Nền tảng** có 5 bài nhập môn theo thứ tự, tiến độ lưu trên thiết bị và nút nghe ví dụ.
- **Lộ trình HSK 1** có 15 bài theo mục lục giáo trình; chọn bài trong danh sách gọn để chỉ hiện nội dung bài đó. Từ vựng có pinyin/nghĩa, các điểm ngữ pháp theo bài và audio giáo trình/bài tập. Đính kèm 86 track giáo trình (kể cả phần mở đầu) và 37 track bài tập/thi thử, tổng 250,275,910 byte. Track giữ nguyên số hiệu nguồn; ứng dụng không gán tên nội dung chưa được xác minh. Tiến độ đánh dấu hoàn thành dùng khóa localStorage riêng.
- **Ngữ pháp** có 18 bài: 6 bài HSK 1 là lộ trình chính; HSK 2–3 được giữ làm nội dung mở rộng. Mỗi bài có công thức, giải thích, 5 ví dụ, lỗi dễ mắc, 8 câu thực hành và 5 câu kiểm tra. Đạt 6/8 câu thực hành để mở bài tiếp theo.
- **Đọc** có 9 bài: 3 bài HSK 1 và các bài HSK 2–3 mở rộng; bản dịch ẩn/hiện, từ điển khi chạm vào từ và 5 câu hỏi mỗi bài.
- **Nghe** dùng giọng đọc của trình duyệt, hỗ trợ nghe chậm, dừng và chấm chép chính tả. Kết quả đã chấm được lưu và hiển thị lại. Cần có giọng tiếng Trung trên thiết bị để phát âm phù hợp.
- **Ôn tập** hiển thị bài đã mở, điểm và các bài đánh dấu chưa hiểu.
- **Nói** có 10 chủ đề, câu hỏi gợi ý, từ vựng, bài mẫu có nút nghe mẫu, đồng hồ 2 phút và nhập bằng bàn phím hoặc micro. Nhập giọng nói cần trình duyệt hỗ trợ và quyền micro. Có chấm điểm luyện tập theo đặc điểm văn bản; không chấm phát âm, thanh điệu hay độ trôi chảy.
- **Viết** có 10 đề và dàn ý, tự lưu bản nháp và chấm điểm luyện tập theo chữ Hán, độ dài, từ gợi ý, dấu câu và từ nối. Điểm tham khảo không thay thế việc đánh giá đúng nghĩa, ngữ pháp hoặc diễn đạt.
- **Lịch sử** lưu ngày và từng lần chấm; bài nói/viết được ghi khi chọn Lưu vào lịch sử. Bản sao lưu JSON hiện bao gồm cả tiến độ HSK 1; có thể khôi phục từ file hoặc xóa lịch sử/checklist sau xác nhận.

### Nguồn và OCR

OCR được chạy cục bộ trên 9 PDF (512 trang; 474 trang OCR và 38 trang có lớp văn bản). 427 trang OCR có điểm dưới 75/100, nên kết quả OCR không được dùng như văn bản đã xác nhận. Mục lục trang 8, 10, 12; bài 9 trang 76; và bảng từ vựng/từ bổ sung trang 132–139 của giáo trình đã được đối chiếu trực tiếp với ảnh trang. Nội dung độ tin cậy thấp từ các trang khác chưa được đưa vào bài học; cần kiểm tra nguồn trước khi tích hợp.

Tiến độ được lưu cục bộ trong trình duyệt đang dùng, không tự đồng bộ giữa thiết bị. Hãy tải bản sao lưu trước khi đổi trình duyệt hoặc thiết bị. Với câu dịch và câu tự đặt, ứng dụng so với đáp án mẫu và cho phép người học xác nhận cách diễn đạt tương đương.

## Kiểm tra dữ liệu

Nếu đã cài Node.js, chạy `node cna-smoke-test.cjs` trong thư mục này.
