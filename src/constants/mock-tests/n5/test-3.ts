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

/** N5 mock test 3, written by hand to the official N5 layout (question types and counts). */
export const n5MockTest3: MockTest<Bilingual> = {
  id: 'test-3',
  title: {
    vi: 'Đề thi thử N5 số 3',
    en: 'N5 mock test 3'
  },
  intro: {
    vi: 'Đề đầy đủ thứ ba với câu hỏi mới hoàn toàn: tháng và đơn vị đếm, nối tính từ, thông báo của lớp, bảng tour xe buýt và hội thoại hằng ngày.',
    en: 'A third full paper with all new questions: months and counters, joining adjectives, a class notice, a bus tour list and everyday conversations.'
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
              prompt: 'つぎの [[駅]]で おりて ください。',
              choices: ['みせ', 'まち', 'えき', 'みち'],
              answer: 2,
              explanation: {
                vi: '駅 đọc là えき (nhà ga). みせ là 店, みち là 道.',
                en: '駅 is えき (station). みせ is 店 and みち is 道.'
              }
            },
            {
              id: 'v1-2',
              prompt: 'わたしは [[四月]]に にほんへ きました。',
              choices: ['しがつ', 'よんがつ', 'しげつ', 'よんげつ'],
              answer: 0,
              explanation: {
                vi: 'Tháng 4 là しがつ: trong tên các tháng, 四 đọc là し và 月 đọc là がつ.',
                en: 'April is しがつ: 四 is read し and 月 is read がつ in the names of the months.'
              }
            },
            {
              id: 'v1-3',
              prompt: 'この かわは とても [[長い]]です。',
              choices: ['ひろい', 'ながい', 'たかい', 'ふかい'],
              answer: 1,
              explanation: {
                vi: '長い đọc là ながい (dài). ひろい là rộng, たかい là cao, ふかい là sâu.',
                en: '長い is ながい (long). ひろい is wide, たかい high and ふかい deep.'
              }
            },
            {
              id: 'v1-4',
              prompt: 'あとで [[電話]]を かけます。',
              choices: ['でんは', 'てんわ', 'でんしゃ', 'でんわ'],
              answer: 3,
              explanation: {
                vi: '電話 đọc là でんわ (điện thoại): 電 でん + 話 わ. でんしゃ là 電車.',
                en: '電話 is でんわ (telephone): 電 でん + 話 わ. でんしゃ is 電車.'
              }
            },
            {
              id: 'v1-5',
              prompt: 'たまごを [[八つ]] かいました。',
              choices: ['よっつ', 'やっつ', 'むっつ', 'ここのつ'],
              answer: 1,
              explanation: {
                vi: '八つ đọc là やっつ (8 cái). よっつ là 4 cái, むっつ là 6 cái, ここのつ là 9 cái.',
                en: '八つ is やっつ (eight things). よっつ is four, むっつ is six and ここのつ is nine.'
              }
            },
            {
              id: 'v1-6',
              prompt: 'ちちは よる ほんを [[読みます]]。',
              choices: ['よみます', 'のみます', 'かいます', 'やすみます'],
              answer: 0,
              explanation: {
                vi: '読みます đọc là よみます (đọc). のみます là 飲みます, かいます là 買います, やすみます là 休みます.',
                en: '読みます is よみます (to read). のみます is 飲みます, かいます is 買います and やすみます is 休みます.'
              }
            },
            {
              id: 'v1-7',
              prompt: '[[東]]の そらが あかるく なりました。',
              choices: ['にし', 'みなみ', 'きた', 'ひがし'],
              answer: 3,
              explanation: {
                vi: '東 đọc là ひがし (phía đông). にし là 西, みなみ là 南, きた là 北.',
                en: '東 is ひがし (east). にし is 西, みなみ is 南 and きた is 北.'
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
              prompt: 'あには くるまの [[かいしゃ]]で はたらいて います。',
              choices: ['合社', '会社', '会仕', '合仕'],
              answer: 1,
              explanation: {
                vi: 'かいしゃ (công ty) viết là 会社. Chữ 合 có 口 ở dưới, còn 仕 là し trong しごと.',
                en: 'かいしゃ (company) is 会社. 合 has 口 at the bottom, and 仕 is the し of しごと.'
              }
            },
            {
              id: 'v2-2',
              prompt: 'えきから [[たくしー]]に のりました。',
              choices: ['タクツー', 'クタシー', 'タワシー', 'タクシー'],
              answer: 3,
              explanation: {
                vi: 'Taxi viết là タクシー. Dễ nhầm シ với ツ, ク với ワ.',
                en: 'Taxi is タクシー. Look out for シ and ツ, ク and ワ.'
              }
            },
            {
              id: 'v2-3',
              prompt: 'コップに みずが [[すこし]] あります。',
              choices: ['少し', '小し', '多し', '歩し'],
              answer: 0,
              explanation: {
                vi: 'すこし (một ít) viết là 少し. 小 là chữ trong 小さい (nhỏ), còn 多 là chữ trong 多い (nhiều).',
                en: 'すこし (a little) is 少し. 小 is the one in 小さい (small), and 多 is in 多い (many).'
              }
            },
            {
              id: 'v2-4',
              prompt: '[[どようび]]に かいものを します。',
              choices: ['士よう日', '上よう日', '土よう日', '工よう日'],
              answer: 2,
              explanation: {
                vi: 'どようび (thứ bảy) viết là 土よう日. Chữ 土 có nét ngang dưới dài hơn, còn 士 có nét ngang trên dài hơn.',
                en: 'どようび (Saturday) is written 土よう日. In 土 the bottom horizontal stroke is longer, while in 士 the top one is.'
              }
            },
            {
              id: 'v2-5',
              prompt: 'ゆうべ ははに てがみを [[かきました]]。',
              choices: ['筆きました', '書きました', '昼きました', '事きました'],
              answer: 1,
              explanation: {
                vi: 'かきました (đã viết) viết là 書きました. 筆 là bút lông, 昼 là buổi trưa, 事 là sự việc.',
                en: 'かきました (wrote) is 書きました. 筆 is a brush, 昼 is noon and 事 is a matter.'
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
              prompt: 'わたしの へやは この アパートの ４（　　）です。',
              choices: ['こ', 'かい', 'ど', 'わ'],
              answer: 1,
              explanation: {
                vi: 'Đếm tầng nhà dùng かい. こ đếm vật nhỏ, ど đếm số lần hoặc nhiệt độ, わ đếm chim.',
                en: 'Floors are counted with かい. こ is for small things, ど for the number of times or for degrees, わ for birds.'
              }
            },
            {
              id: 'v3-2',
              prompt: 'きのうは しごとが おおくて、とても （　　）。',
              choices: ['やすみました', 'おわりました', 'つかれました', 'はじまりました'],
              answer: 2,
              explanation: {
                vi: 'Nhiều việc nên rất mệt: とても つかれました.',
                en: 'A lot of work makes you tired: とても つかれました.'
              }
            },
            {
              id: 'v3-3',
              prompt: 'あさ おきて、つめたい みずで かおを （　　）。',
              choices: ['あらいます', 'みがきます', 'あびます', 'ぬぎます'],
              answer: 0,
              explanation: {
                vi: 'Rửa mặt là かおを あらう. みがく dùng cho răng, あびる cho vòi sen, ぬぐ là cởi quần áo.',
                en: 'You wash your face: かおを あらう. みがく goes with teeth, あびる with a shower, ぬぐ with clothes.'
              }
            },
            {
              id: 'v3-4',
              prompt: 'この かばんは ほんが たくさん はいって いますから、（　　）です。',
              choices: ['かるい', 'ぬるい', 'わかい', 'おもい'],
              answer: 3,
              explanation: {
                vi: 'Túi đựng nhiều sách nên nặng: おもい. かるい là nhẹ, ぬるい là nguội, わかい là trẻ.',
                en: 'A bag full of books is heavy: おもい. かるい is light, ぬるい lukewarm, わかい young.'
              }
            },
            {
              id: 'v3-5',
              prompt: 'この へやは あついですね。（　　）を つけましょう。',
              choices: ['ストーブ', 'テレビ', 'エアコン', 'でんき'],
              answer: 2,
              explanation: {
                vi: 'Phòng nóng nên bật エアコン (điều hòa). ストーブ (lò sưởi) dùng khi trời lạnh.',
                en: 'The room is hot, so turn on the エアコン (air conditioner). ストーブ (heater) is for when it is cold.'
              }
            },
            {
              id: 'v3-6',
              prompt: 'わからない ことばが ありましたから、せんせいに （　　）を しました。',
              choices: ['れんしゅう', 'しつもん', 'べんきょう', 'そうじ'],
              answer: 1,
              explanation: {
                vi: 'せんせいに しつもんを する là đặt câu hỏi cho giáo viên.',
                en: 'せんせいに しつもんを する is to ask the teacher a question.'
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
              prompt: '[[あの ひとは わたしの おばです。]]',
              choices: [
                'あの ひとは ははの いもうとです。',
                'あの ひとは ははの おかあさんです。',
                'あの ひとは ちちの おとうとです。',
                'あの ひとは ちちの おとうさんです。'
              ],
              answer: 0,
              explanation: {
                vi: 'おば là cô, dì, tức chị em gái của bố hoặc mẹ. Mẹ của bố mẹ là そぼ (bà), anh em trai của bố mẹ là おじ.',
                en: 'おば is an aunt: a sister of your mother or father. The mother of a parent is そぼ, a brother of a parent おじ.'
              }
            },
            {
              id: 'v4-2',
              prompt: '[[この まちは にぎやかです。]]',
              choices: [
                'この まちは とても しずかです。',
                'この まちは あまり ひとが いません。',
                'この まちは ちいさくて ふるいです。',
                'この まちは ひとが たくさん います。'
              ],
              answer: 3,
              explanation: {
                vi: 'にぎやか là nhộn nhịp, có đông người. Trái nghĩa là しずか (yên tĩnh).',
                en: 'にぎやか is lively, with many people around. Its opposite is しずか (quiet).'
              }
            },
            {
              id: 'v4-3',
              prompt: '[[けさ さんぽを しました。]]',
              choices: [
                'きのうの よる そとを あるきました。',
                'きょうの あさ りょうりを しました。',
                'きょうの あさ そとを あるきました。',
                'きのうの よる ほんを よみました。'
              ],
              answer: 2,
              explanation: {
                vi: 'けさ là sáng nay (きょうの あさ), còn さんぽ là đi dạo bên ngoài.',
                en: 'けさ is this morning (きょうの あさ), and さんぽ is a walk outside.'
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
              prompt: 'つくえの {上|うえ}に {本|ほん}（　　） ノートなどが あります。',
              choices: ['を', 'に', 'や', 'が'],
              answer: 2,
              explanation: {
                vi: 'や kể ra vài thứ trong nhiều thứ, hay đi với など: sách, vở, v.v.',
                en: 'や names a few things out of many, often with など: books, notebooks and so on.'
              }
            },
            {
              id: 'g1-2',
              prompt: 'この バスは {大|だい}{学|がく}（　　） {前|まえ}に とまります。',
              choices: ['の', 'に', 'で', 'と'],
              answer: 0,
              explanation: {
                vi: 'Từ chỉ vị trí như 前 nối với danh từ bằng の: 大学の 前 là trước trường đại học.',
                en: 'A place word such as 前 joins the noun with の: 大学の 前, in front of the university.'
              }
            },
            {
              id: 'g1-3',
              prompt: 'わたしは くだものの {中|なか}で りんご（　　） いちばん すきです。',
              choices: ['を', 'で', 'へ', 'が'],
              answer: 3,
              explanation: {
                vi: 'Thứ mình thích đi với が trước すき: りんごが すきです. N の 中で là "trong số".',
                en: 'What you like takes が before すき: りんごが すきです. N の 中で is "among".'
              }
            },
            {
              id: 'g1-4',
              prompt:
                'ぎんこうは {午|ご}{前|ぜん} ９{時|じ}（　　） {午|ご}{後|ご} ３{時|じ}までです。',
              choices: ['を', 'から', 'で', 'へ'],
              answer: 1,
              explanation: {
                vi: '〜から 〜まで chỉ điểm đầu và điểm cuối: từ 9 giờ sáng đến 3 giờ chiều.',
                en: '〜から 〜まで gives the start and the end: from 9 a.m. to 3 p.m.'
              }
            },
            {
              id: 'g1-5',
              prompt:
                'A「ジョンさんは {日|に}{本|ほん}に （　　） いますか。」\nB「３{年|ねん}です。」',
              choices: ['どのくらい', 'どうして', 'いくら', 'いつ'],
              answer: 0,
              explanation: {
                vi: 'Câu trả lời là khoảng thời gian (3 năm) nên câu hỏi là どのくらい (bao lâu). いつ hỏi thời điểm.',
                en: 'The answer is a length of time (3 years), so the question is どのくらい, how long. いつ asks for a point in time.'
              }
            },
            {
              id: 'g1-6',
              prompt: 'わたしの アパートは （　　） きれいです。',
              choices: ['しずかな', 'しずかに', 'しずかで', 'しずかだ'],
              answer: 2,
              explanation: {
                vi: 'Tính từ な nối với tính từ sau bằng で: しずかで きれいです (yên tĩnh và sạch đẹp).',
                en: 'な-adjectives join the next one with で: しずかで きれいです, quiet and clean.'
              }
            },
            {
              id: 'g1-7',
              prompt: 'いもうとは まだ じてんしゃに （　　） ことが できません。',
              choices: ['のって', 'のる', 'のった', 'のり'],
              answer: 1,
              explanation: {
                vi: 'V thể nguyên dạng + ことが できます nói về khả năng: のる ことが できません là không biết đi (xe).',
                en: 'V dictionary form + ことが できます says what someone can do: のる ことが できません, cannot ride.'
              }
            },
            {
              id: 'g1-8',
              prompt: '１０{月|がつ}に なりました。{朝|あさ}と よるは （　　） なりました。',
              choices: ['すずしい', 'すずしくて', 'すずしいに', 'すずしく'],
              answer: 3,
              explanation: {
                vi: 'Tính từ い đổi い thành く trước なる: すずしく なりました (trời đã trở nên mát mẻ).',
                en: 'い-adjectives change い to く before なる: すずしく なりました, it has become cool.'
              }
            },
            {
              id: 'g1-9',
              prompt:
                '{山|やま}{田|だ}「なつやすみに {何|なに}を しますか。」\nアリ「{国|くに}へ （　　）です。{早|はや}く かぞくに {会|あ}いたいですから。」',
              choices: ['{帰|かえ}って', '{帰|かえ}りたい', '{帰|かえ}り', '{帰|かえ}りましょう'],
              answer: 1,
              explanation: {
                vi: 'V-ます bỏ ます + たいです nói điều mình muốn làm: 帰りたいです (tôi muốn về).',
                en: 'V-ます stem + たいです says what you want to do: 帰りたいです, I want to go home.'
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
              prompt: 'わたしの うちは {駅|えき} ＿＿ ＿＿ ★ ＿＿ です。',
              choices: ['１０{分|ぷん}', 'ぐらい', 'から', '{歩|ある}いて'],
              answer: 0,
              explanation: {
                vi: 'わたしの うちは 駅 から 歩いて １０分 ぐらい です。(Nhà tôi cách ga khoảng 10 phút đi bộ.)',
                en: 'わたしの うちは 駅 から 歩いて １０分 ぐらい です。(My home is about ten minutes on foot from the station.)'
              }
            },
            {
              id: 'g2-2',
              prompt: 'とうきょうは わたしの ＿＿ ＿＿ ★ ＿＿ です。',
              choices: ['にぎやか', 'より', 'まち', 'ずっと'],
              answer: 3,
              explanation: {
                vi: 'とうきょうは わたしの まち より ずっと にぎやか です。(Tokyo nhộn nhịp hơn hẳn thị trấn của tôi.) ずっと đứng trước tính từ.',
                en: 'とうきょうは わたしの まち より ずっと にぎやか です。(Tokyo is much livelier than my town.) ずっと stands before the adjective.'
              }
            },
            {
              id: 'g2-3',
              prompt:
                'A「あの {人|ひと}は だれですか。」\nB「マリアさんです。とても ＿＿ ＿＿ ★ ＿＿ {人|ひと}ですよ。」',
              choices: ['な', 'うた', 'じょうず', 'が'],
              answer: 2,
              explanation: {
                vi: 'とても うた が じょうず な 人ですよ。(Là người hát rất hay.) Tính từ な giữ な trước danh từ.',
                en: 'とても うた が じょうず な 人ですよ。(A person who is very good at singing.) な-adjectives keep な before a noun.'
              }
            },
            {
              id: 'g2-4',
              prompt: 'わたしは まだ ＿＿ ＿＿ ★ ＿＿ ありません。',
              choices: ['に', 'のぼった', 'ことが', 'ふじさん'],
              answer: 1,
              explanation: {
                vi: 'わたしは まだ ふじさん に のぼった ことが ありません。(Tôi chưa từng leo núi Phú Sĩ.) V-た ことが あります nói về kinh nghiệm.',
                en: 'わたしは まだ ふじさん に のぼった ことが ありません。(I have never climbed Mt. Fuji.) V-た ことが あります talks about past experience.'
              }
            }
          ]
        },
        {
          id: 'g3',
          kind: 'textGrammar',
          instruction:
            'もんだい３　マルコさんと スーザンさんは 「わたしの {友|とも}だち」の さくぶんを {書|か}いて、クラスの みんなの {前|まえ}で {読|よ}みます。（１）から（４）に {何|なに}を {入|い}れますか。ぶんしょうの いみを かんがえて、' +
            CHOOSE_ONE_KANJI,
          passages: [
            {
              titleJa: 'マルコさんの さくぶん',
              lines: [
                'わたしの {友|とも}だちは ケンさんです。ケンさんは わたしの うちの となりに すんで います。りょうりが とても じょうずです。{先|せん}{週|しゅう}の {土|ど}{曜|よう}{日|び}、ケンさんは わたしに カレーを （１）。おいしかったです。',
                'わたしも おいしい カレーを {作|つく}りたいです。（２）、こんどの {日|にち}{曜|よう}{日|び}に ケンさんに りょうりを ならいます。'
              ]
            },
            {
              titleJa: 'スーザンさんの さくぶん',
              lines: [
                'わたしの {友|とも}だちは ゆきさんです。ゆきさんは わたし（３） せが {高|たか}いです。わたしたちは {本|ほん}が すきですから、よく いっしょに としょかんへ {行|い}きます。',
                'ゆきさんは {来|らい}{月|げつ}から アメリカの {大|だい}{学|がく}で べんきょうします。わたしは すこし さびしいです。{来|らい}{月|げつ}からは {毎|まい}{週|しゅう} ゆきさんと {電|でん}{話|わ}で （４）。'
              ]
            }
          ],
          questions: [
            {
              id: 'g3-1',
              prompt: '（１）',
              choices: [
                '{作|つく}って あげました',
                '{作|つく}りたいです',
                '{作|つく}りましょう',
                '{作|つく}って くれました'
              ],
              answer: 3,
              explanation: {
                vi: 'Người khác làm gì đó cho mình: 〜て くれました. 〜て あげました là mình làm cho người khác.',
                en: 'Someone does something for me: 〜て くれました. 〜て あげました is for something I do for others.'
              }
            },
            {
              id: 'g3-2',
              prompt: '（２）',
              choices: ['だから', 'でも', 'もっと', 'まだ'],
              answer: 0,
              explanation: {
                vi: 'Tôi cũng muốn nấu cà ri ngon nên sẽ học nấu ăn từ Ken: だから nêu kết quả. でも (nhưng) không hợp vì hai ý không trái ngược nhau.',
                en: 'I want to make good curry too, so I will learn from Ken: だから gives the result. でも (but) does not fit, since the two ideas do not contrast.'
              }
            },
            {
              id: 'g3-3',
              prompt: '（３）',
              choices: ['まで', 'より', 'から', 'だけ'],
              answer: 1,
              explanation: {
                vi: 'より là "hơn so với": Yuki cao hơn tôi.',
                en: 'より is "than": Yuki is taller than me.'
              }
            },
            {
              id: 'g3-4',
              prompt: '（４）',
              choices: [
                '{話|はな}しました',
                '{話|はな}しませんでした',
                '{話|はな}したいです',
                '{話|はな}して いました'
              ],
              answer: 2,
              explanation: {
                vi: '来月から là chuyện tương lai nên không dùng thể quá khứ: 話したいです (tôi muốn nói chuyện).',
                en: '来月から is in the future, so the past forms do not fit: 話したいです, I want to talk.'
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
                'きのう、デパートへ {行|い}きました。くろい くつを {買|か}いたかったですが、{高|たか}かったですから、{買|か}いませんでした。それから、{母|はは}の たんじょうびの プレゼントを {見|み}ました。きれいな ハンカチが ありましたから、それを {買|か}いました。それから、うちへ {帰|かえ}って、{母|はは}と ケーキを {食|た}べました。'
              ]
            },
            {
              titleJa: '（２）　アパートの いりぐちに、この おしらせが あります。',
              lines: [
                'アパートの みなさんへ',
                'あしたの {午|ご}{前|ぜん}９{時|じ}から １２{時|じ}まで、{水|みず}が {出|で}ません。{午|ご}{後|ご}は つかう ことが できます。エレベーターは、あした いちにち つかう ことが できませんから、かいだんを つかって ください。ごみは、あしたでは なくて、あさって {出|だ}して ください。',
                '１１{月|がつ}７{日|か}　さくらアパート'
              ]
            }
          ],
          questions: [
            {
              id: 'g4-1',
              prompt: '（１）「わたし」は きのう、デパートで {何|なに}を {買|か}いましたか。',
              choices: ['くつ', 'ハンカチ', 'くつと ハンカチ', 'ハンカチと ケーキ'],
              answer: 1,
              explanation: {
                vi: 'Giày đắt nên không mua. Người viết chỉ mua khăn tay, còn bánh ngọt thì ăn ở nhà cùng mẹ.',
                en: 'The shoes were too expensive. The writer bought only the handkerchief, and ate cake at home with their mother.'
              }
            },
            {
              id: 'g4-2',
              prompt: '（２）アパートの {人|ひと}は あした {何|なに}を しますか。',
              choices: [
                '{午|ご}{前|ぜん}１０{時|じ}に シャワーを あびます。',
                'エレベーターで {上|うえ}へ {行|い}きます。',
                'ごみを {出|だ}します。',
                'かいだんで {上|うえ}へ {行|い}きます。'
              ],
              answer: 3,
              explanation: {
                vi: 'Ngày mai thang máy nghỉ cả ngày nên phải đi cầu thang. Buổi sáng không có nước, còn rác thì ngày kia mới đem ra.',
                en: 'The elevator is out of service all day tomorrow, so they use the stairs. There is no water in the morning, and garbage goes out the day after tomorrow.'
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
              titleJa: 'はなやの アルバイト',
              lines: [
                'わたしは {先|せん}{月|げつ}から はなやで アルバイトを して います。はなの {名|な}{前|まえ}を おぼえるのは たいへんですが、しごとは とても たのしいです。',
                '{先|せん}{週|しゅう}の {木|もく}{曜|よう}{日|び}、{小|ちい}さい {男|おとこ}の{子|こ}が ひとりで みせに {来|き}ました。{男|おとこ}の{子|こ}は「お{母|かあ}さんの たんじょうびに はなを あげたいです」と {言|い}いました。でも、お{金|かね}は １００{円|えん}だけでした。みせで いちばん {安|やす}い はなは ２００{円|えん}です。わたしは こまりました。',
                'わたしは みせの {人|ひと}に {話|はな}しました。みせの {人|ひと}は「いいですよ」と {言|い}って、２００{円|えん}の あかい はなを １００{円|えん}で うりました。',
                'きのう、{男|おとこ}の{子|こ}は お{母|かあ}さんと いっしょに みせに {来|き}ました。お{母|かあ}さんは「きれいな はなを ありがとうございました」と {言|い}いました。わたしも うれしかったです。'
              ]
            }
          ],
          questions: [
            {
              id: 'g5-1',
              prompt: '「わたし」は どうして こまりましたか。',
              choices: [
                '{男|おとこ}の{子|こ}の お{金|かね}が すくなかったから',
                'はなの {名|な}{前|まえ}を わすれたから',
                'みせに あかい はなが なかったから',
                '{男|おとこ}の{子|こ}が ひとりで {帰|かえ}ったから'
              ],
              answer: 0,
              explanation: {
                vi: 'Cậu bé chỉ có 100 yên, trong khi hoa rẻ nhất cũng 200 yên.',
                en: 'The boy had only 100 yen, and even the cheapest flower was 200 yen.'
              }
            },
            {
              id: 'g5-2',
              prompt: 'みせの {人|ひと}は {何|なに}を しましたか。',
              choices: [
                '{男|おとこ}の{子|こ}に お{金|かね}を あげました。',
                '{男|おとこ}の{子|こ}の お{母|かあ}さんに {電|でん}{話|わ}を しました。',
                '{男|おとこ}の{子|こ}に はなを {安|やす}く うりました。',
                '{男|おとこ}の{子|こ}と いっしょに うちへ {行|い}きました。'
              ],
              answer: 2,
              explanation: {
                vi: 'Bông hoa 200 yên được bán với giá 100 yên, tức là bán rẻ: 安く うりました.',
                en: 'The 200 yen flower was sold for 100 yen, so cheaply: 安く うりました.'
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
              titleJa: 'みどりバス　１０{月|がつ}の １{日|にち}りょこう',
              lines: [
                '・ふるい おてらと まち：４{日|か}（{土|ど}）　４０００{円|えん}　ひるごはんが あります',
                '・{山|やま}で しゃしん：５{日|か}（{日|にち}）　３５００{円|えん}　ひるごはんは ありません',
                '・うみと さかなりょうり：１２{日|にち}（{日|にち}）　６５００{円|えん}　ひるごはんが あります',
                '・どうぶつえんと こうえん：１９{日|にち}（{日|にち}）　４５００{円|えん}　ひるごはんが あります',
                '※バスは {朝|あさ} ８{時|じ}に みどり{駅|えき}の {前|まえ}から {出|で}ます。'
              ]
            }
          ],
          questions: [
            {
              id: 'g6-1',
              prompt:
                'リサさんは {日|にち}{曜|よう}{日|び}に バスりょこうに {行|い}きたいです。ひるごはんが あって、５０００{円|えん}までの りょこうが いいです。リサさんは どの りょこうに {行|い}きますか。',
              choices: [
                'ふるい おてらと まち',
                '{山|やま}で しゃしん',
                'うみと さかなりょうり',
                'どうぶつえんと こうえん'
              ],
              answer: 3,
              explanation: {
                vi: 'Tour chùa vào thứ bảy, tour núi không có bữa trưa, tour biển giá 6.500 yên. Tour sở thú vào chủ nhật, 4.500 yên và có bữa trưa.',
                en: 'The temple tour is on Saturday, the mountain tour has no lunch, and the sea tour costs 6,500 yen. The zoo tour is on Sunday, costs 4,500 yen and includes lunch.'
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
                ja: 'おとこの ひとと おんなの ひとが はなして います。おとこの ひとは なにで びじゅつかんへ いきますか。',
                translation: {
                  vi: 'Một người nam và một người nữ đang nói chuyện. Người nam đi đến bảo tàng mỹ thuật bằng gì?',
                  en: 'A man and a woman are talking. How will the man get to the art museum?'
                }
              },
              {
                speakerId: 'm',
                ja: 'びじゅつかんへ いきたいです。バスは ありますか。'
              },
              {
                speakerId: 'f',
                ja: 'バスは ありません。ちかてつが べんりですよ。'
              },
              {
                speakerId: 'm',
                ja: 'そうですか。じゃあ、ちかてつで いきます。'
              }
            ],
            scriptQuestion: 'おとこの ひとは なにで びじゅつかんへ いきますか。',
            scriptQuestionTranslation: {
              vi: 'Người nam đi đến bảo tàng mỹ thuật bằng gì?',
              en: 'How will the man get to the art museum?'
            },
            choices: ['バス', 'タクシー', 'じてんしゃ', 'ちかてつ'],
            answer: 3,
            explanation: {
              vi: 'Không có xe buýt nên người nam đi tàu điện ngầm: ちかてつ.',
              en: 'There is no bus, so he takes the subway: ちかてつ.'
            }
          },
          questions: [
            {
              id: 'l1-1',
              script: [
                {
                  ja: 'みせで おんなの ひとと みせの ひとが はなして います。おんなの ひとは どの ケーキを かいますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません、こどもの たんじょうびの ケーキを かいたいです。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。くだものの ケーキと、チョコレートの ケーキが あります。'
                },
                {
                  speakerId: 'f',
                  ja: 'こどもは くだものが だいすきですから、くだもののを おねがいします。'
                },
                {
                  speakerId: 'm',
                  ja: 'おおきいのと ちいさいのと、どちらが いいですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'かぞくは ３{人|にん}ですが、きょうは こどもの ともだちも きますから、おおきいのを ください。'
                }
              ],
              scriptQuestion: 'おんなの ひとは どの ケーキを かいますか。',
              choices: [
                'くだものの おおきい ケーキ',
                'くだものの ちいさい ケーキ',
                'チョコレートの おおきい ケーキ',
                'チョコレートの ちいさい ケーキ'
              ],
              choicePictures: [
                {
                  kind: 'cake',
                  size: 'big',
                  top: 'fruit'
                },
                {
                  kind: 'cake',
                  size: 'small',
                  top: 'fruit'
                },
                {
                  kind: 'cake',
                  size: 'big',
                  top: 'chocolate'
                },
                {
                  kind: 'cake',
                  size: 'small',
                  top: 'chocolate'
                }
              ],
              answer: 0,
              explanation: {
                vi: 'Con thích trái cây, và hôm nay có cả bạn của con đến, nên người nữ mua bánh trái cây cỡ lớn.',
                en: 'Her child loves fruit, and friends are coming too, so she takes the big fruit cake.'
              }
            },
            {
              id: 'l1-2',
              script: [
                {
                  ja: 'うちで おんなの ひとと おとこの ひとが はなして います。おとこの ひとは いまから テーブルに なにを だしますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'もうすぐ ばんごはんですよ。テーブルに おさらを だして ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。コップも だしましょうか。'
                },
                {
                  speakerId: 'f',
                  ja: 'コップは もう だしました。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかりました。はしは？'
                },
                {
                  speakerId: 'f',
                  ja: 'きょうは カレーですから、はしは つかいません。スプーンを おねがいします。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい、おさらと スプーンですね。'
                }
              ],
              scriptQuestion: 'おとこの ひとは いまから テーブルに なにを だしますか。',
              choices: ['さらと コップ', 'さらと はし', 'さらと スプーン', 'コップと スプーン'],
              choicePictures: [
                {
                  kind: 'items',
                  items: ['plate', 'cup']
                },
                {
                  kind: 'items',
                  items: ['plate', 'chopsticks']
                },
                {
                  kind: 'items',
                  items: ['plate', 'spoon']
                },
                {
                  kind: 'items',
                  items: ['cup', 'spoon']
                }
              ],
              answer: 2,
              explanation: {
                vi: 'Cốc đã bày rồi, và ăn cà ri thì cần thìa, không cần đũa.',
                en: 'The cups are already out, and with curry they need spoons, not chopsticks.'
              }
            },
            {
              id: 'l1-3',
              script: [
                {
                  ja: 'おとこの ひとが はいしゃに でんわを して います。おとこの ひとは きょう なんじに いきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'はい、やまもと しかです。'
                },
                {
                  speakerId: 'm',
                  ja: 'すみません、{歯|は}が いたいです。きょう、５じに いっても いいですか。'
                },
                {
                  speakerId: 'f',
                  ja: '５じは ちょっと……。４{時|じ}はんか、６じは どうですか。'
                },
                {
                  speakerId: 'm',
                  ja: '６じは アルバイトが ありますから、４{時|じ}はんに いきます。'
                },
                {
                  speakerId: 'f',
                  ja: 'はい、おまちして います。'
                }
              ],
              scriptQuestion: 'おとこの ひとは きょう なんじに いきますか。',
              choices: ['４じ', '４じはん', '５じ', '６じ'],
              choicePictures: [
                {
                  kind: 'clock',
                  hour: 4,
                  minute: 0
                },
                {
                  kind: 'clock',
                  hour: 4,
                  minute: 30
                },
                {
                  kind: 'clock',
                  hour: 5,
                  minute: 0
                },
                {
                  kind: 'clock',
                  hour: 6,
                  minute: 0
                }
              ],
              answer: 1,
              explanation: {
                vi: '5 giờ thì không được (ちょっと……), 6 giờ người nam đi làm thêm, nên chọn 4 giờ rưỡi.',
                en: 'Five is not possible (ちょっと……), and at six he has his part-time job, so half past four.'
              }
            },
            {
              id: 'l1-4',
              script: [
                {
                  ja: 'かいしゃで おんなの ひとと おとこの ひとが はなして います。おとこの ひとは いまから どこへ いきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'たなかさん、すみませんが、いまから ぎんこうへ いって ください。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。ゆうびんきょくへも いきましょうか。この てがみを だしますから。'
                },
                {
                  speakerId: 'f',
                  ja: 'てがみは わたしが かえる ときに だします。ぎんこうだけ おねがいします。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかりました。じゃあ、いって きます。'
                }
              ],
              scriptQuestion: 'おとこの ひとは いまから どこへ いきますか。',
              choices: [
                'ゆうびんきょく',
                'ゆうびんきょくと ぎんこう',
                'おとこの ひとの うち',
                'ぎんこう'
              ],
              answer: 3,
              explanation: {
                vi: 'Người nữ sẽ tự gửi thư lúc về. Người nam chỉ đi ngân hàng: ぎんこうだけ.',
                en: 'She will post the letter herself on her way home. He goes only to the bank: ぎんこうだけ.'
              }
            },
            {
              id: 'l1-5',
              script: [
                {
                  ja: 'きょうしつで せんせいが はなして います。がくせいは なんようびに さくぶんを だしますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'みなさん、さくぶんの しゅくだいは げつようびまででしたが、げつようびは がっこうが やすみです。'
                },
                {
                  speakerId: 'f',
                  ja: 'ですから、かようびに だして ください。わたしが よんで、もくようびに かえします。'
                }
              ],
              scriptQuestion: 'がくせいは なんようびに さくぶんを だしますか。',
              choices: ['げつようび', 'かようび', 'すいようび', 'もくようび'],
              answer: 1,
              explanation: {
                vi: 'Thứ hai trường nghỉ nên nộp vào thứ ba. Thứ năm là ngày giáo viên trả bài.',
                en: 'There is no school on Monday, so it is handed in on Tuesday. Thursday is when the teacher gives it back.'
              }
            },
            {
              id: 'l1-6',
              script: [
                {
                  ja: 'どうぶつえんの いりぐちで おとこの ひとと かかりの ひとが はなして います。おとこの ひとは どの きっぷを かいますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'すみません、おとな ふたりと こども ふたりです。'
                },
                {
                  speakerId: 'f',
                  ja: 'おこさんは なんさいですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'うえの こは ７さいで、したの こは ３さいです。'
                },
                {
                  speakerId: 'f',
                  ja: '５さいまでの おこさんは、きっぷが いりません。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。じゃあ、こどもの きっぷは １まいですね。'
                }
              ],
              scriptQuestion: 'おとこの ひとは どの きっぷを かいますか。',
              choices: [
                'おとな １まいと こども １まい',
                'おとな １まいと こども ２まい',
                'おとな ２まいと こども １まい',
                'おとな ２まいと こども ２まい'
              ],
              answer: 2,
              explanation: {
                vi: 'Có hai người lớn, và chỉ bé 7 tuổi cần vé: trẻ đến 5 tuổi không cần mua vé.',
                en: 'Two adults, and only the seven-year-old needs a ticket: children up to five go in free.'
              }
            },
            {
              id: 'l1-7',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おとこの ひとは マリアさんに なにを あげますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'らいしゅう、マリアさんが くにへ かえります。プレゼントは なにが いいですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'はなは どうですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'はなは ひこうきの なかで たいへんですよ。にほんの ほんは どうですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ほんは おもいですね。ハンカチは かるくて いいですよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'ああ、そうですね。そう します。'
                }
              ],
              scriptQuestion: 'おとこの ひとは マリアさんに なにを あげますか。',
              choices: ['ハンカチ', 'はな', 'ほん', 'おかし'],
              answer: 0,
              explanation: {
                vi: 'Hoa thì khó mang lên máy bay, sách thì nặng, nên người nam đồng ý chọn khăn tay.',
                en: 'Flowers are hard to take on a plane and books are heavy, so he agrees on a handkerchief.'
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
                ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとは いま なんさいですか。',
                translation: {
                  vi: 'Một người nữ và một người nam đang nói chuyện. Người nam hiện bao nhiêu tuổi?',
                  en: 'A woman and a man are talking. How old is the man now?'
                }
              },
              {
                speakerId: 'f',
                ja: 'おたんじょうび、おめでとうございます。２１{歳|さい}ですか。'
              },
              {
                speakerId: 'm',
                ja: 'いいえ、あねは ２１{歳|さい}ですが、わたしは １９{歳|さい}に なりました。'
              },
              {
                speakerId: 'f',
                ja: 'そうですか。わかいですね。'
              }
            ],
            scriptQuestion: 'おとこの ひとは いま なんさいですか。',
            scriptQuestionTranslation: {
              vi: 'Người nam hiện bao nhiêu tuổi?',
              en: 'How old is the man now?'
            },
            choices: ['１９さい', '２０さい', '２１さい', '２２さい'],
            answer: 0,
            explanation: {
              vi: 'Chị gái 21 tuổi, còn người nam vừa tròn 19 tuổi.',
              en: 'His older sister is 21. He has just turned 19.'
            }
          },
          questions: [
            {
              id: 'l2-1',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは ごしゅじんと どこで はじめて あいましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ごしゅじんとは どこで はじめて あいましたか。だいがくですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、だいがくじゃ ありません。りょこうの とき、ひこうきで となりの せきでした。'
                },
                {
                  speakerId: 'm',
                  ja: 'へえ、ひこうきの なかですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。いまは おなじ かいしゃで はたらいて います。'
                }
              ],
              scriptQuestion: 'おんなの ひとは ごしゅじんと どこで はじめて あいましたか。',
              choices: ['だいがく', 'かいしゃ', 'ひこうきの なか', 'ホテル'],
              answer: 2,
              explanation: {
                vi: 'Hai người ngồi cạnh nhau trên máy bay. Làm cùng công ty là chuyện bây giờ.',
                en: 'They sat next to each other on a plane. They work at the same company now, but that came later.'
              }
            },
            {
              id: 'l2-2',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとは どうして あの レストランへ もう いきませんか。'
                },
                {
                  speakerId: 'f',
                  ja: 'えきの まえの レストランは どうでしたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'りょうりは おいしかったです。それに、あまり たかくなかったですよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいですね。じゃあ、また いきますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、もう いきません。おんがくが とても うるさかったですから。'
                }
              ],
              scriptQuestion: 'おとこの ひとは どうして あの レストランへ もう いきませんか。',
              choices: ['たかいから', 'うるさいから', 'とおいから', 'おいしくないから'],
              answer: 1,
              explanation: {
                vi: 'Món ăn ngon và không đắt, nhưng nhạc ồn quá: うるさい.',
                en: 'The food was good and not expensive, but the music was too loud: うるさい.'
              }
            },
            {
              id: 'l2-3',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとの あたらしい くるまは なにいろですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'くるまを かいましたか。まえの くるまは しろでしたね。'
                },
                {
                  speakerId: 'm',
                  ja: 'ええ。こんどは くろい くるまを かいたかったです。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、くろですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ。つまが あおが すきですから、あおい くるまに しました。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうですか。わたしの くるまは あかいですよ。'
                }
              ],
              scriptQuestion: 'おとこの ひとの あたらしい くるまは なにいろですか。',
              choices: ['しろ', 'くろ', 'あか', 'あお'],
              answer: 3,
              explanation: {
                vi: 'Xe cũ màu trắng, người nam muốn mua màu đen nhưng vợ thích màu xanh. Xe màu đỏ là của người nữ đang nói chuyện.',
                en: 'The old car was white and he wanted a black one, but his wife likes blue. The red car belongs to the woman he is talking to.'
              }
            },
            {
              id: 'l2-4',
              script: [
                {
                  ja: 'おとこの ひとと おんなの がくせいが はなして います。おんなの がくせいの なつやすみは いつからですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'もうすぐ なつやすみですね。らいしゅうからですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、７{月|がつ}２０{日|か}まで じゅぎょうが あります。やすみは ２１{日|にち}からです。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。すぐ くにへ かえりますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、２５{日|にち}の ひこうきで かえります。'
                }
              ],
              scriptQuestion: 'おんなの がくせいの なつやすみは いつからですか。',
              choices: ['７がつ １１にち', '７がつ はつか', '７がつ ２１にち', '７がつ ２５にち'],
              answer: 2,
              explanation: {
                vi: 'Lịch học đến hết ngày 20 (はつか), kỳ nghỉ bắt đầu từ ngày 21. Ngày 25 là chuyến bay về nước.',
                en: 'Classes run until the 20th (はつか) and the holiday starts on the 21st. The 25th is her flight home.'
              }
            },
            {
              id: 'l2-5',
              script: [
                {
                  ja: 'かいしゃで おんなの ひとと おとこの ひとが はなして います。だれが おとこの ひとの おべんとうを つくりましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'おいしい おべんとうですね。おかあさんが つくりましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、ははは あさ とても はやく しごとに いきますから。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、じぶんで？'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、わたしは りょうりが へたです。おとうとが つくりました。'
                },
                {
                  speakerId: 'f',
                  ja: 'えっ、おとうとさんが？すごいですね。'
                }
              ],
              scriptQuestion: 'だれが おとこの ひとの おべんとうを つくりましたか。',
              choices: ['おとうとさん', 'おかあさん', 'おとこの ひと', 'おねえさん'],
              answer: 0,
              explanation: {
                vi: 'Mẹ đi làm từ sớm, còn người nam nấu ăn dở. Người làm là em trai: おとうと.',
                en: 'His mother leaves early and he is a bad cook. His younger brother made it: おとうと.'
              }
            },
            {
              id: 'l2-6',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは いま、やすみの ひに よく なにを しますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'やすみの ひは よく なにを しますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'まえは よく およぎに いきましたが、いまは うちで えを かいて います。'
                },
                {
                  speakerId: 'm',
                  ja: 'えですか。いいですね。わたしは うちで おんがくを ききます。'
                },
                {
                  speakerId: 'f',
                  ja: 'おんがくも いいですね。どんな おんがくが すきですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ピアノの おんがくです。'
                }
              ],
              scriptQuestion: 'おんなの ひとは いま、やすみの ひに よく なにを しますか。',
              choices: ['およぎます', 'えを かきます', 'おんがくを ききます', 'えを みます'],
              answer: 1,
              explanation: {
                vi: 'Đi bơi là chuyện trước đây (まえは). Bây giờ người nữ vẽ tranh. Nghe nhạc là việc của người nam.',
                en: 'Swimming was before (まえは). Now she draws pictures. Listening to music is what the man does.'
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
            situation: 'きょうは ともだちの たんじょうびです。',
            situationPicture: 'birthday',
            script: [
              {
                ja: 'きょうは ともだちの たんじょうびです。なんと いいますか。',
                translation: {
                  vi: 'Hôm nay là sinh nhật của một người bạn. Bạn nói gì?',
                  en: "Today is a friend's birthday. What do you say?"
                }
              }
            ],
            spokenChoices: ['ごちそうさま。', 'おかげさまで。', 'おめでとう。'],
            answer: 2,
            explanation: {
              vi: 'おめでとう dùng để chúc mừng sinh nhật hoặc chuyện vui. ごちそうさま nói sau khi ăn xong.',
              en: 'おめでとう is said on a birthday or other happy event. ごちそうさま is said after a meal.'
            }
          },
          questions: [
            {
              id: 'l3-1',
              situation: 'じゅぎょうに おくれました。いま きょうしつに はいります。',
              situationPicture: 'lateForClass',
              script: [{ ja: 'じゅぎょうに おくれました。せんせいに なんと いいますか。' }],
              spokenChoices: [
                'おそく なって、すみません。',
                'はやく きて ください。',
                'おそいですね。'
              ],
              answer: 0,
              explanation: {
                vi: 'おそく なって、すみません là xin lỗi vì đến muộn. Hai câu còn lại là nói người khác đến muộn.',
                en: 'おそく なって、すみません is an apology for being late. The other two would blame someone else.'
              }
            },
            {
              id: 'l3-2',
              situation: 'おきゃくさんに おちゃを だします。',
              situationPicture: 'offerTea',
              script: [{ ja: 'おきゃくさんに おちゃを だします。なんと いいますか。' }],
              spokenChoices: ['おちゃを ください。', 'おちゃを どうぞ。', 'いただきます。'],
              answer: 1,
              explanation: {
                vi: 'どうぞ dùng khi mời. ください là xin, còn いただきます là câu của khách.',
                en: 'どうぞ offers something. ください asks for it, and いただきます is what the guest says.'
              }
            },
            {
              id: 'l3-3',
              situation: 'あさ、こどもが がっこうへ いきます。',
              situationPicture: 'seeOff',
              script: [
                { ja: 'こどもが いまから がっこうへ いきます。おかあさんは なんと いいますか。' }
              ],
              spokenChoices: [
                'いって きます。',
                'おかえりなさい。',
                'いって らっしゃい。きを つけて。'
              ],
              answer: 2,
              explanation: {
                vi: 'Người ở nhà nói いって らっしゃい. いって きます là câu của người con, おかえりなさい nói với người vừa về.',
                en: 'The one who stays says いって らっしゃい. いって きます is what the child says, おかえりなさい is for someone coming home.'
              }
            },
            {
              id: 'l3-4',
              situation: 'かんじの よみかたが わかりません。ともだちに ききます。',
              situationPicture: 'askKanji',
              script: [{ ja: 'かんじの よみかたが わかりません。ともだちに なんと いいますか。' }],
              spokenChoices: [
                'この かんじを よみましょうか。',
                'この かんじは なんと よみますか。',
                'この かんじを よみましたか。'
              ],
              answer: 1,
              explanation: {
                vi: 'なんと よみますか là hỏi cách đọc. よみましょうか là đề nghị đọc giúp người kia.',
                en: 'なんと よみますか asks how it is read. よみましょうか offers to read it for the other person.'
              }
            },
            {
              id: 'l3-5',
              situation: 'ともだちと いっしょに テニスを したいです。',
              situationPicture: 'inviteTennis',
              script: [{ ja: 'ともだちと いっしょに テニスを したいです。なんと いいますか。' }],
              spokenChoices: [
                'いっしょに テニスを しませんか。',
                'いっしょに テニスを しましたか。',
                'いっしょに テニスを して いますか。'
              ],
              answer: 0,
              explanation: {
                vi: '〜ませんか là lời rủ. 〜ましたか hỏi chuyện đã qua, 〜て いますか hỏi việc đang làm.',
                en: '〜ませんか invites someone. 〜ましたか asks about the past and 〜て いますか about what is going on.'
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
                ja: 'どこで にほんごを ならいましたか。'
              }
            ],
            spokenChoices: [
              '３{年|ねん}{間|かん} ならいました。',
              'くにの がっこうで ならいました。',
              'とても おもしろいです。'
            ],
            answer: 1,
            explanation: {
              vi: 'どこで hỏi nơi chốn: ở trường tại quê nhà. ３年間 là câu trả lời cho "bao lâu".',
              en: 'どこで asks for the place: at a school back home. ３年間 answers "how long".'
            }
          },
          questions: [
            {
              id: 'l4-1',
              script: [
                {
                  speakerId: 'm',
                  ja: 'すみません、この かばんは いくらですか。'
                }
              ],
              spokenChoices: ['いつつです。', 'おおきいです。', '５０００{円|えん}です。'],
              answer: 2,
              explanation: {
                vi: 'いくら hỏi giá tiền: 5.000 yên. いつつ là năm cái, trả lời cho いくつ.',
                en: 'いくら asks the price: 5,000 yen. いつつ is five things, the answer to いくつ.'
              }
            },
            {
              id: 'l4-2',
              script: [
                {
                  speakerId: 'f',
                  ja: 'すみません、その しおを とって ください。'
                }
              ],
              spokenChoices: [
                'はい、どうぞ。',
                'はい、おねがいします。',
                'はい、とても おいしいです。'
              ],
              answer: 0,
              explanation: {
                vi: 'Người kia nhờ lấy giúp lọ muối nên bạn đưa và nói どうぞ.',
                en: 'She asks you to pass the salt, so you hand it over with どうぞ.'
              }
            },
            {
              id: 'l4-3',
              script: [
                {
                  speakerId: 'm',
                  ja: 'どうして きのうの パーティーに きませんでしたか。'
                }
              ],
              spokenChoices: [
                'ともだちと いっしょに きました。',
                'あたまが いたかったですから。',
                'はい、きませんでした。'
              ],
              answer: 1,
              explanation: {
                vi: 'どうして hỏi lý do nên câu trả lời có から: vì tôi bị đau đầu.',
                en: 'どうして asks the reason, and the answer ends in から: because I had a headache.'
              }
            },
            {
              id: 'l4-4',
              script: [
                {
                  speakerId: 'f',
                  ja: 'いもうとさんは どんな ひとですか。'
                }
              ],
              spokenChoices: [
                'あかるくて やさしい ひとです。',
                'あそこに います。',
                'いもうとは ふたり います。'
              ],
              answer: 0,
              explanation: {
                vi: 'どんな ひと hỏi người đó như thế nào: vui vẻ và tốt bụng. あそこに います là trả lời cho どこ (ở đâu).',
                en: 'どんな ひと asks what someone is like: cheerful and kind. あそこに います answers どこ (where).'
              }
            },
            {
              id: 'l4-5',
              script: [
                {
                  speakerId: 'm',
                  ja: 'じゃあ、また らいしゅう あいましょう。'
                }
              ],
              spokenChoices: [
                'はい、はじめまして。',
                'はい、せんしゅう あいました。',
                'ええ、また らいしゅう。'
              ],
              answer: 2,
              explanation: {
                vi: 'Người kia chào tạm biệt, hẹn tuần sau gặp, nên bạn đáp lại như vậy. はじめまして chỉ dùng khi gặp lần đầu.',
                en: 'He is saying goodbye until next week, so you say the same back. はじめまして is for a first meeting.'
              }
            },
            {
              id: 'l4-6',
              script: [
                {
                  speakerId: 'f',
                  ja: 'もう この えいがを みましたか。'
                }
              ],
              spokenChoices: [
                'ええ、みましょう。',
                'いいえ、まだ みて いません。',
                'いいえ、えいがかんじゃ ありません。'
              ],
              answer: 1,
              explanation: {
                vi: 'もう 〜ましたか hỏi đã làm chưa. Trả lời "chưa" là まだ 〜て いません.',
                en: 'もう 〜ましたか asks if it is done. "Not yet" is まだ 〜て いません.'
              }
            }
          ]
        }
      ]
    }
  ]
};
