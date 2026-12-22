import type { MockSpeaker, MockTest } from '@/types/mock-test.ts';

const SPEAKERS: MockSpeaker[] = [
  { id: 'm', gender: 'male' },
  { id: 'f', gender: 'female' }
];

const CHOOSE_ONE = '１・２・３・４から いちばん いい ものを ひとつ えらんで ください。';

/** N5 mock test 1, written by hand to the official N5 layout (question types and counts). */
export const n5MockTest1: MockTest = {
  id: 'test-1',
  title: { en: 'N5 mock test 1', vi: 'Đề thi thử N5 số 1' },
  intro: {
    en: 'Taken like the real JLPT: three timed papers, and you see your score and whether you passed only after you hand them in.',
    vi: 'Làm như kỳ thi JLPT thật: ba phần thi có giờ riêng, nộp bài xong mới biết điểm và đỗ hay trượt.'
  },
  sections: [
    {
      id: 'vocabulary',
      title: { en: 'Language knowledge (vocabulary)', vi: 'Kiến thức ngôn ngữ (chữ - từ vựng)' },
      titleJa: 'げんごちしき（もじ・ごい）',
      minutes: 20,
      score: 'languageReading',
      mondai: [
        {
          id: 'v1',
          kind: 'kanjiReading',
          instruction: 'もんだい１　＿＿の ことばは ひらがなで どう かきますか。' + CHOOSE_ONE,
          questions: [
            {
              id: 'v1-1',
              prompt: '[[毎朝]] パンを たべます。',
              choices: ['まいあさ', 'まいさ', 'めいあさ', 'まいちょう'],
              answer: 0,
              explanation: {
                en: '毎朝 is read まいあさ (every morning): 毎 まい + 朝 あさ.',
                vi: '毎朝 đọc là まいあさ (mỗi sáng): 毎 まい + 朝 あさ.'
              }
            },
            {
              id: 'v1-2',
              prompt: 'この [[山]]は たかいです。',
              choices: ['さん', 'やま', 'せん', 'やね'],
              answer: 1,
              explanation: {
                en: 'On its own 山 is read やま (mountain). さん is its on reading, used in names like 富士山.',
                vi: '山 đứng một mình đọc là やま (núi). さん là âm On, dùng trong tên núi như 富士山.'
              }
            },
            {
              id: 'v1-3',
              prompt: 'こどもが [[外]]で あそんで います。',
              choices: ['なか', 'うち', 'そと', 'がい'],
              answer: 2,
              explanation: {
                en: '外 on its own is read そと (outside).',
                vi: '外 đứng một mình đọc là そと (bên ngoài).'
              }
            },
            {
              id: 'v1-4',
              prompt: 'えきまで [[歩いて]] いきます。',
              choices: ['はしって', 'あるいて', 'あゆいて', 'ほいて'],
              answer: 1,
              explanation: {
                en: '歩いて is the て form of 歩く あるく (to walk). はしって is 走って (to run).',
                vi: '歩いて là thể て của 歩く あるく (đi bộ). はしって là 走って (chạy).'
              }
            },
            {
              id: 'v1-5',
              prompt: 'きょうは [[天気]]が いいです。',
              choices: ['でんき', 'てんぎ', 'てんき', 'てっき'],
              answer: 2,
              explanation: {
                en: '天気 is read てんき (weather). でんき is 電気 (electricity, a light).',
                vi: '天気 đọc là てんき (thời tiết). でんき là 電気 (điện, đèn điện).'
              }
            },
            {
              id: 'v1-6',
              prompt: '[[来週]] にほんへ いきます。',
              choices: ['らいしょう', 'きしゅう', 'らいしゅ', 'らいしゅう'],
              answer: 3,
              explanation: {
                en: '来週 is read らいしゅう (next week), with a long う at the end.',
                vi: '来週 đọc là らいしゅう (tuần sau), cuối có trường âm う.'
              }
            },
            {
              id: 'v1-7',
              prompt: 'この みせの パンは [[安い]]です。',
              choices: ['やすい', 'あんい', 'やさい', 'やずい'],
              answer: 0,
              explanation: {
                en: '安い is read やすい (cheap). やさい is 野菜 (vegetables).',
                vi: '安い đọc là やすい (rẻ). やさい là 野菜 (rau).'
              }
            }
          ]
        },
        {
          id: 'v2',
          kind: 'orthography',
          instruction: 'もんだい２　＿＿の ことばは どう かきますか。' + CHOOSE_ONE,
          questions: [
            {
              id: 'v2-1',
              prompt: '[[みみ]]が いたいです。',
              choices: ['目', '耳', '口', '手'],
              answer: 1,
              explanation: {
                en: 'みみ (ear) is 耳. 目 is め (eye), 口 is くち (mouth), 手 is て (hand).',
                vi: 'みみ (tai) viết là 耳. 目 là め (mắt), 口 là くち (miệng), 手 là て (tay).'
              }
            },
            {
              id: 'v2-2',
              prompt: '[[でんしゃ]]で がっこうへ いきます。',
              choices: ['雷車', '電単', '電車', '雪車'],
              answer: 2,
              explanation: {
                en: 'でんしゃ (train) is 電車. The other choices swap in look-alike kanji (雷, 単, 雪).',
                vi: 'でんしゃ (tàu điện) viết là 電車. Các lựa chọn khác thay bằng chữ trông giống (雷, 単, 雪).'
              }
            },
            {
              id: 'v2-3',
              prompt: 'あしたは にほんごの [[てすと]]です。',
              choices: ['テヌト', 'デスト', 'ナスト', 'テスト'],
              answer: 3,
              explanation: {
                en: 'てすと (test) is written テスト. ヌ and ス, テ and デ, ナ and テ look alike.',
                vi: 'てすと (bài kiểm tra) viết là テスト. ヌ và ス, テ và デ, ナ và テ trông giống nhau.'
              }
            },
            {
              id: 'v2-4',
              prompt: '[[ともだち]]と えいがを みます。',
              choices: ['友達', '有達', '友違', '反達'],
              answer: 0,
              explanation: {
                en: 'ともだち (friend) is 友達. 有, 違 and 反 only look like 友 and 達.',
                vi: 'ともだち (bạn bè) viết là 友達. 有, 違 và 反 chỉ trông giống 友 và 達.'
              }
            },
            {
              id: 'v2-5',
              prompt: 'はこの [[なか]]に なにが ありますか。',
              choices: ['申', '中', '史', '内'],
              answer: 1,
              explanation: {
                en: 'なか (inside) is 中. 内 also means inside but is not read なか at N5.',
                vi: 'なか (bên trong) viết là 中. 内 cũng có nghĩa bên trong nhưng ở N5 không đọc là なか.'
              }
            }
          ]
        },
        {
          id: 'v3',
          kind: 'contextualVocab',
          instruction: 'もんだい３　（　　）に なにを いれますか。' + CHOOSE_ONE,
          questions: [
            {
              id: 'v3-1',
              prompt: 'わたしは まいばん おふろに （　　）。',
              choices: ['あびます', 'はいります', 'のります', 'つけます'],
              answer: 1,
              explanation: {
                en: 'Take a bath is おふろに はいります. あびます goes with シャワーを (take a shower).',
                vi: 'Tắm bồn là おふろに はいります. あびます đi với シャワーを (tắm vòi sen).'
              }
            },
            {
              id: 'v3-2',
              prompt: 'さむいですから、まどを （　　） ください。',
              choices: ['あけて', 'つけて', 'しめて', 'けして'],
              answer: 2,
              explanation: {
                en: 'It is cold, so close (しめて) the window. あけて is open.',
                vi: 'Trời lạnh nên hãy đóng (しめて) cửa sổ. あけて là mở.'
              }
            },
            {
              id: 'v3-3',
              prompt: 'ともだちに ほんを （　　）。あしたまでに かえします。',
              choices: ['かしました', 'かりました', 'あげました', 'うりました'],
              answer: 1,
              explanation: {
                en: 'I return it by tomorrow, so I borrowed (かりました) it. かしました is lent.',
                vi: 'Mai phải trả nên là đã mượn (かりました). かしました là cho mượn.'
              }
            },
            {
              id: 'v3-4',
              prompt: 'きのうは あたまが いたかったので、（　　）を のみました。',
              choices: ['びょういん', 'いしゃ', 'くすり', 'びょうき'],
              answer: 2,
              explanation: {
                en: 'You drink (のみます) medicine: くすりを のみます.',
                vi: 'Uống thuốc là くすりを のみます.'
              }
            },
            {
              id: 'v3-5',
              prompt: 'わたしの へやは （　　）です。ひろくないです。',
              choices: ['あかるい', 'きれい', 'しずか', 'せまい'],
              answer: 3,
              explanation: {
                en: 'Not spacious (ひろくない) means small: せまい.',
                vi: 'Không rộng (ひろくない) tức là chật: せまい.'
              }
            },
            {
              id: 'v3-6',
              prompt: 'あめが （　　） いますから、かさを もって いきましょう。',
              choices: ['ふいて', 'ふって', 'はれて', 'ないて'],
              answer: 1,
              explanation: {
                en: 'Rain falls: あめが ふります, so ふって います. ふいて is for wind (かぜが ふきます).',
                vi: 'Mưa rơi là あめが ふります, nên dùng ふって います. ふいて dùng cho gió (かぜが ふきます).'
              }
            }
          ]
        },
        {
          id: 'v4',
          kind: 'paraphrase',
          instruction:
            'もんだい４　＿＿の ぶんと だいたい おなじ いみの ぶんが あります。' + CHOOSE_ONE,
          questions: [
            {
              id: 'v4-1',
              prompt: '[[おととい びょういんへ いきました。]]',
              choices: [
                'きのう びょういんへ いきました。',
                'みっか まえに びょういんへ いきました。',
                'ふつか まえに びょういんへ いきました。',
                'あした びょういんへ いきます。'
              ],
              answer: 2,
              explanation: {
                en: 'おととい is the day before yesterday, two days ago: ふつか まえ.',
                vi: 'おととい là hôm kia, tức hai ngày trước: ふつか まえ.'
              }
            },
            {
              id: 'v4-2',
              prompt: '[[この へやは くらいです。]]',
              choices: [
                'この へやは あかるくないです。',
                'この へやは あかるいです。',
                'この へやは ひろくないです。',
                'この へやは せまくないです。'
              ],
              answer: 0,
              explanation: {
                en: 'くらい (dark) is the opposite of あかるい (bright), so dark means not bright.',
                vi: 'くらい (tối) trái nghĩa với あかるい (sáng), nên tối tức là không sáng.'
              }
            },
            {
              id: 'v4-3',
              prompt: '[[ちちは がっこうで にほんごを おしえて います。]]',
              choices: [
                'ちちは いしゃです。',
                'ちちは がくせいです。',
                'ちちは かいしゃいんです。',
                'ちちは せんせいです。'
              ],
              answer: 3,
              explanation: {
                en: 'Someone who teaches at a school is a teacher: せんせい.',
                vi: 'Người dạy ở trường là giáo viên: せんせい.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'grammar-reading',
      title: {
        en: 'Language knowledge (grammar) and reading',
        vi: 'Kiến thức ngôn ngữ (ngữ pháp) - Đọc hiểu'
      },
      titleJa: 'げんごちしき（ぶんぽう）・どっかい',
      minutes: 40,
      score: 'languageReading',
      mondai: [
        {
          id: 'g1',
          kind: 'grammarForm',
          instruction: 'もんだい１　（　　）に なにを いれますか。' + CHOOSE_ONE,
          questions: [
            {
              id: 'g1-1',
              prompt: 'わたしは まいあさ ７じ（　　） おきます。',
              choices: ['で', 'に', 'を', 'が'],
              answer: 1,
              explanation: {
                en: 'A clock time takes に: ７じに おきます (I get up at 7).',
                vi: 'Giờ cụ thể đi với に: ７じに おきます (thức dậy lúc 7 giờ).'
              }
            },
            {
              id: 'g1-2',
              prompt: 'きのう デパートで くつ（　　） かいました。',
              choices: ['を', 'に', 'で', 'へ'],
              answer: 0,
              explanation: {
                en: 'The thing you buy is the object, marked by を: くつを かいました.',
                vi: 'Thứ được mua là tân ngữ, đánh dấu bằng を: くつを かいました.'
              }
            },
            {
              id: 'g1-3',
              prompt: 'これは だれ（　　） かさですか。',
              choices: ['が', 'を', 'の', 'に'],
              answer: 2,
              explanation: {
                en: 'Whose umbrella is だれの かさ: の links the owner to the thing.',
                vi: 'Cái ô của ai là だれの かさ: の nối người sở hữu với đồ vật.'
              }
            },
            {
              id: 'g1-4',
              prompt:
                'A「コーヒーと こうちゃと （　　）が いいですか。」\nB「コーヒーが いいです。」',
              choices: ['どれ', 'どちら', 'なに', 'だれ'],
              answer: 1,
              explanation: {
                en: 'Choosing between two things uses どちら: AとBと どちらが いいですか.',
                vi: 'Chọn một trong hai thứ dùng どちら: AとBと どちらが いいですか.'
              }
            },
            {
              id: 'g1-5',
              prompt: 'きのうは あまり （　　）。',
              choices: ['さむいです', 'さむかったです', 'さむくないです', 'さむくなかったです'],
              answer: 3,
              explanation: {
                en: 'あまり goes with a negative, and きのう asks for the past: さむくなかったです.',
                vi: 'あまり đi với thể phủ định, きのう cần thì quá khứ: さむくなかったです.'
              }
            },
            {
              id: 'g1-6',
              prompt: 'ここで しゃしんを （　　）も いいですか。',
              choices: ['とって', 'とる', 'とり', 'とった'],
              answer: 0,
              explanation: {
                en: 'Asking permission is the て form + も いいですか: とっても いいですか.',
                vi: 'Xin phép dùng thể て + も いいですか: とっても いいですか.'
              }
            },
            {
              id: 'g1-7',
              prompt: 'わたしは にほんへ （　　）たいです。',
              choices: ['いく', 'いって', 'いき', 'いった'],
              answer: 2,
              explanation: {
                en: 'たい joins the ます stem: いきます -> いきたいです.',
                vi: 'たい gắn vào gốc ます: いきます -> いきたいです.'
              }
            },
            {
              id: 'g1-8',
              prompt: 'ごはんを （　　）から、はを みがきます。',
              choices: ['たべる', 'たべた', 'たべ', 'たべて'],
              answer: 3,
              explanation: {
                en: 'After doing A is the て form + から: たべてから.',
                vi: 'Sau khi làm A dùng thể て + から: たべてから.'
              }
            },
            {
              id: 'g1-9',
              prompt: 'まだ しゅくだいを （　　）。',
              choices: ['しました', 'していません', 'します', 'しませんでした'],
              answer: 1,
              explanation: {
                en: 'Not yet done is まだ + ていません: まだ していません.',
                vi: 'Vẫn chưa làm là まだ + ていません: まだ していません.'
              }
            }
          ]
        },
        {
          id: 'g2',
          kind: 'sentenceComposition',
          instruction: 'もんだい２　★に はいる ものは どれですか。' + CHOOSE_ONE,
          questions: [
            {
              id: 'g2-1',
              prompt: 'つくえの ＿＿ ＿＿ ★ ＿＿ あります。',
              choices: ['に', 'ほん', 'が', 'うえ'],
              answer: 1,
              explanation: {
                en: 'つくえの うえ に ほん が あります (there is a book on the desk). ★ is ほん.',
                vi: 'つくえの うえ に ほん が あります (trên bàn có quyển sách). ★ là ほん.'
              }
            },
            {
              id: 'g2-2',
              prompt: 'きのうは ＿＿ ＿＿ ★ ＿＿ ねました。',
              choices: ['から', 'すぐ', 'シャワーを', 'あびて'],
              answer: 0,
              explanation: {
                en: 'シャワーを あびて から すぐ ねました (I went to bed right after a shower). ★ is から.',
                vi: 'シャワーを あびて から すぐ ねました (tắm xong là đi ngủ ngay). ★ là から.'
              }
            },
            {
              id: 'g2-3',
              prompt: 'きのう ＿＿ ＿＿ ★ ＿＿ を かいました。',
              choices: ['で', 'セーター', 'デパート', 'あかい'],
              answer: 3,
              explanation: {
                en: 'デパート で あかい セーター を かいました (I bought a red sweater at the department store). ★ is あかい.',
                vi: 'デパート で あかい セーター を かいました (hôm qua tôi mua áo len đỏ ở cửa hàng bách hóa). ★ là あかい.'
              }
            },
            {
              id: 'g2-4',
              prompt: 'これは ＿＿ ＿＿ ★ ＿＿ ほんです。',
              choices: ['にほんごの', 'ともだち', 'かりた', 'から'],
              answer: 2,
              explanation: {
                en: 'ともだち から かりた にほんごの ほん (a Japanese book I borrowed from a friend). ★ is かりた.',
                vi: 'ともだち から かりた にほんごの ほん (quyển sách tiếng Nhật mượn của bạn tôi). ★ là かりた.'
              }
            }
          ]
        },
        {
          id: 'g3',
          kind: 'textGrammar',
          instruction:
            'もんだい３　（１）から（４）に なにを いれますか。ぶんしょうの いみを かんがえて、１・２・３・４から いちばん いい ものを ひとつ えらんで ください。',
          passages: [
            {
              titleJa: 'わたしの どようび',
              lines: [
                'わたしは まいしゅう どようびに プールへ いきます。プールは うちの ちかくに あります。（１） あるいて ５ふんです。',
                'せんしゅうの どようびは ともだち（２） いっしょに いきました。ともだちは およぐのが とても じょうずです。わたしは あまり じょうずじゃ ありません。',
                'およいだ あとで、ふたりで ラーメンを （３）。とても おいしかったです。',
                'こんどの どようびも ともだちと プールへ （４）。'
              ]
            }
          ],
          questions: [
            {
              id: 'g3-1',
              prompt: '（１）',
              choices: ['うちまで', 'うちから', 'うちで', 'うちに'],
              answer: 1,
              explanation: {
                en: 'The pool is a 5-minute walk from home: うちから あるいて ５ふん.',
                vi: 'Từ nhà đi bộ 5 phút đến hồ bơi: うちから あるいて ５ふん.'
              }
            },
            {
              id: 'g3-2',
              prompt: '（２）',
              choices: ['に', 'を', 'と', 'で'],
              answer: 2,
              explanation: {
                en: 'Together with someone is Nと いっしょに.',
                vi: 'Cùng với ai đó là Nと いっしょに.'
              }
            },
            {
              id: 'g3-3',
              prompt: '（３）',
              choices: ['たべます', 'たべません', 'たべましょう', 'たべました'],
              answer: 3,
              explanation: {
                en: 'It happened last Saturday and the next sentence is おいしかったです, so the past: たべました.',
                vi: 'Việc xảy ra thứ Bảy tuần trước và câu sau là おいしかったです, nên dùng quá khứ: たべました.'
              }
            },
            {
              id: 'g3-4',
              prompt: '（４）',
              choices: ['いきたいです', 'いきました', 'いって いました', 'いきませんでした'],
              answer: 0,
              explanation: {
                en: 'こんどの どようび is a coming Saturday, so a wish about the future: いきたいです.',
                vi: 'こんどの どようび là thứ Bảy sắp tới, nên nói mong muốn trong tương lai: いきたいです.'
              }
            }
          ]
        },
        {
          id: 'g4',
          kind: 'shortReading',
          instruction:
            'もんだい４　つぎの （１）と（２）の ぶんしょうを よんで、しつもんに こたえて ください。こたえは、１・２・３・４から いちばん いい ものを ひとつ えらんで ください。',
          passages: [
            {
              titleJa: '（１）',
              lines: [
                'きょうは あさから あめでした。わたしは いつも じてんしゃで がっこうへ いきますが、きょうは バスで いきました。かえりは あめが やみましたから、あるいて かえりました。'
              ]
            },
            {
              titleJa: '（２）',
              lines: [
                'りゅうがくせいの みなさんへ',
                'あしたの テストは ９じからです。８じ５０ぷんまでに きょうしつに きて ください。えんぴつと けしゴムを もって きて ください。じしょは つかいません。'
              ]
            }
          ],
          questions: [
            {
              id: 'g4-1',
              prompt: '（１）「わたし」は きょう、なにで がっこうへ いきましたか。',
              choices: ['じてんしゃ', 'でんしゃ', 'バス', 'あるいて'],
              answer: 2,
              explanation: {
                en: 'Usually by bike, but today it rained, so by bus. Walking was only the way home.',
                vi: 'Thường đi xe đạp, nhưng hôm nay mưa nên đi xe buýt. Đi bộ chỉ là lúc về.'
              }
            },
            {
              id: 'g4-2',
              prompt: '（２）あした、がくせいは なにを もって いきますか。',
              choices: [
                'えんぴつと けしゴム',
                'えんぴつと じしょ',
                'けしゴムと じしょ',
                'えんぴつと けしゴムと じしょ'
              ],
              answer: 0,
              explanation: {
                en: 'Bring a pencil and an eraser. じしょは つかいません: no dictionary.',
                vi: 'Mang bút chì và tẩy. じしょは つかいません: không dùng từ điển.'
              }
            }
          ]
        },
        {
          id: 'g5',
          kind: 'midReading',
          instruction:
            'もんだい５　つぎの ぶんしょうを よんで、しつもんに こたえて ください。こたえは、' +
            CHOOSE_ONE,
          passages: [
            {
              titleJa: 'わたしの かぞく',
              lines: [
                'わたしは マリアです。フィリピンから きました。いま とうきょうの だいがくで にほんごを べんきょうして います。',
                'わたしの かぞくは ５にんです。ちちと ははと あにと いもうとと わたしです。ちちは びょういんで はたらいて います。いしゃです。ははは りょうりが じょうずです。あには ぎんこういんです。いもうとは こうこうせいです。',
                'かぞくは フィリピンに います。わたしは ひとりで にほんに います。ときどき さびしいですが、まいばん ははと でんわで はなします。なつやすみに フィリピンへ かえります。'
              ]
            }
          ],
          questions: [
            {
              id: 'g5-1',
              prompt: 'マリアさんの おとうさんの しごとは なんですか。',
              choices: ['ぎんこういん', 'いしゃ', 'せんせい', 'かいしゃいん'],
              answer: 1,
              explanation: {
                en: 'ちちは びょういんで はたらいて います。いしゃです: her father is a doctor. The bank clerk is her brother.',
                vi: 'ちちは びょういんで はたらいて います。いしゃです: bố là bác sĩ. Nhân viên ngân hàng là anh trai.'
              }
            },
            {
              id: 'g5-2',
              prompt: 'マリアさんは まいばん なにを しますか。',
              choices: [
                'フィリピンへ かえります。',
                'にほんごを おしえます。',
                'いもうとに てがみを かきます。',
                'ははと でんわで はなします。'
              ],
              answer: 3,
              explanation: {
                en: 'まいばん ははと でんわで はなします: every night she talks with her mother on the phone.',
                vi: 'まいばん ははと でんわで はなします: tối nào Maria cũng gọi điện nói chuyện với mẹ.'
              }
            }
          ]
        },
        {
          id: 'g6',
          kind: 'infoRetrieval',
          instruction:
            'もんだい６　みぎの ページを みて、しつもんに こたえて ください。こたえは、' +
            CHOOSE_ONE,
          passages: [
            {
              titleJa: 'さくら スポーツクラブ',
              lines: [
                '・プール：あさ ９じ～よる ９じ（げつようびは やすみ）',
                '・テニス：あさ １０じ～ゆうがた ６じ（すいようびは やすみ）',
                '・ヨガ：かようび・もくようび　よる ７じ～８じ',
                '・りょうきん：１かい ５００えん'
              ]
            }
          ],
          questions: [
            {
              id: 'g6-1',
              prompt:
                'リンさんは しごとの あと、よる ７じから スポーツを したいです。きょうは すいようびです。リンさんは なにが できますか。',
              choices: ['テニス', 'ヨガ', 'プール', 'プールと ヨガ'],
              answer: 2,
              explanation: {
                en: 'On Wednesday at 7 pm the pool is open (closed only on Monday). Tennis ends at 6 and is closed on Wednesday, and yoga is on Tuesday and Thursday.',
                vi: 'Thứ Tư lúc 7 giờ tối hồ bơi vẫn mở (chỉ nghỉ thứ Hai). Tennis đóng lúc 6 giờ và nghỉ thứ Tư, còn yoga chỉ có thứ Ba và thứ Năm.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'listening',
      title: { en: 'Listening', vi: 'Nghe hiểu' },
      titleJa: 'ちょうかい',
      minutes: 30,
      score: 'listening',
      mondai: [
        {
          id: 'l1',
          kind: 'taskListening',
          instruction:
            'もんだい１では、はじめに しつもんを きいて ください。それから はなしを きいて、もんだいようしの １から４の なかから、いちばん いい ものを ひとつ えらんで ください。',
          speakers: SPEAKERS,
          example: {
            id: 'l1-example',
            script: [
              {
                ja: 'おとこの ひとと おんなの ひとが はなして います。おとこの ひとは あした どこへ いきますか。'
              },
              { speakerId: 'f', ja: 'あした どこかへ いきますか。' },
              { speakerId: 'm', ja: 'ええ、としょかんへ いきます。' },
              { speakerId: 'f', ja: 'デパートへは いきませんか。' },
              { speakerId: 'm', ja: 'デパートは あさって いきます。' }
            ],
            scriptQuestion: 'おとこの ひとは あした どこへ いきますか。',
            choices: ['デパート', 'としょかん', 'がっこう', 'ゆうびんきょく'],
            answer: 1,
            explanation: {
              en: 'Tomorrow he goes to the library, the department store the day after.',
              vi: 'Ngày mai anh ấy đi thư viện, còn ngày kia mới đi cửa hàng bách hóa.'
            }
          },
          questions: [
            {
              id: 'l1-1',
              script: [
                {
                  ja: 'みせで おとこの ひとと おんなの ひとが はなして います。おとこの ひとは なにを かいますか。'
                },
                { speakerId: 'f', ja: 'あしたの パーティーの のみものは なにが いいですか。' },
                { speakerId: 'm', ja: 'ジュースと ビールを かいましょうか。' },
                { speakerId: 'f', ja: 'ビールは もう ありますよ。' },
                { speakerId: 'm', ja: 'そうですか。じゃあ、ジュースと おちゃを かいます。' },
                { speakerId: 'f', ja: 'おちゃも うちに ありますから、だいじょうぶです。' },
                { speakerId: 'm', ja: 'わかりました。' }
              ],
              scriptQuestion: 'おとこの ひとは なにを かいますか。',
              choices: ['ジュース', 'ジュースと ビール', 'ジュースと おちゃ', 'ビールと おちゃ'],
              answer: 0,
              explanation: {
                en: 'There is already beer and tea at home, so he buys only juice.',
                vi: 'Bia và trà ở nhà đã có, nên anh ấy chỉ mua nước trái cây.'
              }
            },
            {
              id: 'l1-2',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが でんわで はなして います。ふたりは あした なんじに あいますか。'
                },
                { speakerId: 'm', ja: 'あしたの えいがは ２じからですね。' },
                { speakerId: 'f', ja: 'ええ。１じはんに えきで あいませんか。' },
                { speakerId: 'm', ja: 'ちょっと はやいですね。１じ４５ふんは どうですか。' },
                { speakerId: 'f', ja: 'えきから えいがかんまで ２０ぷん かかりますよ。' },
                { speakerId: 'm', ja: 'そうですか。じゃあ、１じはんに しましょう。' }
              ],
              scriptQuestion: 'ふたりは あした なんじに あいますか。',
              choices: ['１じ', '１じはん', '１じ４５ふん', '２じ'],
              answer: 1,
              explanation: {
                en: 'It takes 20 minutes to the cinema, so 1:45 is too late. They settle on 1:30 (１じはん).',
                vi: 'Từ ga đến rạp mất 20 phút nên 1 giờ 45 là muộn. Cuối cùng hai người hẹn 1 giờ rưỡi (１じはん).'
              }
            },
            {
              id: 'l1-3',
              script: [
                {
                  ja: 'がっこうで せんせいと がくせいが はなして います。がくせいは はじめに なにを しますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'リーさん、すみませんが、この ほんを としょしつへ もって いって ください。'
                },
                { speakerId: 'm', ja: 'はい。' },
                { speakerId: 'f', ja: 'それから、きょうしつの まどを しめて ください。' },
                { speakerId: 'm', ja: 'まどは さっき しめました。' },
                { speakerId: 'f', ja: 'そうですか。ありがとう。じゃあ、ほんを おねがいします。' }
              ],
              scriptQuestion: 'がくせいは はじめに なにを しますか。',
              choices: [
                'まどを しめる',
                'きょうしつを そうじする',
                'としょしつへ ほんを もって いく',
                'せんせいに ほんを かえす'
              ],
              answer: 2,
              explanation: {
                en: 'He already closed the window, so what is left is taking the book to the library.',
                vi: 'Cửa sổ đã đóng rồi, nên việc còn lại là mang sách đến thư viện.'
              }
            },
            {
              id: 'l1-4',
              script: [
                {
                  ja: 'えきで おんなの ひとが えきの ひとに ききました。おんなの ひとは なんばんの バスに のりますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません。さくらびょういんへ いきたいです。なんばんの バスに のりますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'さくらびょういんですね。３ばんの バスです。あ、でも ３ばんは いま でました。つぎの バスは ３０ぷん あとです。'
                },
                { speakerId: 'f', ja: 'そうですか。' },
                {
                  speakerId: 'm',
                  ja: '５ばんの バスも びょういんの まえに とまりますよ。５ばんは すぐ きます。'
                },
                { speakerId: 'f', ja: 'じゃあ、５ばんに のります。ありがとうございました。' }
              ],
              scriptQuestion: 'おんなの ひとは なんばんの バスに のりますか。',
              choices: ['１ばん', '３ばん', '８ばん', '５ばん'],
              answer: 3,
              explanation: {
                en: 'Bus 3 just left and the next is in 30 minutes. Bus 5 also stops at the hospital and comes soon.',
                vi: 'Xe số 3 vừa chạy, chuyến sau phải chờ 30 phút. Xe số 5 cũng dừng trước bệnh viện và sắp đến.'
              }
            },
            {
              id: 'l1-5',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは あした なにを もって いきますか。'
                },
                { speakerId: 'm', ja: 'あしたの ピクニック、たのしみですね。' },
                { speakerId: 'f', ja: 'ええ。わたしは おべんとうを もって いきます。' },
                {
                  speakerId: 'm',
                  ja: 'おべんとうは ぼくが かいますよ。くだものを もって きて ください。'
                },
                { speakerId: 'f', ja: 'わかりました。のみものは？' },
                { speakerId: 'm', ja: 'のみものは やまださんが もって きます。' }
              ],
              scriptQuestion: 'おんなの ひとは あした なにを もって いきますか。',
              choices: ['おべんとう', 'くだもの', 'のみもの', 'おべんとうと くだもの'],
              answer: 1,
              explanation: {
                en: 'He buys the lunch boxes and Yamada brings drinks, so she brings fruit.',
                vi: 'Cơm hộp anh ấy mua, đồ uống anh Yamada mang, nên chị ấy mang trái cây.'
              }
            },
            {
              id: 'l1-6',
              script: [
                {
                  ja: 'うちで おんなの ひとと おとこの ひとが はなして います。おとこの ひとは はなを どこに おきますか。'
                },
                { speakerId: 'f', ja: 'その はなを テーブルの うえに おいて ください。' },
                {
                  speakerId: 'm',
                  ja: 'テーブルの うえは ちょっと せまいですね。まどの ところは どうですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'まどの ところは あついですから、だめです。じゃあ、テレビの よこに おいて ください。'
                },
                { speakerId: 'm', ja: 'はい。' }
              ],
              scriptQuestion: 'おとこの ひとは はなを どこに おきますか。',
              choices: ['テレビの よこ', 'テーブルの うえ', 'まどの ところ', 'テレビの うえ'],
              answer: 0,
              explanation: {
                en: 'The table is too small and the window is too hot, so next to the TV.',
                vi: 'Trên bàn chật, cạnh cửa sổ thì nóng, nên đặt cạnh tivi.'
              }
            },
            {
              id: 'l1-7',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。ふたりは いつ テニスを しますか。'
                },
                { speakerId: 'm', ja: 'こんしゅうの どようび、いっしょに テニスを しませんか。' },
                {
                  speakerId: 'f',
                  ja: 'どようびは アルバイトが あります。にちようびは どうですか。'
                },
                { speakerId: 'm', ja: 'にちようびは あめですよ。らいしゅうの どようびは？' },
                { speakerId: 'f', ja: 'いいですよ。そう しましょう。' }
              ],
              scriptQuestion: 'ふたりは いつ テニスを しますか。',
              choices: [
                'こんしゅうの どようび',
                'こんしゅうの にちようび',
                'らいしゅうの どようび',
                'らいしゅうの にちようび'
              ],
              answer: 2,
              explanation: {
                en: 'She works this Saturday and it rains on Sunday, so they play next Saturday.',
                vi: 'Thứ Bảy này chị ấy đi làm thêm, Chủ nhật trời mưa, nên hẹn thứ Bảy tuần sau.'
              }
            }
          ]
        },
        {
          id: 'l2',
          kind: 'pointListening',
          instruction:
            'もんだい２では、はじめに しつもんを きいて ください。それから はなしを きいて、もんだいようしの １から４の なかから、いちばん いい ものを ひとつ えらんで ください。',
          speakers: SPEAKERS,
          example: {
            id: 'l2-example',
            script: [
              {
                ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは きのう なにを しましたか。'
              },
              { speakerId: 'm', ja: 'きのうは なにを しましたか。' },
              { speakerId: 'f', ja: 'ともだちと プールへ いって、およぎました。' },
              { speakerId: 'm', ja: 'いいですね。えいがは みませんでしたか。' },
              { speakerId: 'f', ja: 'えいがは らいしゅう みます。' }
            ],
            scriptQuestion: 'おんなの ひとは きのう なにを しましたか。',
            choices: [
              'えいがを みました',
              'プールで およぎました',
              'かいものを しました',
              'べんきょうを しました'
            ],
            answer: 1,
            explanation: {
              en: 'Yesterday she went swimming with a friend. The film is next week.',
              vi: 'Hôm qua cô ấy đi bơi với bạn. Phim thì tuần sau mới xem.'
            }
          },
          questions: [
            {
              id: 'l2-1',
              script: [
                {
                  ja: 'がっこうで おとこの がくせいと おんなの がくせいが はなして います。おとこの がくせいは どうして きのう がっこうを やすみましたか。'
                },
                { speakerId: 'f', ja: 'きのう、どうして がっこうを やすみましたか。かぜですか。' },
                {
                  speakerId: 'm',
                  ja: 'いいえ、わたしは げんきです。ははが びょうきでしたから、いっしょに びょういんへ いきました。'
                },
                { speakerId: 'f', ja: 'そうですか。おかあさんは だいじょうぶですか。' },
                { speakerId: 'm', ja: 'はい、もう だいじょうぶです。' }
              ],
              scriptQuestion: 'おとこの がくせいは どうして きのう がっこうを やすみましたか。',
              choices: [
                'かぜを ひいたから',
                'ははが びょうきだったから',
                'びょういんで はたらいて いるから',
                'あたまが いたかったから'
              ],
              answer: 1,
              explanation: {
                en: 'He is fine himself. His mother was ill and he took her to the hospital.',
                vi: 'Bạn ấy không ốm. Mẹ bị ốm nên bạn ấy đưa mẹ đi bệnh viện.'
              }
            },
            {
              id: 'l2-2',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとの かぞくは なんにんですか。'
                },
                { speakerId: 'f', ja: 'やまださんの ごかぞくは なんにんですか。' },
                {
                  speakerId: 'm',
                  ja: 'りょうしんと あねと わたしです。あ、それから いぬも います。'
                },
                { speakerId: 'f', ja: 'いぬも かぞくですね。' }
              ],
              scriptQuestion: 'おとこの ひとの かぞくは なんにんですか。',
              choices: ['２にん', '３にん', '５にん', '４にん'],
              answer: 3,
              explanation: {
                en: 'りょうしん (both parents), his older sister and himself: four people. The dog is not counted with にん.',
                vi: 'りょうしん (bố mẹ), chị gái và anh ấy: 4 người. Con chó không đếm bằng にん.'
              }
            },
            {
              id: 'l2-3',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。くるまの かぎは どこに ありましたか。'
                },
                { speakerId: 'm', ja: 'あれ、くるまの かぎが ありません。' },
                { speakerId: 'f', ja: 'かばんの なかは？' },
                {
                  speakerId: 'm',
                  ja: 'かばんの なかには ありません。つくえの うえにも ありません。'
                },
                { speakerId: 'f', ja: 'あ、ドアの ところに ありますよ。' },
                { speakerId: 'm', ja: 'あ、ほんとうですね。ありがとう。' }
              ],
              scriptQuestion: 'くるまの かぎは どこに ありましたか。',
              choices: ['かばんの なか', 'つくえの うえ', 'ドアの ところ', 'くるまの なか'],
              answer: 2,
              explanation: {
                en: 'Not in the bag or on the desk. She finds it by the door.',
                vi: 'Không có trong cặp, cũng không có trên bàn. Chị ấy thấy chìa khóa ở chỗ cửa ra vào.'
              }
            },
            {
              id: 'l2-4',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは けさ なんじに おきましたか。'
                },
                { speakerId: 'm', ja: 'げんきが ありませんね。' },
                {
                  speakerId: 'f',
                  ja: 'ええ。いつもは ６じに おきますが、けさは ４じに おきました。'
                },
                { speakerId: 'm', ja: 'え、４じ？どうしてですか。' },
                { speakerId: 'f', ja: 'となりの いぬが うるさかったですから。' }
              ],
              scriptQuestion: 'おんなの ひとは けさ なんじに おきましたか。',
              choices: ['４じ', '５じ', '６じ', '７じ'],
              answer: 0,
              explanation: {
                en: 'She usually gets up at 6, but this morning at 4 because of the dog next door.',
                vi: 'Bình thường chị ấy dậy lúc 6 giờ, nhưng sáng nay dậy lúc 4 giờ vì chó nhà bên ồn.'
              }
            },
            {
              id: 'l2-5',
              script: [
                {
                  ja: 'みせで おんなの ひとと みせの ひとが はなして います。おんなの ひとは ぜんぶで いくら はらいますか。'
                },
                { speakerId: 'f', ja: 'すみません、この りんごは いくらですか。' },
                { speakerId: 'm', ja: 'ひとつ １００えんです。' },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、みっつ ください。それから、その みかんも ください。'
                },
                { speakerId: 'm', ja: 'みかんは ひとつ ５０えんです。いくつですか。' },
                { speakerId: 'f', ja: 'ふたつ ください。' }
              ],
              scriptQuestion: 'おんなの ひとは ぜんぶで いくら はらいますか。',
              choices: ['３００えん', '４００えん', '３５０えん', '５００えん'],
              answer: 1,
              explanation: {
                en: 'Three apples at 100 yen (300) and two mandarins at 50 yen (100): 400 yen.',
                vi: '3 quả táo giá 100 yên (300 yên) và 2 quả quýt giá 50 yên (100 yên): 400 yên.'
              }
            },
            {
              id: 'l2-6',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとは にちようび なにを しましたか。'
                },
                { speakerId: 'f', ja: 'にちようびは なにを しましたか。' },
                {
                  speakerId: 'm',
                  ja: 'やまへ いきたかったですが、あめでしたから、うちで ほんを よみました。'
                },
                { speakerId: 'f', ja: 'そうですか。わたしは ともだちと えいがを みました。' }
              ],
              scriptQuestion: 'おとこの ひとは にちようび なにを しましたか。',
              choices: [
                'やまへ いきました',
                'えいがを みました',
                'ともだちと あいました',
                'うちで ほんを よみました'
              ],
              answer: 3,
              explanation: {
                en: 'He wanted to go to the mountains, but it rained, so he read at home. The film was what she did.',
                vi: 'Anh ấy muốn đi núi nhưng trời mưa nên ở nhà đọc sách. Xem phim là việc của chị ấy.'
              }
            }
          ]
        },
        {
          id: 'l3',
          kind: 'utteranceListening',
          instruction:
            'もんだい３では、ばめんの せつめいを よみながら しつもんを きいて ください。その ひとは なんと いいますか。１から３の なかから、いちばん いい ものを ひとつ えらんで ください。',
          speakers: SPEAKERS,
          example: {
            id: 'l3-example',
            situation: 'あさ、がっこうで せんせいに あいました。',
            script: [{ ja: 'あさ、せんせいに あいました。なんと いいますか。' }],
            spokenChoices: ['おはようございます。', 'こんばんは。', 'おやすみなさい。'],
            answer: 0,
            explanation: {
              en: 'In the morning you greet with おはようございます.',
              vi: 'Buổi sáng chào bằng おはようございます.'
            }
          },
          questions: [
            {
              id: 'l3-1',
              situation: 'きょうしつで となりの ひとの ペンを かりたいです。',
              script: [{ ja: 'ともだちの ペンを かりたいです。なんと いいますか。' }],
              spokenChoices: [
                'ペンを かして ください。',
                'ペンを かりて ください。',
                'ペンを かしましょうか。'
              ],
              answer: 0,
              explanation: {
                en: 'To borrow, ask the other person to lend: かして ください. かりて ください asks them to borrow.',
                vi: 'Muốn mượn thì nhờ người kia cho mượn: かして ください. かりて ください là bảo người kia đi mượn.'
              }
            },
            {
              id: 'l3-2',
              situation: 'いま うちに かえりました。',
              script: [{ ja: 'うちに かえりました。なんと いいますか。' }],
              spokenChoices: ['いって きます。', 'ただいま。', 'おかえりなさい。'],
              answer: 1,
              explanation: {
                en: 'Coming home you say ただいま. おかえりなさい is what the family answers.',
                vi: 'Về đến nhà thì nói ただいま. おかえりなさい là câu người trong nhà đáp lại.'
              }
            },
            {
              id: 'l3-3',
              situation: 'ごはんを ぜんぶ たべました。',
              script: [{ ja: 'ごはんを たべました。なんと いいますか。' }],
              spokenChoices: ['いただきます。', 'おいしかったですか。', 'ごちそうさまでした。'],
              answer: 2,
              explanation: {
                en: 'After eating you say ごちそうさまでした. いただきます is said before eating.',
                vi: 'Ăn xong thì nói ごちそうさまでした. いただきます nói trước khi ăn.'
              }
            },
            {
              id: 'l3-4',
              situation: 'みせで、たなの セーターを みたいです。',
              script: [{ ja: 'みせで セーターを みたいです。なんと いいますか。' }],
              spokenChoices: [
                'その セーターを みせて ください。',
                'その セーターを みて ください。',
                'その セーターを みましょう。'
              ],
              answer: 0,
              explanation: {
                en: 'Ask the clerk to show it: みせて ください. みて ください asks the clerk to look.',
                vi: 'Nhờ nhân viên cho xem: みせて ください. みて ください là bảo nhân viên tự xem.'
              }
            },
            {
              id: 'l3-5',
              situation: 'ともだちが おもい にもつを もって います。',
              script: [{ ja: 'ともだちが おもい にもつを もって います。なんと いいますか。' }],
              spokenChoices: ['もって ください。', 'もちませんか。', 'もちましょうか。'],
              answer: 2,
              explanation: {
                en: 'Offering to help is V-ましょうか: もちましょうか (shall I carry it?).',
                vi: 'Đề nghị giúp dùng V-ましょうか: もちましょうか (để tôi xách giúp nhé?).'
              }
            }
          ]
        },
        {
          id: 'l4',
          kind: 'quickResponse',
          instruction:
            'もんだい４は、えなどが ありません。ぶんを きいて、１から３の なかから、いちばん いい ものを ひとつ えらんで ください。',
          speakers: SPEAKERS,
          example: {
            id: 'l4-example',
            script: [{ speakerId: 'm', ja: 'おげんきですか。' }],
            spokenChoices: ['はい、げんきです。', 'はい、そうです。', 'いいえ、ちがいます。'],
            answer: 0,
            explanation: {
              en: 'おげんきですか asks how you are: はい、げんきです.',
              vi: 'おげんきですか hỏi thăm sức khỏe: はい、げんきです.'
            }
          },
          questions: [
            {
              id: 'l4-1',
              script: [{ speakerId: 'f', ja: 'おなまえは？' }],
              spokenChoices: ['２０さいです。', 'キムです。', 'かんこくから きました。'],
              answer: 1,
              explanation: {
                en: 'おなまえは？ asks your name: キムです.',
                vi: 'おなまえは？ hỏi tên: キムです.'
              }
            },
            {
              id: 'l4-2',
              script: [{ speakerId: 'm', ja: 'いつ にほんへ きましたか。' }],
              spokenChoices: [
                'せんげつ きました。',
                'ひこうきで きました。',
                'ひとりで きました。'
              ],
              answer: 0,
              explanation: {
                en: 'いつ asks when: せんげつ (last month).',
                vi: 'いつ hỏi khi nào: せんげつ (tháng trước).'
              }
            },
            {
              id: 'l4-3',
              script: [{ speakerId: 'f', ja: 'コーヒーを もう いっぱい いかがですか。' }],
              spokenChoices: [
                'はい、いかがです。',
                'はい、のみませんでした。',
                'いいえ、けっこうです。'
              ],
              answer: 2,
              explanation: {
                en: 'To turn down an offer politely: いいえ、けっこうです.',
                vi: 'Từ chối lời mời một cách lịch sự: いいえ、けっこうです.'
              }
            },
            {
              id: 'l4-4',
              script: [{ speakerId: 'm', ja: 'その かさは だれのですか。' }],
              spokenChoices: ['わたしのです。', 'あそこです。', '２０００えんです。'],
              answer: 0,
              explanation: {
                en: 'だれの asks whose: わたしのです (it is mine).',
                vi: 'だれの hỏi của ai: わたしのです (của tôi).'
              }
            },
            {
              id: 'l4-5',
              script: [{ speakerId: 'f', ja: 'きのうの パーティーは どうでしたか。' }],
              spokenChoices: ['あしたです。', 'とても たのしかったです。', 'ともだちの うちです。'],
              answer: 1,
              explanation: {
                en: 'どうでしたか asks how it was, in the past: たのしかったです.',
                vi: 'どうでしたか hỏi thấy thế nào, ở thì quá khứ: たのしかったです.'
              }
            },
            {
              id: 'l4-6',
              script: [{ speakerId: 'm', ja: 'いっしょに ひるごはんを たべませんか。' }],
              spokenChoices: ['ええ、たべません。', 'はい、たべました。', 'ええ、いいですね。'],
              answer: 2,
              explanation: {
                en: 'V-ませんか is an invitation. Accept with ええ、いいですね.',
                vi: 'V-ませんか là lời mời. Nhận lời bằng ええ、いいですね.'
              }
            }
          ]
        }
      ]
    }
  ]
};
