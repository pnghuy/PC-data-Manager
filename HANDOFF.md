# Bàn giao công việc

File này giúp làm luân phiên giữa **Claude** (bản cloud) và **Antigravity** (trên MacBook, thư mục `~/PC-data-Manager`). Ai làm xong việc thì cập nhật file này trong cùng PR.
Luật chung của repo xem ở `AGENTS.md`.

---

## Trạng thái hiện tại

- **Cập nhật lần cuối:** 2026-12-26, Antigravity
- **`main` đang có:**
  - App đọc `kho.json` và `laptops.json` của tinhte-charts, hiện 51 máy
  - Giao diện public chuẩn màu & phong cách Tinhte.vn (`#0768ea`, mặc định Light mode, Dark mode xám than `#18191a`) + Logo Phương án A (PR #9)
  - Nút chuyển Sáng/Tối (PR #8), dàn trang chống cuộn dài với lọc hãng + 3 nút icon chế độ xem + dải KPI & tab trang máy (PR #10)
  - Đa ngôn ngữ giao diện 6 thứ tiếng (`vi` mặc định + `en`, `zh`, `ja`, `ko`, `es`) và bộ lọc chéo Danh mục × Hãng đồng bộ với thẻ máy, bảng gọn, sắp xếp, bảng xếp hạng (PR #11)
  - So sánh 2–4 máy (`#/so-sanh`), tab Cinebench/Geekbench/3DMark, tải biểu đồ về PNG
  - Giao diện kiểu bảng số liệu (PR #13, đã merge): trang chủ mặc định là bảng xếp hạng với cột chọn bài test bên trái; trang máy có số lớn + dải phân bố; trang so sánh có "Bảng điểm" dạng ma trận. Góc vuông, kẻ mảnh, số font IBM Plex Mono, bỏ pill/bóng/emoji. Tên máy hiện kèm hãng qua `fullName()` trong `js/app.js`.
  - Phân loại AI & snapshot (PR #15, đã merge): đưa nhóm `ai` lên đầu `LAB.CATEGORIES` trong `js/schema.js` để bắt đúng `UL Procyon AI Text Generation` & các bài AI tương lai; đồng bộ `data/kho-snapshot.js` (78 thiết bị / 51 thẻ máy).
  - Hoàn thiện bản live (PR #17, đã merge): sửa nhãn Màn hình/Pin ở Bảng xếp hạng, màu series thứ 4, `fullName()` ở biểu đồ so sánh, bổ sung i18n, khung ảnh thẻ 96×64, chọn máy trực tiếp ở trang So sánh/trang máy, sắp xếp theo cột ở Bảng gọn, tải PNG từ Bảng xếp hạng và đồng bộ `data/kho-snapshot.js` 47/51 ảnh máy.
  - Cải thiện UX cho member (PR #18, đã merge): thu gọn cột trái Bảng xếp hạng (42 → 31 dòng) kèm thanh chuyển series `.lb-series` và tự ẩn bài 0 máy / tự chọn bài có điểm cho cả 9/9 hãng; thêm tab lọc `Màn hình` (19 máy) & `Pin` (22 máy); thêm 2 ô lọc nhanh dòng chip CPU (`cpuGroupOf`) & GPU (`gpuGroupOf`) đồng bộ 4 chiều + URL hash (`cpu=...`, `gpu=...`) + nút `Xoá lọc`; đủ 148/148 key cho 6 ngôn ngữ.
  - Đã deploy thử nghiệm trên GitHub Pages (`https://pnghuy.github.io/PC-data-Manager/`) qua workflow `.github/workflows/deploy-pages.yml`
  - Trang đầu mới (PR #21, đã merge): ảnh lớn máy vừa test, chọn theo nhu cầu, bản đồ hiệu năng (`js/lab-hero.js`, `js/lab-map.js`); đọc `ref_scores` của tinhte-charts (PR #16, đã merge)
  - Thư viện máy `#/may` ảnh ngang 16:10 (PR #22, đã merge); đọc trường `image_note` của laptops.json
  - Ảnh Razer Blade 16 (ảnh hãng, ghi "Ảnh: Razer") và Strix SCAR 18 2025 (anh đồng ý dùng ảnh bản 2026, ghi "Ảnh bản 2026"): tinhte-charts PR #17, đã merge
  - Đấu tay đôi ở trang So sánh khi chọn đúng 2 máy, tải kết quả thành PNG (`js/duel.js`, PR #23, đã merge)
  - Trang máy ảnh lớn 16:10 (PR #24, đã merge): nút "Đấu với…" chọn đối thủ sát điểm nhất (`LAB.duel.rival`), đồng hạng khớp bảng xếp hạng, xoá `docs/mockup-interactive-tech-lab.html`
- **PR đang mở:** không có.
- **Chưa làm:**
  - Chuyển 2 ảnh cuối (Dell XPS 14, ThinkPad T14 Gen 7) từ `docs/images/` sang `tinhte-charts/images/` + `laptops.json`, rồi chạy `npm run sync-data` và xoá `docs/images/`
  - Link bài review (`review_url`) của một số máy trong `laptops.json`
  - Gắn tên miền riêng sau khi hoàn thiện ảnh máy

## Dữ liệu ở tinhte-charts (Claude làm, Antigravity nên biết)

- **tinhte-charts PR #8 (merged 2026-11-27):** điền điểm từ bài đánh giá laptop của pnghuy (11/2024–11/2026) và bk9sw (2020–2023), khoảng 20 máy mới. Máy của bk9sw có `"tester": "bk9sw"`, `measured: true`.
- **Bài test mới trong `kho.tests`:** `cinebench-r20`, `cinebench-r15` (cpu, series Đơn nhân/Đa nhân). App đọc qua `kho.tests`; đã thêm 2 id này vào nhóm Cinebench trong `FAMILIES` (`js/app.js`, PR bàn giao 2026-12-23).
- **Trường mới `notes` trong `laptops.json`:** ghi nguồn khi có điểm tham khảo (vd GB6 đa nhân của Zephyrus DUO/G16, Razer Blade 16, TUF A14 2025 lấy từ XDA/Tom's Guide/Notebookcheck vì số cũ nhập nhầm từ PCMark 10) và lý do chọn số. App đã hiện `notes` ở mục Ghi chú trang máy.
- **Id cũ giữ nguyên dù tên chip đã sửa:** `zenbook-duo-2026-ultra-9-386h-laptop` thực ra là Core Ultra X9 388H; `tuf-a14-ryzen-7-350-radeon-8060s-laptop` là TUF Gaming A14 2025, Ryzen AI 7 350 + RTX 5060. Đừng suy cấu hình từ id.
- **tinhte-charts PR #14 (merged 2026-12-23):** thêm MSI GE66 Raider, MSI GP66 Leopard (bk9sw), pin Dell Precision 5750 = 97 Wh.
- **Ảnh máy (`image_url`), tinhte-charts PR #15 (merged 2026-12-23):** Claude đã điền 47/51 máy, lấy từ bài trên Tinh tế. **Antigravity đừng làm lại việc này.**
  - Link trỏ thẳng tới host ảnh của Tinh tế: `photo2.tinhte.vn` (ảnh 2021–2022 tự chuyển sang `sb.tinhte.vn`), `tinhte2.tinhte.vn`, `storage-tinhte.vncdn.vn`. Nếu sau này thêm CSP hoặc proxy ảnh thì phải cho phép đủ các host này.
  - Dùng ảnh máy cùng vỏ: Zenbook S 14 (Core Ultra X7), Zenbook 14 (8840U), Zenbook 14 (125H). 5 máy Acer Nitro ProPanel dùng chung một ảnh.
  - Ảnh gốc rộng khoảng 2048px. Thẻ máy cắt vuông bằng `object-fit: cover`, nên chọn ảnh có máy nằm giữa khung (PR #17 đã chỉnh `.card-thumb` sang ngang 96×64px tỉ lệ 3:2 có viền mảnh 1px để ít cắt hụt cạnh laptop).
- Báo cáo chi tiết và các số còn chờ xác nhận nằm ở thư mục dự án của Claude: `laptop-lab/dien-diem-bai-pnghuy-2024-2026.md`, `laptop-lab/dien-diem-bai-bk9sw-2020-2024.md`.

## Việc tiếp theo (theo thứ tự)

1. **Ảnh 2 máy còn thiếu (Dell XPS 14, ThinkPad T14 Gen 7) — đã xử lý sẵn, chờ chuyển sang `tinhte-charts`:**
   - Do môi trường Antigravity chỉ có quyền push `PC-data-Manager` (push sang `tinhte-charts` bị 403), 2 ảnh đã cắt chuẩn 16:10 được đặt tạm trong `docs/images/` (`scripts/build.mjs` không đóng gói `docs/` nên không ảnh hưởng bản live):
     - `docs/images/thinkpad-t14-gen-7-2026.jpg` (`832×520`, 48 KB — ảnh PNG trong suốt anh gửi đặt trên nền studio xám nhẹ)
     - `docs/images/dell-xps-14-2026.jpg` (`1392×870`, 222 KB — cắt con bên trái từ ảnh `pnghuy` chụp, giữ nguyên pixel máy, xoá góc máy bên phải và mở rộng nền bê-tông cùng ảnh)
   - Claude (hoặc anh) chuyển 2 file sang `tinhte-charts/images/`, thêm 2 mục sau vào `tinhte-charts/laptops.json`, rồi chạy `npm run sync-data` cập nhật `data/kho-snapshot.js` và xoá thư mục `docs/images/`:
     - `"thinkpad-t14-gen-7-ultra-x7-358h-laptop": {"image_url": "https://raw.githubusercontent.com/pnghuy/tinhte-charts/main/images/thinkpad-t14-gen-7-2026.jpg", "image_note": "Ảnh: Lenovo"}`
     - `"dell-xps-14-ultra-x7-358h-laptop": {"image_url": "https://raw.githubusercontent.com/pnghuy/tinhte-charts/main/images/dell-xps-14-2026.jpg"}`
2. **Gắn tên miền riêng & public chính thức** (anh chưa chọn tên miền, đừng hỏi lại)
   - Sau khi giao diện, logo và ảnh máy đã chỉn chu, gắn tên miền riêng (Cloudflare Pages hoặc GitHub Pages, xem mục 5 `README.md`).
3. **(Chờ dữ liệu) Geekbench cắm sạc và chạy pin**
   - Chỉ làm khi `kho.json` có điểm đo lúc chạy pin, ví dụ thêm id bài test `geekbench-7-battery` ở Chart Studio.
4. **Nâng cấp giao diện "Interactive Tech Lab"** (anh chốt làm cả 4 phần ngày 2026-12-23, lần lượt, mỗi phần một PR). **Đã hoàn tất và merge đủ 4/4 phần.**
   - [x] Phần 1: trang đầu gồm ảnh lớn máy vừa test, chọn theo nhu cầu, bản đồ hiệu năng, bảng xếp hạng (PR #21, đã merge)
   - [x] Phần 2: thư viện ảnh ngang 16:10 (PR #22, đã merge). Trang riêng `#/may` (`state.page = 'all'` trong `js/app.js`), menu "Tất cả máy" trỏ vào đây; dùng chung bộ lọc, tìm kiếm, sắp xếp với trang đầu
   - [x] Phần 3: đấu tay đôi 1v1 + xuất PNG (PR #23, đã merge). Hiện ở trang So sánh khi chọn đúng 2 máy; mỗi bài tính một lần theo điểm chính, chênh dưới 1% là hoà, bài có điểm tham khảo không tính vào tỉ số
   - [x] Phần 4: trang máy ảnh lớn (PR #24, đã merge). Ảnh 16:10 cạnh tên và cấu hình chính; nút "Đấu với…" chọn máy có điểm sát nhất (`LAB.duel.rival`); máy chưa có ảnh thì bỏ khung ảnh. Hạng ở trang máy giờ khớp bảng xếp hạng: chỉ đếm máy có trang riêng, đồng điểm thì đồng hạng
   - File mockup trong `docs/` đã xoá vì làm xong cả 4 phần, cần xem lại thì tìm trong lịch sử git.
   - Khác mockup ở phần 1: chỉ 3 màu GPU để người mù màu phân biệt được, chấm rỗng là máy có điểm tham khảo, bỏ khối "Top 6" và "Kỷ lục" vì trùng phần chọn theo nhu cầu và bảng xếp hạng.
   - Anh chọn thiết kế này ngày 2026-12-25 (ghép "ảnh lớn" và "theo nhu cầu"). **Không làm giao diện giống The Verge** (khối màu phẳng lớn, chữ siêu đậm, màu bạc hà): anh đã loại hướng đó vì sợ bị nói bắt chước. Mọi trang giữ cùng phong cách với trang đầu.
   - Muốn đổi hoặc thêm nhu cầu thì sửa `NEEDS` trong `js/lab-hero.js`; mỗi nhu cầu gắn với một bài test, chỉ tính số tự đo, cần ít nhất 3 máy.
   - Ảnh lớn tự lấy máy có `test_date` mới nhất và có `image_url`, bỏ qua máy có `image_note`.

## Việc đang làm dở

- Không có.

---

## Quy trình mỗi lần đổi qua lại

**Trước khi bắt đầu** (trong Terminal trên Mac, ở thư mục `~/PC-data-Manager`):
```bash
git checkout main
git pull
git checkout -b ten-viec-ngan-gon   # ví dụ: deploy-cloudflare
```
Claude cloud tự làm bước này trên bản clone của nó.

**Khi làm xong:**
1. Cập nhật mục "Trạng thái hiện tại", "Việc tiếp theo" và "Việc đang làm dở" ở trên. Ghi ngày và tên người hoặc công cụ làm (Claude / Antigravity).
2. Chạy `npm run lint` và `npm run validate`.
3. Commit và push:
   ```bash
   git add -A
   git commit -m "Mô tả ngắn việc đã làm"
   git push -u origin ten-viec-ngan-gon
   ```
4. Mở PR trên GitHub, anh review rồi merge.
5. Sau khi merge, ở Mac chạy `git checkout main && git pull` để bản local luôn giống GitHub. Đây cũng là bản backup local.

**Nếu phải dừng giữa chừng:**
- Vẫn commit và push nhánh đang làm.
- Ghi vào "Việc đang làm dở": tên nhánh, đã xong gì, còn thiếu gì.
- Không để việc chỉ nằm trên máy mà chưa push.

**Không bao giờ:**
- Hai công cụ cùng sửa một nhánh cùng lúc
- Push thẳng lên `main`
- Bịa điểm benchmark

## Câu lệnh mở phiên mới

Dán câu này khi mở phiên Antigravity hoặc Claude:

> Đọc AGENTS.md và HANDOFF.md trong repo PC-data-manager. Chạy `git checkout main && git pull` rồi làm tiếp mục đầu tiên trong "Việc tiếp theo" (hoặc tiếp phần trong "Việc đang làm dở" nếu có). Làm trên nhánh mới, xong thì cập nhật HANDOFF.md, commit, push và mở PR cho anh review.

Muốn làm việc khác thì thay nửa sau của câu bằng việc cụ thể, giữ nguyên phần "Đọc AGENTS.md và HANDOFF.md".

---

## Nhật ký

| Ngày | Ai | Việc |
|---|---|---|
| 2026-10-16 | Antigravity | Khung app ban đầu (đọc thư mục `data/` qua GitHub API) |
| 2026-11-08 | Antigravity | Thêm Vite, ESLint, script sync/validate/build |
| 2026-11-25 | Claude | PR #1: đổi nguồn sang `kho.json` (gộp tên bài test, không lộ ngoại lệ bài khách) |
| 2026-11-25 | Claude | PR #2 + tinhte-charts #7: thêm `laptops.json` |
| 2026-11-25 | Claude | PR #3: giao diện public |
| 2026-11-25 | Claude | PR #4: so sánh nhiều máy, tab bài cùng họ, tải PNG |
| 2026-11-25 | Claude | PR bàn giao: AGENTS.md, HANDOFF.md |
| 2026-11-25 | Antigravity | PR #7: chuẩn bị deploy (`dist/`, workflow GitHub Pages, hướng dẫn Cloudflare/GitHub Pages) |
| 2026-11-25 | Antigravity | PR #8: thêm nút chuyển giao diện Sáng/Tối trên topbar (lưu `localStorage`) |
| 2026-11-26 | Antigravity | PR #9: bảng màu & phong cách chuẩn Tinhte.vn (`#0768ea`, mặc định Light mode), Logo Phương án A |
| 2026-11-26 | Antigravity | PR #10: dàn trang chống cuộn dài (lọc hãng, 3 nút icon chuyển chế độ xem, dải KPI + tab trang máy) |
| 2026-11-26 | Antigravity | PR #11: đa ngôn ngữ 6 thứ tiếng (`vi`/`en`/`zh`/`ja`/`ko`/`es`) + sửa lọc chéo Danh mục × Hãng, chống lẫn bài test khác danh mục trên thẻ/bảng/sắp xếp/xếp hạng |
| 2026-11-27 | Claude | Làm mới giao diện kiểu bảng số liệu: bảng xếp hạng mặc định, dải phân bố ở trang máy, bảng điểm ma trận ở trang so sánh |
| 2026-11-27 | Claude | tinhte-charts PR #8: điền điểm từ bài review của pnghuy và bk9sw, thêm bài test `cinebench-r20`/`cinebench-r15`, trường `notes` |
| 2026-12-23 | Claude | tinhte-charts PR #14: MSI GE66 Raider, GP66 Leopard, pin Precision 5750; thêm R20/R15 vào nhóm Cinebench trong app; cập nhật HANDOFF cho Antigravity |
| 2026-12-23 | Antigravity | PR #15: sửa phân loại UL Procyon AI Text Generation về nhóm AI cục bộ (`js/schema.js`) và đồng bộ `data/kho-snapshot.js` (78 thiết bị / 51 thẻ máy) |
| 2026-12-23 | Claude | tinhte-charts PR #15: thêm ảnh cho 47 máy từ bài trên Tinh tế; cập nhật HANDOFF cho Antigravity |
| 2026-12-23 | Antigravity | PR #17: sửa nhãn Màn hình/Pin ở Bảng xếp hạng, thêm màu series thứ 4, sửa `fullName()` trên biểu đồ so sánh, bổ sung i18n (gồm 5 key PR #13 còn thiếu ở `zh`/`ja`/`ko`/`es`), khung ảnh thẻ 96×64, chọn máy trực tiếp trang So sánh & so sánh nhanh trang máy, sắp xếp cột Bảng gọn, tải PNG Bảng xếp hạng, đồng bộ `data/kho-snapshot.js` (47/51 ảnh) |
| 2026-12-23 | Antigravity | PR #18: Nhóm 2 UX — thu gọn cột trái Bảng xếp hạng (42 → 31 dòng, tab chuyển series, tự chọn bài có điểm cho cả 9/9 hãng), thêm tab lọc Màn hình (19) & Pin (22), bộ lọc nhanh dòng chip CPU/GPU đồng bộ 4 chiều + nút Xoá lọc |
| 2026-12-23 | Antigravity | Cập nhật HANDOFF.md cho Claude sau khi merge PR #18 và ghi nhận bối cảnh mockup Interactive Tech Lab |
| 2026-12-23 | Antigravity | Đưa bản mockup Interactive Tech Lab lên docs/mockup-interactive-tech-lab.html và cập nhật HANDOFF.md cho Claude |
| 2026-12-26 | Antigravity | Xử lý 2 ảnh cuối (ThinkPad T14 Gen 7 nền studio 832×520 ghi "Ảnh: Lenovo"; Dell XPS 14 cắt con trái từ ảnh `pnghuy` 1392×870), đặt tạm tại `docs/images/` và cập nhật `HANDOFF.md` chờ chuyển sang `tinhte-charts` |
| 2026-12-26 | Antigravity | Rà soát toàn bộ Interactive Tech Lab (PR #21–#24) trên desktop & điện thoại: sửa crash nhãn bản đồ trên màn hình hẹp (`js/lab-map.js`), sửa tràn ngang `.topbar` trên điện thoại (`assets/style.css`), thêm `duel.js`/`lab-hero.js`/`lab-map.js` vào `scripts/build.mjs`, cập nhật `HANDOFF.md` |
| 2026-12-26 | Claude | Interactive Tech Lab phần 4: đầu trang máy với ảnh lớn, nút đấu với máy sát điểm nhất, sửa thứ hạng trang máy lệch với bảng xếp hạng; xoá file mockup |
| 2026-12-26 | Claude | Interactive Tech Lab phần 3: đấu tay đôi ở trang So sánh (`js/duel.js`), tải ảnh PNG kết quả (`LAB.exportDuelPNG`) |
| 2026-12-26 | Claude | Interactive Tech Lab phần 2: trang thư viện máy `#/may` với ảnh ngang 16:10; số bài test trên thẻ chỉ đếm bài tự đo |
| 2026-12-25 | Claude | Trang đầu mới (vẫn trong PR #21): ảnh lớn máy vừa test + dải 6 máy, "Anh em cần laptop để làm gì?" với 4 nhu cầu, bỏ khối Kỷ lục |
| 2026-12-23 | Claude | Interactive Tech Lab phần 1: bản đồ hiệu năng, máy vừa test, kỷ lục ở trang đầu; thêm `ref_scores` (tinhte-charts) để điểm tham khảo của máy tự đo không vào xếp hạng; sửa cuộn ngang trên điện thoại |
