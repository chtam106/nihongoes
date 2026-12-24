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

Gửi KANJI TRƯỚC, kèm dấu câu theo `japanese-punctuation.md` (người dùng chọn 24/12/2026, thay cho ý định gửi toàn hiragana). Engine nhận ra từ nhờ kanji nên đặt trọng âm và tách từ đúng hơn. `scripts/voicevox-audio.ts` đã làm theo cách này.

## Quy trình

1. Lấy chữ hiển thị bằng `rubyPlain` hoặc `parseRubyText` (`src/utils/ruby-text.ts`), rồi đưa qua `spokenJapanese` (`src/utils/japanese-display.ts`) để bỏ khoảng trắng và ghi chú `[ ]`. Không viết regex riêng.
2. Gửi nguyên kanji và dấu câu. `、` `。` tạo chỗ nghỉ, `？` làm giọng lên cuối câu.
3. **Bắt buộc so cách đọc** (người dùng chọn). So kana engine trả về từ `/audio_query` với field `tts` của câu hoặc từ đó. `tts` chỉ dùng để so, không phải chữ gửi đi đầu tiên.
   - Khớp: tạo audio từ bản kanji.
   - Lệch: gửi lại, các chữ có furigana viết bằng katakana, phần còn lại giữ nguyên.
   - Thiếu `tts`, hoặc `tts` còn kanji, số, chữ Latin: báo lỗi kèm id của card, không lặng lẽ bỏ qua.
4. Giữ nguyên chữ trợ từ `は` `へ` `を`. Không đổi thành `わ` `え` `お`.
5. Từ có hai cách viết (`／`) đọc theo `reading`, nên chỉ đọc một lần.
6. Không thêm `kuroshiro`: mọi kanji trong dữ liệu đã có furigana.

## Field `tts` trong dữ liệu bài học

**Trạng thái:** người dùng chọn lưu thành field (24/12/2026). Type đã có (`TtsText` trong `src/types/course.ts`), mới chuyển thử N5 bài 4. Script CHƯA đọc field này: nó vẫn tự tính chuỗi so sánh từ furigana (`expected`, `kanaFromRuby`), và bỏ qua câu nó không tính được.

- Có ở mọi mục được đọc thành tiếng: từ vựng, mẫu câu, câu ví dụ, mini dialogue, `flashcardSentences`, hội thoại, bài đọc, khối tham khảo có tiếng Nhật.
- Viết bằng kana, giữ dấu câu và trợ từ như chữ gốc, từ katakana để nguyên, không khoảng trắng, không `[ ]`: `ja: '{4時|よじ}に{来|き}ました。'` thì `tts: 'よじにきました。'`.
- Từ có `／` chỉ ghi một cách đọc. Từ có `speech` thì `tts` bằng `speech`.
- Sửa `ja` hoặc `word` thì sửa `tts` cùng lúc. `src/constants/courses/tts.test.ts` so `tts` với kana lấy từ furigana (`src/utils/tts-text.ts`). Chuyển xong bài nào thì thêm số bài vào `CONVERTED` trong test đó.

## Kiểm tra

- `--check-particles` tìm `は` / `へ` dễ bị đọc sai.
- Số dễ bị đọc sai (`4時`, `1分`): furigana bọc cả số (`{4時|よじ}`) để bước 3 so và ép đúng được.
- `--level mock` không so cách đọc: tự so từng dòng với furigana, từ đọc sai thì viết bằng kana.

## Tên file và nơi lưu

- Tên file là `voicevoxAudioPath(text, voice)`, băm từ chữ mà web truyền cho `speakJapanese`. Đổi chữ hay dấu câu (`か。` thành `か？`, thêm `、`) là đổi tên file, phải tạo và upload audio mới trước khi deploy.
- Audio nằm trên R2, dạng `.m4a`, không nằm trong `public/`.
- Ước lượng số lần ghi R2 và hỏi người dùng trước khi upload (mục Free tiers).
