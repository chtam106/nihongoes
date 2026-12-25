---
description: Dấu câu, khoảng trắng, furigana và số đếm trong dữ liệu bài học JLPT
paths:
  - 'src/constants/courses/**'
---

# Cách viết tiếng Nhật trong bài học

Áp dụng cho mọi chuỗi `RubyText` trong `src/constants/courses/**` (types ở `src/types/course.ts`). Đề thi thử và luyện nghe KHÔNG theo file này: chúng in giống đề thật (có khoảng trắng, câu hỏi kết thúc bằng `か。`), xem `mock-tests.md` và `listening.md`.

**Trạng thái:** đây là chuẩn mới (người dùng chọn 24/12/2026), bài đã chuyển nằm trong danh sách `CONVERTED` của `src/constants/courses/spoken-text.test.ts`, các bài khác CHƯA chuyển. Bài soạn mới viết theo chuẩn này. Bài cũ chuyển TỪNG BÀI MỘT, không chuyển hàng loạt (người dùng chọn), theo thứ tự: chuyển trọn bài và thêm số bài vào `CONVERTED` TRƯỚC, xuất trang bài mới rồi mới đưa cho `lesson-qa` soát, đưa hết góp ý cho người dùng xem và chỉ sửa mục người dùng đồng ý (`learner-check.md`), `lesson-qa` xác nhận, người dùng duyệt rồi mới sang bài kế tiếp. Không deploy từng bài: gom nhiều bài đã duyệt, chỉ deploy khi người dùng bảo (người dùng chọn). Khi người dùng bảo làm bài tiếp theo thì chuyển luôn bài đó sang chuẩn này, không hỏi lại việc chuyển (người dùng chọn). Không sửa lẻ vài câu làm một bài có hai kiểu viết.

## Dấu câu

- Chỉ dùng dấu toàn chiều: `、` `。` `？` `！` `・` `「」`. Không dùng `,` `.` `?` `!` trong câu Nhật, trừ dấu phẩy hàng nghìn (`{1,200|せんにひゃく}`) và số thập phân.
- Câu hỏi kết thúc bằng `か？`, câu hỏi ngữ điệu cũng có `？` (người dùng chọn). Dấu `？` sau か chỉ để engine lên giọng: trang hiện `か。` (`shownJapanese` trong `src/utils/japanese-display.ts`, người dùng chọn), câu hỏi không có か (`お名前は？`) vẫn hiện `？`. `そうですか。` nghĩa là "ra vậy" thì giữ `。` vì giọng đi xuống. Câu nhắc lại thông tin mới nghe (`{京|きょう}{都|と}ですか。いいですね。`, mẫu `N ですか` ở bài 6) cũng giữ `。` như vậy: thêm danh từ vào `ECHO` trong `spoken-text.test.ts`.
- Ngập ngừng viết `……`, không viết `...`.
- `、` đặt sau trạng ngữ hoặc chủ đề dài, giữa hai mệnh đề, và sau `はい` `いいえ` `じゃ` `ええと` `あのう`. Sau từ chỉ thời gian: chỉ có một cụm thì không chèn (`{毎|まい}{朝|あさ}パンを{食|た}べます。`), từ hai cụm trở lên thì chèn (`きのう、{京|きょう}{都|と}で{写|しゃ}{真|しん}を{撮|と}りました。`), hai từ kanji dính nhau khó đọc thì được chèn (`{月|げつ}{曜|よう}{日|び}、{何|なに}をしますか？`).
- Từ vựng đơn không có `。` ở cuối. Câu chào hoàn chỉnh thì có (`ただいま。`).
- Hai cách viết cùng âm trong một từ vựng ngăn bằng `／`: `{速|はや}い／{早|はや}い`, kèm `reading: 'はやい'` (người dùng chọn).
- `～` và ghi chú `[ ]` chỉ dùng ở pattern, lời giải thích và headword (`{好|す}き [な]`), không đưa vào câu ví dụ.

## Khoảng trắng

- KHÔNG có khoảng trắng giữa các từ trong từ vựng, mẫu câu, ví dụ, mini dialogue, hội thoại, bài đọc, `clozes`, `flashcardSentences` và bài viết câu: `これは{私|わたし}の{本|ほん}です。` (người dùng chọn).
- GIỮ khoảng trắng ở `pattern`, `title` của điểm ngữ pháp và tiếng Nhật trích trong lời giải thích (`N は {何|なん} ですか`), vì ở đó khoảng trắng giúp thấy cấu trúc.
- Giữ khoảng trắng trước `[な]`.

## Furigana và số

- Mỗi kanji một cặp ngoặc: `{学|がく}{生|せい}`. Okurigana và dấu câu nằm ngoài ngoặc. Từ có cách đọc nguyên khối thì gộp: `{今日|きょう}`.
- Trang KHÔNG hiện furigana trên chữ số (người dùng chọn): `{2|に}{階|かい}` chỉ hiện かい trên 階, `{3階|さんがい}` chỉ hiện がい trên 階 (`shownRuby` trong `src/utils/number-ruby.ts`, thêm đơn vị mới vào `UNIT_READINGS`). Ngày có cách đọc nguyên khối (`{1日|ついたち}`) vẫn hiện. Dữ liệu vẫn ghi cách đọc của số để engine đọc đúng.
- Trong dữ liệu, mọi chữ số đều nằm trong ngoặc (người dùng chọn). Đọc bình thường thì tách số và đơn vị: `{2|に}{月|がつ}`, `{1,200|せんにひゃく}{円|えん}`. Số hoặc đơn vị bị biến âm thì gộp: `{4時|よじ}`, `{1分|いっぷん}`, `{20日|はつか}`.
- Số điện thoại đọc từng chữ số nên mỗi chữ số một cặp ngoặc, `0` đọc `ゼロ`: `{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}` (người dùng chọn).
- Số mà web chỉ hiện, không đọc (khối `address`, `number` của khối `list`) để số trần.
- Không có field `tts`: cách đọc lấy từ furigana (`voicevox-tts-pipeline.md`), nên mọi chữ được đọc thành tiếng, cả chữ Latin (`CD`), đều phải có furigana hoặc `speech`. Trang vẫn hiện furigana trên chữ Latin (`{JL|ジェーエル}`), không ẩn như chữ số (người dùng chọn).
- Chạy `node scripts/audit-ruby.mjs` sau khi sửa.

## Khi sửa câu đã đăng

ID flashcard tính từ chữ của từ hoặc câu, đã bỏ furigana và khoảng trắng. Bỏ khoảng trắng hay bọc số không đổi ID. Đổi `か。` thành `か？` hoặc `、` thành `／` thì đổi ID: thêm ID cũ -> mới vào `RENAMED_CARD_IDS` (`src/constants/flashcards/card-ids.ts`).
