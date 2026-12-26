# Linh Thú Viên — Linh Thú Vui

Nguồn chuẩn sản phẩm duy nhất: [Hiến chương Linh Thú Viên](docs/LINH_THU_VIEN_HIEN_CHUONG_VUI_VE.md).

> **Vui vẻ là số 1.** README này chỉ là lối vào kỹ thuật và kế hoạch triển khai; không tạo luật sản phẩm song song với Hiến chương.

## Kế hoạch triển khai theo khối

Mỗi khối có phạm vi độc lập, bằng chứng riêng và điểm dừng rõ ràng. Không tự động chuyển khối khi khối trước chưa được Duet phản biện và Owner_A chưa quyết định tiếp tục.

| Khối | Mục tiêu | Phạm vi chính | Điều kiện bàn giao |
|---|---|---|---|
| **B00 — Foundation (đang thực hiện)** | Nền tảng repository và app shell | Vite + React + TypeScript; cấu trúc source; design tokens; giao diện vườn tĩnh; scripts build/typecheck; responsive và reduced-motion baseline | Cài dependency, typecheck và production build thành công; không backend, tài khoản, analytics, monetization hay gameplay giả |
| **B01 — First Joy Loop** | Khoảnh khắc vui đầu tiên có thể chơi | Khu vườn; Sói Xám Bạc; idle behaviors; chạm/vuốt ve; phản hồi vui; người chơi được dừng tự do | Unit/component tests; thao tác mobile/desktop; không decay/penalty; playtest ban đầu |
| **B02 — Pet Personalities** | Linh thú có cá tính riêng | Cáo Mây và Gấu Trúc Bông; hành vi/biểu cảm/âm thanh riêng; lựa chọn linh thú | Mỗi linh thú có tương tác riêng, không chỉ đổi skin; không xếp hạng phẩm giá/độ mạnh |
| **B03 — Mini-games** | Hoạt động ngắn, dễ học | Hai mini-game; kết quả không trừng phạt; hỗ trợ người mới và reduced motion | Chơi trọn vẹn; test luật và edge cases; thất bại không mất đồ/điểm |
| **B04 — Garden Creativity** | Người chơi tự tạo góc vui | Đồ trang trí; thử/hoàn tác; bố trí linh thú; lưu cục bộ | Refresh không mất dữ liệu; xóa dữ liệu rõ ràng; không grind/currency |
| **B05 — Feel & Accessibility** | Hoàn thiện cảm giác | Âm thanh tùy chọn; reduced motion; touch/keyboard; responsive; hiệu năng và UX polish | Accessibility review, browser tests, không blocker ở viewport di động |
| **B06 — Joy Validation** | Kiểm chứng niềm vui bằng người thật | Playtest; Joy Rating; câu hỏi mở; tổng hợp phản hồi và sự cố | Báo cáo có mẫu, phân bố điểm, phản hồi tiêu cực và giới hạn; chưa đạt thì sửa |
| **B07 — Release Candidate** | Đóng gói thử nghiệm có kiểm soát | QA regression; privacy/data review; hướng dẫn chạy; release checklist | Duet review độc lập; Owner_A quyết định GO/NO-GO; không tự phát hành |

### Phân ranh phạm vi

- **B00 không phải MVP gameplay.** Đây là nền móng kỹ thuật, không được tuyên bố đã có game chơi được.
- B01 là vertical slice đầu tiên và là cổng quan trọng nhất: nếu tương tác với Sói Xám Bạc không tạo niềm vui, sửa B01 trước khi thêm loài hoặc mini-game.
- B02–B07 là kế hoạch dự kiến, không phải phê duyệt tự động.
- Không mạng xã hội, PvP, leaderboard, gacha, cửa hàng, quảng cáo, AI cảm xúc hay backend trong B00–B04.

## Khung mã nguồn

```text
src/
  app/       # app shell, composition, screen layout
  core/      # domain types and game rules (added with first gameplay slice)
  features/  # isolated player-facing features (introduced as needed)
  assets/    # local art/audio assets when approved
  styles/    # design tokens and global styles
public/      # static files
```

Không tạo abstraction trước nhu cầu. Ưu tiên vertical slice nhỏ, dễ kiểm tra và dễ bỏ nếu không làm người chơi vui hơn.

## Môi trường

- Node.js `>=22.12.0`
- npm `>=10`

## Chạy local

```bash
npm install
npm run dev
```

## Kiểm tra

```bash
npm run typecheck
npm run build
```

## Trạng thái

- B00: scaffold khởi đầu; chưa phải gameplay.
- B01 trở đi: chưa triển khai.
- Chưa có bằng chứng playtest; không diễn giải giao diện scaffold là sản phẩm đã nghiệm thu.
