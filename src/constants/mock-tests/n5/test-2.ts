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

/** N5 mock test 2, written by hand to the official N5 layout (question types and counts). */
export const n5MockTest2: MockTest<Bilingual> = {
  id: 'test-2',
  title: {
    vi: 'Đề thi thử N5 số 2',
    en: 'N5 mock test 2'
  },
  intro: {
    vi: 'Đề đầy đủ thứ hai với câu hỏi mới hoàn toàn: cách đọc số, trợ từ, mẩu nhắn, lịch lớp học và hội thoại hằng ngày.',
    en: 'A second full paper with all new questions: number readings, particles, short notes, a class timetable and everyday conversations.'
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
              prompt: 'きのう [[新しい]] くつを かいました。',
              choices: ['あたらしい', 'あらたしい', 'あだらしい', 'あらだしい'],
              answer: 0,
              explanation: {
                vi: '新しい đọc là あたらしい (mới). Chú ý thứ tự た rồi mới đến ら.',
                en: '新しい is read あたらしい (new). Mind the order of た and ら.'
              }
            },
            {
              id: 'v1-2',
              prompt: 'この ほんは [[八百円]]です。',
              choices: ['はちひゃくえん', 'はちびゃくえん', 'はっぴゃくえん', 'はっびゃくえん'],
              answer: 2,
              explanation: {
                vi: '800 đọc là はっぴゃく: 八 thành はっ, 百 thành ぴゃく. Hai số đặc biệt còn lại là さんびゃく (300) và ろっぴゃく (600).',
                en: '800 is はっぴゃく: 八 becomes はっ and 百 becomes ぴゃく. The other special ones are さんびゃく (300) and ろっぴゃく (600).'
              }
            },
            {
              id: 'v1-3',
              prompt: 'つくえの [[右]]に かばんが あります。',
              choices: ['ひだり', 'みぎ', 'うえ', 'した'],
              answer: 1,
              explanation: {
                vi: '右 đọc là みぎ (bên phải). ひだり (bên trái) là chữ 左, trông khá giống.',
                en: '右 is みぎ (right). ひだり (left) is 左, which looks similar.'
              }
            },
            {
              id: 'v1-4',
              prompt: 'あねは [[外国]]に すんで います。',
              choices: ['かいこく', 'がいごく', 'かいごく', 'がいこく'],
              answer: 3,
              explanation: {
                vi: '外国 đọc là がいこく (nước ngoài): 外 がい + 国 こく.',
                en: '外国 is read がいこく (a foreign country): 外 がい + 国 こく.'
              }
            },
            {
              id: 'v1-5',
              prompt: '[[木よう日]]に テストが あります。',
              choices: ['かようび', 'もくようび', 'すいようび', 'きんようび'],
              answer: 1,
              explanation: {
                vi: '木よう日 đọc là もくようび (thứ năm). かようび là 火, すいようび là 水, きんようび là 金.',
                en: '木よう日 is read もくようび (Thursday). かようび is 火, すいようび is 水, and きんようび is 金.'
              }
            },
            {
              id: 'v1-6',
              prompt: 'ここに [[名前]]を かいて ください。',
              choices: ['なまえ', 'なまい', 'めいまえ', 'なめえ'],
              answer: 0,
              explanation: {
                vi: '名前 đọc là なまえ (tên): 名 な + 前 まえ.',
                en: '名前 is read なまえ (name): 名 な + 前 まえ.'
              }
            },
            {
              id: 'v1-7',
              prompt: 'どうぞ、へやに [[入って]] ください。',
              choices: ['いって', 'のって', 'たって', 'はいって'],
              answer: 3,
              explanation: {
                vi: '入って đọc là はいって, từ 入る (はいる, đi vào). いって là 行って hoặc 言って.',
                en: '入って is はいって, from 入る (はいる, to go in). いって is 行って or 言って.'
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
              prompt: 'ちちは まいあさ [[しんぶん]]を よみます。',
              choices: ['新間', '新聞', '親聞', '新問'],
              answer: 1,
              explanation: {
                vi: 'しんぶん (báo) viết là 新聞. Chữ 聞 có 耳 (tai) trong cổng, còn 間 có 日 và 問 có 口.',
                en: 'しんぶん (newspaper) is 新聞. 聞 has an ear 耳 inside the gate, 間 has 日 and 問 has 口.'
              }
            },
            {
              id: 'v2-2',
              prompt: '[[れすとらん]]で ばんごはんを たべました。',
              choices: ['レヌトラン', 'ルストラン', 'レストラン', 'レストテン'],
              answer: 2,
              explanation: {
                vi: 'Nhà hàng viết là レストラン. Dễ nhầm ス với ヌ, レ với ル, ラ với テ.',
                en: 'Restaurant is レストラン. Look out for ス and ヌ, レ and ル, ラ and テ.'
              }
            },
            {
              id: 'v2-3',
              prompt: 'この かばんは [[おおきい]]です。',
              choices: ['太きい', '犬きい', '天きい', '大きい'],
              answer: 3,
              explanation: {
                vi: 'おおきい (to, lớn) viết là 大きい. 太 có dấu chấm ở dưới, 犬 (chó) có dấu chấm ở trên, 天 thêm một nét ngang.',
                en: 'おおきい (big) is 大きい. 太 has a dot below, 犬 (dog) a dot on top, 天 one more line.'
              }
            },
            {
              id: 'v2-4',
              prompt: 'ぎんこうは えきの [[にし]]に あります。',
              choices: ['西', '四', '東', '南'],
              answer: 0,
              explanation: {
                vi: 'にし (phía tây) viết là 西. 四 là số bốn, 東 là ひがし (phía đông), 南 là みなみ (phía nam).',
                en: 'にし (west) is 西. 四 is four, 東 is ひがし (east) and 南 is みなみ (south).'
              }
            },
            {
              id: 'v2-5',
              prompt: 'ラジオで ニュースを [[ききました]]。',
              choices: ['間きました', '問きました', '聞きました', '開きました'],
              answer: 2,
              explanation: {
                vi: 'ききました (đã nghe) viết là 聞きました: chữ 耳 (tai) nằm trong 門 (cổng). 間 có chữ 日, 問 có chữ 口, còn 開 nghĩa là mở.',
                en: 'ききました (heard) is 聞きました: an ear 耳 inside the gate 門. 間 has 日, 問 has 口, and 開 means to open.'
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
              prompt: 'わたしの うちには ねこが ２（　　） います。',
              choices: ['にん', 'ひき', 'だい', 'さつ'],
              answer: 1,
              explanation: {
                vi: 'Đếm con vật nhỏ dùng ひき. にん đếm người, だい đếm máy móc, さつ đếm sách.',
                en: 'Small animals are counted with ひき. にん is for people, だい for machines, さつ for books.'
              }
            },
            {
              id: 'v3-2',
              prompt: 'この みちは くるまが おおいですから、（　　）です。',
              choices: ['ひくい', 'すずしい', 'やさしい', 'あぶない'],
              answer: 3,
              explanation: {
                vi: 'Đường nhiều xe nên あぶない (nguy hiểm).',
                en: 'With many cars the road is あぶない (dangerous).'
              }
            },
            {
              id: 'v3-3',
              prompt: 'もう ねますから、でんきを （　　） ください。',
              choices: ['けして', 'しめて', 'ぬいで', 'おりて'],
              answer: 0,
              explanation: {
                vi: 'Tắt đèn là でんきを けす. しめる dùng cho cửa, ぬぐ là cởi quần áo, おりる là xuống xe.',
                en: 'To turn off a light is でんきを けす. しめる is for doors and windows, ぬぐ for taking off clothes, おりる for getting off a train or bus.'
              }
            },
            {
              id: 'v3-4',
              prompt: 'たなかさんは あの めがねを （　　） いる ひとです。',
              choices: ['きて', 'はいて', 'かけて', 'かぶって'],
              answer: 2,
              explanation: {
                vi: 'Đeo kính là めがねを かける. きる dùng cho áo, はく cho giày và quần, かぶる cho mũ.',
                en: 'Glasses go with かける. きる is for the upper body, はく for shoes and trousers, かぶる for hats.'
              }
            },
            {
              id: 'v3-5',
              prompt: 'ことばの いみが わかりませんでしたから、（　　）を つかいました。',
              choices: ['しんぶん', 'じしょ', 'えんぴつ', 'ノート'],
              answer: 1,
              explanation: {
                vi: 'Không hiểu nghĩa của từ thì dùng じしょ (từ điển).',
                en: 'To find out what a word means you use a じしょ (dictionary).'
              }
            },
            {
              id: 'v3-6',
              prompt: 'デパートの ７かいまで （　　）で いきました。',
              choices: ['エレベーター', 'タクシー', 'バス', 'ちかてつ'],
              answer: 0,
              explanation: {
                vi: 'Trong cửa hàng bách hóa, muốn lên tầng 7 thì đi エレベーター (thang máy). Ba phương tiện còn lại dùng để đi lại bên ngoài.',
                en: 'Inside a department store you go up to the 7th floor by エレベーター (elevator). The other three are for going from place to place outside.'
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
              prompt: '[[しごとは ９じに はじまって、５じに おわります。]]',
              choices: [
                '９じまで はたらきます。',
                '５じから はたらきます。',
                '５じかん はたらきます。',
                '９じから ５じまで はたらきます。'
              ],
              answer: 3,
              explanation: {
                vi: 'Bắt đầu (はじまる) lúc 9 giờ và kết thúc (おわる) lúc 5 giờ, tức là từ 9 giờ đến 5 giờ: 〜から〜まで.',
                en: 'It starts (はじまる) at 9 and ends (おわる) at 5, so: from 9 to 5, 〜から〜まで.'
              }
            },
            {
              id: 'v4-2',
              prompt: '[[リーさんは やまださんに えいごを ならいました。]]',
              choices: [
                'リーさんは やまださんに えいごを おしえました。',
                'やまださんは リーさんに えいごを おしえました。',
                'やまださんは リーさんに えいごを ならいました。',
                'リーさんと やまださんは えいごを ならいました。'
              ],
              answer: 1,
              explanation: {
                vi: 'Trong mẫu A は B に ならう thì B là người dạy. Vậy Yamada đã dạy (おしえる) Lee.',
                en: 'In A は B に ならう, B is the teacher. So Yamada taught (おしえる) Lee.'
              }
            },
            {
              id: 'v4-3',
              prompt: '[[きのう せんたくを しました。]]',
              choices: [
                'きのう へやを きれいに しました。',
                'きのう りょうりを つくりました。',
                'きのう ふくを あらいました。',
                'きのう ふくを かいました。'
              ],
              answer: 2,
              explanation: {
                vi: 'せんたく (giặt giũ) là giặt quần áo: ふくを あらう. Dọn phòng là そうじ.',
                en: 'せんたく (laundry) is washing clothes: ふくを あらう. Cleaning a room is そうじ.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'grammar-reading',
      title: {
        vi: 'Kiến thức ngôn ngữ (ngữ pháp) - đọc hiểu',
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
                'わたしは {毎|まい}{日|にち} バス（　　） {学|がっ}{校|こう}へ {行|い}きます。',
              choices: ['を', 'で', 'が', 'に'],
              answer: 1,
              explanation: {
                vi: 'で chỉ phương tiện đi lại: バスで là đi bằng xe buýt.',
                en: 'で marks the means of transport: バスで, by bus.'
              }
            },
            {
              id: 'g1-2',
              prompt: 'きのう デパートで {友|とも}だち（　　） {会|あ}いました。',
              choices: ['に', 'を', 'で', 'へ'],
              answer: 0,
              explanation: {
                vi: '会う đi với に để chỉ người mình gặp: 友だちに 会う. Không dùng を.',
                en: '会う takes に for the person you meet: 友だちに 会う. It never takes を.'
              }
            },
            {
              id: 'g1-3',
              prompt: 'この りんごは ３つ（　　） ３００{円|えん}です。',
              choices: ['に', 'が', 'を', 'で'],
              answer: 3,
              explanation: {
                vi: 'で sau số lượng chỉ tổng cộng: 3 quả hết 300 yên.',
                en: 'で after an amount gives the total: three for 300 yen.'
              }
            },
            {
              id: 'g1-4',
              prompt: 'わたしは コーヒーは {飲|の}みますが、おちゃ（　　） {飲|の}みません。',
              choices: ['へ', 'で', 'は', 'に'],
              answer: 2,
              explanation: {
                vi: 'は dùng để đối chiếu hai thứ: cà phê thì uống, còn trà thì không.',
                en: 'は sets two things against each other: coffee I drink, tea I do not.'
              }
            },
            {
              id: 'g1-5',
              prompt:
                'A「きのうの パーティーに {人|ひと}が {何|なん}{人|にん}（　　） {来|き}ましたか。」\nB「２０{人|にん}です。」',
              choices: ['ぐらい', 'ごろ', 'など', 'より'],
              answer: 0,
              explanation: {
                vi: 'ぐらい là "khoảng" dùng cho số lượng. ごろ chỉ dùng cho thời điểm (３時ごろ).',
                en: 'ぐらい is "about" for an amount. ごろ is "about" for a point in time only (３時ごろ).'
              }
            },
            {
              id: 'g1-6',
              prompt: 'A「{日|に}{本|ほん}の なつは （　　）ですか。」\nB「とても あついです。」',
              choices: ['どの', 'いつ', 'どれ', 'どう'],
              answer: 3,
              explanation: {
                vi: 'どうですか hỏi thứ gì đó như thế nào, và câu trả lời là "rất nóng". いつ hỏi khi nào, どれ hỏi cái nào, còn どの phải có danh từ theo ngay sau.',
                en: 'どうですか asks what something is like, and the answer is "very hot". いつ asks when, どれ asks which one, and どの needs a noun right after it.'
              }
            },
            {
              id: 'g1-7',
              prompt: 'ここは としょかんですから、{大|おお}きい こえで （　　） ください。',
              choices: [
                '{話|はな}さなくて',
                '{話|はな}さないで',
                '{話|はな}さない',
                '{話|はな}しないで'
              ],
              answer: 1,
              explanation: {
                vi: 'V-ないで ください là yêu cầu ai đó đừng làm gì. 話す chia thành 話さない.',
                en: 'V-ないで ください asks someone not to do something. 話す becomes 話さない.'
              }
            },
            {
              id: 'g1-8',
              prompt:
                'A「すみません、リーさんは いますか。」\nB「リーさんは {今|いま} へやで （　　）。」\nA「そうですか。じゃあ、また {後|あと}で {来|き}ます。」',
              choices: ['ねませんか', 'ねて ください', 'ねて います', 'ねましょう'],
              answer: 2,
              explanation: {
                vi: 'V-て います chỉ việc đang diễn ra lúc này (今): Lee đang ngủ.',
                en: 'V-て います says what is going on now (今): Lee is sleeping.'
              }
            },
            {
              id: 'g1-9',
              prompt:
                '{中|なか}{川|がわ}「{日|にち}{曜|よう}{日|び}に いっしょに {山|やま}へ {行|い}きませんか。」\nリー「いいですね。（　　）。」',
              choices: [
                '{行|い}きましょう',
                '{行|い}きました',
                '{行|い}きません',
                '{行|い}って います'
              ],
              answer: 0,
              explanation: {
                vi: 'Nhận lời rủ 〜ませんか thì đáp いいですね, 〜ましょう.',
                en: 'To accept an invitation with 〜ませんか, answer いいですね, 〜ましょう.'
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
              prompt: 'これは わたしが ＿＿ ＿＿ ★ ＿＿ です。',
              choices: ['しゃしん', 'で', 'きょうと', 'とった'],
              answer: 3,
              explanation: {
                vi: 'これは わたしが きょうと で とった しゃしん です。(Đây là tấm ảnh tôi chụp ở Kyoto.) Mệnh đề わたしが とった đứng trước danh từ.',
                en: 'これは わたしが きょうと で とった しゃしん です。(This is a photo I took in Kyoto.) The clause わたしが とった comes before the noun.'
              }
            },
            {
              id: 'g2-2',
              prompt: '{来|らい}{週|しゅう} {母|はは}が わたしの ＿＿ ＿＿ ★ ＿＿ {来|き}ます。',
              choices: ['へ', 'あそび', 'うち', 'に'],
              answer: 1,
              explanation: {
                vi: '来週 母が わたしの うち へ あそび に 来ます。(Tuần sau mẹ đến nhà tôi chơi.) Mục đích: V-ます bỏ ます + に 来る.',
                en: '来週 母が わたしの うち へ あそび に 来ます。(Next week my mother is coming to visit me at my place.) Purpose: V-ます stem + に 来る.'
              }
            },
            {
              id: 'g2-3',
              prompt:
                'A「リーさんの おねえさんは どの {人|ひと}ですか。」\nB「あの ＿＿ ＿＿ ★ ＿＿ {人|ひと}です。」',
              choices: ['たかい', 'ながくて', 'せの', 'かみが'],
              answer: 2,
              explanation: {
                vi: 'あの かみが ながくて せの たかい 人です。(Là người tóc dài, cao đằng kia.) Nối tính từ い bằng くて.',
                en: 'あの かみが ながくて せの たかい 人です。(That tall person with long hair.) い-adjectives join with くて.'
              }
            },
            {
              id: 'g2-4',
              prompt: 'わたしは いつも コーヒーに ＿＿ ＿＿ ★ ＿＿ {飲|の}みます。',
              choices: ['いれない', 'さとう', 'で', 'を'],
              answer: 0,
              explanation: {
                vi: 'コーヒーに さとう を いれない で 飲みます。(Tôi uống cà phê không cho đường.) V-ないで: làm mà không ...',
                en: 'コーヒーに さとう を いれない で 飲みます。(I drink coffee without putting sugar in.) V-ないで: without doing.'
              }
            }
          ]
        },
        {
          id: 'g3',
          kind: 'textGrammar',
          instruction:
            'もんだい３　アンナさんと リーさんは 「わたしの すきな ところ」の さくぶんを {書|か}いて、クラスの みんなの {前|まえ}で {読|よ}みます。（１）から（４）に {何|なに}を {入|い}れますか。ぶんしょうの いみを かんがえて、' +
            CHOOSE_ONE_KANJI,
          passages: [
            {
              titleJa: 'アンナさんの さくぶん',
              lines: [
                '{駅|えき}の {前|まえ}に {小|ちい}さい きっさてんが あります。わたしは （１） きっさてんが {大|だい}すきです。コーヒーは １ぱい ３００{円|えん}で、とても おいしいです。',
                'わたしは {日|にち}{曜|よう}{日|び}の {朝|あさ}、いつも そこで {本|ほん}を （２） コーヒーを {飲|の}みます。みなさんも {行|い}って ください。'
              ]
            },
            {
              titleJa: 'リーさんの さくぶん',
              lines: [
                'わたしは うみが すきです。わたしの {国|くに}には うみが ありません。{先|せん}{月|げつ} {友|とも}だちと {日|に}{本|ほん}の うみへ {行|い}きました。{水|みず}は つめたかったです。（３）、とても たのしかったです。',
                '{来|らい}{月|げつ}も {友|とも}だちと うみへ {行|い}きます。みなさんも いっしょに （４）。'
              ]
            }
          ],
          questions: [
            {
              id: 'g3-1',
              prompt: '（１）',
              choices: ['どの', 'その', 'だれの', 'どこの'],
              answer: 1,
              explanation: {
                vi: 'その chỉ lại quán cà phê vừa nhắc đến.',
                en: 'その points back to the café just mentioned.'
              }
            },
            {
              id: 'g3-2',
              prompt: '（２）',
              choices: ['{読|よ}むから', '{読|よ}んだ', '{読|よ}みに', '{読|よ}みながら'],
              answer: 3,
              explanation: {
                vi: 'V-ます bỏ ます + ながら: làm hai việc cùng lúc, vừa đọc sách vừa uống cà phê.',
                en: 'V-ます stem + ながら: two things at once, drinking coffee while reading.'
              }
            },
            {
              id: 'g3-3',
              prompt: '（３）',
              choices: ['でも', 'だから', 'では', 'もっと'],
              answer: 0,
              explanation: {
                vi: 'Nước thì lạnh nhưng rất vui: でも nối hai ý trái ngược.',
                en: 'The water was cold, but it was fun: でも joins two opposite points.'
              }
            },
            {
              id: 'g3-4',
              prompt: '（４）',
              choices: [
                '{行|い}きましたか',
                '{行|い}きませんでした',
                '{行|い}きませんか',
                '{行|い}って いましたか'
              ],
              answer: 2,
              explanation: {
                vi: 'いっしょに 〜ませんか là lời rủ, mà chuyến đi là vào tháng sau.',
                en: 'いっしょに 〜ませんか is an invitation, and the trip is next month.'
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
                'わたしは ３{人|にん}きょうだいです。あねと おとうとが います。あねは けっこんして、おおさかに すんで います。{休|やす}みの {日|ひ}に ときどき あねの うちへ あそびに {行|い}きます。おとうとは {高|こう}{校|こう}{生|せい}で、{父|ちち}と {母|はは}と わたしと いっしょに すんで います。'
              ]
            },
            {
              titleJa:
                '（２）　ゆみさんの つくえの {上|うえ}に、この メモと {本|ほん}が あります。',
              lines: [
                'ゆみさんへ',
                '{先|せん}{週|しゅう} かりた {本|ほん}を かえします。とても おもしろかったです。',
                'あした、いっしょに ひるごはんを {食|た}べませんか。{学|がっ}{校|こう}の {前|まえ}に あたらしい レストランが できました。わたしは １２{時|じ}から １{時|じ}まで {時|じ}{間|かん}が あります。',
                '{今日|きょう}の よる、{電|でん}{話|わ}を ください。',
                'アンナ'
              ]
            }
          ],
          questions: [
            {
              id: 'g4-1',
              prompt: '（１）「わたし」は {今|いま} だれと すんで いますか。',
              choices: [
                'お{父|とう}さんと お{母|かあ}さん',
                'お{父|とう}さんと お{母|かあ}さんと おねえさん',
                'お{父|とう}さんと お{母|かあ}さんと おとうとさん',
                'お{父|とう}さんと お{母|かあ}さんと おねえさんと おとうとさん'
              ],
              answer: 2,
              explanation: {
                vi: 'Em trai sống cùng "bố, mẹ và tôi". Chị gái đã lấy chồng và sống ở Osaka.',
                en: 'The younger brother lives with "my father, my mother and me". The older sister is married and lives in Osaka.'
              }
            },
            {
              id: 'g4-2',
              prompt:
                '（２）この メモを {読|よ}んで、ゆみさんは {今日|きょう} {何|なに}を しますか。',
              choices: [
                'アンナさんに {電|でん}{話|わ}を します。',
                'アンナさんに {本|ほん}を かえします。',
                'アンナさんと ひるごはんを {食|た}べます。',
                'あたらしい レストランへ {行|い}きます。'
              ],
              answer: 0,
              explanation: {
                vi: 'Anna nhờ trả lời qua điện thoại tối nay. Bữa trưa là ngày mai, còn người mượn sách là Anna.',
                en: 'Anna asks for an answer by phone tonight. Lunch is tomorrow, and it was Anna who borrowed the book.'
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
              titleJa: 'わすれた カメラ',
              lines: [
                '{先|せん}{週|しゅう}の {日|にち}{曜|よう}{日|び}、わたしは ひとりで バスに のって、となりの まちの {山|やま}へ {行|い}きました。{山|やま}の {上|うえ}で おべんとうを {食|た}べて、しゃしんを たくさん とりました。とても いい {天|てん}{気|き}でした。',
                '{帰|かえ}る {前|まえ}に、{山|やま}の {下|した}の {小|ちい}さい みせで おちゃを {飲|の}みました。それから、バスで うちへ {帰|かえ}りました。でも、かばんの {中|なか}に カメラが ありませんでした。',
                'つぎの {日|ひ}、みせに {電|でん}{話|わ}を しました。みせの おばあさんは「カメラは ここに ありますよ。また {来|き}て ください」と {言|い}いました。とても うれしかったです。',
                'こんどの {土|ど}{曜|よう}{日|び}、わたしは {友|とも}だちと いっしょに おばあさんの みせへ {行|い}きます。おばあさんに {国|くに}の おかしを あげたいです。'
              ]
            }
          ],
          questions: [
            {
              id: 'g5-1',
              prompt: '「わたし」は どうして うれしかったですか。',
              choices: [
                '{山|やま}の {上|うえ}で しゃしんを とったから',
                'カメラが みせに あったから',
                'みせの おちゃが おいしかったから',
                'おばあさんが うちに {来|き}たから'
              ],
              answer: 1,
              explanation: {
                vi: 'Trong cặp không có máy ảnh. Khi gọi điện, bà cụ nói máy ảnh đang ở cửa hàng.',
                en: 'The camera was not in the bag. On the phone the old woman said it was at the shop.'
              }
            },
            {
              id: 'g5-2',
              prompt: '「わたし」は こんどの {土|ど}{曜|よう}{日|び}に {何|なに}を しますか。',
              choices: [
                'ひとりで {山|やま}へ {行|い}って、しゃしんを とります。',
                'おばあさんの みせで カメラを {買|か}います。',
                'おばあさんに {電|でん}{話|わ}を します。',
                '{友|とも}だちと おばあさんの みせへ カメラを とりに {行|い}きます。'
              ],
              answer: 3,
              explanation: {
                vi: 'Đoạn cuối: đi cùng một người bạn đến cửa hàng, nơi đang giữ máy ảnh. Gọi điện là chuyện của ngày hôm sau chuyến đi.',
                en: 'The last paragraph: going with a friend to the shop, where the camera is. The phone call was the day after the trip.'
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
              titleJa: 'ひまわりセンター　７{月|がつ}の クラス',
              lines: [
                '・てんぷらを つくりましょう：５{日|か}（{土|ど}）　{午|ご}{前|ぜん} １０{時|じ}～１２{時|じ}　８００{円|えん}',
                '・おちゃを {飲|の}みましょう：６{日|か}（{日|にち}）　{午|ご}{後|ご} １{時|じ}～３{時|じ}　５００{円|えん}',
                '・{日|に}{本|ほん}の うたを うたいましょう：９{日|か}（{水|すい}）　{午|ご}{後|ご} ２{時|じ}～４{時|じ}　３００{円|えん}',
                '・すしを つくりましょう：１２{日|にち}（{土|ど}）　{午|ご}{後|ご} ２{時|じ}～４{時|じ}　１５００{円|えん}',
                '・はなの えを かきましょう：１３{日|にち}（{日|にち}）　{午|ご}{前|ぜん} ９{時|じ}～１１{時|じ}　６００{円|えん}',
                '※クラスの {前|まえ}の {日|ひ}までに {電|でん}{話|わ}を して ください。（{月|げつ}{曜|よう}{日|び}は {休|やす}みです。）'
              ]
            }
          ],
          questions: [
            {
              id: 'g6-1',
              prompt:
                'キムさんは {土|ど}{曜|よう}{日|び}か {日|にち}{曜|よう}{日|び}の {午|ご}{後|ご}、クラスへ {行|い}きたいです。お{金|かね}は １０００{円|えん}までです。キムさんは どの クラスへ {行|い}きますか。',
              choices: [
                'てんぷらを つくりましょう',
                'すしを つくりましょう',
                'おちゃを {飲|の}みましょう',
                '{日|に}{本|ほん}の うたを うたいましょう'
              ],
              answer: 2,
              explanation: {
                vi: 'Chiều cuối tuần chỉ có lớp trà (500 yên) và sushi (1.500 yên, quá số tiền). Tempura vào buổi sáng, còn lớp hát vào thứ tư.',
                en: 'On weekend afternoons there are only the tea class (500 yen) and sushi (1,500 yen, too expensive). Tempura is in the morning, and the singing class is on Wednesday.'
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
                ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは なにを のみますか。',
                translation: {
                  vi: 'Một người nam và một người nữ đang nói chuyện. Người nữ uống gì?',
                  en: 'A man and a woman are talking. What will the woman drink?'
                }
              },
              {
                speakerId: 'm',
                ja: 'きょうは あついですね。つめたい おちゃは いかがですか。'
              },
              {
                speakerId: 'f',
                ja: 'すみません、みずを おねがいします。'
              },
              {
                speakerId: 'm',
                ja: 'みずですね。わかりました。'
              }
            ],
            scriptQuestion: 'おんなの ひとは なにを のみますか。',
            scriptQuestionTranslation: {
              vi: 'Người nữ uống gì?',
              en: 'What will the woman drink?'
            },
            choices: ['おちゃ', 'みず', 'コーヒー', 'ジュース'],
            answer: 1,
            explanation: {
              vi: 'Người nam mời trà lạnh nhưng người nữ xin nước lọc.',
              en: 'He offers cold tea, but she asks for water.'
            }
          },
          questions: [
            {
              id: 'l1-1',
              script: [
                {
                  ja: 'デパートで おとこの ひとと みせの ひとが はなして います。おとこの ひとは どの スカートを かいますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'すみません。いもうとの スカートを かいたいです。'
                },
                {
                  speakerId: 'f',
                  ja: 'こちらの はなの えの スカートは いかがですか。とても かわいいですよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'いもうとは はなの えが すきじゃ ありません。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、こちらは どうですか。えが ありません。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいですね。でも、ちょっと みじかいです。もっと ながいのは ありますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'はい、こちらに あります。'
                },
                {
                  speakerId: 'm',
                  ja: 'じゃあ、それを ください。'
                }
              ],
              scriptQuestion: 'おとこの ひとは どの スカートを かいますか。',
              choices: [
                'はなの えの みじかい スカート',
                'はなの えの ながい スカート',
                'えが ない みじかい スカート',
                'えが ない ながい スカート'
              ],
              choicePictures: [
                {
                  kind: 'skirt',
                  length: 'short',
                  print: 'flower'
                },
                {
                  kind: 'skirt',
                  length: 'long',
                  print: 'flower'
                },
                {
                  kind: 'skirt',
                  length: 'short',
                  print: 'plain'
                },
                {
                  kind: 'skirt',
                  length: 'long',
                  print: 'plain'
                }
              ],
              answer: 3,
              explanation: {
                vi: 'Em gái không thích hình hoa, còn chiếc váy trơn đầu tiên thì hơi ngắn, nên người nam lấy chiếc váy trơn dài.',
                en: 'His younger sister does not like the flower print, and the plain one shown first is too short, so he takes the long plain one.'
              }
            },
            {
              id: 'l1-2',
              script: [
                {
                  ja: 'みちで おんなの ひとと おとこの ひとが はなして います。おんなの ひとは どこへ いきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません、ゆうびんきょくは どこに ありますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ゆうびんきょくですか。この みちを まっすぐ いって、ふたつめの かどを みぎに まがって ください。'
                },
                {
                  speakerId: 'f',
                  ja: 'ひとつめの かどですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、ひとつめの かどに あるのは ぎんこうです。ゆうびんきょくは その つぎの かどですよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'わかりました。みぎですね。ありがとうございます。'
                }
              ],
              scriptQuestion: 'おんなの ひとは どこへ いきますか。',
              choices: [
                'ひとつめの かどの みぎ',
                'ふたつめの かどの みぎ',
                'ひとつめの かどの ひだり',
                'ふたつめの かどの ひだり'
              ],
              choicePictures: [
                {
                  kind: 'map',
                  corner: 1,
                  side: 'right'
                },
                {
                  kind: 'map',
                  corner: 2,
                  side: 'right'
                },
                {
                  kind: 'map',
                  corner: 1,
                  side: 'left'
                },
                {
                  kind: 'map',
                  corner: 2,
                  side: 'left'
                }
              ],
              answer: 1,
              explanation: {
                vi: 'Đi thẳng rồi rẽ phải ở góc thứ hai. Góc thứ nhất là ngân hàng.',
                en: 'Straight on, then right at the second corner. The bank is at the first one.'
              }
            },
            {
              id: 'l1-3',
              script: [
                {
                  ja: 'がっこうで おんなの せんせいと おとこの せんせいが はなして います。ふたりは なんがいの へやを つかいますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ごごの じゅぎょうは ３がいの へやですね。'
                },
                {
                  speakerId: 'm',
                  ja: 'きょうは がくせいが おおいですから、３がいは せまいです。５かいは どうですか。'
                },
                {
                  speakerId: 'f',
                  ja: '５かいの へやは ひろいですが、エアコンが つきませんよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'それは こまりますね。じゃあ、４かいに しましょう。'
                },
                {
                  speakerId: 'f',
                  ja: 'はい。４かいの へやも ひろいですから、いいですね。'
                }
              ],
              scriptQuestion: 'ふたりは なんがいの へやを つかいますか。',
              choices: ['２かい', '３がい', '４かい', '５かい'],
              answer: 2,
              explanation: {
                vi: 'Tầng 3 thì chật, tầng 5 điều hòa không chạy, nên chọn tầng 4.',
                en: 'The third floor is too small and the air conditioner on the fifth does not work, so the fourth.'
              }
            },
            {
              id: 'l1-4',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。ふたりは いつ あいますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'よっかから きょうとへ りょこうに いきます。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいですね。しゃしんを たくさん とって きて ください。いつ うちへ かえりますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ようかの よるです。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、つぎの ひに きっさてんで しゃしんを みせて ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'つぎの ひは あさから しごとですから、とおかに あいましょう。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ、いいですよ。'
                }
              ],
              scriptQuestion: 'ふたりは いつ あいますか。',
              choices: ['とおか', 'ここのか', 'ようか', 'よっか'],
              answer: 0,
              explanation: {
                vi: 'Người nam về ngày 8 (ようか), hôm sau là ngày 9 phải đi làm, nên hẹn ngày 10 (とおか). よっか là ngày 4.',
                en: 'He is back on the 8th (ようか) and works the next day, the 9th, so they meet on the 10th (とおか). よっか is the 4th.'
              }
            },
            {
              id: 'l1-5',
              script: [
                {
                  ja: 'きょうしつで せんせいと がくせいが はなして います。がくせいは つくえと いすを どう ならべますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'キムさん、ここに つくえを ふたつ ならべて ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。いすは いくつ いりますか。むっつですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええと、きょうは ひとり やすみですから、いつつ おねがいします。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかりました。いつつですね。'
                }
              ],
              scriptQuestion: 'がくせいは つくえと いすを どう ならべますか。',
              choices: [
                'つくえ ひとつと いす いつつ',
                'つくえ ひとつと いす むっつ',
                'つくえ ふたつと いす いつつ',
                'つくえ ふたつと いす むっつ'
              ],
              choicePictures: [
                {
                  kind: 'desks',
                  desks: 1,
                  chairs: 5
                },
                {
                  kind: 'desks',
                  desks: 1,
                  chairs: 6
                },
                {
                  kind: 'desks',
                  desks: 2,
                  chairs: 5
                },
                {
                  kind: 'desks',
                  desks: 2,
                  chairs: 6
                }
              ],
              answer: 2,
              explanation: {
                vi: 'Hai cái bàn (ふたつ), và vì một người nghỉ nên năm cái ghế (いつつ), không phải sáu (むっつ).',
                en: 'Two desks (ふたつ) and, as one person is away, five chairs (いつつ), not six (むっつ).'
              }
            },
            {
              id: 'l1-6',
              script: [
                {
                  ja: 'うちで おとこの ひとと おんなの ひとが はなして います。おんなの ひとは なにを もって でかけますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、でかけます。'
                },
                {
                  speakerId: 'm',
                  ja: 'ゆうがたから あめですよ。かさは ありますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'あ、わすれました。もって いきます。'
                },
                {
                  speakerId: 'm',
                  ja: 'コートは？よるは すこし さむいですよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'コートは いいです。セーターを きて いますから。'
                },
                {
                  speakerId: 'm',
                  ja: 'カメラは もちましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ、もう かばんに いれました。'
                }
              ],
              scriptQuestion: 'おんなの ひとは なにを もって でかけますか。',
              choices: ['かさ', 'かさと カメラ', 'かさと コート', 'コートと カメラ'],
              choicePictures: [
                {
                  kind: 'items',
                  items: ['umbrella']
                },
                {
                  kind: 'items',
                  items: ['umbrella', 'camera']
                },
                {
                  kind: 'items',
                  items: ['umbrella', 'coat']
                },
                {
                  kind: 'items',
                  items: ['coat', 'camera']
                }
              ],
              answer: 1,
              explanation: {
                vi: 'Người nữ mang ô, còn máy ảnh đã bỏ sẵn vào túi. コートは いいです ở đây nghĩa là không cần áo khoác.',
                en: 'She takes the umbrella, and the camera is already in her bag. コートは いいです here means she does not need the coat.'
              }
            },
            {
              id: 'l1-7',
              script: [
                {
                  ja: 'かいしゃで おとこの ひとと おんなの ひとが はなして います。おとこの ひとは なんばんに でんわを かけますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'すみません、さくらホテルの でんわばんごうを おしえて ください。'
                },
                {
                  speakerId: 'f',
                  ja: 'はい。に、きゅう、ご、の、いち、さん、に、ぜろです。'
                },
                {
                  speakerId: 'm',
                  ja: 'に、ご、きゅう、の、いち、さん、に、ぜろですね。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、に、きゅう、ごです。'
                },
                {
                  speakerId: 'm',
                  ja: 'あ、すみません。いま かけます。'
                }
              ],
              scriptQuestion: 'おとこの ひとは なんばんに でんわを かけますか。',
              choices: [
                '２９５－１３２０',
                '２５９－１３２０',
                '２９５－１３８０',
                '２５９－１３８０'
              ],
              answer: 0,
              explanation: {
                vi: 'Người nam nhầm thành 259 và người nữ sửa lại là 295. の là dấu gạch ngang khi đọc số điện thoại.',
                en: 'He says 259 by mistake and she corrects it to 295. の stands for the dash in a phone number.'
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
                ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは きょう どこで ひるごはんを たべましたか。',
                translation: {
                  vi: 'Một người nam và một người nữ đang nói chuyện. Hôm nay người nữ ăn trưa ở đâu?',
                  en: 'A man and a woman are talking. Where did the woman eat lunch today?'
                }
              },
              {
                speakerId: 'm',
                ja: 'ひるごはんは しょくどうで たべましたか。'
              },
              {
                speakerId: 'f',
                ja: 'いいえ。きょうは てんきが いいですから、こうえんで たべました。'
              },
              {
                speakerId: 'm',
                ja: 'それは いいですね。'
              }
            ],
            scriptQuestion: 'おんなの ひとは きょう どこで ひるごはんを たべましたか。',
            scriptQuestionTranslation: {
              vi: 'Hôm nay người nữ ăn trưa ở đâu?',
              en: 'Where did the woman eat lunch today?'
            },
            choices: ['しょくどう', 'きょうしつ', 'こうえん', 'レストラン'],
            answer: 2,
            explanation: {
              vi: 'Không phải ở nhà ăn: trời đẹp nên người nữ ăn ở công viên.',
              en: 'Not in the canteen: the weather was good, so she ate in the park.'
            }
          },
          questions: [
            {
              id: 'l2-1',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとは いもうとさんに なにを もらいましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'たんじょうびに なにを もらいましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ちちに この とけいを もらいました。'
                },
                {
                  speakerId: 'f',
                  ja: 'すてきですね。おかあさんには？'
                },
                {
                  speakerId: 'm',
                  ja: '{母|はは}には セーターを もらいました。それから、いもうとが ほんを くれました。'
                },
                {
                  speakerId: 'f',
                  ja: 'たくさん もらいましたね。'
                }
              ],
              scriptQuestion: 'おとこの ひとは いもうとさんに なにを もらいましたか。',
              choices: ['とけい', 'セーター', 'ケーキ', 'ほん'],
              answer: 3,
              explanation: {
                vi: 'Đồng hồ là của bố, áo len là của mẹ, còn sách là của em gái (いもうとが くれました).',
                en: 'The watch is from his father, the sweater from his mother and the book from his younger sister (いもうとが くれました).'
              }
            },
            {
              id: 'l2-2',
              script: [
                {
                  ja: 'がっこうで せんせいと りゅうがくせいが はなして います。りゅうがくせいは なにが いちばん むずかしいと いって いますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'アンナさん、にほんごの べんきょうは どうですか。かんじは むずかしいですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'かんじは いみが ありますから、おもしろいです。でも、カタカナは すぐ わすれます。'
                },
                {
                  speakerId: 'm',
                  ja: 'じゃあ、カタカナが いちばん むずかしいですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'はい。はなすのも すこし むずかしいですが、カタカナが いちばんです。'
                }
              ],
              scriptQuestion: 'りゅうがくせいは なにが いちばん むずかしいと いって いますか。',
              choices: ['ひらがな', 'カタカナ', 'かんじ', 'はなす こと'],
              answer: 1,
              explanation: {
                vi: 'Kanji thì thú vị, nói thì hơi khó, nhưng khó nhất (いちばん) là katakana.',
                en: 'Kanji are fun and speaking is a little hard, but katakana is the hardest (いちばん).'
              }
            },
            {
              id: 'l2-3',
              script: [
                {
                  ja: 'かいしゃで おんなの ひとと おとこの ひとが はなして います。おとこの ひとは だれと りょこうに いきましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'おきなわ りょこうは どうでしたか。おくさんと いきましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、つまは しごとが ありましたから。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、おひとりで？'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、あにと いきました。ともだちも いきたいと いいましたが、かぜを ひきました。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうでしたか。'
                }
              ],
              scriptQuestion: 'おとこの ひとは だれと りょこうに いきましたか。',
              choices: ['おにいさん', 'おくさん', 'ともだち', 'ひとりで いきました'],
              answer: 0,
              explanation: {
                vi: 'Vợ bận việc, còn người bạn thì bị cảm. Người nam đi với あに, tức anh trai: おにいさん.',
                en: 'His wife had work and his friend caught a cold. He went with あに, his older brother: おにいさん.'
              }
            },
            {
              id: 'l2-4',
              script: [
                {
                  ja: 'がっこうで おとこの せんせいと おんなの せんせいが はなして います。いま きょうしつに がくせいが {何|なん}{人|にん} いますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'この クラスの がくせいは １２{人|にん}ですね。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。でも、きょうは ふたり やすみです。'
                },
                {
                  speakerId: 'm',
                  ja: 'じゃあ、いま きょうしつに いるのは １０{人|にん}ですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、ひとりは としょしつへ いきましたから、９{人|にん}です。'
                }
              ],
              scriptQuestion: 'いま きょうしつに がくせいが {何|なん}{人|にん} いますか。',
              choices: ['２にん', '９にん', '１０にん', '１２にん'],
              answer: 1,
              explanation: {
                vi: 'Lớp có 12 người, 2 người nghỉ, 1 người ở phòng đọc sách, còn 9 người trong lớp.',
                en: '12 in the class, 2 absent, 1 in the library: 9 in the room.'
              }
            },
            {
              id: 'l2-5',
              script: [
                {
                  ja: 'かいしゃで おとこの ひとと おんなの ひとが はなして います。おんなの ひとは どうして はやく かえりますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'あれ、もう かえりますか。どこか いたいですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、だいじょうぶです。きょうは くにから りょうしんが きますから、えきへ いきます。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。ごりょうしんと どこかへ いきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ、あした いっしょに おてらを みに いきます。'
                }
              ],
              scriptQuestion: 'おんなの ひとは どうして はやく かえりますか。',
              choices: [
                'あたまが いたいから',
                'くにへ かえるから',
                'りょうしんが くるから',
                'おてらへ いくから'
              ],
              answer: 2,
              explanation: {
                vi: 'Hôm nay bố mẹ sang nên người nữ ra ga đón. Đi chùa là chuyện ngày mai.',
                en: 'Her parents arrive today, so she is going to the station. The temple is tomorrow.'
              }
            },
            {
              id: 'l2-6',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは どのくらい ピアノを ならって いますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ピアノが じょうずですね。こどもの ときから ならって いますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、しごとを はじめてからです。ちょうど ３ねんに なりました。'
                },
                {
                  speakerId: 'm',
                  ja: 'へえ、３ねんですか。まいにち ひきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、１しゅうかんに ２かいだけです。あねは １０ねん ならって いますから、わたしより ずっと じょうずですよ。'
                }
              ],
              scriptQuestion: 'おんなの ひとは どのくらい ピアノを ならって いますか。',
              choices: ['１しゅうかん', '２ねん', '１０ねん', '３ねん'],
              answer: 3,
              explanation: {
                vi: 'Người nữ học được đúng 3 năm. 10 năm là của chị gái, còn 2 lần một tuần là số buổi đàn.',
                en: 'She has learned for exactly three years. Ten years is her older sister, and twice a week is how often she plays.'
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
            situation: 'よるです。いまから ねます。',
            situationPicture: 'goodNight',
            script: [
              {
                ja: 'よる、いまから ねます。かぞくに なんと いいますか。',
                translation: {
                  vi: 'Buổi tối, bạn chuẩn bị đi ngủ. Bạn nói gì với gia đình?',
                  en: 'It is night and you are going to bed. What do you say to your family?'
                }
              }
            ],
            spokenChoices: ['おはよう。', 'おやすみなさい。', 'おかえりなさい。'],
            answer: 1,
            explanation: {
              vi: 'おやすみなさい nói trước khi đi ngủ. おはよう dùng buổi sáng, おかえりなさい nói với người vừa về nhà.',
              en: 'おやすみなさい is said before going to bed. おはよう is for the morning, おかえりなさい to someone who comes home.'
            }
          },
          questions: [
            {
              id: 'l3-1',
              situation: 'レストランで カレーが たべたいです。',
              situationPicture: 'callWaiter',
              script: [
                { ja: 'レストランで カレーが たべたいです。みせの ひとに なんと いいますか。' }
              ],
              spokenChoices: [
                'カレーは いかがですか。',
                'カレーを たべましたか。',
                'カレーを ください。'
              ],
              answer: 2,
              explanation: {
                vi: 'Gọi món thì nói 〜を ください. 〜は いかがですか là câu nhân viên dùng để mời khách.',
                en: '〜を ください orders something. 〜は いかがですか is what the waiter says to offer it.'
              }
            },
            {
              id: 'l3-2',
              situation: 'ともだちが びょうきで ねて います。いまから かえります。',
              situationPicture: 'sickFriend',
              script: [
                {
                  ja: 'ともだちは びょうきです。いまから かえります。ともだちに なんと いいますか。'
                }
              ],
              spokenChoices: [
                'はやく げんきに なって くださいね。',
                'おかげさまで、げんきです。',
                'びょうきに なりましょう。'
              ],
              answer: 0,
              explanation: {
                vi: 'Chúc người bạn đang ốm mau khỏe. おかげさまで là câu đáp khi được hỏi thăm sức khỏe.',
                en: 'You wish a sick friend to get well soon. おかげさまで is how you answer when asked how you are.'
              }
            },
            {
              id: 'l3-3',
              situation: 'こうえんで、しらない ひとの となりに すわりたいです。',
              situationPicture: 'askSeat',
              script: [{ ja: 'ひとの となりに すわりたいです。なんと いいますか。' }],
              spokenChoices: [
                'ここに すわって ください。',
                'ここ、いいですか。',
                'ここに すわりましたか。'
              ],
              answer: 1,
              explanation: {
                vi: 'ここ、いいですか là cách nói ngắn của ここに すわっても いいですか: tôi ngồi đây được không?',
                en: 'ここ、いいですか is short for ここに すわっても いいですか: may I sit here?'
              }
            },
            {
              id: 'l3-4',
              situation: 'しらない ひとに しゃしんを おねがいします。',
              situationPicture: 'askPhoto',
              script: [{ ja: 'わたしの しゃしんを とって もらいたいです。なんと いいますか。' }],
              spokenChoices: [
                'すみません、しゃしんを とりましょうか。',
                'すみません、しゃしんを とっても いいですか。',
                'すみません、しゃしんを とって ください。'
              ],
              answer: 2,
              explanation: {
                vi: 'とって ください là nhờ người kia chụp. とりましょうか là đề nghị chụp giúp, とっても いいですか là xin phép được chụp.',
                en: 'とって ください asks the other person to take it. とりましょうか offers to take one, とっても いいですか asks if you may take one.'
              }
            },
            {
              id: 'l3-5',
              situation: 'ともだちが うちに あそびに きました。',
              situationPicture: 'welcomeGuest',
              script: [{ ja: 'ともだちが うちに あそびに きました。なんと いいますか。' }],
              spokenChoices: [
                'いらっしゃい。どうぞ、はいって ください。',
                'こんにちは。はいっても いいですか。',
                'じゃあ、また あした。'
              ],
              answer: 0,
              explanation: {
                vi: 'Chủ nhà nói いらっしゃい rồi mời vào. はいっても いいですか là câu của người đến chơi.',
                en: 'The host says いらっしゃい and invites the friend in. はいっても いいですか is what the visitor would say.'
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
                speakerId: 'f',
                ja: 'はじめまして。どうぞ よろしく おねがいします。'
              }
            ],
            spokenChoices: [
              'こちらこそ、よろしく おねがいします。',
              'はい、おねがいしました。',
              'いいえ、はじめてじゃ ありません。'
            ],
            answer: 0,
            explanation: {
              vi: 'こちらこそ dùng để đáp lại lời chào làm quen: tôi cũng rất mong được giúp đỡ.',
              en: 'こちらこそ returns the greeting: the pleasure is mine.'
            }
          },
          questions: [
            {
              id: 'l4-1',
              script: [
                {
                  speakerId: 'm',
                  ja: 'すみません、いま なんじですか。'
                }
              ],
              spokenChoices: [
                '４{時|じ}{間|かん}です。',
                'もうすぐ ４{時|じ}です。',
                '４{時|じ}に いきました。'
              ],
              answer: 1,
              explanation: {
                vi: 'Câu hỏi giờ hiện tại: sắp 4 giờ. ４じかん là khoảng thời gian 4 tiếng.',
                en: 'It asks the time now: almost four. ４じかん is a length, four hours.'
              }
            },
            {
              id: 'l4-2',
              script: [
                {
                  speakerId: 'f',
                  ja: 'きのう だれかに あいましたか。'
                }
              ],
              spokenChoices: [
                'はい、だれに あいましたか。',
                'いいえ、だれも いません。',
                'いいえ、だれにも あいませんでした。'
              ],
              answer: 2,
              explanation: {
                vi: 'だれかに là câu hỏi có hay không: không, tôi không gặp ai cả (だれにも + phủ định). だれも いません nghĩa là không có ai ở đây.',
                en: 'だれかに asks yes or no: no, I met nobody (だれにも + negative). だれも いません says that nobody is here.'
              }
            },
            {
              id: 'l4-3',
              script: [
                {
                  speakerId: 'm',
                  ja: 'この ケーキは だれが つくりましたか。'
                }
              ],
              spokenChoices: [
                'あねが つくりました。',
                'たまごで つくりました。',
                'けさ つくりました。'
              ],
              answer: 0,
              explanation: {
                vi: 'だれが hỏi ai làm: chị gái tôi. Hai câu còn lại nói làm bằng gì và làm khi nào.',
                en: 'だれが asks who: my older sister. The others say what it is made with and when.'
              }
            },
            {
              id: 'l4-4',
              script: [
                {
                  speakerId: 'f',
                  ja: 'あの、これ、おとしましたよ。'
                }
              ],
              spokenChoices: [
                'いいえ、どういたしまして。',
                'あ、ありがとうございます。',
                'はい、おとして ください。'
              ],
              answer: 1,
              explanation: {
                vi: 'Người kia nhặt giúp đồ bạn đánh rơi nên bạn cảm ơn. どういたしまして là câu đáp lại lời cảm ơn.',
                en: 'Someone picked up what you dropped, so you thank them. どういたしまして answers a thank-you.'
              }
            },
            {
              id: 'l4-5',
              script: [
                {
                  speakerId: 'm',
                  ja: 'たべものは なにが すきですか。'
                }
              ],
              spokenChoices: [
                'はい、だいすきです。',
                'しょくどうで たべます。',
                'てんぷらが すきです。'
              ],
              answer: 2,
              explanation: {
                vi: 'Câu hỏi có なにが thì không đáp bằng はい. Người ta hỏi thích món gì: tempura.',
                en: 'なにが cannot be answered with はい. It asks which food: tempura.'
              }
            },
            {
              id: 'l4-6',
              script: [
                {
                  speakerId: 'f',
                  ja: 'さむいですね。あたたかい おちゃを のみませんか。'
                }
              ],
              spokenChoices: [
                'はい、いただきます。',
                'はい、さむくないです。',
                'いいえ、のみませんでした。'
              ],
              answer: 0,
              explanation: {
                vi: 'のみませんか là lời mời, không phải hỏi thói quen. いただきます là nhận lời.',
                en: 'のみませんか is an offer, not a question about a habit. いただきます accepts it.'
              }
            }
          ]
        }
      ]
    }
  ]
};
