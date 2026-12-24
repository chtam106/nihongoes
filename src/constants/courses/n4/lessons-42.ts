import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 42 (〜ために, 〜のに, quantifier は/も, 〜によって). */
export const n4Lesson42: Lesson = {
  id: 'lesson-42',
  number: 42,
  title: { vi: 'Tôi tiết kiệm tiền để đi du lịch' },
  focus: {
    vi: 'Nói mục đích với 〜ために, mô tả công dụng/phù hợp với 〜のに, nhấn mức lượng với は/も, và chỉ tác nhân bị động với 〜によって.'
  },
  vocab: [
    {
      word: '{包|つつ}みます',
      partOfSpeech: 'verb',
      meaning: { vi: 'gói' }
    },
    {
      word: '{沸|わ}かします',
      partOfSpeech: 'verb',
      meaning: { vi: 'đun sôi' }
    },
    {
      word: '{混|ま}ぜます',
      partOfSpeech: 'verb',
      meaning: { vi: 'trộn' }
    },
    {
      word: '{計|けい}{算|さん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tính, tính toán' }
    },
    {
      word: '{並|なら}びます',
      partOfSpeech: 'verb',
      meaning: { vi: 'xếp hàng' }
    },
    {
      word: '{丈|じょう}{夫|ぶ} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'chắc chắn' }
    },
    {
      word: 'アパート',
      partOfSpeech: 'noun',
      meaning: { vi: 'apartment - phòng trọ' }
    },
    {
      word: '{弁|べん}{護|ご}{士|し}',
      partOfSpeech: 'noun',
      meaning: { vi: 'luật sư' }
    },
    {
      word: '{音|おん}{楽|がく}{家|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhạc sĩ, người hoạt động trong lĩnh vực âm nhạc' }
    },
    {
      word: '{子|こ}どもたち',
      partOfSpeech: 'noun',
      meaning: { vi: 'những đứa trẻ, bọn trẻ' }
    },
    {
      word: '{自|し}{然|ぜん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thiên nhiên, tự nhiên' }
    },
    {
      word: '{教|きょう}{育|いく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giáo dục' }
    },
    {
      word: '{文|ぶん}{化|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'văn hóa' }
    },
    {
      word: '{社|しゃ}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'xã hội' }
    },
    {
      word: '{政|せい}{治|じ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chính trị' }
    },
    {
      word: '{法|ほう}{律|りつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'pháp luật' }
    },
    {
      word: '{戦|せん}{争|そう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chiến tranh' }
    },
    {
      word: '{平|へい}{和|わ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hòa bình' }
    },
    {
      word: '{目|もく}{的|てき}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mục đích' }
    },
    {
      word: '{論|ろん}{文|ぶん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'luận văn' }
    },
    {
      word: '{楽|たの}しみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'niềm vui' }
    },
    {
      word: 'ミキサー',
      partOfSpeech: 'noun',
      meaning: { vi: 'mixer - máy xay' }
    },
    {
      word: 'やかん',
      partOfSpeech: 'noun',
      meaning: { vi: 'ấm đun nước' }
    },
    {
      word: 'ふた',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái nắp, nắp đậy' }
    },
    {
      word: '{栓|せん}{抜|ぬ}き',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái bật nắp chai' }
    },
    {
      word: '{缶|かん}{切|き}り',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái mở nắp hộp' }
    },
    {
      word: '{缶|かん}{詰|づめ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồ hộp, thực phẩm đóng hộp' }
    },
    {
      word: 'のし{袋|ぶくろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phong bì dùng để bỏ tiền mừng' }
    },
    {
      word: 'ふろしき',
      partOfSpeech: 'noun',
      meaning: { vi: 'khăn vuông để gói đồ kiểu Nhật' }
    },
    {
      word: 'そろばん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bàn tính' }
    },
    {
      word: '{体|たい}{温|おん}{計|けい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhiệt kế' }
    },
    {
      word: '{材|ざい}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nguyên liệu' }
    },
    {
      word: 'ある～',
      partOfSpeech: 'determiner',
      meaning: { vi: 'một ~ nọ' }
    },
    {
      word: '{一|いっ}{生|しょう}{懸|けん}{命|めい}',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'chăm chỉ, gắng hết sức' }
    },
    {
      word: 'なぜ',
      partOfSpeech: 'adverb',
      meaning: { vi: 'tại sao' }
    },
    {
      word: 'どのくらい',
      partOfSpeech: 'adverb',
      meaning: { vi: 'bao nhiêu' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'có [thưởng]' }
    },
    {
      word: '{半|はん}{分|ぶん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'một nửa' }
    },
    {
      word: 'ローン',
      partOfSpeech: 'noun',
      meaning: { vi: 'loan - khoản vay ngân hàng' }
    },
    {
      word: 'カップめん',
      partOfSpeech: 'noun',
      meaning: { vi: 'mì ly (mì ăn liền để ở trong ly dùng một lần)' }
    },
    {
      word: '{世|せ}{界|かい}{初|はつ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'đầu tiên trên thế giới' }
    },
    {
      word: '～によって',
      partOfSpeech: 'particle',
      meaning: { vi: 'bởi ~' }
    },
    {
      word: 'どんぶり',
      partOfSpeech: 'noun',
      meaning: { vi: 'bát tô lớn' }
    },
    {
      word: 'めん',
      partOfSpeech: 'noun',
      meaning: { vi: 'mì sợi' }
    },
    {
      word: '{広|ひろ}めます',
      partOfSpeech: 'verb',
      meaning: { vi: 'phổ cập, nhân rộng, mở rộng' }
    },
    {
      word: '{市|し}{場|じょう}{調|ちょう}{査|さ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'điều tra thị trường' }
    },
    {
      word: '{割|わ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'bẻ ra, chia nhỏ ra' }
    },
    {
      word: '{注|そそ}ぎます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổ vào' }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson42-bonus',
      title: { vi: 'Anh sẽ dùng tiền thưởng vào việc gì?' },
      speakers: [
        { id: 'suzuki', name: '鈴木', gender: 'male' },
        { id: 'hayashi', name: '林', gender: 'female' },
        { id: 'ogawa', name: '小川', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'suzuki',
          ja: '{林|はやし}さん、ボーナスは いつ {出|で}ますか。',
          meaning: { vi: 'Chị Hayashi ơi, bao giờ thì chị có tiền thưởng?' }
        },
        {
          speakerId: 'hayashi',
          ja: '{来|らい}{週|しゅう}です。{鈴|すず}{木|き}さんの {会|かい}{社|しゃ}は どうですか。',
          meaning: { vi: 'Tuần sau. Còn công ty của anh Suzuki thì thế nào?' }
        },
        {
          speakerId: 'suzuki',
          ja: '{明日|あした}です。{楽|たの}しみですね。',
          meaning: { vi: 'Ngày mai. Mong phết nhỉ.' }
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですね。{鈴|すず}{木|き}さんは {何|なに}に {使|つか}いますか。',
          meaning: { vi: 'Vâng. Thế anh Suzuki sẽ dùng vào việc gì?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'まず {自|じ}{転|てん}{車|しゃ}を {買|か}います。それから {旅|りょ}{行|こう}に {行|い}きます……。',
          meaning: { vi: 'Trước hết tôi sẽ mua một chiếc xe đạp, sau đó sẽ đi du lịch...' }
        },
        {
          speakerId: 'ogawa',
          ja: '{貯|ちょ}{金|きん}しないんですか。',
          meaning: { vi: 'Anh không để dành tiền à?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'あまり {貯|ちょ}{金|きん}の ことは {考|かんが}えません。',
          meaning: { vi: 'Tôi ít khi nghĩ tới chuyện để dành.' }
        },
        {
          speakerId: 'hayashi',
          ja: '{私|わたし}は {半|はん}{分|ぶん} {貯|ちょ}{金|きん}する つもりです。',
          meaning: { vi: 'Tôi thì định sẽ để dành một nửa.' }
        },
        {
          speakerId: 'suzuki',
          ja: 'えっ、{半|はん}{分|ぶん}も {貯|ちょ}{金|きん}するんですか。',
          meaning: { vi: 'Hả..., chị để dành đến một nửa luôn á?' }
        },
        {
          speakerId: 'hayashi',
          ja: 'はい。いつか イギリスに {留|りゅう}{学|がく}する ためにです。',
          meaning: { vi: 'Vâng, vì tôi đang định lúc nào đó sẽ đi du học ở Anh.' }
        },
        {
          speakerId: 'ogawa',
          ja: '{独|どく}{身|しん}は いいですね。{全|ぜん}{部|ぶ} {自|じ}{分|ぶん}の ために {使|つか}えますね。',
          meaning: { vi: 'Ồ, người độc thân sướng nhỉ. Có thể dùng tất cả tiền cho bản thân mình.' }
        },
        {
          speakerId: 'ogawa',
          ja: '{私|わたし}は {住|じゅう}{宅|たく}ローンを {払|はら}って、{子|こ}どもの {教|きょう}{育|いく}{費|ひ}も {貯|ちょ}{金|きん}しなければ なりません。ほとんど {残|のこ}りませんよ。',
          meaning: {
            vi: 'Tôi thì phải trả tiền trả góp mua nhà, rồi phải để dành tiền chi phí cho việc học hành của con, hầu như chẳng còn lại tí nào cả.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dict / N の ＋ ために、～',
      flashcardSentences: [
        {
          ja: '{家|いえ}を {買|か}う ために、{貯|ちょ}{金|きん}して います。',
          meaning: { vi: 'Tôi đang tiết kiệm tiền để mua nhà. (mục đích là một hành động chủ ý)' }
        },
        {
          ja: '{家|か}{族|ぞく}の ために、{毎|まい}{日|にち} {働|はたら}いて います。',
          meaning: { vi: 'Tôi làm việc mỗi ngày vì gia đình.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {自|じ}{分|ぶん}の {店|みせ}を {持|も}つ ',
          answer: 'ために',
          after: '、{貯|ちょ}{金|きん}しています。',
          distractors: ['ように', 'のに', 'ので'],
          meaning: { vi: 'Tôi đang tiết kiệm tiền để có cửa hàng riêng. (mục đích có chủ ý)' }
        },
        {
          before: '{引|ひ}っ{越|こ}し',
          answer: 'の',
          after: ' ために、{車|くるま}を {借|か}ります。',
          distractors: ['な', 'に', 'する'],
          meaning: { vi: 'Tôi thuê xe để chuyển nhà.' }
        },
        {
          before: '{弁|べん}{護|ご}{士|し}に ',
          answer: 'なる',
          after: ' ために、{法|ほう}{律|りつ}を {勉|べん}{強|きょう}しています。',
          distractors: ['なれる', 'なった', 'なり'],
          meaning: { vi: 'Tôi đang học luật để trở thành luật sư.' }
        }
      ],
      highlights: ['ために'],
      title: { vi: 'Mục đích (〜ために)' },
      explanation: {
        vi: 'Thể từ điển hoặc N+の + ために biểu thị mục đích: "để ~", "vì ~". N+のために còn có nghĩa "vì lợi ích của N". Khác với 〜ように (Bài 36): ために đứng sau động từ có chủ ý, còn ように đứng sau động từ không chủ ý hoặc thể khả năng.'
      },

      examples: [
        {
          ja: '{私|わたし}は {自|じ}{分|ぶん}の {店|みせ}を {持|も}つ ために、{貯|ちょ}{金|きん}しています。',
          meaning: { vi: 'Tôi để dành tiền để mở cửa hàng riêng của mình.' }
        },
        {
          ja: '{引|ひ}っ{越|こ}しの ために、{車|くるま}を {借|か}ります。',
          meaning: { vi: 'Tôi mượn ô-tô để chuyển nhà.' }
        },
        {
          ja: '{健|けん}{康|こう}の ために、{毎|まい}{朝|あさ} {走|はし}って います。',
          meaning: { vi: 'Tôi chạy hàng sáng vì sức khỏe.' }
        },
        {
          ja: '{家|か}{族|ぞく}の ために、うちを {建|た}てます。',
          meaning: { vi: 'Tôi xây nhà cho gia đình.' }
        },
        {
          ja: '{弁|べん}{護|ご}{士|し}に なる ために、{法|ほう}{律|りつ}を {勉|べん}{強|きょう}しています。',
          meaning: { vi: 'Tôi học luật để trở thành luật sư.' }
        }
      ]
    },
    {
      pattern: 'V-dict の / N ＋ に ～',
      flashcardSentences: [
        {
          ja: 'この {本|ほん}は {漢|かん}{字|じ}を {覚|おぼ}えるのに {便|べん}{利|り}です。',
          meaning: { vi: 'Cuốn sách này rất tiện để nhớ chữ kanji.' }
        },
        {
          ja: 'この {部|へ}{屋|や}は {会|かい}{議|ぎ}に {使|つか}います。',
          meaning: { vi: 'Căn phòng này dùng để họp.' }
        }
      ],
      clozes: [
        {
          before: 'この はさみは {花|はな}を {切|き}る',
          answer: 'のに',
          after: ' {使|つか}います。',
          distractors: ['ので', 'のは', 'ように'],
          meaning: { vi: 'Cái kéo này dùng để cắt hoa.' }
        },
        {
          before: 'この かばんは {大|おお}きくて、{旅|りょ}{行|こう}',
          answer: 'に',
          after: ' {便|べん}{利|り}です。',
          distractors: ['で', 'のに', 'を'],
          meaning: { vi: 'Cái túi này to nên tiện cho việc đi du lịch.' }
        },
        {
          before: '{電|でん}{話|わ}{番|ばん}{号|ごう}を {調|しら}べる',
          answer: 'のに',
          after: ' {時|じ}{間|かん}が かかりました。',
          distractors: ['ので', 'のは', 'から'],
          meaning: { vi: 'Tôi mất nhiều thời gian để tra số điện thoại.' }
        }
      ],
      highlights: ['に'],
      title: { vi: 'Công dụng hoặc phù hợp (〜のに / N に)' },
      explanation: {
        vi: 'V-thể từ điển + の hoặc danh từ + に chỉ mục đích sử dụng hoặc sự phù hợp. Vị ngữ hay gặp: {使|つか}います, いいです, {便|べん}{利|り}です, {役|やく}に{立|た}ちます, {時|じ}{間|かん}/お{金|かね}が かかります, {適|てき}しています.'
      },

      examples: [
        {
          ja: 'この はさみは {花|はな}を {切|き}るのに {使|つか}います。',
          meaning: { vi: 'Cái kéo này dùng để cắt hoa.' }
        },
        {
          ja: 'この かばんは {大|おお}きくて、{旅|りょ}{行|こう}に {便|べん}{利|り}です。',
          meaning: { vi: 'Cái túi này to nên rất tiện cho du lịch.' }
        },
        {
          ja: 'この {靴|くつ}は {山|やま}を {歩|ある}くのに {適|てき}しています。',
          meaning: { vi: 'Đôi giày này thích hợp cho đi bộ trên núi.' }
        },
        {
          ja: '{電|でん}{話|わ}{番|ばん}{号|ごう}を {調|しら}べるのに {時|じ}{間|かん}が かかりました。',
          meaning: { vi: 'Tôi đã mất thời gian để tìm số điện thoại.' }
        }
      ]
    },
    {
      pattern: 'Quantifier ＋ は / も',
      flashcardSentences: [
        {
          ja: '{駅|えき}まで {歩|ある}いて 30{分|ぷん}は かかります。',
          meaning: { vi: 'Đi bộ đến ga mất ít nhất 30 phút.' }
        },
        {
          ja: 'その かばんは 20{万|まん}{円|えん}も しました。',
          meaning: { vi: 'Cái cặp đó giá tận 200.000 yên.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は ボーナスの {半|はん}{分|ぶん}',
          answer: 'は',
          after: ' {貯|ちょ}{金|きん}する つもりです。',
          distractors: ['も', 'が', 'を'],
          meaning: { vi: 'Tôi định để dành ít nhất một nửa tiền thưởng. (mức tối thiểu)' }
        },
        {
          before: 'えっ、{半|はん}{分|ぶん}',
          answer: 'も',
          after: ' {貯|ちょ}{金|きん}するんですか。',
          distractors: ['は', 'が', 'を'],
          meaning: { vi: 'Hả, bạn để dành những một nửa cơ à? (ngạc nhiên vì nhiều)' }
        },
        {
          before: 'この {仕|し}{事|ごと}は {少|すく}なくても 1{週|しゅう}{間|かん}',
          answer: 'は',
          after: ' かかります。',
          distractors: ['も', 'が', 'を'],
          meaning: { vi: 'Công việc này ít nhất cũng mất 1 tuần.' }
        }
      ],
      highlights: ['は', 'も'],
      title: { vi: 'Nhấn mức lượng (は / も)' },
      explanation: {
        vi: 'Sau lượng từ, は nêu mức tối thiểu: {半|はん}{分|ぶん}は {貯|ちょ}{金|きん}する (để dành ít nhất một nửa). も cho thấy người nói thấy con số lớn: {半|はん}{分|ぶん}も {貯|ちょ}{金|きん}する (để dành tới tận một nửa).'
      },

      examples: [
        {
          ja: '{私|わたし}は ボーナスの {半|はん}{分|ぶん}は {貯|ちょ}{金|きん}する つもりです。',
          meaning: { vi: 'Tôi định tiết kiệm ít nhất một nửa tiền thưởng.' }
        },
        {
          ja: '……えっ、{半|はん}{分|ぶん}も {貯|ちょ}{金|きん}するんですか。',
          meaning: { vi: '...Ôi, anh/chị để tiết kiệm một nửa luôn á?' }
        }
      ]
    },
    {
      pattern: 'N ＋ によって',
      flashcardSentences: [
        {
          ja: 'この {絵|え}は ピカソによって {描|えが}かれました。',
          meaning: { vi: 'Bức tranh này do Picasso vẽ.' }
        }
      ],
      clozes: [
        {
          before: 'チキンラーメンは 1958{年|ねん}に {安|あん}{藤|どう}{百|もも}{福|ふく}',
          answer: 'によって',
          after: ' {発|はつ}{明|めい}されました。',
          distractors: ['に', 'から', 'で'],
          meaning: { vi: 'Mì gà ăn liền được Ando Momofuku phát minh năm 1958.' }
        },
        {
          before:
            '「{源|げん}{氏|じ}{物|もの}{語|がたり}」は {紫|むらさき}{式|しき}{部|ぶ}によって ',
          answer: '{書|か}かれました',
          after: '。',
          distractors: ['{書|か}きました', '{書|か}けました', '{書|か}かせました'],
          meaning: { vi: 'Truyện Genji do Murasaki Shikibu viết.' }
        },
        {
          before: '{電|でん}{話|わ}は ベル',
          answer: 'によって',
          after: ' {発|はつ}{明|めい}されました。',
          distractors: ['に', 'から', 'で'],
          meaning: { vi: 'Điện thoại được Bell phát minh.' }
        }
      ],
      highlights: ['によって'],
      title: { vi: 'Tác nhân bị động sáng tạo (〜によって)' },
      explanation: {
        vi: 'Với động từ bị động biểu thị sáng tạo/phát minh ({書|か}きます, {発|はつ}{明|めい}します, {発|はっ}{見|けん}します, v.v.), tác nhân dùng によって thay cho に.'
      },

      examples: [
        {
          ja: 'チキンラーメンは 1958{年|ねん}に {安|あん}{藤|どう}{百|もも}{福|ふく}によって {発|はつ}{明|めい}されました。',
          meaning: { vi: 'Ramen vị gà được Ando Momofuku sáng chế ra vào năm 1958.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson42-cup-noodles',
      title: { vi: 'Sự ra đời của mì cốc' },
      titleJa: 'カップめんの {発|はつ}{明|めい}',

      lines: [
        {
          ja: 'カップめんは 1971{年|ねん}に {安|あん}{藤|どう}{百|もも}{福|ふく}によって {発|はつ}{明|めい}されました。',
          meaning: { vi: 'Mì cốc được Ando Momofuku phát minh vào năm 1971.' }
        },
        {
          ja: '{安|あん}{藤|どう}さんは {忙|いそが}しい {人|ひと}でも {簡|かん}{単|たん}に {食|た}べられる ラーメンを {作|つく}る ために、{研|けん}{究|きゅう}を {続|つづ}けました。',
          meaning: {
            vi: 'Ông Ando đã miệt mài nghiên cứu để làm ra loại mì mà ngay cả người bận rộn cũng ăn được dễ dàng.'
          }
        },
        {
          ja: 'カップめんを {作|つく}るのに、なべも {皿|さら}も {要|い}りません。',
          meaning: { vi: 'Để làm mì cốc thì không cần nồi cũng không cần đĩa.' }
        },
        {
          ja: 'お{湯|ゆ}を {入|い}れて、3{分|ぷん} {待|ま}つ だけです。',
          meaning: { vi: 'Chỉ cần đổ nước sôi vào và đợi 3 phút.' }
        },
        {
          ja: '{今|いま}では {世|せ}{界|かい}{中|じゅう}の {人|ひと}が {食|た}べています。',
          meaning: { vi: 'Ngày nay người khắp thế giới đều ăn mì cốc.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Mì cốc được ai phát minh?' },
          ja: 'カップめんは だれによって {発|はつ}{明|めい}されましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Ando Momofuku' },
              ja: '{安|あん}{藤|どう}{百|もも}{福|ふく}'
            },
            {
              id: 'b',
              label: { vi: 'Yamanaka Shinya' },
              ja: '{山|やま}{中|なか}{伸|しん}{弥|や}'
            },
            {
              id: 'c',
              label: { vi: 'Một thầy dạy nấu ăn' },
              ja: '{料|りょう}{理|り}の {先|せん}{生|せい}'
            },
            {
              id: 'd',
              label: { vi: 'Một quản lý nhà hàng' },
              ja: 'レストランの {店|てん}{長|ちょう}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Để làm mì cốc cần gì?' },
          ja: 'カップめんを {作|つく}るのに {何|なに}が {要|い}りますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Nước sôi' },
              ja: 'お{湯|ゆ}'
            },
            {
              id: 'b',
              label: { vi: 'Nồi' },
              ja: 'なべ'
            },
            {
              id: 'c',
              label: { vi: 'Đĩa' },
              ja: '{皿|さら}'
            },
            {
              id: 'd',
              label: { vi: 'Lò vi sóng' },
              ja: '{電|でん}{子|し}レンジ'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Đồ dùng văn phòng và dụng cụ' },
      includeInQuiz: false,
      items: [
        {
          word: 'ホッチキス',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái bấm ghim' }
        },
        {
          word: 'クリップ',
          partOfSpeech: 'noun',
          meaning: { vi: 'clip - cái kẹp' }
        },
        {
          word: '{画|が}{鋲|びょう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái đinh bấm, đinh mũ' }
        },
        {
          word: 'カッター',
          partOfSpeech: 'noun',
          meaning: { vi: 'cutter - cái dao rọc' }
        },
        {
          word: 'はさみ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái kéo, cây kéo' }
        },
        {
          word: 'セロテープ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cellophane tape - băng dính trong suốt' }
        },
        {
          word: 'のり',
          partOfSpeech: 'noun',
          meaning: { vi: 'hồ dán' }
        },
        {
          word: '{鉛|えん}{筆|ぴつ}{削|けず}り',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái gọt bút chì' }
        },
        {
          word: 'ファイル',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái kẹp tài liệu (file)' }
        },
        {
          word: '{消|け}しゴム',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái tẩy (bằng cao su)' }
        },
        {
          word: 'パンチ',
          partOfSpeech: 'noun',
          meaning: { vi: 'punch - cái bấm lỗ' }
        },
        {
          word: '{電|でん}{卓|たく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'máy tính bỏ túi' }
        },
        {
          word: '{定|じょう}{規|ぎ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái thước' }
        },
        {
          word: 'のこぎり',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái cưa' }
        },
        {
          word: '{金|かな}づち',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái búa (bằng kim loại)' }
        },
        {
          word: 'ペンチ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái kìm' }
        },
        {
          word: 'ドライバー',
          partOfSpeech: 'noun',
          meaning: { vi: 'driver - cái tua-vít, tuốc-nơ-vít' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{国|こく}{連|れん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Liên Hợp Quốc' }
        },
        {
          word: 'ベートーベン',
          partOfSpeech: 'noun',
          meaning: { vi: 'Beethoven, nhà soạn nhạc người Đức (1770 - 1827)' }
        },
        {
          word: '{安|あん}{藤|どう} {百|もも}{福|ふく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Nhà kinh doanh, nhà phát minh người Nhật (1910 - 2007)' }
        }
      ]
    }
  ]
};
