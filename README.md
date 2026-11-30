# FC Pitchline — Trang Thông Báo Tin Tức Game

Cổng thông tin cập nhật bản vá, mùa thẻ mới, sự kiện và lịch bảo trì máy chủ lấy cảm hứng từ giao diện **FC Online 4**.

## Tính năng chính

- **Tin nổi bật & Trạng thái máy chủ**: Hiển thị bản cập nhật mới nhất cùng dải thông tin vận hành nhanh (trạng thái máy chủ, lịch bảo trì kế tiếp, quỹ lương đội hình, sự kiện đang mở).
- **Lọc & Tìm kiếm thông minh**: Lọc theo chuyên mục (`Cập nhật`, `Mùa thẻ`, `Sự kiện`, `Bảo trì`, `Giải đấu`, `Đã lưu`) và tìm kiếm tiếng Việt không dấu.
- **Chi tiết bản vá & Lưu thông báo**: Xem nội dung chi tiết, bảng thông số thay đổi, sao chép liên kết chia sẻ và lưu thông báo (lưu trữ trên `localStorage`).
- **Đăng ký nhận thông báo**: Chọn chuyên mục và kênh nhận tin với kiểm tra định dạng email.

## Cài đặt & Chạy cục bộ

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Kiểm tra & Build sản phẩm

```bash
# Chạy unit test cho logic lọc và kiểm tra dữ liệu
npx tsx --test src/utils/newsLogic.test.ts

# Kiểm tra TypeScript
npm run lint

# Build bản production
npm run build
```
