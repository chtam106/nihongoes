---
description: Dấu câu, khoảng trắng, furigana và số đếm trong dữ liệu bài học JLPT
paths:
  - 'src/constants/courses/**'
---

# Cách viết tiếng Nhật trong bài học

Áp dụng cho mọi chuỗi `RubyText` trong `src/constants/courses/**` (types ở `src/types/course.ts`). Đề thi thử và luyện nghe KHÔNG theo file này: chúng in giống đề thật (có khoảng trắng, câu hỏi kết thúc bằng `か。`), xem `mock-tests.md` và `listening.md`.

**Trạng thái:** đây là chuẩn mới (người dùng chọn 24/12/2026), bài đã chuyển nằm trong danh sách `CONVERTED` của `src/constants/courses/spoken-text.test.ts`, nay gồm mọi bài N5 và N4. Bài soạn mới viết theo chuẩn này. Bài N4 34-50 được chuyển cùng một lượt trước khi so với sách (người dùng chọn 28/12/2026), thay cho cách chuyển TỪNG BÀI MỘT của các bài trước: chuyển trọn bài và thêm số bài vào `CONVERTED` TRƯỚC, xuất trang bài mới rồi mới đưa cho `lesson-qa` soát, đưa hết góp ý cho người dùng xem và chỉ sửa mục người dùng đồng ý (`learner-check.md`), `lesson-qa` xác nhận, người dùng duyệt rồi mới sang bài kế tiếp. Không deploy từng bài: gom nhiều bài đã duyệt, chỉ deploy khi người dùng bảo (người dùng chọn). Khi người dùng bảo làm bài tiếp theo thì chuyển luôn bài đó sang chuẩn này, không hỏi lại việc chuyển (người dùng chọn). Không sửa lẻ vài câu làm một bài có hai kiểu viết.

## Dấu câu

- Chỉ dùng dấu toàn chiều: `、` `。` `？` `！` `・` `「」`. Không dùng `,` `.` `?` `!` trong câu Nhật, trừ dấu phẩy hàng nghìn (`{１,２００|せんにひゃく}`) và số thập phân.
- Câu hỏi kết thúc bằng `か？`, câu hỏi ngữ điệu cũng có `？` (người dùng chọn). Dấu `？` sau か chỉ để engine lên giọng: trang hiện `か。` (`shownJapanese` trong `src/utils/japanese-display.ts`, người dùng chọn), câu hỏi không có か (`お名前は？`) vẫn hiện `？`. `そうですか。` nghĩa là "ra vậy" thì giữ `。` vì giọng đi xuống. Câu nhắc lại thông tin mới nghe (`{京|きょう}{都|と}ですか。いいですね。`, mẫu `N ですか` ở bài 6) cũng giữ `。` như vậy: thêm danh từ vào `ECHO` trong `spoken-text.test.ts`.
- Ngập ngừng viết `……`, không viết `...`.
- `、` đặt sau trạng ngữ hoặc chủ đề dài, giữa hai mệnh đề, và sau `はい` `いいえ` `じゃ` `ええと` `あのう`. Sau từ chỉ thời gian: chỉ có một cụm thì không chèn (`{毎|まい}{朝|あさ}パンを{食|た}べます。`), từ hai cụm trở lên thì chèn (`きのう、{京|きょう}{都|と}で{写|しゃ}{真|しん}を{撮|と}りました。`), hai từ kanji dính nhau khó đọc thì được chèn (`{月|げつ}{曜|よう}{日|び}、{何|なに}をしますか？`).
- Từ vựng đơn không có `。` ở cuối. Câu chào hoàn chỉnh thì có (`ただいま。`).
- Hai cách viết cùng âm trong một từ vựng ngăn bằng `／`: `{速|はや}い／{早|はや}い`, kèm `reading: 'はやい'` (người dùng chọn).
- `〜` và ghi chú `[ ]` chỉ dùng ở pattern, lời giải thích và headword (`{好|す}き [な]`), không đưa vào câu ví dụ.
- Cả project chỉ dùng dấu `〜` (U+301C, dấu chuẩn của tiếng Nhật) cạnh chữ Nhật, không dùng `～` (U+FF5E, dấu mà bộ gõ Windows cho ra), ở từ vựng, mẫu ngữ pháp, lời giải thích, đề thi và chữ trên trang (theo ý người dùng, 30/12/2026): hai dấu nhìn gần như nhau nhưng cho ra hai mã card khác nhau. `src/constants/wave-dash.test.ts` báo lỗi khi có `～`. Dấu đó chỉ còn trong mã card cũ (`card-ids.ts`, `legacy-vocab-words.json`) và trong code bỏ dấu trước khi đọc.
- Câu bỏ lửng kết thúc bằng `……。`, không để trần `……` (từ vựng `ちょっと……` giữ nguyên).
- Viết `いっしょに` bằng kana trong mọi bài của khóa JLPT, không viết `一緒に` (theo ý người dùng, 30/12/2026).

## Khoảng trắng

- KHÔNG có khoảng trắng giữa các từ trong từ vựng, mẫu câu, ví dụ, mini dialogue, hội thoại, bài đọc, `clozes`, `flashcardSentences` và bài viết câu: `これは{私|わたし}の{本|ほん}です。` (người dùng chọn).
- GIỮ khoảng trắng ở `pattern`, `title` của điểm ngữ pháp và tiếng Nhật trích trong lời giải thích (`N は {何|なん} ですか`), vì ở đó khoảng trắng giúp thấy cấu trúc.
- Giữ khoảng trắng trước `[な]`.

## Furigana và số

- Mỗi kanji một cặp ngoặc: `{学|がく}{生|せい}`. Okurigana và dấu câu nằm ngoài ngoặc. Từ có cách đọc nguyên khối thì gộp: `{今日|きょう}`.
- **Số trong tiếng Nhật luôn là chữ số toàn chiều** `０` đến `９` (người dùng chọn), kể cả trong ngoặc furigana, địa chỉ, ngày lễ và tiếng Nhật trích trong lời giải thích: `{６|ろく}{月|がつ}`, `１,６８０円`. Dấu phẩy hàng nghìn giữ nửa chiều. Số trong câu tiếng Việt (`bài 5`, `3 lần`) và ký hiệu mẫu câu (`N1`, `V2`) vẫn nửa chiều. Áp dụng cho cả khóa học, đề thi thử, luyện nghe, luyện trợ từ và Kanji N5.
- Trong dữ liệu, mọi chữ số được đọc thành tiếng đều nằm trong ngoặc (người dùng chọn). Có hai cách viết, chọn theo cách đọc:
  - **Đọc bình thường: tách** số và đơn vị, trang KHÔNG hiện furigana trên số. `{２|に}{月|がつ}`, `{１,２００|せんにひゃく}{円|えん}`.
  - **Đọc đặc biệt hoặc biến âm: gộp** số với đơn vị, trang hiện CẢ cụm. `{２日|ふつか}`, `{４時|よじ}`, `{１人|ひとり}`, `{１０分|じゅっぷん}`. Đơn vị viết bằng kana thì để ngoài: `{１|いっ}か{月|げつ}`, `{４|よっ}つ`.
- KHÔNG viết `３{日|か}`, `３{日|みっか}` hay `{４|よん}{時|じ}`: trang sẽ chỉ hiện か hoặc じ, người học không đoán được cách đọc. Các trường hợp phải gộp:

  | Đơn vị         | Số phải gộp                            |
  | -------------- | -------------------------------------- |
  | 日             | １ đến １０, １４, ２０, ２４          |
  | 時             | ４, ７, ９ (cả １４, １７, １９, ２４) |
  | 月             | ４, ７, ９                             |
  | 人             | １, ２, và số tận cùng ４              |
  | 年             | số dưới 100 tận cùng ４                |
  | 分             | tận cùng ０, １, ３, ４, ６, ８ (ぷん) |
  | 回, 個         | tận cùng ０, １, ６, ８                |
  | 階, 本, 杯, 匹 | tận cùng ０, １, ３, ６, ８            |
  | 週, 歳, 冊     | tận cùng ０, １, ８                    |

  Không gộp: `{２|に}、{３|さん}{日|にち}` (hai, ba ngày) và phân số `４{分|ぶん}の１`. Đề thi thử giữ cách in của đề thật (`３{日|か}`).

- `src/utils/half-width-numbers.test.ts` (chạy cả trên CI) báo lỗi khi số tiếng Nhật còn nửa chiều: số nằm sát chữ Nhật, số cách chữ Nhật một dấu cách, và mọi số trong câu không có tiếng Việt (`〒６５０-００２１`, `（１）から（４）`), vì chỉ xét số nằm sát thì bỏ sót.
- `scripts/audit-ruby.mjs` báo lỗi `split-number` khi quên gộp (bảng `IRREGULAR`). Gặp đơn vị biến âm mới thì thêm vào cả bảng đó và bảng trên. Trang lọc furigana bằng `shownRuby` (`src/utils/number-ruby.ts`).
- Code so chữ, đặt tên file audio hoặc tạo ID từ tiếng Nhật phải đổi số về nửa chiều trước bằng `halfwidthDigits` (`src/utils/japanese-digits.ts`), để đổi độ rộng của số không làm mất audio hay card đã lưu.
- Số điện thoại đọc từng chữ số nên mỗi chữ số một cặp ngoặc, `0` đọc `ゼロ`: `{８|はち}{７|なな}{１|いち}の{６|ろく}{８|はち}{１|いち}{３|さん}` (người dùng chọn).
- Số mà web chỉ hiện, không đọc (khối `address`, `number` của khối `list`) để số trần.
- Không có field `tts`: cách đọc lấy từ furigana (`voicevox-tts-pipeline.md`), nên mọi chữ được đọc thành tiếng, cả chữ Latin (`CD`), đều phải có furigana hoặc `speech`. Trang vẫn hiện furigana trên chữ Latin (`{JL|ジェーエル}`), không ẩn như chữ số (người dùng chọn).
- Chạy `node scripts/audit-ruby.mjs` sau khi sửa.

## Khi sửa câu đã đăng

ID flashcard tính từ chữ của từ hoặc câu, đã bỏ furigana và khoảng trắng. Bỏ khoảng trắng, bọc số hay đổi độ rộng của số không đổi ID. Đổi `か。` thành `か？` hoặc `、` thành `／` thì đổi ID: thêm ID cũ -> mới vào `RENAMED_CARD_IDS` (`src/constants/flashcards/card-ids.ts`).
