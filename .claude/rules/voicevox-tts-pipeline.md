---
description: Chữ gửi cho VOICEVOX khi tạo audio, và cách kiểm tra
paths:
  - 'scripts/voicevox-*'
  - 'src/constants/voicevox*'
  - 'src/utils/voicevox-audio.ts'
  - 'src/utils/ruby-text.ts'
  - 'src/utils/japanese-display.ts'
---

# Chữ gửi cho VOICEVOX

Từ 29/12/2026 VOICEVOX chỉ còn đọc bài luyện nghe và đề thi thử (`pnpm voicevox:audio --level listening` / `--level mock`, người dùng chọn); mọi bài N5, N4, Kanji N5, Kanji N4 và các track kanji do giọng Google đọc (`pnpm google:audio`, `audio.md`). Quy trình dưới đây là của script VOICEVOX; cách đọc lấy từ furigana (`spoken-reading.ts`, `yomigana.ts`) dùng chung cho cả hai.

Gửi KANJI TRƯỚC, kèm dấu câu theo `japanese-punctuation.md` (người dùng chọn 24/12/2026, thay cho ý định gửi toàn hiragana). Engine nhận ra từ nhờ kanji nên đặt trọng âm và tách từ đúng hơn. `scripts/voicevox-audio.ts` đã làm theo cách này.

## Quy trình

1. Lấy chữ hiển thị bằng `rubyPlain` hoặc `parseRubyText` (`src/utils/ruby-text.ts`), rồi đưa qua `spokenJapanese` (`src/utils/japanese-display.ts`) để bỏ khoảng trắng và ghi chú `[ ]`. Không viết regex riêng. Từ vựng đi qua `engineWord` (`src/utils/spoken-reading.ts`): bỏ `〜` và `[ ]`, còn khoảng trắng của bài cũ thì tạm giữ để không phải tạo lại audio đang đúng (bỏ khi chuyển bài sang chuẩn mới).
2. Gửi nguyên kanji và dấu câu. `、` `。` tạo chỗ nghỉ, `？` làm giọng lên cuối câu.
3. **Bắt buộc so cách đọc** (người dùng chọn). So kana engine trả về từ `/audio_query` với cách đọc lấy từ furigana (`sentenceReading`, `wordReading` trong `src/utils/spoken-reading.ts`). Chuỗi này chỉ dùng để so, không phải chữ gửi đi đầu tiên.
   - Khớp: tạo audio từ bản kanji.
   - Lệch, trong câu: chỉ từ có kanji bị đọc sai viết bằng katakana (`お名前はナンですか？`), các từ khác giữ kanji để không lệch trọng âm (`fewestForced`). Không bao giờ viết cả câu bằng katakana: trợ từ `は` thành `ハ` và bị đọc "ha".
   - Cách đọc còn kanji, số hoặc chữ Latin: script không tạo audio mới cho card đó, liệt kê id và kết thúc với mã lỗi 1. Audio đã tạo trước đây vẫn giữ. `--dry-run` cũng liệt kê các card này.
   - Khi so cả câu, `は`/`わ` và `へ`/`え` được coi là như nhau; sau đó `haHeMisread` so riêng trợ từ theo `soundedReading` và in `は / へ read the wrong way?`. Báo nhầm vì một từ kana có `は` / `へ` (`ごはん`) thì thêm từ đó vào `HA_HE_WORDS` (`src/utils/spoken-reading.ts`).
4. Giữ nguyên chữ trợ từ `は` `へ` `を`. Không đổi thành `わ` `え` `お`.
5. Từ có hai cách viết (`／`) đọc theo `reading`, nên chỉ đọc một lần.
6. Không thêm `kuroshiro`: mọi kanji trong dữ liệu đã có furigana.

## Không lưu field `tts`

Người dùng chọn bỏ field `tts` (24/12/2026): nó chỉ lặp lại furigana. Không thêm lại.

- Mọi chữ được đọc thành tiếng phải suy ra được kana từ furigana: số và chữ Latin cũng cần furigana, hoặc `speech` khi đọc khác mặt chữ.
- Furigana sai thì chuỗi so cũng sai theo, nên agent `lesson-qa` phải soát furigana.
- `src/constants/courses/spoken-text.test.ts` kiểm tra việc này ở các bài đã chuyển sang chuẩn mới. Chuyển xong bài nào thì thêm số bài vào `CONVERTED` trong test đó. Bài cũ còn số trần và chữ Latin chưa có furigana.

## Kiểm tra

- `--check-particles` tìm `は` / `へ` bị đọc sai, xét đúng chữ đã gửi cho engine của clip đã có. Clip tìm thấy muốn tạo lại phải xóa dòng của nó trong `voicevox-out/cache.json` trước.
- Số dễ bị đọc sai (`4時`, `1分`): furigana bọc cả số (`{４時|よじ}`) để bước 3 so và ép đúng được.
- `--level mock` không so cách đọc: tự so từng dòng với furigana, từ đọc sai thì viết bằng kana.

## Tên file và nơi lưu

- Tên file là `voicevoxAudioPath(text, voice)`, băm từ chữ mà web truyền cho `speakJapanese`. Đổi chữ hay dấu câu (`か。` thành `か？`, thêm `、`) là đổi tên file, phải tạo và upload audio mới trước khi deploy.
- Audio nằm trên R2, dạng `.m4a`, không nằm trong `public/`.
- Ước lượng số lần ghi R2 và hỏi người dùng trước khi upload (mục Free tiers).
