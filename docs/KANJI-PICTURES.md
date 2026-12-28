# Hình của Kanji N5 và N4

Mỗi hình là một file PNG, mỗi unit một thư mục: Kanji N5 ở `public/kanji-n5/`, Kanji N4 ở `public/kanji-n4/`, chân dung người nói chuyện dùng chung ở `public/people/`. Muốn đổi hình nào, chép đè đúng file đó, giữ nguyên tên. Hình đang có là hình tạm.

## Yêu cầu chung cho mọi hình

- Mỗi hình có một khung cố định, ghi ở cột "Khung" (rộng x cao). Cỡ hiện trên trang do mã quyết định theo khung này, không theo file: file độ phân giải cao hơn chỉ làm hình nét hơn, không làm hình to ra.
- File mới chỉ cần đúng tỉ lệ của khung, bao nhiêu pixel cũng được. Nên từ 4 lần khung trở lên (khung 160 x 108 thì 640 x 432), dưới 400 KB. Công cụ vẽ không ra đúng tỉ lệ thì vẽ rộng hơn rồi cắt, không kéo giãn.
- Cả bộ cùng một phong cách, không chữ thừa, không watermark.
- Hình hiện nhỏ trên điện thoại, nên vẽ ít chi tiết, vật chính to và nằm giữa.
- Chữ Nhật ghi trong bảng phải đúng từng nét. Công cụ hay viết sai kanji: soát kỹ, sai thì vẽ lại.
- Chỗ viết HOA quyết định đáp án của bài tập hoặc nghĩa của từ, không được đổi.
- Chân dung (`people/`) và các hình nền trắng (đồ vật, con chó, áo) cần nền trong suốt. Bố cục chân dung theo `.claude/rules/character-images.md`.

## Người nói chuyện (Kanji N5, unit 1, 4, 5): `public/people/`

| File            | Khung   | Vẽ gì                                                |
| --------------- | ------- | ---------------------------------------------------- |
| `yamada.png`    | 72 x 72 | 山田, nam, thầy giáo tiếng Nhật, vest                |
| `nakagawa.png`  | 72 x 72 | 中川, nữ, sinh viên đại học, tóc đen dài             |
| `maria.png`     | 72 x 72 | マリア, nữ, người Brazil, nhân viên công ty, tóc dài |
| `miller.png`    | 72 x 72 | ミラー, nam, người Mỹ, 28 tuổi, nhân viên công ty    |
| `sato.png`      | 72 x 72 | 佐藤, nữ, người Nhật, nhân viên công ty              |
| `thawaphon.png` | 72 x 72 | タワポン, nam, người Thái, thanh niên                |

## Kanji N5, unit 1: `public/kanji-n5/unit-1/`

| File            | Khung     | Vẽ gì                                                                                       |
| --------------- | --------- | ------------------------------------------------------------------------------------------- |
| `sun.png`       | 48 x 48   | mặt trời                                                                                    |
| `moon.png`      | 48 x 48   | trăng khuyết                                                                                |
| `fire.png`      | 48 x 48   | ngọn lửa                                                                                    |
| `water.png`     | 48 x 48   | giọt nước                                                                                   |
| `tree.png`      | 48 x 48   | một cái cây                                                                                 |
| `gold.png`      | 48 x 48   | vàng thỏi                                                                                   |
| `soil.png`      | 48 x 48   | đất có mầm cây                                                                              |
| `landscape.png` | 320 x 150 | núi, sông, ruộng, một ngôi nhà. Trên núi có chữ 山, trên sông chữ 川, bờ ruộng thành chữ 田 |

## Kanji N5, unit 4: `public/kanji-n5/unit-4/`

| File          | Khung     | Vẽ gì                                                 |
| ------------- | --------- | ----------------------------------------------------- |
| `morning.png` | 160 x 108 | ngôi nhà lúc mặt trời mọc                             |
| `noon.png`    | 160 x 108 | cùng ngôi nhà đó, mặt trời trên cao                   |
| `evening.png` | 160 x 108 | cùng ngôi nhà đó, trời tối, có trăng, cửa sổ sáng đèn |

## Kanji N5, unit 5: `public/kanji-n5/unit-5/`

| File         | Khung     | Vẽ gì                                             |
| ------------ | --------- | ------------------------------------------------- |
| `street.png` | 360 x 214 | ga tàu có biển さくら駅, tàu điện, xe đạp, xe hơi |

## Kanji N5, unit 6: `public/kanji-n5/unit-6/`

| File              | Khung     | Vẽ gì                                                    |
| ----------------- | --------- | -------------------------------------------------------- |
| `expensive.png`   | 80 x 104  | túi xách, thẻ giá ¥98,000                                |
| `cheap.png`       | 80 x 104  | túi vải, thẻ giá ¥500                                    |
| `big.png`         | 80 x 104  | cái cốc to                                               |
| `small.png`       | 80 x 104  | cũng cái cốc đó, nhỏ                                     |
| `new.png`         | 80 x 104  | nhà mới                                                  |
| `old.png`         | 80 x 104  | nhà cũ, nứt                                              |
| `shirt-blue.png`  | 100 x 92  | áo sơ mi xanh                                            |
| `shirt-white.png` | 100 x 92  | cũng cái áo đó, màu trắng                                |
| `shirt-red.png`   | 100 x 92  | cũng cái áo đó, màu đỏ                                   |
| `shirt-black.png` | 100 x 92  | cũng cái áo đó, màu đen                                  |
| `boxes-big.png`   | 190 x 112 | hộp to bên trái, hộp nhỏ bên phải, mũi tên đỏ chỉ hộp TO |
| `boxes-small.png` | 190 x 112 | cùng hai hộp đó, mũi tên đỏ chỉ hộp NHỎ                  |

## Kanji N5, unit 7: `public/kanji-n5/unit-7/`

| File         | Khung     | Vẽ gì                      |
| ------------ | --------- | -------------------------- |
| `table.png`  | 220 x 200 | mèo TRÊN bàn, chó DƯỚI bàn |
| `father.png` | 80 x 120  | người bố                   |
| `mother.png` | 80 x 120  | người mẹ                   |
| `child.png`  | 80 x 120  | đứa con nhỏ                |
| `meat.png`   | 110 x 80  | thịt                       |
| `fish.png`   | 110 x 80  | cá                         |
| `drinks.png` | 110 x 80  | chai lọ đồ uống            |

## Kanji N5, unit 8: `public/kanji-n5/unit-8/`

| File              | Khung     | Vẽ gì                                               |
| ----------------- | --------- | --------------------------------------------------- |
| `dog-between.png` | 240 x 114 | chó ngồi GIỮA hai cái cây                           |
| `dog-right.png`   | 240 x 114 | chó ngồi BÊN PHẢI cái cây                           |
| `dog-in.png`      | 240 x 114 | chó ở TRONG cái hộp                                 |
| `dog-behind.png`  | 240 x 114 | chó ở SAU cái cây, bị cây che một phần              |
| `dog-left.png`    | 240 x 114 | chó ngồi BÊN TRÁI cái hộp                           |
| `dog-front.png`   | 240 x 114 | chó ngồi TRƯỚC cái cây, che một phần cây            |
| `park.png`        | 270 x 150 | từ trái sang: người nữ, con chó, người nam          |
| `house.png`       | 260 x 150 | mèo TRONG nhà nhìn qua cửa sổ, chó ở NGOÀI bên phải |

## Kanji N5, unit 9: `public/kanji-n5/unit-9/`

| File          | Khung     | Vẽ gì                       |
| ------------- | --------- | --------------------------- |
| `get-up.png`  | 160 x 108 | thức dậy trên giường        |
| `read.png`    | 160 x 108 | đọc báo, tờ báo có chữ 新聞 |
| `listen.png`  | 160 x 108 | nghe nhạc bằng tai nghe     |
| `write.png`   | 160 x 108 | viết thư bằng bút           |
| `meet.png`    | 160 x 108 | hai người gặp nhau          |
| `buy.png`     | 160 x 108 | mua bánh mì, có tiền        |
| `go-home.png` | 160 x 108 | đi về nhà buổi tối          |
| `phone.png`   | 160 x 108 | nói chuyện điện thoại       |
| `watch.png`   | 160 x 108 | cái ti vi đang bật          |

## Kanji N5, unit 10: `public/kanji-n5/unit-10/`

| File          | Khung     | Vẽ gì                 |
| ------------- | --------- | --------------------- |
| `tea.png`     | 160 x 140 | cửa hàng có biển お茶 |
| `sake.png`    | 160 x 140 | cửa hàng có biển 酒   |
| `paper.png`   | 160 x 140 | cửa hàng có biển 紙   |
| `photo.png`   | 160 x 140 | cửa hàng có biển 写真 |
| `movie.png`   | 160 x 140 | rạp có biển 映画      |
| `english.png` | 160 x 140 | lớp học có biển 英語  |

## Kanji N5, unit 11: `public/kanji-n5/unit-11/`

| File         | Khung     | Vẽ gì                                               |
| ------------ | --------- | --------------------------------------------------- |
| `lend.png`   | 320 x 116 | người TRÁI đưa quyển sách cho người PHẢI            |
| `teach.png`  | 320 x 116 | người dạy bên TRÁI, bảng ở giữa, người học bên PHẢI |
| `send.png`   | 160 x 108 | phong bì và hòm thư đỏ                              |
| `cut.png`    | 160 x 108 | kéo cắt giấy                                        |
| `trip.png`   | 160 x 108 | vali và ngọn núi                                    |
| `flower.png` | 160 x 108 | bông hoa                                            |

## Kanji N5, unit 12: `public/kanji-n5/unit-12/`

| File              | Khung     | Vẽ gì                      |
| ----------------- | --------- | -------------------------- |
| `in.png`          | 160 x 112 | biển 入口                  |
| `out.png`         | 160 x 112 | biển 出口                  |
| `stop.png`        | 160 x 112 | biển tam giác đỏ 止まれ    |
| `no-entry.png`    | 160 x 112 | biển 立入禁止              |
| `pedestrians.png` | 160 x 112 | biển xanh 歩行者専用       |
| `wait.png`        | 160 x 112 | biển お待ちください        |
| `sold-out.png`    | 160 x 112 | máy bán nước, đèn 売り切れ |
| `in-use.png`      | 160 x 112 | cửa có biển 使用中         |
| `handmade.png`    | 160 x 112 | bánh mì, biển 手作り       |

## Kanji N5, unit 13: `public/kanji-n5/unit-13/`

| File         | Khung     | Vẽ gì                             |
| ------------ | --------- | --------------------------------- |
| `bright.png` | 160 x 108 | căn phòng sáng đèn                |
| `dark.png`   | 160 x 108 | cũng căn phòng đó, tối            |
| `many.png`   | 160 x 108 | cây NHIỀU táo                     |
| `few.png`    | 160 x 108 | cũng cây đó, ÍT táo               |
| `long.png`   | 160 x 108 | bút chì dài                       |
| `short.png`  | 160 x 108 | cũng bút chì đó, ngắn             |
| `heavy.png`  | 160 x 108 | quả tạ 50kg                       |
| `light.png`  | 160 x 108 | lông vũ                           |
| `good.png`   | 160 x 108 | quả táo tươi                      |
| `bad.png`    | 160 x 108 | quả táo hỏng có sâu               |
| `wide.png`   | 160 x 108 | cánh đồng rộng                    |
| `narrow.png` | 160 x 108 | ngõ hẹp                           |
| `early.png`  | 160 x 108 | mặt trời mọc, đồng hồ 7 giờ       |
| `late.png`   | 160 x 108 | trời tối có trăng, đồng hồ 10 giờ |

## Kanji N5, unit 14: `public/kanji-n5/unit-14/`

| File         | Khung     | Vẽ gì                                                         |
| ------------ | --------- | ------------------------------------------------------------- |
| `subway.png` | 320 x 168 | lối xuống ga có biển 地下鉄, bản đồ có chữ 地図, tàu dưới đất |
| `well.png`   | 160 x 108 | người khỏe khoắn nhảy lên                                     |
| `kind.png`   | 160 x 108 | người che ô cho người khác                                    |
| `handy.png`  | 160 x 108 | điện thoại thông minh                                         |
| `famous.png` | 160 x 108 | núi Phú Sĩ                                                    |
| `light.png`  | 160 x 108 | bóng đèn sáng                                                 |
| `work.png`   | 160 x 108 | người làm việc với máy tính                                   |

## Kanji N5, unit 15: `public/kanji-n5/unit-15/`

| File          | Khung     | Vẽ gì                                                                                                               |
| ------------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| `station.png` | 360 x 270 | bản đồ nhìn từ trên: 駅 ở giữa, 北口 trên, 南口 dưới, 東口 phải, 西口 trái, mũi tên chữ N                           |
| `map.png`     | 360 x 270 | bản đồ: 駅 ở giữa, プール trên (bắc), レストラン dưới (nam), デパート phải (đông), ホテル trái (tây), mũi tên chữ N |
| `body.png`    | 300 x 272 | đứa trẻ, bốn nhãn chỉ đúng chỗ: 目 mắt, 口 miệng, 手 tay, 足 chân                                                   |
| `night.png`   | 300 x 272 | quán ăn ban đêm có biển 中国料理, có trăng                                                                          |

## Kanji N5, unit 16: `public/kanji-n5/unit-16/`

| File        | Khung     | Vẽ gì                                        |
| ----------- | --------- | -------------------------------------------- |
| `bus.png`   | 320 x 150 | trời mưa, một người cầm ô bước xuống xe buýt |
| `think.png` | 160 x 108 | người đang nghĩ, bong bóng có dấu ?          |
| `say.png`   | 160 x 108 | người đang nói はい                          |
| `sleep.png` | 160 x 108 | người ngủ trên giường                        |
| `move.png`  | 160 x 108 | xe hơi đang chạy                             |

## Kanji N5, unit 17: `public/kanji-n5/unit-17/`

| File          | Khung     | Vẽ gì                                                                                        |
| ------------- | --------- | -------------------------------------------------------------------------------------------- |
| `town.png`    | 400 x 276 | bản đồ phố có biển 図書館, 映画館, 銀行, 駅, người đứng trước nhà nói この町に住んでいます。 |
| `clothes.png` | 160 x 108 | người đang mặc áo khoác                                                                      |
| `music.png`   | 160 x 108 | người nghe nhạc                                                                              |
| `bag.png`     | 160 x 108 | người xách cặp                                                                               |

## Kanji N5, unit 18: `public/kanji-n5/unit-18/`

| File           | Khung     | Vẽ gì                        |
| -------------- | --------- | ---------------------------- |
| `spring.png`   | 160 x 108 | cây hoa anh đào              |
| `summer.png`   | 160 x 108 | bãi biển, ô, mặt trời        |
| `autumn.png`   | 160 x 108 | cây lá đỏ, lá vàng           |
| `winter.png`   | 160 x 108 | người tuyết, cây phủ tuyết   |
| `ride.png`     | 160 x 108 | người bước lên xe buýt       |
| `drive.png`    | 160 x 108 | người lái xe hơi             |
| `hospital.png` | 160 x 108 | bệnh viện có biển さくら病院 |

## Kanji N5, unit 19: `public/kanji-n5/unit-19/`

| File                  | Khung     | Vẽ gì                    |
| --------------------- | --------- | ------------------------ |
| `father.png`          | 80 x 82   | bố, kính và ria mép      |
| `mother.png`          | 80 x 82   | mẹ, búi tóc              |
| `older-brother.png`   | 80 x 82   | anh trai                 |
| `older-sister.png`    | 80 x 82   | chị gái, tóc dài         |
| `me.png`              | 80 x 82   | tôi                      |
| `younger-brother.png` | 80 x 82   | em trai, đội mũ          |
| `younger-sister.png`  | 80 x 82   | em gái, tóc buộc hai bên |
| `house.png`           | 160 x 108 | ngôi nhà                 |
| `sea.png`             | 160 x 108 | biển, thuyền buồm        |
| `watch.png`           | 160 x 108 | đồng hồ                  |

## Kanji N5, unit 20: `public/kanji-n5/unit-20/`

| File         | Khung     | Vẽ gì                                                                     |
| ------------ | --------- | ------------------------------------------------------------------------- |
| `street.png` | 480 x 262 | ba cửa hàng 本屋, 花屋, パン屋, sau lưng có núi (chữ 山) và sông (chữ 川) |
| `open.png`   | 160 x 108 | cửa sổ mở, gió vào                                                        |
| `sing.png`   | 160 x 108 | người hát cầm micro                                                       |
| `think.png`  | 160 x 108 | người suy nghĩ, tay chống cằm                                             |

## Kanji N4, unit 21: `public/kanji-n4/unit-21/`

| File         | Khung     | Vẽ gì                                                     |
| ------------ | --------- | --------------------------------------------------------- |
| `rest.png`   | 200 x 130 | người ngồi tựa gốc cây (từ 休みます, nghỉ)                |
| `bright.png` | 200 x 130 | mặt trời và mặt trăng cùng một bầu trời (từ 明るい, sáng) |
| `town.png`   | 200 x 130 | ruộng lúa và dãy nhà bên đường (từ 町, thị trấn)          |

## Kanji N4, unit 22: `public/kanji-n4/unit-22/`

| File          | Khung     | Vẽ gì                                                   |
| ------------- | --------- | ------------------------------------------------------- |
| `man.png`     | 200 x 130 | người đàn ông cầm cuốc giữa ruộng (từ 男の人, đàn ông)  |
| `calm.png`    | 200 x 130 | người nữ ngồi yên dưới mái nhà (từ 安心します, yên tâm) |
| `between.png` | 200 x 130 | mặt trời lọt GIỮA hai cánh cổng (từ 間, ở giữa)         |

## Kanji N4, unit 23: `public/kanji-n4/unit-23/`

| File            | Khung     | Vẽ gì                                                                           |
| --------------- | --------- | ------------------------------------------------------------------------------- |
| `opinion.png`   | 160 x 108 | người giơ tay nói, bong bóng có bóng đèn (từ 意見, ý kiến)                      |
| `blossoms.png`  | 160 x 108 | hai người ngồi dưới cây anh đào (từ お花見, ngắm hoa anh đào)                   |
| `president.png` | 160 x 108 | người ngồi bàn lớn, bảng tên 社長 (từ 社長, giám đốc công ty)                   |
| `careful.png`   | 160 x 108 | xe hơi, người dừng lại, biển cảnh báo (từ 気をつけます, cẩn thận)               |
| `meal.png`      | 160 x 108 | hai người ăn cơm (từ 食事します, dùng bữa)                                      |
| `enough.png`    | 160 x 108 | bánh giá ５００円, tay chỉ có hai đồng 100 yên (từ 足りません, thiếu, không đủ) |

## Kanji N4, unit 24: `public/kanji-n4/unit-24/`

| File             | Khung     | Vẽ gì                                                                                   |
| ---------------- | --------- | --------------------------------------------------------------------------------------- |
| `exam-sheet.png` | 360 x 230 | tờ bài thi có chữ 試験, 問題 (câu hỏi: 2 quả táo + 1 quả táo) và 答え (câu trả lời: ３) |
| `ear.png`        | 160 x 108 | con thỏ tai dài (từ 耳, tai)                                                            |
| `errand.png`     | 160 x 108 | tờ lịch có một ngày được đánh dấu (từ 用事, việc bận)                                   |
| `start.png`      | 160 x 108 | vận động viên xuất phát, người phất cờ (từ 始めます, bắt đầu)                           |
| `collect.png`    | 160 x 108 | quyển sưu tập tem (từ 集めます, sưu tầm)                                                |
| `research.png`   | 160 x 108 | kính hiển vi, bình thí nghiệm (từ 研究します, nghiên cứu)                               |
| `count.png`      | 160 x 108 | ĐÚNG HAI chiếc xe hơi (từ ２台, 2 chiếc (xe))                                           |

## Kanji N4, unit 25: `public/kanji-n4/unit-25/`

| File              | Khung     | Vẽ gì                                                                                    |
| ----------------- | --------- | ---------------------------------------------------------------------------------------- |
| `train-lines.png` | 320 x 131 | hai tuyến tàu cùng số ga: 急行 dừng NHIỀU ga hơn, 特急 dừng ÍT ga hơn và chạy phía trước |
| `rice.png`        | 160 x 108 | bát cơm và đũa (từ ご飯, cơm, bữa ăn)                                                    |
| `world.png`       | 160 x 108 | quả địa cầu (từ 世界, thế giới)                                                          |
| `new-year.png`    | 160 x 108 | bánh kagami mochi ngày Tết (từ お正月, Tết Dương lịch)                                   |
| `low.png`         | 160 x 108 | ngọn núi thấp có mũi tên chỉ xuống, cạnh ngọn núi cao (từ 低い, thấp)                    |

## Kanji N4, unit 26: `public/kanji-n4/unit-26/`

| File            | Khung     | Vẽ gì                                                               |
| --------------- | --------- | ------------------------------------------------------------------- |
| `city-hall.png` | 320 x 140 | tòa nhà 市役所 bên TRÁI, 駐車場 ngay bên PHẢI, mũi tên 横           |
| `hat.png`       | 160 x 108 | cái mũ (từ 帽子, mũ, nón)                                           |
| `pick.png`      | 160 x 108 | tay nhặt đồng xu, mũi tên LÊN (từ 拾います, nhặt, lượm)             |
| `throw.png`     | 160 x 108 | giấy rơi vào thùng rác, mũi tên XUỐNG (từ 捨てます, vứt, bỏ)        |
| `late.png`      | 160 x 108 | người chạy theo xe buýt đang rời đi (từ 遅れます, đến muộn, bị trễ) |

## Kanji N4, unit 27: `public/kanji-n4/unit-27/`

| File            | Khung     | Vẽ gì                                  |
| --------------- | --------- | -------------------------------------- |
| `fireworks.png` | 320 x 150 | bãi biển ban đêm có nhãn 花火, 鳥, 波  |
| `sit.png`       | 160 x 108 | người ngồi ghế (từ 座ります, ngồi)     |
| `run.png`       | 160 x 108 | người chạy (từ 走ります, chạy)         |
| `climb.png`     | 160 x 108 | người leo núi (từ 登ります, leo, trèo) |
| `tool.png`      | 160 x 108 | búa, tua vít, kéo (từ 道具, dụng cụ)   |

## Kanji N4, unit 28: `public/kanji-n4/unit-28/`

| File           | Khung     | Vẽ gì                                                |
| -------------- | --------- | ---------------------------------------------------- |
| `kitchen.png`  | 320 x 150 | nhà bếp (nhãn 台所), cửa sổ nhìn ra núi (nhãn 景色)  |
| `strength.png` | 160 x 108 | người nâng tạ (từ 力, sức, sức lực)                  |
| `fever.png`    | 160 x 108 | người ngậm nhiệt kế, dán trán (từ 熱, cơn sốt)       |
| `sleepy.png`   | 160 x 108 | người ngáp ngủ (từ 眠い, buồn ngủ)                   |
| `choose.png`   | 160 x 108 | tay chọn một trong ba cái áo (từ 選びます, lựa chọn) |

## Kanji N4, unit 29: `public/kanji-n4/unit-29/`

| File           | Khung     | Vẽ gì                                                                       |
| -------------- | --------- | --------------------------------------------------------------------------- |
| `counter.png`  | 480 x 270 | quầy 忘れ物 ở ga: đồ đánh số 1 đến 4, có cái túi, nhân viên nhà ga và khách |
| `drop.png`     | 160 x 108 | cái ví rơi khỏi tay (từ 落とします, đánh rơi)                               |
| `dirty.png`    | 160 x 108 | áo dính bẩn (từ 汚れます, bị bẩn)                                           |
| `wash.png`     | 160 x 108 | rửa tay dưới vòi nước (từ 洗います, rửa)                                    |
| `memorize.png` | 160 x 108 | người cầm thẻ chữ 番 (từ 覚えます, học thuộc)                               |

## Kanji N4, unit 30: `public/kanji-n4/unit-30/`

| File          | Khung     | Vẽ gì                                                                      |
| ------------- | --------- | -------------------------------------------------------------------------- |
| `room.png`    | 360 x 210 | căn phòng có nhãn đúng chỗ: 机, 引き出し, 人形, 箱, ごみ箱, 隅 (góc phòng) |
| `tidy.png`    | 160 x 108 | cất đồ vào hộp (từ 片づけます, dọn gọn)                                    |
| `line-up.png` | 160 x 108 | ba cái đĩa bày thành hàng (từ 並べます, bày ra, xếp)                       |
| `book.png`    | 160 x 108 | lịch có ngày đánh dấu và khách sạn (từ 予約します, đặt trước)              |
| `contact.png` | 160 x 108 | thư gửi từ điện thoại này sang điện thoại kia (từ 連絡します, liên lạc)    |

## Kanji N4, unit 31: `public/kanji-n4/unit-31/`

| File             | Khung     | Vẽ gì                                                    |
| ---------------- | --------- | -------------------------------------------------------- |
| `town.png`       | 360 x 210 | thị trấn có nhãn 飛行機, 神社 (cổng torii), 教会, 動物園 |
| `take-along.png` | 160 x 108 | người lớn dắt trẻ con đi (từ 連れて行きます, dẫn đi)     |
| `exam.png`       | 160 x 108 | tờ bài thi và bút chì (từ 受けます, dự thi)              |
| `decide.png`     | 160 x 108 | người chọn một trong hai ô (từ 決めます, quyết định)     |
| `find.png`       | 160 x 108 | kính lúp soi thấy chìa khóa (từ 見つけます, tìm thấy)    |

## Kanji N4, unit 32: `public/kanji-n4/unit-32/`

| File               | Khung     | Vẽ gì                                                   |
| ------------------ | --------- | ------------------------------------------------------- |
| `winter-night.png` | 360 x 210 | đêm mùa đông có nhãn 空, 月, 星, 雪                     |
| `play.png`         | 160 x 108 | hai đứa trẻ chơi bóng (từ 遊びます, chơi)               |
| `practice.png`     | 160 x 108 | vở tập viết chữ 星 nhiều lần (từ 練習します, luyện tập) |
| `win.png`          | 160 x 108 | người giơ cúp (từ 勝ちます, thắng)                      |
| `chill.png`        | 160 x 108 | chai nước ngâm trong xô đá (từ 冷やします, làm lạnh)    |

## Kanji N4, unit 33: `public/kanji-n4/unit-33/`

| File         | Khung     | Vẽ gì                                                                                           |
| ------------ | --------- | ----------------------------------------------------------------------------------------------- |
| `street.png` | 480 x 262 | bãi đỗ xe có 入口 và 出口, công trường có biển 危険 và 立入禁止, người mang hành lý (nhãn 荷物) |
| `throw.png`  | 160 x 108 | người ném bóng (từ 投げます, ném)                                                               |
| `touch.png`  | 160 x 108 | tay sờ con mèo (từ 触ります, chạm, sờ)                                                          |
| `turn.png`   | 160 x 108 | đường có mũi tên rẽ PHẢI (từ 曲がります, rẽ, quẹo)                                              |

## Kanji N4, unit 34: `public/kanji-n4/unit-34/`

| File         | Khung     | Vẽ gì                                                                                |
| ------------ | --------- | ------------------------------------------------------------------------------------ |
| `rooms.png`  | 360 x 207 | bên TRÁI người lắp bàn (nhãn 家具, 図, 説明書), bên PHẢI trà đạo (nhãn 茶道, お菓子) |
| `brush.png`  | 160 x 108 | người đánh răng (từ 磨きます, đánh (răng))                                           |
| `shower.png` | 160 x 108 | người tắm vòi sen, chỉ thấy từ vai trở lên (từ 浴びます, tắm (vòi sen))              |
| `dance.png`  | 160 x 108 | hai người nhảy múa (từ 踊ります, nhảy múa)                                           |

## Kanji N4, unit 35: `public/kanji-n4/unit-35/`

| File         | Khung     | Vẽ gì                                                               |
| ------------ | --------- | ------------------------------------------------------------------- |
| `harbor.png` | 480 x 262 | bến cảng có nhãn 港, 橋 (nối ra đảo), 島, 葉                        |
| `marry.png`  | 160 x 108 | cô dâu và chú rể (từ 結婚します, kết hôn)                           |
| `change.png` | 160 x 108 | cây xanh đổi thành cây đỏ, mũi tên ở giữa (từ 変わります, thay đổi) |
| `press.png`  | 160 x 108 | ngón tay bấm nút (từ 押します, ấn, bấm)                             |

## Kanji N4, unit 36: `public/kanji-n4/unit-36/`

| File         | Khung     | Vẽ gì                                                                     |
| ------------ | --------- | ------------------------------------------------------------------------- |
| `coast.png`  | 480 x 262 | biển có thuyền (nhãn 船), người bơi (nhãn 泳ぎます), vườn rau (nhãn 野菜) |
| `diary.png`  | 160 x 108 | quyển nhật ký và bút (từ 日記, nhật ký)                                   |
| `cross.png`  | 160 x 108 | người qua đường trên vạch, đèn xanh (từ 渡ります, băng qua)               |
| `differ.png` | 160 x 108 | hai chiếc tất KHÁC nhau (từ 違います, khác nhau)                          |

## Kanji N4, unit 37: `public/kanji-n4/unit-37/`

| File         | Khung     | Vẽ gì                                                                |
| ------------ | --------- | -------------------------------------------------------------------- |
| `temple.png` | 360 x 210 | chùa mái vàng (nhãn 寺), ao (nhãn 池), hòn đá (nhãn 石)              |
| `export.png` | 160 x 108 | tàu chở xe hơi ra biển (từ 輸出します, xuất khẩu)                    |
| `call.png`   | 160 x 108 | người gọi おーい (từ 呼びます, gọi)                                  |
| `invite.png` | 160 x 108 | thiệp mời trong phong bì (từ 招待します, mời)                        |
| `warn.png`   | 160 x 108 | người giơ ngón tay nhắc nhở, biển cảnh báo (từ 注意します, nhắc nhở) |

## Kanji N4, unit 38: `public/kanji-n4/unit-38/`

| File        | Khung     | Vẽ gì                                                                |
| ----------- | --------- | -------------------------------------------------------------------- |
| `coast.png` | 360 x 210 | làng (nhãn 村), nhà máy có ống khói (nhãn 工場), bờ biển (nhãn 海岸) |
| `egg.png`   | 160 x 108 | quả trứng, trứng ốp (từ 卵, trứng)                                   |
| `raise.png` | 160 x 108 | tưới cây hoa (từ 育てます, trồng, nuôi)                              |
| `lose.png`  | 160 x 108 | người buồn, bảng tỉ số 1 và 5 (từ 負けます, thua)                    |
| `walk.png`  | 160 x 108 | người dắt chó đi dạo (từ 散歩します, đi dạo)                         |

## Kanji N4, unit 39: `public/kanji-n4/unit-39/`

| File          | Khung     | Vẽ gì                                                                  |
| ------------- | --------- | ---------------------------------------------------------------------- |
| `town.png`    | 360 x 210 | tàu điện trên cầu, xe buýt, taxi, ngõ hẹp giữa hai tòa nhà (nhãn 狭い) |
| `quake.png`   | 160 x 108 | ngôi nhà rung, nứt (từ 地震, động đất)                                 |
| `fire.png`    | 160 x 108 | ngôi nhà cháy, bình chữa cháy (từ 火事, hỏa hoạn)                      |
| `fall.png`    | 160 x 108 | cái cây đổ vì gió (từ 倒れます, đổ, ngã)                               |
| `trouble.png` | 160 x 108 | người ôm đầu, dấu hỏi (từ 困ります, khó xử)                            |

## Kanji N4, unit 40: `public/kanji-n4/unit-40/`

| File          | Khung     | Vẽ gì                                                                      |
| ------------- | --------- | -------------------------------------------------------------------------- |
| `party.png`   | 360 x 210 | bốn người uống bia, băng rôn 忘年会, bốn đôi giày xếp phía trước (nhãn 靴) |
| `shoes.png`   | 160 x 108 | chiếc giày (từ 靴, giày)                                                   |
| `present.png` | 160 x 108 | người chỉ vào biểu đồ (từ 発表します, thuyết trình)                        |
| `count.png`   | 160 x 108 | ba quả táo đánh số 1, 2, 3 (từ 数えます, đếm)                              |
| `left.png`    | 160 x 108 | đĩa pizza còn thừa (từ 残ります, còn lại)                                  |

## Kanji N4, unit 41: `public/kanji-n4/unit-41/`

| File               | Khung     | Vẽ gì                                                                   |
| ------------------ | --------- | ----------------------------------------------------------------------- |
| `wedding.png`      | 160 x 108 | đám cưới, hộp quà (từ お祝い, quà mừng)                                 |
| `hospital.png`     | 160 x 108 | người nằm viện, bình hoa (từ お見舞い, quà thăm người ốm)               |
| `trip.png`         | 160 x 108 | vali, túi quà, ngọn núi (từ お土産, quà đi xa về)                       |
| `family-photo.png` | 400 x 196 | ảnh gia đình từ trái sang: 祖母, わたし, 娘, 息子, tên ở dưới mỗi người |
| `book.png`         | 112 x 96  | sách tranh mở ra (từ 絵本, sách tranh)                                  |
| `postcard.png`     | 112 x 96  | bưu thiếp phong cảnh (từ 絵はがき, bưu thiếp tranh)                     |
| `gloves.png`       | 112 x 96  | đôi găng tay (từ 手袋, găng tay)                                        |
| `socks.png`        | 112 x 96  | đôi tất (từ 靴下, tất, vớ)                                              |

## Kanji N4, unit 42: `public/kanji-n4/unit-42/`

| File            | Khung     | Vẽ gì                                                                 |
| --------------- | --------- | --------------------------------------------------------------------- |
| `newspaper.png` | 480 x 290 | tờ 新聞 có các cột 政治, 法律, 社会, 教育, 文化, mỗi cột một hình nhỏ |
| `parents.png`   | 160 x 108 | một người nam và một người nữ (từ 両親, bố mẹ)                        |
| `musician.png`  | 160 x 108 | người chơi piano (từ 音楽家, nhạc sĩ)                                 |
| `green.png`     | 160 x 108 | cây cối xanh (từ 緑, cây xanh)                                        |
| `boil.png`      | 160 x 108 | ấm nước sôi (từ 沸かします, đun sôi)                                  |
| `wrap.png`      | 160 x 108 | gói quà bằng khăn (từ 包みます, gói)                                  |
| `pay.png`       | 160 x 108 | tay đưa tiền (từ 払います, trả tiền)                                  |
| `queue.png`     | 160 x 108 | ba người xếp hàng trước cửa (từ 並びます, xếp hàng)                   |

## Kanji N4, unit 43: `public/kanji-n4/unit-43/`

| File          | Khung     | Vẽ gì                                                               |
| ------------- | --------- | ------------------------------------------------------------------- |
| `spring.png`  | 160 x 108 | cây hoa anh đào, góc có chữ 春 (từ 暖かい, ấm)                      |
| `summer.png`  | 160 x 108 | CÙNG cái cây đó, lá xanh, mặt trời, chữ 夏 (từ 暑い, nóng)          |
| `autumn.png`  | 160 x 108 | CÙNG cái cây đó, lá đỏ rụng, chữ 秋 (từ 涼しい, mát)                |
| `winter.png`  | 160 x 108 | CÙNG cái cây đó, trụi lá, tuyết, chữ 冬 (từ 寒い, lạnh)             |
| `tickets.png` | 160 x 108 | ĐÚNG HAI vé 東京 → 大阪 (từ 切符２枚, 2 vé tàu)                     |
| `candle.png`  | 160 x 108 | nến vừa tắt, có khói (từ 消えます, tắt)                             |
| `meet.png`    | 160 x 108 | hai người gặp nhau ở cửa 出口, một người có vali (từ 迎えます, đón) |

## Kanji N4, unit 44: `public/kanji-n4/unit-44/`

| File          | Khung     | Vẽ gì                                                     |
| ------------- | --------- | --------------------------------------------------------- |
| `patient.png` | 400 x 220 | người ốm trên giường, nhãn chỉ đúng chỗ: 頭, 髪, 薬       |
| `books.png`   | 200 x 90  | vật DÀY bên trái, vật MỎNG bên phải (厚い, 薄い)          |
| `ropes.png`   | 200 x 90  | dây TO bên trái, dây MẢNH bên phải (太い, 細い)           |
| `faces.png`   | 200 x 90  | mặt KHÓC bên trái, mặt CƯỜI bên phải (泣きます, 笑います) |
| `break.png`   | 160 x 108 | cái cốc vỡ (từ 割れます, vỡ)                              |
| `western.png` | 160 x 108 | đĩa bít tết, dao nĩa (từ 洋食, món Tây)                   |
| `quiet.png`   | 160 x 108 | ngôi nhà ban đêm (từ 静かな夜, buổi tối yên tĩnh)         |

## Kanji N4, unit 45: `public/kanji-n4/unit-45/`

| File         | Khung     | Vẽ gì                                                         |
| ------------ | --------- | ------------------------------------------------------------- |
| `windy.png`  | 320 x 150 | gió mạnh, cây cong, bảng 花火大会 và 中止, hai người đứng xem |
| `score.png`  | 160 x 108 | bài thi ９０点 (từ 点, điểm số)                               |
| `papers.png` | 160 x 108 | tập tài liệu có chữ 会議 (từ 資料, tài liệu)                  |
| `work.png`   | 160 x 108 | người làm việc với máy tính (từ 働きます, làm việc)           |
| `pay.png`    | 160 x 108 | phong bì 給料 và tiền (từ 給料, tiền lương)                   |
| `rent.png`   | 160 x 108 | tiền và ngôi nhà (từ 家賃, tiền thuê nhà)                     |
| `price.png`  | 160 x 108 | cà rốt có thẻ giá １８０円 (từ 値段, giá tiền)                |

## Kanji N4, unit 46: `public/kanji-n4/unit-46/`

| File           | Khung     | Vẽ gì                                                                                                   |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------- |
| `garden.png`   | 320 x 150 | từ trái sang: quần áo phơi, người nướng thịt, hai người nói chuyện trên ghế, người giao hàng trước cổng |
| `couple.png`   | 160 x 108 | một nam một nữ, trái tim (từ 彼と彼女, bạn trai và bạn gái)                                             |
| `graduate.png` | 160 x 108 | người đội mũ tốt nghiệp (từ 卒業します, tốt nghiệp)                                                     |
| `staff.png`    | 160 x 108 | người mặc đồng phục cầm biển P (từ 係員, người phụ trách)                                               |
| `cause.png`    | 160 x 108 | kính lúp soi đốm lửa ở nhà cháy (từ 原因, nguyên nhân)                                                  |

## Kanji N4, unit 47: `public/kanji-n4/unit-47/`

| File             | Khung     | Vẽ gì                                                |
| ---------------- | --------- | ---------------------------------------------------- |
| `festival.png`   | 320 x 150 | lễ hội ban đêm, đèn lồng 祭, quầy たこ焼き, pháo hoa |
| `experiment.png` | 160 x 108 | bình và ống thí nghiệm (từ 実験, thí nghiệm)         |
| `garden.png`     | 160 x 108 | vườn có cây, hoa, ao (từ 庭, vườn)                   |
| `magazine.png`   | 160 x 108 | tạp chí bìa 料理 (từ 雑誌, tạp chí)                  |
| `typhoon.png`    | 160 x 108 | bão xoáy, mưa (từ 台風, bão)                         |
| `police.png`     | 160 x 108 | bốt cảnh sát biển 交番 (từ 交番, bốt cảnh sát)       |
| `scary.png`      | 160 x 108 | người sợ con ma (từ 怖い, sợ)                        |

## Kanji N4, unit 48: `public/kanji-n4/unit-48/`

| File            | Khung     | Vẽ gì                                                |
| --------------- | --------- | ---------------------------------------------------- |
| `preparing.png` | 320 x 230 | quán ăn có biển 準備中, đèn tắt, người khuân đồ      |
| `open.png`      | 320 x 230 | CÙNG quán đó có biển 営業中, đèn sáng, có khách      |
| `milk.png`      | 160 x 108 | hộp sữa có chữ 牛乳 và cái cốc (từ 牛乳, sữa bò)     |
| `judo.png`      | 160 x 108 | hai người đấu judo (từ 柔道, judo)                   |
| `busy.png`      | 160 x 108 | người ngồi giữa chồng giấy, đồng hồ (từ 忙しい, bận) |

## Kanji N4, unit 49: `public/kanji-n4/unit-49/`

| File        | Khung     | Vẽ gì                                                                           |
| ----------- | --------- | ------------------------------------------------------------------------------- |
| `inn.png`   | 480 x 270 | quầy lễ tân 旅館: nhân viên mặc kimono nói 鈴木様, khách có vali nói 泊まります |
| `tired.png` | 160 x 108 | người mệt ngồi trên ghế dài (từ 疲れます, mệt)                                  |
| `move.png`  | 160 x 108 | xe tải chở đồ (từ 引っ越し, chuyển nhà)                                         |
| `pass.png`  | 160 x 108 | người giơ tay trước bảng 合格 (từ 合格, thi đỗ)                                 |

## Kanji N4, unit 50: `public/kanji-n4/unit-50/`

| File          | Khung     | Vẽ gì                                                                                     |
| ------------- | --------- | ----------------------------------------------------------------------------------------- |
| `visit.png`   | 480 x 270 | nhà thầy giáo giữa đồi núi (nhãn 自然), khách cầm quà nói 鈴木と申します, thầy đứng ở cửa |
| `wedding.png` | 160 x 108 | cô dâu và chú rể (từ 結婚式, lễ cưới)                                                     |
| `guide.png`   | 160 x 108 | người cầm cờ dẫn hai người (từ 案内, hướng dẫn)                                           |
| `win.png`     | 160 x 108 | người giơ cúp trên bục số 1 (từ 優勝, vô địch)                                            |
