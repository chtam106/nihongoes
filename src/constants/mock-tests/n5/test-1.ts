import type { Bilingual } from '@/i18n/bilingual.ts';
import type { MockSpeaker, MockTest } from '@/types/mock-test.ts';

const SPEAKERS: MockSpeaker[] = [
  {
    id: 'm',
    gender: 'male'
  },
  {
    id: 'f',
    gender: 'female'
  }
];

const CHOOSE_ONE = '１・２・３・４から いちばん いい ものを ひとつ えらんで ください。';

/** The same line in the grammar and reading paper, which prints N5 kanji with furigana like the real one. */
const CHOOSE_ONE_KANJI = '１・２・３・４から いちばん いい ものを {一|ひと}つ えらんで ください。';

/** N5 mock test 1, written by hand to the official N5 layout (question types and counts). */
export const n5MockTest1: MockTest<Bilingual> = {
  id: 'test-1',
  title: {
    vi: 'Đề thi thử N5 số 1',
    en: 'N5 mock test 1'
  },
  intro: {
    vi: 'Làm như kỳ thi JLPT thật: ba phần thi có giờ riêng, nộp bài xong mới biết điểm và đỗ hay trượt.',
    en: 'Taken like the real JLPT: three timed papers, and you see your score and whether you passed only after you hand them in.'
  },
  sections: [
    {
      id: 'vocabulary',
      title: {
        vi: 'Kiến thức ngôn ngữ (chữ - từ vựng)',
        en: 'Language knowledge (vocabulary)'
      },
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
                vi: '毎朝 đọc là まいあさ (mỗi sáng): 毎 まい + 朝 あさ.',
                en: '毎朝 is read まいあさ (every morning): 毎 まい + 朝 あさ.'
              }
            },
            {
              id: 'v1-2',
              prompt: 'テストは [[九日]]です。',
              choices: ['くにち', 'ここのつ', 'きゅうにち', 'ここのか'],
              answer: 3,
              explanation: {
                vi: 'Ngày mùng 9 đọc là ここのか, một cách đọc đặc biệt. ここのつ là chín cái.',
                en: 'The ninth of the month is ここのか, a special reading. ここのつ is nine things.'
              }
            },
            {
              id: 'v1-3',
              prompt: 'えきの [[北口]]で まって います。',
              choices: ['きたくち', 'きたぐち', 'ほくぐち', 'きだぐち'],
              answer: 1,
              explanation: {
                vi: '北 đọc là きた, 口 đứng sau thì thành ぐち (thêm tenten): きたぐち, cửa bắc.',
                en: '北 is きた and 口 becomes ぐち after it (voiced): きたぐち, the north exit.'
              }
            },
            {
              id: 'v1-4',
              prompt: 'あしたの [[午後]]、ともだちに あいます。',
              choices: ['ごご', 'ごうご', 'ごごう', 'こご'],
              answer: 0,
              explanation: {
                vi: '午後 (buổi chiều) đọc là ごご, hai âm ngắn, không có trường âm う.',
                en: '午後 (afternoon) is ごご, both short vowels, no long う.'
              }
            },
            {
              id: 'v1-5',
              prompt: 'きょうは [[天気]]が いいです。',
              choices: ['でんき', 'てんぎ', 'てんき', 'てっき'],
              answer: 2,
              explanation: {
                vi: '天気 đọc là てんき (thời tiết). でんき là 電気 (điện, đèn điện).',
                en: '天気 is read てんき (weather). でんき is 電気 (electricity, a light).'
              }
            },
            {
              id: 'v1-6',
              prompt: '[[来週]] にほんへ いきます。',
              choices: ['らいしょう', 'きしゅう', 'らいしゅ', 'らいしゅう'],
              answer: 3,
              explanation: {
                vi: '来週 đọc là らいしゅう (tuần sau), cuối có trường âm う.',
                en: '来週 is read らいしゅう (next week), with a long う at the end.'
              }
            },
            {
              id: 'v1-7',
              prompt: 'この みせの パンは [[安い]]です。',
              choices: ['やすい', 'あんい', 'やさい', 'やずい'],
              answer: 0,
              explanation: {
                vi: '安い đọc là やすい (rẻ). やさい là 野菜 (rau).',
                en: '安い is read やすい (cheap). やさい is 野菜 (vegetables).'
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
              choices: ['目', '耳', '自', '貝'],
              answer: 1,
              explanation: {
                vi: 'みみ (tai) viết là 耳. 目, 自 và 貝 trông giống nhưng là chữ khác.',
                en: 'みみ (ear) is 耳. 目, 自 and 貝 look alike but are other characters.'
              }
            },
            {
              id: 'v2-2',
              prompt: '[[でんしゃ]]で がっこうへ いきます。',
              choices: ['雷車', '電単', '電車', '雪車'],
              answer: 2,
              explanation: {
                vi: 'でんしゃ (tàu điện) viết là 電車. Các lựa chọn khác thay bằng chữ trông giống (雷, 単, 雪).',
                en: 'でんしゃ (train) is 電車. The other choices swap in look-alike kanji (雷, 単, 雪).'
              }
            },
            {
              id: 'v2-3',
              prompt: 'あしたは にほんごの [[てすと]]です。',
              choices: ['テヌト', 'デスト', 'ナスト', 'テスト'],
              answer: 3,
              explanation: {
                vi: 'てすと (bài kiểm tra) viết là テスト. ヌ và ス, テ và デ, ナ và テ trông giống nhau.',
                en: 'てすと (test) is written テスト. ヌ and ス, テ and デ, ナ and テ look alike.'
              }
            },
            {
              id: 'v2-4',
              prompt: '[[ともだち]]と えいがを みます。',
              choices: ['友だち', '有だち', '支だち', '反だち'],
              answer: 0,
              explanation: {
                vi: 'ともだち (bạn bè) viết là 友だち. 有, 支 và 反 chỉ trông giống 友.',
                en: 'ともだち (friend) is 友だち. 有, 支 and 反 only look like 友.'
              }
            },
            {
              id: 'v2-5',
              prompt: 'はこの [[なか]]に なにが ありますか。',
              choices: ['申', '中', '史', '虫'],
              answer: 1,
              explanation: {
                vi: 'なか (bên trong) viết là 中. 虫 là むし (côn trùng).',
                en: 'なか (inside) is 中. 虫 is むし (insect).'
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
                vi: 'Tắm bồn là おふろに はいります. あびます đi với シャワーを (tắm vòi sen).',
                en: 'To take a bath is おふろに はいります. あびます goes with シャワーを (take a shower).'
              }
            },
            {
              id: 'v3-2',
              prompt: 'さむいですから、まどを （　　） ください。',
              choices: ['あけて', 'つけて', 'しめて', 'けして'],
              answer: 2,
              explanation: {
                vi: 'Trời lạnh nên hãy đóng (しめて) cửa sổ. あけて là mở.',
                en: 'It is cold, so close (しめて) the window. あけて is open.'
              }
            },
            {
              id: 'v3-3',
              prompt: 'ともだちに ほんを （　　）。あしたまでに かえします。',
              choices: ['かりました', 'かしました', 'あげました', 'うりました'],
              answer: 0,
              explanation: {
                vi: 'Mai phải trả nên là đã mượn (かりました). かしました là cho mượn.',
                en: 'I will return it by tomorrow, so I borrowed (かりました) it. かしました is lent.'
              }
            },
            {
              id: 'v3-4',
              prompt: 'きのうは あたまが いたかったので、（　　）を のみました。',
              choices: ['びょういん', 'いしゃ', 'くすり', 'びょうき'],
              answer: 2,
              explanation: {
                vi: 'Uống thuốc là くすりを のみます.',
                en: 'To take medicine is くすりを のみます (literally, to drink medicine).'
              }
            },
            {
              id: 'v3-5',
              prompt: 'ゆうびんきょくで きってを ５（　　） かいました。',
              choices: ['ほん', 'だい', 'さつ', 'まい'],
              answer: 3,
              explanation: {
                vi: 'Vật mỏng, dẹt (tem, giấy, áo) đếm bằng まい. ほん dùng cho vật dài, さつ cho sách, だい cho máy móc, xe cộ.',
                en: 'Flat, thin things (stamps, paper, shirts) are counted with まい. ほん is for long things, さつ for books, だい for machines and vehicles.'
              }
            },
            {
              id: 'v3-6',
              prompt: 'あめが （　　） いますから、かさを もって いきましょう。',
              choices: ['ふいて', 'ふって', 'はれて', 'ないて'],
              answer: 1,
              explanation: {
                vi: 'Mưa rơi là あめが ふります, nên dùng ふって います. ふいて dùng cho gió (かぜが ふきます).',
                en: 'Rain falls: あめが ふります, so ふって います. ふいて is for wind (かぜが ふきます).'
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
                vi: 'おととい là hôm kia, tức hai ngày trước: ふつか まえ.',
                en: 'おととい is the day before yesterday, two days ago: ふつか まえ.'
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
                vi: 'くらい (tối) trái nghĩa với あかるい (sáng), nên tối tức là không sáng.',
                en: 'くらい (dark) is the opposite of あかるい (bright), so dark means not bright.'
              }
            },
            {
              id: 'v4-3',
              prompt: '[[ちちは がっこうで にほんごを おしえて います。]]',
              choices: [
                'ちちは にほんごの がくせいです。',
                'ちちは にほんごを ならって います。',
                'ちちは にほんごの せんせいです。',
                'ちちは にほんで はたらいて います。'
              ],
              answer: 2,
              explanation: {
                vi: 'おしえます là dạy, nên bố là giáo viên. ならいます là học, nghĩa ngược lại.',
                en: 'おしえます is to teach, so he is a teacher. ならいます is to learn, the opposite.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'grammar-reading',
      title: {
        vi: 'Kiến thức ngôn ngữ (ngữ pháp) - Đọc hiểu',
        en: 'Language knowledge (grammar) and reading'
      },
      titleJa: 'げんごちしき（ぶんぽう）・どっかい',
      minutes: 40,
      score: 'languageReading',
      mondai: [
        {
          id: 'g1',
          kind: 'grammarForm',
          instruction: 'もんだい１　（　　）に {何|なに}を {入|い}れますか。' + CHOOSE_ONE_KANJI,
          questions: [
            {
              id: 'g1-1',
              prompt:
                '{今日|きょう}は {日|にち}{曜|よう}{日|び}です。きょうしつには だれ（　　） いません。',
              choices: ['も', 'が', 'を', 'に'],
              answer: 0,
              explanation: {
                vi: 'Từ để hỏi + も đi với động từ phủ định nghĩa là "không ai": だれも いません.',
                en: 'A question word + も with a negative verb means "nobody": だれも いません.'
              }
            },
            {
              id: 'g1-2',
              prompt: '{毎|まい}{朝|あさ} ８{時|じ}に うち（　　） {出|で}ます。',
              choices: ['に', 'を', 'で', 'へ'],
              answer: 1,
              explanation: {
                vi: 'Nơi rời khỏi đi với を: うちを でます (ra khỏi nhà).',
                en: 'The place you leave takes を: うちを でます (leave home).'
              }
            },
            {
              id: 'g1-3',
              prompt:
                '{山|やま}{田|だ}「{日|に}{本|ほん}{語|ご}の べんきょうは どうですか。」\n{田|た}{中|なか}「かんじは むずかしいです（　　）、ひらがなは やさしいです。」',
              choices: ['から', 'が', 'と', 'も'],
              answer: 1,
              explanation: {
                vi: 'Hai ý trái ngược nối bằng が (nhưng): kanji khó nhưng hiragana dễ. から nêu lý do nên không hợp.',
                en: 'Two contrasting statements are joined with が (but): kanji is hard, but hiragana is easy. から gives a reason, which does not fit.'
              }
            },
            {
              id: 'g1-4',
              prompt:
                '（きっさてんで）\nA「コーヒーと こうちゃと （　　）が いいですか。」\nB「コーヒーが いいです。」',
              choices: ['どれ', 'どちら', '{何|なに}', 'だれ'],
              answer: 1,
              explanation: {
                vi: 'Chọn một trong hai thứ dùng どちら: AとBと どちらが いいですか.',
                en: 'Choosing between two things uses どちら: AとBと どちらが いいですか.'
              }
            },
            {
              id: 'g1-5',
              prompt: 'きのうは あまり （　　）。',
              choices: ['さむいです', 'さむかったです', 'さむくないです', 'さむくなかったです'],
              answer: 3,
              explanation: {
                vi: 'あまり đi với thể phủ định, きのう cần thì quá khứ: さむくなかったです.',
                en: 'あまり goes with a negative, and きのう asks for the past: さむくなかったです.'
              }
            },
            {
              id: 'g1-6',
              prompt: 'ここで しゃしんを （　　）も いいですか。',
              choices: ['とって', 'とる', 'とり', 'とった'],
              answer: 0,
              explanation: {
                vi: 'Xin phép dùng thể て + も いいですか: とっても いいですか.',
                en: 'Asking permission is the て form + も いいですか: とっても いいですか.'
              }
            },
            {
              id: 'g1-7',
              prompt: 'まいばん ねる（　　）、はを みがきます。',
              choices: ['{後|あと}で', 'ながら', '{前|まえ}に', 'に'],
              answer: 2,
              explanation: {
                vi: 'V (thể nguyên dạng) + まえに: trước khi đi ngủ. あとで phải đi với thể た (ねた あとで).',
                en: 'V (dictionary form) + まえに: before going to bed. あとで needs the た form (ねた あとで).'
              }
            },
            {
              id: 'g1-8',
              prompt: 'ごはんを （　　）から、はを みがきます。',
              choices: ['{食|た}べに', '{食|た}べないで', '{食|た}べ', '{食|た}べて'],
              answer: 3,
              explanation: {
                vi: 'Sau khi làm A dùng thể て + から: たべてから.',
                en: 'After doing A is the て form + から: たべてから.'
              }
            },
            {
              id: 'g1-9',
              prompt: 'A「しゅくだいは もう おわりましたか。」\nB「いいえ、まだ （　　）。」',
              choices: ['しました', 'して いません', 'します', 'しませんでした'],
              answer: 1,
              explanation: {
                vi: 'Vẫn chưa làm là まだ + ていません: まだ していません.',
                en: 'Not yet done is まだ + ていません: まだ していません.'
              }
            }
          ]
        },
        {
          id: 'g2',
          kind: 'sentenceComposition',
          instruction: 'もんだい２　★に {入|はい}る ものは どれですか。' + CHOOSE_ONE_KANJI,
          questions: [
            {
              id: 'g2-1',
              prompt: 'つくえの ＿＿ ＿＿ ★ ＿＿ あります。',
              choices: ['に', '{本|ほん}', 'が', '{上|うえ}'],
              answer: 1,
              explanation: {
                vi: 'つくえの うえ に ほん が あります (trên bàn có quyển sách). ★ là ほん.',
                en: 'つくえの うえ に ほん が あります (there is a book on the desk). ★ is ほん.'
              }
            },
            {
              id: 'g2-2',
              prompt: 'きのうは ＿＿ ＿＿ ★ ＿＿ ねました。',
              choices: ['あびて', 'から', 'シャワー', 'を'],
              answer: 0,
              explanation: {
                vi: 'シャワー を あびて から ねました (tắm xong rồi đi ngủ). ★ là あびて.',
                en: 'シャワー を あびて から ねました (I went to bed after a shower). ★ is あびて.'
              }
            },
            {
              id: 'g2-3',
              prompt: 'きのう ＿＿ ＿＿ ★ ＿＿ を {買|か}いました。',
              choices: ['で', 'おかし', 'デパート', 'あまい'],
              answer: 3,
              explanation: {
                vi: 'デパート で あまい おかし を かいました (hôm qua tôi mua bánh kẹo ngọt ở cửa hàng bách hóa). ★ là あまい.',
                en: 'デパート で あまい おかし を かいました (Yesterday I bought sweet snacks at the department store). ★ is あまい.'
              }
            },
            {
              id: 'g2-4',
              prompt: 'これは ＿＿ ＿＿ ★ ＿＿ です。',
              choices: ['{本|ほん}', '{友|とも}だち', 'かりた', 'から'],
              answer: 2,
              explanation: {
                vi: 'ともだち から かりた ほん (quyển sách mượn của bạn tôi). ★ là かりた.',
                en: 'ともだち から かりた ほん (a book I borrowed from a friend). ★ is かりた.'
              }
            }
          ]
        },
        {
          id: 'g3',
          kind: 'textGrammar',
          instruction:
            'もんだい３　（１）から（４）に {何|なに}を {入|い}れますか。ぶんしょうの いみを かんがえて、' +
            CHOOSE_ONE_KANJI,
          passages: [
            {
              titleJa: 'わたしの {土|ど}{曜|よう}{日|び}',
              lines: [
                'わたしは {毎|まい}{週|しゅう} {土|ど}{曜|よう}{日|び}に プールへ {行|い}きます。プールは うちの {近|ちか}くに あります。（１） {歩|ある}いて ５{分|ふん}です。',
                '{先|せん}{週|しゅう}の {土|ど}{曜|よう}{日|び}は {友|とも}だち（２） いっしょに {行|い}きました。{友|とも}だちは およぐのが とても じょうずです。わたしは あまり じょうずじゃ ありません。',
                'およいだ {後|あと}で、ふたりで ラーメンを （３）。とても おいしかったです。',
                'こんどの {土|ど}{曜|よう}{日|び}も {友|とも}だちと プールへ （４）。'
              ]
            }
          ],
          questions: [
            {
              id: 'g3-1',
              prompt: '（１）',
              choices: ['うちを', 'うちから', 'うちで', 'うちに'],
              answer: 1,
              explanation: {
                vi: 'Từ nhà đi bộ 5 phút đến hồ bơi: うちから あるいて ５ふん.',
                en: 'The pool is a 5-minute walk from home: うちから あるいて ５ふん.'
              }
            },
            {
              id: 'g3-2',
              prompt: '（２）',
              choices: ['に', 'を', 'と', 'で'],
              answer: 2,
              explanation: {
                vi: 'Cùng với ai đó là Nと いっしょに.',
                en: 'Together with someone is Nと いっしょに.'
              }
            },
            {
              id: 'g3-3',
              prompt: '（３）',
              choices: ['{食|た}べます', '{食|た}べません', '{食|た}べましょう', '{食|た}べました'],
              answer: 3,
              explanation: {
                vi: 'Việc xảy ra thứ bảy tuần trước và câu sau là おいしかったです, nên dùng quá khứ: たべました.',
                en: 'It happened last Saturday and the next sentence is おいしかったです, so use the past: たべました.'
              }
            },
            {
              id: 'g3-4',
              prompt: '（４）',
              choices: [
                '{行|い}きたいです',
                '{行|い}きました',
                '{行|い}って いました',
                '{行|い}きませんでした'
              ],
              answer: 0,
              explanation: {
                vi: 'こんどの どようび là thứ bảy sắp tới, nên nói mong muốn trong tương lai: いきたいです.',
                en: 'こんどの どようび is this coming Saturday, so the sentence says what the writer wants to do: いきたいです.'
              }
            }
          ]
        },
        {
          id: 'g4',
          kind: 'shortReading',
          instruction:
            'もんだい４　つぎの （１）と（２）の ぶんしょうを {読|よ}んで、しつもんに こたえて ください。こたえは、' +
            CHOOSE_ONE_KANJI,
          passages: [
            {
              titleJa: '（１）',
              lines: [
                '{今日|きょう}は {朝|あさ}から {雨|あめ}でした。わたしは いつも じてんしゃで {学|がっ}{校|こう}へ {行|い}きますが、{今日|きょう}は バスで {行|い}きました。バスは {人|ひと}が とても おおかったです。{午|ご}{後|ご}は {雨|あめ}が やみましたから、{友|とも}だちと {歩|ある}いて {帰|かえ}りました。それから、うちで あたたかい こうちゃを {飲|の}みました。'
              ]
            },
            {
              titleJa: '（２）',
              lines: [
                'りゅうがくせいの みなさんへ',
                'あしたの テストは ９{時|じ}からです。８{時|じ}５０{分|ぷん}までに きょうしつに {来|き}て ください。えんぴつと けしゴムを もって {来|き}て ください。じしょは つかいません。テストは １２{時|じ}に おわります。{午|ご}{後|ご}の じゅぎょうは ありません。'
              ]
            }
          ],
          questions: [
            {
              id: 'g4-1',
              prompt:
                '（１）「わたし」は {今日|きょう}、{何|なに}で {学|がっ}{校|こう}へ {行|い}きましたか。',
              choices: ['じてんしゃ', '{電|でん}{車|しゃ}', 'バス', '{歩|ある}いて'],
              answer: 2,
              explanation: {
                vi: 'Thường đi xe đạp, nhưng hôm nay mưa nên đi xe buýt. Đi bộ chỉ là lúc về.',
                en: 'Usually by bike, but today it rained, so by bus. Walking was only the way home.'
              }
            },
            {
              id: 'g4-2',
              prompt: '（２）{学|がく}{生|せい}は あした {何|なに}を しますか。',
              choices: [
                '９{時|じ}に きょうしつに {来|き}ます。',
                'テストで じしょを つかいます。',
                '８{時|じ}５０{分|ぷん}までに きょうしつに {来|き}ます。',
                '{午|ご}{後|ご}、じゅぎょうに {出|で}ます。'
              ],
              answer: 2,
              explanation: {
                vi: 'Bài kiểm tra bắt đầu lúc 9 giờ, nhưng phải có mặt ở lớp trước 8 giờ 50. Không dùng từ điển, buổi chiều không có tiết học.',
                en: 'The test starts at 9:00, but they have to be in the room by 8:50. No dictionary, and no afternoon class.'
              }
            }
          ]
        },
        {
          id: 'g5',
          kind: 'midReading',
          instruction:
            'もんだい５　つぎの ぶんしょうを {読|よ}んで、しつもんに こたえて ください。こたえは、' +
            CHOOSE_ONE_KANJI,
          passages: [
            {
              titleJa: 'わたしの かぞく',
              lines: [
                'わたしは マリアです。フィリピンから {来|き}ました。{今|いま} とうきょうの {大|だい}{学|がく}で {日|に}{本|ほん}{語|ご}を べんきょうして います。ひとりで アパートに すんで います。',
                'わたしの かぞくは ５{人|にん}です。{父|ちち}と {母|はは}と {兄|あに}と いもうとと わたしです。{父|ちち}は びょういんで はたらいて います。いしゃです。{母|はは}は りょうりが じょうずです。{兄|あに}は ぎんこういんです。いもうとは {高|こう}{校|こう}{生|せい}です。',
                '{日|に}{本|ほん}に {来|き}た ときは、{友|とも}だちが いませんでしたから、とても さびしかったです。でも、{今|いま}は {大|だい}{学|がく}に {友|とも}だちが たくさん います。{毎|まい}ばん {母|はは}と {電|でん}{話|わ}で {話|はな}します。',
                'こんどの なつやすみに、{母|はは}と いもうとが {日|に}{本|ほん}へ {来|き}ます。{三|さん}{人|にん}で きょうとへ {行|い}って、ふるい おてらを {見|み}たいです。'
              ]
            }
          ],
          questions: [
            {
              id: 'g5-1',
              prompt:
                'マリアさんは {日|に}{本|ほん}に {来|き}た とき、どうして さびしかったですか。',
              choices: [
                'かぞくが ５{人|にん}だから',
                '{友|とも}だちが いなかったから',
                'お{父|とう}さんが いしゃだから',
                'まいばん お{母|かあ}さんと {電|でん}{話|わ}で {話|はな}すから'
              ],
              answer: 1,
              explanation: {
                vi: '友だちが いませんでしたから、とても さびしかったです: lúc đó Maria chưa có bạn bè. Các ý khác có trong bài nhưng không phải lý do Maria buồn.',
                en: '友だちが いませんでしたから、とても さびしかったです: she had no friends then. The other choices are in the text, but they are not why she was lonely.'
              }
            },
            {
              id: 'g5-2',
              prompt: 'マリアさんは なつやすみに {何|なに}を したいですか。',
              choices: [
                'フィリピンへ {帰|かえ}って、かぞくに {会|あ}いたいです。',
                '{大|だい}{学|がく}の {友|とも}だちと きょうとへ {行|い}きたいです。',
                'アパートで {日|に}{本|ほん}{語|ご}を べんきょうしたいです。',
                'お{母|かあ}さんと いもうとさんと きょうとへ {行|い}きたいです。'
              ],
              answer: 3,
              explanation: {
                vi: 'Mẹ và em gái sang Nhật, Maria muốn ba người cùng đi Kyoto. Maria không về nước, còn các bạn ở trường đại học không đi cùng.',
                en: 'Her mother and younger sister are coming to Japan, and she wants the three of them to go to Kyoto. She does not go home, and her university friends are not part of the trip.'
              }
            }
          ]
        },
        {
          id: 'g6',
          kind: 'infoRetrieval',
          instruction:
            'もんだい６　みぎの ページを {見|み}て、しつもんに こたえて ください。こたえは、' +
            CHOOSE_ONE_KANJI,
          passages: [
            {
              titleJa: 'さくら スポーツクラブ',
              lines: [
                '・プール：{午|ご}{前|ぜん} ９{時|じ}〜{午|ご}{後|ご} ９{時|じ}（{月|げつ}{曜|よう}{日|び}は {休|やす}み）　１かい ５００{円|えん}',
                '・テニス：{午|ご}{前|ぜん} １０{時|じ}〜{午|ご}{後|ご} ６{時|じ}（{水|すい}{曜|よう}{日|び}は {休|やす}み）　１かい ８００{円|えん}',
                '・ヨガ：{火|か}{曜|よう}{日|び}・{木|もく}{曜|よう}{日|び}　{午|ご}{後|ご} ７{時|じ}〜８{時|じ}　１かい ６００{円|えん}',
                '・ダンス：{水|すい}{曜|よう}{日|び}・{金|きん}{曜|よう}{日|び}　{午|ご}{後|ご} ５{時|じ}〜６{時|じ}　１かい ６００{円|えん}',
                '※はじめての {人|ひと}は、うけつけで {名|な}{前|まえ}と {電|でん}{話|わ}ばんごうを {書|か}いて ください。'
              ]
            }
          ],
          questions: [
            {
              id: 'g6-1',
              prompt:
                'リンさんは しごとの {後|あと}、{午|ご}{後|ご} ７{時|じ}から スポーツを したいです。{今日|きょう}は {水|すい}{曜|よう}{日|び}です。リンさんは {何|なに}が できますか。',
              choices: ['テニス', 'ヨガ', 'プール', 'ダンス'],
              answer: 2,
              explanation: {
                vi: 'Thứ tư lúc 7 giờ tối hồ bơi vẫn mở (chỉ nghỉ thứ hai). Tennis nghỉ thứ tư, yoga chỉ có thứ ba và thứ năm, còn lớp nhảy thứ tư kết thúc lúc 6 giờ.',
                en: 'The pool is open at 7 p.m. on Wednesday (it closes only on Mondays). There is no tennis on Wednesday, yoga is only on Tuesday and Thursday, and the Wednesday dance class ends at 6.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'listening',
      title: {
        vi: 'Nghe hiểu',
        en: 'Listening'
      },
      titleJa: 'ちょうかい',
      minutes: 30,
      score: 'listening',
      mondai: [
        {
          id: 'l1',
          kind: 'taskListening',
          instruction:
            'もんだい１では、はじめに しつもんを きいて ください。それから はなしを きいて、もんだいようしの １から４の なかから、いちばん いい ものを ひとつ えらんで ください。',
          instructionTranslation: {
            vi: 'Ở phần 1, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4 trong đề.',
            en: 'In part 1, first listen to the question. Then listen to the conversation and choose the best answer from 1 to 4 in the question booklet.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l1-example',
            script: [
              {
                ja: 'おとこの ひとと おんなの ひとが はなして います。おとこの ひとは あした どこへ いきますか。',
                translation: {
                  vi: 'Một người nam và một người nữ đang nói chuyện. Ngày mai người nam đi đâu?',
                  en: 'A man and a woman are talking. Where is the man going tomorrow?'
                }
              },
              {
                speakerId: 'f',
                ja: 'あした どこかへ いきますか。'
              },
              {
                speakerId: 'm',
                ja: 'ええ、としょかんへ いきます。'
              },
              {
                speakerId: 'f',
                ja: 'デパートへは いきませんか。'
              },
              {
                speakerId: 'm',
                ja: 'デパートは あさって いきます。'
              }
            ],
            scriptQuestion: 'おとこの ひとは あした どこへ いきますか。',
            scriptQuestionTranslation: {
              vi: 'Ngày mai người nam đi đâu?',
              en: 'Where is the man going tomorrow?'
            },
            choices: ['デパート', 'としょかん', 'がっこう', 'ゆうびんきょく'],
            answer: 1,
            explanation: {
              vi: 'Ngày mai anh ấy đi thư viện, còn ngày kia mới đi cửa hàng bách hóa.',
              en: 'Tomorrow he goes to the library, the department store the day after.'
            }
          },
          questions: [
            {
              id: 'l1-1',
              script: [
                {
                  ja: 'みせで おとこの ひとと おんなの ひとが はなして います。おとこの ひとは なにを かいますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'あしたの パーティーの のみものは なにが いいですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ジュースと ビールを かいましょうか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ビールは もう ありますよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。じゃあ、ジュースと おちゃを かいます。'
                },
                {
                  speakerId: 'f',
                  ja: 'おちゃも うちに ありますから、だいじょうぶです。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかりました。'
                }
              ],
              scriptQuestion: 'おとこの ひとは なにを かいますか。',
              choices: ['ジュース', 'ジュースと ビール', 'ジュースと おちゃ', 'ビールと おちゃ'],
              choicePictures: [
                {
                  kind: 'items',
                  items: ['juice']
                },
                {
                  kind: 'items',
                  items: ['juice', 'beer']
                },
                {
                  kind: 'items',
                  items: ['juice', 'tea']
                },
                {
                  kind: 'items',
                  items: ['beer', 'tea']
                }
              ],
              answer: 0,
              explanation: {
                vi: 'Bia và trà ở nhà đã có, nên anh ấy chỉ mua nước trái cây.',
                en: 'There is already beer and tea at home, so he buys only juice.'
              }
            },
            {
              id: 'l1-2',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが でんわで はなして います。ふたりは あした なんじに あいますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'あしたの えいがは ２じからですね。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。１じはんに えきで あいませんか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ちょっと はやいですね。１じ４５ふんは どうですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'えきから えいがかんまで ２０ぷん かかりますよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。じゃあ、１じはんに しましょう。'
                }
              ],
              scriptQuestion: 'ふたりは あした なんじに あいますか。',
              choices: ['１じ', '１じはん', '１じ４５ふん', '２じ'],
              choicePictures: [
                {
                  kind: 'clock',
                  hour: 1,
                  minute: 0
                },
                {
                  kind: 'clock',
                  hour: 1,
                  minute: 30
                },
                {
                  kind: 'clock',
                  hour: 1,
                  minute: 45
                },
                {
                  kind: 'clock',
                  hour: 2,
                  minute: 0
                }
              ],
              answer: 1,
              explanation: {
                vi: 'Từ ga đến rạp mất 20 phút nên 1 giờ 45 là muộn. Cuối cùng hai người hẹn 1 giờ rưỡi (１じはん).',
                en: 'It takes 20 minutes to the cinema, so 1:45 is too late. They settle on 1:30 (１じはん).'
              }
            },
            {
              id: 'l1-3',
              script: [
                {
                  ja: 'がっこうで せんせいと がくせいが はなして います。がくせいは これから なにを しますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'リーさん、すみませんが、この ほんを としょしつへ もって いって ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。'
                },
                {
                  speakerId: 'f',
                  ja: 'それから、きょうしつの まどを しめて ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'まどは さっき しめました。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうですか。ありがとう。じゃあ、ほんを おねがいします。'
                }
              ],
              scriptQuestion: 'がくせいは これから なにを しますか。',
              choices: [
                'まどを しめる',
                'きょうしつを そうじする',
                'としょしつへ ほんを もって いく',
                'せんせいに ほんを かえす'
              ],
              answer: 2,
              explanation: {
                vi: 'Cửa sổ đã đóng rồi, nên việc còn lại là mang sách đến thư viện.',
                en: 'He already closed the window, so what is left is taking the book to the library.'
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
                {
                  speakerId: 'f',
                  ja: 'そうですか。'
                },
                {
                  speakerId: 'm',
                  ja: '５ばんの バスも びょういんの まえに とまりますよ。５ばんは すぐ きます。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、５ばんに のります。ありがとうございました。'
                }
              ],
              scriptQuestion: 'おんなの ひとは なんばんの バスに のりますか。',
              choices: ['１ばん', '３ばん', '８ばん', '５ばん'],
              choicePictures: [
                {
                  kind: 'bus',
                  number: 1
                },
                {
                  kind: 'bus',
                  number: 3
                },
                {
                  kind: 'bus',
                  number: 8
                },
                {
                  kind: 'bus',
                  number: 5
                }
              ],
              answer: 3,
              explanation: {
                vi: 'Xe số 3 vừa chạy, chuyến sau phải chờ 30 phút. Xe số 5 cũng dừng trước bệnh viện và sắp đến.',
                en: 'Bus 3 just left and the next is in 30 minutes. Bus 5 also stops at the hospital and comes soon.'
              }
            },
            {
              id: 'l1-5',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは あした なにを もって いきますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'あしたの ピクニック、たのしみですね。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。わたしは おべんとうを もって いきます。'
                },
                {
                  speakerId: 'm',
                  ja: 'おべんとうは ぼくが かいますよ。くだものを もって きて ください。'
                },
                {
                  speakerId: 'f',
                  ja: 'わかりました。のみものは？'
                },
                {
                  speakerId: 'm',
                  ja: 'のみものは やまださんが もって きます。'
                }
              ],
              scriptQuestion: 'おんなの ひとは あした なにを もって いきますか。',
              choices: ['おべんとう', 'くだもの', 'のみもの', 'おべんとうと くだもの'],
              choicePictures: [
                {
                  kind: 'items',
                  items: ['bento']
                },
                {
                  kind: 'items',
                  items: ['fruit']
                },
                {
                  kind: 'items',
                  items: ['drink']
                },
                {
                  kind: 'items',
                  items: ['bento', 'fruit']
                }
              ],
              answer: 1,
              explanation: {
                vi: 'Cơm hộp anh ấy mua, đồ uống anh Yamada mang, nên chị ấy mang trái cây.',
                en: 'He buys the lunch boxes and Mr. Yamada brings drinks, so she brings fruit.'
              }
            },
            {
              id: 'l1-6',
              script: [
                {
                  ja: 'うちで おんなの ひとと おとこの ひとが はなして います。おとこの ひとは はなを どこに おきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'その はなを テーブルの うえに おいて ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'テーブルの うえは ちょっと せまいですね。まどの ところは どうですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'まどの ところは あついですから、だめです。じゃあ、テレビの よこに おいて ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。'
                }
              ],
              scriptQuestion: 'おとこの ひとは はなを どこに おきますか。',
              choices: ['テレビの よこ', 'テーブルの うえ', 'まどの ところ', 'テレビの うえ'],
              choicePictures: [
                {
                  kind: 'place',
                  place: 'tvSide'
                },
                {
                  kind: 'place',
                  place: 'table'
                },
                {
                  kind: 'place',
                  place: 'window'
                },
                {
                  kind: 'place',
                  place: 'tvTop'
                }
              ],
              answer: 0,
              explanation: {
                vi: 'Trên bàn chật, cạnh cửa sổ thì nóng, nên đặt cạnh tivi.',
                en: 'The table is too small and the window is too hot, so next to the TV.'
              }
            },
            {
              id: 'l1-7',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。ふたりは いつ テニスを しますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'こんしゅうの どようび、いっしょに テニスを しませんか。'
                },
                {
                  speakerId: 'f',
                  ja: 'どようびは アルバイトが あります。にちようびは どうですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'にちようびは あめですよ。らいしゅうの どようびは？'
                },
                {
                  speakerId: 'f',
                  ja: 'いいですよ。そう しましょう。'
                }
              ],
              scriptQuestion: 'ふたりは いつ テニスを しますか。',
              choices: [
                'こんしゅうの どようび',
                'こんしゅうの にちようび',
                'らいしゅうの どようび',
                'らいしゅうの にちようび'
              ],
              choicePictures: [
                {
                  kind: 'calendar',
                  week: 'this',
                  day: 'sat'
                },
                {
                  kind: 'calendar',
                  week: 'this',
                  day: 'sun'
                },
                {
                  kind: 'calendar',
                  week: 'next',
                  day: 'sat'
                },
                {
                  kind: 'calendar',
                  week: 'next',
                  day: 'sun'
                }
              ],
              answer: 2,
              explanation: {
                vi: 'Thứ bảy này chị ấy đi làm thêm, chủ nhật trời mưa, nên hẹn thứ bảy tuần sau.',
                en: 'She works part-time this Saturday and it will rain on Sunday, so they choose Saturday of next week.'
              }
            }
          ]
        },
        {
          id: 'l2',
          kind: 'pointListening',
          instruction:
            'もんだい２では、はじめに しつもんを きいて ください。それから はなしを きいて、もんだいようしの １から４の なかから、いちばん いい ものを ひとつ えらんで ください。',
          instructionTranslation: {
            vi: 'Ở phần 2, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4 trong đề.',
            en: 'In part 2, first listen to the question. Then listen to the conversation and choose the best answer from 1 to 4 in the question booklet.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l2-example',
            script: [
              {
                ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは きのう なにを しましたか。',
                translation: {
                  vi: 'Một người nam và một người nữ đang nói chuyện. Hôm qua người nữ làm gì?',
                  en: 'A man and a woman are talking. What did the woman do yesterday?'
                }
              },
              {
                speakerId: 'm',
                ja: 'きのうは なにを しましたか。'
              },
              {
                speakerId: 'f',
                ja: 'ともだちと プールへ いって、およぎました。'
              },
              {
                speakerId: 'm',
                ja: 'いいですね。えいがは みませんでしたか。'
              },
              {
                speakerId: 'f',
                ja: 'えいがは らいしゅう みます。'
              }
            ],
            scriptQuestion: 'おんなの ひとは きのう なにを しましたか。',
            scriptQuestionTranslation: {
              vi: 'Hôm qua người nữ làm gì?',
              en: 'What did the woman do yesterday?'
            },
            choices: [
              'えいがを みました',
              'プールで およぎました',
              'かいものを しました',
              'べんきょうを しました'
            ],
            answer: 1,
            explanation: {
              vi: 'Hôm qua cô ấy đi bơi với bạn. Phim thì tuần sau mới xem.',
              en: 'Yesterday she went swimming with a friend. The film is next week.'
            }
          },
          questions: [
            {
              id: 'l2-1',
              script: [
                {
                  ja: 'がっこうで おとこの がくせいと おんなの がくせいが はなして います。おとこの がくせいは どうして きのう がっこうを やすみましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'きのう、どうして がっこうを やすみましたか。かぜですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、わたしは げんきです。ははが びょうきでしたから、いっしょに びょういんへ いきました。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうですか。おかあさんは だいじょうぶですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい、もう だいじょうぶです。'
                }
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
                vi: 'Bạn ấy không ốm. Mẹ bị ốm nên bạn ấy đưa mẹ đi bệnh viện.',
                en: 'He is fine himself. His mother was ill and he took her to the hospital.'
              }
            },
            {
              id: 'l2-2',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとの かぞくは なんにんですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'やまださんの ごかぞくは なんにんですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'りょうしんと あねと わたしです。'
                },
                {
                  speakerId: 'f',
                  ja: 'おにいさんも いますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、あには いません。でも、うちには いぬが います。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいですね。いぬの なまえは なんですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ハチです。とても かわいいですよ。'
                }
              ],
              scriptQuestion: 'おとこの ひとの かぞくは なんにんですか。',
              choices: ['２にん', '３にん', '５にん', '４にん'],
              answer: 3,
              explanation: {
                vi: 'りょうしん (bố mẹ), chị gái và anh ấy: 4 người. Con chó không đếm bằng にん.',
                en: 'りょうしん (both parents), his older sister and himself: four people. The dog is not counted with にん.'
              }
            },
            {
              id: 'l2-3',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。くるまの かぎは どこに ありましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'あれ、くるまの かぎが ありません。'
                },
                {
                  speakerId: 'f',
                  ja: 'かばんの なかは みましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ええ。かばんの なかには ありません。つくえの うえにも ありません。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、くるまの なかは？'
                },
                {
                  speakerId: 'm',
                  ja: 'くるまの なかも さっき みました。'
                },
                {
                  speakerId: 'f',
                  ja: 'あ、ドアの ところに ありますよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'あ、ほんとうですね。ありがとう。'
                }
              ],
              scriptQuestion: 'くるまの かぎは どこに ありましたか。',
              choices: ['かばんの なか', 'つくえの うえ', 'ドアの ところ', 'くるまの なか'],
              answer: 2,
              explanation: {
                vi: 'Không có trong cặp, cũng không có trên bàn. Chị ấy thấy chìa khóa ở chỗ cửa ra vào.',
                en: 'Not in the bag or on the desk. She finds it by the door.'
              }
            },
            {
              id: 'l2-4',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは けさ なんじに おきましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'げんきが ありませんね。きのう おそく ねましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、１１{時|じ}に ねました。でも、けさ とても はやく おきました。'
                },
                {
                  speakerId: 'm',
                  ja: 'いつもは なんじに おきますか。'
                },
                {
                  speakerId: 'f',
                  ja: '６じです。でも、けさは ４{時|じ}に おきました。となりの いぬが うるさかったですから。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。わたしは けさ ７じまで ねて いました。'
                }
              ],
              scriptQuestion: 'おんなの ひとは けさ なんじに おきましたか。',
              choices: ['４じ', '５じ', '６じ', '７じ'],
              answer: 0,
              explanation: {
                vi: 'Bình thường chị ấy dậy lúc 6 giờ, nhưng sáng nay dậy lúc 4 giờ vì chó nhà bên ồn.',
                en: 'She usually gets up at 6, but this morning at 4 because of the dog next door.'
              }
            },
            {
              id: 'l2-5',
              script: [
                {
                  ja: 'みせで おんなの ひとと みせの ひとが はなして います。おんなの ひとは ぜんぶで いくら はらいますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません、この りんごは いくらですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ひとつ １００えんです。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、みっつ ください。それから、その みかんも ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'みかんは ひとつ ５０えんです。いくつですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ふたつ ください。バナナは いくらですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'バナナは ２００えんです。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、バナナは きょうは かいません。'
                }
              ],
              scriptQuestion: 'おんなの ひとは ぜんぶで いくら はらいますか。',
              choices: ['３００えん', '４００えん', '３５０えん', '６００えん'],
              answer: 1,
              explanation: {
                vi: 'Ba quả táo (300 yên) và hai quả quýt (100 yên) là 400 yên. Người nữ không mua chuối, nếu mua thì thành 600 yên.',
                en: 'Three apples (300 yen) and two mandarins (100 yen): 400 yen. She does not buy the bananas; with them it would be 600 yen.'
              }
            },
            {
              id: 'l2-6',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとは にちようび なにを しましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'にちようびは なにを しましたか。やまへ いきましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いきたかったですが、あめでしたから、いきませんでした。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、ともだちに あいましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、うちで ほんを よみました。とても おもしろい ほんでした。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうですか。わたしは ともだちと えいがを みました。'
                }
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
                vi: 'Anh ấy muốn đi núi nhưng trời mưa nên ở nhà đọc sách. Xem phim là việc của chị ấy.',
                en: 'He wanted to go to the mountains, but it rained, so he read at home. The film was what she did.'
              }
            }
          ]
        },
        {
          id: 'l3',
          kind: 'utteranceListening',
          instruction:
            'もんだい３では、えを みながら しつもんを きいて ください。やじるしの ひとは なんと いいますか。１から３の なかから、いちばん いい ものを ひとつ えらんで ください。',
          instructionTranslation: {
            vi: 'Ở phần 3, hãy vừa nhìn tranh vừa nghe câu hỏi. Người có mũi tên sẽ nói gì? Chọn một đáp án đúng nhất từ 1 đến 3.',
            en: 'In part 3, look at the picture and listen to the question. What does the person with the arrow say? Choose the best answer from 1 to 3.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l3-example',
            situation: 'あさ、がっこうで せんせいに あいました。',
            situationPicture: 'greetTeacher',
            script: [
              {
                ja: 'あさ、せんせいに あいました。なんと いいますか。',
                translation: {
                  vi: 'Buổi sáng, bạn gặp giáo viên. Bạn nói thế nào?',
                  en: 'You meet your teacher in the morning. What do you say?'
                }
              }
            ],
            spokenChoices: ['おはようございます。', 'こんばんは。', 'おやすみなさい。'],
            answer: 0,
            explanation: {
              vi: 'Buổi sáng chào bằng おはようございます.',
              en: 'In the morning you greet with おはようございます.'
            }
          },
          questions: [
            {
              id: 'l3-1',
              situation: 'きょうしつで ともだちの ペンを かりたいです。',
              situationPicture: 'borrowPen',
              script: [{ ja: 'ともだちの ペンを かりたいです。なんと いいますか。' }],
              spokenChoices: [
                'ペンを かして ください。',
                'ペンを かりて ください。',
                'ペンを かしましょうか。'
              ],
              answer: 0,
              explanation: {
                vi: 'Muốn mượn thì nhờ người kia cho mượn: かして ください. かりて ください là bảo người kia đi mượn.',
                en: 'To borrow, ask the other person to lend: かして ください. かりて ください asks them to borrow.'
              }
            },
            {
              id: 'l3-2',
              situation: 'いま うちに かえりました。',
              situationPicture: 'comeHome',
              script: [{ ja: 'うちに かえりました。なんと いいますか。' }],
              spokenChoices: ['いって きます。', 'ただいま。', 'おかえりなさい。'],
              answer: 1,
              explanation: {
                vi: 'Về đến nhà thì nói ただいま. おかえりなさい là câu người trong nhà đáp lại.',
                en: 'Coming home you say ただいま. おかえりなさい is what the family answers.'
              }
            },
            {
              id: 'l3-3',
              situation: 'ごはんを ぜんぶ たべました。',
              situationPicture: 'finishMeal',
              script: [{ ja: 'ごはんを たべました。なんと いいますか。' }],
              spokenChoices: ['いただきます。', 'おいしかったですか。', 'ごちそうさまでした。'],
              answer: 2,
              explanation: {
                vi: 'Ăn xong thì nói ごちそうさまでした. いただきます nói trước khi ăn.',
                en: 'After eating you say ごちそうさまでした. いただきます is said before eating.'
              }
            },
            {
              id: 'l3-4',
              situation: 'みせで、たなの セーターを みたいです。',
              situationPicture: 'shopSweater',
              script: [{ ja: 'みせで セーターを みたいです。なんと いいますか。' }],
              spokenChoices: [
                'その セーターを みせて ください。',
                'その セーターを みて ください。',
                'その セーターを みましょう。'
              ],
              answer: 0,
              explanation: {
                vi: 'Nhờ nhân viên cho xem: みせて ください. みて ください là bảo nhân viên tự xem.',
                en: 'Ask the clerk to show it: みせて ください. みて ください asks the clerk to look.'
              }
            },
            {
              id: 'l3-5',
              situation: 'ともだちが おもい にもつを もって います。',
              situationPicture: 'heavyBag',
              script: [{ ja: 'ともだちが おもい にもつを もって います。なんと いいますか。' }],
              spokenChoices: ['もって ください。', 'もちませんか。', 'もちましょうか。'],
              answer: 2,
              explanation: {
                vi: 'Đề nghị giúp dùng V-ましょうか: もちましょうか (để tôi xách giúp nhé?).',
                en: 'Offering to help is V-ましょうか: もちましょうか (shall I carry it?).'
              }
            }
          ]
        },
        {
          id: 'l4',
          kind: 'quickResponse',
          instruction:
            'もんだい４は、えなどが ありません。ぶんを きいて、１から３の なかから、いちばん いい ものを ひとつ えらんで ください。',
          instructionTranslation: {
            vi: 'Phần 4 không có tranh. Hãy nghe câu nói và chọn một đáp án đúng nhất từ 1 đến 3.',
            en: 'Part 4 has no pictures. Listen to the sentence and choose the best answer from 1 to 3.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l4-example',
            script: [
              {
                speakerId: 'm',
                ja: 'おげんきですか。'
              }
            ],
            spokenChoices: ['はい、げんきです。', 'はい、そうです。', 'いいえ、ちがいます。'],
            answer: 0,
            explanation: {
              vi: 'おげんきですか hỏi thăm sức khỏe: はい、げんきです.',
              en: 'おげんきですか asks how you are: はい、げんきです.'
            }
          },
          questions: [
            {
              id: 'l4-1',
              script: [
                {
                  speakerId: 'f',
                  ja: 'しゅくだいは もう おわりましたか。'
                }
              ],
              spokenChoices: [
                'はい、まだです。',
                'いいえ、まだです。',
                'いいえ、もう おわりました。'
              ],
              answer: 1,
              explanation: {
                vi: 'Chưa làm xong: いいえ、まだです. はい không đi với まだ, còn いいえ không đi với おわりました.',
                en: 'Not finished yet: いいえ、まだです. はい does not go with まだ, and いいえ does not go with おわりました.'
              }
            },
            {
              id: 'l4-2',
              script: [
                {
                  speakerId: 'm',
                  ja: 'いつ にほんへ きましたか。'
                }
              ],
              spokenChoices: [
                'せんげつ きました。',
                'ひこうきで きました。',
                'ひとりで きました。'
              ],
              answer: 0,
              explanation: {
                vi: 'いつ hỏi khi nào: せんげつ (tháng trước).',
                en: 'いつ asks when: せんげつ (last month).'
              }
            },
            {
              id: 'l4-3',
              script: [
                {
                  speakerId: 'f',
                  ja: 'コーヒーを もう いっぱい いかがですか。'
                }
              ],
              spokenChoices: [
                'はい、いかがです。',
                'はい、のみませんでした。',
                'いいえ、けっこうです。'
              ],
              answer: 2,
              explanation: {
                vi: 'Từ chối lời mời một cách lịch sự: いいえ、けっこうです.',
                en: 'To turn down an offer politely: いいえ、けっこうです.'
              }
            },
            {
              id: 'l4-4',
              script: [
                {
                  speakerId: 'm',
                  ja: 'うちから かいしゃまで どのくらい かかりますか。'
                }
              ],
              spokenChoices: [
                'でんしゃで いきます。',
                '３０ぷんぐらいです。',
                'えきの ちかくです。'
              ],
              answer: 1,
              explanation: {
                vi: 'どのくらい かかりますか hỏi mất bao lâu: khoảng 30 phút.',
                en: 'どのくらい かかりますか asks how long it takes: about 30 minutes.'
              }
            },
            {
              id: 'l4-5',
              script: [
                {
                  speakerId: 'f',
                  ja: 'きのうの パーティーは どうでしたか。'
                }
              ],
              spokenChoices: ['あしたです。', 'とても たのしかったです。', 'ともだちの うちです。'],
              answer: 1,
              explanation: {
                vi: 'どうでしたか hỏi thấy thế nào, ở thì quá khứ: たのしかったです.',
                en: 'どうでしたか asks how it was, in the past: たのしかったです.'
              }
            },
            {
              id: 'l4-6',
              script: [
                {
                  speakerId: 'm',
                  ja: 'いっしょに ひるごはんを たべませんか。'
                }
              ],
              spokenChoices: ['ええ、たべません。', 'はい、たべました。', 'ええ、いいですね。'],
              answer: 2,
              explanation: {
                vi: 'V-ませんか là lời mời. Nhận lời bằng ええ、いいですね.',
                en: 'V-ませんか is an invitation. Accept with ええ、いいですね.'
              }
            }
          ]
        }
      ]
    }
  ]
};
