# Nhật ký tối ưu

- Ghi chép lại mọi lần tối ưu hiệu năng: nguyên nhân gốc, cách sửa, và vì sao cách sửa đó hiệu quả. Mỗi tối ưu mới thêm một mục ở TRÊN CÙNG (mới nhất trước). Giữ số liệu trước/sau và link PR nếu có. Mục mới chỉ viết tiếng Việt, các mục cũ song ngữ giữ nguyên.

Mẫu một mục:

```md
## YYYY-MM-DD - <tiêu đề ngắn> (PR #NNN)

### Nguyên nhân

### Cách sửa

### Vì sao hiệu quả

### Số liệu (trước -> sau)
```

---

## 2026-12-30 - Thẻ nhớ, trang ôn và luyện từ vựng chỉ tải phần dữ liệu của thẻ

### Nguyên nhân

Ba loại trang này cần từ vựng hoặc câu ngữ pháp của mọi bài, nên nhập `courses/index.ts`: cả khóa bằng cả hai ngôn ngữ (363 KB khi nén), gồm cả hội thoại, bài đọc và phần tham khảo mà thẻ không dùng.

### Cách sửa

- Bản build viết sẵn bốn file `/course-cards/{en,vi}-{words,grammar}.json` (`src/app/course-cards/[file]/route.ts`). Trình duyệt chỉ lấy file nó cần qua `use-course-cards.ts`, và quay về dữ liệu cả khóa nếu file không tới.
- Hàm tạo thẻ chuyển sang `flashcards/lesson-cards.ts`, không nhập bài nào. `catalog.ts` chỉ còn cho máy chủ và test.
- `/flashcards` chỉ đếm thẻ theo mã có sẵn trong các collection, không cần dữ liệu bài. Trang ôn kana, kanji và bộ thủ cũng không tải gì thêm.
- Trang luyện từ vựng nhận bài qua prop, và chỉ lấy file từ khi chọn Trắc nghiệm.
- `GrammarCardSync` lấy file ngữ pháp thay cho cả khóa.

### Vì sao hiệu quả

Mỗi lần chỉ tải một ngôn ngữ và một phần của bài, dưới dạng dữ liệu, không phải mã. File đã lấy dùng lại được cho mọi trang.

### Số liệu (trước -> sau)

JavaScript đã nén, bản build production chạy trên máy: luyện từ vựng 886 KB -> 525 KB, `/flashcards` 888 KB -> 526 KB, `/review/vocabulary` 878 KB -> 516 KB.

Cộng thêm file dữ liệu khi trang cần. Tự nén gzip trên máy: từ vựng khoảng 57 KB, ngữ pháp khoảng 137 KB (cỡ thật khi tải từ Vercel chưa đo). `/vocabulary` vẫn nhập cả khóa vì hiện mọi từ và tìm theo cả hai ngôn ngữ.

---

## 2026-12-30 - Trang bài học không còn tải dữ liệu của cả khóa

### Nguyên nhân

`src/constants/courses/index.ts` chứa mọi bài N5 và N4 bằng cả hai ngôn ngữ (khoảng 1,4 MB, 363 KB khi nén). Trang bài học, luyện ngữ pháp, bài đọc và câu viết gọi `getLesson` ở phía trình duyệt nên tải hết, dù chỉ cần một bài. `SaveCardScope` và thẻ từ vựng cũng kéo theo dữ liệu này qua `flashcards/catalog.ts`, còn menu tải cả khóa chỉ để lấy tên bài.

### Cách sửa

- Server page lấy bài rồi truyền xuống qua prop `lesson`.
- Hàm chỉ xét một bài chuyển sang `courses/lesson-helpers.ts`, kiểu và hàm của một card sang `flashcards/card-item.ts`, `useFlashcardResolver` có file riêng.
- Menu đọc tên bài từ `courses/lesson-titles.ts` (9 KB), có test so với dữ liệu bài.

### Vì sao hiệu quả

Dữ liệu của các bài khác ở lại máy chủ. Trình duyệt chỉ nhận một bài, một ngôn ngữ, trong HTML.

### Số liệu (trước -> sau)

JavaScript đã nén của `/n5/lesson-4`, bản build production chạy trên máy: 889 KB -> 504 KB. Luyện ngữ pháp 518 KB, bài đọc 504 KB, câu viết 515 KB (trước đó các trang cùng loại là 850-908 KB). HTML của `/n5/lesson-4` là 78 KB khi nén, không có số trước khi sửa để so.

Chưa giảm ở lần này: luyện từ vựng (886 KB), `/flashcards` (888 KB) và trang ôn (878 KB) vẫn cần dữ liệu của mọi bài (xem mục trên). Trang có link tới các trang này, như trang chủ, vẫn có thể tải trước phần dữ liệu đó ở chế độ nền.

---

## 2026-12-28 - Ô tìm bộ thủ không còn khựng khi gõ (PR #933)

### Nguyên nhân

Chữ trong ô tìm là state của cả trang `/kanji/radicals`. Mỗi phím gõ lọc lại 214 bộ rồi vẽ lại mọi thẻ còn hiện, nên chữ vừa gõ phải chờ cả danh sách vẽ xong mới hiện.

### Cách sửa

- `RadicalSearchField` giữ chữ của riêng nó và chỉ báo cho trang sau khi ngừng gõ 200ms (`SEARCH_DELAY_MS`).
- `RadicalCard` được `memo`, và danh sách kết quả đọc từ khóa qua `useDeferredValue`.

### Vì sao hiệu quả

Khi đang gõ chỉ có ô tìm được vẽ lại. Danh sách chỉ lọc một lần cho cả từ, và việc vẽ một danh sách dài không chặn phím tiếp theo.

### Số liệu (trước -> sau)

Thời gian từ lúc bấm phím tới lúc màn hình vẽ lại, gõ "nuoc" rồi xóa hết, 1280px, CPU chậm 4 lần:

- Trước (production): 2448, 256, 80, 48, 56, 168, 1624, 1776 ms.
- Sau (bản dev, chậm hơn production): 56, 32, 192, 32, 24, 24, 32, 24 ms.

---

## 2026-12-23 - Preload the mock test's listening tape from the first paper

### Cause / Nguyên nhân

- **EN:** The clips of the listening tape were requested only when the listening paper (the third) mounted, so on a slow network the tape could wait on downloads while that paper's clock was already running.
- **VI:** Clip của băng nghe chỉ được tải khi phần nghe (phần thứ ba) hiện ra, nên mạng chậm thì băng có thể phải chờ tải trong khi đồng hồ của phần đó đã chạy.

### Fix / Cách sửa

- **EN:** `usePreloadListening(test)` runs in `MockTestPage` and preloads every tape line as soon as the test opens.
- **VI:** `usePreloadListening(test)` chạy trong `MockTestPage`, tải sẵn mọi câu của băng ngay khi mở đề.

### Why it works / Vì sao hiệu quả

- **EN:** The two papers before it leave up to 60 minutes for the download. Each clip is still requested once per session, so the listening paper reuses what is in the browser cache.
- **VI:** Hai phần trước đó cho tối đa 60 phút để tải. Mỗi clip vẫn chỉ được yêu cầu một lần trong phiên, nên phần nghe dùng lại clip đã có trong bộ nhớ đệm của trình duyệt.

### Metrics / Số liệu (before -> after)

- **EN:** N5 test 2, clips requested 8 s after opening the test (paper 1): 0 -> 174 of 174.
- **VI:** Đề N5 số 2, số clip đã yêu cầu sau 8 giây mở đề (phần 1): 0 -> 174 trên 174.

---

## 2026-12-21 - Preload VOICEVOX audio clips when elements enter the viewport

### Cause / Nguyên nhân

- **EN:** VOICEVOX clips were fetched only when the user clicked/tapped a speak control or flipped a flashcard with auto-speak on, adding a network wait before playback started. The grammar cloze page (`grammar-page.tsx`) also wired unused speech handlers that were unreachable in practice because the quiz auto-advances 300 ms after a correct answer.
- **VI:** Clip VOICEVOX trước đây chỉ được tải khi người dùng bấm nghe hoặc lật flashcard có bật tự đọc, gây độ trễ mạng trước khi âm thanh phát. Trang bài tập ngữ pháp (`grammar-page.tsx`) cũng gắn handler đọc nhưng thực tế gần như không bấm kịp vì quiz tự chuyển câu sau 300 ms.

### Fix / Cách sửa

- **EN:**
  - Added `preloadVoicevoxAudio(text, voice)` in `src/utils/voicevox-audio.ts` using `new Audio()` (`preload = 'auto'`, `load()`) so no CORS headers are required.
  - Added a shared `requestedPaths` `Set` across both preloads and plays (plus `missingPaths`) so each `v{speaker}/{hash}.m4a` clip is requested at most once per session. Failed preloads are recorded in `missingPaths`; the voice 30 fallback is not preloaded to avoid doubling requests.
  - Added `usePreloadJapaneseAudio` in `src/utils/speech.ts` backed by a single shared `IntersectionObserver` (`WeakMap<Element, () => void>`) and wired it into `SpeakButton` (including flashcards before flipping), `SpeakableSurface`, and `SpeakableTableText`. Re-observes when `text`, active voice, or `allowTts` changes.
  - Removed the unreachable speech wiring from `grammar-page.tsx`.
- **VI:**
  - Thêm `preloadVoicevoxAudio(text, voice)` trong `src/utils/voicevox-audio.ts` dùng `new Audio()` (`preload = 'auto'`, `load()`), không cần header CORS.
  - Dùng chung `requestedPaths` (`Set`) cho cả preload lẫn play (kết hợp `missingPaths`) để mỗi clip `v{speaker}/{hash}.m4a` chỉ tải tối đa 1 lần trong phiên. Clip lỗi được ghi vào `missingPaths`; không preload bản fallback voice 30 để tránh gấp đôi request.
  - Thêm `usePreloadJapaneseAudio` trong `src/utils/speech.ts` dùng 1 `IntersectionObserver` duy nhất (`WeakMap<Element, () => void>`) và gắn vào `SpeakButton` (gồm cả nút loa cố định trên flashcard khi chưa lật mặt), `SpeakableSurface`, và `SpeakableTableText`. Tự quan sát lại khi `text`, giọng đọc hoặc `allowTts` thay đổi.
  - Gỡ phần gắn audio không dùng đến trong `grammar-page.tsx`.

### Why it works / Vì sao hiệu quả

- **EN:** On production (R2), clips are served with `Cache-Control: public, max-age=31536000, immutable`, so warming them when their element enters the viewport lets subsequent clicks and flashcard flips play from the browser cache immediately.
- **VI:** Trên production (R2), clip có header `Cache-Control: public, max-age=31536000, immutable`, nên việc tải trước khi element vào viewport giúp các lần bấm nghe hoặc lật flashcard sau đó phát ngay từ cache trình duyệt.

### Metrics / Số liệu (before -> after)

- **EN:** Not measured yet (no deploy/Lighthouse run yet). Trade-off: increases Cloudflare R2 Class B reads (free tier: 10M/month) when learners scroll past items without playing them. Note: local dev (`scripts/voicevox-serve.mjs`) serves `Cache-Control: no-cache`, so browsers may revalidate locally.
- **VI:** Chưa đo số liệu thực tế (chưa deploy/chạy Lighthouse). Đánh đổi: tăng lượt đọc Class B trên Cloudflare R2 (hạn mức miễn phí: 10M/tháng) khi người dùng cuộn qua mà không bấm nghe. Lưu ý: server local (`scripts/voicevox-serve.mjs`) đang trả `Cache-Control: no-cache` nên trình duyệt có thể re-validate khi test local.

---

## 2026-07-20 - Preload the primary Latin UI font (PR #169)

### Cause / Nguyên nhân

- **EN:** Lighthouse's critical request chain ended on the basic-latin Noto Sans UI subset (`noto-sans-latin-wght-normal.woff2`, ~35 KiB) at ~655 ms. The `@font-face` lived in a bundled CSS chunk, so the browser only discovered the font URL AFTER the CSS had downloaded and parsed: a deep `HTML -> CSS -> font` chain.
- **VI:** Chuỗi request tới hạn của Lighthouse kết thúc ở subset latin cơ bản của Noto Sans (`noto-sans-latin-wght-normal.woff2`, ~35 KiB) tại ~655 ms. Khai báo `@font-face` nằm trong CSS chunk đã bundle, nên trình duyệt chỉ biết URL font SAU KHI tải và parse xong CSS: một chuỗi sâu `HTML -> CSS -> font`.

### Fix / Cách sửa

- **EN:** Serve that one primary subset from a stable public URL (`public/fonts/noto-sans-latin.woff2`) instead of a hashed bundler asset, then `<link rel="preload" as="font" crossorigin>` it in the document `<head>`. `font-display: swap` stays, and the `latin-ext` / `vietnamese` subsets keep their `unicode-range` so nothing extra is fetched.
- **VI:** Phục vụ subset chính đó từ URL công khai ổn định (`public/fonts/noto-sans-latin.woff2`) thay cho asset bị bundler băm tên, rồi `<link rel="preload" as="font" crossorigin>` nó trong `<head>`. `font-display: swap` giữ nguyên, và 2 subset `latin-ext` / `vietnamese` vẫn giữ `unicode-range` nên không tải dư.

### Why it works / Vì sao hiệu quả

- **EN:** The preload is in the initial HTML, so the font starts downloading in parallel with the CSS (right after HTML, ~180 ms) instead of chained after CSS parse (~420 ms). That flattens the critical chain and lets the real font swap in sooner (less fallback-font flash). A stable public URL is required because a hashed asset URL cannot be hard-coded in a preload link.
- **VI:** Preload nằm trong HTML ban đầu nên font bắt đầu tải song song với CSS (ngay sau HTML, ~180 ms) thay vì xếp hàng sau khi parse CSS (~420 ms). Điều này làm phẳng chuỗi tới hạn và để font thật hiện sớm hơn (bớt nhấp nháy font dự phòng). Cần URL công khai ổn định vì URL asset băm tên không thể hard-code vào link preload.

### Metrics / Số liệu

- **EN:** Critical-path tail was ~655 ms with the font chained after CSS. After: the font is a first-level request (parallel with CSS); exact score needs a Lighthouse run on the deploy.
- **VI:** Đuôi critical-path ~655 ms khi font xếp sau CSS. Sau khi sửa: font là request cấp 1 (song song với CSS); số điểm chính xác cần chạy Lighthouse trên bản deploy.

---

## 2026-07-20 - Keep the kanji dataset server-only (PR #168)

### Cause / Nguyên nhân

- **EN:** The ~2 MB kanji lesson data (`src/constants/kanji/lessons.ts`) was shipped in the client bundle on EVERY page. The global nav drawer (`nav-items.ts`) imported `kanjiTracks`, and the quiz / writing / radicals client views called `getKanjiLesson` / `kanjiTracks` directly, so the whole dataset was pulled into a shared client chunk.
- **VI:** Bộ dữ liệu bài học kanji ~2 MB (`src/constants/kanji/lessons.ts`) bị nạp vào client bundle trên MỌI trang. Drawer điều hướng toàn cục (`nav-items.ts`) import `kanjiTracks`, còn các view client quiz / writing / radicals gọi thẳng `getKanjiLesson` / `kanjiTracks`, nên cả dataset bị kéo vào một client chunk dùng chung.

### Fix / Cách sửa

- **EN:** Split the kanji data by concern:
  - `kanji/track-meta.ts` (light, client-safe): `KANJI_TRACK_META` with slug/name/intro only, NO lessons. The nav drawer maps this.
  - `kanji/tracks.ts` (heavy, server-only): `kanjiTracks`, getters, `KANJI_SITEMAP_PATHS`, `computeRadicalUsage` - imports `lessons.ts`. Only server code imports it.
  - `kanji/index.ts` (light): paths, radicals, `formatKanjiMeaning`, types; no longer imports `lessons.ts`.
  - Quiz/writing server pages fetch the lesson and pass `trackSlug`/`trackName`/`lesson` as props; the radicals server page computes `usage` and passes it. Client views drop `useParams` + the getters.
- **VI:** Tách dữ liệu kanji theo mối quan tâm:
  - `kanji/track-meta.ts` (nhẹ, an toàn cho client): `KANJI_TRACK_META` chỉ có slug/name/intro, KHÔNG kèm lessons. Drawer dùng cái này.
  - `kanji/tracks.ts` (nặng, chỉ server): `kanjiTracks`, getters, `KANJI_SITEMAP_PATHS`, `computeRadicalUsage` - import `lessons.ts`. Chỉ code server import.
  - `kanji/index.ts` (nhẹ): paths, radicals, `formatKanjiMeaning`, types; không còn import `lessons.ts`.
  - Quiz/writing server page lấy lesson và truyền `trackSlug`/`trackName`/`lesson` qua props; radicals server page tính `usage` rồi truyền xuống. View client bỏ `useParams` + getters.

### Why it works / Vì sao hiệu quả

- **EN:** The heavy dataset now only lives in the server bundle (used at build time for `generateStaticParams` and server rendering). Each client page receives just the one lesson it needs through the RSC payload (a few KB), so the full dataset never crosses the server/client boundary into a JS chunk. Verified by grepping the built `static/chunks/*.js`: no kanji readings remain.
- **VI:** Dataset nặng giờ chỉ nằm trong server bundle (dùng lúc build cho `generateStaticParams` và render server). Mỗi trang client chỉ nhận đúng một bài qua RSC payload (vài KB), nên cả dataset không bao giờ vượt ranh giới server/client vào một JS chunk. Đã kiểm chứng bằng grep `static/chunks/*.js` sau build: không còn readings kanji.

### Metrics / Số liệu

- **EN:** Total client JS (all `static/chunks/*.js`): raw 3.30 MB -> 2.32 MB (-1.04 MB, -31%); gzip ~930 KB -> ~695 KB (-235 KB). The single kanji-data chunk (1.16 MB raw / 281 KB gzip), previously loaded on every page, is fully removed.
- **VI:** Tổng JS client (mọi `static/chunks/*.js`): raw 3.30 MB -> 2.32 MB (-1.04 MB, -31%); gzip ~930 KB -> ~695 KB (-235 KB). Chunk dữ liệu kanji (1.16 MB raw / 281 KB gzip) từng nạp trên mọi trang đã bị gỡ hoàn toàn.

---

## 2026-07-19 - Lazy-load Sentry Session Replay (PR #166)

### Cause / Nguyên nhân

- **EN:** Sentry Session Replay (rrweb) was initialized eagerly in `instrumentation-client`, adding ~166 KiB (plus ~14 KiB polyfills) of JavaScript to the critical initial bundle even though replay is not needed for first paint.
- **VI:** Sentry Session Replay (rrweb) được khởi tạo ngay trong `instrumentation-client`, thêm ~166 KiB (cùng ~14 KiB polyfill) JavaScript vào bundle khởi tạo tới hạn dù replay không cần cho lần vẽ đầu.

### Fix / Cách sửa

- **EN:** `Sentry.init` registers only `browserTracingIntegration` up front. Replay is attached later via `Sentry.lazyLoadIntegration('replayIntegration')` inside `requestIdleCallback` (with a `setTimeout` fallback), then `getClient()?.addIntegration(...)`.
- **VI:** `Sentry.init` chỉ đăng ký `browserTracingIntegration` từ đầu. Replay được gắn sau qua `Sentry.lazyLoadIntegration('replayIntegration')` trong `requestIdleCallback` (dự phòng `setTimeout`), rồi `getClient()?.addIntegration(...)`.

### Why it works / Vì sao hiệu quả

- **EN:** The replay chunk is fetched off the critical path, after the browser is idle, so it no longer competes with first paint. Error/session replay still works because the integration is added to the live client once loaded.
- **VI:** Chunk replay được tải ngoài critical path, sau khi trình duyệt rảnh, nên không còn tranh chấp với lần vẽ đầu. Replay lỗi/phiên vẫn hoạt động vì integration được thêm vào client đang chạy sau khi tải xong.

### Metrics / Số liệu

- **EN:** Removes ~166 KiB (+ ~14 KiB polyfills) from the initial critical bundle.
- **VI:** Gỡ ~166 KiB (+ ~14 KiB polyfill) khỏi bundle tới hạn ban đầu.
