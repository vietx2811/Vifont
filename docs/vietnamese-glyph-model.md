# Mô hình glyph tiếng Việt cho Stage 1

## Mục tiêu Stage 1

Stage 1 chưa cần giải toàn bộ bài toán font editor. Mục tiêu là dựng một "accent engine" có thể:

- phân tích base glyph
- gắn structural mark như `breve`, `circumflex`, `horn`, `bar`
- gắn tone mark như `grave`, `acute`, `hook above`, `tilde`, `dot below`
- preview kết quả trên glyph đơn và chuỗi thật
- cho phép override tay từng glyph sinh ra

## Bộ glyph ưu tiên

Nên khóa scope ở lowercase trước:

- `a ă â`
- `e ê`
- `i`
- `o ô ơ`
- `u ư`
- `y`
- `đ`

Lý do:

- đây là nhóm tạo ra phần lớn độ khó của tiếng Việt
- đã bao trùm cả dấu đơn lẫn dấu chồng
- đủ để xác minh workflow AI assist + manual override

Uppercase nên để Stage 1.5 hoặc Stage 2 vì còn kéo theo vấn đề line height, cap-height collision và optical compensation riêng.

## Component system

### Base glyphs

- `a`
- `e`
- `i`
- `o`
- `u`
- `y`
- `d`

### Structural marks

- `breve`
- `circumflex`
- `horn`
- `bar`

### Tone marks

- `grave`
- `acute`
- `hookAbove`
- `tilde`
- `dotBelow`

## Anchor model

Nên dùng naming theo logic OpenType và chừa sẵn slot cho tiếng Việt:

- `top`: điểm gắn dấu trên cho nguyên âm thường
- `_top`: anchor trên chính bản thân dấu
- `top_viet`: điểm gắn dấu thanh khi glyph đã có `breve/circumflex/horn`
- `_top_viet`: anchor trên chính structural mark để xếp chồng dấu thanh
- `bottom`: điểm gắn `dotBelow`
- `_bottom`: anchor trên `dotBelow`
- `bar_mid`: vị trí đặt thanh ngang cho `đ`

`top_viet` là bắt buộc nếu muốn chồng dấu Việt ổn định trên `ă â ê ô ơ ư`.

## Công thức đặt dấu nên đi theo hướng nào

Vifont không nên đặt dấu chỉ bằng bbox center. Cần công thức "quang học" hơn.

### 1. Chuẩn hóa metrics

Trích các giá trị:

- `unitsPerEm`
- `ascender`
- `descender`
- `xHeight`
- `capHeight` nếu có
- bbox của glyph
- estimated stroke width

### 2. Tìm vùng bám dấu

Không bám thẳng vào điểm cao nhất của bbox. Với mỗi base glyph, tìm "attachment zone":

- `a/e`: dùng vai trên của bowl, ưu tiên trọng tâm vùng contour phía trên
- `o`: dùng trung tâm quang học của đỉnh bowl
- `u`: dùng trục giữa hai stem, có bias nhẹ sang phải khi sẽ gắn horn
- `i`: bỏ dot trước khi tính anchor
- `y`: cho phép dịch `dotBelow` sang phải để tránh descender

### 3. Sinh structural mark

Thông số khởi tạo nên lấy theo tỷ lệ em và width của glyph:

- `circumflex.width`: khoảng `0.42` đến `0.52` glyph width
- `circumflex.height`: khoảng `0.12` đến `0.18` em
- `breve.width`: khoảng `0.38` đến `0.50` glyph width
- `horn.height`: khoảng `0.18` đến `0.28` em
- khoảng cách base -> dấu trên: tối thiểu `max(20 units, 0.7 * strokeWidth)`

Đây là seed formula. Sau đó AI chỉ tinh chỉnh delta `x/y`, scale, angle.

### 4. Sinh tone mark

- Nếu base chưa có structural mark: gắn tone mark vào `top`
- Nếu base đã có `breve/circumflex/horn`: gắn tone mark vào `top_viet`
- `dotBelow` luôn dùng `bottom`
- khoảng cách structural mark -> tone mark: tối thiểu `max(16 units, 0.5 * strokeWidth)`

### 5. Optical correction

Sau khi đặt theo công thức, chạy thêm các check:

- có chạm contour base không
- có chạm glyph hàng xóm trong preview string không
- có vượt headroom/ascender quá nhiều không
- có lệch quá xa center quang học không

Nếu fail, AI hoặc rules engine được phép:

- thu dấu từ `90%` đến `96%`
- nhấc dấu lên thêm
- xoay nhẹ theo italic angle
- nắn lại horn/circumflex cho hợp stress của font

## Quy tắc typography tiếng Việt cần encode

### Bắt buộc

- `hook above` phải nằm trên `circumflex`, `breve`, hoặc `horn` nếu các dấu đó tồn tại.
- `dotBelow` phải nằm giữa chân chữ; riêng `y` có thể lệch phải một chút để tránh descender.
- `horn` phải bám vào phía trên phải của `o` hoặc `u`.
- thanh ngang của `Đ/đ` phải ở vùng giữa chiều cao chữ; không để trôi lên quá cao.
- với `i`, dấu chấm của `i` không được giữ lại khi có dấu trên.

### Cần ưu tiên quang học

- trọng lượng nét dấu phải cùng "giọng" với font gốc
- serif/sans/calligraphic contrast phải được giữ
- dấu không được làm text color bị tối cục bộ một cách bất thường
- dấu trên uppercase về sau sẽ cần nông hơn và chặt hơn lowercase

## AI assist nên làm gì

AI không nên thay công thức; AI nên là lớp correction.

### Input

- outline base glyph
- metrics font
- công thức đặt dấu ban đầu
- các dấu đã có sẵn trong font, nếu có
- sample strings để đo collision

### Output

- delta vị trí `x/y`
- scale/rotation nếu cần
- confidence score
- lý do ngắn gọn để user hiểu vì sao có đề xuất đó

### Khi nào bắt buộc manual review

- confidence thấp
- dấu chồng trên `ă â ê ô ơ ư`
- font display/script/brush có contrast dị thường
- glyph có outline bất đối xứng mạnh

## Manual override

Mỗi glyph sinh ra phải có state riêng:

- accepted auto placement
- AI corrected
- manually overridden
- locked

Khi base glyph đổi, các glyph con:

- tự regenerate nếu chưa lock
- giữ nguyên nếu đã lock thủ công

## Acceptance cho Stage 1

- tạo được toàn bộ lowercase Việt từ bộ component cốt lõi
- preview đúng trên glyph đơn và string shaping
- export font mới mở được trong app phổ biến
- mỗi glyph có thể override và lock riêng
- log được source của thay đổi: công thức, AI, hay người dùng

## Nguồn

- [Unicode Standard, mục Vietnamese](https://www.unicode.org/versions/Unicode12.1.0/ch07.pdf)
- [OpenType GPOS spec](https://learn.microsoft.com/en-us/typography/opentype/spec/gpos)
- [Google Fonts diacritics guide](https://googlefonts.github.io/gf-guide/diacritics.html)
- [Vietnamese Typography: Design Challenges](https://vietnamesetypography.com/design-challenges/)
- [Vietnamese Typography: Diacritical Details](https://vietnamesetypography.com/diacritical-details/)
- [Vietnam Toponymic Factfile](https://assets.publishing.service.gov.uk/media/6981e349015e2ba11991bb6f/Vietnam_Toponymic_Factfile.pdf)
