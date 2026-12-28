# Nhật kí SEO

Nhật kí của agent `seo-optimizer` (`.claude/agents/seo-optimizer.md`): mỗi batch tối đa 50 trang nó xét những trang nào, đề xuất gì, và thay đổi nào đã làm. Cách chạy: `.claude/rules/seo.md`.

- Dữ liệu trang: `pnpm seo:pages` đọc bản build production và ghi vào `tmp/seo/` (`site.json` và `batch-NN.json`).
- Mã đề xuất: `B<batch>-<số>`, ví dụ `B01-03`. Câu hỏi riêng của người dùng (không phải một batch): `Q<câu hỏi>-<số>`, ví dụ `Q01-02`.
- Mức: `PHẢI SỬA`, `NÊN SỬA`, `TÙY CHỌN`. Phạm vi: `trang`, `mẫu trang`, `toàn site`, `đổi rule`.
- Trạng thái: `chờ duyệt` -> `đã duyệt` -> `đã áp dụng`, hoặc `từ chối`, `hoãn` (kèm lý do).

## Tiến độ

| Batch | Trang (đầu .. cuối)                                                           | Ngày xét   | Build                                | Đề xuất | Đã áp dụng |
| ----- | ----------------------------------------------------------------------------- | ---------- | ------------------------------------ | ------- | ---------- |
| 01    | `/` .. `/alphabet` (50 trang)                                                 | 2026-12-27 | `hBF4UiZ4fvq72Py5-WQPW` (2026-12-27) | 15      | 11         |
| 02    | `/alphabet/hiragana` .. `/n5/lesson-16` (50 trang)                            | 2026-12-27 | `58MR9vwGsXgS7CK6BF5F5` (2026-12-27) | 12      | 7          |
| 03    | `/n5/lesson-1/vocabulary` .. `/sentry-test` (15 mẫu trang, 30 trang đại diện) | 2026-12-27 | `CYoruKMoSYndRY7XF5pKz` (2026-12-27) | 14      | 11         |
| 04    | `/kanji-n5` .. `/kanji-n5/unit-20` (42 trang, gom riêng cho Kanji N5)         | 2026-12-28 | `XR3LT7H816XKqrJmqZKsA` (2026-12-28) | 10      | 8          |
| 05    | `/kanji-n4` .. `/kanji-n4/unit-50` (62 trang, gom riêng cho Kanji N4)         | 2026-12-28 | `HgSMNN3pIbnvgEAAl-gmB` (2026-12-28) | 7       | 7          |

## Đề xuất

Mới nhất ở trên. Mẫu một đề xuất:

```md
#### B01-03 · NÊN SỬA · mẫu trang · chờ duyệt

- **Trang:** `/n5/lesson-1` và 49 trang cùng mẫu (cả `/vi`)
- **Cho:** tìm kiếm / AI / cả hai
- **Vấn đề:** ...
- **Đang là:** ...
- **Nên là:** ... (câu chữ thì đủ `vi` và `en`)
- **File:** `src/i18n/seo-meta.ts`
- **Vì sao:** ... (`CHẮC` / `KHÔNG CHẮC`)
```

### Batch 05 (2026-12-28): `/kanji-n4` .. `/kanji-n4/unit-50` (Kanji N4, 62 trang)

Batch gom riêng cho loạt trang mới Kanji N4, chưa lên production: hub `/kanji-n4` và 30 trang `/kanji-n4/unit-21` .. `unit-50`, mỗi trang hai tiếng. Bài 21 và 22 là bài ôn theo bộ phận (không có chữ mới), Bài 23 dạy từ mới bằng chữ đã học, Bài 24 đến 50 dạy 316 chữ mới.

- Nguồn: `tmp/seo/batch-05.json` (18 trang đầy đủ: hub và các bài 21, 22, 23, 24, 30, 37, 45, 50; `summary` của cả 62 trang; trường `template` ghi `pages: 1` nên không dùng), `tmp/seo/site.json` (2.254 trang, sitemap 818 địa chỉ, không có tiêu đề nào trùng), HTML trong `.next/server/app/` (build `HgSMNN3pIbnvgEAAl-gmB`, 16:32 giờ Việt Nam, từ nhánh `feat/kanji-n4-unit-1`), mã nguồn (`src/i18n/seo-meta.ts`, `src/constants/kanji-n4/index.ts`, `src/i18n/messages/kanji-n4.ts`, `seo.ts`, `home.ts`, `src/features/kanji-n4/`, `src/features/kanji-n5/unit-page.tsx`). Để xét quan hệ với Kanji N5, khóa N4 và trang chủ, tôi đọc phần `<main>` của 9 trang HTML ngoài loạt này (`/`, `/kanji`, `/kanji-n5`, `/kanji-n5/unit-20`, `/n4`, `/n5`, `/n4/lesson-26`, `/n4/lesson-50`, `/n5/lesson-25`). Tôi cũng đã tra một lần trường liên kết của mấy trang đó trong `batch-01.json` và `batch-02.json` trước khi chuyển sang đọc HTML; không dùng gì khác của hai file đó.
- Chưa có số liệu Search Console hay lượt truy cập, nên không đề xuất nào hứa thứ hạng. Không gọi ra mạng, không chạy trình duyệt, không chạy build.
- Phạm vi (người dùng dặn giữa chừng: các bài giống nhau chỉ xét một bài rồi áp dụng cho cả nhóm): trang đại diện là hub `/kanji-n4`, Bài 21 (cho hai bài ôn 21, 22) và Bài 24 (cho Bài 23 đến 50), mỗi trang hai tiếng. Các phép kiểm trên những trang khác ghi dưới đây đã chạy trước lời dặn đó và được giữ lại; `summary` chỉ dùng cho độ dài và trùng lặp của tiêu đề, mô tả. Đề xuất nào sửa ở mẫu thì áp dụng cho cả nhóm, không sửa từng bài.
- Số đề xuất: 0 `PHẢI SỬA`, 4 `NÊN SỬA`, 3 `TÙY CHỌN`. Không có gì chặn việc deploy. Tôi khuyên làm B05-01 đến B05-04 trước khi deploy vì đều nhỏ và sửa đúng lúc trang chưa được lập chỉ mục; B05-05 đến B05-07 làm sau cũng được.
- Mọi câu chữ mới phải qua `kanji-translation-checker` trước khi áp dụng (`kanji-n4.md` theo `kanji-n5.md`). Tên sách chỉ có trong các câu đề nghị cho thẻ tiêu đề và mô tả.

**Những gì đã duyệt ở Batch 04 và tình trạng ở Kanji N4** (kiểm trên HTML của cả 62 trang, trừ dòng ghi khác):

| Batch 04                                          | Kanji N4                                                                                                                                                                                                                                |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B04-01 mô tả riêng từng bài, không quá 160        | Có: 60 mô tả khác nhau, 135 đến 157 ký tự (`vi`), 141 đến 155 (`en`); 27 bài chữ mới mở đầu bằng số chữ và dãy chữ. Test `src/i18n/kanji-n4-meta.test.ts`. Riêng câu của hai bài ôn thiếu chữ `theo` / `following`: B05-01              |
| B04-02 bản dịch của `使い方` có trong HTML        | Có, cả ở bài ôn (dùng chung `UsageSection`): `I use a computer at work.` nằm trong `<main>` của `/kanji-n4/unit-21`, `Mr. Tanaka got engaged.` trong `unit-47`                                                                          |
| B04-03 tiêu đề `Kanji N4 Bài N: ...` rồi tên sách | Có. Cả 60 tiêu đề vượt 60 ký tự (88 đến 109 `vi`, 99 đến 122 `en`) như ở N5; phần `Kanji N4 Bài N: tên bài` dài 41 đến 62 (`vi`) và 43 đến 66 (`en`), 4 tiêu đề có phần này vượt 60: B05-05                                             |
| B04-04 tiêu đề, mô tả hub có số chữ, số bài, sách | Có: `Kanji N4: 316 chữ theo sách Kanji Minna no Nihongo`, mô tả dùng tên đầy đủ `Sơ cấp II` / `Elementary II`, hai con số tính từ dữ liệu (316 = tổng 27 bài chữ mới, đã cộng lại từ 27 mô tả). Chưa nói loạt bài đánh số từ 21: B05-03 |
| B04-05 tên phần nằm trong thẻ tiêu đề             | Có: `h3: Ⅰ. 読み方 Cách đọc`, `h2: ２１ 漢字博士 Tiến sĩ kanji`, `h2: まとめ Bảng bộ phận`. Bài ôn còn tốt hơn: `h2: 21-A Bên trái: con người, bước đi, nước, đất`                                                                      |
| B04-06 bước 1, `bài N của khóa` là liên kết       | Có: Bài 21 đến 25 dẫn tới `/n5/lesson-25`, Bài 26 đến 50 dẫn tới `/n4/lesson-N` (xem trên 9 bài có dữ liệu đầy đủ và trong `unit-page.tsx`)                                                                                             |
| B04-07 câu dẫn hub có con số, thẻ bài là `h2`     | Có: `316 chữ kanji mới trong 30 bài, ...`, 30 thẻ bài là `h2`                                                                                                                                                                           |
| B04-10 tên sách chỉ trong thẻ meta                | Có: không trang nào trong 62 trang có chữ `Minna` trong `<main>`; `BreadcrumbList` là `Kanji N4` -> `Bài 21: ...`. Nhưng dòng rule trong `seo.md` chỉ viết cho Kanji N5: B05-04                                                         |
| B03-10 `BreadcrumbList` có số bài                 | Có ở cả 9 bài có dữ liệu đầy đủ                                                                                                                                                                                                         |

Đã kiểm và đạt:

- **Trên 18 trang có dữ liệu đầy đủ:** có trong sitemap, `index, follow, max-image-preview:large`, canonical trỏ về chính trang, `hreflang` đủ `en` / `vi` / `x-default` và khớp hai chiều, `html lang` đúng, `og:title` / `og:description` / `og:url` đúng trang, `og:locale` đúng tiếng, `twitter:card` là `summary_large_image`. 44 trang còn lại dùng cùng một hàm (`getSeoMetadata`) và cùng danh sách sitemap (`KANJI_N4_SITEMAP_PATHS`), nên tôi coi là giống (`CHẮC` theo mã nguồn, chưa mở thẻ của từng trang).
- **Trên cả 62 trang (đọc HTML):** mỗi trang một `h1`, không tiêu đề hay mô tả nào trùng, không có thẻ `<img>` (hình là SVG, bảng thứ tự nét có `role="img"` kèm `aria-label`, ví dụ `Stroke order of 試, 13 strokes`), trang `vi` không còn chữ `Unit`, trang `en` không có chữ tiếng Việt, HTML 224 đến 642 KB (nặng nhất là `/vi/kanji-n4/unit-22`), dưới mốc 2 MB.
- **Nội dung trong HTML:** 1.963 đến 4.382 từ (`en`), 2.115 đến 4.589 từ (`vi`) mỗi bài; dài nhất là hai bài ôn. Bảng `まとめ` của bài ôn là `<table>` thật có `<th scope>` (bộ phận, ý nghĩa, các chữ có bộ phận đó): đúng dạng máy trích được.
- **Trang chủ và menu:** trang chủ có thẻ `Kanji N4` trong nội dung chính (`/kanji-n4` nằm trong `<main>` của `/` và `/vi`), menu có nhóm Kanji N4 với 30 bài.

Ghi nhận, chưa thành đề xuất:

- **JSON-LD của hub và `LearningResource` của bài:** như B04-09 (đang `hoãn`), nay thêm 62 trang cùng tình trạng. Không có bằng chứng mới.
- **Chữ của liên kết bài trước, bài sau** (`Bài 22` / `Unit 22`, không có tên bài): như B02-09 (đang `hoãn`).
- **`llms.txt` và `robots.txt` cho crawler của AI:** B01-14 và B01-05 đang `hoãn`. Nếu sau này làm `llms.txt` thì ghi cả `/kanji-n5` và `/kanji-n4`.
- **Tiêu đề hub của N5 và N4** chỉ khác nhau ở `N5` / `N4` và con số; tên sách trong tiêu đề không có `Sơ cấp II`. Thêm vào thì tiêu đề `en` dài 87 ký tự và phần bị cắt chính là `II Kanji Book`, nên tôi không đề nghị: mô tả đã có tên đầy đủ.
- **Thẻ Kanji N4 trên trang chủ** (`Học tiếp sau Kanji N5, bắt đầu bằng bài ôn các chữ đã học.`) không có con số 316. Thẻ Kanji N5 bên cạnh cũng không có số, nên giữ cho đều.
- **`Ôn kanji N5` / `N5 kanji review`** trong tên Bài 21, 22: `kanji N5` ở đây là các chữ của loạt Kanji N5 trên site, không phải danh sách của kỳ thi (cùng ý với điểm 3 của B04-04). Câu trên trang đã nói rõ (`Các chữ đã học ở Kanji N5`), nên chỉ sửa ở mô tả (B05-01).
- **Bài 24 và 25 ghi `Học sau bài 25 của khóa N5`** dù thuộc Kanji N4: đúng với dữ liệu (`afterLesson: 25`) và `kanji-n4.md` (từ Bài 26 số bài mới trùng bài của khóa N4). Không phải việc SEO.

#### B05-01 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji-n4/unit-21`, `/kanji-n4/unit-22` (4 trang với `/vi`), và mọi bài ôn thêm sau này
- **Cho:** tìm kiếm
- **Vấn đề:** mô tả của hai bài ôn là câu duy nhất trong 60 mô tả không có chữ `theo` / `following` trước tên sách. `Ôn kanji N5 theo 35 bộ phận, bài 21 của sách Kanji Minna no Nihongo.` đọc thành "đây là bài 21 của sách", đúng kiểu câu `seo.md` dặn tránh (`Say theo / following, never wording that makes the site look like the publisher's`). 58 mô tả còn lại đều viết `theo bài N của sách Kanji ...` / `following the ... Kanji book, Unit N`. Thêm nữa, `the N5 kanji` nghe như danh sách chính thức của kỳ thi (đã nêu ở điểm 3 của B04-04), trong khi bài ôn các chữ của loạt Kanji N5 trên site.
- **Đang là:** (`kanjiN4.unitMetaReview`)
  - `vi`: `Ôn kanji N5 theo 35 bộ phận, bài 21 của sách Kanji Minna no Nihongo. Có từ, câu ví dụ và bài kiểm tra. Học sau bài 25 của khóa JLPT N5.` (135)
  - `en`: `Review the N5 kanji by 35 parts they share, Unit 21 of the Minna no Nihongo Kanji book. Words, sentences and a quiz. Study after JLPT N5 Lesson 25.` (147)
- **Nên là:** (chỉ đổi thẻ mô tả và `og:description`, `twitter:description` sinh từ nó)
  - Mẫu `vi`: `Ôn các chữ của Kanji N5 qua {count} bộ phận, theo bài {number} của sách Kanji Minna no Nihongo. Có từ, câu ví dụ và bài kiểm tra.`
  - Mẫu `en`: `Review the kanji of Kanji N5 by {count} shared parts, following the Minna no Nihongo Kanji book, Unit {number}. Words, sentences and a quiz.`
  - Bài 22 kèm câu `Học sau ...`: `vi` 151 ký tự, `en` 160 ký tự (vừa đúng mốc; Bài 21 cùng độ dài). Nếu bản `en` vượt 160 ở một bài ôn sau này thì `kanjiN4Description` tự bỏ câu cuối, như đang làm.
  - `qua` thay cho `theo` thứ nhất để câu `vi` không có hai chữ `theo` liền nhau.
- **File:** `src/i18n/messages/kanji-n4.ts` (`unitMetaReview`)
- **Làm trước khi deploy:** nên, vì chỉ đổi một khóa và trang chưa được lập chỉ mục.
- **Vì sao:** một cách nói về sách trên cả 100 trang Kanji N5 và N4, và không câu nào làm trang trông như của nhà xuất bản. (`CHẮC` về hiện trạng và số ký tự, `KHÔNG CHẮC` về tác động tới lượt bấm)

#### B05-02 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji-n4`, `/kanji-n4/unit-21`, `/kanji-n5`, `/kanji-n5/unit-20` (8 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** Kanji N4 nói là học tiếp sau Kanji N5, nhưng trong nội dung chính không có liên kết nào nối hai loạt bài, ở cả hai chiều. Hai loạt chỉ gặp nhau ở menu và ở hai thẻ cạnh nhau trên trang chủ. Người học xong Bài 20 không có nút sang Bài 21; crawler không được nói Bài 21 là bài kế tiếp của Bài 20.
- **Đang là:** (đọc `<main>` của HTML đã build)
  - `/kanji-n5/unit-20`: liên kết trong nội dung là `/kanji-n5`, `/n5/lesson-25`, `/kanji-n5/unit-19`. Không có bài sau.
  - `/kanji-n4/unit-21`: `/kanji-n4`, `/n5/lesson-25`, `/kanji-n4/unit-22`. Không có bài trước.
  - `/kanji-n4`: 30 liên kết tới 30 bài; cụm `Kanji N5` trong câu dẫn (`học tiếp sau Kanji N5`) là chữ thường.
  - `/kanji-n5`: 20 liên kết tới 20 bài; không nhắc Kanji N4.
- **Nên là:**
  - `LessonPager` nối hai loạt: ở `/kanji-n5/unit-20` nút bài sau là `Kanji N4: Bài 21` / `Kanji N4: Unit 21` tới `/kanji-n4/unit-21`; ở `/kanji-n4/unit-21` nút bài trước là `Kanji N5: Bài 20` / `Kanji N5: Unit 20` tới `/kanji-n5/unit-20`. Có tên loạt bài trong chữ của nút để người học biết mình sang loạt khác.
  - Hub `/kanji-n4`: cụm `Kanji N5` trong câu dẫn là liên kết tới `/kanji-n5` (chữ không đổi; `kanjiN4.intro` thêm thẻ `<link>` như `afterLesson`).
  - Hub `/kanji-n5`: sau danh sách 20 bài, một `LinkRow` tới `/kanji-n4`: `Kanji N4: 316 chữ mới, Bài 21 đến 50` / `Kanji N4: 316 new kanji, Units 21 to 50` (con số lấy từ `KANJI_N4_KANJI_COUNT` và `kanjiN4Units`).
- **File:** `src/features/kanji-n5/unit-page.tsx`, `src/features/kanji-n4/unit-page.tsx` (`LessonPager`), `src/features/kanji-n4/hub.tsx`, `src/features/kanji-n5/hub.tsx`, `src/i18n/messages/kanji-n4.ts`, `src/i18n/messages/kanji-n5.ts`
- **Làm trước khi deploy:** nên. Hai chỗ sửa nằm ở trang Kanji N5 đang chạy trên production, nên xem lại giao diện của hai trang đó (`pnpm kanji-n5:ui`).
- **Vì sao:** liên kết trong nội dung là cách máy biết hai loạt bài là một lộ trình liền nhau, và là đường đi tự nhiên của người học từ chữ 220 sang chữ 221. Không thêm thời gian build. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích đo được)

#### B05-03 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/kanji-n4` (2 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** hub không nói hai điều người mới tới (và AI) cần để hiểu loạt bài. (1) Bài đầu tiên là Bài 21, không phải Bài 1: mô tả và câu dẫn chỉ ghi `30 bài`, người đọc đoạn trích không biết số bài chạy từ 21 đến 50, trong khi người học sách tìm theo đúng số đó (`kanji minna no nihongo bài 30`, `KHÔNG CHẮC` về cách gõ). (2) `316 chữ trong 30 bài` không cho biết ba bài đầu không có chữ mới; đọc riêng câu này thì hiểu thành 30 bài chia nhau 316 chữ. Mô tả meta còn thiếu chữ `mới` mà câu dẫn trên trang có.
- **Đang là:**
  - Mô tả: `Kanji N4: 316 chữ trong 30 bài, theo từng bài của sách Kanji Minna no Nihongo Sơ cấp II. Có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra.` (140) / `Kanji N4: 316 kanji in 30 units, following the Minna no Nihongo Elementary II Kanji book. Readings, stroke order, example sentences and a quiz.` (143)
  - Câu dẫn dưới `h1`: `316 chữ kanji mới trong 30 bài, học tiếp sau Kanji N5 qua những từ và mẫu câu trong khóa JLPT.` / `316 new kanji in 30 units, following Kanji N5, learned through words and sentence patterns from the JLPT courses.`
- **Nên là:**
  - Mô tả `vi`: `Kanji N4: 316 chữ mới trong 30 bài (Bài 21 đến 50), theo từng bài của sách Kanji Minna no Nihongo Sơ cấp II. Có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra.` (160)
  - Mô tả `en`: `Kanji N4: 316 new kanji in 30 units (Units 21 to 50), following the Minna no Nihongo Elementary II Kanji book. Readings, stroke order, sentences and a quiz.` (156)
  - Câu dẫn `vi`: `316 chữ kanji mới trong 30 bài (Bài 21 đến 50), học tiếp sau Kanji N5 qua những từ và mẫu câu trong khóa JLPT. Bài 21 đến 23 không có chữ mới: ôn lại chữ đã học và thêm từ mới.`
  - Câu dẫn `en`: `316 new kanji in 30 units (Units 21 to 50), continuing from Kanji N5 through words and sentence patterns from the JLPT courses. Units 21 to 23 have no new kanji: they review the kanji you know and add new words.`
  - Số bài đầu, bài cuối lấy từ `kanjiN4Units` (tham số `{first}`, `{last}`), không viết cứng. `continuing from` thay `following` ở câu dẫn `en`: trên các trang này `following` đã dành cho "theo sách".
  - Tiêu đề hub giữ nguyên.
- **File:** `src/i18n/messages/seo.ts` (`kanjiN4.description`), `src/i18n/messages/kanji-n4.ts` (`intro`), `src/i18n/seo-meta.ts` (`getKanjiN4PageSeo`), `src/features/kanji-n4/hub.tsx`, `src/i18n/kanji-n4-meta.test.ts` (mô tả `vi` vừa đúng 160)
- **Làm trước khi deploy:** nên làm phần mô tả; câu dẫn thứ hai là thêm một câu lên trang, người dùng quyết.
- **Vì sao:** câu mở đầu của hub là câu AI dùng để nói loạt bài này là gì; nó nên tự trả lời "bắt đầu từ bài nào, bài nào không có chữ mới". Mọi con số đều kiểm được từ dữ liệu: 30 bài, số 21 đến 50, 27 bài chữ mới cộng lại đúng 316. (`CHẮC` về hiện trạng và số đếm, `KHÔNG CHẮC` về lợi ích)

#### B05-04 · NÊN SỬA · đổi rule · đã áp dụng

- **Trang:** rule `.claude/rules/seo.md`, `navigation.md`, `kanji-n4.md` (áp cho 62 trang Kanji N4)
- **Cho:** cả hai
- **Vấn đề:** B04-10 đã thành một dòng trong `seo.md`, nhưng dòng đó chỉ viết cho Kanji N5 (`Kanji N5 follows the kanji book...`, tên `Sơ cấp I`, khóa `kanjiN5.unitMeta*`, test `kanji-n5-meta.test.ts`). Kanji N4 làm đúng theo nó trong mã, nhưng không rule nào ghi: tên sách của N4 là gì, bài ôn và bài từ mới có mô tả riêng, số bài bắt đầu từ 21. `navigation.md` còn ghi phần Kanji của trang chủ `ends with a Kanji N5 card` và danh sách sitemap không có Kanji N4. Đây là bổ sung, không đổi lựa chọn nào của người dùng.
- **Đang là:** `seo.md` không có chữ `Kanji N4`; `kanji-n4.md` không nói gì về thẻ meta; `navigation.md` chưa nhắc `/kanji-n4`
- **Nên là:** (rule viết bằng tiếng Anh như các dòng hiện có)
  - `seo.md`, ngay sau dòng Kanji N5: `Kanji N4 (Units 21 to 50) follows the second kanji book of the series the same way and under the same rule: sách Kanji Minna no Nihongo Sơ cấp II / the Minna no Nihongo Elementary II Kanji book on the hub, the short name on a unit page, meta tags only. Texts: kanjiN4.unitMeta* and seo.kanjiN4, put together by kanjiN4Description (src/constants/kanji-n4/index.ts): a unit of new kanji lists them (unitMeta), a unit of new words with known kanji and a review unit have their own sentence (unitMetaKnown, unitMetaReview), each with theo / following before the book. The count on the hub is the new kanji only (KANJI_N4_KANJI_COUNT). Test: src/i18n/kanji-n4-meta.test.ts.`
  - `navigation.md`: `the Kanji section ends with a Kanji N5 card and a Kanji N4 card`; thêm `Kanji N4` vào danh sách của `PAGE_PATHS` và thứ tự menu.
  - `kanji-n4.md`: một dòng trỏ sang `seo.md` cho thẻ meta.
  - `.claude/agents/seo-optimizer.md` không cần sửa.
- **File:** `.claude/rules/seo.md`, `.claude/rules/navigation.md`, `.claude/rules/kanji-n4.md`
- **Làm trước khi deploy:** cùng lúc với deploy (chỉ là tài liệu).
- **Vì sao:** lần sau thêm bài ôn hay đổi tên sách, người sửa đọc rule sẽ biết N4 có ba mẫu mô tả và phải giữ `theo` / `following`; lỗi ở B05-01 là đúng loại lỗi dòng rule này ngăn được. (`CHẮC` về hiện trạng)

#### B05-05 · TÙY CHỌN · mẫu trang · đã áp dụng

- **Trang:** `/kanji-n4/unit-21`, `unit-22`, `unit-26`, `unit-49` (8 trang với `/vi`), cùng thẻ của các bài đó trên hub, menu, `h1`
- **Cho:** tìm kiếm
- **Vấn đề:** (1) Ở 4 tiêu đề, phần `Kanji N4 Bài N: tên bài` tự nó đã vượt 60 ký tự, nên tên bài bị cắt giữa chừng trong kết quả tìm kiếm (56 tiêu đề còn lại chỉ bị cắt ở tên sách và tên site, đúng ý B04-03). (2) Tiêu đề `en` của hai bài ôn có hai dấu hai chấm liền nhau và hai tên cấp cạnh nhau: `Kanji N4 Unit 21: N5 kanji review: left and right parts`.
- **Đang là:**
  - Bài 22: `Kanji N4 Bài 22: Ôn kanji N5 theo phần trên, dưới và bao quanh` (62) / `Kanji N4 Unit 22: N5 kanji review: top, bottom and frame parts` (62)
  - Bài 26 `en`: `Kanji N4 Unit 26: Meetings, the city hall and things to throw away` (66)
  - Bài 49 `en`: `Kanji N4 Unit 49: Respectful words, business trips and moving` (61)
- **Nên là:** tên bài là nội dung (`h1`, thẻ trên hub, menu), nên đây là gợi ý để `kanji-translation-checker` và người dùng quyết, không phải câu chốt:
  - Bài 26 `en`: `Meetings, city hall and things to throw away` (phần đầu tiêu đề còn 62) hoặc ngắn hơn nữa theo ý người duyệt
  - Bài 49 `en`: `Honorifics, business trips and moving` (55), nếu `Honorifics` hợp với cách gọi kính ngữ ở bài học N4 số 49
  - Bài 22 `en`: `N5 kanji review: top, bottom and frames` (57)
  - Hai dấu hai chấm: chỉ sửa trong thẻ tiêu đề bằng cách nối tên loạt và số bài với tên bài ôn bằng gạch ngang, ví dụ `Kanji N4 Unit 21 - N5 kanji review: left and right parts`; `h1` không đổi.
- **File:** `src/constants/kanji-n4/index.ts` (`title` của các bài), `src/i18n/messages/kanji-n4.ts` (`unitMetaTitle` nếu sửa dấu)
- **Làm trước khi deploy:** không cần.
- **Vì sao:** chỉ 4 trên 60 tiêu đề bị ảnh hưởng và phần bị cắt là vài chữ cuối của tên bài, nên tác động nhỏ. (`CHẮC` về số ký tự, `KHÔNG CHẮC` về chỗ Google cắt tiêu đề; tôi chưa đối chiếu các tên gợi ý với nội dung bài)

#### B05-06 · TÙY CHỌN · mẫu trang · đã áp dụng (chỉ khóa N4, mức đủ; `/n5/lesson-25` để cùng B04-06 bước 2)

- **Trang:** `/n4`, `/n4/lesson-26` .. `/n4/lesson-50`, `/n5/lesson-25` (54 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** xem B04-06 bước 2 (đang `hoãn`): cùng lỗi, thêm trang mới. Mỗi bài Kanji N4 dẫn tới bài học của khóa (`/n4/lesson-30`), nhưng chiều ngược lại không có: `<main>` của `/n4`, `/n4/lesson-26`, `/n4/lesson-50` và `/n5/lesson-25` không có liên kết nào tới `/kanji-n4`.
- **Đang là:** `/n4/lesson-26`: liên kết trong nội dung là `/n4`, ba trang luyện tập, `/n4/lesson-27`
- **Nên là:** điểm mới so với B04-06: từ Bài 26, số bài kanji trùng số bài học, nên không cần danh sách sinh từ `afterLesson`, mỗi bài học N4 có đúng một bài kanji đi kèm. Hai mức, người dùng chọn vì đều thêm một dòng lên trang:
  - Mức nhẹ: một `LinkRow` trên `/n4` tới `/kanji-n4` (`Kanji N4: 316 chữ mới, học kèm từng bài` / `Kanji N4: 316 new kanji, one unit for each lesson`), và một dòng tương tự trên `/n5` tới `/kanji-n5`.
  - Mức đủ: cuối mỗi trang bài học N4 một `LinkRow` tới bài kanji cùng số (`Kanji N4: Bài 30` / `Kanji N4: Unit 30`); `/n5/lesson-25` dẫn tới Bài 21 đến 25.
- **File:** `src/app/[locale]/[jlptLevel]/page.tsx` hoặc view của trang khóa học, `src/app/[locale]/[jlptLevel]/[lessonId]/_components/lesson-page.tsx`, `src/i18n/messages/course.ts`
- **Làm trước khi deploy:** không cần; nên quyết cùng lúc với B04-06 bước 2 để N5 và N4 làm một cách.
- **Vì sao:** như B04-06. Hub, menu và trang chủ đã dẫn tới mọi bài, nên tác động nhỏ. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

#### B05-07 · TÙY CHỌN · trang · đã áp dụng

- **Trang:** `/kanji-n4` (2 trang với `/vi`), thẻ của Bài 23
- **Cho:** AI
- **Vấn đề:** trên hub, thẻ Bài 23 ghi `17 chữ kanji` / `17 kanji`, cùng nhãn với 27 bài chữ mới (`12 chữ kanji`). Bài 23 không dạy chữ mới, nên ai cộng các con số trên trang sẽ ra 333, lệch với `316 chữ kanji mới` ở câu dẫn ngay phía trên. Hai bài ôn thì đã có nhãn riêng (`Bài ôn, 35 bộ phận`).
- **Đang là:** `Bài 23: Từ mới với các chữ đã biết` ... `17 chữ kanji - Học sau bài 25 của khóa N5`
- **Nên là:** nhãn riêng cho bài không có `firstNumber`: `Từ mới, 17 chữ đã học` / `New words, 17 kanji you know`, cùng khuôn với `Bài ôn, 35 bộ phận` / `Review, 35 parts`.
- **File:** `src/features/kanji-n4/hub.tsx`, `src/i18n/messages/kanji-n4.ts` (khóa mới, ví dụ `knownCount`, tiếng Anh dùng ICU plural)
- **Làm trước khi deploy:** không cần, nhưng chỉ là một khóa và một điều kiện.
- **Vì sao:** con số trên trang khớp với con số trong câu dẫn và trong mô tả, nên đoạn trích nào cũng nói cùng một điều. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

### Batch 04 (2026-12-28): `/kanji-n5` .. `/kanji-n5/unit-20` (Kanji N5, 42 trang)

Batch gom riêng theo yêu cầu của người dùng: xét TOÀN BỘ Bài 1 đến 20 của Kanji N5, không chỉ một trang đại diện. 42 trang: hub `/kanji-n5` và 20 trang `/kanji-n5/unit-1` .. `unit-20`, mỗi trang hai tiếng.

- Nguồn: `tmp/seo/batch-04.json` (42 trang, không có trường `template` dùng được), phần số liệu toàn site của `tmp/seo/site.json` (2.192 trang, sitemap 756 địa chỉ; danh sách batch trong file đó là của lần chạy `--all`, không dùng), HTML trong `.next-seo/server/app/`, mã nguồn (`src/i18n/seo-meta.ts`, `src/i18n/messages/kanji-n5.ts`, `seo.ts`, `src/constants/kanji-n5/index.ts`, `src/features/kanji-n5/`). Build `XR3LT7H816XKqrJmqZKsA` lúc 11:30 (giờ Việt Nam), từ nhánh đang làm; khác production ở hình một cặp từ của Bài 13, không ảnh hưởng thẻ SEO. Độ dài câu mẫu đo bằng script đọc `src/constants/kanji-n5/index.ts`, đếm theo ký tự Unicode.
- Chưa có số liệu Search Console hay lượt truy cập, nên không đề xuất nào hứa thứ hạng. Không gọi ra mạng, không chạy trình duyệt, không chạy build.
- Số đề xuất: 0 `PHẢI SỬA`, 6 `NÊN SỬA`, 4 `TÙY CHỌN`. B04-10 (thêm ngày 2026-12-28 theo câu hỏi của người dùng về sách kanji Minna no Nihongo) là `đổi rule` có ba hướng để chọn; B04-01, B04-03, B04-04 đã viết lại theo hướng tôi khuyên. B04-01 thay cho B03-11 (đang `hoãn` với lý do "mới có một bài"): nay có 20 bài cùng một mô tả.
- Mọi câu chữ mới của Kanji N5 phải qua `kanji-translation-checker` trước khi áp dụng (`kanji-n5.md`). Các câu đề nghị dưới đây gọi `Bài N` ở tiếng Việt và `Unit N` ở tiếng Anh, không có Hán-Việt trong tiếng Anh. Tên sách kanji chỉ xuất hiện trong thẻ tiêu đề và mô tả (B04-10), không có trong câu chữ nào đề nghị cho phần hiện trên trang.

Đã kiểm và đạt trên cả 42 trang: có trong sitemap, `index, follow`, canonical trỏ về chính trang, `hreflang` đủ `en` / `vi` / `x-default` và khớp hai chiều, `html lang` đúng, `og:title` / `og:description` / `og:url` / `og:locale` đúng trang, có `twitter:card`, không tiêu đề nào trùng, mỗi trang một `h1`, không có thẻ `<img>` (hình là SVG vẽ trong trang; bảng thứ tự nét có `role="img"` kèm `aria-label`, ví dụ `Thứ tự nét chữ 便, 9 nét`; hình mở đầu phần lớn là `aria-hidden` và có lời chú thích bằng chữ ngay dưới hình).

Đã kiểm và đạt trên 40 trang bài:

- **Nội dung trong HTML:** 1.380 đến 2.365 từ (`en`), 1.484 đến 2.565 từ (`vi`); ngắn nhất là Bài 1, dài nhất là Bài 2. Từ mẫu kèm nghĩa, ghi chú, bảng thứ tự nét, câu tiếng Nhật của `使い方`, các câu hỏi và lựa chọn của bài kiểm tra, phần tra cứu (chữ, nghĩa, âm ON, âm KUN, từ) đều có sẵn, furigana trong `<ruby><rt>`. Riêng bản dịch của câu `使い方` thì không có (B04-02).
- **Độ nặng:** 357 đến 489 KB mỗi trang, dưới mốc 2 MB.
- **Thứ bậc tiêu đề:** `h1` -> `h2` (từng phần `N-A`, `N-B`, `漢字博士`, `クイズ`, `漢字`) -> `h3` -> `h4` (tên nhóm từ) đúng thứ tự. Các phần có `id` (`#14-a`, `#quiz`, `#lookup`).
- **Liên kết:** breadcrumb về `/kanji-n5`, bài trước và bài sau với chữ `Bài 13` / `Unit 15`; hub dẫn tới đủ 20 bài trong nội dung chính, mỗi thẻ có tên bài, các chữ và số chữ. `BreadcrumbList` có mục cuối `Bài 14: Công việc và tàu điện ngầm` (B03-10 đã áp dụng cho cả 20 bài).
- **Theo `kanji-n5.md`:** không trang `vi` nào còn chữ `Unit`, không trang `en` nào có chữ tiếng Việt (Hán-Việt). Không trang nào có tên sách trong phần hiện ra.

Ghi nhận, chưa thành đề xuất:

- **Liên kết bài trước, bài sau (B02-09, đang `hoãn`):** ở đây chữ của liên kết đã có số bài (`Bài 13`), tốt hơn `Bài trước` của bài học JLPT, nhưng chưa có tên bài (`Bài 13: Các cặp tính từ trái nghĩa`). Nếu B02-09 được duyệt thì làm cho cả `LessonPager` của Kanji N5.
- **Tên Bài 14:** `Công việc và tàu điện ngầm` / `Work and the subway`, trong khi 7 trên 11 chữ của bài nằm trong bốn tính từ đuôi な (便利, 元気, 親切, 有名). Tên bài là việc nội dung, để `kanji-qa` và người dùng xét; với SEO thì người học tìm theo số bài và theo chữ, nên tác động nhỏ.
- **Tiếng Anh của Bài 13** là `Opposites`, tiếng Việt là `Các cặp tính từ trái nghĩa`: bản `en` rộng hơn (không nói là tính từ). Không sai, để `kanji-translation-checker` xét nếu cần.
- **Cách đọc của từ gạch chân trong `使い方`** chỉ dựng sau khi bấm `Hiện cách đọc`. Đây là chủ ý của bài (người học tự đọc trước), và cách đọc của các từ đó đã có ở phần `読み方` của cùng trang, nên không đề nghị đổi.
- **Ảnh chia sẻ:** cả 42 trang dùng chung `og-image.png` của site. Ảnh riêng cho từng bài cần dựng ảnh lúc build hoặc bằng hàm, không đáng so với lợi ích.

**Bảng thẻ SEO của Kanji N5 (người dùng hỏi thêm, 2026-12-28).** Người dùng cho biết loạt bài này đi theo sách kanji của bộ Minna no Nihongo Sơ cấp I (20 bài, 220 chữ; Bài N của trang trùng số, trùng chữ và thứ tự chữ với bài N của sách; câu, tranh và bài tập do site tự viết), và hỏi mọi thẻ nên đặt thế nào. Cột `Đang là` đọc từ `<head>` và `<main>` của HTML đã build. Cột `Sách` trả lời "thẻ này có nên nhắc Minna no Nihongo không" theo hướng khuyên ở B04-10 (tên sách chỉ nằm trong thẻ meta).

Trang bài (`/kanji-n5/unit-N`, 40 trang):

| Thẻ                                     | Đang là                                                                                                                                                         | Nên là                                                                                                                                                                              | Sách                                          | Việc                                                                                                                                                                                                          |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<title>`                               | `Bài 14: Công việc và tàu điện ngầm (便利元気親有名地鉄仕事) \| Kanji N5 \| Nihongoes`                                                                          | `Kanji N5 Bài 14: Công việc và tàu điện ngầm \| Sách Kanji Minna no Nihongo \| Nihongoes` / `Kanji N5 Unit 14: Work and the subway \| Minna no Nihongo Kanji Book \| Nihongoes`     | có                                            | làm, B04-03                                                                                                                                                                                                   |
| `meta description`                      | câu dẫn chung của series, giống nhau ở 20 bài                                                                                                                   | `11 chữ kanji 便利元気親有名地鉄仕事 theo bài 14 sách Kanji Minna no Nihongo. Có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra. Học sau bài 20 khóa JLPT N5.` / bản `en` ở B04-01 | có                                            | làm, B04-01                                                                                                                                                                                                   |
| `meta keywords`                         | không có                                                                                                                                                        | không thêm                                                                                                                                                                          | không                                         | không cần: Google bỏ qua thẻ này từ lâu                                                                                                                                                                       |
| `meta robots`                           | `index, follow, max-image-preview:large`                                                                                                                        | như cũ                                                                                                                                                                              | -                                             | giữ nguyên. `max-snippet` không cần: không ghi thì đoạn trích không bị giới hạn, đúng điều site muốn                                                                                                          |
| `author`, `publisher`                   | không có; có `application-name: Nihongoes`                                                                                                                      | không thêm                                                                                                                                                                          | không                                         | không cần: công cụ tìm kiếm không dùng; tên site đã có ở `og:site_name` và `Organization` của trang chủ. Không bao giờ ghi nhà xuất bản của sách vào đây                                                      |
| `canonical`                             | trỏ về chính trang                                                                                                                                              | như cũ                                                                                                                                                                              | -                                             | giữ nguyên                                                                                                                                                                                                    |
| `hreflang`                              | `en`, `vi`, `x-default`, khớp hai chiều                                                                                                                         | như cũ                                                                                                                                                                              | -                                             | giữ nguyên                                                                                                                                                                                                    |
| `html lang`                             | `vi` / `en`                                                                                                                                                     | như cũ                                                                                                                                                                              | -                                             | giữ nguyên                                                                                                                                                                                                    |
| `og:title`, `twitter:title`             | bằng `<title>`                                                                                                                                                  | tự theo `<title>` mới                                                                                                                                                               | có (cùng chuỗi)                               | tự đổi theo B04-03, không cần chuỗi riêng                                                                                                                                                                     |
| `og:description`, `twitter:description` | bằng mô tả                                                                                                                                                      | tự theo mô tả mới                                                                                                                                                                   | có (cùng chuỗi)                               | tự đổi theo B04-01                                                                                                                                                                                            |
| `og:url`                                | địa chỉ của trang                                                                                                                                               | như cũ                                                                                                                                                                              | -                                             | giữ nguyên                                                                                                                                                                                                    |
| `og:type`                               | `website`                                                                                                                                                       | như cũ                                                                                                                                                                              | -                                             | giữ nguyên: `article` không đem lại gì cho trang bài học                                                                                                                                                      |
| `og:site_name`                          | `Nihongoes`                                                                                                                                                     | như cũ                                                                                                                                                                              | không                                         | giữ nguyên                                                                                                                                                                                                    |
| `og:locale`                             | `vi_VN` / `en_US`                                                                                                                                               | như cũ                                                                                                                                                                              | -                                             | giữ nguyên                                                                                                                                                                                                    |
| `og:locale:alternate`                   | không có                                                                                                                                                        | không thêm                                                                                                                                                                          | -                                             | không cần: công cụ tìm kiếm không đọc, `hreflang` đã làm việc này (ghi nhận ở batch 01)                                                                                                                       |
| `og:image`, `width`, `height`           | `og-image.png` của site, 1200 x 630                                                                                                                             | như cũ                                                                                                                                                                              | không                                         | giữ nguyên. Ảnh riêng từng bài (chữ kanji lớn) phải dựng 42 ảnh lúc build, lợi ích chỉ là thẻ chia sẻ đẹp hơn. Không bao giờ dùng bìa sách                                                                    |
| `og:image:alt`                          | `Nihongoes`                                                                                                                                                     | như cũ                                                                                                                                                                              | không                                         | giữ nguyên: đúng với ảnh chung                                                                                                                                                                                |
| `twitter:card`                          | `summary_large_image`                                                                                                                                           | như cũ                                                                                                                                                                              | -                                             | giữ nguyên                                                                                                                                                                                                    |
| `twitter:image`                         | cùng ảnh                                                                                                                                                        | như cũ                                                                                                                                                                              | không                                         | giữ nguyên                                                                                                                                                                                                    |
| `twitter:image:alt`                     | không có                                                                                                                                                        | `Nihongoes`                                                                                                                                                                         | không                                         | tùy chọn, toàn site, một dòng trong `getSeoMetadata`; chỉ có ích cho trình đọc màn hình trên X, không ảnh hưởng tìm kiếm                                                                                      |
| JSON-LD `BreadcrumbList`                | `Kanji N5` -> `Bài 14: Công việc và tàu điện ngầm`                                                                                                              | như cũ                                                                                                                                                                              | không                                         | giữ nguyên                                                                                                                                                                                                    |
| JSON-LD `LearningResource`              | không có                                                                                                                                                        | `name`, `description`, `inLanguage`, `isAccessibleForFree`, `educationalLevel`, `learningResourceType`, `isPartOf`                                                                  | không; `isBasedOn` trỏ tới sách là `đổi rule` | B04-09, không khuyên làm ngay: Google không có kết quả đặc biệt cho loại này                                                                                                                                  |
| JSON-LD `Course`, `Quiz`, `FAQPage`     | không có                                                                                                                                                        | không thêm                                                                                                                                                                          | không                                         | không cần: `Course` là cho trang cả khóa và Google đòi các trường site không có (`KHÔNG CHẮC` về điều kiện hiện hành); trang không có phần hỏi đáp; bài kiểm tra trên trang không phải dạng Google hiện riêng |
| `h1`                                    | `Công việc và tàu điện ngầm`, số bài ở breadcrumb                                                                                                               | như cũ                                                                                                                                                                              | không                                         | giữ nguyên (`kanji-n5.md`, per the user's choice)                                                                                                                                                             |
| `h2`, `h3`                              | nhãn tiếng Nhật, tên phần nằm ngoài thẻ                                                                                                                         | tên phần vào trong thẻ tiêu đề                                                                                                                                                      | không                                         | làm, B04-05                                                                                                                                                                                                   |
| Hình SVG mở đầu                         | `aria-hidden`, lời chú thích là chữ thật ngay dưới hình (`Lối xuống tàu điện ngầm...`); riêng Bài 1 và vài hình của Bài 10, 15 có `role="img"` kèm `aria-label` | như cũ                                                                                                                                                                              | không                                         | giữ nguyên: chú thích là chữ trong HTML, máy đọc được, tốt hơn `alt`                                                                                                                                          |
| Bảng thứ tự nét (SVG)                   | `role="img"`, `aria-label="Thứ tự nét chữ 便, 9 nét"`                                                                                                           | như cũ                                                                                                                                                                              | không                                         | giữ nguyên                                                                                                                                                                                                    |
| Sitemap                                 | có địa chỉ và `hreflang`; không `lastmod`, `priority`, `changefreq`                                                                                             | như cũ                                                                                                                                                                              | -                                             | giữ nguyên (B01-12): Google bỏ qua `priority` và `changefreq`, `lastmod` chỉ nên có khi là ngày sửa thật                                                                                                      |

Hub (`/kanji-n5`, 2 trang): các thẻ không nêu dưới đây giống hệt trang bài, cùng kết luận.

| Thẻ                                       | Đang là                                                                  | Nên là                                                                                                                                                                    | Sách                   | Việc                                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------ |
| `<title>`                                 | `Kanji N5 theo bài học \| Nihongoes` / `Kanji N5 by Lesson \| Nihongoes` | `Kanji N5: 220 chữ theo sách Kanji Minna no Nihongo \| Nihongoes` / `Kanji N5: 220 Kanji Following the Minna no Nihongo Kanji Book \| Nihongoes`                          | có                     | làm, B04-04                                                                                |
| `meta description`                        | 81 / 121 ký tự, không có con số                                          | `Kanji N5: 220 chữ trong 20 bài, theo từng bài của sách Kanji Minna no Nihongo Sơ cấp I. Mỗi bài có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra.` / bản `en` ở B04-04 | có, tên đầy đủ         | làm, B04-04                                                                                |
| `og:title`, `og:description`, `twitter:*` | bằng tiêu đề và mô tả                                                    | tự theo                                                                                                                                                                   | có (cùng chuỗi)        | tự đổi theo B04-04                                                                         |
| JSON-LD                                   | không có                                                                 | `ItemList` 20 bài                                                                                                                                                         | không                  | B04-09, không khuyên làm ngay. Hub không có breadcrumb nên không có `BreadcrumbList`: đúng |
| `h1`                                      | `Kanji N5`                                                               | như cũ                                                                                                                                                                    | không                  | giữ nguyên                                                                                 |
| Câu dẫn dưới `h1`                         | không có con số                                                          | thêm `220 chữ kanji trong 20 bài`                                                                                                                                         | không (chữ trên trang) | tùy chọn, B04-07                                                                           |
| Tiêu đề thẻ bài                           | `h3`, không có `h2`                                                      | `h2`                                                                                                                                                                      | không                  | tùy chọn, B04-07                                                                           |
| Hình                                      | không có                                                                 | -                                                                                                                                                                         | -                      | không cần                                                                                  |
| Sitemap                                   | như trang bài                                                            | như cũ                                                                                                                                                                    | -                      | giữ nguyên                                                                                 |

#### B04-01 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji-n5/unit-1` .. `/kanji-n5/unit-20` (40 trang với `/vi`). Thay cho B03-11.
- **Cho:** tìm kiếm
- **Vấn đề:** cả 20 bài dùng chung một mô tả, là câu dẫn của cả series (`kanjiN5.intro`): `sameDescriptionPages: 19` ở mọi trang bài, `site.json` ghi nhóm trùng 20 trang mỗi tiếng. Mô tả `vi` chỉ 60 ký tự (dưới 70), không nói bài dạy chữ nào, bao nhiêu chữ, theo bài nào của sách nào, học lúc nào.
- **Đang là:** `Học kanji qua những từ và mẫu câu đã gặp trong khóa JLPT N5.` (60) / `Learn kanji through words and sentences you have already met in the JLPT N5 course.` (83), ở cả 20 bài
- **Nên là:** mô tả sinh từ dữ liệu bài trong `src/constants/kanji-n5/index.ts` (`number`, `kanji`, `afterLesson`), ba câu, cùng khuôn với `course.lessonMetaTextbook` của bài học JLPT (`56 từ vựng và 7 điểm ngữ pháp theo bài 5 giáo trình Minna no Nihongo.`). Chỉ đổi thẻ mô tả (và `og:description`, `twitter:description` sinh từ nó), trang không đổi. Đã sửa ngày 2026-12-28 theo hướng A của B04-10 (có tên sách); bản trước không có tên sách.
  - Mẫu `vi`: `{số chữ} chữ kanji {các chữ viết liền} theo bài {N} sách Kanji Minna no Nihongo. Có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra. Học sau bài {M} khóa JLPT N5.`
  - Mẫu `en`: `{count} kanji ({the kanji}), following the Minna no Nihongo Kanji book, Unit {N}. Readings, stroke order, sentences and a quiz. Study after JLPT N5 Lesson {M}.`
  - Bài 1 `vi`: `10 chữ kanji 日月火水木金土山川田 theo bài 1 sách Kanji Minna no Nihongo. Có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra. Học sau bài 5 khóa JLPT N5.` (143 ký tự)
  - Bài 1 `en`: `10 kanji (日月火水木金土山川田), following the Minna no Nihongo Kanji book, Unit 1. Readings, stroke order, sentences and a quiz. Study after JLPT N5 Lesson 5.` (149 ký tự)
  - Ngắn nhất, Bài 8: `8 chữ kanji 近間右左外男女犬 theo bài 8 sách Kanji Minna no Nihongo. Có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra. Học sau bài 10 khóa JLPT N5.` (141) / bản `en` 147 ký tự
  - Dài nhất, Bài 18: `12 chữ kanji 春夏秋冬道堂建病院体運乗 theo bài 18 sách Kanji Minna no Nihongo. Có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra. Học sau bài 23 khóa JLPT N5.` (147) / `12 kanji (春夏秋冬道堂建病院体運乗), following the Minna no Nihongo Kanji book, Unit 18. Readings, stroke order, sentences and a quiz. Study after JLPT N5 Lesson 23.` (153)
  - Đo trên cả 20 bài: `vi` 141 đến 147 ký tự, `en` 147 đến 153, không bài nào vượt 160. Vẫn giữ cách rút gọn cho bài thêm sau này: vượt 160 thì bỏ câu cuối (`Học sau bài ...`), còn 118 (`vi`) và 122 (`en`) ở bài dài nhất.
  - Tên chủ đề của bài không còn trong mô tả: nó đã ở tiêu đề (B04-03), nên mô tả dành chỗ cho các chữ và tên sách. Câu đầu dài 60 đến 67 ký tự (`vi`) và 70 đến 77 (`en`), nên các chữ, số bài và tên sách luôn nằm trong phần đoạn trích hiện ra.
  - Hai con số không lẫn nhau: số bài của sách kanji luôn đi liền `sách Kanji` / `Kanji book` (`theo bài 3 sách Kanji Minna no Nihongo`), còn `afterLesson` gọi là bài của khóa trên site (`bài 5 khóa JLPT N5`), không gọi là bài của sách.
  - Nếu người dùng chọn hướng C của B04-10 (không nhắc sách): bỏ vế `theo bài {N} sách Kanji Minna no Nihongo` / `, following the Minna no Nihongo Kanji book, Unit {N}` và mở đầu bằng `Kanji N5 Bài {N}: ` / `Kanji N5 Unit {N}: `.
  - Hub `/kanji-n5` có mô tả riêng (B04-04).
- **File:** `src/i18n/seo-meta.ts` (`getKanjiN5PageSeo`), `src/i18n/messages/kanji-n5.ts` (ba khóa mới, ví dụ `unitMetaBook`, `unitMetaParts`, `unitMetaAfter`), `src/constants/kanji-n5/index.ts` (hằng tên sách ngắn và đầy đủ, như `COURSE_TEXTBOOK` của khóa học), `.claude/rules/seo.md` (xem B04-10)
- **Vì sao:** người tìm một chữ (`kanji 曜 cách đọc`) hay một bài của sách (`kanji minna no nihongo bài 3`, `KHÔNG CHẮC` về cách gõ) thấy đúng chữ, số bài và tên sách trong đoạn trích, và 20 trang không còn chung một mô tả. Mọi điều còn lại mô tả nói đều có trên trang: `読み方`, `書き方`, `使い方`, `クイズ`, dòng `Học sau bài 5 của khóa N5`. Số chữ lấy từ `unit.kanji.length`. Không thêm thời gian build. Mẫu câu giả định số bài của trang luôn trùng số bài của sách: đánh số lại thì phải sửa. (`CHẮC` về hiện trạng và số đo, `KHÔNG CHẮC` về mức cải thiện lượt bấm)

#### B04-02 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji-n5/unit-1` .. `unit-20` (40 trang)
- **Cho:** AI
- **Vấn đề:** bản dịch của các câu và hội thoại ngắn ở `使い方` không có trong HTML: 218 khối trong 20 bài (9 đến 12 khối mỗi bài), mỗi khối có nút `Hiện bản dịch` nhưng bản dịch chỉ được dựng sau khi bấm. Crawler nhận `この電子辞書は軽くて、便利です。` mà không có nghĩa. Đây là đúng mẫu B02-02 đã sửa cho bài học JLPT, và `seo.md` đã ghi thành rule (bản dịch mở bằng nút thì luôn có trong trang, ẩn bằng CSS); Kanji N5 lúc đó ngoài batch nên chưa sửa.
- **Đang là:** `src/features/kanji-n5/usage-section.tsx`: `const translation = showTranslation && (<Typography ...>{meaning}</Typography>)`. Trong `.next-seo/server/app/en/kanji-n5/unit-14.html` cụm `electronic dictionary` chỉ có trong dữ liệu của thẻ `<script>`, không có trong `<main>`; bản `vi` không có ở đâu.
- **Nên là:** luôn dựng bản dịch và ẩn bằng CSS khi chưa mở: dòng có người nói dùng `translationHidden` của `DialogueLineLayout` (đã có từ B02-02), dòng không có người nói đặt `display` theo `showTranslation` trên `Typography` của bản dịch. Người học thấy đúng như hiện nay: bản dịch ẩn lúc đầu, nút và `aria-pressed` không đổi, tắt bản dịch trong cài đặt thì vẫn giấu cả nút lẫn bản dịch. Không thêm chữ nào.
- **File:** `src/features/kanji-n5/usage-section.tsx`
- **Vì sao:** câu ví dụ có nghĩa là đoạn AI trích được khi trả lời "便利 dùng thế nào"; không có nghĩa thì câu tiếng Nhật đứng một mình. HTML mỗi trang nặng thêm vài KB. Kiểm lại hydration trên bản build production vì trạng thái đầu đọc từ `localStorage` (`showTranslationsByDefault`). (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về việc từng crawler của AI có giữ chữ đang `display: none` hay không)

#### B04-03 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji-n5/unit-1` .. `unit-20` (40 trang)
- **Cho:** tìm kiếm
- **Vấn đề:** tiêu đề mở đầu bằng `Bài 3: ...` / `Unit 3: ...`, còn `Kanji N5` đứng sau tên bài và dãy chữ. 18 trên 20 tiêu đề `vi` và 15 trên 20 tiêu đề `en` vượt 60 ký tự (dài nhất 79), nên phần bị cắt chính là `Kanji N5`, cụm người học gõ. Phần còn lại, `Bài 3: Nghề nghiệp, đất nước và con người`, đọc giống tên một bài học JLPT của chính site này (`Bài 3: ... | Minna no Nihongo | JLPT N5 | Nihongoes`). Tiêu đề cũng không nói loạt bài đi theo sách nào, trong khi bài học JLPT thì có.
- **Đang là:** `Bài 3: Nghề nghiệp, đất nước và con người (学生先会社員医者本中国人) | Kanji N5 | Nihongoes` (79) / `Unit 10: Drinks, photos, movies and English (茶酒写真紙映画店英語) | Kanji N5 | Nihongoes` (79)
- **Nên là:** tên series lên đầu tên trang, tên sách là mục đứng sau, như tiêu đề bài học JLPT (`Bài 5: Bạn đi đâu? | Minna no Nihongo | JLPT N5 | Nihongoes`). Vẫn theo `pageFirstTitle` (trang trước, tên site sau). Dãy chữ rời tiêu đề, sang đầu mô tả (B04-01). Đã sửa ngày 2026-12-28 theo hướng A của B04-10; bản trước giữ dãy chữ và không có tên sách.
  - Mẫu `vi`: `Kanji N5 Bài {N}: {tên bài} | Sách Kanji Minna no Nihongo | Nihongoes` (viết trong `seo-meta.ts` theo thứ tự ngược: `Nihongoes | Sách Kanji Minna no Nihongo | Kanji N5 Bài {N}: {tên bài}`)
  - Mẫu `en`: `Kanji N5 Unit {N}: {title} | Minna no Nihongo Kanji Book | Nihongoes`
  - Bài 1: `Kanji N5 Bài 1: Các thứ trong tuần | Sách Kanji Minna no Nihongo | Nihongoes` (76) / `Kanji N5 Unit 1: Days of the week | Minna no Nihongo Kanji Book | Nihongoes` (75)
  - Ngắn nhất, Bài 19: `Kanji N5 Bài 19: Gia đình | Sách Kanji Minna no Nihongo | Nihongoes` (67) / `Kanji N5 Unit 19: Family | Minna no Nihongo Kanji Book | Nihongoes` (66)
  - Dài nhất `vi`, Bài 3: `Kanji N5 Bài 3: Nghề nghiệp, đất nước và con người | Sách Kanji Minna no Nihongo | Nihongoes` (92). Cắt ở 60 ký tự còn `Kanji N5 Bài 3: Nghề nghiệp, đất nước và con người | Sách Ka`.
  - Dài nhất `en`, Bài 10: `Kanji N5 Unit 10: Drinks, photos, movies and English | Minna no Nihongo Kanji Book | Nihongoes` (94). Cắt ở 60 còn `Kanji N5 Unit 10: Drinks, photos, movies and English | Minna`.
  - Đo trên 20 bài: cả 20 tiêu đề mỗi tiếng vượt 60 ký tự (67 đến 92 `vi`, 66 đến 94 `en`). Phần `Kanji N5 Bài N: tên bài` dài 25 đến 50 (`vi`) và 24 đến 52 (`en`) nên luôn hiện đủ. Tên sách hiện trọn trong 60 ký tự chỉ ở Bài 19 (`vi`) và Bài 13, 19 (`en`); ở các bài khác nó bị cắt một phần hoặc gần hết khi hiển thị, nhưng vẫn nằm trong thẻ `<title>` mà công cụ tìm kiếm lập chỉ mục, và hiện trọn ở câu đầu của mô tả. Tên site luôn bị cắt, đúng ý `pageFirstTitle`.
  - Không viết `Kanji Minna no Nihongo Bài 3: ...` làm tên trang: số bài đứng cạnh tên sách mà không có chữ `sách Kanji` thì đọc thành "kanji của bài 3 giáo trình chính", và tên sách đứng đầu làm trang trông như của nhà xuất bản. Ở mẫu trên, số bài thuộc về `Kanji N5 Bài 3`, tên sách là một mục riêng.
  - `h1`, breadcrumb, `BreadcrumbList` và tên trong menu giữ nguyên, không có tên sách.
  - Nếu người dùng chọn hướng B hoặc C của B04-10 (tiêu đề không có tên sách): `Kanji N5 Bài {N}: {tên bài} ({các chữ}) | Nihongoes` / `Kanji N5 Unit {N}: {title} ({the kanji}) | Nihongoes`, 50 đến 77 ký tự, 15 bài mỗi tiếng vượt 60, phần bị cắt là dãy chữ và tên site.
- **File:** `src/i18n/seo-meta.ts` (`getKanjiN5PageSeo`), `src/i18n/messages/kanji-n5.ts` (khóa mới cho mẫu tiêu đề, ví dụ `unitMetaTitle`), `src/constants/kanji-n5/index.ts` (tên sách), `.claude/rules/navigation.md` (ví dụ tiêu đề), `.claude/rules/seo.md` (B04-10)
- **Vì sao:** `Kanji N5 Bài N` nằm ở đầu và không bao giờ bị cắt, kết quả của Kanji N5 không còn lẫn với bài học JLPT cùng số, và tên sách vào được thẻ `<title>`, tín hiệu mạnh nhất trong các thẻ meta, cho người tìm theo sách. (`CHẮC` về hiện trạng và số ký tự, `KHÔNG CHẮC` về chỗ Google cắt tiêu đề, về cách người học gõ tên sách kanji, và về mức cải thiện)

#### B04-04 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/kanji-n5` (2 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** (1) Tiêu đề và mô tả của hub viết từ lúc có một bài: không nói có 220 chữ trong 20 bài, cũng không nói theo sách nào. (2) Tiêu đề `en` là `Kanji N5 by Lesson` trong khi tiếng Anh gọi mỗi bài là `Unit`, còn `Lesson` là bài của khóa JLPT. (3) Mô tả `en` viết `the N5 kanji`, nghe như danh sách chính thức của kỳ thi, trong khi 220 chữ này là của một cuốn sách kanji đi cùng giáo trình cấp N5.
- **Đang là:** `Kanji N5 theo bài học | Nihongoes` (33) / `Kanji N5 by Lesson | Nihongoes` (30), mô tả `Học kanji N5 qua từ và mẫu câu đã gặp: cách đọc, cách viết, câu ví dụ và bài tập.` (81) / `Learn the N5 kanji through words and sentences you already know: readings, stroke order, example sentences and exercises.` (121)
- **Nên là:** (chỉ đổi thẻ tiêu đề và mô tả, cùng `og:` và `twitter:` sinh từ chúng). Đã sửa ngày 2026-12-28 theo hướng A của B04-10. Ở cấp hub mô tả dùng tên đầy đủ của sách, như `/n5` dùng `Minna no Nihongo Sơ cấp I`.
  - Tiêu đề `vi`: `Kanji N5: 220 chữ theo sách Kanji Minna no Nihongo | Nihongoes` (62 ký tự; phần trước tên site 50)
  - Tiêu đề `en`: `Kanji N5: 220 Kanji Following the Minna no Nihongo Kanji Book | Nihongoes` (73 ký tự; phần trước tên site 61, cắt ở 60 chỉ mất chữ cuối `Book` và tên site)
  - Mô tả `vi`: `Kanji N5: 220 chữ trong 20 bài, theo từng bài của sách Kanji Minna no Nihongo Sơ cấp I. Mỗi bài có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra.` (147 ký tự)
  - Mô tả `en`: `Kanji N5: 220 kanji in 20 units, following the Minna no Nihongo Elementary I Kanji book. Each unit has readings, stroke order, example sentences and a quiz.` (156 ký tự)
  - Hai con số tính từ `kanjiN5Units` (tổng `kanji.length` là 220, 20 bài) thay vì viết cứng (`seo.md`: sửa câu khi số liệu đổi).
  - Nếu người dùng chọn hướng C của B04-10 (không nhắc sách): `Kanji N5: 220 chữ trong 20 bài học | Nihongoes` (46) / `Kanji N5: 220 Kanji in 20 Units | Nihongoes` (43), mô tả `Kanji N5: 220 chữ trong 20 bài, mỗi bài có cách đọc, thứ tự nét, câu ví dụ và bài kiểm tra.` (91) / `Kanji N5: 220 kanji in 20 units, each with readings, stroke order, example sentences and a quiz.` (96).
- **File:** `src/i18n/messages/seo.ts` (`kanjiN5.title`, `kanjiN5.description`, thêm tham số `{count}`, `{units}`, `{book}`), `src/i18n/seo-meta.ts` (truyền các giá trị cho khóa `kanjiN5`), `src/constants/kanji-n5/index.ts` (tên sách)
- **Vì sao:** hub là trang đáp cho câu tìm chung (`kanji N5`, `kanji minna no nihongo`, `KHÔNG CHẮC` về cách gõ), và là nơi nói một lần, bằng tên đầy đủ, loạt bài theo sách nào. Câu mới nói 220 chữ là của cuốn sách đó, không nói đó là danh sách của kỳ thi. (`CHẮC` về hiện trạng và số đếm, `KHÔNG CHẮC` về lượng tìm kiếm)

#### B04-05 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji-n5/unit-1` .. `unit-20` (40 trang)
- **Cho:** cả hai
- **Vấn đề:** 14 trên 17 tiêu đề `h1` đến `h3` của mỗi bài chỉ có chữ Nhật (Bài 14: 15 trên 18): `h3` `Ⅰ. 読み方`, `Ⅱ. 書き方`, `Ⅲ. 使い方`, `h2` `１４ 漢字博士`, `ユニット１４ クイズ`, `漢字`. Tên phần bằng tiếng của trang (`Cách đọc`, `Cách viết`, `Cách dùng`, `Tiến sĩ kanji`, `Kiểm tra`, `Tra cứu`) hiện ngay cạnh nhưng là một phần tử riêng nằm NGOÀI thẻ tiêu đề. Máy đọc dàn bài theo tiêu đề thấy một trang tiếng Việt (hoặc tiếng Anh) mà tiêu đề phần nào cũng là chữ Nhật, và không biết phần nào là cách đọc, phần nào là bài kiểm tra.
- **Đang là:** `src/features/kanji-n5/sheet.tsx`: `<Typography component="h3" lang="ja">Ⅰ. 読み方</Typography>` rồi `<Typography color="text.secondary">{meaning}</Typography>` là phần tử anh em; `h2` của nhãn đen cũng vậy
- **Nên là:** thẻ tiêu đề bọc cả nhãn tiếng Nhật lẫn tên phần: `<h3><span lang="ja">Ⅰ. 読み方</span> <span>Cách đọc</span></h3>`, tương tự cho ba `h2` có tên phần. Kiểu chữ, màu, khoảng cách của từng phần giữ nguyên, hình thức không đổi, không thêm chữ nào. Nhãn `ユニット` và các nhãn tiếng Nhật giữ nguyên (`kanji-n5.md`). `h2` `14-A` / `14-B` không có tên phần đi kèm nên giữ nguyên.
- **File:** `src/features/kanji-n5/sheet.tsx` (`SheetHeader`, `SheetSection`); chạy lại `pnpm kanji-n5:ui` vì có đổi cấu trúc thẻ
- **Vì sao:** tiêu đề phần là thứ công cụ rút nội dung dùng để cắt trang thành đoạn và đặt tên cho đoạn; `Ⅰ. 読み方 Cách đọc` đọc riêng vẫn hiểu, `Ⅰ. 読み方` thì không với người chưa biết tiếng Nhật. Chữ thêm vào tiêu đề là chữ đang hiện ngay cạnh nó, không phải chữ mới. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích đo được)

#### B04-06 · TÙY CHỌN · mẫu trang · đã áp dụng bước 1, bước 2 hoãn

- **Trang:** `/kanji-n5/unit-1` .. `unit-20` (40 trang), và có thể cả 25 trang bài học N5
- **Cho:** cả hai
- **Vấn đề:** mỗi bài kanji ghi `Học sau bài 5 của khóa N5` dưới `h1` nhưng đó là chữ thường, không dẫn tới bài 5. Chiều ngược lại cũng không có: không trang bài học JLPT nào dẫn sang Kanji N5. Hai phần của site nói là đi cùng nhau mà trong nội dung không có liên kết nào nối chúng (`internalLinksInMain` của mỗi bài chỉ có hub và bài trước, bài sau).
- **Đang là:** `<p>Học sau bài 20 của khóa N5</p>`
- **Nên là:**
  - Bước 1 (khuyên làm): trong `KanjiN5UnitPage`, cụm `bài 20 của khóa N5` / `Lesson 20 of the N5 course` là liên kết tới `/n5/lesson-20` (`AppLink`). Chữ không đổi. Trên hub không làm được vì cả thẻ đã là một liên kết.
  - Bước 2 (người dùng quyết, vì thêm một dòng lên trang bài học): cuối trang bài học N5 số 5, 10, 15, 20 đến 25 thêm một `LinkRow` sang các bài kanji học được sau bài đó, ví dụ ở bài 20: `Kanji N5: Bài 13 đến 15` / `Kanji N5: Units 13 to 15`. Danh sách sinh từ `afterLesson`.
- **File:** bước 1: `src/features/kanji-n5/unit-page.tsx`, `src/i18n/messages/kanji-n5.ts` (tách `afterLesson` để chèn liên kết). Bước 2: `src/app/[locale]/[jlptLevel]/[lessonId]/_components/lesson-page.tsx`, `src/i18n/messages/course.ts`
- **Vì sao:** liên kết trong nội dung cho máy biết hai trang liên quan, và người học đang ở bài 20 của khóa biết có ba bài kanji học được ngay. Tác động nhỏ: hub và menu đã dẫn tới mọi bài. `kanji-n5.md` chỉ tách Kanji N5 khỏi các lộ trình kanji (`/kanji`), không tách khỏi khóa N5. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

#### B04-07 · TÙY CHỌN · trang · đã áp dụng

- **Trang:** `/kanji-n5` (2 trang với `/vi`)
- **Cho:** AI
- **Vấn đề:** (1) Câu dẫn dưới `h1` không nói series có bao nhiêu chữ, bao nhiêu bài; con số tổng không có ở đâu trên trang (mỗi thẻ chỉ có số chữ của bài đó). (2) Thứ bậc tiêu đề nhảy từ `h1` xuống `h3`: 20 thẻ bài là `h3`, không có `h2` nào.
- **Đang là:** `Học kanji qua những từ và mẫu câu đã gặp trong khóa JLPT N5.` / `Learn kanji through words and sentences you have already met in the JLPT N5 course.`; `headings: ["h1: Kanji N5", "h3: Bài 1: Các thứ trong tuần", ...]`
- **Nên là:**
  - Câu dẫn của hub (khóa riêng, vì `kanjiN5.intro` còn là mô tả meta của các bài cho tới khi làm B04-01): `220 chữ kanji trong 20 bài, học qua những từ và mẫu câu đã gặp trong khóa JLPT N5.` (82 ký tự) / `220 kanji in 20 units, learned through words and sentences you have already met in the JLPT N5 course.` (102 ký tự). Hai con số tính từ `kanjiN5Units`.
  - Thẻ bài dùng `<Heading component="h2" scale="card">`: cỡ chữ 18px giữ nguyên, chỉ đổi cấp tiêu đề.
- **File:** `src/features/kanji-n5/hub.tsx`, `src/i18n/messages/kanji-n5.ts`
- **Vì sao:** câu mở đầu của hub là câu AI dùng để nói series này là gì, và nó nên tự trả lời "bao nhiêu chữ, bao nhiêu bài". Con số là thông tin có ích mà trang chưa hiện (`design.md`), không phải liệt kê cho đầy. Cấp tiêu đề là việc nhỏ về cấu trúc. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

#### B04-08 · TÙY CHỌN · trang · hoãn

- **Trang:** `/kanji-n5/unit-9`, `/kanji-n5/unit-12` (4 trang với `/vi`), và thẻ của hai bài trên hub, menu
- **Cho:** cả hai
- **Vấn đề:** tên hai bài gần như đồng nghĩa nên đứng cạnh nhau trên hub, trong menu và trong kết quả tìm kiếm thì không phân biệt được: Bài 9 `Sinh hoạt hàng ngày` / `Everyday actions`, Bài 12 `Các hành động thường gặp` / `Common actions`. Tên cũng không gợi ra chữ nào của bài. 18 bài còn lại có tên nói được chủ đề riêng.
- **Đang là:** Bài 9 (書聞読見話買起帰友達), Bài 12 (歩待立止雨入出売使作) với hai tên trên
- **Nên là:** tên nêu vài nghĩa tiêu biểu của chính các chữ trong bài. Đây là gợi ý để `kanji-qa`, `kanji-translation-checker` và người dùng quyết, vì tên bài cũng là `h1`:
  - Bài 9: `Đọc, viết, nghe, nói` / `Reading, writing, listening and speaking`
  - Bài 12: `Đi bộ, chờ đợi, ra vào` / `Walking, waiting, going in and out`
- **File:** `src/constants/kanji-n5/index.ts` (`title` của `unit-9`, `unit-12`)
- **Vì sao:** tên bài đi vào `h1`, thẻ `<title>`, mô tả (B04-01), thẻ trên hub và menu, nên hai tên trùng ý lặp ở năm chỗ. Người học tìm theo số bài và theo chữ nhiều hơn theo tên chủ đề, nên tác động tới tìm kiếm nhỏ; lợi ích chính là người đọc và AI phân biệt được hai bài. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích; tôi chưa đối chiếu hai tên gợi ý với toàn bộ nội dung của hai bài)

#### B04-09 · TÙY CHỌN · mẫu trang · hoãn

- **Trang:** `/kanji-n5` và 20 trang bài (42 trang)
- **Cho:** AI
- **Vấn đề:** hub không có JSON-LD nào (`jsonLdTypes: []`), trang bài chỉ có `BreadcrumbList`. Máy không được nói rõ hub là một danh sách 20 bài có thứ tự, và mỗi bài là tài liệu học miễn phí cho cấp nào.
- **Đang là:** hub: không có; bài: `BreadcrumbList` (`Kanji N5` -> `Bài 14: Công việc và tàu điện ngầm`)
- **Nên là:** chỉ mô tả thứ trang đang hiện, qua `<JsonLd data>`:
  - Hub: `ItemList` gồm 20 `ListItem` (`position`, `name` là `Bài 1: Các thứ trong tuần`, `url`), đúng danh sách thẻ trên trang.
  - Trang bài: `LearningResource` với `name` (`Kanji N5 Bài 14: Công việc và tàu điện ngầm`), `description` (mô tả của B04-01), `inLanguage`, `isAccessibleForFree: true`, `educationalLevel: "JLPT N5"`, `learningResourceType: "lesson"`, `isPartOf` trỏ về hub. Không có tên sách, không có đánh giá.
- **File:** `src/features/kanji-n5/hub.tsx`, `src/features/kanji-n5/unit-page.tsx`
- **Vì sao:** tôi không khuyên làm ngay. Google không có kết quả đặc biệt nào cho `ItemList` kiểu này hay cho `LearningResource`, nên lợi ích chỉ là suy đoán rằng AI đọc được; cùng tình trạng với Q01-04 và bước 2 của B01-06 (đang `hoãn`). Nếu sau này làm `Course` cho `/n5` thì nên quyết cùng lúc cho thống nhất. (`CHẮC` là hiện không có, `KHÔNG CHẮC` về lợi ích)

#### B04-10 · NÊN SỬA · đổi rule · đã áp dụng

- **Trang:** `/kanji-n5` và 20 trang bài (42 trang); rule `.claude/rules/seo.md`
- **Cho:** cả hai
- **Vấn đề:** người dùng hỏi: Kanji N5 lấy số bài, các chữ và thứ tự chữ từ sách kanji của bộ Minna no Nihongo Sơ cấp I, vậy các thẻ meta nên nhắc sách thế nào. Rule hiện có trong `seo.md` chỉ nói về trang bài học JLPT và giáo trình chính (`getCourseTextbook(level)`, tên ngắn `Minna no Nihongo` luôn đi với số bài). Áp nguyên rule đó cho Kanji N5 thì sai ở một chỗ: `Minna no Nihongo bài 5` là bài 5 của giáo trình chính, không phải bài 5 của sách kanji, và trang còn có một con số thứ hai (`afterLesson`) chính là số bài của giáo trình chính. Bản đề xuất đầu của batch này không nhắc sách vì người gọi dặn vậy; người gọi đã nói lại rằng đó không phải lựa chọn của người dùng.
- **Đang là:** không thẻ nào và không chữ nào trên 42 trang nhắc tên sách; `seo.md` chưa có dòng nào cho Kanji N5
- **Nên là:** người dùng chọn MỘT hướng.
  - **A. Tên sách trong `<title>` và mô tả, không trên trang, không trong JSON-LD (tôi khuyên hướng này).** Cùng cách người dùng đã chọn cho bài học JLPT (Q01-01), nên toàn site một cách làm. Câu chữ ở B04-01, B04-03, B04-04. `og:title`, `og:description`, `twitter:title`, `twitter:description` tự theo. `h1`, breadcrumb, chữ trên trang, `aria-label` của hình, `BreadcrumbList` và mọi JSON-LD khác không có tên sách.
  - **B. Tên sách chỉ trong mô tả, tiêu đề không có.** Tiêu đề theo bản dự phòng ghi ở B04-03. Ít lộ hơn với người lướt kết quả, nhưng Google không dùng mô tả để xếp hạng (ghi theo trí nhớ), nên với câu tìm theo tên sách trang gần như không có tín hiệu.
  - **C. Không nhắc sách ở đâu.** Câu chữ dự phòng ghi ở B04-01, B04-03, B04-04. Không có rủi ro nhãn hiệu nào thêm; mất các câu tìm theo tên sách.
  - Câu thêm vào `seo.md` nếu chọn A (B thì bỏ phần về tiêu đề):
    - `Kanji N5 follows the kanji book of the same series unit by unit (same unit numbers, kanji and order; sentences, pictures and tasks are the site's own). Its name goes in the meta tags only (<title>, meta description, and the og: / twitter: tags made from them), never in the text, headings, breadcrumb, picture labels or JSON-LD of a page (per the user's choice).`
    - `Name it sách Kanji Minna no Nihongo Sơ cấp I / the Minna no Nihongo Elementary I Kanji book on the hub, and sách Kanji Minna no Nihongo / the Minna no Nihongo Kanji book on a unit page. The unit number always stands next to sách Kanji / Kanji book (theo bài 3 sách Kanji Minna no Nihongo, following the Minna no Nihongo Kanji book, Unit 3), never Minna no Nihongo bài 3 or Kanji Minna no Nihongo bài 3, which read as lesson 3 of the main textbook. afterLesson is named as a lesson of the site's course (bài 5 khóa JLPT N5), never as a lesson of a book.`
    - `A unit's title is Nihongoes | Sách Kanji Minna no Nihongo | Kanji N5 Bài 3: ... (shown page first), its description starts with 12 chữ kanji ... theo bài 3 sách Kanji Minna no Nihongo. (kanjiN5.unitMeta*), and drops its last sentence when it would pass 160 characters. This assumes the site's unit numbers are the book's.`
  - Việc `đổi rule` thật sự chỉ có nếu người dùng muốn tên sách trong JSON-LD (`isBasedOn` của `LearningResource`, xem B04-09) hoặc trên trang: rule hiện cấm cả hai ở trang bài học JLPT, và tôi không đề nghị mở ra cho Kanji N5.
- **File:** `.claude/rules/seo.md` (ba câu trên), `.claude/rules/kanji-n5.md` (một dòng trỏ sang `seo.md`), `src/constants/kanji-n5/index.ts` (hằng tên sách ngắn và đầy đủ, `{ vi, en }`), rồi các file của B04-01, B04-03, B04-04
- **Vì sao:** tôi khuyên A vì ba lý do. (1) Người học sách này tìm theo tên sách và số bài của nó, và số bài của trang trùng số bài của sách, nên trang đáp đúng câu tìm đó. (2) Người dùng đã chọn đúng cách này cho 100 trang bài học, và một cách gọi nhất quán giúp máy nối Kanji N5 với khóa N5. (3) Tiêu đề mới bắt đầu bằng `Kanji N5 Bài N`, tên sách chỉ là một mục phía sau, luôn có chữ `sách Kanji` / `Kanji Book`, mô tả luôn có `theo` / `following`.
  - Rủi ro (tôi không phải luật sư, đây là nhận định thông thường): dùng tên sách để chỉ đúng cuốn sách mà loạt bài đi theo là cách dùng để nhận diện. Nhưng Kanji N5 gần sách hơn khóa học: cùng số bài, cùng các chữ, cùng thứ tự, và trang còn được trình bày giống trang sách (`kanji-n5.md`). Nhắc tên sách trong tiêu đề làm mối liên hệ đó dễ thấy hơn với mọi người, kể cả nhà xuất bản. Điều giảm rủi ro là thứ đã có: câu, tranh và bài tập tự viết, tên site luôn có trong tiêu đề, không dùng bìa sách hay logo, không có chữ "chính thức". Nếu người dùng thấy mức này chưa yên tâm thì chọn C.
  - Tên sách: tôi dùng cách gọi của site (`Sơ cấp I` / `Elementary I`) thêm chữ `sách Kanji` / `Kanji book`. Tôi không kiểm được trên mạng tên in trên bìa bản tiếng Việt và tiếng Anh, cũng như người học gõ `kanji minna no nihongo`, `minna no nihongo kanji 1` hay `sách kanji minna`. (`CHẮC` về hiện trạng và về việc rule hiện có không phủ Kanji N5, `KHÔNG CHẮC` về từ khóa, tên bìa và mức cải thiện)

### Batch 03 (2026-12-27): `/n5/lesson-1/vocabulary` .. `/sentry-test` (15 mẫu trang)

Batch cuối. 30 trang đại diện cho 15 mẫu trang, mỗi mẫu hai tiếng (người dùng dặn: trang cùng mẫu chỉ xét một trang rồi làm tương tự): ba trang luyện tập của bài học (`/vocabulary`, `/grammar`, `/sentences`, 50 trang mỗi loại mỗi tiếng), `/kanji/radicals`, `/kanji/radicals/quiz`, lộ trình kanji `/kanji/grade-1` (10), bài kanji `/kanji/grade-1/lesson-1` (180) cùng `/quiz` và `/writing` của nó (180 mỗi loại), `/kanji-n5/unit-1`, đề thi thử `/mock-test/n5/test-1` (5), bài nghe `/listening/n5/self-introduction` (38), collection `/flashcards/default-grade-1-lesson-1` (245), `/n5/mock-test`, `/sentry-test`.

- Nguồn: `tmp/seo/batch-01.json` (tạo bằng `pnpm seo:pages --after /n5/lesson-16`, nên tên file là batch-01), `tmp/seo/site.json` (2154 trang, sitemap 1646 địa chỉ), HTML trong `.next-seo/server/app/`, mã nguồn. Build `CYoruKMoSYndRY7XF5pKz` lúc 22:42 (giờ Việt Nam), sau mọi thay đổi của batch 01, batch 02 và câu hỏi 01. Mã nguồn trong working tree khớp với bản build. Số liệu về dữ liệu (số chữ mỗi bài kanji, số câu luyện viết, độ dài câu mẫu) đo bằng cách đọc thẳng `src/constants/` qua `tsx`, không ghi file nào.
- Chưa có số liệu Search Console hay lượt truy cập, nên không đề xuất nào hứa thứ hạng. Không gọi ra mạng và không chạy trình duyệt.
- Số đề xuất: 3 `PHẢI SỬA`, 7 `NÊN SỬA`, 4 `TÙY CHỌN`. Ba đề xuất có hai hướng để người dùng chọn: B03-02, B03-04, B03-05.
- Mọi câu chữ mới phải qua `translation-checker` trước khi áp dụng (`seo.md`); câu của Kanji N5 (B03-11) qua `kanji-translation-checker` (`kanji-n5.md`).

**Việc chính: 9 mẫu có trong sitemap, `index, follow`, nhưng HTML trống** (`mainWords: 0`, không `h1`): 554 trang mỗi tiếng (150 + 360 + 38 + 5 + 1), 1.108 địa chỉ trên 1.646 địa chỉ của sitemap. Cả 9 mẫu cùng một nguyên nhân: `page.tsx` bọc cả trang trong `<ClientOnly>` không có `fallback`. Quyết định cho từng mẫu, theo giá trị tìm kiếm của nó:

| Mẫu                                       | Trang (mỗi tiếng) | Đề nghị                                  | Lý do ngắn                                                                         | Mã     |
| ----------------------------------------- | ----------------- | ---------------------------------------- | ---------------------------------------------------------------------------------- | ------ |
| `/kanji/:track/lesson-N/quiz`, `/writing` | 360               | `noindex`, rời sitemap                   | câu hỏi sinh ngẫu nhiên và khung vẽ; mọi nội dung đã có ở trang bài kanji          | B03-01 |
| `/:level/lesson-N/vocabulary`, `/grammar` | 100               | `noindex`, rời sitemap (hoặc dựng khung) | câu hỏi sinh ngẫu nhiên từ dữ liệu của trang bài học; khung chỉ có khoảng 8 từ     | B03-02 |
| `/listening/:level/:id`                   | 38                | dựng trên server                         | nội dung riêng, không trang nào khác có: tình huống, câu hỏi, lời thoại            | B03-03 |
| `/:level/lesson-N/sentences`              | 50                | dựng trên server (hoặc `noindex`)        | danh sách câu cố định, không có gì ngẫu nhiên, 6 đến 25 câu mỗi bài                | B03-04 |
| `/mock-test/:level/:id`                   | 5                 | `noindex`, rời sitemap (hoặc dựng khung) | mở trang là đồng hồ chạy ngay; trang để tìm thấy là `/mock-test`                   | B03-05 |
| `/kanji/radicals/quiz`                    | 1                 | dựng khung trên server                   | một trang, một ý định tìm riêng (`trắc nghiệm bộ thủ`), giống 5 trang bài tập kana | B03-06 |

Nếu làm theo cột Đề nghị: sitemap còn 716 địa chỉ (bỏ 720 + 200 + 10), và mọi địa chỉ còn lại đều có `h1` và chữ trong HTML.

Đã kiểm và đạt trên các trang đại diện (trừ `/n5/mock-test`, xem B03-14): canonical trỏ về chính trang, `hreflang` đủ `en` / `vi` / `x-default` và khớp hai chiều, `html lang` đúng, `og:title` và `og:url` đúng trang, không tiêu đề nào trùng (`repeatedTitles: []`), không có ảnh thiếu `alt` (không có ảnh). `/flashcards/[collectionId]` (245) và `/sentry-test` đã `noindex, follow` và ở ngoài sitemap: không có gì mới.

Đã kiểm và đạt trên các mẫu có nội dung: `/kanji/radicals` (12.790 từ `vi`, 9.707 `en`, một `h1`, `h2` cho từng nhóm số nét, breadcrumb, liên kết sang trang trắc nghiệm), `/kanji/grade-1` (một `h1`, `h2` danh sách bài, `h3` từng bài kèm đủ các chữ của bài và liên kết), bài kanji (450 đến 1.204 từ `vi`, nghĩa, âm ON, âm KUN, từ ví dụ có furigana đều trong HTML, liên kết về lộ trình, sang trắc nghiệm, luyện viết và bài sau), `/kanji-n5/unit-1` (1.339 từ, `h1` -> `h2` từng phần -> `h3`).

Ghi nhận, chưa thành đề xuất:

- **Tiêu đề dài (bằng chứng mới cho B01-15, đang `hoãn`):** tiêu đề bài kanji vượt 60 ký tự ở 38/180 trang `vi` và 103/180 trang `en` (dài nhất 71 và 86), vì tên lộ trình Kanken dài (`Kanji Kanken Level 4`). Phần bị cắt là tên chủ đề của bài. Cùng kiểu với bài học JLPT, không đổi mức ưu tiên của B01-15.
- **`h1` và liên kết bài trước, bài sau của bài kanji:** cùng mẫu với trang bài học (`h1` chỉ là tên chủ đề, `Bài trước` / `Bài tiếp theo`). Thuộc B02-07 và B02-09, đang `hoãn`: nếu sau này duyệt thì làm cho cả hai mẫu, `kanji.md` ghi hai trang giống nhau.
- **Độ nặng (B01-11, đang `hoãn`):** HTML bài kanji nặng 446 đến 461 KB, trong đó 148 KB là prop `defaults` của `SaveCardScope`, như trang bài học. `/kanji/radicals` nặng 0,99 MB (`en`) và 1,16 MB (`vi`), dưới mốc 2 MB đã ghi ở batch 02. Hai trang trắc nghiệm trống (`/kanji/.../quiz`, `/kanji/radicals/quiz`) cũng mang 148 KB đó.
- **Bản dịch ẩn (B02-02, đang `hoãn`):** đáp án tiếng Nhật của trang viết câu (`revealed && ...`) và bản dịch lời thoại của bài nghe (`showTranslation && ...`) cùng mẫu "chỉ dựng sau khi bấm". B03-03 và B03-04 không đụng tới phần này: nếu B02-02 được duyệt sau thì áp dụng cho cả hai.
- `/sentry-test` có trong bản build production với tiêu đề của trang 404. Đã `noindex` và ngoài sitemap nên không hại SEO; có giữ trang thử lỗi trên production hay không là việc ngoài SEO.
- Chú thích của `ClientOnly` (`src/components/client-only/index.tsx`) ghi `These surfaces carry no SEO value, so skipping them at build time is fine`. Câu này đúng với phần bài tập, không đúng với cả trang: khi áp dụng batch này nên sửa chú thích cho khớp `seo.md` (trang đáng tìm thấy thì `fallback` là khung trang).

#### B03-01 · PHẢI SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji/:track/lesson-N/quiz` và `/kanji/:track/lesson-N/writing`: 180 bài x 2 loại x 2 tiếng = 720 trang
- **Cho:** cả hai
- **Vấn đề:** 720 trang (44% sitemap) `index, follow`, có trong sitemap, HTML trống: `<main>` rỗng, không `h1`. Cả 720 trang dùng mô tả của lộ trình (`track.intro`), nên mỗi mô tả lặp ở 22 đến 79 trang (`repeatedDescriptions`). Nội dung thật của chúng là câu hỏi trắc nghiệm sinh ngẫu nhiên từ các chữ của bài và một khung vẽ: không có gì mà trang bài kanji chưa có.
- **Đang là:** `.next-seo/server/app/vi/kanji/grade-1/lesson-1/quiz.html`: `mainWords: 0`, `robots: index, follow`, mô tả `80 chữ kanji được dạy ở lớp 1 tại Nhật: ...` (trùng 21 trang khác)
- **Nên là:** `robots: noindex, follow` và bỏ khỏi sitemap. Vẫn để liên kết từ trang bài kanji (`follow` giữ nguyên).
  - `isPersonalPage` nghĩa là "trang riêng của từng người học", không đúng với các trang này (ai mở cũng thấy cùng một công cụ). Thêm một hàm riêng cạnh nó trong `src/i18n/seo-meta.ts`, ví dụ `isPracticeOnlyPage(logicalPath)`: trang chỉ có công cụ luyện tập, nội dung của nó đã có ở trang bài. Thẻ robots và `src/app/sitemap.ts` cùng dùng một phép thử chung, ví dụ `isNoindexPage = isPersonalPage || isPracticeOnlyPage`, để hai nơi không lệch nhau.
  - Phép thử cho mẫu này: `KANJI_PAGE_PATH` khớp và nhóm thứ ba (`quiz` | `writing`) có giá trị. `/kanji/radicals/quiz` KHÔNG thuộc nhóm này (xem B03-06): nó được xử lý trước `KANJI_PAGE_PATH` trong `getKanjiPageSeo`, cần giữ thứ tự đó.
  - Không dựng khung trên server cho mẫu này: khung chỉ có `Kanji lớp 1 / Bài 1` và `Trắc nghiệm` (khoảng 8 từ), tức 720 trang gần giống hệt nhau chỉ khác số bài.
- **File:** `src/i18n/seo-meta.ts`, `src/app/sitemap.ts`, `.claude/rules/seo.md` (ghi loại trang thứ hai được `noindex` và tên hàm), `scripts/seo-pages.ts` không cần đổi (trang `noindex` vẫn giữ batch của nó)
- **Vì sao:** người học tìm "kanji lớp 1", "kanji 一 cách đọc" thì trang đáp đúng là trang bài kanji, không phải trang trắc nghiệm của nó. 720 trang trống trong sitemap làm công cụ tìm kiếm tốn lượt thu thập và làm loãng 360 trang bài kanji có nội dung. Không thêm thời gian build, không thêm lượt gọi hàm. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về mức Google đánh giá cả site theo tỉ lệ trang trống)

#### B03-02 · PHẢI SỬA · mẫu trang · đã áp dụng

- **Trang:** `/:level/lesson-N/vocabulary` và `/:level/lesson-N/grammar`: 50 bài x 2 loại x 2 tiếng = 200 trang
- **Cho:** cả hai
- **Vấn đề:** 200 trang `index, follow`, có trong sitemap, HTML trống. Mỗi trang dùng chung mô tả với trang viết câu của cùng bài (`sameDescriptionPages: 2`), và mô tả đó là `focus` của bài học, không nói trang luyện tập có gì. 4 mô tả `vi` và 14 mô tả `en` vượt 160 ký tự (dài nhất 171 và 221). Nội dung thật là bài nối từ, trắc nghiệm từ vựng và điền chỗ trống, đều sinh ngẫu nhiên từ từ vựng và câu ví dụ của trang bài học.
- **Đang là:** `.next-seo/server/app/vi/n5/lesson-1/vocabulary.html`: `mainWords: 0`, tiêu đề `Nihongoes | JLPT N5 | Bài 1 | Luyện từ vựng`, mô tả là `focus` của bài 1
- **Nên là:** người dùng chọn MỘT hướng.
  - **A. `noindex, follow` và bỏ khỏi sitemap (tôi khuyên hướng này).** Thêm hai loại trang này vào `isPracticeOnlyPage` của B03-01: `COURSE_LESSON_PATH` khớp và `section` là `vocabulary` hoặc `grammar`. Lý do: phần dựng được trên server chỉ là khung (`JLPT N5 / Bài 1`, `Luyện từ vựng`, khoảng 8 từ), còn câu hỏi thì ngẫu nhiên nên không vào HTML được. 200 trang 8 từ chỉ khác nhau số bài là nội dung mỏng lặp lại, và chúng tranh cùng câu tìm kiếm (`từ vựng bài 5`) với trang bài học, nơi có đủ danh sách từ. Khi đó Q01-03 không còn cần cho hai loại trang này.
  - **B. Dựng khung trên server, như 5 trang bài tập kana (B02-01).** `page.tsx` lấy `lesson` bằng `getLesson(level, lessonId, locale)` và truyền `fallback` cho `ClientOnly`: `<PageContainer><Stack spacing={3}><LessonQuizHeader level lesson section="vocabulary" /></Stack></PageContainer>` (breadcrumb, `h1`, `BreadcrumbList`). Kèm mô tả riêng của Q01-03 cho `/vocabulary` và `/grammar` (câu chữ đã có ở Q01-03, 119 đến 131 ký tự), vì khi trang được lập chỉ mục thì mô tả riêng mới có ích. Hợp nếu người dùng muốn mọi trang luyện tập cùng một cách xử lý với bài tập kana. Nhược điểm: 200 trang vẫn chỉ có khoảng 8 từ trong HTML.
- **File:** hướng A: `src/i18n/seo-meta.ts`, `src/app/sitemap.ts`. Hướng B: `src/app/[locale]/[jlptLevel]/[lessonId]/vocabulary/page.tsx`, `grammar/page.tsx`, `src/features/course/shared/index.tsx` (`LessonQuizHeader`), `src/i18n/seo-meta.ts` (`getCourseLessonSeo`, nhánh có `section`), `src/i18n/messages/course.ts`
- **Vì sao:** 5 trang bài tập kana được dựng khung vì mỗi trang là một ý định tìm riêng (`hiragana quiz`, `luyện viết hiragana`). 100 trang luyện từ vựng theo bài thì không: ý định tìm là "từ vựng bài N", đã có trang bài học đáp. Trang bài học vẫn dẫn tới chúng bằng ba nút luyện tập, người học không mất gì. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lượng tìm kiếm cho "bài tập từ vựng bài N": chưa có Search Console)

#### B03-03 · PHẢI SỬA · mẫu trang · đã áp dụng

- **Trang:** `/listening/:level/:id`: 38 bài nghe x 2 tiếng = 76 trang
- **Cho:** cả hai
- **Vấn đề:** 76 trang `index, follow`, có trong sitemap, HTML trống (`mainWords: 0`, không `h1`, không JSON-LD). Đây là mẫu trống có giá trị tìm kiếm cao nhất của batch: mỗi bài là nội dung do site tự viết, không trang nào khác có (tình huống, 4 đến 6 câu hỏi tiếng Nhật, lời thoại 13 đến 58 dòng có furigana). Mô tả `/listening` đang hứa "có câu hỏi và lời thoại", nhưng crawler và AI không thấy câu nào.
- **Đang là:** `src/app/[locale]/listening/[level]/[id]/page.tsx`: `<ClientOnly><ListeningExercisePage ... /></ClientOnly>`, HTML `<main>` rỗng
- **Nên là:** `ClientOnly` nhận `fallback` là chính trang ở trạng thái lúc mới mở, dựng từ cùng các component để khi trình duyệt thay vào không có gì nhảy:
  - Phần đầu: `PageBreadcrumb` (`Luyện nghe / JLPT N5 / 1`), `h1` (`exercise.title`), câu giới thiệu (`exercise.intro`). Tách phần này của `ExercisePage` thành một component dùng chung cho `fallback` và trang thật.
  - `h2` `Câu hỏi` và các câu hỏi: 34 bài nghe dài dùng `ListeningQuestions` (câu hỏi và 4 lựa chọn tiếng Nhật, không có gì ngẫu nhiên, trạng thái đầu là chưa chọn). 4 bài dạng đề JLPT (`exercise.drill`) dựng đúng thứ trang đang in lúc đầu (`ListeningDrillQuestions`), không hơn.
  - Lời thoại: `CollapsibleSection` `Lời thoại` đang đóng, bên trong là các `TranscriptLine` (`active={false}`, không bản dịch). `Collapse` của MUI vẫn giữ nội dung trong DOM khi đóng, nên lời thoại có trong HTML mà người học vẫn thấy đúng như hiện nay (đóng sẵn, bấm mới mở). KHÔNG đưa lời thoại của 4 bài dạng đề JLPT vào `fallback`: trang chỉ hiện lời thoại của chúng sau khi xem kết quả (`listening.md`: làm như đề thật), HTML nên theo đúng điều đó.
  - Không dựng trong `fallback`: thanh phát (`BottomBar`, cần biết trình duyệt có giọng đọc không), dòng `listening.speechOff`, `timings` (không cần cho HTML tĩnh).
  - `fallback` không đọc `localStorage` (cài đặt bản dịch), nên không lệch hydration: nó chỉ là thứ server dựng, trình duyệt thay bằng trang thật sau khi hydrate.
- **File:** `src/app/[locale]/listening/[level]/[id]/page.tsx`, `src/app/[locale]/listening/[level]/[id]/_components/listening-exercise-page.tsx` (tách phần đầu và phần tĩnh), `transcript-line.tsx`, `listening-questions.tsx` nếu cần, `.claude/rules/seo.md` (ghi mẫu `fallback` này cạnh mẫu bài tập kana)
- **Vì sao:** "luyện nghe tiếng Nhật N5 có lời thoại", "JLPT N5 listening practice with transcript" là thứ người học tìm, và lời thoại có furigana là đoạn AI trích được. Lời thoại nằm trong khối thu gọn mà người đọc mở được bằng một nút nhìn thấy, không phải chữ ẩn. HTML mỗi trang nặng thêm vài chục KB, không thêm lượt gọi hàm; thời gian build tăng không đáng kể (76 trang). Cần chạy `e2e/pages-smoke.spec.ts` trên bản build production. Tiêu đề và mô tả của mẫu này ở B03-08. (`CHẮC` về hiện trạng và về việc `Collapse` giữ nội dung trong DOM theo mã nguồn `CollapsibleSection`, `KHÔNG CHẮC` về việc từng crawler của AI có lấy chữ trong khối đang đóng hay không)

#### B03-04 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/:level/lesson-N/sentences`: 50 bài x 2 tiếng = 100 trang
- **Cho:** cả hai
- **Vấn đề:** 100 trang `index, follow`, có trong sitemap, HTML trống. Khác với hai trang luyện tập kia, trang viết câu không có gì ngẫu nhiên và không đọc gì từ trình duyệt: nó in sẵn mọi câu của bài (6 đến 25 câu mỗi bài, ví dụ bài 1: `Tôi là sinh viên.`, `Anh Alex là nhân viên công ty.`), bấm vào câu thì hiện đáp án. Nó nằm trong `ClientOnly` chỉ vì cùng khuôn với hai trang kia. Mô tả là `focus` của bài học, trùng với hai trang luyện tập còn lại.
- **Đang là:** `src/app/[locale]/[jlptLevel]/[lessonId]/sentences/page.tsx`: `<ClientOnly><SentenceWritingPage level writing /></ClientOnly>`, HTML `<main>` rỗng
- **Nên là:** người dùng chọn MỘT hướng.
  - **A. Dựng cả trang trên server (tôi khuyên hướng này).** Bỏ `ClientOnly` ở `sentences/page.tsx`: `SentenceWritingPage` không dùng `localStorage`, `Math.random` hay `Date`, nên dựng trên server được nguyên trang (breadcrumb, `h1` `Viết câu`, danh sách câu đánh số trong `<ol>`). Nếu kiểm trên bản build production thấy lệch hydration thì lùi về cách `fallback` là chính trang. Kèm mô tả riêng của Q01-03 cho `/sentences` (câu chữ đã có ở Q01-03: `Luyện viết câu JLPT N5 theo bài 5 giáo trình Minna no Nihongo: dịch từng câu tiếng Việt sang tiếng Nhật rồi xem đáp án.`, 119 ký tự, và bản `en` 128 ký tự). Tiêu đề giữ nguyên, không có tên sách (`seo.md`). Đáp án tiếng Nhật vẫn chỉ dựng sau khi bấm: phần đó thuộc B02-02 (đang `hoãn`).
  - **B. `noindex, follow` và bỏ khỏi sitemap**, cùng nhóm `isPracticeOnlyPage` với B03-02. Hợp nếu người dùng muốn cả ba trang luyện tập của bài cùng một cách xử lý. Mất: 100 trang có nội dung riêng không được tìm thấy.
- **File:** hướng A: `src/app/[locale]/[jlptLevel]/[lessonId]/sentences/page.tsx`, `src/i18n/seo-meta.ts` (`getCourseLessonSeo`: mô tả riêng khi `section === 'sentences'`), `src/i18n/messages/course.ts`. Hướng B: `src/i18n/seo-meta.ts`, `src/app/sitemap.ts`
- **Vì sao:** sửa ít (một file) mà 100 trang từ 0 từ thành trang có danh sách câu riêng của từng bài. Giá trị tìm kiếm vừa phải ("bài tập dịch câu tiếng Nhật bài 5"), nên mức là `NÊN SỬA` chứ không phải `PHẢI SỬA`. HTML chỉ có câu đề bằng tiếng Việt hoặc tiếng Anh, chưa có câu tiếng Nhật, cho tới khi B02-02 được quyết. (`CHẮC` về hiện trạng và về việc component không đọc trạng thái trình duyệt, `KHÔNG CHẮC` về hydration cho tới khi chạy e2e trên bản build production)

#### B03-05 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/mock-test/:level/:id`: 5 đề (3 đề N5, 2 đề N4) x 2 tiếng = 10 trang
- **Cho:** cả hai
- **Vấn đề:** 10 trang `index, follow`, có trong sitemap, HTML trống (`mainWords: 0`, không `h1`). Mở trang là phần thi 1 bắt đầu tính giờ ngay, không có màn hình giới thiệu (`mock-tests.md`, per the user's choice: trang `/mock-test` mô tả đề). Người từ kết quả tìm kiếm vào thẳng đây sẽ gặp đồng hồ đang chạy mà chưa đọc gì về đề.
- **Đang là:** `src/app/[locale]/mock-test/[level]/[testId]/page.tsx`: `<ClientOnly><MockTestPage ... /></ClientOnly>`, tiêu đề `Nihongoes | Thi thử JLPT N5 | Đề thi thử N5 số 1`
- **Nên là:** người dùng chọn MỘT hướng. Cả hai đều giữ lựa chọn "mở đề là bắt đầu ngay".
  - **A. `noindex, follow` và bỏ khỏi sitemap (tôi khuyên hướng này).** Thêm `MOCK_TEST_PAGE_PATH` vào `isPracticeOnlyPage` của B03-01. Trang để tìm thấy cho "đề thi thử JLPT N5" là `/mock-test`: nó đã có cấu trúc đề, cách tính điểm, hai lưu ý (đồng hồ chạy ngay, bật tiếng) và liên kết tới từng đề trong HTML. Đề thi là giấy thi có giờ, hiện từng phần một và cần `Date.now()`, nên không dựng trên server được mà không đổi cách trang chạy.
  - **B. Dựng khung trên server:** `fallback` là `PageBreadcrumb` (`Thi thử JLPT`) và `h1` (`test.title`), đúng thứ trang đang hiện phía trên giấy thi. HTML mỗi trang chỉ có khoảng 8 từ. Không thêm bảng cấu trúc đề vào khung: trang thật không hiện nó, HTML không nên nói khác trang.
- **File:** hướng A: `src/i18n/seo-meta.ts`, `src/app/sitemap.ts`. Hướng B: `src/app/[locale]/mock-test/[level]/[testId]/page.tsx`, `_components/mock-test-page.tsx` (tách phần đầu)
- **Vì sao:** chỉ 10 trang, nên tác động lên cả site nhỏ. Lý do chính của hướng A là trải nghiệm: kết quả tìm kiếm nên đưa người học tới trang giải thích đề trước, không phải vào giữa một bài thi đang tính giờ. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lượng tìm kiếm cho từng đề riêng)

#### B03-06 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/kanji/radicals/quiz` (2 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** trang `index, follow`, có trong sitemap, HTML trống (`mainWords: 0`, không `h1`). Tiêu đề và mô tả dùng chung với trang bộ thủ: mô tả là câu dẫn 243 / 265 ký tự của `/kanji/radicals` (`sameDescriptionPages: 1`), bị cắt và không nói đây là bài trắc nghiệm.
- **Đang là:** `Nihongoes | Kanji | Trắc nghiệm bộ thủ` (38) / `Nihongoes | Kanji | Radical quiz` (32), mô tả `Mỗi kanji chỉ được xếp vào một trong 214 bộ thủ (bushu)...` (243 / 265)
- **Nên là:** giữ `index`, dựng khung trên server như 5 trang bài tập kana, và cho trang tiêu đề, mô tả riêng.
  - `fallback` của `ClientOnly`: `PageBreadcrumb` (`Kanji / Bộ thủ`, mục `Bộ thủ` trỏ về `/kanji/radicals` vì server không biết phạm vi người học đã chọn) và `h1` `Trắc nghiệm bộ thủ`. Tách phần đầu của `RadicalQuizPage` thành component dùng chung. Không thêm chữ mới lên trang.
  - Tiêu đề `vi`: `Nihongoes | Trắc nghiệm 214 bộ thủ kanji` (40 ký tự)
  - Tiêu đề `en`: `Nihongoes | Kanji Radicals Quiz: All 214 Radicals` (49 ký tự)
  - Mô tả `vi`: `Trắc nghiệm bộ thủ kanji: nhìn một bộ thủ rồi chọn đúng nghĩa của nó. Luyện 57 bộ thông dụng trước, hoặc chọn một khoảng trong 214 bộ theo số thứ tự.` (149 ký tự)
  - Mô tả `en`: `A kanji radical quiz: see a radical and pick its meaning. Start with the 57 most common radicals, or choose a range of the 214 by number.` (137 ký tự)
- **File:** `src/app/[locale]/kanji/radicals/quiz/page.tsx`, `_components/radical-quiz.tsx`, `src/i18n/messages/seo.ts` (khóa mới), `src/i18n/seo-meta.ts` (`getKanjiPageSeo`, nhánh `/kanji/radicals/quiz`)
- **Vì sao:** khác với 360 trang trắc nghiệm của từng bài kanji, đây là MỘT trang cho một ý định tìm riêng ("trắc nghiệm bộ thủ", "kanji radicals quiz"), nên đáng giữ trong chỉ mục. Mô tả khớp mã nguồn: hỏi từ chữ sang nghĩa, phạm vi mặc định `Bộ thông dụng (57)` hoặc `Theo số thứ tự` (`kanji.md`). Số 57 đổi khi `COMMON_RADICAL_NUMBERS` đổi (`seo.md`: sửa câu khi số liệu đổi). Sau khi sửa HTML vẫn chỉ có khoảng 6 từ, nên phần chính của đề xuất là tiêu đề và mô tả. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lượng tìm kiếm)

#### B03-07 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/kanji/:track/lesson-N`: 180 bài x 2 tiếng = 360 trang
- **Cho:** tìm kiếm
- **Vấn đề:** cả 180 bài kanji dùng mô tả của lộ trình (`track.intro`), nên mô tả không nói bài này dạy chữ nào và lặp ở mọi bài của lộ trình (7 đến 26 bài một mô tả, cộng thêm trang trắc nghiệm và luyện viết: `sameDescriptionPages: 21` ở lớp 1). 25 mô tả mỗi tiếng vượt 160 ký tự (cả 25 bài của Kanken ４級: 249 / 256 ký tự).
- **Đang là:** mọi bài của `Kanji lớp 1`: `80 chữ kanji được dạy ở lớp 1 tại Nhật: con số, thiên nhiên, cơ thể và những điều cơ bản hằng ngày.` / `The 80 kanji taught in first grade in Japan: ...`
- **Nên là:** mô tả sinh từ dữ liệu của bài (số chữ, các chữ, chủ đề, lộ trình, số bài). Chỉ đổi thẻ mô tả, trang không đổi.
  - Mẫu `vi`: `Bài {N} {lộ trình}, chủ đề {tên bài}: {số chữ} chữ {các chữ viết liền}. Mỗi chữ có nghĩa, âm ON, âm KUN và từ ví dụ.`
  - Mẫu `en`: `{track}, lesson {N}, {title}: {count} kanji ({the kanji}), each with its meaning, on'yomi and kun'yomi readings and example words.`
  - Ví dụ lớp 1 bài 1 `vi`: `Bài 1 Kanji lớp 1, chủ đề Số đếm & tiền: 13 chữ 一二三四五六七八九十百千円. Mỗi chữ có nghĩa, âm ON, âm KUN và từ ví dụ.` (107 ký tự)
  - Ví dụ lớp 1 bài 1 `en`: `Grade 1 kanji, lesson 1, Numbers and money: 13 kanji (一二三四五六七八九十百千円), each with its meaning, on'yomi and kun'yomi readings and example words.` (141 ký tự)
  - Đo trên cả 180 bài: `vi` 101 đến 131 ký tự, không bài nào vượt 160. `en` 131 đến 175, 6 bài vượt 160: với các bài đó bỏ vế cuối (`, each with ...`), cùng cách `MAX_DESCRIPTION_LENGTH` đang làm cho bài học JLPT. Bài nhiều chữ nhất có 22 chữ, viết liền nên luôn đủ chỗ cho cả danh sách.
  - Trang lộ trình (`/kanji/grade-1`) giữ `track.intro`. Trang `/quiz` và `/writing` không cần mô tả riêng nếu B03-01 được duyệt.
- **File:** `src/i18n/seo-meta.ts` (`getKanjiPageSeo`: nhánh có `lessonId` và không có `section`), `src/i18n/messages/kanji.ts` hoặc `seo.ts` (hai khóa mới; `kanji` không đổi dạng số nhiều nên tiếng Anh không cần ICU plural)
- **Vì sao:** người tìm một chữ kanji (`漢字 円 cách đọc`) thấy chính chữ đó trong đoạn trích thì dễ bấm hơn, và mô tả riêng bỏ được 18 nhóm mô tả trùng trong `site.json`. Mọi điều mô tả nói đều có trên trang: thẻ kanji có dòng nghĩa, `Âm ON`, `Âm KUN` (`KANJI_SHOW_ON_KUN_READINGS` đang bật) và từ ví dụ. Số chữ lấy từ `lesson.kanji.length` nên không sai khi bài đổi. `getKanjiPageSeo` đã tải sẵn dữ liệu bài, không thêm thời gian build. (`CHẮC` về hiện trạng và số đo, `KHÔNG CHẮC` về mức cải thiện lượt bấm)

#### B03-08 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/listening/:level/:id`: 38 bài x 2 tiếng = 76 trang
- **Cho:** tìm kiếm
- **Vấn đề:** mô tả là câu tình huống một dòng trên trang (35 đến 82 ký tự `vi`, 45 đến 92 `en`; 31 / 38 trang `vi` dưới 70 ký tự): nó không nói đây là bài nghe, cấp nào, có câu hỏi và lời thoại. Tiêu đề dành 30 ký tự cho `Listening practice | JLPT N5 |`, nên 20 / 38 tiêu đề `en` và 2 `vi` vượt 60 (dài nhất 74 và 64).
- **Đang là:** `Nihongoes | Luyện nghe | JLPT N5 | Tự giới thiệu` (48) / `Nihongoes | Listening practice | JLPT N5 | Self-introduction` (60), mô tả `Park tự giới thiệu trong ngày đầu đi làm ở công ty mới.` (55) / `Park introduces himself on his first day at a new company.` (58)
- **Nên là:** (chỉ đổi thẻ tiêu đề và mô tả; `h1` và câu giới thiệu trên trang giữ nguyên)
  - Mẫu tiêu đề: `Nihongoes | Luyện nghe JLPT N5 | {tên bài}` / `Nihongoes | JLPT N5 Listening | {title}`. Ví dụ: `Nihongoes | Luyện nghe JLPT N5 | Tự giới thiệu` (46) / `Nihongoes | JLPT N5 Listening | Self-introduction` (49). Đo trên 38 bài: còn 1 tiêu đề `vi` (62) và 3 tiêu đề `en` (dài nhất 63) vượt 60, đều là 4 bài dạng đề JLPT có `もんだい` trong tên.
  - Mẫu mô tả `vi`: `Bài nghe JLPT N5 ({dạng bài}): {câu giới thiệu} Có câu hỏi và lời thoại tiếng Nhật.`
  - Mẫu mô tả `en`: `JLPT N5 listening practice ({kind}): {intro} With questions and a Japanese transcript.`
  - Ví dụ `vi`: `Bài nghe JLPT N5 (Độc thoại): Park tự giới thiệu trong ngày đầu đi làm ở công ty mới. Có câu hỏi và lời thoại tiếng Nhật.` (121 ký tự)
  - Ví dụ `en`: `JLPT N5 listening practice (Monologue): Park introduces himself on his first day at a new company. With questions and a Japanese transcript.` (140 ký tự)
  - `{dạng bài}` là nhãn đang có của `listening.kinds.*` (`Độc thoại`, `Hội thoại`, `Điện thoại`, `Hỏi đường`, `Kể chuyện`...; 4 dạng đề JLPT giữ tên chính thức `課題理解`...). Đo trên 38 bài: `vi` 101 đến 145 ký tự, `en` 130 đến 171, 2 bài `en` vượt 160: với các bài đó bỏ câu cuối.
- **File:** `src/i18n/seo-meta.ts` (`getListeningPageSeo`), `src/i18n/messages/seo.ts` hoặc `listening.ts` (khóa mới cho hai mẫu câu), `.claude/rules/navigation.md` nếu rule ghi mẫu tiêu đề cũ
- **Vì sao:** cấp JLPT và chữ "luyện nghe" / "listening" nằm cạnh nhau ở đầu tiêu đề đúng với cách người học gõ (`luyện nghe N5`, `JLPT N5 listening`). Câu "có lời thoại" chỉ đúng với crawler khi B03-03 được làm; với người học thì trang vốn có lời thoại. Nếu B03-03 không được duyệt thì đề xuất này mất gần hết tác dụng. (`CHẮC` về hiện trạng và số đo, `KHÔNG CHẮC` về lượng tìm kiếm)

#### B03-09 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/kanji/radicals` (2 trang với `/vi`)
- **Cho:** tìm kiếm
- **Vấn đề:** đây là trang nhiều nội dung nhất của batch (214 bộ thủ, 12.790 từ `vi`), nhưng mô tả là nguyên câu dẫn 243 / 265 ký tự nên bị cắt ở khoảng 160, và phần hiện ra không nói trang có bảng đủ 214 bộ. Tiêu đề không có con số 214, cụm người học hay gõ nhất (`214 bộ thủ`).
- **Đang là:** `Nihongoes | Kanji | Bộ thủ kanji (部首)` (37) / `Nihongoes | Kanji | Kanji radicals (部首)` (39), mô tả `Mỗi kanji chỉ được xếp vào một trong 214 bộ thủ (bushu), thường là phần gợi nghĩa của chữ: ...` (243 / 265)
- **Nên là:** (chỉ đổi thẻ tiêu đề và mô tả; `h1` và câu dẫn trên trang giữ nguyên)
  - Tiêu đề `vi`: `Nihongoes | 214 bộ thủ kanji: nghĩa, âm Hán Việt, biến thể` (58 ký tự)
  - Tiêu đề `en`: `Nihongoes | The 214 Kanji Radicals: Meanings and Variants` (57 ký tự)
  - Mô tả `vi`: `Bảng 214 bộ thủ kanji (部首) xếp theo số nét: âm Hán Việt, nghĩa, biến thể và các kanji thuộc từng bộ. Có đánh dấu 57 bộ thông dụng và bài trắc nghiệm.` (149 ký tự)
  - Mô tả `en`: `All 214 kanji radicals (部首) by stroke count: the meaning, variant forms and kanji filed under each one. The 57 most common are marked, and there is a quiz.` (155 ký tự)
- **File:** `src/i18n/messages/seo.ts` (khóa mới), `src/i18n/seo-meta.ts` (`getKanjiPageSeo`, nhánh `/kanji/radicals`), `.claude/rules/navigation.md` nếu cần ghi trang này có tiêu đề riêng như các trang kana
- **Vì sao:** mọi điều trong mô tả đều có trên trang: nhóm theo số nét là cách xếp mặc định, thẻ có `Âm Hán Việt` (chỉ bản `vi`, bản `en` không nhắc theo `english-copy.md`), `Nghĩa`, `Biến thể`, `Kanji thuộc bộ này`, nhãn `Thông dụng`, và thẻ dẫn sang bài trắc nghiệm. Câu dẫn trên trang nói `khoảng 60 bộ thông dụng nhất`, mô tả nói đúng số 57 của nhãn: số này phải sửa khi `COMMON_RADICAL_NUMBERS` đổi. (`CHẮC` về hiện trạng và số ký tự, `KHÔNG CHẮC` về lượng tìm kiếm)

#### B03-10 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** bài kanji (360 trang), bài nghe (76 trang, khi B03-03 được làm), `/kanji-n5/unit-1` (2 trang)
- **Cho:** cả hai
- **Vấn đề:** phần còn dở của B02-06. `PageBreadcrumb` đã có prop `pageName`, nhưng ba mẫu này chưa truyền, nên mục cuối của `BreadcrumbList` chỉ là `h1`, không nói trang nào: bài kanji bỏ mất `Bài 1` (mục không có liên kết bị lược), unit chỉ còn `Unit 1`.
- **Đang là:**
  - Bài kanji: `{"position":2,"name":"Số đếm & tiền","item":".../vi/kanji/grade-1/lesson-1"}` trong khi trang hiện `Kanji lớp 1 / Bài 1` rồi `h1` `Số đếm & tiền`
  - Kanji N5: `{"position":2,"name":"Unit 1", ...}`
  - Bài nghe: chưa có JSON-LD nào (HTML trống); theo mã nguồn sẽ là `Luyện nghe` -> `Tự giới thiệu`, bỏ mất `JLPT N5 / 1`
- **Nên là:** truyền `pageName`, chỉ dùng chữ đang hiện trên trang:
  - Bài kanji: `Bài 1: Số đếm & tiền` / `Lesson 1: Numbers and money` (đúng chuỗi `lessonHeading` ở cuối thẻ `<title>`)
  - Bài nghe: `JLPT N5: Tự giới thiệu` / `JLPT N5: Self-introduction`
  - Kanji N5: `Unit 1: 日月火水木金土山川田` (đúng phần cuối thẻ `<title>`; hàng chữ này hiện ngay dưới `h1`)
- **File:** `src/app/[locale]/kanji/[track]/[lessonId]/page.tsx`, `src/app/[locale]/listening/[level]/[id]/_components/listening-exercise-page.tsx`, `src/app/[locale]/kanji-n5/unit-1/page.tsx`
- **Vì sao:** như B02-06: JSON-LD nên nói đủ thứ người đọc thấy, và tên `Số đếm & tiền` đứng riêng không cho biết đây là bài nào của lộ trình nào. Lợi ích chủ yếu là dữ liệu đúng cho máy đọc. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích nhìn thấy được)

#### B03-11 · TÙY CHỌN · trang · hoãn (thay bằng B04-01)

- **Trang:** `/kanji-n5/unit-1` (2 trang với `/vi`), và mọi unit thêm sau này
- **Cho:** tìm kiếm
- **Vấn đề:** mô tả của unit là câu dẫn chung của cả series (`kanjiN5.intro`), 60 ký tự ở bản `vi` (dưới 70), không nói unit dạy chữ nào và có gì. Unit thứ hai sẽ trùng mô tả với unit này.
- **Đang là:** `Học kanji qua những từ và mẫu câu đã gặp trong khóa JLPT N5.` (60) / `Learn kanji through words and sentences you have already met in the JLPT N5 course.` (83)
- **Nên là:** mô tả sinh từ dữ liệu unit (số unit, các chữ, bài phải học trước), chỉ đổi thẻ mô tả:
  - `vi`: `Kanji N5 Unit 1: 10 chữ 日月火水木金土山川田 với cách đọc, cách viết, cách dùng trong câu và bài kiểm tra cuối unit. Học sau bài 5 của khóa JLPT N5.` (138 ký tự)
  - `en`: `Kanji N5 Unit 1: the 10 kanji 日月火水木金土山川田 with readings, writing practice, example sentences and a unit quiz. Study it after Lesson 5 of the JLPT N5 course.` (155 ký tự)
- **File:** `src/i18n/seo-meta.ts` (`getKanjiN5PageSeo`), `src/i18n/messages/kanji-n5.ts` (khóa mới)
- **Vì sao:** các phần được nhắc đều là tiêu đề phần trên trang (`読み方`, `書き方`, `使い方`, `ユニット１ クイズ`), và `Học sau bài 5 của khóa N5` là dòng đang hiện dưới `h1`. Tác động nhỏ vì mới có một unit; làm bây giờ thì unit sau có sẵn mẫu. Tiêu đề `Nihongoes | Kanji N5 | Unit 1: 日月火水木金土山川田` (41) đã tốt, giữ nguyên. (`CHẮC` về hiện trạng)

#### B03-12 · TÙY CHỌN · mẫu trang · hoãn

- **Trang:** `/kanji/:track`: 10 lộ trình x 2 tiếng = 20 trang
- **Cho:** tìm kiếm
- **Vấn đề:** (1) Tiêu đề lặp chữ `Kanji` và không nói lộ trình có gì: `Nihongoes | Kanji | Kanji lớp 1`. (2) Mô tả của `/kanji/kanken-4` là câu dẫn dài 249 / 256 ký tự, bị cắt.
- **Đang là:** `Nihongoes | Kanji | Kanji lớp 1` (31) / `Nihongoes | Kanji | Grade 1 kanji` (33); mô tả Kanken ４級: `313 chữ jōyō trung học đầu tiên (...), học sau 1026 chữ tiểu học. Vì Nhật không ấn định lớp cố định cho nhóm này, chúng theo lộ trình Kanken thông dụng: học tập, xã hội, cơ thể và các khái niệm trừu tượng.`
- **Nên là:** (chỉ đổi thẻ tiêu đề và mô tả)
  - Mẫu tiêu đề: `Nihongoes | {lộ trình}: {số chữ} chữ trong {số bài} bài học` / `Nihongoes | {track}: {count} kanji in {lessons} lessons`. Ví dụ: `Nihongoes | Kanji lớp 1: 80 chữ trong 7 bài học` (47) / `Nihongoes | Grade 1 kanji: 80 kanji in 7 lessons` (48). Dài nhất: `Nihongoes | Kanji Kanken 準２級: 328 chữ trong 26 bài học` (54) / `Nihongoes | Kanji Kanken Level 4: 313 kanji in 25 lessons` (57). Hai con số lấy từ dữ liệu lộ trình.
  - Mô tả riêng cho thẻ meta của Kanken ４級 (câu dẫn trên trang giữ nguyên): `313 chữ jōyō trung học đầu tiên (Kỳ thi năng lực Kanji cấp ４級, tương đương lớp 7), học sau 1026 chữ tiểu học, theo lộ trình Kanken thông dụng.` (142 ký tự) / `The first 313 secondary-school jōyō kanji (Kanken Level 4, about 7th grade), studied after the 1,026 elementary kanji, in the common Kanken order.` (146 ký tự)
- **File:** `src/i18n/seo-meta.ts` (`getKanjiPageSeo`, nhánh không có `lessonId`), `src/i18n/messages/kanji.ts` (khóa mẫu tiêu đề), `src/constants/kanji/track-meta.ts` (trường tùy chọn cho mô tả meta của `kanken-4`), `.claude/rules/navigation.md` (rule đang ghi tiêu đề trang con đứng sau tên trang cha)
- **Vì sao:** 9 trên 10 mô tả đã tốt (87 đến 118 ký tự, có số chữ và chủ đề), nên đây là việc nhỏ. Tiêu đề mới bỏ chữ lặp và thêm hai con số người học muốn biết trước khi bấm. Tên lộ trình Kanken viết bằng chữ số toàn chiều rộng (`４級`): tôi không kiểm được người học gõ `kanken 4 kyu`, `kanken cấp 4` hay `４級`, nên không đề nghị đổi tên. (`CHẮC` về hiện trạng và số ký tự, `KHÔNG CHẮC` về lợi ích)

#### B03-13 · TÙY CHỌN · mẫu trang · hoãn

- **Trang:** `/kanji/:track/lesson-N`: 360 trang
- **Cho:** AI
- **Vấn đề:** trang bài kanji chỉ có 3 tiêu đề: `h1` tên chủ đề, `h2` `Âm ON & Âm KUN` (ghi chú chung, lặp ở cả 180 bài, đứng đầu nội dung), `h2` `Luyện tập`. 7 đến 22 thẻ kanji, phần chính của trang, không có tiêu đề và không có `id`: máy không thấy trang chia theo từng chữ, và không có địa chỉ nào trỏ thẳng tới một chữ (chỉ từ ví dụ có `id="kanji-word:..."`).
- **Đang là:** `headings: ["h1: Số đếm & tiền", "h2: Âm ON & Âm KUN", "h2: Luyện tập"]`
- **Nên là:** trong `KanjiCard`, chữ kanji lớn là `h2` (`component="h2"`, kiểu chữ và kích thước giữ nguyên), và thẻ có `id` theo chữ (`id="kanji-一"`). Hình thức không đổi. Không thêm chữ nào.
- **File:** `src/components/kanji-card/index.tsx` (`KanjiCard` còn được nhập ở `quiz/_components/kanji-quiz.tsx`: kiểm thứ bậc tiêu đề ở đó, có thể cần prop chọn cấp tiêu đề)
- **Vì sao:** mỗi thẻ kanji là một đoạn trích được trọn vẹn (chữ, nghĩa, âm đọc, từ ví dụ); tiêu đề theo từng chữ giúp công cụ rút nội dung cắt đúng ranh giới, và `#kanji-一` cho phép dẫn thẳng tới một chữ. Tác động nhỏ: chữ và nội dung vốn đã có trong HTML theo đúng thứ tự. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

#### B03-14 · TÙY CHỌN · trang · đã áp dụng

- **Trang:** `/n5/mock-test` (2 trang với `/vi`, ngoài sitemap)
- **Cho:** tìm kiếm
- **Vấn đề:** địa chỉ cũ này là một trang gọi `redirect()` tới `/mock-test`, nên trả mã 307 (tạm thời), và bản build có một file HTML không tiêu đề, không canonical, không robots cho nó. Đã ghi nhận ở batch 01, nay nó nằm trong batch này nên thành đề xuất.
- **Đang là:** `src/app/[locale]/[jlptLevel]/mock-test/page.tsx`: `redirect(pathInLocale(MOCK_TEST_PATH, locale))`
- **Nên là:** xóa trang đó và thêm `/n5/mock-test` -> `/mock-test` vào `OLD_ADDRESSES` của `next.config.ts` với `permanent: true` (mã 308), cho cả hai tiếng như các địa chỉ cũ khác.
- **File:** `next.config.ts`, xóa `src/app/[locale]/[jlptLevel]/mock-test/page.tsx`, `scripts/seo-pages.ts` (bỏ dòng `/:level/mock-test` trong `templateOf` nếu có), `.claude/rules/mock-tests.md` (đang ghi `the old /n5/mock-test redirects to the hub`: vẫn đúng)
- **Vì sao:** chuyển hướng vĩnh viễn cho công cụ tìm kiếm biết địa chỉ cũ đã bỏ hẳn và chuyển tín hiệu sang địa chỉ mới. Tác động rất nhỏ: địa chỉ cũ không còn liên kết nội bộ nào trỏ tới và không có trong sitemap. Chuyển hướng trong `next.config.ts` chạy ở tầng định tuyến của Vercel, không tốn lượt gọi hàm. (`CHẮC` về hiện trạng theo mã nguồn, `KHÔNG CHẮC` là địa chỉ cũ còn được ai liên kết tới)

### Batch 02 (2026-12-27): `/alphabet/hiragana` .. `/n5/lesson-16`

50 trang, mỗi địa chỉ hai tiếng: 3 trang bảng chữ (`/alphabet/hiragana`, `/katakana`, `/combined`), trang `/alphabet/exercise` và 5 trang bài tập kana (`romaji`, `character`, `script-pair`, `writing`, `sentence`), 16 trang bài học `/n5/lesson-1` .. `/n5/lesson-16`.

- Nguồn: `tmp/seo/batch-02.json`, `tmp/seo/site.json` (2154 trang, sitemap 1646 địa chỉ), HTML trong `.next-seo/server/app/`, mã nguồn. Build `58MR9vwGsXgS7CK6BF5F5` lúc 18:14 (giờ Việt Nam), sau khi áp dụng batch 01 và câu hỏi 01. Mã nguồn trong working tree khớp với bản build. Không mở batch nào khác.
- Chưa có số liệu Search Console hay lượt truy cập, nên không đề xuất nào hứa thứ hạng. Không gọi ra mạng và không chạy trình duyệt: mọi nhận định là về HTML mà crawler không chạy JavaScript nhận được.
- Số đề xuất: 1 `PHẢI SỬA`, 6 `NÊN SỬA`, 5 `TÙY CHỌN`. Một đề xuất là `đổi rule` (B02-07), người dùng quyết.
- Câu chữ đề nghị ở B02-03 và B02-04 là tiêu đề và mô tả meta, nên có liệt kê thứ trang có. Chữ trên trang (`h1`, câu dẫn, tên thẻ) giữ nguyên. Mọi câu mới phải qua `translation-checker` và `trilingual-checker` trước khi áp dụng (`seo.md`).

Đã kiểm và đạt trên cả 50 trang: canonical trỏ về chính trang, `hreflang` đủ `en` / `vi` / `x-default` và khớp hai chiều, `html lang` đúng, `og:title` / `og:description` / `og:url` / `og:locale` đúng trang, có `twitter:card`, không trang nào dùng chung tiêu đề hay mô tả với trang khác (`sameTitlePages` và `sameDescriptionPages` đều 0), không có ảnh thiếu `alt` (không có ảnh), cả 50 trang có trong sitemap.

Đã kiểm và đạt trên 32 trang bài học: một `h1`, thứ bậc `h1` -> `h2` (Từ vựng, Mẫu câu, Ngữ pháp, Hội thoại, Luyện tập, Tham khảo) -> `h3` (từng điểm ngữ pháp, từng hội thoại, từng bảng tham khảo) đúng. Toàn bộ từ vựng, mẫu câu, lời giải thích ngữ pháp, bảng chia, câu ví dụ tiếng Nhật, hội thoại tiếng Nhật và phần tham khảo đều có trong HTML (969 đến 1797 từ mỗi trang), furigana nằm trong `<ruby><rt>`. Mỗi điểm ngữ pháp có `id` riêng (`#grammar-1`), liên kết về `/n5`, sang ba trang luyện tập, bài trước và bài sau đều có trong nội dung chính. Mô tả không còn trùng với ba trang luyện tập.

Ghi nhận, chưa thành đề xuất:

- **Độ nặng (bằng chứng mới cho B01-11, đang `hoãn`):** HTML trang bài học nặng 447 đến 523 KB, trong đó khoảng 148 KB (một phần ba) là prop `defaults` của `SaveCardScope`: danh sách mã card của MỌI collection dựng sẵn, lặp lại ở cả 100 trang bài học. Hai trang bài tập kana `character` và `script-pair` cũng mang 145 KB đó trong khi `<main>` trống (316 KB so với 141 KB của ba trang còn lại). Mọi trang còn mang 47 đến 50 KB chuỗi giao diện của tất cả namespace (trang trống đã nặng 140 KB). Đo sau khi nén gzip: trang bài học còn 68 đến 74 KB, trang bảng chữ 33 đến 35 KB, nên với SEO đây là việc nhỏ. Cùng nguyên nhân và cùng cách sửa với B01-11 (chỉ truyền thứ trang cần), không đổi mức ưu tiên của nó. (`CHẮC` về số đo)
- **Tiêu đề dài (B01-15, đang `hoãn`):** 14/16 tiêu đề bài học `vi` và 16/16 `en` vượt 60 ký tự (dài nhất 79 và 98). Phần bị cắt là tên bài: `JLPT N5 | Minna no Nihongo | Bài N` kết thúc ở ký tự 46 đến 50 nên vẫn hiện. Batch này vì vậy không thêm lý do để đảo thứ tự tiêu đề. Ba tiêu đề trang bài tập kana vượt 60 (62, 68, 69) được xử lý ở B02-04.
- **Giới hạn kích thước của Googlebot:** theo trí nhớ của tôi, đầu năm 2026 tài liệu của Google ghi Googlebot cho Google Search chỉ đọc 2 MB đầu của một file HTML (chưa nén). Mọi trang của batch này dưới 0,6 MB. `/vocabulary` (batch 01, 3,4 MB) thì vượt: nếu con số 2 MB đúng, phần cuối danh sách từ không được lập chỉ mục. Cần người dùng xem lại tài liệu của Google trước khi coi đây là lỗi. (`KHÔNG CHẮC`)
- Thẻ từ vựng là các `div`, bảng kana là lưới `div` chứ không phải `<ul>` hay `<table>`. Chữ rút ra vẫn đúng thứ tự (`あ a い i`, `行きます đi`) nên không đề nghị đổi.
- Ba nút luyện tập cuối bài (`Từ vựng`, `Ngữ pháp`, `Viết câu`) dẫn tới các trang đang trống trong HTML (ghi nhận ở câu hỏi 01). Chữ của liên kết để batch 03 đến 05 xét cùng các trang đó.
- Chưa có JSON-LD nào ngoài `BreadcrumbList` trên trang bài học. `LearningResource` thuộc Q01-04 (đang `hoãn`), không nêu lại.

#### B02-01 · PHẢI SỬA · mẫu trang · đã áp dụng

- **Trang:** `/alphabet/exercise/romaji`, `/character`, `/script-pair`, `/writing`, `/sentence` (10 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** cả 10 trang có trong sitemap, `index, follow`, nhưng HTML không có gì: `<main>` rỗng (`mainWords: 0`, `h1: []`, `headingCount: 0`). `page.tsx` bọc cả trang trong `<ClientOnly>` không có `fallback`, nên `h1` và câu dẫn cũng chỉ hiện sau khi chạy JavaScript. Cùng loại lỗi với B01-03.
- **Đang là:** `.next-seo/server/app/vi/alphabet/exercise/romaji.html`: `<main ...><!--$--><!--/$--></main>`
- **Nên là:** phần đầu trang dựng trên server, phần bài tập vẫn dựng ở trình duyệt. Cách ít sửa nhất: mỗi `page.tsx` truyền cho `ClientOnly` một `fallback` là `<ExercisePageLayout>` với đúng `title`, `subtitle` và `note` mà trang đang hiện (lấy bằng `getTranslations`), không có `controls` và `children`. Không thêm chữ mới nào: `h1` (`Điền romaji`), câu dẫn (`Luyện đọc kana thành romaji.`), dòng chú thích (`Seion là 46 kana cơ bản...`, ba gợi ý của trang đọc câu, ghi chú thứ tự nét của trang luyện viết) đều là chữ đang có trên trang. `ExercisePageLayout` không có `'use client'` nên dựng được trên server. Khi trang mở, phần đầu đứng yên và bài tập hiện ra bên dưới.
  - Cách khác, tôi không khuyên: `noindex, follow` và bỏ 10 trang khỏi sitemap. Khác với trang `/review` và collection, đây không phải trang riêng của từng người: ai mở cũng thấy cùng một bài tập, và "luyện tập hiragana", "hiragana quiz", "hiragana writing practice" là thứ người mới học tìm. Nếu người dùng vẫn chọn `noindex` thì thêm 5 địa chỉ này vào một hàm cạnh `isPersonalPage` và B02-04 chỉ còn cần cho trang `/alphabet/exercise`.
- **File:** 5 file `src/app/[locale]/alphabet/exercise/<kind>/page.tsx`, `src/features/alphabet/exercise/exercise-page-layout.tsx` (nếu cần tách phần đầu), `.claude/rules/seo.md` (ghi mẫu `fallback` này cạnh mẫu của `/flashcards`)
- **Vì sao:** trang trong sitemap mà không có `h1` và không có chữ thì công cụ tìm kiếm phải chạy JavaScript mới biết trang nói gì, còn crawler của AI thấy trang trắng. Sau khi sửa, mỗi trang vẫn chỉ có khoảng 20 đến 60 từ trong HTML (đây là công cụ luyện tập, không phải bài viết), nên tiêu đề và mô tả ở B02-04 là phần còn lại của việc này. Không thêm thời gian build đáng kể, không thêm lượt gọi hàm. Cần chạy lại `e2e/pages-smoke.spec.ts` trên bản build production để chắc không lệch hydration. (`CHẮC` về hiện trạng)

#### B02-02 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/n5/lesson-1` .. `/n5/lesson-16` (32 trang với `/vi`), và mọi trang bài học cùng mẫu: 100 trang
- **Cho:** AI
- **Vấn đề:** bản dịch của câu ví dụ và của hội thoại không có trong HTML. Mỗi trang bài học có 38 đến 53 câu tiếng Nhật (705 câu trong 16 bài `vi`) nằm trong 15 đến 27 khối có nút `Hiện bản dịch`, và bản dịch chỉ được dựng sau khi bấm (`showTranslation && ...`). Crawler nhận được `京都へ行きます。` mà không có nghĩa. AI trả lời "へ dùng thế nào" thường trích lời giải thích kèm một câu ví dụ có nghĩa: lời giải thích thì có, nghĩa của ví dụ thì không.
- **Đang là:** `.next-seo/server/app/vi/n5/lesson-5.html`, điểm ngữ pháp 1: `<button aria-label="Hiện bản dịch" aria-pressed="false">` rồi `<p lang="ja">京都へ行きます。</p>`, không có câu `Tôi đi Kyoto.` ở đâu trong HTML
- **Nên là:** luôn dựng bản dịch trong HTML và ẩn bằng CSS (`display: none` qua `sx`) cho tới khi người học bấm nút. Người học thấy đúng như hiện nay: bản dịch vẫn ẩn lúc đầu (`showTranslationsByDefault: false`), nút, biểu tượng và `aria-pressed` không đổi, cài đặt tắt bản dịch vẫn giấu cả nút lẫn bản dịch. Không thêm chữ nào.
- **File:** `src/components/grammar-example-sentence/index.tsx`, `src/components/grammar-point-card/index.tsx` (`DialogueExampleGroup`), `src/components/conversation-line-card/index.tsx`, có thể cả `src/components/dialogue-line-layout` (khe `translation` không được để lại khoảng trống khi ẩn)
- **Vì sao:** đây không phải chữ ẩn theo nghĩa bị phạt: đó là nội dung người đọc mở được bằng một nút nhìn thấy, giống nội dung trong tab hay khối thu gọn, và Google nói có lập chỉ mục loại nội dung này (ghi theo trí nhớ). Phần lớn công cụ rút chữ từ HTML không xét CSS nên sẽ lấy được bản dịch, nhưng không phải tất cả. HTML mỗi trang nặng thêm vài KB. Kiểm lại hydration trên bản build production, vì tùy chọn này đọc từ `localStorage`. Trang nghe (`/listening`) và Kanji N5 có cùng mẫu `showTranslation && ...` nhưng ngoài batch này. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về việc từng crawler của AI có giữ chữ đang `display: none` hay không)

#### B02-03 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/alphabet/hiragana`, `/alphabet/katakana`, `/alphabet/combined` (6 trang với `/vi`)
- **Cho:** tìm kiếm
- **Vấn đề:** (1) Mô tả của hai trang bảng chữ dài 241 đến 276 ký tự vì dùng luôn câu dẫn trên trang, nên bị cắt ở khoảng 160 và phần hiện ra không nói trang có bảng, có romaji, có phát âm. (2) Tiêu đề không có cụm người học gõ: `Nihongoes | Alphabet | Hiragana` thiếu chữ `chart`, `Nihongoes | Bảng chữ cái | Bảng gộp` không nói gộp cái gì.
- **Đang là:**
  - `/alphabet/hiragana`: `Nihongoes | Bảng chữ cái | Hiragana` (35) / `Nihongoes | Alphabet | Hiragana` (31), mô tả 252 / 257 ký tự (`Hiragana là nền tảng của chữ viết tiếng Nhật. 46 âm cơ bản (seion) dùng để viết trợ từ ngữ pháp...`)
  - `/alphabet/katakana`: `Nihongoes | Bảng chữ cái | Katakana` (35) / `Nihongoes | Alphabet | Katakana` (31), mô tả 241 / 276 ký tự
  - `/alphabet/combined`: `Nihongoes | Bảng chữ cái | Bảng gộp` (35) / `Nihongoes | Alphabet | Combined chart` (37), mô tả 80 / 96 ký tự
- **Nên là:** (chỉ đổi thẻ tiêu đề và mô tả. `h1`, câu dẫn trên trang và tên trong menu giữ nguyên)
  - `/alphabet/hiragana` tiêu đề `vi`: `Nihongoes | Bảng chữ cái Hiragana đầy đủ, có phát âm` (52 ký tự)
  - `/alphabet/hiragana` tiêu đề `en`: `Nihongoes | Hiragana Chart with Audio and Romaji` (48 ký tự)
  - `/alphabet/hiragana` mô tả `vi`: `Bảng chữ cái hiragana đầy đủ: 46 chữ cơ bản, các chữ thêm tenten và maru, âm ghép (yoon) và trường âm, có romaji. Bấm vào từng chữ để nghe phát âm.` (147 ký tự)
  - `/alphabet/hiragana` mô tả `en`: `A full hiragana chart: the 46 basic kana, the tenten and maru sounds, yoon blends and long vowels, each with romaji. Tap any character to hear it.` (146 ký tự)
  - `/alphabet/katakana` tiêu đề `vi`: `Nihongoes | Bảng chữ cái Katakana đầy đủ, có phát âm` (52 ký tự)
  - `/alphabet/katakana` tiêu đề `en`: `Nihongoes | Katakana Chart with Audio and Romaji` (48 ký tự)
  - `/alphabet/katakana` mô tả `vi`: `Bảng chữ cái katakana đầy đủ: 46 chữ cơ bản, các chữ thêm tenten và maru, âm ghép (yoon) và trường âm với dấu ー, có romaji. Bấm vào từng chữ để nghe phát âm.` (157 ký tự)
  - `/alphabet/katakana` mô tả `en`: `A full katakana chart: the 46 basic kana, the tenten and maru sounds, yoon blends and the long-vowel mark ー, each with romaji. Tap any character to hear it.` (156 ký tự)
  - `/alphabet/combined` tiêu đề `vi`: `Nihongoes | Bảng đối chiếu Hiragana và Katakana` (47 ký tự)
  - `/alphabet/combined` tiêu đề `en`: `Nihongoes | Hiragana and Katakana Chart, Side by Side` (53 ký tự)
  - `/alphabet/combined` mô tả `vi`: `Bảng đối chiếu hiragana và katakana: mỗi ô có hai chữ của cùng một âm kèm romaji, gồm 46 âm cơ bản, các âm thêm tenten, maru và âm ghép (yoon).` (143 ký tự)
  - `/alphabet/combined` mô tả `en`: `Hiragana and katakana side by side: each cell shows both characters for one sound with its romaji, covering the basic, tenten, maru and yoon sounds.` (148 ký tự)
- **File:** `src/i18n/messages/seo.ts` (khóa mới cho tiêu đề và mô tả của ba trang), `src/i18n/seo-meta.ts` (`ALPHABET_PAGES` và `getAlphabetPageSeo` đọc các khóa đó thay cho `nav.*` và `alphabet.*PageDescription`), `.claude/rules/navigation.md` (rule đang lấy `Nihongoes | Bảng chữ cái | Hiragana` làm ví dụ mẫu tiêu đề: sửa ví dụ, như đã làm với các trang `/practice` ở B01-08)
- **Vì sao:** "bảng chữ cái hiragana", "hiragana chart" là câu tìm kiếm đầu tiên của người mới học, và đây là trang đáp đúng câu đó. Mọi điều trong mô tả đều có trên trang: 46 ô ở phần Seion, phần Tenten / Maru, Yoon, Trường âm (bảng gộp không có phần trường âm nên mô tả của nó không nhắc), romaji dưới từng chữ, bấm vào ô thì phát âm (`playKanaAudio`). Tên dấu theo `design.md` (`tenten`, `maru`). (`CHẮC` về hiện trạng và số ký tự, `KHÔNG CHẮC` về lượng tìm kiếm)

#### B02-04 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/alphabet/exercise` và 5 trang bài tập kana (12 trang với `/vi`)
- **Cho:** tìm kiếm
- **Vấn đề:** mô tả quá ngắn (25 đến 65 ký tự, cả 12 trang dưới 70) vì dùng luôn câu dẫn một dòng trên trang. Tiêu đề dành 26 ký tự cho `Bảng chữ cái | Luyện tập |` mà không có chữ `hiragana` hay `katakana`, và ba tiêu đề vượt 60 ký tự (62, 68, 69) nên phần riêng của trang bị cắt.
- **Đang là:**
  - `/alphabet/exercise`: `Nihongoes | Bảng chữ cái | Luyện tập` / `Nihongoes | Alphabet | Exercises`, mô tả `Nhiều cách luyện kana khác nhau cho tới khi đọc thành phản xạ.` (62) / `Different ways to drill the kana until reading them is automatic.` (65)
  - `/romaji`: `Nihongoes | Bảng chữ cái | Luyện tập | Điền romaji` / `... | Type the romaji`, mô tả `Luyện đọc kana thành romaji.` (28) / `Practice reading kana as romaji.` (32)
  - `/character`: `... | Nhận diện kana & romaji` (62) / `... | Recognize kana & romaji` (58), mô tả 26 / 34 ký tự
  - `/script-pair`: `... | Hiragana ↔ Katakana`, mô tả 41 / 49 ký tự
  - `/writing`: `... | Luyện viết` / `... | Writing practice`, mô tả 25 / 30 ký tự
  - `/sentence`: `... | Đọc câu và gõ phiên âm romaji` (68) / `... | Read the sentence, type the romaji` (69), mô tả 32 / 42 ký tự
- **Nên là:** (chỉ đổi thẻ tiêu đề và mô tả. `h1`, câu dẫn một dòng trên trang và chữ trên thẻ ở `/alphabet/exercise` giữ nguyên)
  - `/alphabet/exercise` tiêu đề: `Nihongoes | Bài tập Hiragana và Katakana` (40) / `Nihongoes | Hiragana and Katakana Practice` (42)
  - `/alphabet/exercise` mô tả `vi`: `Năm dạng bài luyện hiragana và katakana: gõ romaji, trắc nghiệm nhận diện chữ, ghép hiragana với katakana, tập viết theo thứ tự nét và đọc câu.` (143 ký tự)
  - `/alphabet/exercise` mô tả `en`: `Five ways to practice hiragana and katakana: type the romaji, multiple-choice recognition, hiragana-katakana matching, handwriting and sentence reading.` (152 ký tự)
  - `/romaji` tiêu đề: `Nihongoes | Luyện đọc Hiragana, Katakana: điền romaji` (53) / `Nihongoes | Hiragana and Katakana Quiz: Type the Romaji` (55)
  - `/romaji` mô tả `vi`: `Bài luyện đọc kana: nhìn chữ hiragana hoặc katakana rồi gõ romaji. Chọn được bảng chữ, hàng cần luyện và nhóm seion, tenten, maru, yoon.` (136 ký tự)
  - `/romaji` mô tả `en`: `A kana reading drill: see a hiragana or katakana character and type its romaji. Pick the script, the rows to practice, and seion, tenten, maru or yoon.` (151 ký tự)
  - `/character` tiêu đề: `Nihongoes | Trắc nghiệm Hiragana, Katakana: nhận diện chữ` (57) / `Nihongoes | Hiragana and Katakana Multiple-Choice Quiz` (54)
  - `/character` mô tả `vi`: `Trắc nghiệm nhận diện kana theo hai chiều: nhìn chữ hiragana hoặc katakana rồi chọn romaji, hoặc nhìn romaji rồi chọn đúng chữ.` (127 ký tự)
  - `/character` mô tả `en`: `A multiple-choice kana quiz in both directions: see a hiragana or katakana character and pick its romaji, or see the romaji and pick the character.` (147 ký tự)
  - `/script-pair` tiêu đề: `Nihongoes | Luyện ghép Hiragana với Katakana` (44) / `Nihongoes | Hiragana to Katakana Matching Quiz` (46)
  - `/script-pair` mô tả `vi`: `Bài luyện ghép hiragana với katakana của cùng một âm: nhìn chữ ở bảng này rồi chọn chữ tương ứng ở bảng kia, theo một chiều hoặc trộn cả hai chiều.` (147 ký tự)
  - `/script-pair` mô tả `en`: `Match each hiragana to the katakana for the same sound: see a character in one script and pick its counterpart in the other, in one direction or mixed.` (151 ký tự)
  - `/writing` tiêu đề: `Nihongoes | Luyện viết Hiragana, Katakana theo thứ tự nét` (57) / `Nihongoes | Hiragana and Katakana Writing Practice` (50)
  - `/writing` mô tả `vi`: `Luyện viết hiragana và katakana bằng tay ngay trên màn hình: tô theo chữ mẫu của từng hàng, hoặc viết từ romaji rồi xem đáp án, kèm thứ tự nét.` (143 ký tự)
  - `/writing` mô tả `en`: `Practice writing hiragana and katakana by hand on screen: trace the characters row by row, or write them from romaji and check the answer, with stroke order.` (157 ký tự)
  - `/sentence` tiêu đề: `Nihongoes | Luyện đọc câu Hiragana, Katakana` (44) / `Nihongoes | Hiragana and Katakana Sentence Reading Practice` (59)
  - `/sentence` mô tả `vi`: `150 câu ngắn viết toàn bằng kana để luyện đọc: 50 câu hiragana, 50 câu katakana và 50 câu kết hợp. Đọc từng câu rồi gõ phiên âm romaji.` (135 ký tự)
  - `/sentence` mô tả `en`: `150 short kana-only sentences for reading practice: 50 in hiragana, 50 in katakana and 50 mixed. Read each sentence and type it in romaji.` (138 ký tự)
- **File:** `src/i18n/messages/seo.ts` (khóa mới cho 6 trang), `src/i18n/seo-meta.ts` (`ALPHABET_PAGES`, `getAlphabetPageSeo`), `.claude/rules/navigation.md` (ví dụ `Nihongoes | Bảng chữ cái | Luyện tập | Điền romaji`)
- **Vì sao:** mỗi mô tả nói đúng cách làm bài của trang đó, đã đối chiếu với mã nguồn: hai chế độ `Chọn romaji` / `Chọn kana`, ba hướng ghép, hai chế độ `Tô chữ` / `Từ romaji` và hộp thứ tự nét, 50 câu cho mỗi loại trong `sentence/sentences.ts`. Con số 150 phải sửa khi thêm bớt câu (`seo.md`). Trang luyện viết ghi `kèm thứ tự nét` chứ không ghi "của mọi chữ", vì hộp thứ tự nét có sẵn câu báo `Chữ này chưa có dữ liệu thứ tự nét.` và tôi chưa đếm chữ nào thiếu. Nếu B02-01 không được làm thì đề xuất này mất gần hết tác dụng với 5 trang con. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lượng tìm kiếm)

#### B02-05 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/alphabet/hiragana`, `/katakana`, `/combined`, `/alphabet/exercise` và 5 trang bài tập (18 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** 9 trang con của `/alphabet` không có breadcrumb, nên không có đường về trang cha trong nội dung và không có `BreadcrumbList` (`jsonLdTypes: []`), trong khi `design.md` ghi trang con hiện trang cha bằng `PageBreadcrumb` phía trên `h1`. Ba trang bảng chữ không có liên kết nào trong nội dung chính (`internalLinksInMain: []`): đọc xong bảng hiragana, người học và crawler chỉ còn menu để sang katakana hay sang bài tập.
- **Đang là:** `<h1>Hiragana</h1>` đứng một mình; cuối trang là phần Trường âm rồi hết
- **Nên là:**
  - Dùng `PageBreadcrumb` cho cả 9 trang: `Bảng chữ cái / Hiragana`, `Bảng chữ cái / Luyện tập`, `Bảng chữ cái / Luyện tập / Điền romaji` (hai mục đầu là liên kết, mục cuối là `h1` như hiện nay). `BreadcrumbList` tự sinh từ component.
  - Cuối mỗi trang bảng chữ thêm hai dòng `LinkRow` bằng chữ đang có sẵn, không viết câu mới: bảng kế tiếp (`/alphabet/hiragana` -> `Katakana: カタカナ - dùng cho từ ngoại lai và nhấn mạnh`, `/alphabet/katakana` -> `Bảng gộp: So sánh hiragana và katakana của cùng một âm.`, `/alphabet/combined` -> không có) và `Luyện tập: Luyện hiragana và katakana` (`nav.*` và `alphabet.*Description`).
- **File:** `src/components/alphabet-chart/index.tsx`, `src/app/[locale]/alphabet/combined/_components/combined-chart.tsx`, `src/app/[locale]/alphabet/exercise/page.tsx`, `src/features/alphabet/exercise/exercise-page-layout.tsx`
- **Vì sao:** breadcrumb cho máy biết trang nằm ở đâu trong site và thống nhất với các trang con khác (kanji, bài học, luyện nghe). Liên kết trong nội dung kèm một dòng mô tả nói rõ trang đích hơn một mục menu, lý do giống B01-10. Vị trí hai dòng liên kết là việc bố cục, để người dùng quyết. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về mức tác động)

#### B02-06 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** 100 trang bài học JLPT (32 trang trong batch này). Theo mã nguồn, trang bài kanji và trang bài nghe dùng cùng kiểu breadcrumb (chưa mở HTML của chúng).
- **Cho:** cả hai
- **Vấn đề:** breadcrumb trên trang là `JLPT N5 / Bài 5` rồi `h1` `Bạn đi đâu?`, nhưng `BreadcrumbList` chỉ có `JLPT N5` -> `Bạn đi đâu?`: mục `Bài 5` không có liên kết nên bị bỏ, và tên của trang hiện tại chỉ còn là câu ví dụ. JSON-LD nói ít hơn thứ người đọc thấy.
- **Đang là:** `{"position":2,"name":"Bạn đi đâu?","item":"https://nihongoes.com/vi/n5/lesson-5"}`
- **Nên là:** `{"position":2,"name":"Bài 5: Bạn đi đâu?", ...}` / `"Lesson 5: Where are you going?"`. `PageBreadcrumb` nhận thêm một prop tùy chọn cho tên trang trong JSON-LD (mặc định là `title`), trang bài học truyền `{lessonLabel}: {lesson.title}`, đúng chuỗi đang dùng ở cuối thẻ `<title>`. Không có tên sách (`seo.md`). Nếu B02-07 được duyệt thì `h1` đã là chuỗi này và không cần prop mới cho trang bài học.
- **File:** `src/components/page-breadcrumb/index.tsx`, `src/app/[locale]/[jlptLevel]/[lessonId]/_components/lesson-page.tsx`, và khi xét tới: `src/app/[locale]/kanji/[track]/[lessonId]/page.tsx`, `src/app/[locale]/listening/[level]/[id]/_components/listening-exercise-page.tsx`
- **Vì sao:** `Bài 5` có trên trang nên JSON-LD được phép và nên nói. Tên `Bạn đi đâu?` đứng riêng không cho biết đây là bài nào. Google thường không hiện mục cuối của breadcrumb trong kết quả, nên lợi ích chủ yếu là dữ liệu đúng cho máy đọc. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích nhìn thấy được)

#### B02-07 · NÊN SỬA · đổi rule · hoãn

- **Trang:** 100 trang bài học JLPT (32 trang trong batch này)
- **Cho:** cả hai
- **Vấn đề:** `h1` của trang bài học chỉ là tên bài, một câu ví dụ: `Bạn đi đâu?`, `Mấy giờ rồi?`, `What is this?`. Số bài nằm ở breadcrumb phía trên. `h1` là tín hiệu trên trang mạnh nhất và là nguồn Google hay lấy khi nó tự viết lại tiêu đề kết quả. Tiêu đề hiện nay dài và có phần đầu lặp ở cả 50 bài (`Nihongoes | JLPT N5 | Minna no Nihongo |`), đúng kiểu dễ bị viết lại: khi đó kết quả có thể chỉ còn `Bạn đi đâu? - Nihongoes`. Công cụ đọc trang của AI cũng thường lấy `h1` làm tên trang.
- **Đang là:** breadcrumb `JLPT N5 / Bài 5`, `<h1>Bạn đi đâu?</h1>`. Rule `kanji.md` ghi rõ mẫu này: "an h1 that is only the lesson title ... the lesson number is the current crumb". Rule không ghi "per the user's choice", nhưng là mẫu đã định nên tôi xếp vào `đổi rule`.
- **Nên là:** breadcrumb `JLPT N5`, `<h1>Bài 5: Bạn đi đâu?</h1>` (18 ký tự) / `<h1>Lesson 5: Where are you going?</h1>` (30 ký tự). Bài dài nhất của batch: `Bài 16: Sáng dậy, ăn sáng rồi đi làm` (36) / `Lesson 16: Getting up, eating breakfast and going to work` (57), trên điện thoại `h1` sẽ xuống hai hoặc ba dòng. Chuỗi lấy từ `course.lessonLabel` và `lesson.title` đang có, khớp phần cuối thẻ `<title>`. Không thêm tên sách lên trang. Trang luyện tập giữ nguyên (`h1` chỉ là tên bài tập). Trang bài kanji cùng mẫu thì quyết cùng lúc cho thống nhất.
  - Nếu người dùng giữ mẫu hiện tại: làm B02-06, khi đó máy vẫn đọc được `Bài 5: Bạn đi đâu?` qua JSON-LD, chỉ `h1` là không đổi.
- **File:** `src/app/[locale]/[jlptLevel]/[lessonId]/_components/lesson-page.tsx`, `.claude/rules/kanji.md` (đoạn về breadcrumb của trang bài học), `.claude/rules/design.md` nếu cần
- **Vì sao:** đây là thay đổi nhìn thấy được và đi ngược một rule đang có, nên người dùng quyết. Tôi nghiêng về làm: chữ `Bài 5` vẫn ở ngay đầu trang như hiện nay, chỉ chuyển từ breadcrumb vào tiêu đề. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về việc Google có viết lại tiêu đề của các trang này hay không: chưa có Search Console)

#### B02-08 · TÙY CHỌN · mẫu trang · đã áp dụng

- **Trang:** 100 trang bài học JLPT (32 trang trong batch này)
- **Cho:** cả hai
- **Vấn đề:** trong hội thoại, tên người nói chỉ nằm ở `aria-label` của một biểu tượng `svg` đang có `aria-hidden="true"` (24 đến 41 dòng mỗi trang). Thuộc tính `aria-hidden` thắng, nên trình đọc màn hình không đọc tên, và công cụ rút chữ thì không lấy thuộc tính. Hội thoại trong HTML là một dãy câu không biết ai nói.
- **Đang là:** `<svg aria-hidden="true" aria-label="マイ">` rồi `<p lang="ja">ケンさん、日曜日どこへ行きますか。</p>`
- **Nên là:** tên người nói là chữ thật cho trình đọc màn hình: thêm một `span` ẩn theo kiểu `visuallyHidden` của MUI (`マイ`) cạnh biểu tượng, hoặc dùng `titleAccess` của `SvgIcon` (bỏ `aria-hidden`, thêm `<title>`). Hình thức không đổi: vẫn là biểu tượng có màu theo người nói.
- **File:** `src/components/dialogue-speaker-icon/index.tsx`
- **Vì sao:** trước hết đây là lỗi trợ năng (`aria-label` trên phần tử `aria-hidden` không có tác dụng). Lợi ích cho AI là phụ: hội thoại trích ra có tên người nói. Chữ `visuallyHidden` cho tên của một biểu tượng là cách làm chuẩn về trợ năng, không phải chữ ẩn để nhồi từ khóa. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích SEO)

#### B02-09 · TÙY CHỌN · mẫu trang · hoãn

- **Trang:** 100 trang bài học JLPT (32 trang trong batch này)
- **Cho:** cả hai
- **Vấn đề:** liên kết bài trước và bài sau có chữ `Bài trước` / `Bài tiếp theo`, tiếng Anh là `Previous` / `Next`: chữ của liên kết không nói trang đích là bài nào.
- **Đang là:** `<a href="/vi/n5/lesson-4">Bài trước</a>`, `<a href="/vi/n5/lesson-6">Bài tiếp theo</a>`
- **Nên là:** chữ của liên kết là số và tên bài đích, từ `course.lessonLabel` và `lesson.title` đang có: `Bài 4: Mấy giờ rồi?` và `Bài 6: Đi cùng tôi nhé?` / `Lesson 4: What time is it?` và `Lesson 6: Would you like to come with me?`, mũi tên giữ nguyên. Trên màn hình hẹp chỉ hiện `Bài 4` và `Bài 6` (phần tên ẩn bằng CSS dưới `sm`, vẫn có trong HTML) để hai nút không chen nhau.
- **File:** `src/app/[locale]/[jlptLevel]/[lessonId]/_components/lesson-page.tsx`, `.claude/rules/kanji.md` (đang ghi trang bài kanji dùng lại `course.previousLesson` / `course.nextLesson`: hai trang nên giống nhau)
- **Vì sao:** chữ của liên kết là cách máy biết trang đích nói gì, và người học cũng biết bài sau là bài gì trước khi bấm. Tác động nhỏ, vì trang `/n5` và menu đã dẫn tới từng bài bằng tên đầy đủ. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

#### B02-10 · TÙY CHỌN · trang · hoãn

- **Trang:** `/n5/lesson-15` (`vi` 165 ký tự, `en` 203), `/n5/lesson-16` (`en` 166)
- **Cho:** tìm kiếm
- **Vấn đề:** ba mô tả này vượt 160 ký tự dù đã dùng câu mở ngắn, vì `focus` của bài dài (đã ghi ở phần Thay đổi của câu hỏi 01). Phần bị cắt là cuối `focus`.
- **Đang là:**
  - Bài 15 `vi`: `Xin phép với 〜ても いいですか, cấm làm gì với 〜ては いけません, nói trạng thái, nghề nghiệp với 〜ています, và nói vào đâu, để ở đâu với に.`
  - Bài 15 `en`: `Ask permission with 〜ても いいですか, say what is not allowed with 〜ては いけません, talk about states and jobs with 〜ています, and say what you go into or where you put things with に.`
  - Bài 16 `en`: `Link actions with the て form, ask how to do something with どうやって, ask "which one" with どの/どれ, and describe what people look like.`
- **Nên là:** `focus` ngắn hơn. `focus` cũng là câu dẫn dưới `h1`, nên câu trên trang đổi theo.
  - Bài 15 `vi`: `Xin phép với 〜ても いいですか, nói điều bị cấm với 〜ては いけません, nói trạng thái và nghề nghiệp với 〜ています.` (95 ký tự, mô tả thành 140)
  - Bài 15 `en`: `Ask permission with 〜ても いいですか, say what is not allowed with 〜ては いけません, and talk about states and jobs with 〜ています.` (113 ký tự, mô tả thành 150)
  - Bài 16 `en`: `Link actions with the て form, ask how with どうやって and "which one" with どの/どれ, and describe what people look like.` (112 ký tự, mô tả thành 149). Bài 16 `vi` (137) giữ nguyên.
  - Hai câu của bài 15 bỏ vế về trợ từ に (điểm ngữ pháp 5 và 6 trong 6 điểm của bài). Nếu người dùng muốn câu dẫn vẫn nhắc に thì giữ `focus` và chấp nhận mô tả bị cắt.
  - Mốc để viết `focus` các bài khác: muốn mô tả không quá 160 với câu mở ngắn thì `focus` không quá 115 ký tự (`vi`) và 123 ký tự (`en`).
- **File:** `src/constants/courses/n5/lessons-15.ts`, `src/constants/courses/n5/lessons-16.ts`
- **Vì sao:** mô tả bị cắt không ảnh hưởng thứ hạng, chỉ làm đoạn trích dừng giữa câu. Tên sách và số bài ở đầu vẫn hiện, nên đây là việc nhỏ. (`CHẮC` về số ký tự)

#### B02-11 · TÙY CHỌN · mẫu trang · đã áp dụng

- **Trang:** `/alphabet/hiragana`, `/alphabet/katakana`, `/alphabet/combined` (6 trang với `/vi`)
- **Cho:** AI
- **Vấn đề:** phần `Seion` là phần duy nhất của bảng chữ không có câu mở đầu: `h2` `Seion` rồi tới ngay bảng. Ba phần kia đều mở bằng một câu định nghĩa (`Thêm dấu tenten (゛) để hữu thanh hóa...`, `Âm ghép với ゃ, ゅ, ょ nhỏ...`). Người mới học không biết `Seion` là gì nếu chỉ đọc phần này, và đây là phần hay được trích nhất.
- **Đang là:** `<h2>Seion</h2>` rồi bảng 46 chữ
- **Nên là:** một câu dưới `h2`, cùng kiểu chữ với ba phần kia:
  - `vi`: `Seion là 46 âm cơ bản của tiếng Nhật: 5 nguyên âm, các hàng phụ âm ghép với nguyên âm và âm ん.` (94 ký tự)
  - `en`: `Seion are the 46 basic sounds of Japanese: the five vowels, the consonant-plus-vowel rows, and ん.` (97 ký tự)
  - Trang katakana dùng `ン` thay `ん`, trang bảng gộp dùng `ん/ン`.
- **File:** `src/i18n/messages/chart.ts` (khóa mới), `src/components/alphabet-chart/index.tsx`, `src/app/[locale]/alphabet/combined/_components/combined-chart.tsx`
- **Vì sao:** câu này định nghĩa một thuật ngữ ngay chỗ nó xuất hiện, đúng điều `design.md` yêu cầu ở câu dẫn, và đọc riêng vẫn hiểu. Số đúng với bảng: 5 nguyên âm + 40 chữ ở các hàng k, s, t, n, h, m, y, r, w + ん = 46. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

#### B02-12 · TÙY CHỌN · mẫu trang · hoãn

- **Trang:** 100 trang bài học JLPT (32 trang trong batch này), và mọi trang dựng lời giải thích qua `renderJapaneseText`
- **Cho:** cả hai
- **Vấn đề:** lời giải thích ngữ pháp, tên điểm ngữ pháp và ghi chú tham khảo viết bằng tiếng Việt (hoặc tiếng Anh) nhưng nằm trong `<span lang="ja">`: 11 đến 36 đoạn mỗi trang, 1.300 đến 3.600 ký tự. HTML đang nói với máy rằng phần giải thích là tiếng Nhật.
- **Đang là:** `<p><span lang="ja">Với động từ di chuyển, へ chỉ hướng đi. Đọc là "e", không phải "he"...</span></p>`, `<p><span lang="ja">Điểm đến (へ)</span></p>`
- **Nên là:** chỉ đoạn chữ Nhật mang `lang="ja"`. Đoạn văn xuôi có chữ Latin (cách nhận biết đã có trong `formatJapaneseDisplay`: từ ba từ Latin trở lên) không gắn `lang`, để nó theo `lang` của trang. Kanji trong văn xuôi vốn nằm trong `<ruby lang="ja">` nên vẫn đúng font. Cần xem lại bằng mắt font của kana lẫn trong câu tiếng Việt sau khi sửa.
- **File:** `src/utils/japanese-text.tsx` (hai chỗ đặt `lang="ja"` cho đoạn chữ thường), `src/components/grammar-highlighted-text/index.tsx`
- **Vì sao:** trình đọc màn hình sẽ đọc câu tiếng Việt bằng giọng tiếng Nhật, đó là lỗi thật. Với SEO thì lợi ích nhỏ: Google nói không dựa vào thuộc tính `lang` để nhận ngôn ngữ, và tôi không biết công cụ của AI nào dùng nó. Nêu ra vì nó nằm trên toàn bộ lời giải thích của 100 bài. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích SEO)

### Câu hỏi 01 (2026-12-27): nhắc Minna no Nihongo ở các bài JLPT

**Câu hỏi của người dùng:** có nên đề cập giáo trình Minna no Nihongo ở các bài JLPT không?

**Người dùng đã chọn (2026-12-27): chỉ nhắc trong meta tag, không để trên trang.** Được dùng thẻ `<title>`, mô tả meta và các thẻ `og:` / `twitter:` sinh từ chúng. Không thêm câu nào nhắc tên sách vào phần người đọc thấy trên trang bài học (`h1`, câu dẫn, thân bài, breadcrumb). Mọi đề xuất dưới đây theo lựa chọn này. Người áp dụng nên ghi lựa chọn này vào `.claude/rules/seo.md` để các batch sau không đề nghị ngược lại.

**Trả lời ngắn:** nên nhắc, một lần ở mỗi trang bài học, dưới dạng "bài này theo bài N của Minna no Nihongo", không nhắc ở tiêu đề của các trang luyện tập. Lý do: người học tìm theo số bài của sách (`từ vựng minna no nihongo bài 5`, `ngữ pháp minna bài 12`, `minna no nihongo lesson 7 vocabulary`), còn `JLPT N5 bài 5` không phải cách gọi chung của ai ngoài site này, vì kỳ thi JLPT không chia bài. Hiện không trang bài học nào có chữ "Minna" ở bất cứ đâu, nên với các câu tìm kiếm đó trang không có tín hiệu nào ngoài con số 5.

- Nguồn: `tmp/seo/batch-02.json` (bảng chữ cái và N5 bài 1 đến 16, 50 trang, build `hBF4UiZ4fvq72Py5-WQPW`), mã nguồn (`src/i18n/seo-meta.ts`, `src/constants/courses/`, `src/i18n/messages/course.ts`, `src/app/[locale]/[jlptLevel]/`), HTML đã build của ba trang luyện tập bài 5 tiếng Việt. Không mở batch nào khác. Batch 02 CHƯA được xét như một batch: mục này chỉ trả lời câu hỏi, bảng Tiến độ không đổi.
- Chưa có số liệu Search Console hay lượt truy cập. Nhận định "người học gõ gì" là hiểu biết chung về cách người học ở Việt Nam dùng giáo trình này, không phải số đo (`KHÔNG CHẮC`). Không gọi ra mạng, nên không kiểm được lượng tìm kiếm hay trang nào đang đứng đầu.
- Số đề xuất: 2 `NÊN SỬA`, 3 `TÙY CHỌN`. Hai trong số đó là lựa chọn để người dùng quyết (Q01-04, Q01-05).
- Mọi câu chữ mới phải qua `translation-checker` và `trilingual-checker` trước khi áp dụng (`seo.md`).

Hiện trạng (`CHẮC`, từ batch 02 và mã nguồn):

- 32 trang bài học của batch 02 (N5 bài 1 đến 16, hai tiếng): không trang nào có chữ "Minna" trong tiêu đề, mô tả, `h1`, tiêu đề phần hay nội dung chính. Trong dữ liệu bài học của cả 50 bài, tên sách chỉ nằm ở chú thích mã nguồn, không hiện ra trang.
- Tiêu đề: `Nihongoes | JLPT N5 | Bài 5: Bạn đi đâu?` (40 ký tự) / `Nihongoes | JLPT N5 | Lesson 5: Where are you going?` (52). Mô tả là `lesson.focus`, cũng chính là câu dẫn dưới `h1`: `Nói mình đi đâu, đi bằng gì, đi với ai và vào ngày nào.` (55) / `Say where you are going, how you get there, who you go with, and on what day.` (77). 6 trên 16 mô tả tiếng Việt ngắn hơn 70 ký tự.
- Trang bài học và ba trang luyện tập của nó dùng chung một mô tả (`sameDescriptionPages: 3` ở cả 32 trang): `getCourseLessonSeo` trả `lesson.focus` cho mọi trang con.
- Mỗi bài hiện có BA trang luyện tập, không phải bốn: `/vocabulary`, `/grammar`, `/sentences`. `/reading` đang chuyển hướng về bài học vì chưa bài nào có bài đọc (`next.config.ts`, `course-lessons.md`).
- Số bài của site trùng số bài của sách ở cả hai khóa (N5 1 đến 25, N4 26 đến 50, `withSequentialNumbers(..., 26)`).

Bốn mặt đã xét:

- **Tìm kiếm:** thẻ `<title>` là tín hiệu mạnh nhất trong các thẻ meta. Mô tả meta không được Google dùng để xếp hạng (Google đã nói công khai, ghi theo trí nhớ), nó chỉ quyết định đoạn trích hiện dưới tiêu đề. Vậy với lựa chọn "chỉ meta tag", phần thật sự giúp trang khớp câu tìm kiếm là tiêu đề, còn mô tả giúp người tìm thấy đúng tên sách và số bài trong đoạn trích để bấm vào. (`KHÔNG CHẮC` về mức cải thiện)
- **AI trả lời:** AI tìm trang qua chỉ mục của công cụ tìm kiếm, nên tiêu đề có tên sách giúp trang được tìm ra cho câu hỏi kiểu "Minna no Nihongo bài 5 học gì". Nhưng đoạn AI trích dẫn lấy từ thân trang, mà thân trang không có tên sách, và không phải công cụ đọc trang nào cũng giữ mô tả meta. Lợi ích cho AI vì thế nhỏ hơn lợi ích cho tìm kiếm. (`KHÔNG CHẮC`)
- **Rủi ro nhãn hiệu và bản quyền** (tôi không phải luật sư, đây là nhận định thông thường): dùng tên sách để chỉ đúng cuốn sách mà bài học bám theo ("theo bài 5 giáo trình ...") là cách dùng để nhận diện, rất nhiều trang học tiếng Nhật làm vậy. Rủi ro tăng khi trang trông như trang chính thức (tên sách đứng đầu tiêu đề thay tên site, dùng bìa sách hay logo, chữ "chính thức") hoặc khi chép nội dung sách. Các đề xuất dưới đây tránh cả hai: tên site vẫn đứng đầu, câu mô tả luôn có chữ "theo" / "following". Việc người dùng nên tự cân nhắc: danh sách từ vựng và điểm ngữ pháp của mỗi bài bám đủ theo sách (`course-lessons.md`), điều đó có từ trước và không đổi dù có nhắc tên hay không, nhưng nhắc tên trong tiêu đề làm mối liên hệ này dễ thấy hơn với mọi người, kể cả nhà xuất bản. Hiện không trang nào của site (kể cả `/credits`) nói site không liên kết với nhà xuất bản. Theo lựa chọn của người dùng, tôi không đề nghị thêm câu nào như vậy lên trang, chỉ nêu để người dùng biết.
- **Nhồi từ khóa:** một lần trong tiêu đề và một lần trong mô tả của một trang không phải nhồi từ khóa. Lặp tên sách ở tiêu đề của cả bốn trang của một bài, hoặc viết kiểu `Minna no Nihongo bài 5 từ vựng ngữ pháp minna bài 5`, thì có. Thẻ meta không phải chữ ẩn, không có rủi ro bị phạt vì "nội dung ẩn". (`CHẮC`)

Nhược điểm thật của cách "chỉ meta tag" (vẫn giữ lựa chọn của người dùng):

- Tên sách có ở tiêu đề mà không có ở chỗ nào người đọc thấy, nên tín hiệu yếu hơn so với có thêm một câu trên trang. (`KHÔNG CHẮC` về mức chênh)
- Google tự viết lại tiêu đề hiện trong kết quả khi nó cho rằng thẻ `<title>` không khớp nội dung trang. Nguồn nó dùng gồm `<title>`, `h1`, `og:title` và chữ của liên kết trỏ tới trang. Một cụm chỉ có ở `<title>` dễ bị bỏ hơn một cụm có cả trên trang. `h1` hiện chỉ là `Bạn đi đâu?`, không có cả "Bài 5". (`KHÔNG CHẮC` về tần suất)
- Tiêu đề dài thêm 19 ký tự. Trong batch 02, sau khi thêm, 14 trên 16 tiêu đề tiếng Việt và 16 trên 16 tiêu đề tiếng Anh vượt 60 ký tự (hiện nay: 0 và 5), nên phần cuối bị cắt khi hiển thị. Vì vậy Q01-01 đặt tên sách TRƯỚC tên bài: phần bị cắt là câu ví dụ, không phải tên sách và số bài. (`CHẮC` về số ký tự)
- `og:title` và `twitter:title` sinh từ cùng chuỗi, nên khi chia sẻ liên kết, thẻ xem trước cũng hiện tên sách. Người đọc vẫn thấy tên sách ở kết quả tìm kiếm, tab trình duyệt và thẻ chia sẻ, chỉ không thấy trong trang.
- Mẫu câu giả định số bài của site luôn trùng số bài của sách. `course-lessons.md` cho phép sắp lại và đánh số lại bài: nếu việc đó xảy ra với N5 hoặc N4 thì mô tả sẽ nói sai, khi đó cần một trường riêng cho số bài của sách.

Ghi nhận ngoài câu hỏi, để batch 03 đến 05 xét (chưa thành đề xuất):

- HTML đã build của ba trang luyện tập bài 5 tiếng Việt (`.next/server/app/vi/n5/lesson-5/vocabulary.html`, `grammar.html`, `sentences.html`) không có `h1`, `<main>` chỉ có 22 từ của chân trang: cả trang nằm trong `<ClientOnly>` với `fallback` rỗng. Ba file `page.tsx` cùng mẫu này dùng cho mọi bài, tức khoảng 300 trang (50 bài x 3 trang x 2 tiếng) đang có trong sitemap, `index, follow`. (`CHẮC` cho ba trang đã mở và cho mẫu mã nguồn, `KHÔNG CHẮC` từng trang còn lại cho đến khi xét các batch đó)

#### Q01-01 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/n5/lesson-1` .. `/n5/lesson-25`, `/n4/lesson-26` .. `/n4/lesson-50`: 50 trang bài học x 2 tiếng = 100 trang
- **Cho:** cả hai
- **Vấn đề:** tiêu đề và mô tả của trang bài học không nói bài này ứng với bài nào của giáo trình nào, trong khi đó là cách người học tìm bài. Mô tả còn ngắn (tiếng Việt: 6 trên 16 trang dưới 70 ký tự) và không nói trang có bao nhiêu từ, bao nhiêu điểm ngữ pháp.
- **Đang là:** (N5 bài 5)
  - Tiêu đề `vi`: `Nihongoes | JLPT N5 | Bài 5: Bạn đi đâu?` (40 ký tự)
  - Tiêu đề `en`: `Nihongoes | JLPT N5 | Lesson 5: Where are you going?` (52 ký tự)
  - Mô tả `vi`: `Nói mình đi đâu, đi bằng gì, đi với ai và vào ngày nào.` (55 ký tự)
  - Mô tả `en`: `Say where you are going, how you get there, who you go with, and on what day.` (77 ký tự)
- **Nên là:**
  - Tiêu đề `vi`: `Nihongoes | JLPT N5 | Minna no Nihongo | Bài 5: Bạn đi đâu?` (59 ký tự)
  - Tiêu đề `en`: `Nihongoes | JLPT N5 | Minna no Nihongo | Lesson 5: Where are you going?` (71 ký tự)
  - Mô tả `vi`: `56 từ vựng và 7 điểm ngữ pháp theo bài 5 giáo trình Minna no Nihongo. Nói mình đi đâu, đi bằng gì, đi với ai và vào ngày nào.` (125 ký tự)
  - Mô tả `en`: `56 words and 7 grammar points, following Lesson 5 of Minna no Nihongo. Say where you are going, how you get there, who you go with, and on what day.` (148 ký tự)
  - Mẫu chung: tiêu đề `Nihongoes | JLPT {cấp} | Minna no Nihongo | {Bài N}: {tên bài}`, mô tả `{số từ} từ vựng và {số điểm} điểm ngữ pháp theo bài {N} giáo trình Minna no Nihongo. {focus}` / `{số từ} words and {số điểm} grammar points, following Lesson {N} of Minna no Nihongo. {focus}`. Hai con số lấy từ `lesson.vocab.length` và `lesson.grammar.length`, đúng với số trang đang hiện (`Từ vựng (56)`, 7 thẻ ngữ pháp), nên không bao giờ sai khi bài đổi.
  - Khi mô tả ghép xong dài quá 160 ký tự thì dùng câu mở ngắn: `Theo bài 5 giáo trình Minna no Nihongo. {focus}` (bài 5: 95 ký tự) / `Follows Lesson 5 of Minna no Nihongo. {focus}` (bài 5: 115 ký tự). Trong batch 02: câu dài vượt 160 ở 5 trên 16 trang `vi` và 10 trên 16 trang `en`. Sau khi đổi sang câu ngắn chỉ còn bài 15 (`vi` 161, `en` 205) và bài 16 (`en` 168) vượt, vì `focus` của chúng vốn dài (bài 15 `en` hiện đã 166 ký tự).
  - Câu dẫn dưới `h1` vẫn là `lesson.focus` như hiện nay, không đổi gì trên trang.
  - Cách đặt khác đã cân nhắc và không chọn: tên sách ở cuối tiêu đề (`... | Bài 5: Bạn đi đâu? | Minna no Nihongo`, cùng 59 và 71 ký tự) thì chính tên sách bị cắt khi tiêu đề dài. Nếu sau này B01-15 được duyệt (đảo thứ tự tiêu đề) thì mẫu thành `Bài 5: Bạn đi đâu? | Minna no Nihongo | JLPT N5 | Nihongoes`.
- **File:** `src/i18n/seo-meta.ts` (`getCourseLessonSeo`: chỉ nhánh không có `section`), `src/i18n/messages/course.ts` (hai khóa mới cho câu mô tả dài và ngắn, tiếng Anh dùng ICU plural cho `word` / `grammar point`), `src/constants/courses/seo.ts` (thêm tên giáo trình cho `n5` và `n4`, cấp nào không có giáo trình thì không thêm gì vào tiêu đề và mô tả), `.claude/rules/navigation.md` và `.claude/rules/course-pages.md` (hai rule đang ghi mẫu tiêu đề cũ và "dùng `focus` làm mô tả")
- **Vì sao:** đây là thay đổi duy nhất trong phạm vi "chỉ meta tag" đưa được tên sách và số bài vào tín hiệu mà công cụ tìm kiếm dùng. Không thêm thời gian build đáng kể và không thêm lượt gọi hàm: `getCourseLessonSeo` đã tải sẵn dữ liệu bài. (`CHẮC` về hiện trạng và số ký tự, `KHÔNG CHẮC` về mức cải thiện thứ hạng và việc Google giữ nguyên tiêu đề, xem phần nhược điểm ở trên)

#### Q01-02 · NÊN SỬA · toàn site · đã áp dụng

- **Trang:** mọi thẻ meta có tên giáo trình: 100 trang bài học (Q01-01), `/`, `/n5`, `/n4`, `/vocabulary`, `/n5/intro`, `/n5/reference`
- **Cho:** cả hai
- **Vấn đề:** site đang gọi bộ giáo trình này bằng nhiều cách: `Minna no Nihongo Sơ cấp I`, `Minna Sơ cấp I`, `Minna Sơ cấp II`, `các bài Minna`, `Minna no Nihongo`, và `Minna N5` (trong hai khóa `seo.n5.*` không còn dùng). Máy không chắc đó là một thứ, và `Minna` đứng một mình chỉ là chữ "mọi người".
- **Đang là:** xem danh sách ở Q01-05 và B01-09
- **Nên là:** một quy ước, ghi vào `.claude/rules/seo.md`:
  - Tên đầy đủ, dùng ở cấp khóa học (`/`, `/n5`, `/n4`, `/vocabulary`, `llms.txt` nếu có): `vi` `Minna no Nihongo Sơ cấp I` / `Minna no Nihongo Sơ cấp II`, `en` `Minna no Nihongo Elementary I` / `Minna no Nihongo Elementary II`.
  - Tên ngắn, dùng ở cấp bài học và luôn đi với số bài: `Minna no Nihongo` ở cả hai tiếng (`theo bài 5 giáo trình Minna no Nihongo` / `following Lesson 5 of Minna no Nihongo`). Số bài 1 đến 50 đã cho biết tập nào.
  - Không viết `Minna` đứng một mình, `Minna Sơ cấp`, `Minna N5`, `Minna Shokyu`. Luôn có một chữ nói rõ quan hệ: `theo`, `bám theo` / `follows`, `following`, `based on`. Không viết kiểu làm người đọc tưởng trang là của sách (`Minna no Nihongo bài 5: ...` làm tên trang).
  - Với các thẻ meta: mô tả của `/n4` (`Minna Sơ cấp II`) đã có câu sửa ở B01-09, mô tả của `/`, `/vocabulary`, `/n5` ở B01-01, B01-07, B01-09 đã theo đúng quy ước này. Không cần câu mới.
  - Với chữ trên trang: chỉ áp dụng cho những chỗ người dùng quyết định GIỮ ở Q01-05.
- **File:** `.claude/rules/seo.md`, `src/constants/courses/seo.ts` (nơi giữ tên giáo trình cho Q01-01), các file nêu ở B01-09
- **Vì sao:** một cách gọi nhất quán giúp công cụ tìm kiếm và AI nối 100 trang bài học với hai trang khóa học. Tên tiếng Anh `Elementary I` là cách site đang dùng. Tôi không kiểm được trên mạng tên tiếng Anh nào được tìm nhiều hơn (`Elementary 1`, `Shokyu 1`, `Book 1`), cũng như `Sơ cấp I` so với `Sơ cấp 1`. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về tên nào được gõ nhiều nhất)

#### Q01-03 · TÙY CHỌN · mẫu trang · hoãn

- **Trang:** `/n5/lesson-N/vocabulary`, `/grammar`, `/sentences` và cùng mẫu ở N4: 50 bài x 3 trang x 2 tiếng = 300 trang (`/reading` khi có lại)
- **Cho:** tìm kiếm
- **Vấn đề:** ba trang luyện tập của một bài dùng chung mô tả với trang bài học (bốn trang một mô tả), và mô tả đó nói về bài học chứ không nói trang luyện tập có gì.
- **Đang là:** (N5 bài 5) tiêu đề `Nihongoes | JLPT N5 | Bài 5 | Luyện từ vựng` (43) / `Nihongoes | JLPT N5 | Lesson 5 | Vocabulary practice` (52), và tương tự `Luyện ngữ pháp` (44) / `Grammar practice` (49), `Viết câu` (38) / `Sentence writing` (49). Mô tả cả ba trang: `Nói mình đi đâu, đi bằng gì, đi với ai và vào ngày nào.`
- **Nên là:**
  - Tiêu đề: GIỮ NGUYÊN cả ba, không thêm tên sách. Lý do: tránh bốn trang của một bài cùng tranh một câu tìm kiếm, và HTML của ba trang này hiện trống với crawler (xem ghi nhận ở trên), không nên kéo người tìm tên sách về đó. Nếu sau này vẫn muốn thêm thì cùng mẫu với Q01-01: `Nihongoes | JLPT N5 | Minna no Nihongo | Bài 5 | Luyện từ vựng` (62) / `Nihongoes | JLPT N5 | Minna no Nihongo | Lesson 5 | Vocabulary practice` (71).
  - Mô tả `/vocabulary` `vi`: `Bài tập từ vựng JLPT N5 theo bài 5 giáo trình Minna no Nihongo: nối từ với nghĩa và trắc nghiệm các từ vựng, mẫu câu của bài.` (125 ký tự)
  - Mô tả `/vocabulary` `en`: `JLPT N5 vocabulary practice following Lesson 5 of Minna no Nihongo: match words to meanings and answer multiple-choice questions.` (129 ký tự)
  - Mô tả `/grammar` `vi`: `Bài tập ngữ pháp JLPT N5 theo bài 5 giáo trình Minna no Nihongo: trắc nghiệm điền vào chỗ trống cho 7 điểm ngữ pháp của bài.` (124 ký tự)
  - Mô tả `/grammar` `en`: `JLPT N5 grammar practice following Lesson 5 of Minna no Nihongo: fill-in-the-blank questions on the 7 grammar points of the lesson.` (131 ký tự)
  - Mô tả `/sentences` `vi`: `Luyện viết câu JLPT N5 theo bài 5 giáo trình Minna no Nihongo: dịch từng câu tiếng Việt sang tiếng Nhật rồi xem đáp án.` (119 ký tự)
  - Mô tả `/sentences` `en`: `JLPT N5 sentence writing following Lesson 5 of Minna no Nihongo: put each English sentence into Japanese, then check the answer.` (128 ký tự)
  - Mô tả `/reading`, để dành cho khi có lại bài đọc (trang hiện không tồn tại, câu cần xem lại theo bài đọc mới): `Luyện đọc hiểu JLPT N5 theo bài 5 giáo trình Minna no Nihongo: các đoạn văn kèm câu hỏi trắc nghiệm.` (100 ký tự) / `JLPT N5 reading practice following Lesson 5 of Minna no Nihongo: passages with multiple-choice questions.` (105 ký tự). Tiêu đề giữ `Nihongoes | JLPT N5 | Bài 5 | Luyện đọc hiểu` (44) / `... | Lesson 5 | Reading practice` (49).
- **File:** `src/i18n/seo-meta.ts` (`getCourseLessonSeo`: nhánh có `section`), `src/i18n/messages/course.ts` (một khóa mô tả cho mỗi loại trang luyện tập)
- **Vì sao:** mỗi trang nên có mô tả riêng nói đúng trang có gì. Mức `TÙY CHỌN` vì việc cần làm trước với 300 trang này là quyết định chúng có nội dung trong HTML hay `noindex`, việc đó để batch 03 đến 05 xét. Nếu chúng thành `noindex` thì đề xuất này không còn cần. (`CHẮC` về mô tả trùng và loại bài tập của từng trang, `KHÔNG CHẮC` về lợi ích)

#### Q01-04 · TÙY CHỌN · mẫu trang · hoãn

- **Trang:** 100 trang bài học
- **Cho:** cả hai
- **Vấn đề:** JSON-LD không hiện trên trang nhưng cũng không phải thẻ meta, nên lựa chọn "chỉ meta tag" chưa nói có được ghi tên sách vào đó hay không. Cần người dùng quyết.
- **Đang là:** site chưa có JSON-LD nào (B01-06 đang chờ duyệt)
- **Nên là:** chọn MỘT.
  - **A. Không ghi tên sách vào JSON-LD của trang bài học (tôi nghiêng về cách này).** Nếu B01-06 được duyệt thì trang bài học chỉ có `BreadcrumbList` theo breadcrumb đang hiện (`JLPT N5 / Bài 5`). Quan hệ với sách chỉ ghi trong JSON-LD `Course` của `/n5`, `/n4` (bước 2 của B01-06), và chỉ khi tên sách còn hiện trên hai trang đó (Q01-05).
  - **B. Ghi vào JSON-LD của trang bài học:** `LearningResource` (`name`, `description`, `inLanguage`, `isAccessibleForFree: true`, `educationalLevel: "JLPT N5"`, `isPartOf` trỏ về khóa học) kèm `isBasedOn: { "@type": "Book", "name": "Minna no Nihongo Elementary I" }`.
- **File:** (chỉ khi chọn B) component JSON-LD của B01-06, `src/app/[locale]/[jlptLevel]/[lessonId]/page.tsx`
- **Vì sao:** hướng dẫn về dữ liệu có cấu trúc của Google yêu cầu JSON-LD chỉ mô tả thứ người đọc thấy trên trang. Tên sách không có trên trang bài học thì phương án B đi ngược điều đó, và Google không có kết quả đặc biệt nào cho `LearningResource` hay `isBasedOn`, nên lợi ích chỉ là suy đoán rằng AI đọc được. (`CHẮC` là hiện không có JSON-LD, `KHÔNG CHẮC` về lợi ích của B)

#### Q01-05 · TÙY CHỌN · toàn site · hoãn

- **Trang:** `/`, `/n5`, `/n4`, `/n5/intro`, `/n5/reference` (10 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** người dùng đã chọn không để tên sách trên trang bài học. Một số trang KHÔNG phải bài học hiện đang có tên sách trong phần người đọc thấy. Mục này chỉ liệt kê để người dùng quyết giữ hay gỡ, tôi không chọn thay.
- **Đang là:** (theo mã nguồn, mọi chỗ đều hiện ra trang)
  - `/` và `/vi`, thẻ khóa N4: `Minna no Nihongo Sơ cấp II - bài 26 đến 50.` / `Minna no Nihongo Elementary II - lessons 26 to 50.` (`src/constants/courses/summaries.ts`, bản chép ở `n4/index.ts` `subtitle`)
  - `/n5`, câu dẫn dưới `h1`: `Lộ trình JLPT N5 từng bước, bám theo giáo trình Minna no Nihongo Sơ cấp I.` / `A step-by-step JLPT N5 path that follows the textbook Minna no Nihongo Elementary I.` (`src/constants/courses/n5/index.ts` `intro`)
  - `/n5`, thẻ `Thông tin tham khảo`: `Bảng tra và ghi chú ngữ pháp cuối sách Minna Sơ cấp I - số, thời gian, trợ số từ và các dạng động từ.` / `Back-matter charts and grammar notes from Minna no Nihongo Elementary I - numbers, time, counters, and verb forms.` (`src/i18n/messages/course.ts` `referencePageIntro`)
  - `/n4`, câu dẫn dưới `h1`: `Tiếp nối N5 với Minna Sơ cấp II, bao phủ ngữ pháp và từ vựng JLPT N4.` / `Continues from N5 with Minna no Nihongo Elementary II, covering JLPT N4 grammar and vocabulary.` (`src/constants/courses/n4/index.ts` `intro`)
  - `/n5/intro`, câu dẫn: `Đọc trước Bài 1 - đặc điểm tiếng Nhật, câu trong lớp và chào hỏi hàng ngày theo Minna no Nihongo Sơ cấp I.` / `Read this before Lesson 1 - basics of Japanese, classroom phrases, and everyday greetings from Minna no Nihongo Elementary I.`, và câu mở phần đầu: `Những điểm ngữ pháp nền xuất hiện xuyên suốt các bài Minna.` / `Basic grammar points that come up throughout the Minna lessons.` (`src/constants/courses/n5/intro.ts`). Câu dẫn cũng là mô tả meta của trang.
  - `/n5/reference`, câu dẫn: `Bảng tra và ghi chú ngữ pháp cuối sách Minna no Nihongo Sơ cấp I.` / `Back-matter charts and grammar notes from Minna no Nihongo Elementary I.` (`src/constants/courses/n5/reference/index.ts`). Câu dẫn cũng là mô tả meta của trang.
  - Đề xuất đang chờ duyệt có thêm tên sách lên trang: câu dẫn trang chủ của B01-10 (`... hai khóa JLPT N5 và N4 theo giáo trình Minna no Nihongo.`). `llms.txt` của B01-14 là file riêng, không phải chữ trên trang.
  - Không có tên sách trên trang: 100 trang bài học, 300 trang luyện tập, `/vocabulary`, `/flashcards`, `/mock-test`, `/listening`, `/credits`.
- **Nên là:** người dùng chọn cho từng chỗ.
  - **Giữ:** khi đó sửa cho thống nhất tên theo Q01-02 (`Minna Sơ cấp I`, `Minna Sơ cấp II`, `các bài Minna` thành tên đầy đủ). Hai trang khóa học là nơi duy nhất trên site nói rõ bằng chữ nhìn thấy rằng khóa bám theo giáo trình nào, tức là nơi nâng đỡ cho tên sách ở tiêu đề của 100 trang bài học (Q01-01) và là câu AI trích được khi trả lời "Nihongoes dạy theo giáo trình nào".
  - **Gỡ:** khi đó tên sách chỉ còn trong thẻ meta trên toàn site, nhược điểm nêu ở trên (tín hiệu yếu, Google dễ bỏ tên sách khỏi tiêu đề) nặng thêm, và B01-10 cần bỏ vế `theo giáo trình Minna no Nihongo` trong câu dẫn. Hai câu `cuối sách` / `Back-matter ... from` là hai câu duy nhất nói nội dung lấy từ sách chứ không chỉ theo sách, người dùng có thể cân nhắc riêng hai câu này.
- **File:** các file nêu ở từng dòng trên
- **Vì sao:** lựa chọn của người dùng nói về trang bài học, tôi không tự mở rộng nó sang các trang khác theo chiều nào. (`CHẮC` về danh sách, lấy từ mã nguồn và khớp với batch 01)

Nếu người dùng không muốn nhắc tên sách ở từng bài (không duyệt Q01-01):

- Chỉ nhắc ở cấp khóa học: mô tả meta của `/n5`, `/n4`, `/vocabulary` theo B01-07 và B01-09 (`25 bài`, `bài 26 đến 50`, `50 bài Minna no Nihongo`). Người tìm "minna no nihongo bài 5" khi đó nhiều nhất chỉ tới được trang khóa học.
- Vẫn nên làm mô tả bài học đầy hơn mà không có tên sách: `Bài 5 khóa JLPT N5: 56 từ vựng, 7 điểm ngữ pháp, hội thoại và bài tập. Nói mình đi đâu, đi bằng gì, đi với ai và vào ngày nào.` (126 ký tự) / `JLPT N5 Lesson 5: 56 words, 7 grammar points, conversations and practice. Say where you are going, how you get there, who you go with, and on what day.` (151 ký tự). Tiêu đề giữ nguyên.

### Batch 01 (2026-12-27): `/` .. `/alphabet`

50 trang, mỗi địa chỉ hai tiếng: trang chủ, `/privacy`, `/credits`, `/vocabulary`, `/flashcards`, `/review` và 6 trang con, 4 trang `/practice`, `/mock-test`, `/listening`, `/n5`, `/n5/intro`, `/n5/reference`, `/n4`, `/kanji`, `/kanji-n5`, `/alphabet`. Đây là batch đầu nên các vấn đề toàn site (robots.txt, sitemap, JSON-LD, llms.txt, trang ngoài sitemap) cũng ghi ở đây.

- Nguồn: `tmp/seo/batch-01.json`, `tmp/seo/site.json` (2152 trang, sitemap 1660 địa chỉ), HTML trong `.next/server/app/`, mã nguồn. Build lúc 16:48, commit cuối của `master` lúc 17:01 cùng ngày (giờ Việt Nam): các kết luận dưới đây đã đối chiếu với mã nguồn và khớp.
- Chưa có số liệu Search Console hay lượt truy cập, nên không đề xuất nào hứa thứ hạng. Không gọi ra mạng, nên tên crawler của AI và điều kiện rich result của Google ghi theo hiểu biết sẵn có, cần xem lại tài liệu của từng hãng khi áp dụng.
- Số đề xuất: 3 `PHẢI SỬA`, 8 `NÊN SỬA`, 4 `TÙY CHỌN`.
- Câu chữ đề nghị là mô tả meta nên có liệt kê thứ trang có (đó là việc của mô tả), không phải câu dẫn trên trang. Mọi câu mới vẫn phải qua `translation-checker` và `trilingual-checker` trước khi áp dụng (`seo.md`).

Đã kiểm và đạt trên cả 50 trang: canonical trỏ về chính trang, `hreflang` đủ `en` / `vi` / `x-default` và khớp hai chiều, `html lang` đúng, `og:url` và `og:locale` đúng trang, có `twitter:card`, không trang nào có ảnh thiếu `alt` (không có ảnh), mỗi trang một `h1` (trừ `/flashcards`, xem B01-03). `/sentry-test` (ngoài sitemap) đã có `noindex, follow`.

Ghi nhận nhỏ, chưa thành đề xuất:

- `/n5/mock-test` (ngoài sitemap) là trang chuyển hướng về `/mock-test` bằng `redirect()` nên trả mã 307 (tạm thời). Địa chỉ cũ đã bỏ hẳn thì nên là 308: chuyển vào `OLD_ADDRESSES` của `next.config.ts` với `permanent: true` như các địa chỉ cũ khác.
- `/kanji-n5` mới có 1 unit (62 từ trong `<main>`), mô tả lại nói "the N5 kanji". Không sai, nhưng trang còn mỏng cho đến khi có thêm unit.
- `/vocabulary` nặng 3,4 MB HTML cho 2.090 từ. Nội dung có thật trong HTML nên crawler đọc được, chỉ nặng. Trang tiếng Việt in `2090 từ`, trang tiếng Anh in `2,090 words`.
- `h1` của các trang hub rất ngắn (`Alphabet`, `Kanji`, `Listening practice`) và không có chữ "Japanese" / "tiếng Nhật". Tiêu đề trang đã bù phần này, và rule `design.md` muốn câu chữ ngắn, nên không đề nghị đổi.
- Chưa có `og:locale:alternate` cho tiếng còn lại. Tác động rất nhỏ.

#### B01-01 · PHẢI SỬA · trang · đã áp dụng

- **Trang:** `/` và `/vi`
- **Cho:** cả hai
- **Vấn đề:** tiêu đề trang chủ là khẩu hiệu tiếng Anh ở cả hai tiếng, không có cụm từ nào người học gõ ("CHT" không ai tìm), và trang tiếng Việt không có chữ tiếng Việt nào trong tiêu đề lẫn `og:title`. Mô tả thì trùng nguyên văn với `/alphabet` (`sameDescriptionPages: 1`) và chỉ nói về bảng chữ cái, trong khi trang chủ dẫn tới cả kanji, khóa JLPT, luyện tập.
- **Đang là:**
  - Tiêu đề (cả hai tiếng): `Nihongoes | Learn Japanese with CHT`
  - Mô tả `vi`: `Học bảng chữ cái tiếng Nhật - hiragana và katakana - với bảng chữ đầy đủ, phát âm chuẩn và nhiều bài tập giúp bạn ghi nhớ từng chữ tiếng Nhật dễ dàng.`
  - Mô tả `en`: `Learn the Japanese alphabet - hiragana and katakana - with full charts, accurate audio, and plenty of exercises to help you memorize every Japanese character easily.`
- **Nên là:**
  - Tiêu đề `vi`: `Nihongoes | Học tiếng Nhật miễn phí: bảng chữ cái, kanji, JLPT` (62 ký tự)
  - Tiêu đề `en`: `Nihongoes | Learn Japanese for Free: Kana, Kanji, JLPT N5-N4` (60 ký tự)
  - Mô tả `vi`: `Trang học tiếng Nhật miễn phí: bảng chữ cái hiragana và katakana, 2.136 chữ kanji, khóa JLPT N5 và N4 theo Minna no Nihongo, luyện nghe và đề thi thử.` (150 ký tự)
  - Mô tả `en`: `A free site for learning Japanese: hiragana and katakana, the 2,136 Jōyō kanji, JLPT N5 and N4 courses based on Minna no Nihongo, listening and mock tests.` (155 ký tự)
  - Khẩu hiệu `Learn Japanese with CHT` (`SITE_TAGLINE`) hiện chỉ dùng cho tiêu đề này. Khẩu hiệu giữ tiếng Anh là lựa chọn của người dùng, nên nếu muốn giữ nó thì đặt ở chỗ khác (ảnh `og-image.png`, trang `/credits`), còn thẻ `<title>` dùng câu mới.
- **File:** `src/i18n/messages/seo.ts` (`home.description`, thêm `home.title`), `src/i18n/seo-meta.ts` (nhánh `routeKey === 'home'` đang ghép `SITE_TAGLINE`), `src/constants/site.ts`
- **Vì sao:** tiêu đề và mô tả trang chủ là thứ hiện ra đầu tiên khi tìm tên site hoặc "học tiếng Nhật miễn phí", và là câu AI dùng để nói site này là gì. Số 2.136 chữ, N5, N4, Minna no Nihongo, luyện nghe, thi thử đều có trên các trang của batch này. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về mức cải thiện thứ hạng)

#### B01-02 · PHẢI SỬA · mẫu trang · đã áp dụng

- **Trang:** `/flashcards/[collectionId]`: 244 collection dựng sẵn x 2 tiếng = 488 trang (`site.json`: `pagesNotInSitemapBySection./flashcards`), và mọi collection người học tự tạo
- **Cho:** cả hai
- **Vấn đề:** 488 trang này không có trong sitemap nhưng vẫn `index, follow`. HTML của chúng không có nội dung: `<main>` chỉ có `BAILOUT_TO_CLIENT_SIDE_RENDERING` và chân trang, không `h1`. Cả 488 trang dùng chung một mô tả (`repeatedDescriptions`: 245 trang mỗi tiếng). `/flashcards/untitled` còn trùng tiêu đề với `/flashcards` (`repeatedTitles`). Nội dung thật của chúng (từ của một bài) đã có ở trang bài học.
- **Đang là:** `robots: index, follow, max-image-preview:large`, ví dụ `.next/server/app/en/flashcards/default-n5-lesson-1.html`: tiêu đề `Nihongoes | Flashcards | N5 | Lesson 1: I'm Tanaka`, mô tả `Collections of vocabulary flashcards saved in your browser.`
- **Nên là:** `robots: noindex, follow` cho mọi địa chỉ khớp `FLASHCARD_COLLECTION_PATH`, giữ ngoài sitemap như hiện nay. Không chặn bằng `robots.txt` (bị chặn thì crawler không đọc được thẻ `noindex`). Cách khác, nếu muốn các trang này được tìm thấy: dựng danh sách card của collection trên server và viết mô tả riêng cho từng trang. Tôi không đề nghị cách này vì nó lặp lại trang bài học.
- **File:** `src/i18n/seo-meta.ts` (`getSeoMetadata`: thêm điều kiện bên cạnh `routeKey === 'notFound'`)
- **Vì sao:** gần 500 trang trống và trùng mô tả so với 1660 trang trong sitemap là tỉ lệ lớn. Công cụ tìm kiếm tốn lượt thu thập vào đó, còn crawler của AI không chạy JavaScript thì thấy trang trắng. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về mức Google trừ điểm cả site)

#### B01-03 · PHẢI SỬA · trang · đã áp dụng

- **Trang:** `/flashcards` và `/vi/flashcards`
- **Cho:** cả hai
- **Vấn đề:** trang có trong sitemap và được trang chủ dẫn tới, nhưng HTML không có `h1`, không có tiêu đề phần nào, `<main>` chỉ có 22 từ của chân trang (`mainWords: 22`, `headingCount: 0`), trong khi nặng 2,07 MB (`vi`: 2,26 MB). Nguyên nhân: cả trang nằm trong `<Suspense fallback={null}>` và component dùng `useSearchParams`, nên Next không dựng gì trên server. Mô tả cũng ngắn (59 và 50 ký tự) và chỉ nói "lưu trên trình duyệt".
- **Đang là:**
  - `<main>` trong HTML: trống
  - Tiêu đề (cả hai tiếng): `Nihongoes | Flashcards`
  - Mô tả `vi`: `Collection flashcard từ vựng lưu trên trình duyệt.`
  - Mô tả `en`: `Collections of vocabulary flashcards saved in your browser.`
- **Nên là:**
  - Dựng trên server, ngoài `Suspense` (hoặc làm `fallback` của nó): `h1` `Flashcards`, một câu dẫn, và danh sách nhóm collection dựng sẵn (Bảng chữ cái, JLPT N5, JLPT N4, Bộ thủ, từng lớp kanji) có liên kết. Phần tab và collection của người học vẫn dựng ở trình duyệt.
  - Câu dẫn `vi`: `Flashcard có sẵn cho từng bài JLPT N5, N4, từng bài kanji, bộ thủ và bảng chữ cái.`
  - Câu dẫn `en`: `Ready-made flashcards for every JLPT N5 and N4 lesson, every kanji lesson, the radicals and the kana.`
  - Tiêu đề `vi`: `Nihongoes | Flashcards tiếng Nhật: từ vựng, ngữ pháp, kanji` (59 ký tự)
  - Tiêu đề `en`: `Nihongoes | Japanese Flashcards: Vocabulary, Grammar, Kanji` (59 ký tự)
  - Mô tả `vi`: `Flashcard tiếng Nhật theo từng bài JLPT N5, N4, từng bài kanji, bộ thủ và bảng chữ cái, kèm collection tự tạo và ôn tập hằng ngày theo lặp lại ngắt quãng.` (154 ký tự)
  - Mô tả `en`: `Japanese flashcards for every JLPT N5 and N4 lesson, the Jōyō kanji, radicals and kana, plus your own collections and a daily spaced-repetition review.` (151 ký tự)
  - Lưu ý khi áp dụng: `getFlashcardCollectionSeo` dùng `seo.flashcards.title` làm phần cha của tiêu đề trang collection (`Nihongoes | Flashcards | N5 | ...`). Đổi tiêu đề hub thì tách khóa riêng cho phần cha, giữ `Flashcards`.
- **File:** `src/app/[locale]/flashcards/page.tsx`, `src/app/[locale]/flashcards/_components/flashcards-page.tsx`, `src/i18n/messages/seo.ts` (`flashcards`), `src/i18n/messages/flashcards.ts` (câu dẫn), `src/i18n/seo-meta.ts`
- **Vì sao:** một trang không có `h1` và không có chữ thì cả công cụ tìm kiếm lẫn AI đều không biết nó nói gì, dù đây là trang giới thiệu một tính năng chính. Các nhóm collection dựng sẵn là dữ liệu tĩnh, dựng trên server được. (`CHẮC`)

#### B01-04 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/review`, `/review/vocabulary`, `/review/grammar`, `/review/kanji`, `/review/radicals`, `/review/hiragana`, `/review/katakana` (14 trang với `/vi`)
- **Cho:** tìm kiếm
- **Vấn đề:** đây là trang riêng của từng người học (danh sách ôn lưu trong trình duyệt). HTML của 6 trang con chỉ có `h1` và chân trang (24 đến 25 từ), trang `/review` chỉ có các dòng trạng thái trống (`No cards on this review list yet.`). Vậy mà cả 14 trang đều `index, follow`, nằm trong sitemap với `priority` 0.8.
- **Đang là:** `robots: index, follow`, có trong sitemap (`SITEMAP_PATHS` lấy mọi đường dẫn của `routes`)
- **Nên là:** `robots: noindex, follow` cho 7 route `review*`, và bỏ chúng khỏi sitemap. Vẫn để liên kết trong menu.
- **File:** `src/i18n/seo-meta.ts` (`getSeoMetadata`), `src/constants/routes.ts` (`SITEMAP_PATHS`: lọc các khóa `review*`) hoặc `src/app/sitemap.ts`
- **Vì sao:** không ai tìm "ôn tập hằng ngày" để vào một trang trống, và trang trống trong sitemap làm loãng tín hiệu của các trang có nội dung. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về mức tác động)

#### B01-05 · NÊN SỬA · toàn site · hoãn

- **Trang:** `public/robots.txt`
- **Cho:** AI
- **Vấn đề:** `robots.txt` chỉ có `User-agent: *` / `Allow: /`, không nói gì với crawler của AI. Như vậy mọi crawler đều được vào, kể cả crawler lấy nội dung để huấn luyện mô hình, mà chưa ai quyết định điều đó. Cho hay không cho huấn luyện là quyết định của người dùng (`seo.md`), nên đề xuất này là một lựa chọn, tôi không chọn thay.
- **Đang là:**

  ```txt
  User-agent: *
  Allow: /

  Sitemap: https://nihongoes.com/sitemap.xml
  ```

- **Nên là:** chọn MỘT trong ba phương án.
  - **A. Cho crawler tìm kiếm và trả lời của AI, chặn crawler huấn luyện:**

    ```txt
    User-agent: *
    Allow: /

    # AI search and answer crawlers: allowed, they quote and link the source
    User-agent: OAI-SearchBot
    User-agent: ChatGPT-User
    User-agent: Claude-SearchBot
    User-agent: Claude-User
    User-agent: PerplexityBot
    User-agent: Perplexity-User
    Allow: /

    # AI training crawlers: blocked
    User-agent: GPTBot
    User-agent: ClaudeBot
    User-agent: Google-Extended
    User-agent: CCBot
    Disallow: /

    Sitemap: https://nihongoes.com/sitemap.xml
    ```

  - **B. Cho tất cả, ghi rõ ra:** như A nhưng nhóm huấn luyện cũng là `Allow: /`. Hành vi giống hiện nay, khác ở chỗ đã là quyết định có ghi lại.
  - **C. Giữ nguyên:** không sửa file, chỉ ghi vào `seo.md` rằng người dùng đồng ý cho mọi crawler.

- **File:** `public/robots.txt`, và một dòng trong `.claude/rules/seo.md` ghi phương án đã chọn
- **Vì sao:** điều cần cho việc được AI dẫn nguồn là KHÔNG chặn nhóm tìm kiếm và trả lời, hiện đang đạt. `Google-Extended` chỉ quản việc Gemini dùng nội dung, không ảnh hưởng Google Search hay AI Overviews (hai thứ đó theo `Googlebot`). Chặn `CCBot` thì nội dung không vào kho Common Crawl mà nhiều bên dùng để huấn luyện. Nội dung site có phần bám theo giáo trình Minna no Nihongo, người dùng có thể cân nhắc điều này khi chọn. (`CHẮC` về hiện trạng. `KHÔNG CHẮC` về danh sách tên crawler: không gọi ra mạng được, cần đối chiếu tài liệu của OpenAI, Anthropic, Perplexity, Google khi áp dụng)

#### B01-06 · NÊN SỬA · toàn site · đã áp dụng

- **Trang:** mọi trang (cả 50 trang của batch có `jsonLdTypes: []`, và `src/` không có chuỗi `ld+json` nào)
- **Cho:** cả hai
- **Vấn đề:** site không có dữ liệu có cấu trúc nào. Máy không được nói rõ tên site, ai đứng sau, trang nào là con của trang nào.
- **Đang là:** không có thẻ `<script type="application/ld+json">`
- **Nên là:** làm theo hai bước, bước 2 là tùy chọn.
  - **Bước 1a, trang chủ (hai tiếng):** `WebSite` + `Organization`, chỉ mô tả thứ có thật trên trang:

    ```json
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://nihongoes.com/#website",
          "url": "https://nihongoes.com",
          "name": "Nihongoes",
          "description": "(mô tả trang chủ của B01-01, theo tiếng của trang)",
          "inLanguage": ["en", "vi"],
          "publisher": { "@id": "https://nihongoes.com/#organization" }
        },
        {
          "@type": "Organization",
          "@id": "https://nihongoes.com/#organization",
          "name": "Nihongoes",
          "url": "https://nihongoes.com",
          "logo": "https://nihongoes.com/favicon.png"
        }
      ]
    }
    ```

    Không thêm `SearchAction` (site không có trang kết quả tìm kiếm), không thêm đánh giá hay số sao.

  - **Bước 1b, mọi trang có `PageBreadcrumb`:** `BreadcrumbList` sinh từ chính các mục breadcrumb đang hiện (`JLPT N5 / Mở đầu`), thêm mục cuối là trang hiện tại. Sửa một lần trong component, không sửa từng trang.
  - **Bước 2 (tùy chọn), `/n5` và `/n4`:** `Course` (`name`, `description`, `provider` là `Organization` trên, `inLanguage`, `isAccessibleForFree: true`) kèm `ItemList` các bài học theo đúng danh sách đang hiện.

- **File:** component mới `src/components/json-ld/index.tsx`, `src/app/[locale]/page.tsx`, `src/components/page-breadcrumb/index.tsx`, `src/app/[locale]/[jlptLevel]/page.tsx` (bước 2)
- **Vì sao:** `WebSite.name` là nguồn Google dùng cho tên site trong kết quả, `BreadcrumbList` thay địa chỉ thô bằng đường dẫn có tên, và cả hai giúp AI hiểu cấu trúc site. Dữ liệu sinh lúc build, không thêm lượt gọi hàm. (`CHẮC` là hiện không có. `KHÔNG CHẮC` việc Google có hiện rich result hay không, nhất là `Course`: điều kiện của Google cho loại này cần xem lại tài liệu trước khi làm bước 2)

#### B01-07 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/vocabulary`, `/kanji`, `/mock-test`, `/listening` (8 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** tiêu đề và mô tả của mấy trang hub này chưa có cụm từ người học gõ và chưa nói người học nhận được gì. `/vocabulary` là trang nhiều nội dung nhất batch (2.090 từ) nhưng tiêu đề không có "JLPT", "N5", "Minna no Nihongo", mô tả chỉ 59 và 45 ký tự. `/kanji` mô tả 68 và 56 ký tự. `/mock-test` không nêu cấp N5, N4 trong tiêu đề. `/listening` tiếng Anh mô tả 167 ký tự, bị cắt.
- **Đang là:**
  - `/vocabulary`: `Nihongoes | Tổng hợp từ vựng và mẫu câu` / `Nihongoes | All vocabulary and phrases`, mô tả `Toàn bộ từ vựng và mẫu câu của các khóa JLPT.` / `Every vocabulary word and set phrase from the JLPT courses.`
  - `/kanji`: mô tả `Kanji thông dụng (Jōyō) theo lớp tiểu học và cấp Kanken.` / `The standard-use (Jōyō) kanji, by elementary grade and Kanken level.`
  - `/mock-test`: `Nihongoes | Thi thử JLPT` / `Nihongoes | JLPT mock tests`
  - `/listening` `en`: `Japanese listening exercises by JLPT level: monologues, dialogues, phone calls and directions, with questions and a transcript that marks each character as it is read.`
- **Nên là:** (chỉ đổi thẻ tiêu đề và mô tả, `h1` và tên trong menu giữ nguyên)
  - `/vocabulary` tiêu đề `vi`: `Nihongoes | Từ vựng JLPT N5, N4 theo Minna no Nihongo` (53 ký tự)
  - `/vocabulary` tiêu đề `en`: `Nihongoes | JLPT N5 & N4 Vocabulary List (Minna no Nihongo)` (59 ký tự)
  - `/vocabulary` mô tả `vi`: `Hơn 2.000 từ vựng và mẫu câu JLPT N5, N4 xếp theo 50 bài Minna no Nihongo, có furigana, nghĩa tiếng Việt, ô tìm kiếm và lọc theo bài.` (133 ký tự)
  - `/vocabulary` mô tả `en`: `More than 2,000 words and set phrases from the JLPT N5 and N4 courses, in the order of the 50 Minna no Nihongo lessons, with furigana, meanings and search.` (155 ký tự)
  - `/kanji` mô tả `vi`: `Học 2.136 chữ kanji thông dụng (Jōyō) theo thứ tự: 1.026 chữ theo lớp tiểu học, rồi 1.110 chữ theo cấp Kanken, có cách đọc, từ ví dụ, trắc nghiệm và tập viết.` (158 ký tự)
  - `/kanji` mô tả `en`: `The 2,136 Jōyō (standard-use) kanji in order: 1,026 by elementary school grade, then 1,110 by Kanken level, with readings, example words, quizzes and writing.` (158 ký tự)
  - `/mock-test` tiêu đề `vi`: `Nihongoes | Đề thi thử JLPT N5, N4 miễn phí, có giải thích` (58 ký tự)
  - `/mock-test` tiêu đề `en`: `Nihongoes | Free JLPT N5 & N4 Mock Tests with Explanations` (58 ký tự)
  - `/mock-test` mô tả `vi`: `Đề thi thử JLPT N5 và N4 miễn phí theo đúng cấu trúc đề thật: có giờ cho từng phần, có phần nghe, chấm điểm và giải thích từng câu.` (131 ký tự)
  - `/mock-test` mô tả `en`: `Free JLPT N5 and N4 mock tests laid out like the real exam: a time limit for each paper, a listening paper, a score, and an explanation for every question.` (155 ký tự)
  - `/listening` mô tả `en`: `Japanese listening exercises by JLPT level: monologues, dialogues, phone calls and directions, with questions and a transcript that follows the audio.` (150 ký tự). Mô tả `vi` (129 ký tự) giữ nguyên.
- **File:** `src/i18n/messages/seo.ts` (`vocabulary`, `kanji`, `mockTest`, `listening`)
- **Vì sao:** các con số lấy từ chính trang (`2,090 words`, `1026` + `1110` chữ, 3 đề N5 và 2 đề N4). Khi thêm đề N3 hoặc số từ đổi nhiều thì phải sửa lại câu, đừng để số sai. "đề thi thử JLPT N5", "từ vựng Minna no Nihongo", "JLPT N5 vocabulary list" là kiểu câu người học gõ. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lượng tìm kiếm vì chưa có Search Console)

#### B01-08 · NÊN SỬA · mẫu trang · đã áp dụng

- **Trang:** `/practice/verbs/te`, `/practice/verbs/nai`, `/practice/verbs/dictionary` (6 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** ba trang này có sẵn trong HTML một bài hướng dẫn chia động từ đầy đủ (nhóm 1, 2, 3, bảng đổi âm, ngoại lệ: 360 đến 437 từ), nhưng tiêu đề và mô tả chỉ gọi chúng là bài trắc nghiệm, mô tả ngắn (51 đến 61 ký tự). Người học lại thường gõ tên thể bằng chữ Latin (`te form`, `thể te`, `thể từ điển`), mà tiêu đề chỉ có chữ Nhật.
- **Đang là:**
  - `te`: `Nihongoes | Bài tập chia thể て` / `Nihongoes | て Form Quiz`, mô tả `Trắc nghiệm biến đổi động từ tiếng Nhật sang thể て.` / `Multiple-choice practice for Japanese verb て forms.`
  - `nai` và `dictionary`: cùng mẫu câu đó
- **Nên là:**
  - `te` tiêu đề `vi`: `Nihongoes | Thể て (thể te): cách chia và bài tập`
  - `te` tiêu đề `en`: `Nihongoes | て Form (Te Form): Rules and Practice Quiz`
  - `te` mô tả `vi`: `Cách đổi động từ tiếng Nhật từ thể ます sang thể て theo từng nhóm, có bảng quy tắc, ngoại lệ và bài trắc nghiệm để luyện.`
  - `te` mô tả `en`: `How to change a Japanese verb from the ます form to the て form, group by group, with the rule chart, the exceptions and a multiple-choice quiz.`
  - `nai` tiêu đề `vi`: `Nihongoes | Thể ない (thể nai): cách chia và bài tập`
  - `nai` tiêu đề `en`: `Nihongoes | ない Form (Nai Form): Rules and Practice Quiz`
  - `nai` mô tả `vi`: `Cách đổi động từ tiếng Nhật từ thể ます sang thể ない theo từng nhóm, có bảng quy tắc, ngoại lệ và bài trắc nghiệm để luyện.`
  - `nai` mô tả `en`: `How to change a Japanese verb from the ます form to the ない form, group by group, with the rule chart, the exceptions and a multiple-choice quiz.`
  - `dictionary` tiêu đề `vi`: `Nihongoes | Thể nguyên dạng (thể từ điển): cách chia, bài tập`
  - `dictionary` tiêu đề `en`: `Nihongoes | Dictionary Form (辞書形): Rules and Practice Quiz`
  - `dictionary` mô tả `vi`: `Cách đổi động từ tiếng Nhật từ thể ます sang thể nguyên dạng (thể từ điển) theo từng nhóm, có bảng quy tắc, ngoại lệ và bài trắc nghiệm để luyện.`
  - `dictionary` mô tả `en`: `How to change a Japanese verb from the ます form to the dictionary form, group by group, with the rule chart, the exceptions and a multiple-choice quiz.`
  - `/practice/particles` (tiêu đề và mô tả đã nêu rõ trợ từ nào) giữ nguyên.
- **File:** `src/i18n/messages/seo.ts` (`practice.verbs.te`, `nai`, `dictionary`)
- **Vì sao:** "cách chia thể te", "te form rules" là câu hỏi rất phổ biến của người học N5, và trang đã có sẵn câu trả lời dạng bảng, đúng kiểu đoạn AI hay trích. Tiêu đề hiện nay giấu mất phần đó. (`CHẮC` về nội dung trang, `KHÔNG CHẮC` về lượng tìm kiếm)

#### B01-09 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/n5`, `/n4`, `/n5/reference` (6 trang với `/vi`)
- **Cho:** cả hai
- **Vấn đề:** (1) Mô tả `/n5` không nêu giáo trình và số bài, còn `/n4` tiếng Việt gọi giáo trình là `Minna Sơ cấp II` trong khi mọi chỗ khác viết `Minna no Nihongo Sơ cấp II`: tên gọi không nhất quán. (2) `/n5/reference` có các bảng người học hay tìm (số đếm, giờ, ngày tháng, đơn vị đếm, chia động từ) nhưng mô tả chỉ nói "bảng tra cuối sách" (72 và 65 ký tự). (3) `seo.n5.intro` và `seo.n5.reference` trong `messages/seo.ts` không còn được dùng: `getCourseExtraSeo` trả kết quả trước khi tới chúng.
- **Đang là:**
  - `/n5` mô tả: `Khóa học JLPT N5 miễn phí, có lộ trình. Mỗi bài dạy từ vựng và ngữ pháp tiếng Nhật cốt lõi kèm câu ví dụ và luyện viết câu.` / `A free, structured JLPT N5 course. Each lesson teaches core Japanese vocabulary and grammar with example sentences and sentence writing practice.`
  - `/n4` mô tả: `Khóa học JLPT N4 theo Minna Sơ cấp II. Bài 26-50 với từ vựng, ngữ pháp và luyện viết câu.` / `A JLPT N4 course that follows Minna no Nihongo Elementary II. Lessons 26-50 with vocabulary, grammar and sentence writing practice.`
  - `/n5/reference` mô tả: `Bảng tra và ghi chú ngữ pháp cuối sách Minna no Nihongo Sơ cấp I.` / `Back-matter charts and grammar notes from Minna no Nihongo Elementary I.`
- **Nên là:**
  - `/n5` mô tả `vi`: `Khóa học JLPT N5 miễn phí theo giáo trình Minna no Nihongo Sơ cấp I: 25 bài, mỗi bài có từ vựng, ngữ pháp, hội thoại, bài trắc nghiệm và luyện viết câu.` (152 ký tự)
  - `/n5` mô tả `en`: `A free JLPT N5 course that follows Minna no Nihongo Elementary I: 25 lessons, each with vocabulary, grammar, a conversation, quizzes and sentence writing.` (154 ký tự)
  - `/n4` mô tả `vi`: `Khóa học JLPT N4 miễn phí theo giáo trình Minna no Nihongo Sơ cấp II: bài 26 đến 50, mỗi bài có từ vựng, ngữ pháp, hội thoại, bài trắc nghiệm và luyện viết câu.` (160 ký tự)
  - `/n4` mô tả `en`: `A free JLPT N4 course that follows Minna no Nihongo Elementary II: lessons 26-50, each with vocabulary, grammar, a conversation, quizzes and sentence writing.` (158 ký tự)
  - `/n5/reference` mô tả `vi` (chỉ thẻ meta, câu dẫn trên trang giữ nguyên): `Phần tham khảo của khóa JLPT N5: bảng số đếm, cách nói giờ và ngày tháng, các đơn vị đếm, bảng chia động từ và hai chuyên đề ngữ pháp.` (134 ký tự)
  - `/n5/reference` mô tả `en`: `Reference charts for the JLPT N5 course: numbers, telling time and dates, counters, verb conjugation tables and two grammar notes.` (130 ký tự)
  - Tiêu đề `/n5/reference` giữ `Nihongoes | JLPT N5 | Thông tin tham khảo` theo `navigation.md`. Đặt hai câu mô tả mới vào `seo.n5.reference.description` và cho `getCourseExtraSeo` đọc nó, xóa các khóa `seo.n5.*` còn lại không dùng.
- **File:** `src/constants/courses/seo.ts` và bản chép của nó trong `src/constants/courses/n5/index.ts`, `n4/index.ts` (`seoDescription`), `src/i18n/seo-meta.ts` (`getCourseExtraSeo`), `src/i18n/messages/seo.ts` (`n5`)
- **Vì sao:** "theo giáo trình nào, bao nhiêu bài, miễn phí" là thứ cả người tìm lẫn AI cần để mô tả khóa học, và một tên gọi nhất quán giúp máy nối các trang với nhau. Câu `vi` cũ của `seo.n5.reference` dùng "trợ số từ", câu mới dùng "đơn vị đếm" theo `vietnamese-copy.md`. (`CHẮC`)

#### B01-10 · NÊN SỬA · trang · đã áp dụng

- **Trang:** `/` và `/vi`
- **Cho:** AI
- **Vấn đề:** phần chữ của trang chủ (208 từ) không nói site là gì, cho ai, theo giáo trình nào: câu dẫn chỉ có `Free, from your first kana through the JLPT courses.` Nội dung chính cũng không nhắc tới thi thử, luyện nghe, Kanji N5. Ba mục đó chỉ có trong menu (`/mock-test`, `/listening`, `/kanji-n5` nằm trong `<nav>`, không nằm trong `internalLinksInMain`).
- **Đang là:**
  - Câu dẫn `vi`: `Miễn phí, từ chữ kana đầu tiên đến các khóa JLPT.`
  - Câu dẫn `en`: `Free, from your first kana through the JLPT courses.`
  - Mục `Khóa học`: N5, N4, Tổng hợp từ vựng và mẫu câu, Flashcards
- **Nên là:**
  - Câu dẫn `vi`: `Nihongoes là trang học tiếng Nhật miễn phí cho người mới bắt đầu, đi từ bảng chữ cái, kanji đến hai khóa JLPT N5 và N4 theo giáo trình Minna no Nihongo.`
  - Câu dẫn `en`: `Nihongoes is a free site for learning Japanese from zero: kana, kanji, then JLPT N5 and N4 courses that follow the Minna no Nihongo textbooks.`
  - Thêm ba thẻ vào các mục đang có, cùng kiểu `NavCard`:
    - `Thi thử JLPT` / `JLPT mock tests`: `Đề thi thử N5, N4 có giờ và giải thích từng câu.` / `Timed N5 and N4 mock tests with an explanation for every question.`
    - `Luyện nghe` / `Listening practice`: `Bài nghe theo cấp JLPT, có câu hỏi và lời thoại.` / `Listening exercises by JLPT level, with questions and a transcript.`
    - `Kanji N5` (mục Kanji): `Học kanji N5 qua từ và mẫu câu đã gặp trong khóa học.` / `Learn the N5 kanji through words and sentences from the course.`
- **File:** `src/app/[locale]/page.tsx`, `src/i18n/messages/home.ts`
- **Vì sao:** AI trả lời "Nihongoes là gì" bằng đoạn mở đầu của trang chủ, và đoạn đó phải đọc riêng vẫn hiểu. Liên kết trong nội dung chính kèm một câu mô tả cho máy biết trang đích là gì rõ hơn một mục menu. Bố cục trang chủ là thứ người dùng đã sắp xếp kỹ (`navigation.md`), nên vị trí ba thẻ để người dùng quyết. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về mức tác động)

#### B01-11 · NÊN SỬA · mẫu trang · hoãn

- **Trang:** `/flashcards`, `/flashcards/[collectionId]` (488 trang), `/review/vocabulary`, `/review/grammar`, `/review/kanji`
- **Cho:** tìm kiếm
- **Vấn đề:** HTML rất nặng so với nội dung. `/review/kanji` 4,0 MB (`vi`: 4,3 MB) cho 24 từ, `/review/vocabulary` 2,1 MB, `/review/grammar` 2,1 MB, `/flashcards` 2,1 MB. Mỗi trang collection nặng 1,9 MB, trong đó 1,84 MB là dữ liệu nhúng trong thẻ `<script>`: trang nào cũng mang theo card của TẤT CẢ collection (`defaults` và `extraCards` truyền nguyên cả bộ). 488 trang như vậy là khoảng 0,9 GB HTML trong bản build.
- **Đang là:** `src/app/[locale]/flashcards/[collectionId]/page.tsx` truyền `defaults={[...light.collections, ...kanji.collections]}` và `extraCards={[...light.cards, ...kanji.cards, ...]}` cho mọi collection
- **Nên là:** trang collection chỉ nhận card của chính collection đó (và tên hai collection liền kề cho liên kết trước / sau). Trang `/flashcards` chỉ nhận tên và số card của từng collection. Các trang `/review/*` cần cả bộ vì danh sách ôn nằm ở trình duyệt: tải dữ liệu bằng một file JSON tĩnh sau khi trang mở, thay vì nhúng vào HTML.
- **File:** `src/app/[locale]/flashcards/[collectionId]/page.tsx`, `src/app/[locale]/flashcards/page.tsx`, `src/app/[locale]/review/*/page.tsx`, `src/features/flashcards/`
- **Vì sao:** mỗi lượt mở trang tải vài MB (trước khi nén) từ Vercel Hobby, tính vào băng thông miễn phí, và crawler tốn lượt thu thập cho dữ liệu lặp lại. Đây là việc tối ưu hiệu năng: khi làm phải ghi `docs/OPTIMIZATION.md`. Nếu đã áp dụng B01-02 và B01-04 (`noindex`) thì phần SEO của vấn đề này nhẹ đi, còn lại là băng thông và tốc độ. (`CHẮC` về kích thước chưa nén, `KHÔNG CHẮC` về kích thước sau khi nén và mức dùng băng thông thật: xem trang Usage của Vercel)

#### B01-12 · TÙY CHỌN · toàn site · đã áp dụng

- **Trang:** `sitemap.xml` (1660 địa chỉ)
- **Cho:** tìm kiếm
- **Vấn đề:** ba trường của sitemap không nói thật. `lastmod` của mọi địa chỉ là giờ build (`new Date()`), nên lần deploy nào cả 1660 trang cũng "vừa sửa". `priority` là 0.8 cho mọi trang trừ trang chủ (1) và `/alphabet` (0.9): `/privacy`, `/credits` ngang với bài học. `changefreq` là `weekly` gần như mọi trang.
- **Đang là:** `lastModified = new Date()`, `priority: priorityFor(logicalPath)`, `changeFrequency: 'weekly' | 'monthly'`
- **Nên là:** bỏ `priority` và `changeFrequency`. Với `lastmod`: bỏ hẳn, hoặc chỉ ghi khi có ngày thật (ví dụ một hằng số ngày sửa theo từng nhóm dữ liệu, cập nhật cùng lúc sửa nội dung). Giữ nguyên phần `alternates` (hreflang) của sitemap, phần đó đúng.
- **File:** `src/app/sitemap.ts`
- **Vì sao:** Google đã nói không dùng `priority` và `changefreq`, và chỉ tin `lastmod` khi nó đúng với thay đổi thật. Ngày build cho mọi trang thì không đúng, nên trường này bị bỏ qua và mất tác dụng báo trang nào mới sửa. Không hại gì nếu để nguyên. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích đo được)

#### B01-13 · TÙY CHỌN · toàn site · đã áp dụng

- **Trang:** mọi trang (2152 trang)
- **Cho:** AI
- **Vấn đề:** chân trang nằm TRONG `<main>`, nên phần "nội dung chính" của mọi trang đều kết thúc bằng `Designed by CHT, coded with AI. Contact us · Privacy · Credits © 2026 Nihongoes · Not a single right is reserved.`, và hai liên kết `/privacy`, `/credits` được tính là liên kết trong nội dung của mọi trang. Trên trang ít chữ (`/review/*`, `/flashcards`) chân trang là toàn bộ nội dung chính.
- **Đang là:** `<Box component="main"> ... {children} <Footer /> </Box>`
- **Nên là:** đưa `<Footer />` ra ngoài `<main>`, là phần tử anh em của nó (bọc cả hai trong cột flex đang có để chân trang vẫn bám đáy). Hình thức không đổi.
- **File:** `src/components/app-layout/index.tsx`
- **Vì sao:** công cụ rút nội dung chính (của AI và của trình đọc màn hình) dựa vào mốc `<main>`. Tác động nhỏ, sửa một chỗ. Cần kiểm lại `e2e/pages-smoke.spec.ts` (tìm `<h1>` trong `<main>`) và in trang. (`CHẮC` về hiện trạng, `KHÔNG CHẮC` về lợi ích)

#### B01-14 · TÙY CHỌN · toàn site · hoãn

- **Trang:** `public/llms.txt` (chưa có: `hasLlmsTxt: false`)
- **Cho:** AI
- **Vấn đề:** site chưa có `llms.txt`, file Markdown ở gốc site tóm tắt site là gì và liệt kê các trang chính cho mô hình ngôn ngữ.
- **Đang là:** không có file
- **Nên là:** một file tĩnh, viết bằng tiếng Anh, có mục riêng cho các trang tiếng Việt:

  ```md
  # Nihongoes

  > A free site for learning Japanese, in English and Vietnamese: kana, the 2,136 Jōyō kanji, and JLPT N5 and N4 courses that follow the Minna no Nihongo textbooks, with listening practice and mock tests.

  ## Start here

  - [Japanese alphabet](https://nihongoes.com/alphabet): hiragana and katakana charts with audio and exercises
  - [Kanji](https://nihongoes.com/kanji): the Jōyō kanji by elementary school grade and Kanken level, and the 214 radicals

  ## Courses

  - [JLPT N5 course](https://nihongoes.com/n5): 25 lessons, Minna no Nihongo Elementary I
  - [JLPT N4 course](https://nihongoes.com/n4): lessons 26-50, Minna no Nihongo Elementary II
  - [Vocabulary list](https://nihongoes.com/vocabulary): every word and set phrase of both courses

  ## Practice

  - [JLPT mock tests](https://nihongoes.com/mock-test): timed N5 and N4 tests with explanations
  - [Listening practice](https://nihongoes.com/listening): exercises with questions and a transcript
  - [て form](https://nihongoes.com/practice/verbs/te), [ない form](https://nihongoes.com/practice/verbs/nai), [dictionary form](https://nihongoes.com/practice/verbs/dictionary), [particles](https://nihongoes.com/practice/particles)

  ## Tiếng Việt

  - [Trang chủ tiếng Việt](https://nihongoes.com/vi): mọi trang trên đều có bản tiếng Việt dưới /vi
  ```

- **File:** `public/llms.txt` (thêm vào `paths` của `seo.md` đã có sẵn)
- **Vì sao:** chi phí gần bằng không. Nhưng đây là chuẩn do cộng đồng đề xuất, chưa hãng AI lớn nào xác nhận crawler của họ đọc file này, nên không nên kỳ vọng. Nếu làm thì phải giữ nó đúng khi thêm khóa học. (`CHẮC` là chưa có file, `KHÔNG CHẮC` về tác dụng)

#### B01-15 · TÙY CHỌN · đổi rule · đã áp dụng

- **Trang:** mọi trang (mẫu tiêu đề trong `src/i18n/seo-meta.ts`)
- **Cho:** tìm kiếm
- **Vấn đề:** mọi tiêu đề bắt đầu bằng `Nihongoes | ` (12 ký tự), rồi tới trang cha, phần riêng của trang nằm cuối cùng: `Nihongoes | JLPT N5 | Getting started`. Khi tiêu đề dài, phần bị cắt lại là phần riêng. Google cũng đã hiện tên site trên một dòng riêng phía trên tiêu đề. Đây là mẫu do `navigation.md` quy định, nên đổi nó là đổi rule.
- **Đang là:** `Nihongoes | {trang cha} | {tên trang}`, ví dụ `Nihongoes | JLPT N5 | Bài 1: Tôi là Tanaka`
- **Nên là:** `{tên trang} | {trang cha} | Nihongoes`, ví dụ `Bài 1: Tôi là Tanaka | JLPT N5 | Nihongoes` / `Lesson 1: I'm Tanaka | JLPT N5 | Nihongoes`. Trang chủ giữ tên site ở đầu.
- **File:** `src/i18n/seo-meta.ts` (mọi hàm ghép tiêu đề), `.claude/rules/navigation.md`, `.claude/rules/course-pages.md`, các test so tiêu đề
- **Vì sao:** cụm từ người học gõ nên nằm ở đầu tiêu đề. Trong batch này mới có một tiêu đề vượt 60 ký tự (`/alphabet` tiếng Anh, 63), nên bằng chứng còn mỏng: nên chờ số liệu tiêu đề của các batch bài học (batch 02 trở đi) rồi quyết một lần. (`CHẮC` về mẫu hiện tại, `KHÔNG CHẮC` về tác động thứ hạng)

## Thay đổi

Mới nhất ở trên. Mỗi dòng: ngày, mã đề xuất, đã sửa gì ở file nào, PR.

### 2026-12-28: batch 05, cả 7 đề xuất cho Kanji N4 (nhánh `feat/kanji-n4-unit-1`)

Người dùng duyệt cả 7. Câu tiếng Anh ở B05-01, B05-03 và B05-05 khác câu đề nghị một chút sau khi `kanji-translation-checker` soát.

- **B05-01, B05-03:** `unitMetaReview`, `intro` (`src/i18n/messages/kanji-n4.ts`), `seo.kanjiN4.description`; số bài đầu, bài cuối lấy từ `KANJI_N4_COUNTS` (`src/constants/kanji-n4/index.ts`).
- **B05-02:** Bài 20 của Kanji N5 và Bài 21 của Kanji N4 dẫn sang nhau ở chân trang; hub Kanji N4 có liên kết tới Kanji N5 trong câu dẫn, hub Kanji N5 có một `LinkRow` tới Kanji N4 (`unit-page.tsx`, `hub.tsx` của hai loạt).
- **B05-04:** `seo.md`, `navigation.md`, `kanji-n4.md`, `course-pages.md`.
- **B05-05:** Bài 22 `vi` `Ôn kanji N5 theo phần trên, dưới, bao quanh`, `en` `N5 kanji review: tops, bottoms and frames`; Bài 26 `en` `Meetings, city hall and things to throw away`; Bài 49 `en` `Respectful words, work trips and moving` (giữ `Respectful` để đi cặp với `Humble words` của Bài 50). Thẻ tiêu đề của hai bài ôn dùng gạch ngang ở tiếng Anh (`reviewMetaTitle`).
- **B05-06:** cuối mỗi bài học N4 có một `LinkRow` tới bài Kanji N4 cùng số (`lesson-page.tsx`).
- **B05-07:** thẻ Bài 23 ghi `Từ mới, 17 chữ đã học` (`kanjiN4.knownCount`).

### 2026-12-28: batch 04, 8 đề xuất cho Kanji N5 (nhánh `feat/kanji-n5-seo`)

Người dùng duyệt B04-01 đến B04-05, bước 1 của B04-06, B04-07 và hướng A của B04-10 (tên sách trong tiêu đề và mô tả). Không chọn B04-08, B04-09, bước 2 của B04-06 và `twitter:image:alt`: ghi `hoãn`.

- **B04-01, B04-03, B04-10:** `getKanjiN5PageSeo` (`src/i18n/seo-meta.ts`) lấy tiêu đề và mô tả từ `kanjiN5.unitMetaTitle`, `unitMeta`, `unitMetaAfter` (`src/i18n/messages/kanji-n5.ts`). Đo trên 40 trang: mô tả dài nhất 155 (`vi`) và 153 (`en`), không trang nào trùng, `og:title` bằng tiêu đề. Test: `src/i18n/kanji-n5-meta.test.ts`.
- **B04-02:** `usage-section.tsx` luôn dựng bản dịch, ẩn bằng CSS khi chưa mở.
- **B04-04, B04-07:** tiêu đề, mô tả và câu dẫn của hub lấy số chữ và số bài từ dữ liệu (`KANJI_N5_KANJI_COUNT`), tên bài trên hub là `h2`.
- **B04-05:** `SheetHeader` và `SheetSection` (`sheet.tsx`) để tên phần trong thẻ `h2` / `h3`, hình thức không đổi.
- **B04-06 bước 1:** `bài N của khóa N5` dưới `h1` là liên kết tới bài học đó.
- Sau góp ý của `kanji-translation-checker`, người dùng duyệt thêm: tiêu đề bài viết `Theo sách Kanji Minna no Nihongo` / `Following the Minna no Nihongo Kanji Book`, mô tả thêm `của` (`bài 1 của sách Kanji`, `bài 5 của khóa JLPT N5`), câu dẫn tiếng Anh của hub viết `sentence patterns`.
- Chưa đo lại trên bản build production.

### 2026-12-27: các mục hoãn người dùng chọn làm (nhánh `feat/seo-followups`, chưa có PR)

Người dùng chọn làm B01-15, B01-11, B02-02 và việc kiểm trang `/vocabulary`. Chưa làm: B02-07, B01-06 bước 2, B02-12, B03-13.

- **B01-15:** mọi tiêu đề trừ trang chủ hiện theo thứ tự trang trước, tên site sau (`pageFirstTitle` trong `src/i18n/seo-meta.ts`): `Bài 5: Bạn đi đâu? | Minna no Nihongo | JLPT N5 | Nihongoes`. Sửa luôn `e2e/homepage.spec.ts` còn so với tiêu đề trang chủ cũ.
- **B02-02:** bản dịch của câu ví dụ, hội thoại mini và hội thoại bài học luôn có trong trang, ẩn bằng CSS khi chưa mở (`translationHidden` ở `src/components/dialogue-line-layout`, `conversation-line-card`, `grammar-point-card`, `grammar-example-sentence`). Phát hiện đã được xác nhận trước khi sửa: HTML bài 5 không có bản dịch nào.
- **`/vocabulary` (ghi nhận của batch 01 và 02):** Googlebot chỉ đọc 2 MB đầu của file HTML (tra qua tìm kiếm, chưa mở được trang tài liệu của Google), trang nặng 3,4 MB. Người dùng chọn chia thành `/vocabulary/n5` và `/vocabulary/n4`, mỗi trang có tiêu đề và mô tả sinh từ dữ liệu khóa (`course.vocabIndexMetaTitle`, `vocabIndexMeta`); `/vocabulary` chuyển hướng về trang N5.
- **Câu chữ trang từ vựng (4 góp ý của `translation-checker`, người dùng duyệt):** câu dẫn trên trang nói `của khóa JLPT N5`, mô tả meta viết lại (số có dấu phân cách nghìn, `Tìm được bằng romaji, lọc được theo bài.`), tiêu đề dùng tên sách đầy đủ (`getCourseTextbookName`).
- **B01-11:** CHƯA làm. Đã đo trên bản build này: dữ liệu nhúng chiếm 2,20 MB trên 2,29 MB của `/flashcards` và trang collection, 4,21 trên 4,28 MB của `/review/kanji`, 0,80 trên 2,19 MB của `/vocabulary/n5`, 0,26 trên 0,54 MB của trang bài học. Không thể chỉ cắt dữ liệu theo từng trang: `storeFromResolved` ghi lại toàn bộ collection của người học dựa trên danh sách collection dựng sẵn mà trang đang có, nên trang thiếu dữ liệu có thể ghi sai collection đã lưu. Hướng an toàn là tải dữ liệu bằng file JSON tĩnh sau khi trang mở; chờ người dùng chọn.

### 2026-12-27: batch 03, 11 đề xuất (chưa commit, chưa có PR)

Người dùng duyệt B03-01 đến B03-10 và B03-14, theo hướng agent khuyên ở ba mục có hai hướng (B03-02 hướng A, B03-04 hướng A, B03-05 hướng A). Không chọn B03-11, 12, 13: ghi `hoãn`.

- **B03-01, B03-02, B03-05:** `isPracticeOnlyPage` trong `src/i18n/seo-meta.ts` cho trắc nghiệm và luyện viết của bài kanji, luyện từ vựng và ngữ pháp của bài học, và từng đề thi thử thẻ `noindex, follow`; `isNoindexPage` gộp nó với `isPersonalPage` cho cả thẻ robots lẫn `src/app/sitemap.ts`.
- **B03-03:** `ListeningExerciseFallback` là `fallback` của `ClientOnly` ở trang bài nghe: breadcrumb, `h1`, câu giới thiệu, câu hỏi, và lời thoại trong khối đóng (4 bài dạng đề JLPT không có lời thoại). HTML từ 0 lên 88 đến 533 từ.
- **B03-04:** trang viết câu bỏ `ClientOnly`, dựng nguyên trang trên server (60 đến 217 từ), mô tả riêng `course.sentencesMetaTextbook`.
- **B03-06, B03-09:** trắc nghiệm bộ thủ có `RadicalQuizFallback` (breadcrumb và `h1`). Tiêu đề và mô tả riêng của hai trang (`seo.radicals`, `seo.radicalsQuiz`) CHƯA lên production: câu chữ nói tới 57 bộ thông dụng và danh sách kanji thuộc từng bộ, là phần trang bộ thủ đang sửa ở việc khác và chưa có trên `master`. Chúng đi cùng thay đổi đó.
- **B03-07:** mô tả bài kanji sinh từ dữ liệu bài (`kanji.lessonMeta`, `lessonMetaCards`): không còn mô tả nào trùng hay vượt 160 ký tự.
- **B03-08:** tiêu đề `Luyện nghe JLPT N5 | ...` và mô tả có kiểu bài cho bài nghe (`listening.exerciseMeta*`).
- **B03-10:** `pageName` cho bài kanji, bài nghe và Kanji N5 Unit 1.
- **B03-14:** xóa trang `/n5/mock-test`, thêm chuyển hướng vĩnh viễn trong `next.config.ts`.
- **Kết quả trên bản build đầy đủ (`QcNfgkyNTi2elLo5OEn8Y`):** sitemap còn 716 địa chỉ (trước là 1.646), không còn mẫu trang nào trong sitemap mà HTML trống hoặc thiếu `h1`. Đã mở bài nghe, trang viết câu và trắc nghiệm bộ thủ trên bản production chạy tại máy: không lỗi hydration.
- Rule đã cập nhật: `seo.md`. Câu chữ mới đã qua `translation-checker`; người dùng duyệt cả 5 mục góp ý của nó: mô tả bài kanji bỏ `Mỗi chữ có ... âm KUN` (668 chữ không có âm KUN) thành `Xem nghĩa, âm ON, âm KUN và từ ví dụ của từng chữ.`, mô tả trang bộ thủ, câu riêng cho 4 bài nghe dạng đề JLPT (`exerciseMetaExtrasDrill`), và tiếng Anh `following Minna no Nihongo, Lesson N` ở mô tả trang viết câu và trang bài học.

### 2026-12-27: batch 02, 7 đề xuất (chưa commit, chưa có PR)

Người dùng duyệt B02-01, 03, 04, 05, 06, 08, 11. Không chọn B02-02, 07, 09, 10, 12: ghi `hoãn`.

- **B02-01:** `ExercisePageLayout` nhận `kind` và tự lấy tiêu đề, câu dẫn, ghi chú; mỗi trang bài tập kana truyền nó làm `fallback` của `ClientOnly`, nên HTML có `h1`, câu dẫn và ghi chú (30 đến 53 từ, trước là 0) (`src/features/alphabet/exercise/exercise-page-layout.tsx`, 5 file `src/app/[locale]/alphabet/exercise/<kind>/page.tsx` và view của chúng).
- **B02-03, B02-04:** tiêu đề và mô tả riêng cho 9 trang con của `/alphabet`, đọc từ `seo.alphabet.*` (`src/i18n/messages/seo.ts`, `ALPHABET_PAGES` trong `src/i18n/seo-meta.ts`). Tiêu đề không còn theo mẫu `Nihongoes | Bảng chữ cái | ...`.
- **B02-05:** breadcrumb `Bảng chữ cái / ...` cho 9 trang con (kèm `BreadcrumbList`), và hai dòng liên kết cuối mỗi trang bảng chữ (bảng kế tiếp, Luyện tập) qua `src/components/alphabet-page-links`.
- **B02-06:** `PageBreadcrumb` nhận `pageName`; trang bài học truyền `Bài N: tên bài` cho mục cuối của `BreadcrumbList`. Trang bài kanji và bài nghe chưa đổi.
- **B02-08:** tên người nói dùng `titleAccess` thay cho `aria-label` trên icon bị `aria-hidden` (`src/components/dialogue-speaker-icon`).
- **B02-11:** câu định nghĩa dưới tiêu đề phần Seion (`chart.seionIntro`).
- **Cách chia batch (người dùng dặn):** các trang cùng một mẫu chỉ còn một trang đại diện trong batch (`templateOf` trong `scripts/seo-pages.ts`); 2.154 trang gom thành 49 mẫu. Phần chưa xét sau batch 02 là 15 mẫu, vừa một batch (`pnpm seo:pages --after /n5/lesson-16`).
- Rule đã cập nhật: `seo.md`, `navigation.md`. Câu chữ mới đã qua `translation-checker`; người dùng duyệt 7 trong 8 góp ý của nó (mô tả trang luyện viết bỏ `tô` / `trace` vì trang không có chữ mẫu để tô đè, câu Seion, `có dấu tenten`, bốn câu tiếng Anh). Nút `Tô chữ` / `Trace kana` trên trang luyện viết (câu cũ, sai cùng kiểu) người dùng chọn để nguyên.

### 2026-12-27: câu hỏi 01 và góp ý câu chữ của batch 01 (chưa commit, chưa có PR)

Người dùng duyệt Q01-01, Q01-02 và 9 góp ý của `translation-checker`, `trilingual-checker` cho câu chữ của batch 01. Không chọn Q01-03, Q01-04, Q01-05: ghi `hoãn`.

- **Q01-01:** trang bài học có tiêu đề `Nihongoes | JLPT N5 | Minna no Nihongo | Bài 5: ...` và mô tả mở đầu bằng `56 từ vựng và 7 điểm ngữ pháp theo bài 5 giáo trình Minna no Nihongo.` (`getCourseLessonSeo` trong `src/i18n/seo-meta.ts`, `getCourseTextbook` trong `src/constants/courses/seo.ts`, hai khóa `lessonMetaTextbook*` trong `src/i18n/messages/course.ts`). Trang không đổi chữ nào. Số đo trên cả 50 bài: tiêu đề vượt 60 ký tự ở 48/50 bài `vi` và 50/50 bài `en` (dài nhất 83 và 98). Câu mở dài chỉ vừa 160 ký tự ở 17 bài `vi` và 7 bài `en`, các bài còn lại dùng câu mở ngắn. Sau đó (đo với câu mở ngắn của vòng hai) mô tả vẫn vượt 160 ở 13 bài `vi` và 24 bài `en`, vì `focus` của các bài đó vốn dài (14 bài `en` có `focus` riêng đã quá 160): phần bị cắt là cuối `focus`, tên sách và số bài nằm ở đầu nên vẫn hiện.
- **Q01-02:** cách gọi tên sách thống nhất ghi vào `.claude/rules/seo.md`. Chưa sửa các chỗ đang viết khác trên trang (thuộc Q01-05, đang `hoãn`).
- **Góp ý câu chữ:** mô tả `/flashcards` (sửa ngữ pháp), thẻ và mô tả luyện nghe ghi rõ N5, `có tính giờ` ở thẻ và mô tả thi thử, mô tả `/vocabulary`, câu dẫn trang chủ, mô tả trang chủ và `/kanji` (tiếng Anh), câu dẫn `/flashcards` (`từng bài kanji Jōyō` / `every Jōyō kanji lesson`, vì Kanji N5 chưa có flashcard sẵn), mô tả `/listening` tiếng Việt cũng ghi `cấp JLPT N5` (`src/i18n/messages/seo.ts`, `home.ts`, `flashcards.ts`).
- **Góp ý vòng hai (người dùng duyệt cả 3):** câu mở ngắn thành `Học theo bài {N} giáo trình Minna no Nihongo.` / `Follows Minna no Nihongo, Lesson {N}.`, mô tả `/flashcards` tiếng Việt ghi `từng bài kanji Jōyō` và bỏ `Có thể` (155 ký tự).
- Rule đã cập nhật: `seo.md`, `navigation.md`, `course-pages.md`.

### 2026-12-27: batch 01, 11 đề xuất (chưa commit, chưa có PR)

Người dùng duyệt B01-01, 02, 03, 04, 06, 07, 08, 09, 10, 12, 13. Không chọn B01-05, 11, 14, 15: ghi `hoãn`, chưa bị từ chối.

- **B01-01:** tiêu đề trang chủ lấy từ `seo.home.title` theo tiếng của trang, mô tả mới (`src/i18n/messages/seo.ts`, `src/i18n/seo-meta.ts`). `SITE_TAGLINE` còn trong `src/constants/site.ts` nhưng không còn chỗ nào dùng.
- **B01-02, B01-04:** `isPersonalPage` trong `src/i18n/seo-meta.ts` cho `/review*` và `/flashcards/[collectionId]` thẻ `noindex, follow`; `src/app/sitemap.ts` dùng cùng hàm đó để bỏ `/review*` khỏi sitemap.
- **B01-03:** `/flashcards` có `h1`, câu dẫn (`flashcards.intro`) và hai panel trong HTML: `Suspense` lấy chính trang ở tab My collections làm `fallback`, panel Default collections luôn có trong trang và ẩn bằng CSS (`src/app/[locale]/flashcards/`). Tiêu đề và mô tả mới, thêm khóa `seo.flashcards.parent` cho tiêu đề trang collection.
- **B01-06:** chỉ bước 1. Component `src/components/json-ld`, `WebSite` + `Organization` ở trang chủ, `BreadcrumbList` trong `src/components/page-breadcrumb`. Bước 2 (`Course`) chưa làm.
- **B01-07, B01-08:** tiêu đề và mô tả mới của `/vocabulary`, `/kanji`, `/mock-test`, `/listening` (chỉ tiếng Anh) và ba trang chia động từ (`src/i18n/messages/seo.ts`).
- **B01-09:** mô tả `/n5`, `/n4` (`src/constants/courses/seo.ts` và bản chép trong `n5/index.ts`, `n4/index.ts`), mô tả `/n5/reference` đọc từ `seo.n5.reference.description`, xóa các khóa `seo.n5.*` không dùng.
- **B01-10:** câu dẫn trang chủ mới, KHÔNG có vế `theo giáo trình Minna no Nihongo` (người dùng chọn chỉ nhắc tên sách trong meta tag). Thêm thẻ Kanji N5 vào cuối mục Kanji, thẻ Luyện nghe và Thi thử JLPT vào đầu mục Luyện tập, theo thứ tự của menu (`src/app/[locale]/page.tsx`, `src/i18n/messages/home.ts`, icon `assignment` trong `src/components/nav-card`).
- **B01-12:** sitemap bỏ `lastmod`, `priority`, `changefreq`, giữ `hreflang` (`src/app/sitemap.ts`).
- **B01-13:** `<Footer />` ra ngoài `<main>` (`src/components/app-layout/index.tsx`).
- Rule đã cập nhật: `seo.md`, `navigation.md`, `flashcards.md`, `course-pages.md`.
