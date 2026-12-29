# Hình của Kanji N5 và N4

Mỗi hình là một file PNG (riêng `unit-9/buy.jpg` và `unit-12/handmade.jpg` là JPEG), mỗi unit một thư mục: Kanji N5 ở `public/kanji-n5/`, Kanji N4 ở `public/kanji-n4/`, chân dung người nói chuyện dùng chung ở `public/people/`. Muốn đổi hình nào, chép đè đúng file đó, giữ nguyên tên. Hình đang có là hình tạm.

## Yêu cầu chung cho mọi hình

- Mỗi hình có một tỉ lệ cố định, ghi ở cột "Tỉ lệ". Cả dự án chỉ dùng 1:1, 16:9, 9:16, 3:2, 2:3, 3:4, 4:3 (`.claude/rules/images.md`). Cỡ hiện trên trang do mã quyết định, không theo file: file độ phân giải cao hơn chỉ làm hình nét hơn, không làm hình to ra.
- File mới chỉ cần đúng tỉ lệ, bao nhiêu pixel cũng được, dưới 1 MB. Nên rộng từ 1280 px cho cảnh, từ 576 px cho đồ vật. Công cụ vẽ không ra đúng tỉ lệ thì cắt, không kéo giãn.
- Cả bộ cùng một phong cách anime Nhật hiện đại, tươi tắn, màu trong sáng, không giống ảnh chụp. Không vẽ mặt lên đồ vật và cảnh vật. Không chữ thừa, không watermark.
- Hình hiện nhỏ trên điện thoại, nên vẽ ít chi tiết, vật chính to và nằm giữa.
- Chữ Nhật ghi trong bảng phải đúng từng nét. Công cụ hay viết sai kanji: soát kỹ, sai thì vẽ lại.
- Chỗ viết HOA quyết định đáp án của bài tập hoặc nghĩa của từ, không được đổi.
- Chân dung (`people/`) và các hình nền trắng (đồ vật, con chó, áo) cần nền trong suốt. Bố cục chân dung theo `.claude/rules/character-images.md`.

## Người nói chuyện (Kanji N5, unit 1, 4, 5): `public/people/`

| File            | Tỉ lệ | Vẽ gì                                                |
| --------------- | ----- | ---------------------------------------------------- |
| `yamada.png`    | 1:1   | 山田, nam, thầy giáo tiếng Nhật, vest                |
| `nakagawa.png`  | 1:1   | 中川, nữ, sinh viên đại học, tóc đen dài             |
| `maria.png`     | 1:1   | マリア, nữ, người Brazil, nhân viên công ty, tóc dài |
| `miller.png`    | 1:1   | ミラー, nam, người Mỹ, 28 tuổi, nhân viên công ty    |
| `sato.png`      | 1:1   | 佐藤, nữ, người Nhật, nhân viên công ty              |
| `thawaphon.png` | 1:1   | タワポン, nam, người Thái, thanh niên                |

## Kanji N5, unit 1: `public/kanji-n5/unit-1/`

| File            | Tỉ lệ | Vẽ gì                                                                                       |
| --------------- | ----- | ------------------------------------------------------------------------------------------- |
| `sun.png`       | 1:1   | mặt trời                                                                                    |
| `moon.png`      | 1:1   | trăng khuyết                                                                                |
| `fire.png`      | 1:1   | ngọn lửa                                                                                    |
| `water.png`     | 1:1   | giọt nước                                                                                   |
| `tree.png`      | 1:1   | một cái cây                                                                                 |
| `gold.png`      | 1:1   | vàng thỏi                                                                                   |
| `soil.png`      | 1:1   | đất có mầm cây                                                                              |
| `landscape.png` | 16:9  | núi, sông, ruộng, một ngôi nhà. Trên núi có chữ 山, trên sông chữ 川, bờ ruộng thành chữ 田 |

## Kanji N5, unit 4: `public/kanji-n5/unit-4/`

| File          | Tỉ lệ | Vẽ gì                                                 |
| ------------- | ----- | ----------------------------------------------------- |
| `morning.png` | 3:2   | ngôi nhà lúc mặt trời mọc                             |
| `noon.png`    | 3:2   | cùng ngôi nhà đó, mặt trời trên cao                   |
| `evening.png` | 3:2   | cùng ngôi nhà đó, trời tối, có trăng, cửa sổ sáng đèn |

## Kanji N5, unit 5: `public/kanji-n5/unit-5/`

| File         | Tỉ lệ | Vẽ gì                                             |
| ------------ | ----- | ------------------------------------------------- |
| `street.png` | 16:9  | ga tàu có biển さくら駅, tàu điện, xe đạp, xe hơi |

## Kanji N5, unit 6: `public/kanji-n5/unit-6/`

| File              | Tỉ lệ | Vẽ gì                                                    |
| ----------------- | ----- | -------------------------------------------------------- |
| `expensive.png`   | 3:4   | túi xách, thẻ giá ¥98,000                                |
| `cheap.png`       | 3:4   | túi vải, thẻ giá ¥500                                    |
| `big.png`         | 3:4   | cái cốc to                                               |
| `small.png`       | 3:4   | cũng cái cốc đó, nhỏ                                     |
| `new.png`         | 3:4   | nhà mới                                                  |
| `old.png`         | 3:4   | nhà cũ, nứt                                              |
| `shirt-blue.png`  | 1:1   | áo sơ mi xanh                                            |
| `shirt-white.png` | 1:1   | cũng cái áo đó, màu trắng                                |
| `shirt-red.png`   | 1:1   | cũng cái áo đó, màu đỏ                                   |
| `shirt-black.png` | 1:1   | cũng cái áo đó, màu đen                                  |
| `boxes-big.png`   | 16:9  | hộp to bên trái, hộp nhỏ bên phải, mũi tên đỏ chỉ hộp TO |
| `boxes-small.png` | 16:9  | cùng hai hộp đó, mũi tên đỏ chỉ hộp NHỎ                  |

## Kanji N5, unit 7: `public/kanji-n5/unit-7/`

| File         | Tỉ lệ | Vẽ gì                      |
| ------------ | ----- | -------------------------- |
| `table.png`  | 1:1   | mèo TRÊN bàn, chó DƯỚI bàn |
| `father.png` | 2:3   | người bố                   |
| `mother.png` | 2:3   | người mẹ                   |
| `child.png`  | 2:3   | đứa con nhỏ                |
| `meat.png`   | 4:3   | thịt                       |
| `fish.png`   | 4:3   | cá                         |
| `drinks.png` | 4:3   | chai lọ đồ uống            |

## Kanji N5, unit 8: `public/kanji-n5/unit-8/`

| File              | Tỉ lệ | Vẽ gì                                               |
| ----------------- | ----- | --------------------------------------------------- |
| `dog-between.png` | 16:9  | chó ngồi GIỮA hai cái cây                           |
| `dog-right.png`   | 16:9  | chó ngồi BÊN PHẢI cái cây                           |
| `dog-in.png`      | 16:9  | chó ở TRONG cái hộp                                 |
| `dog-behind.png`  | 16:9  | chó ở SAU cái cây, bị cây che một phần              |
| `dog-left.png`    | 16:9  | chó ngồi BÊN TRÁI cái hộp                           |
| `dog-front.png`   | 16:9  | chó ngồi TRƯỚC cái cây, che một phần cây            |
| `park.png`        | 16:9  | từ trái sang: người nữ, con chó, người nam          |
| `house.png`       | 16:9  | mèo TRONG nhà nhìn qua cửa sổ, chó ở NGOÀI bên phải |

## Kanji N5, unit 9: `public/kanji-n5/unit-9/`

| File          | Tỉ lệ | Vẽ gì                       |
| ------------- | ----- | --------------------------- |
| `get-up.png`  | 3:2   | thức dậy trên giường        |
| `read.png`    | 3:2   | đọc báo, tờ báo có chữ 新聞 |
| `listen.png`  | 3:2   | nghe nhạc bằng tai nghe     |
| `write.png`   | 3:2   | viết thư bằng bút           |
| `meet.png`    | 3:2   | hai người gặp nhau          |
| `buy.jpg`     | 3:2   | mua bánh mì, có tiền        |
| `go-home.png` | 3:2   | đi về nhà buổi tối          |
| `phone.png`   | 3:2   | nói chuyện điện thoại       |
| `watch.png`   | 3:2   | cái ti vi đang bật          |

## Kanji N5, unit 10: `public/kanji-n5/unit-10/`

| File          | Tỉ lệ | Vẽ gì                 |
| ------------- | ----- | --------------------- |
| `tea.png`     | 1:1   | cửa hàng có biển お茶 |
| `sake.png`    | 1:1   | cửa hàng có biển 酒   |
| `paper.png`   | 1:1   | cửa hàng có biển 紙   |
| `photo.png`   | 1:1   | cửa hàng có biển 写真 |
| `movie.png`   | 1:1   | rạp có biển 映画      |
| `english.png` | 1:1   | lớp học có biển 英語  |

## Kanji N5, unit 11: `public/kanji-n5/unit-11/`

| File         | Tỉ lệ | Vẽ gì                                               |
| ------------ | ----- | --------------------------------------------------- |
| `lend.png`   | 16:9  | người TRÁI đưa quyển sách cho người PHẢI            |
| `teach.png`  | 16:9  | người dạy bên TRÁI, bảng ở giữa, người học bên PHẢI |
| `send.png`   | 3:2   | phong bì và hòm thư đỏ                              |
| `cut.png`    | 3:2   | kéo cắt giấy                                        |
| `trip.png`   | 3:2   | vali và ngọn núi                                    |
| `flower.png` | 3:2   | bông hoa                                            |

## Kanji N5, unit 12: `public/kanji-n5/unit-12/`

| File              | Tỉ lệ | Vẽ gì                      |
| ----------------- | ----- | -------------------------- |
| `in.png`          | 3:2   | biển 入口                  |
| `out.png`         | 3:2   | biển 出口                  |
| `stop.png`        | 3:2   | biển tam giác đỏ 止まれ    |
| `no-entry.png`    | 3:2   | biển 立入禁止              |
| `pedestrians.png` | 3:2   | biển xanh 歩行者専用       |
| `wait.png`        | 3:2   | biển お待ちください        |
| `sold-out.png`    | 3:2   | máy bán nước, đèn 売り切れ |
| `in-use.png`      | 3:2   | cửa có biển 使用中         |
| `handmade.jpg`    | 3:2   | bánh mì, biển 手作り       |

## Kanji N5, unit 13: `public/kanji-n5/unit-13/`

| File         | Tỉ lệ | Vẽ gì                             |
| ------------ | ----- | --------------------------------- |
| `bright.png` | 3:2   | căn phòng sáng đèn                |
| `dark.png`   | 3:2   | cũng căn phòng đó, tối            |
| `many.png`   | 3:2   | cây NHIỀU táo                     |
| `few.png`    | 3:2   | cũng cây đó, ÍT táo               |
| `long.png`   | 3:2   | bút chì dài                       |
| `short.png`  | 3:2   | cũng bút chì đó, ngắn             |
| `heavy.png`  | 3:2   | quả tạ 50kg                       |
| `light.png`  | 3:2   | lông vũ                           |
| `good.png`   | 3:2   | quả táo tươi                      |
| `bad.png`    | 3:2   | quả táo hỏng có sâu               |
| `wide.png`   | 3:2   | cánh đồng rộng                    |
| `narrow.png` | 3:2   | ngõ hẹp                           |
| `early.png`  | 3:2   | mặt trời mọc, đồng hồ 7 giờ       |
| `late.png`   | 3:2   | trời tối có trăng, đồng hồ 10 giờ |

## Kanji N5, unit 14: `public/kanji-n5/unit-14/`

| File         | Tỉ lệ | Vẽ gì                                                         |
| ------------ | ----- | ------------------------------------------------------------- |
| `subway.png` | 16:9  | lối xuống ga có biển 地下鉄, bản đồ có chữ 地図, tàu dưới đất |
| `well.png`   | 3:2   | người khỏe khoắn nhảy lên                                     |
| `kind.png`   | 3:2   | người che ô cho người khác                                    |
| `handy.png`  | 3:2   | điện thoại thông minh                                         |
| `famous.png` | 3:2   | núi Phú Sĩ                                                    |
| `light.png`  | 3:2   | bóng đèn sáng                                                 |
| `work.png`   | 3:2   | người làm việc với máy tính                                   |

## Kanji N5, unit 15: `public/kanji-n5/unit-15/`

| File          | Tỉ lệ | Vẽ gì                                                                                                               |
| ------------- | ----- | ------------------------------------------------------------------------------------------------------------------- |
| `station.png` | 4:3   | bản đồ nhìn từ trên: 駅 ở giữa, 北口 trên, 南口 dưới, 東口 phải, 西口 trái, mũi tên chữ N                           |
| `map.png`     | 4:3   | bản đồ: 駅 ở giữa, プール trên (bắc), レストラン dưới (nam), デパート phải (đông), ホテル trái (tây), mũi tên chữ N |
| `body.png`    | 1:1   | đứa trẻ, bốn nhãn chỉ đúng chỗ: 目 mắt, 口 miệng, 手 tay, 足 chân                                                   |
| `night.png`   | 1:1   | quán ăn ban đêm có biển 中国料理, có trăng                                                                          |

## Kanji N5, unit 16: `public/kanji-n5/unit-16/`

| File        | Tỉ lệ | Vẽ gì                                        |
| ----------- | ----- | -------------------------------------------- |
| `bus.png`   | 16:9  | trời mưa, một người cầm ô bước xuống xe buýt |
| `think.png` | 3:2   | người đang nghĩ, bong bóng có dấu ?          |
| `say.png`   | 3:2   | người đang nói はい                          |
| `sleep.png` | 3:2   | người ngủ trên giường                        |
| `move.png`  | 3:2   | xe hơi đang chạy                             |

## Kanji N5, unit 17: `public/kanji-n5/unit-17/`

| File          | Tỉ lệ | Vẽ gì                                                                                        |
| ------------- | ----- | -------------------------------------------------------------------------------------------- |
| `town.png`    | 3:2   | bản đồ phố có biển 図書館, 映画館, 銀行, 駅, người đứng trước nhà nói この町に住んでいます。 |
| `clothes.png` | 3:2   | người đang mặc áo khoác                                                                      |
| `music.png`   | 3:2   | người nghe nhạc                                                                              |
| `bag.png`     | 3:2   | người xách cặp                                                                               |

## Kanji N5, unit 18: `public/kanji-n5/unit-18/`

| File           | Tỉ lệ | Vẽ gì                        |
| -------------- | ----- | ---------------------------- |
| `spring.png`   | 3:2   | cây hoa anh đào              |
| `summer.png`   | 3:2   | bãi biển, ô, mặt trời        |
| `autumn.png`   | 3:2   | cây lá đỏ, lá vàng           |
| `winter.png`   | 3:2   | người tuyết, cây phủ tuyết   |
| `ride.png`     | 3:2   | người bước lên xe buýt       |
| `drive.png`    | 3:2   | người lái xe hơi             |
| `hospital.png` | 3:2   | bệnh viện có biển さくら病院 |

## Kanji N5, unit 19: `public/kanji-n5/unit-19/`

| File                  | Tỉ lệ | Vẽ gì                    |
| --------------------- | ----- | ------------------------ |
| `father.png`          | 1:1   | bố, kính và ria mép      |
| `mother.png`          | 1:1   | mẹ, búi tóc              |
| `older-brother.png`   | 1:1   | anh trai                 |
| `older-sister.png`    | 1:1   | chị gái, tóc dài         |
| `me.png`              | 1:1   | tôi                      |
| `younger-brother.png` | 1:1   | em trai, đội mũ          |
| `younger-sister.png`  | 1:1   | em gái, tóc buộc hai bên |
| `house.png`           | 3:2   | ngôi nhà                 |
| `sea.png`             | 3:2   | biển, thuyền buồm        |
| `watch.png`           | 3:2   | đồng hồ                  |

## Kanji N5, unit 20: `public/kanji-n5/unit-20/`

| File         | Tỉ lệ | Vẽ gì                                                                     |
| ------------ | ----- | ------------------------------------------------------------------------- |
| `street.png` | 16:9  | ba cửa hàng 本屋, 花屋, パン屋, sau lưng có núi (chữ 山) và sông (chữ 川) |
| `open.png`   | 3:2   | cửa sổ mở, gió vào                                                        |
| `sing.png`   | 3:2   | người hát cầm micro                                                       |
| `think.png`  | 3:2   | người suy nghĩ, tay chống cằm                                             |

## Kanji N4, unit 21: `public/kanji-n4/unit-21/`

| File         | Tỉ lệ | Vẽ gì                                                     |
| ------------ | ----- | --------------------------------------------------------- |
| `rest.png`   | 3:2   | người ngồi tựa gốc cây (từ 休みます, nghỉ)                |
| `bright.png` | 3:2   | mặt trời và mặt trăng cùng một bầu trời (từ 明るい, sáng) |
| `town.png`   | 3:2   | ruộng lúa và dãy nhà bên đường (từ 町, thị trấn)          |

## Kanji N4, unit 22: `public/kanji-n4/unit-22/`

| File          | Tỉ lệ | Vẽ gì                                                   |
| ------------- | ----- | ------------------------------------------------------- |
| `man.png`     | 3:2   | người đàn ông cầm cuốc giữa ruộng (từ 男の人, đàn ông)  |
| `calm.png`    | 3:2   | người nữ ngồi yên dưới mái nhà (từ 安心します, yên tâm) |
| `between.png` | 3:2   | mặt trời lọt GIỮA hai cánh cổng (từ 間, ở giữa)         |

## Kanji N4, unit 23: `public/kanji-n4/unit-23/`

| File            | Tỉ lệ | Vẽ gì                                                                           |
| --------------- | ----- | ------------------------------------------------------------------------------- |
| `opinion.png`   | 3:2   | người giơ tay nói, bong bóng có bóng đèn (từ 意見, ý kiến)                      |
| `blossoms.png`  | 3:2   | hai người ngồi dưới cây anh đào (từ お花見, ngắm hoa anh đào)                   |
| `president.png` | 3:2   | người ngồi bàn lớn, bảng tên 社長 (từ 社長, giám đốc công ty)                   |
| `careful.png`   | 3:2   | xe hơi, người dừng lại, biển cảnh báo (từ 気をつけます, cẩn thận)               |
| `meal.png`      | 3:2   | hai người ăn cơm (từ 食事します, dùng bữa)                                      |
| `enough.png`    | 3:2   | bánh giá ５００円, tay chỉ có hai đồng 100 yên (từ 足りません, thiếu, không đủ) |

## Kanji N4, unit 24: `public/kanji-n4/unit-24/`

| File             | Tỉ lệ | Vẽ gì                                                                                   |
| ---------------- | ----- | --------------------------------------------------------------------------------------- |
| `exam-sheet.png` | 3:2   | tờ bài thi có chữ 試験, 問題 (câu hỏi: 2 quả táo + 1 quả táo) và 答え (câu trả lời: ３) |
| `ear.png`        | 3:2   | con thỏ tai dài (từ 耳, tai)                                                            |
| `errand.png`     | 3:2   | tờ lịch có một ngày được đánh dấu (từ 用事, việc bận)                                   |
| `start.png`      | 3:2   | vận động viên xuất phát, người phất cờ (từ 始めます, bắt đầu)                           |
| `collect.png`    | 3:2   | quyển sưu tập tem (từ 集めます, sưu tầm)                                                |
| `research.png`   | 3:2   | kính hiển vi, bình thí nghiệm (từ 研究します, nghiên cứu)                               |
| `count.png`      | 3:2   | ĐÚNG HAI chiếc xe hơi (từ ２台, 2 chiếc (xe))                                           |

## Kanji N4, unit 25: `public/kanji-n4/unit-25/`

| File              | Tỉ lệ | Vẽ gì                                                                                    |
| ----------------- | ----- | ---------------------------------------------------------------------------------------- |
| `train-lines.png` | 16:9  | hai tuyến tàu cùng số ga: 急行 dừng NHIỀU ga hơn, 特急 dừng ÍT ga hơn và chạy phía trước |
| `rice.png`        | 3:2   | bát cơm và đũa (từ ご飯, cơm, bữa ăn)                                                    |
| `world.png`       | 3:2   | quả địa cầu (từ 世界, thế giới)                                                          |
| `new-year.png`    | 3:2   | bánh kagami mochi ngày Tết (từ お正月, Tết Dương lịch)                                   |
| `low.png`         | 3:2   | ngọn núi thấp có mũi tên chỉ xuống, cạnh ngọn núi cao (từ 低い, thấp)                    |

## Kanji N4, unit 26: `public/kanji-n4/unit-26/`

| File            | Tỉ lệ | Vẽ gì                                                               |
| --------------- | ----- | ------------------------------------------------------------------- |
| `city-hall.png` | 16:9  | tòa nhà 市役所 bên TRÁI, 駐車場 ngay bên PHẢI, mũi tên 横           |
| `hat.png`       | 3:2   | cái mũ (từ 帽子, mũ, nón)                                           |
| `pick.png`      | 3:2   | tay nhặt đồng xu, mũi tên LÊN (từ 拾います, nhặt, lượm)             |
| `throw.png`     | 3:2   | giấy rơi vào thùng rác, mũi tên XUỐNG (từ 捨てます, vứt, bỏ)        |
| `late.png`      | 3:2   | người chạy theo xe buýt đang rời đi (từ 遅れます, đến muộn, bị trễ) |

## Kanji N4, unit 27: `public/kanji-n4/unit-27/`

| File            | Tỉ lệ | Vẽ gì                                  |
| --------------- | ----- | -------------------------------------- |
| `fireworks.png` | 16:9  | bãi biển ban đêm có nhãn 花火, 鳥, 波  |
| `sit.png`       | 3:2   | người ngồi ghế (từ 座ります, ngồi)     |
| `run.png`       | 3:2   | người chạy (từ 走ります, chạy)         |
| `climb.png`     | 3:2   | người leo núi (từ 登ります, leo, trèo) |
| `tool.png`      | 3:2   | búa, tua vít, kéo (từ 道具, dụng cụ)   |

## Kanji N4, unit 28: `public/kanji-n4/unit-28/`

| File           | Tỉ lệ | Vẽ gì                                                |
| -------------- | ----- | ---------------------------------------------------- |
| `kitchen.png`  | 16:9  | nhà bếp (nhãn 台所), cửa sổ nhìn ra núi (nhãn 景色)  |
| `strength.png` | 3:2   | người nâng tạ (từ 力, sức, sức lực)                  |
| `fever.png`    | 3:2   | người ngậm nhiệt kế, dán trán (từ 熱, cơn sốt)       |
| `sleepy.png`   | 3:2   | người ngáp ngủ (từ 眠い, buồn ngủ)                   |
| `choose.png`   | 3:2   | tay chọn một trong ba cái áo (từ 選びます, lựa chọn) |

## Kanji N4, unit 29: `public/kanji-n4/unit-29/`

| File           | Tỉ lệ | Vẽ gì                                                                       |
| -------------- | ----- | --------------------------------------------------------------------------- |
| `counter.png`  | 16:9  | quầy 忘れ物 ở ga: đồ đánh số 1 đến 4, có cái túi, nhân viên nhà ga và khách |
| `drop.png`     | 3:2   | cái ví rơi khỏi tay (từ 落とします, đánh rơi)                               |
| `dirty.png`    | 3:2   | áo dính bẩn (từ 汚れます, bị bẩn)                                           |
| `wash.png`     | 3:2   | rửa tay dưới vòi nước (từ 洗います, rửa)                                    |
| `memorize.png` | 3:2   | người cầm thẻ chữ 番 (từ 覚えます, học thuộc)                               |

## Kanji N4, unit 30: `public/kanji-n4/unit-30/`

| File          | Tỉ lệ | Vẽ gì                                                                      |
| ------------- | ----- | -------------------------------------------------------------------------- |
| `room.png`    | 16:9  | căn phòng có nhãn đúng chỗ: 机, 引き出し, 人形, 箱, ごみ箱, 隅 (góc phòng) |
| `tidy.png`    | 3:2   | cất đồ vào hộp (từ 片づけます, dọn gọn)                                    |
| `line-up.png` | 3:2   | ba cái đĩa bày thành hàng (từ 並べます, bày ra, xếp)                       |
| `book.png`    | 3:2   | lịch có ngày đánh dấu và khách sạn (từ 予約します, đặt trước)              |
| `contact.png` | 3:2   | thư gửi từ điện thoại này sang điện thoại kia (từ 連絡します, liên lạc)    |

## Kanji N4, unit 31: `public/kanji-n4/unit-31/`

| File             | Tỉ lệ | Vẽ gì                                                    |
| ---------------- | ----- | -------------------------------------------------------- |
| `town.png`       | 16:9  | thị trấn có nhãn 飛行機, 神社 (cổng torii), 教会, 動物園 |
| `take-along.png` | 3:2   | người lớn dắt trẻ con đi (từ 連れて行きます, dẫn đi)     |
| `exam.png`       | 3:2   | tờ bài thi và bút chì (từ 受けます, dự thi)              |
| `decide.png`     | 3:2   | người chọn một trong hai ô (từ 決めます, quyết định)     |
| `find.png`       | 3:2   | kính lúp soi thấy chìa khóa (từ 見つけます, tìm thấy)    |

## Kanji N4, unit 32: `public/kanji-n4/unit-32/`

| File               | Tỉ lệ | Vẽ gì                                                   |
| ------------------ | ----- | ------------------------------------------------------- |
| `winter-night.png` | 16:9  | đêm mùa đông có nhãn 空, 月, 星, 雪                     |
| `play.png`         | 3:2   | hai đứa trẻ chơi bóng (từ 遊びます, chơi)               |
| `practice.png`     | 3:2   | vở tập viết chữ 星 nhiều lần (từ 練習します, luyện tập) |
| `win.png`          | 3:2   | người giơ cúp (từ 勝ちます, thắng)                      |
| `chill.png`        | 3:2   | chai nước ngâm trong xô đá (từ 冷やします, làm lạnh)    |

## Kanji N4, unit 33: `public/kanji-n4/unit-33/`

| File         | Tỉ lệ | Vẽ gì                                                                                           |
| ------------ | ----- | ----------------------------------------------------------------------------------------------- |
| `street.png` | 16:9  | bãi đỗ xe có 入口 và 出口, công trường có biển 危険 và 立入禁止, người mang hành lý (nhãn 荷物) |
| `throw.png`  | 3:2   | người ném bóng (từ 投げます, ném)                                                               |
| `touch.png`  | 3:2   | tay sờ con mèo (từ 触ります, chạm, sờ)                                                          |
| `turn.png`   | 3:2   | đường có mũi tên rẽ PHẢI (từ 曲がります, rẽ, quẹo)                                              |

## Kanji N4, unit 34: `public/kanji-n4/unit-34/`

| File         | Tỉ lệ | Vẽ gì                                                                                |
| ------------ | ----- | ------------------------------------------------------------------------------------ |
| `rooms.png`  | 16:9  | bên TRÁI người lắp bàn (nhãn 家具, 図, 説明書), bên PHẢI trà đạo (nhãn 茶道, お菓子) |
| `brush.png`  | 3:2   | người đánh răng (từ 磨きます, đánh (răng))                                           |
| `shower.png` | 3:2   | người tắm vòi sen, chỉ thấy từ vai trở lên (từ 浴びます, tắm (vòi sen))              |
| `dance.png`  | 3:2   | hai người nhảy múa (từ 踊ります, nhảy múa)                                           |

## Kanji N4, unit 35: `public/kanji-n4/unit-35/`

| File         | Tỉ lệ | Vẽ gì                                                               |
| ------------ | ----- | ------------------------------------------------------------------- |
| `harbor.png` | 16:9  | bến cảng có nhãn 港, 橋 (nối ra đảo), 島, 葉                        |
| `marry.png`  | 3:2   | cô dâu và chú rể (từ 結婚します, kết hôn)                           |
| `change.png` | 3:2   | cây xanh đổi thành cây đỏ, mũi tên ở giữa (từ 変わります, thay đổi) |
| `press.png`  | 3:2   | ngón tay bấm nút (từ 押します, ấn, bấm)                             |

## Kanji N4, unit 36: `public/kanji-n4/unit-36/`

| File         | Tỉ lệ | Vẽ gì                                                                     |
| ------------ | ----- | ------------------------------------------------------------------------- |
| `coast.png`  | 16:9  | biển có thuyền (nhãn 船), người bơi (nhãn 泳ぎます), vườn rau (nhãn 野菜) |
| `diary.png`  | 3:2   | quyển nhật ký và bút (từ 日記, nhật ký)                                   |
| `cross.png`  | 3:2   | người qua đường trên vạch, đèn xanh (từ 渡ります, băng qua)               |
| `differ.png` | 3:2   | hai chiếc tất KHÁC nhau (từ 違います, khác nhau)                          |

## Kanji N4, unit 37: `public/kanji-n4/unit-37/`

| File         | Tỉ lệ | Vẽ gì                                                                |
| ------------ | ----- | -------------------------------------------------------------------- |
| `temple.png` | 16:9  | chùa mái vàng (nhãn 寺), ao (nhãn 池), hòn đá (nhãn 石)              |
| `export.png` | 3:2   | tàu chở xe hơi ra biển (từ 輸出します, xuất khẩu)                    |
| `call.png`   | 3:2   | người gọi おーい (từ 呼びます, gọi)                                  |
| `invite.png` | 3:2   | thiệp mời trong phong bì (từ 招待します, mời)                        |
| `warn.png`   | 3:2   | người giơ ngón tay nhắc nhở, biển cảnh báo (từ 注意します, nhắc nhở) |

## Kanji N4, unit 38: `public/kanji-n4/unit-38/`

| File        | Tỉ lệ | Vẽ gì                                                                |
| ----------- | ----- | -------------------------------------------------------------------- |
| `coast.png` | 16:9  | làng (nhãn 村), nhà máy có ống khói (nhãn 工場), bờ biển (nhãn 海岸) |
| `egg.png`   | 3:2   | quả trứng, trứng ốp (từ 卵, trứng)                                   |
| `raise.png` | 3:2   | tưới cây hoa (từ 育てます, trồng, nuôi)                              |
| `lose.png`  | 3:2   | người buồn, bảng tỉ số 1 và 5 (từ 負けます, thua)                    |
| `walk.png`  | 3:2   | người dắt chó đi dạo (từ 散歩します, đi dạo)                         |

## Kanji N4, unit 39: `public/kanji-n4/unit-39/`

| File          | Tỉ lệ | Vẽ gì                                                                  |
| ------------- | ----- | ---------------------------------------------------------------------- |
| `town.png`    | 16:9  | tàu điện trên cầu, xe buýt, taxi, ngõ hẹp giữa hai tòa nhà (nhãn 狭い) |
| `quake.png`   | 3:2   | ngôi nhà rung, nứt (từ 地震, động đất)                                 |
| `fire.png`    | 3:2   | ngôi nhà cháy, bình chữa cháy (từ 火事, hỏa hoạn)                      |
| `fall.png`    | 3:2   | cái cây đổ vì gió (từ 倒れます, đổ, ngã)                               |
| `trouble.png` | 3:2   | người ôm đầu, dấu hỏi (từ 困ります, khó xử)                            |

## Kanji N4, unit 40: `public/kanji-n4/unit-40/`

| File          | Tỉ lệ | Vẽ gì                                                                      |
| ------------- | ----- | -------------------------------------------------------------------------- |
| `party.png`   | 16:9  | bốn người uống bia, băng rôn 忘年会, bốn đôi giày xếp phía trước (nhãn 靴) |
| `shoes.png`   | 3:2   | chiếc giày (từ 靴, giày)                                                   |
| `present.png` | 3:2   | người chỉ vào biểu đồ (từ 発表します, thuyết trình)                        |
| `count.png`   | 3:2   | ba quả táo đánh số 1, 2, 3 (từ 数えます, đếm)                              |
| `left.png`    | 3:2   | đĩa pizza còn thừa (từ 残ります, còn lại)                                  |

## Kanji N4, unit 41: `public/kanji-n4/unit-41/`

| File               | Tỉ lệ | Vẽ gì                                                                   |
| ------------------ | ----- | ----------------------------------------------------------------------- |
| `wedding.png`      | 3:2   | đám cưới, hộp quà (từ お祝い, quà mừng)                                 |
| `hospital.png`     | 3:2   | người nằm viện, bình hoa (từ お見舞い, quà thăm người ốm)               |
| `trip.png`         | 3:2   | vali, túi quà, ngọn núi (từ お土産, quà đi xa về)                       |
| `family-photo.png` | 16:9  | ảnh gia đình từ trái sang: 祖母, わたし, 娘, 息子, tên ở dưới mỗi người |
| `book.png`         | 4:3   | sách tranh mở ra (từ 絵本, sách tranh)                                  |
| `postcard.png`     | 4:3   | bưu thiếp phong cảnh (từ 絵はがき, bưu thiếp tranh)                     |
| `gloves.png`       | 4:3   | đôi găng tay (từ 手袋, găng tay)                                        |
| `socks.png`        | 4:3   | đôi tất (từ 靴下, tất, vớ)                                              |

## Kanji N4, unit 42: `public/kanji-n4/unit-42/`

| File            | Tỉ lệ | Vẽ gì                                                                 |
| --------------- | ----- | --------------------------------------------------------------------- |
| `newspaper.png` | 16:9  | tờ 新聞 có các cột 政治, 法律, 社会, 教育, 文化, mỗi cột một hình nhỏ |
| `parents.png`   | 3:2   | một người nam và một người nữ (từ 両親, bố mẹ)                        |
| `musician.png`  | 3:2   | người chơi piano (từ 音楽家, nhạc sĩ)                                 |
| `green.png`     | 3:2   | cây cối xanh (từ 緑, cây xanh)                                        |
| `boil.png`      | 3:2   | ấm nước sôi (từ 沸かします, đun sôi)                                  |
| `wrap.png`      | 3:2   | gói quà bằng khăn (từ 包みます, gói)                                  |
| `pay.png`       | 3:2   | tay đưa tiền (từ 払います, trả tiền)                                  |
| `queue.png`     | 3:2   | ba người xếp hàng trước cửa (từ 並びます, xếp hàng)                   |

## Kanji N4, unit 43: `public/kanji-n4/unit-43/`

| File          | Tỉ lệ | Vẽ gì                                                               |
| ------------- | ----- | ------------------------------------------------------------------- |
| `spring.png`  | 3:2   | cây hoa anh đào, góc có chữ 春 (từ 暖かい, ấm)                      |
| `summer.png`  | 3:2   | CÙNG cái cây đó, lá xanh, mặt trời, chữ 夏 (từ 暑い, nóng)          |
| `autumn.png`  | 3:2   | CÙNG cái cây đó, lá đỏ rụng, chữ 秋 (từ 涼しい, mát)                |
| `winter.png`  | 3:2   | CÙNG cái cây đó, trụi lá, tuyết, chữ 冬 (từ 寒い, lạnh)             |
| `tickets.png` | 3:2   | ĐÚNG HAI vé 東京 → 大阪 (từ 切符２枚, 2 vé tàu)                     |
| `candle.png`  | 3:2   | nến vừa tắt, có khói (từ 消えます, tắt)                             |
| `meet.png`    | 3:2   | hai người gặp nhau ở cửa 出口, một người có vali (từ 迎えます, đón) |

## Kanji N4, unit 44: `public/kanji-n4/unit-44/`

| File          | Tỉ lệ | Vẽ gì                                                     |
| ------------- | ----- | --------------------------------------------------------- |
| `patient.png` | 16:9  | người ốm trên giường, nhãn chỉ đúng chỗ: 頭, 髪, 薬       |
| `books.png`   | 16:9  | vật DÀY bên trái, vật MỎNG bên phải (厚い, 薄い)          |
| `ropes.png`   | 16:9  | dây TO bên trái, dây MẢNH bên phải (太い, 細い)           |
| `faces.png`   | 16:9  | mặt KHÓC bên trái, mặt CƯỜI bên phải (泣きます, 笑います) |
| `break.png`   | 3:2   | cái cốc vỡ (từ 割れます, vỡ)                              |
| `western.png` | 3:2   | đĩa bít tết, dao nĩa (từ 洋食, món Tây)                   |
| `quiet.png`   | 3:2   | ngôi nhà ban đêm (từ 静かな夜, buổi tối yên tĩnh)         |

## Kanji N4, unit 45: `public/kanji-n4/unit-45/`

| File         | Tỉ lệ | Vẽ gì                                                         |
| ------------ | ----- | ------------------------------------------------------------- |
| `windy.png`  | 16:9  | gió mạnh, cây cong, bảng 花火大会 và 中止, hai người đứng xem |
| `score.png`  | 3:2   | bài thi ９０点 (từ 点, điểm số)                               |
| `papers.png` | 3:2   | tập tài liệu có chữ 会議 (từ 資料, tài liệu)                  |
| `work.png`   | 3:2   | người làm việc với máy tính (từ 働きます, làm việc)           |
| `pay.png`    | 3:2   | phong bì 給料 và tiền (từ 給料, tiền lương)                   |
| `rent.png`   | 3:2   | tiền và ngôi nhà (từ 家賃, tiền thuê nhà)                     |
| `price.png`  | 3:2   | cà rốt có thẻ giá １８０円 (từ 値段, giá tiền)                |

## Kanji N4, unit 46: `public/kanji-n4/unit-46/`

| File           | Tỉ lệ | Vẽ gì                                                                                                   |
| -------------- | ----- | ------------------------------------------------------------------------------------------------------- |
| `garden.png`   | 16:9  | từ trái sang: quần áo phơi, người nướng thịt, hai người nói chuyện trên ghế, người giao hàng trước cổng |
| `couple.png`   | 3:2   | một nam một nữ, trái tim (từ 彼と彼女, bạn trai và bạn gái)                                             |
| `graduate.png` | 3:2   | người đội mũ tốt nghiệp (từ 卒業します, tốt nghiệp)                                                     |
| `staff.png`    | 3:2   | người mặc đồng phục cầm biển P (từ 係員, người phụ trách)                                               |
| `cause.png`    | 3:2   | kính lúp soi đốm lửa ở nhà cháy (từ 原因, nguyên nhân)                                                  |

## Kanji N4, unit 47: `public/kanji-n4/unit-47/`

| File             | Tỉ lệ | Vẽ gì                                                |
| ---------------- | ----- | ---------------------------------------------------- |
| `festival.png`   | 16:9  | lễ hội ban đêm, đèn lồng 祭, quầy たこ焼き, pháo hoa |
| `experiment.png` | 3:2   | bình và ống thí nghiệm (từ 実験, thí nghiệm)         |
| `garden.png`     | 3:2   | vườn có cây, hoa, ao (từ 庭, vườn)                   |
| `magazine.png`   | 3:2   | tạp chí bìa 料理 (từ 雑誌, tạp chí)                  |
| `typhoon.png`    | 3:2   | bão xoáy, mưa (từ 台風, bão)                         |
| `police.png`     | 3:2   | bốt cảnh sát biển 交番 (từ 交番, bốt cảnh sát)       |
| `scary.png`      | 3:2   | người sợ con ma (từ 怖い, sợ)                        |

## Kanji N4, unit 48: `public/kanji-n4/unit-48/`

| File            | Tỉ lệ | Vẽ gì                                                |
| --------------- | ----- | ---------------------------------------------------- |
| `preparing.png` | 4:3   | quán ăn có biển 準備中, đèn tắt, người khuân đồ      |
| `open.png`      | 4:3   | CÙNG quán đó có biển 営業中, đèn sáng, có khách      |
| `milk.png`      | 3:2   | hộp sữa có chữ 牛乳 và cái cốc (từ 牛乳, sữa bò)     |
| `judo.png`      | 3:2   | hai người đấu judo (từ 柔道, judo)                   |
| `busy.png`      | 3:2   | người ngồi giữa chồng giấy, đồng hồ (từ 忙しい, bận) |

## Kanji N4, unit 49: `public/kanji-n4/unit-49/`

| File        | Tỉ lệ | Vẽ gì                                                                           |
| ----------- | ----- | ------------------------------------------------------------------------------- |
| `inn.png`   | 16:9  | quầy lễ tân 旅館: nhân viên mặc kimono nói 鈴木様, khách có vali nói 泊まります |
| `tired.png` | 3:2   | người mệt ngồi trên ghế dài (từ 疲れます, mệt)                                  |
| `move.png`  | 3:2   | xe tải chở đồ (từ 引っ越し, chuyển nhà)                                         |
| `pass.png`  | 3:2   | người giơ tay trước bảng 合格 (từ 合格, thi đỗ)                                 |

## Kanji N4, unit 50: `public/kanji-n4/unit-50/`

| File          | Tỉ lệ | Vẽ gì                                                                                     |
| ------------- | ----- | ----------------------------------------------------------------------------------------- |
| `visit.png`   | 16:9  | nhà thầy giáo giữa đồi núi (nhãn 自然), khách cầm quà nói 鈴木と申します, thầy đứng ở cửa |
| `wedding.png` | 3:2   | cô dâu và chú rể (từ 結婚式, lễ cưới)                                                     |
| `guide.png`   | 3:2   | người cầm cờ dẫn hai người (từ 案内, hướng dẫn)                                           |
| `win.png`     | 3:2   | người giơ cúp trên bục số 1 (từ 優勝, vô địch)                                            |
