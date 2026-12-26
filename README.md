# Linh Thú Viên — Linh Thú Vui

> **LUẬT TỐI CAO: VUI VẺ LÀ SỐ 1.**

Nguồn sự thật sản phẩm duy nhất: [Hiến chương v3.0](docs/LINH_THU_VIEN_HIEN_CHUONG_VUI_VE.md). README này chỉ mô tả kỹ thuật và trạng thái triển khai.

## Sản phẩm là gì?

Một khu vườn kỳ diệu nơi linh thú có cá tính riêng, tự tạo ra những khoảnh khắc đáng yêu và mời người chơi chơi cùng. Không có nghĩa vụ đăng nhập, nhiệm vụ ngày, điểm số, cấp bậc hoặc hình phạt khi nghỉ.

**Lõi trải nghiệm:** vui chơi · tò mò · sáng tạo · gắn bó · chinh phục nhẹ · bình yên.

## Trạng thái

- Framework React + Vite + TypeScript.
- Ba linh thú: Sói Xám Bạc, Cáo Mây, Nghê Con.
- Mỗi linh thú có cá tính, điều kỳ diệu, hành vi nền và các tương tác có nhiều phản hồi.
- Khu vườn có sự kiện bất ngờ tùy chọn.
- Góc khám phá có các chi tiết tương tác.
- Mini-game Bong Bóng Bất Ngờ: domain helper thuần, state transition nguyên tử; CI đã xác nhận 24/24 tests trước B04; không điểm số, không thời hạn.
- Góc sáng tạo: tự chọn phông cảnh, bật/tắt đồ trang trí và sắp xếp ba linh thú; có thể in/lưu cảnh qua hộp thoại trình duyệt; bản sắp đặt hiện chỉ tồn tại trong lần ghé màn hình.
- Cài đặt giảm chuyển động và lưu cục bộ.
- **Đây là prototype có tương tác**, chưa phải game hoàn chỉnh; hình linh thú hiện dùng emoji/CSS placeholder, chưa có asset minh họa/animation sản xuất và chưa có playtest.

## Cấu trúc mã nguồn

```text
src/
  app/                 # App composition and navigation
  application/game/    # React context and preferences
  domain/
    game/              # State, reducer and tests
    pets/              # Pet contracts, catalog and tests
  features/
    garden/            # Living garden and pet interactions
    pets/              # Spirit creature gallery
    explore/           # Optional garden discoveries
    play/               # Bubble-popping mini-game
    settings/            # Accessibility and local settings
  infrastructure/
    persistence/        # Versioned localStorage adapter and tests
  shared/components/   # Reusable UI
  styles/              # Responsive cozy design system
vitest.config.ts
.github/workflows/ci.yml
```

## Quyết định kiến trúc

1. Local-first, không tài khoản/backend trong MVP.
2. Domain data tách khỏi React components.
3. Linh thú là nhân vật hư cấu, không phải AI assistant hoặc công cụ đo hiệu suất người chơi.
4. Không có cấp D–SSS, dấu ấn, XP, khóa/mở linh thú, hunger, energy, streak hoặc quest.
5. Ba linh thú khởi đầu đều hiện diện; không gacha, mua, săn bắt hoặc hiến tế.
6. Hành vi có biến thể, nhưng không có timer/FOMO hoặc lời trách người chơi vắng mặt.
7. Có bàn phím, touch, focus-visible và reduced-motion.
8. Emoji/CSS là placeholder; mọi asset sản xuất cần được duyệt tính nhất quán.

## Kế hoạch theo khối

| Khối | Phạm vi | Trạng thái |
|---|---|---|
| B00 — Foundation | App shell, domain, state, persistence, responsive layout, tests, CI | Đã dựng |
| B01 — Living Garden | Hành vi nền tự nhiên, phản hồi tương tác giàu biểu cảm, nhịp hoạt ảnh | Đang prototype |
| B02 — Three Personalities | Hoàn thiện khác biệt hành vi Sói, Cáo, Nghê | Đang prototype |
| B03 — Playful Mini-game | Hoàn thiện Bong Bóng Bất Ngờ; thử thêm một trò nếu thật sự vui | CI PASS 24/24; chưa playtest |
| B04 — Curiosity & Creativity | Khám phá chi tiết, trang trí và chụp ảnh tự do | Prototype góc sáng tạo; chưa lưu lâu dài/QA |
| B05 — Feel & Accessibility | Asset, âm thanh tùy chọn, giảm chuyển động, polish | Chưa hoàn thành |
| B06 — Joy Playtest | Quan sát người chơi, phản hồi tự nguyện, sửa yếu tố nhàm/khó chịu | Chưa bắt đầu |
| B07 — Release Candidate | Regression, dữ liệu, privacy, QA và GO/NO-GO | Chưa bắt đầu |

Không tuyên bố “đã vui” khi chưa playtest với người thật. Không thêm tính năng chỉ để tăng thời gian ở lại.

## Chạy local

Yêu cầu Node.js >=22.12.0 và npm >=10.

```bash
npm install
npm run dev
```

## Kiểm tra

```bash
npm run typecheck
npm test
npm run build
npm run check
```

## Luật đóng góp

- Tính năng phải tạo ra một khoảnh khắc vui cụ thể.
- Người chơi luôn được bỏ qua và dừng tự do.
- Không tự ý thêm AI assistant, học tập bắt buộc, cấp bậc, nhiệm vụ, tracking, monetization hoặc social chat.
- Nếu một tính năng không làm linh thú có hồn hơn hoặc trải nghiệm vui hơn, không xây.
- Hiến chương là nguồn sự thật duy nhất; README không được tạo chính sách sản phẩm song song.
