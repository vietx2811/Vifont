# Khảo sát OSS cho Vifont

## Kết luận ngắn

Stack thực dụng nhất cho Vifont Stage 1 là:

1. `opentype.js` cho parse, inspect, vẽ path glyph, preview outline trong browser.
2. `fonteditor-core` cho đọc, biến đổi và ghi lại `ttf/woff/woff2/eot/svg`, đặc biệt hữu ích ở bước chỉnh glyph và export.
3. `harfbuzzjs` cho shaping preview đúng theo OpenType, tránh tình trạng preview đẹp từng glyph nhưng lỗi khi vào chuỗi thật.
4. `fontTools` cho batch QA, `ttx` diff, build/check `GSUB/GPOS`, và script hóa các bước hậu kiểm.

## OSS nên dùng làm core

### 1. `opentype.js`

- Vai trò: đọc font, lấy metrics, path glyph, composite glyph, render preview trên canvas/SVG.
- Điểm mạnh: chạy tốt ở browser và Node; hỗ trợ `WOFF`, `OTF`, `TTF`, composite glyph, kerning qua `GPOS` hoặc `kern`.
- Vì sao hợp với Vifont: đây là lớp inspect trực quan tốt nhất để editor nhìn thấy outline và anchor candidate trước khi AI can thiệp.

### 2. `fonteditor-core`

- Vai trò: chỉnh và ghi font sau khi đã quyết định outline/anchor/component.
- Điểm mạnh: đọc/ghi `ttf`, `woff`, `woff2`, `eot`, `svg`; có các thao tác như optimize, merge, compound-to-simple, glyph adjust; có type definitions và tương thích bundler hiện đại.
- Vì sao hợp với Vifont: nhẹ hơn việc nhúng cả một font editor hoàn chỉnh, nhưng đủ mạnh để Vifont làm đúng flow sản phẩm của riêng mình.

### 3. `harfbuzzjs`

- Vai trò: preview text shaping thật trong app.
- Điểm mạnh: là bản JS/WASM của HarfBuzz; có thể dùng trong browser hoặc Node; giúp xác minh kết quả sau khi glyph đã được sửa.
- Vì sao hợp với Vifont: tiếng Việt không phải script phức tạp như Arabic, nhưng dấu chồng, anchor sai, hoặc metrics sai vẫn dễ lộ ra khi đưa vào chuỗi thật. `harfbuzzjs` giúp preview đúng hành vi runtime.

### 4. `fontTools`

- Vai trò: lớp backend/script để kiểm tra và xuất báo cáo kỹ thuật.
- Điểm mạnh: `ttLib`, `ttx`, `feaLib`, `ufoLib`, `fontBuilder`, `subset`, `merge`, `varLib`.
- Vì sao hợp với Vifont: Stage 1 có thể dùng Python scripts để:
  - diff font trước/sau chỉnh sửa
  - kiểm tra cmap và glyph coverage
  - xuất XML `TTX` để debug `glyf`, `GSUB`, `GPOS`
  - build test font fixtures

### 5. `googlefonts/glyphsets`

- Vai trò: nguồn tham chiếu coverage, không phải editor.
- Điểm mạnh: cung cấp glyphset authoring do Google Fonts dùng cho font onboarding; có logic shaping QA gắn với HarfBuzz ở hệ sinh thái liên quan.
- Vì sao hợp với Vifont: dùng làm baseline cho "đủ glyph Việt hay chưa" thay vì tự phát minh coverage set từ đầu.

## OSS nên dùng làm reference, không nên nhúng vào core ngày 1

### `Fontra`

- Là editor browser-based, variable-first, kiến trúc client/server (`JavaScript` + `Python`).
- Có anchors, kerning, OpenType feature editing, outline editing và nhiều chức năng rất mạnh.
- Nhưng chưa hợp để nhúng làm core Stage 1 vì:
  - khá nặng so với bài toán đầu tiên của Vifont
  - sản phẩm của Vifont cần flow AI assist riêng cho bỏ dấu, không phải một font editor general-purpose
  - license `GPL-3.0` cần được cân nhắc nếu sau này muốn tái sử dụng code trực tiếp

### `Glyphr Studio`

- Có lợi thế web-based, dễ dùng, hợp cho tham khảo UX editor cơ bản.
- Nên dùng như benchmark về thao tác path/glyph edit, không phải nền tảng chính cho Vifont.

### `FontForge`

- Cực mạnh để nghiên cứu workflow truyền thống như build accented glyphs, references, OpenType behavior.
- Phù hợp làm oracle/reference tool trong quá trình QA, không phù hợp làm nền tảng app end-user của Vifont.

## Kiến trúc Stage 1 đề xuất

### Lớp editor

- App web nội bộ hoặc desktop-web shell.
- Render glyph bằng `opentype.js`.
- Chỉnh outline/component bằng model nội bộ của Vifont, sau đó commit thay đổi qua `fonteditor-core`.

### Lớp shaping preview

- Preview một glyph đơn.
- Preview một cụm glyph.
- Preview chuỗi thật bằng `harfbuzzjs`.
- So sánh trước/sau bằng overlay outline và string snapshot.

### Lớp QA/script

- Python scripts dùng `fontTools`.
- Chạy audit coverage.
- Xuất báo cáo `TTX`.
- Phát hiện glyph bị đụng, vượt ascender, hoặc lệch anchor quá ngưỡng.

## Quyết định cho Stage 1

- Không nhúng full editor OSS nguyên khối.
- Dùng JS/WASM cho interactive core.
- Dùng Python cho QA và tooling.
- Ưu tiên composite workflow trước, không làm variable font tooling ngay.

## Nguồn

- [opentype.js](https://github.com/opentypejs/opentype.js/)
- [fonteditor-core](https://github.com/kekee000/fonteditor-core)
- [harfbuzzjs](https://github.com/harfbuzz/harfbuzzjs)
- [HarfBuzz Manual](https://harfbuzz.github.io/)
- [fontTools docs](https://fonttools.readthedocs.io/en/latest/)
- [Fontra docs](https://docs.fontra.xyz/)
- [googlefonts/glyphsets](https://github.com/googlefonts/glyphsets)
