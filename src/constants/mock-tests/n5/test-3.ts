import type { MockSpeaker, MockTest } from '@/types/mock-test.ts';

const SPEAKERS: MockSpeaker[] = [
  { id: 'm', gender: 'male' },
  { id: 'f', gender: 'female' }
];

const CHOOSE_ONE = '１・２・３・４から いちばん いい ものを ひとつ えらんで ください。';

/** The same line in the grammar and reading paper, which prints N5 kanji with furigana like the real one. */
const CHOOSE_ONE_KANJI = '１・２・３・４から いちばん いい ものを {一|ひと}つ えらんで ください。';

/** N5 mock test 3, written by hand to the official N5 layout (question types and counts). */
export const n5MockTest3: MockTest = {
  id: 'test-3',
  title: { en: 'N5 mock test 3', vi: 'Đề thi thử N5 số 3' },
  intro: {
    en: 'A third full paper with all new questions: months and counters, joining adjectives, a class notice, a bus tour list and everyday talks.',
    vi: 'Đề đầy đủ thứ ba với câu hỏi mới hoàn toàn: tháng và đơn vị đếm, nối tính từ, thông báo của lớp, bảng tour xe buýt và hội thoại hằng ngày.'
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
              prompt: 'つぎの [[駅]]で おりて ください。',
              choices: ['みせ', 'まち', 'えき', 'みち'],
              answer: 2,
              explanation: {
                en: '駅 is えき (station). みせ is 店 and みち is 道.',
                vi: '駅 đọc là えき (nhà ga). みせ là 店, みち là 道.'
              }
            },
            {
              id: 'v1-2',
              prompt: 'わたしは [[四月]]に にほんへ きました。',
              choices: ['しがつ', 'よんがつ', 'しげつ', 'よんげつ'],
              answer: 0,
              explanation: {
                en: 'April is しがつ: 四 is read し and 月 is read がつ in the names of the months.',
                vi: 'Tháng 4 là しがつ: trong tên các tháng, 四 đọc là し và 月 đọc là がつ.'
              }
            },
            {
              id: 'v1-3',
              prompt: 'この かわは とても [[長い]]です。',
              choices: ['ひろい', 'ながい', 'たかい', 'ふかい'],
              answer: 1,
              explanation: {
                en: '長い is ながい (long). ひろい is wide, たかい high and ふかい deep.',
                vi: '長い đọc là ながい (dài). ひろい là rộng, たかい là cao, ふかい là sâu.'
              }
            },
            {
              id: 'v1-4',
              prompt: 'あとで [[電話]]を かけます。',
              choices: ['でんは', 'てんわ', 'でんしゃ', 'でんわ'],
              answer: 3,
              explanation: {
                en: '電話 is でんわ (telephone): 電 でん + 話 わ. でんしゃ is 電車.',
                vi: '電話 đọc là でんわ (điện thoại): 電 でん + 話 わ. でんしゃ là 電車.'
              }
            },
            {
              id: 'v1-5',
              prompt: 'えんぴつを [[六本]] かいました。',
              choices: ['ろくほん', 'ろっぽん', 'ろくぽん', 'ろっぼん'],
              answer: 1,
              explanation: {
                en: 'Six long things are ろっぽん. The other special ones are いっぽん (1), さんぼん (3), はっぽん (8) and じゅっぽん (10).',
                vi: 'Đếm 6 vật dài là ろっぽん. Các số đặc biệt khác là いっぽん (1), さんぼん (3), はっぽん (8) và じゅっぽん (10).'
              }
            },
            {
              id: 'v1-6',
              prompt: 'ちちは よる ほんを [[読みます]]。',
              choices: ['よみます', 'のみます', 'かいます', 'やすみます'],
              answer: 0,
              explanation: {
                en: '読みます is よみます (to read). のみます is 飲みます, かいます is 買います and やすみます is 休みます.',
                vi: '読みます đọc là よみます (đọc). のみます là 飲みます, かいます là 買います, やすみます là 休みます.'
              }
            },
            {
              id: 'v1-7',
              prompt: '[[東]]の そらが あかるく なりました。',
              choices: ['にし', 'みなみ', 'きた', 'ひがし'],
              answer: 3,
              explanation: {
                en: '東 is ひがし (east). にし is 西, みなみ is 南 and きた is 北.',
                vi: '東 đọc là ひがし (phía đông). にし là 西, みなみ là 南, きた là 北.'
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
                en: 'かいしゃ (company) is 会社. 合 has 口 at the bottom, and 仕 is the し of しごと.',
                vi: 'かいしゃ (công ty) viết là 会社. Chữ 合 có 口 ở dưới, còn 仕 là し trong しごと.'
              }
            },
            {
              id: 'v2-2',
              prompt: 'えきから [[たくしー]]に のりました。',
              choices: ['タクツー', 'クタシー', 'タワシー', 'タクシー'],
              answer: 3,
              explanation: {
                en: 'Taxi is タクシー. Look out for シ and ツ, ク and ワ.',
                vi: 'Taxi viết là タクシー. Dễ nhầm シ với ツ, ク với ワ.'
              }
            },
            {
              id: 'v2-3',
              prompt: 'コップに みずが [[すこし]] あります。',
              choices: ['少し', '小し', '多し', '歩し'],
              answer: 0,
              explanation: {
                en: 'すこし (a little) is 少し. 小 is the one in 小さい (small), and 多 is in 多い (many).',
                vi: 'すこし (một ít) viết là 少し. 小 là chữ trong 小さい (nhỏ), còn 多 là chữ trong 多い (nhiều).'
              }
            },
            {
              id: 'v2-4',
              prompt: '[[どようび]]に かいものを します。',
              choices: ['士よう日', '上よう日', '土よう日', '工よう日'],
              answer: 2,
              explanation: {
                en: 'どようび (Saturday) is 土よう日. In 土 the bottom line is the longer one; in 士 it is the top one.',
                vi: 'どようび (thứ Bảy) viết là 土よう日. Chữ 土 có nét ngang dưới dài hơn, còn 士 có nét ngang trên dài hơn.'
              }
            },
            {
              id: 'v2-5',
              prompt: 'ゆうべ ははに てがみを [[かきました]]。',
              choices: ['筆きました', '書きました', '昼きました', '事きました'],
              answer: 1,
              explanation: {
                en: 'かきました (wrote) is 書きました. 筆 is a brush, 昼 is noon and 事 is a matter.',
                vi: 'かきました (đã viết) viết là 書きました. 筆 là bút lông, 昼 là buổi trưa, 事 là sự việc.'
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
                en: 'Floors are counted with かい. こ is for small things, ど for times or degrees, わ for birds.',
                vi: 'Đếm tầng nhà dùng かい. こ đếm vật nhỏ, ど đếm số lần hoặc nhiệt độ, わ đếm chim.'
              }
            },
            {
              id: 'v3-2',
              prompt: 'きのうは しごとが おおくて、とても （　　）。',
              choices: ['はれました', 'まがりました', 'つかれました', 'ならびました'],
              answer: 2,
              explanation: {
                en: 'With so much work you get tired: つかれる. はれる is to clear up, まがる to turn, ならぶ to line up.',
                vi: 'Nhiều việc nên rất mệt: つかれる. はれる là trời quang, まがる là rẽ, ならぶ là xếp hàng.'
              }
            },
            {
              id: 'v3-3',
              prompt: 'あさ おきて、つめたい みずで かおを （　　）。',
              choices: ['あらいます', 'みがきます', 'あびます', 'ぬぎます'],
              answer: 0,
              explanation: {
                en: 'You wash your face: かおを あらう. みがく goes with teeth, あびる with a shower, ぬぐ with clothes.',
                vi: 'Rửa mặt là かおを あらう. みがく dùng cho răng, あびる cho vòi sen, ぬぐ là cởi quần áo.'
              }
            },
            {
              id: 'v3-4',
              prompt: 'この かばんは ほんが たくさん はいって いますから、（　　）です。',
              choices: ['かるい', 'ぬるい', 'わかい', 'おもい'],
              answer: 3,
              explanation: {
                en: 'A bag full of books is heavy: おもい. かるい is light, ぬるい lukewarm, わかい young.',
                vi: 'Túi đựng nhiều sách nên nặng: おもい. かるい là nhẹ, ぬるい là nguội, わかい là trẻ.'
              }
            },
            {
              id: 'v3-5',
              prompt: 'この へやは あついですね。（　　）を つけましょう。',
              choices: ['スプーン', 'ノート', 'エアコン', 'ナイフ'],
              answer: 2,
              explanation: {
                en: 'When a room is hot you turn on the air conditioner: エアコンを つける.',
                vi: 'Phòng nóng thì bật điều hòa: エアコンを つける. スプーン là thìa, ナイフ là dao.'
              }
            },
            {
              id: 'v3-6',
              prompt: 'わからない ことばが ありましたから、せんせいに （　　）を しました。',
              choices: ['せんたく', 'しつもん', 'けっこん', 'さんぽ'],
              answer: 1,
              explanation: {
                en: 'You ask the teacher a question: しつもんを する. せんたく is laundry, けっこん marriage, さんぽ a walk.',
                vi: 'Đặt câu hỏi cho giáo viên là しつもんを する. せんたく là giặt giũ, けっこん là kết hôn, さんぽ là đi dạo.'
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
                en: 'おば is an aunt: a sister of your mother or father. The mother of a parent is そぼ, a brother of a parent おじ.',
                vi: 'おば là cô, dì, tức chị em gái của bố hoặc mẹ. Mẹ của bố mẹ là そぼ (bà), anh em trai của bố mẹ là おじ.'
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
                en: 'にぎやか is lively, with many people around. Its opposite is しずか (quiet).',
                vi: 'にぎやか là nhộn nhịp, có đông người. Trái nghĩa là しずか (yên tĩnh).'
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
                en: 'けさ is this morning (きょうの あさ), and さんぽ is a walk outside.',
                vi: 'けさ là sáng nay (きょうの あさ), còn さんぽ là đi dạo bên ngoài.'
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
        vi: 'Kiến thức ngôn ngữ (ngữ pháp) - đọc hiểu'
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
                en: 'や names a few things out of many, often with など: books, notebooks and so on.',
                vi: 'や kể ra vài thứ trong nhiều thứ, hay đi với など: sách, vở, v.v.'
              }
            },
            {
              id: 'g1-2',
              prompt: 'この バスは {大|だい}{学|がく}（　　） {前|まえ}に とまります。',
              choices: ['の', 'に', 'で', 'と'],
              answer: 0,
              explanation: {
                en: 'A place word such as 前 joins the noun with の: 大学の 前, in front of the university.',
                vi: 'Từ chỉ vị trí như 前 nối với danh từ bằng の: 大学の 前 là trước trường đại học.'
              }
            },
            {
              id: 'g1-3',
              prompt: 'わたしは くだものの {中|なか}で りんご（　　） いちばん すきです。',
              choices: ['を', 'で', 'へ', 'が'],
              answer: 3,
              explanation: {
                en: 'What you like takes が before すき: りんごが すきです. N の 中で is "among".',
                vi: 'Thứ mình thích đi với が trước すき: りんごが すきです. N の 中で là "trong số".'
              }
            },
            {
              id: 'g1-4',
              prompt:
                'ぎんこうは {午|ご}{前|ぜん} ９{時|じ}（　　） {午|ご}{後|ご} ３{時|じ}までです。',
              choices: ['を', 'から', 'で', 'へ'],
              answer: 1,
              explanation: {
                en: '〜から 〜まで gives the start and the end: from 9 a.m. to 3 p.m.',
                vi: '〜から 〜まで chỉ điểm đầu và điểm cuối: từ 9 giờ sáng đến 3 giờ chiều.'
              }
            },
            {
              id: 'g1-5',
              prompt:
                'A「ジョンさんは {日|に}{本|ほん}に （　　） いますか。」\nB「３{年|ねん}です。」',
              choices: ['どのくらい', 'どうして', 'いくら', 'いつ'],
              answer: 0,
              explanation: {
                en: 'The answer is a length of time (3 years), so the question is どのくらい, how long. いつ asks for a point in time.',
                vi: 'Câu trả lời là khoảng thời gian (3 năm) nên câu hỏi là どのくらい (bao lâu). いつ hỏi thời điểm.'
              }
            },
            {
              id: 'g1-6',
              prompt: 'わたしの アパートは （　　） きれいです。',
              choices: ['しずかな', 'しずかに', 'しずかで', 'しずかだ'],
              answer: 2,
              explanation: {
                en: 'な-adjectives join the next one with で: しずかで きれいです, quiet and clean.',
                vi: 'Tính từ な nối với tính từ sau bằng で: しずかで きれいです (yên tĩnh và sạch đẹp).'
              }
            },
            {
              id: 'g1-7',
              prompt: 'いもうとは まだ じてんしゃに （　　） ことが できません。',
              choices: ['のって', 'のる', 'のった', 'のり'],
              answer: 1,
              explanation: {
                en: 'V dictionary form + ことが できます says what someone can do: のる ことが できません, cannot ride.',
                vi: 'V thể nguyên dạng + ことが できます nói về khả năng: のる ことが できません là không biết đi (xe).'
              }
            },
            {
              id: 'g1-8',
              prompt: '１０{月|がつ}に なりました。{朝|あさ}と よるは （　　） なりました。',
              choices: ['すずしい', 'すずしくて', 'すずしいに', 'すずしく'],
              answer: 3,
              explanation: {
                en: 'い-adjectives change い to く before なる: すずしく なりました, it has become cool.',
                vi: 'Tính từ い đổi い thành く trước なる: すずしく なりました (trời đã trở nên mát mẻ).'
              }
            },
            {
              id: 'g1-9',
              prompt:
                '{山|やま}{田|だ}「なつやすみに {何|なに}を しますか。」\nアリ「{国|くに}へ （　　）です。{早|はや}く かぞくに {会|あ}いたいですから。」',
              choices: ['{帰|かえ}って', '{帰|かえ}りたい', '{帰|かえ}り', '{帰|かえ}りましょう'],
              answer: 1,
              explanation: {
                en: 'V-ます stem + たいです says what you want to do: 帰りたいです, I want to go home.',
                vi: 'V-ます bỏ ます + たいです nói điều mình muốn làm: 帰りたいです (tôi muốn về).'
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
                en: 'わたしの うちは 駅 から 歩いて １０分 ぐらい です。(My home is about ten minutes on foot from the station.)',
                vi: 'わたしの うちは 駅 から 歩いて １０分 ぐらい です。(Nhà tôi cách ga khoảng 10 phút đi bộ.)'
              }
            },
            {
              id: 'g2-2',
              prompt: 'とうきょうは わたしの ＿＿ ＿＿ ★ ＿＿ です。',
              choices: ['にぎやか', 'より', 'まち', 'ずっと'],
              answer: 3,
              explanation: {
                en: 'とうきょうは わたしの まち より ずっと にぎやか です。(Tokyo is much livelier than my town.) ずっと stands before the adjective.',
                vi: 'とうきょうは わたしの まち より ずっと にぎやか です。(Tokyo nhộn nhịp hơn hẳn thị trấn của tôi.) ずっと đứng trước tính từ.'
              }
            },
            {
              id: 'g2-3',
              prompt:
                'A「あの {人|ひと}は だれですか。」\nB「マリアさんです。とても ＿＿ ＿＿ ★ ＿＿ {人|ひと}ですよ。」',
              choices: ['な', 'うた', 'じょうず', 'が'],
              answer: 2,
              explanation: {
                en: 'とても うた が じょうず な 人ですよ。(A person who is very good at singing.) な-adjectives keep な before a noun.',
                vi: 'とても うた が じょうず な 人ですよ。(Là người hát rất hay.) Tính từ な giữ な trước danh từ.'
              }
            },
            {
              id: 'g2-4',
              prompt: 'わたしは まだ ＿＿ ＿＿ ★ ＿＿ ありません。',
              choices: ['に', 'のぼった', 'ことが', 'ふじさん'],
              answer: 1,
              explanation: {
                en: 'わたしは まだ ふじさん に のぼった ことが ありません。(I have never climbed Mt. Fuji.) V-た ことが あります tells an experience.',
                vi: 'わたしは まだ ふじさん に のぼった ことが ありません。(Tôi chưa từng leo núi Phú Sĩ.) V-た ことが あります nói về kinh nghiệm.'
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
                en: 'Someone does something for me: 〜て くれました. 〜て あげました is for something I do for others.',
                vi: 'Người khác làm gì đó cho mình: 〜て くれました. 〜て あげました là mình làm cho người khác.'
              }
            },
            {
              id: 'g3-2',
              prompt: '（２）',
              choices: ['だから', 'でも', 'もっと', 'まだ'],
              answer: 0,
              explanation: {
                en: 'I want to make good curry too, so I will learn from Ken: だから gives the result. でも (but) does not fit, since the two ideas do not contrast.',
                vi: 'Tôi cũng muốn nấu cà ri ngon nên sẽ học nấu ăn từ Ken: だから nêu kết quả. でも (nhưng) không hợp vì hai ý không trái ngược nhau.'
              }
            },
            {
              id: 'g3-3',
              prompt: '（３）',
              choices: ['まで', 'より', 'から', 'だけ'],
              answer: 1,
              explanation: {
                en: 'より is "than": Yuki is taller than me.',
                vi: 'より là "hơn so với": Yuki cao hơn tôi.'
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
                en: '来月から is in the future, so the past forms do not fit: 話したいです, I want to talk.',
                vi: '来月から là chuyện tương lai nên không dùng thể quá khứ: 話したいです (tôi muốn nói chuyện).'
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
                'きのう、デパートへ {行|い}きました。くろい くつを {買|か}いたかったですが、{高|たか}かったですから、{買|か}いませんでした。それから、{母|はは}の たんじょうびの プレゼントを {見|み}ました。きれいな ハンカチが ありましたから、それを {買|か}いました。{帰|かえ}る {前|まえ}に、デパートの きっさてんで ケーキを {食|た}べました。'
              ]
            },
            {
              titleJa: '（２）　{学|がっ}{校|こう}に、この おしらせが あります。',
              lines: [
                'Aクラスの みなさんへ',
                '{木|き}{村|むら}{先|せん}{生|せい}が びょうきですから、{今日|きょう}の {午|ご}{前|ぜん}の じゅぎょうは ありません。{午|ご}{後|ご}の じゅぎょうは １{時|じ}からです。{山|やま}{川|かわ}{先|せん}{生|せい}が おしえます。しゅくだいは、あした {木|き}{村|むら}{先|せん}{生|せい}に {出|だ}して ください。',
                '１１{月|がつ}７{日|か}　さくら{日|に}{本|ほん}{語|ご}{学|がっ}{校|こう}'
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
                en: 'The shoes were too expensive. The writer bought only the handkerchief and ate the cake in the café.',
                vi: 'Giày đắt nên không mua. Người viết chỉ mua khăn tay, còn bánh ngọt thì ăn ở quán cà phê.'
              }
            },
            {
              id: 'g4-2',
              prompt: '（２）Aクラスの {学|がく}{生|せい}は {今日|きょう} {何|なに}を しますか。',
              choices: [
                '{午|ご}{前|ぜん}、{木|き}{村|むら}{先|せん}{生|せい}の じゅぎょうに {出|で}ます。',
                '{木|き}{村|むら}{先|せん}{生|せい}に しゅくだいを {出|だ}します。',
                '{山|やま}{川|かわ}{先|せん}{生|せい}に しゅくだいを {出|だ}します。',
                '{午|ご}{後|ご}、{山|やま}{川|かわ}{先|せん}{生|せい}の じゅぎょうに {出|で}ます。'
              ],
              answer: 3,
              explanation: {
                en: 'There is no morning class. The afternoon class starts at one with Yamakawa, and the homework is for tomorrow.',
                vi: 'Buổi sáng không có tiết. Buổi chiều học từ 1 giờ với giáo viên Yamakawa, còn bài tập thì mai mới nộp.'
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
                '{先|せん}{週|しゅう}の {木|もく}{曜|よう}{日|び}、{小|ちい}さい {男|おとこ}の{子|こ}が ひとりで みせに {来|き}ました。{男|おとこ}の{子|こ}は「お{母|かあ}さんの たんじょうびに はなを あげたいです」と {言|い}いました。でも、お{金|かね}は １００{円|えん}だけでした。みせの はなは、いちばん {安|やす}い ものも ２００{円|えん}です。わたしは こまりました。',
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
                en: 'The boy had only 100 yen, and even the cheapest flower was 200 yen.',
                vi: 'Cậu bé chỉ có 100 yên, trong khi hoa rẻ nhất cũng 200 yên.'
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
                en: 'The 200 yen flower was sold for 100 yen, so cheaply: 安く うりました.',
                vi: 'Bông hoa 200 yên được bán với giá 100 yên, tức là bán rẻ: 安く うりました.'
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
                en: 'The temples are on Saturday, the mountain has no lunch, and the sea costs 6,500 yen. The zoo is on a Sunday, 4,500 yen, with lunch.',
                vi: 'Tour chùa vào thứ Bảy, tour núi không có bữa trưa, tour biển giá 6.500 yên. Tour sở thú vào Chủ Nhật, 4.500 yên và có bữa trưa.'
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
          instructionTranslation: {
            en: 'In part 1, first listen to the question. Then listen to the talk and choose the best answer from 1 to 4 on the question sheet.',
            vi: 'Ở phần 1, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4 trong đề.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l1-example',
            script: [
              {
                ja: 'おとこの ひとと おんなの ひとが はなして います。おとこの ひとは なにで びじゅつかんへ いきますか。',
                translation: {
                  en: 'A man and a woman are talking. How will the man get to the art museum?',
                  vi: 'Một người nam và một người nữ đang nói chuyện. Người nam đi đến bảo tàng mỹ thuật bằng gì?'
                }
              },
              { speakerId: 'm', ja: 'びじゅつかんへ いきたいです。バスは ありますか。' },
              { speakerId: 'f', ja: 'バスは ありません。ちかてつが べんりですよ。' },
              { speakerId: 'm', ja: 'そうですか。じゃあ、ちかてつで いきます。' }
            ],
            scriptQuestion: 'おとこの ひとは なにで びじゅつかんへ いきますか。',
            scriptQuestionTranslation: {
              en: 'How will the man get to the art museum?',
              vi: 'Người nam đi đến bảo tàng mỹ thuật bằng gì?'
            },
            choices: ['バス', 'タクシー', 'じてんしゃ', 'ちかてつ'],
            answer: 3,
            explanation: {
              en: 'There is no bus, so he takes the underground: ちかてつ.',
              vi: 'Không có xe buýt nên người nam đi tàu điện ngầm: ちかてつ.'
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
                { speakerId: 'm', ja: 'おおきいのと ちいさいのと、どちらが いいですか。' },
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
                { kind: 'cake', size: 'big', top: 'fruit' },
                { kind: 'cake', size: 'small', top: 'fruit' },
                { kind: 'cake', size: 'big', top: 'chocolate' },
                { kind: 'cake', size: 'small', top: 'chocolate' }
              ],
              answer: 0,
              explanation: {
                en: 'Her child loves fruit, and friends are coming too, so she takes the big fruit cake.',
                vi: 'Con thích trái cây, và hôm nay có cả bạn của con đến, nên người nữ mua bánh trái cây cỡ lớn.'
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
                { speakerId: 'm', ja: 'はい。コップも だしましょうか。' },
                { speakerId: 'f', ja: 'コップは もう だしました。' },
                { speakerId: 'm', ja: 'わかりました。はしは？' },
                {
                  speakerId: 'f',
                  ja: 'きょうは カレーですから、はしは つかいません。スプーンを おねがいします。'
                },
                { speakerId: 'm', ja: 'はい、おさらと スプーンですね。' }
              ],
              scriptQuestion: 'おとこの ひとは いまから テーブルに なにを だしますか。',
              choices: ['さらと コップ', 'さらと はし', 'さらと スプーン', 'コップと スプーン'],
              choicePictures: [
                { kind: 'items', items: ['plate', 'cup'] },
                { kind: 'items', items: ['plate', 'chopsticks'] },
                { kind: 'items', items: ['plate', 'spoon'] },
                { kind: 'items', items: ['cup', 'spoon'] }
              ],
              answer: 2,
              explanation: {
                en: 'The cups are already out, and with curry they need spoons, not chopsticks.',
                vi: 'Cốc đã bày rồi, và ăn cà ri thì cần thìa, không cần đũa.'
              }
            },
            {
              id: 'l1-3',
              script: [
                {
                  ja: 'おとこの ひとが はいしゃに でんわを して います。おとこの ひとは きょう なんじに いきますか。'
                },
                { speakerId: 'f', ja: 'はい、やまもと しかです。' },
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
                { speakerId: 'f', ja: 'はい、おまちして います。' }
              ],
              scriptQuestion: 'おとこの ひとは きょう なんじに いきますか。',
              choices: ['４じ', '４じはん', '５じ', '６じ'],
              choicePictures: [
                { kind: 'clock', hour: 4, minute: 0 },
                { kind: 'clock', hour: 4, minute: 30 },
                { kind: 'clock', hour: 5, minute: 0 },
                { kind: 'clock', hour: 6, minute: 0 }
              ],
              answer: 1,
              explanation: {
                en: 'Five is not possible (ちょっと……), and at six he has his part-time job, so half past four.',
                vi: '5 giờ thì không được (ちょっと……), 6 giờ người nam đi làm thêm, nên chọn 4 giờ rưỡi.'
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
                { speakerId: 'm', ja: 'わかりました。じゃあ、いって きます。' }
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
                en: 'She will post the letter herself on her way home. He goes only to the bank: ぎんこうだけ.',
                vi: 'Người nữ sẽ tự gửi thư lúc về. Người nam chỉ đi ngân hàng: ぎんこうだけ.'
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
                en: 'Monday is a holiday, so they hand it in on Tuesday. Thursday is when the teacher gives it back.',
                vi: 'Thứ Hai trường nghỉ nên nộp vào thứ Ba. Thứ Năm là ngày giáo viên trả bài.'
              }
            },
            {
              id: 'l1-6',
              script: [
                {
                  ja: 'どうぶつえんの いりぐちで おとこの ひとと かかりの ひとが はなして います。おとこの ひとは どの きっぷを かいますか。'
                },
                { speakerId: 'm', ja: 'すみません、おとな ふたりと こども ふたりです。' },
                { speakerId: 'f', ja: 'おこさんは なんさいですか。' },
                { speakerId: 'm', ja: 'うえの こは ７さいで、したの こは ３さいです。' },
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
                en: 'Two adults, and only the seven-year-old needs a ticket: children up to five go in free.',
                vi: 'Có hai người lớn, và chỉ bé 7 tuổi cần vé: trẻ đến 5 tuổi không cần mua vé.'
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
                { speakerId: 'f', ja: 'はなは どうですか。' },
                {
                  speakerId: 'm',
                  ja: 'はなは ひこうきの なかで たいへんですよ。にほんの ほんは どうですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ほんは おもいですね。ハンカチは かるくて いいですよ。'
                },
                { speakerId: 'm', ja: 'ああ、そうですね。そう します。' }
              ],
              scriptQuestion: 'おとこの ひとは マリアさんに なにを あげますか。',
              choices: ['ハンカチ', 'はな', 'ほん', 'おかし'],
              answer: 0,
              explanation: {
                en: 'Flowers are hard to take on a plane and books are heavy, so he agrees on a handkerchief.',
                vi: 'Hoa thì khó mang lên máy bay, sách thì nặng, nên người nam đồng ý chọn khăn tay.'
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
            en: 'In part 2, first listen to the question. Then listen to the talk and choose the best answer from 1 to 4 on the question sheet.',
            vi: 'Ở phần 2, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4 trong đề.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l2-example',
            script: [
              {
                ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとは いま なんさいですか。',
                translation: {
                  en: 'A woman and a man are talking. How old is the man now?',
                  vi: 'Một người nữ và một người nam đang nói chuyện. Người nam hiện bao nhiêu tuổi?'
                }
              },
              { speakerId: 'f', ja: 'おたんじょうび、おめでとうございます。２１{歳|さい}ですか。' },
              {
                speakerId: 'm',
                ja: 'いいえ、あねは ２１{歳|さい}ですが、わたしは １９{歳|さい}に なりました。'
              },
              { speakerId: 'f', ja: 'そうですか。わかいですね。' }
            ],
            scriptQuestion: 'おとこの ひとは いま なんさいですか。',
            scriptQuestionTranslation: {
              en: 'How old is the man now?',
              vi: 'Người nam hiện bao nhiêu tuổi?'
            },
            choices: ['１９さい', '２０さい', '２１さい', '２２さい'],
            answer: 0,
            explanation: {
              en: 'His older sister is 21. He has just turned 19.',
              vi: 'Chị gái 21 tuổi, còn người nam vừa tròn 19 tuổi.'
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
                  ja: 'いいえ、だいがくは ちがいます。りょこうの とき、ひこうきで となりの せきでした。'
                },
                { speakerId: 'm', ja: 'へえ、ひこうきの なかですか。' },
                {
                  speakerId: 'f',
                  ja: 'ええ。いまは おなじ かいしゃで はたらいて います。'
                }
              ],
              scriptQuestion: 'おんなの ひとは ごしゅじんと どこで はじめて あいましたか。',
              choices: ['だいがく', 'かいしゃ', 'ひこうきの なか', 'ホテル'],
              answer: 2,
              explanation: {
                en: 'They sat next to each other on a plane. They work at the same company now, but that came later.',
                vi: 'Hai người ngồi cạnh nhau trên máy bay. Làm cùng công ty là chuyện bây giờ.'
              }
            },
            {
              id: 'l2-2',
              script: [
                {
                  ja: 'おんなの ひとと おとこの ひとが はなして います。おとこの ひとは どうして あの レストランへ もう いきませんか。'
                },
                { speakerId: 'f', ja: 'えきの まえの レストランは どうでしたか。' },
                {
                  speakerId: 'm',
                  ja: 'りょうりは おいしかったです。それに、あまり たかくなかったですよ。'
                },
                { speakerId: 'f', ja: 'いいですね。じゃあ、また いきますか。' },
                {
                  speakerId: 'm',
                  ja: 'いいえ、もう いきません。おんがくが とても うるさかったですから。'
                }
              ],
              scriptQuestion: 'おとこの ひとは どうして あの レストランへ もう いきませんか。',
              choices: ['たかいから', 'うるさいから', 'とおいから', 'おいしくないから'],
              answer: 1,
              explanation: {
                en: 'The food was good and not expensive, but the music was too loud: うるさい.',
                vi: 'Món ăn ngon và không đắt, nhưng nhạc ồn quá: うるさい.'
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
                { speakerId: 'm', ja: 'ええ。こんどは くろい くるまを かいたかったです。' },
                { speakerId: 'f', ja: 'じゃあ、くろですか。' },
                {
                  speakerId: 'm',
                  ja: 'いいえ。つまが あおが すきですから、あおい くるまに しました。'
                },
                { speakerId: 'f', ja: 'そうですか。わたしの くるまは あかいですよ。' }
              ],
              scriptQuestion: 'おとこの ひとの あたらしい くるまは なにいろですか。',
              choices: ['しろ', 'くろ', 'あか', 'あお'],
              answer: 3,
              explanation: {
                en: 'The old car was white and he wanted a black one, but his wife likes blue. The red one is hers, the woman speaking.',
                vi: 'Xe cũ màu trắng, người nam muốn mua màu đen nhưng vợ thích màu xanh. Xe màu đỏ là của người nữ đang nói chuyện.'
              }
            },
            {
              id: 'l2-4',
              script: [
                {
                  ja: 'おとこの ひとと おんなの がくせいが はなして います。おんなの がくせいの なつやすみは いつからですか。'
                },
                { speakerId: 'm', ja: 'もうすぐ なつやすみですね。らいしゅうからですか。' },
                {
                  speakerId: 'f',
                  ja: 'いいえ、７{月|がつ}２０{日|か}まで じゅぎょうが あります。やすみは ２１{日|にち}からです。'
                },
                { speakerId: 'm', ja: 'そうですか。すぐ くにへ かえりますか。' },
                { speakerId: 'f', ja: 'いいえ、２５{日|にち}の ひこうきで かえります。' }
              ],
              scriptQuestion: 'おんなの がくせいの なつやすみは いつからですか。',
              choices: ['７がつ １１にち', '７がつ はつか', '７がつ ２１にち', '７がつ ２５にち'],
              answer: 2,
              explanation: {
                en: 'Classes run until the 20th (はつか) and the holiday starts on the 21st. The 25th is her flight home.',
                vi: 'Lịch học đến hết ngày 20 (はつか), kỳ nghỉ bắt đầu từ ngày 21. Ngày 25 là chuyến bay về nước.'
              }
            },
            {
              id: 'l2-5',
              script: [
                {
                  ja: 'かいしゃで おんなの ひとと おとこの ひとが はなして います。だれが おとこの ひとの おべんとうを つくりましたか。'
                },
                { speakerId: 'f', ja: 'おいしい おべんとうですね。おくさんが つくりましたか。' },
                {
                  speakerId: 'm',
                  ja: 'いいえ、つまは あさ とても はやく しごとに いきますから。'
                },
                { speakerId: 'f', ja: 'じゃあ、じぶんで？' },
                {
                  speakerId: 'm',
                  ja: 'いいえ、わたしは りょうりが へたです。むすこが つくりました。'
                },
                { speakerId: 'f', ja: 'えっ、むすこさんが？すごいですね。' }
              ],
              scriptQuestion: 'だれが おとこの ひとの おべんとうを つくりましたか。',
              choices: ['むすこさん', 'おくさん', 'おとこの ひと', 'おかあさん'],
              answer: 0,
              explanation: {
                en: 'His wife leaves early and he is a bad cook. His son made it: むすこ.',
                vi: 'Vợ đi làm từ sớm, còn người nam nấu ăn dở. Người làm là con trai: むすこ.'
              }
            },
            {
              id: 'l2-6',
              script: [
                {
                  ja: 'おとこの ひとと おんなの ひとが はなして います。おんなの ひとは いま、やすみの ひに よく なにを しますか。'
                },
                { speakerId: 'm', ja: 'やすみの ひは よく なにを しますか。' },
                {
                  speakerId: 'f',
                  ja: 'まえは よく およぎに いきましたが、いまは うちで えを かいて います。'
                },
                {
                  speakerId: 'm',
                  ja: 'えですか。いいですね。わたしは うちで おんがくを ききます。'
                },
                { speakerId: 'f', ja: 'おんがくも いいですね。' }
              ],
              scriptQuestion: 'おんなの ひとは いま、やすみの ひに よく なにを しますか。',
              choices: ['およぎます', 'えを かきます', 'おんがくを ききます', 'えを みます'],
              answer: 1,
              explanation: {
                en: 'Swimming was before (まえは). Now she draws pictures. Listening to music is what the man does.',
                vi: 'Đi bơi là chuyện trước đây (まえは). Bây giờ người nữ vẽ tranh. Nghe nhạc là việc của người nam.'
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
            en: 'In part 3, look at the picture and listen to the question. What does the person with the arrow say? Choose the best answer from 1 to 3.',
            vi: 'Ở phần 3, hãy vừa nhìn tranh vừa nghe câu hỏi. Người có mũi tên sẽ nói gì? Chọn một đáp án đúng nhất từ 1 đến 3.'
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
                  en: "Today is a friend's birthday. What do you say?",
                  vi: 'Hôm nay là sinh nhật của một người bạn. Bạn nói gì?'
                }
              }
            ],
            spokenChoices: ['ごちそうさま。', 'おかげさまで。', 'おめでとう。'],
            answer: 2,
            explanation: {
              en: 'おめでとう is said on a birthday or other happy event. ごちそうさま is said after a meal.',
              vi: 'おめでとう dùng để chúc mừng sinh nhật hoặc chuyện vui. ごちそうさま nói sau khi ăn xong.'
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
                en: 'おそく なって、すみません is an apology for being late. The other two would blame someone else.',
                vi: 'おそく なって、すみません là xin lỗi vì đến muộn. Hai câu còn lại là nói người khác đến muộn.'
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
                en: 'どうぞ offers something. ください asks for it, and いただきます is what the guest says.',
                vi: 'どうぞ dùng khi mời. ください là xin, còn いただきます là câu của khách.'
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
                en: 'The one who stays says いって らっしゃい. いって きます is what the child says, おかえりなさい is for someone coming home.',
                vi: 'Người ở nhà nói いって らっしゃい. いって きます là câu của người con, おかえりなさい nói với người vừa về.'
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
                en: 'なんと よみますか asks how it is read. よみましょうか offers to read it for the other person.',
                vi: 'なんと よみますか là hỏi cách đọc. よみましょうか là đề nghị đọc giúp người kia.'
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
                en: '〜ませんか invites someone. 〜ましたか asks about the past and 〜て いますか about what is going on.',
                vi: '〜ませんか là lời rủ. 〜ましたか hỏi chuyện đã qua, 〜て いますか hỏi việc đang làm.'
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
            en: 'There are no pictures in part 4. Listen to the sentence and choose the best answer from 1 to 3.',
            vi: 'Phần 4 không có tranh. Hãy nghe câu nói và chọn một đáp án đúng nhất từ 1 đến 3.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l4-example',
            script: [{ speakerId: 'f', ja: 'どこで にほんごを ならいましたか。' }],
            spokenChoices: [
              '３{年|ねん}{間|かん} ならいました。',
              'くにの がっこうで ならいました。',
              'とても おもしろいです。'
            ],
            answer: 1,
            explanation: {
              en: 'どこで asks for the place: at a school back home. ３年間 answers "how long".',
              vi: 'どこで hỏi nơi chốn: ở trường tại quê nhà. ３年間 là câu trả lời cho "bao lâu".'
            }
          },
          questions: [
            {
              id: 'l4-1',
              script: [{ speakerId: 'm', ja: 'すみません、この かばんは いくらですか。' }],
              spokenChoices: ['いつつです。', 'おおきいです。', '５０００{円|えん}です。'],
              answer: 2,
              explanation: {
                en: 'いくら asks the price: 5,000 yen. いつつ is five things, the answer to いくつ.',
                vi: 'いくら hỏi giá tiền: 5.000 yên. いつつ là năm cái, trả lời cho いくつ.'
              }
            },
            {
              id: 'l4-2',
              script: [{ speakerId: 'f', ja: 'すみません、その しおを とって ください。' }],
              spokenChoices: ['はい、どうぞ。', 'はい、おねがいします。', 'はい、しおです。'],
              answer: 0,
              explanation: {
                en: 'She asks you to pass the salt, so you hand it over with どうぞ.',
                vi: 'Người kia nhờ lấy giúp lọ muối nên bạn đưa và nói どうぞ.'
              }
            },
            {
              id: 'l4-3',
              script: [{ speakerId: 'm', ja: 'どうして きのうの パーティーに きませんでしたか。' }],
              spokenChoices: [
                'ともだちと いっしょに きました。',
                'あたまが いたかったですから。',
                'はい、きませんでした。'
              ],
              answer: 1,
              explanation: {
                en: 'どうして asks the reason, and the answer ends in から: because I had a headache.',
                vi: 'どうして hỏi lý do nên câu trả lời có から: vì tôi bị đau đầu.'
              }
            },
            {
              id: 'l4-4',
              script: [{ speakerId: 'f', ja: 'いもうとさんは どんな ひとですか。' }],
              spokenChoices: [
                'あかるくて やさしい ひとです。',
                'あの せの ひくい ひとです。',
                'いもうとは ふたり います。'
              ],
              answer: 0,
              explanation: {
                en: 'どんな ひと asks what someone is like: cheerful and kind. あの … ひとです answers どの ひと (which person).',
                vi: 'どんな ひと hỏi người đó như thế nào: vui vẻ và tốt bụng. あの … ひとです là trả lời cho どの ひと (người nào).'
              }
            },
            {
              id: 'l4-5',
              script: [{ speakerId: 'm', ja: 'じゃあ、また らいしゅう あいましょう。' }],
              spokenChoices: [
                'はい、はじめまして。',
                'はい、せんしゅう あいました。',
                'ええ、また らいしゅう。'
              ],
              answer: 2,
              explanation: {
                en: 'He is saying goodbye until next week, so you say the same back. はじめまして is for a first meeting.',
                vi: 'Người kia chào tạm biệt, hẹn tuần sau gặp, nên bạn đáp lại như vậy. はじめまして chỉ dùng khi gặp lần đầu.'
              }
            },
            {
              id: 'l4-6',
              script: [{ speakerId: 'f', ja: 'もう この えいがを みましたか。' }],
              spokenChoices: [
                'ええ、みましょう。',
                'いいえ、まだ みて いません。',
                'いいえ、えいがかんじゃ ありません。'
              ],
              answer: 1,
              explanation: {
                en: 'もう 〜ましたか asks if it is done. "Not yet" is まだ 〜て いません.',
                vi: 'もう 〜ましたか hỏi đã làm chưa. Trả lời "chưa" là まだ 〜て いません.'
              }
            }
          ]
        }
      ]
    }
  ]
};
