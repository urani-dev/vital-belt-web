# Vé: feature-i18n-en-jp

Nhánh: feature/i18n-en-jp
Triage: Complex
Trạng thái: passing
Mô tả: Người dùng đổi giao diện giữa EN và JP bằng nút trên header, trang đăng nhập và trang ngưỡng.
Quyết định: đã ghi — mặc định JP; dữ liệu demo giữ tiếng Nhật; nút có ở cả 3 trang (user chốt 1A, 2B, 3A)

## File dự kiến
- src/i18n/*, src/store/lang.ts, src/components/*, src/pages/*, src/App.tsx
- src/domain/labels.ts, src/domain/thresholds.ts, src/data/recommendations.ts

## AC
- EN: không còn chữ Nhật ngoài dữ liệu demo và nền bản đồ
- JP: chữ giữ nguyên như trước
- Tải lại trang vẫn giữ ngôn ngữ
- Typecheck, build, test pass

## Ga
- [x] file còn chữ Nhật viết thẳng | lệnh: `grep -rlE '[ぁ-んァ-ヶ一-龠]' src/` | đã sửa; mockData giữ nguyên theo 2B

## Lịch sử sửa vé
- 2026-12-28 tạo vé
- 2026-12-28 khu vực, địa điểm, thời tiết giả có đủ EN/JP
- 2026-12-28 user chốt: tên người, công ty, bộ phận, tên công việc giữ tiếng Nhật; đổi sau khi user confirm với KH
- 2026-12-28 sửa 13 mục sau review (hồ sơ ở `.dev-agent/.local/reviews/feature-i18n-en-jp/`); bản EN của hướng dẫn sơ cứu chờ KH duyệt
