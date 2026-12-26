# Linh Thú Viên — Linh Thú Vui

**North Star duy nhất: VUI VẺ LÀ SỐ 1.**

Nguồn sự thật sản phẩm duy nhất: [Hiến chương Linh Thú Viên](docs/LINH_THU_VIEN_HIEN_CHUONG_VUI_VE.md). README này mô tả cấu trúc kỹ thuật và kế hoạch triển khai, không tạo luật sản phẩm song song.

## Trạng thái hiện tại

- B00 — Project Framework: có app shell, navigation, domain catalog, reducer, local persistence, các màn hình chính, unit tests và CI workflow.
- Màn hình khu vườn có tương tác phản hồi bằng chữ ở mức prototype; chưa có AI/animation pet simulation hay asset sản xuất.
- Đây là **prototype framework**, chưa phải MVP gameplay hoàn chỉnh và chưa có bằng chứng playtest.
- Local-first; chưa có backend, tài khoản, đồng bộ đám mây hoặc multiplayer.
- Hình linh thú dùng emoji/CSS tạm thời; chưa phải asset sản xuất.

## Cấu trúc mã nguồn

```text
src/
  app/                 # App composition and navigation
  application/game/    # React context and application state
  domain/
    game/              # Pure state, actions, reducer and tests
    pets/              # Pet types and catalog
  features/
    garden/            # Garden and starter companion interactions
    pets/              # Companion book
    explore/            # Garden areas
    play/               # Mini-game hub
    settings/            # Preferences and local data controls
  infrastructure/
    persistence/        # Versioned localStorage adapter and tests
  shared/components/   # Reusable UI components
  styles/              # Design system and responsive layout
vitest.config.ts
.github/workflows/ci.yml
```

## Quyết định kiến trúc

1. Local-first; không cần tài khoản.
2. Domain logic độc lập với React/UI.
3. Mỗi khu vực sản phẩm là một module riêng.
4. Chỉ lưu lựa chọn linh thú và cài đặt; không có thanh đói, năng lượng, streak hoặc chỉ số suy giảm.
5. Không gacha, leaderboard, pay-to-win, nhiệm vụ ngày, timer ép buộc hay FOMO.
6. Có hỗ trợ bàn phím, chạm và reduced-motion.
7. Nghệ thuật linh thú hiện là placeholder, thay bằng asset đã duyệt sau.

## Kế hoạch theo khối

| Khối | Phạm vi | Trạng thái |
|---|---|---|
| B00 — Project Framework | App shell, domain, state, persistence, navigation, màn hình, tests, CI | Đang dựng |
| B01 — First Joy Loop | Hoàn thiện hành vi nền, hoạt ảnh và cảm giác tương tác với Sói Xám Bạc; playtest | Chưa triển khai |
| B02 — Pet Personalities | Cáo Mây, Gấu Trúc Bông và cá tính riêng | Chưa triển khai |
| B03 — Mini-games | Hai trò ngắn, dễ học, không phạt khi thua | Chưa triển khai |
| B04 — Garden Creativity | Trang trí, thử/hoàn tác và lưu bố cục | Chưa triển khai |
| B05 — Feel & Accessibility | Âm thanh, chuyển động và polish | Chưa triển khai |
| B06 — Joy Validation | Playtest tự nguyện và Joy Rating | Chưa triển khai |
| B07 — Release Candidate | Regression, privacy review, GO/NO-GO | Chưa triển khai |

B00 không đồng nghĩa gameplay đã hoàn thành. Không tự động chuyển khối.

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

## Quy tắc đóng góp

Mỗi tính năng phải chỉ ra khoảnh khắc vui cụ thể; cho phép bỏ qua và dừng tự do; không gây tội lỗi hoặc áp lực. Không tuyên bố game “đã vui” khi chưa có playtest.
