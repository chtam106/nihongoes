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

/** The same line in the grammar and reading paper, which prints easy kanji plain, harder ones with furigana. */
const CHOOSE_ONE_KANJI = '１・２・３・４から いちばん いい ものを 一つ えらんで ください。';

/** The reading texts (もんだい４ on) are set solid, with no spaces between words. */
const CHOOSE_ONE_READING = '１・２・３・４から、いちばんいいものを一つえらんでください。';

/** N4 mock test 2, written by hand to the N4 layout (question types and counts). */
export const n4MockTest2: MockTest<Bilingual> = {
  id: 'test-2',
  title: {
    vi: 'Đề thi thử N4 số 2',
    en: 'N4 mock test 2'
  },
  intro: {
    vi: 'Đề N4 đầy đủ: cho nhận, thể khả năng, kính ngữ, cây đàn piano ở nhà ga, tờ giới thiệu chuyến đi xe buýt và hội thoại ở bảo tàng, cửa hàng, qua điện thoại.',
    en: 'A full N4 paper: giving and receiving, potential and honorific forms, a station piano, a bus tour leaflet and talks at a museum, a shop and on the phone.'
  },
  sections: [
    {
      id: 'vocabulary',
      title: {
        vi: 'Kiến thức ngôn ngữ (chữ - từ vựng)',
        en: 'Language knowledge (vocabulary)'
      },
      titleJa: 'げんごちしき（もじ・ごい）',
      minutes: 25,
      score: 'languageReading',
      mondai: [
        {
          id: 'v1',
          kind: 'kanjiReading',
          instruction: 'もんだい１　＿＿の ことばは ひらがなで どう かきますか。' + CHOOSE_ONE,
          questions: [
            {
              id: 'v1-1',
              prompt: 'この まちには ふるい [[建物]]が たくさん あります。',
              choices: ['たてもの', 'たちもの', 'けんぶつ', 'だてもの'],
              answer: 0,
              explanation: {
                vi: '建物 đọc là たてもの (tòa nhà). けんぶつ là 見物 (tham quan).',
                en: '建物 is たてもの (building). けんぶつ is 見物 (sightseeing).'
              }
            },
            {
              id: 'v1-2',
              prompt: 'なつやすみに かぞくと [[旅行]]する つもりです。',
              choices: ['りょうこう', 'りょこう', 'りょうこ', 'りゅこう'],
              answer: 1,
              explanation: {
                vi: '旅行 đọc là りょこう (du lịch): りょ ngắn, こう dài.',
                en: '旅行 is りょこう (trip): a short りょ, then a long こう.'
              }
            },
            {
              id: 'v1-3',
              prompt: 'この にもつは [[重くて]]、ひとりで もてません。',
              choices: ['かるくて', 'おおくて', 'ひくくて', 'おもくて'],
              answer: 3,
              explanation: {
                vi: '重い đọc là おもい (nặng). かるい là 軽い (nhẹ), おおい là 多い (nhiều).',
                en: '重い is おもい (heavy). かるい is 軽い (light) and おおい is 多い (many).'
              }
            },
            {
              id: 'v1-4',
              prompt: 'この みせの [[品物]]は、どれも やすいです。',
              choices: ['しなぶつ', 'ひんもの', 'しなもの', 'ひんぶつ'],
              answer: 2,
              explanation: {
                vi: '品物 đọc là しなもの (hàng hóa). 物 đọc là ぶつ trong 動物 nhưng ở đây là もの.',
                en: '品物 is しなもの (goods). 物 is ぶつ in 動物 but もの here.'
              }
            },
            {
              id: 'v1-5',
              prompt: 'すみません、きょうは ちょっと [[都合]]が わるいです。',
              choices: ['とごう', 'つごう', 'つうごう', 'とあい'],
              answer: 1,
              explanation: {
                vi: '都合 đọc là つごう (tình hình có tiện hay không). 都 thường đọc là と, như trong 都市.',
                en: '都合 is つごう (whether a time suits you). 都 is usually と, as in 都市.'
              }
            },
            {
              id: 'v1-6',
              prompt: 'さむいですから、ドアを [[閉めて]] ください。',
              choices: ['しめて', 'やめて', 'きめて', 'とめて'],
              answer: 0,
              explanation: {
                vi: '閉める đọc là しめる (đóng). とめる là 止める (dừng), きめる là 決める (quyết định).',
                en: '閉める is しめる (to close). とめる is 止める (to stop) and きめる is 決める (to decide).'
              }
            },
            {
              id: 'v1-7',
              prompt: 'きのう、としょかんに 本を [[返しました]]。',
              choices: ['うつしました', 'かしました', 'さがしました', 'かえしました'],
              answer: 3,
              explanation: {
                vi: '返す đọc là かえす (trả lại). かす là 貸す (cho mượn).',
                en: '返す is かえす (to give back). かす is 貸す (to lend).'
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
              prompt: 'くだものの 中では、[[とくに]] りんごが すきです。',
              choices: ['特に', '持に', '待に', '時に'],
              answer: 0,
              explanation: {
                vi: 'とくに (đặc biệt là) viết là 特に. 持, 待, 時 có phần bên phải giống nhau nhưng nghĩa là cầm, đợi, giờ.',
                en: 'とくに (especially) is 特に. 持, 待 and 時 share the right side but mean hold, wait and time.'
              }
            },
            {
              id: 'v2-2',
              prompt: 'いもうとは おおさかに [[すんで]] います。',
              choices: ['注んで', '住んで', '往んで', '主んで'],
              answer: 1,
              explanation: {
                vi: 'すむ (sống, ở) viết là 住む, có bộ nhân đứng 亻.',
                en: 'すむ (to live) is 住む, with the person radical 亻.'
              }
            },
            {
              id: 'v2-3',
              prompt: 'きのう、友だちが [[びょういん]]へ 行きました。',
              choices: ['病完', '痛院', '痛完', '病院'],
              answer: 3,
              explanation: {
                vi: 'びょういん (bệnh viện) viết là 病院. 痛 là đau, 完 là hoàn thành.',
                en: 'びょういん (hospital) is 病院. 痛 is pain and 完 is complete.'
              }
            },
            {
              id: 'v2-4',
              prompt: '[[しつもん]]が ある 人は 手を あげて ください。',
              choices: ['質門', '貿問', '質問', '貿門'],
              answer: 2,
              explanation: {
                vi: 'しつもん (câu hỏi) viết là 質問. 門 là cái cổng, còn 問 có chữ 口 bên trong.',
                en: 'しつもん (question) is 質問. 門 is a gate; 問 has a mouth 口 inside.'
              }
            },
            {
              id: 'v2-5',
              prompt: 'ことしの ふゆは とても [[さむい]]です。',
              choices: ['冬い', '寒い', '冷い', '雪い'],
              answer: 1,
              explanation: {
                vi: 'さむい (trời lạnh) viết là 寒い. 冬 là mùa đông, 冷 dùng trong 冷たい (lạnh khi chạm vào), 雪 là tuyết.',
                en: 'さむい (cold weather) is 寒い. 冬 is winter, 冷 is used in 冷たい (cold to touch) and 雪 is snow.'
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
              prompt: 'あした りょこうに 行きます。（　　）は もう できました。',
              choices: ['じゅんび', 'しょうかい', 'しゅっぱつ', 'うんてん'],
              answer: 0,
              explanation: {
                vi: 'じゅんびが できる: đã chuẩn bị xong cho chuyến đi. しゅっぱつ (khởi hành) thì mai mới có.',
                en: 'じゅんびが できる: everything is ready for the trip. しゅっぱつ (setting off) is not until tomorrow.'
              }
            },
            {
              id: 'v3-2',
              prompt: 'この もんだいは （　　）、だれも こたえられませんでした。',
              choices: ['かんたんで', 'きれいで', 'べんりで', 'ふくざつで'],
              answer: 3,
              explanation: {
                vi: 'Không ai trả lời được vì câu hỏi phức tạp: ふくざつ.',
                en: 'Nobody could answer because it was complicated: ふくざつ.'
              }
            },
            {
              id: 'v3-3',
              prompt: 'くうこうへ 友だちを （　　） 行きました。',
              choices: ['あつめに', 'むかえに', 'きめに', 'くらべに'],
              answer: 1,
              explanation: {
                vi: 'Ra sân bay đón người đến là むかえに 行く.',
                en: 'Going to an airport to meet someone who arrives is むかえに 行く.'
              }
            },
            {
              id: 'v3-4',
              prompt: 'この くすりを 飲んだら、（　　） ねつが さがりました。',
              choices: ['けっして', 'ちっとも', 'すぐに', 'ぜひ'],
              answer: 2,
              explanation: {
                vi: 'すぐに: hạ sốt ngay. けっして và ちっとも phải đi với phủ định, còn ぜひ đi với mong muốn hoặc lời nhờ.',
                en: 'すぐに: the fever went down at once. けっして and ちっとも need a negative; ぜひ goes with a wish or request.'
              }
            },
            {
              id: 'v3-5',
              prompt: 'もう ９時ですから、（　　） しつれいします。',
              choices: ['そろそろ', 'だんだん', 'なかなか', 'いろいろ'],
              answer: 0,
              explanation: {
                vi: 'そろそろ しつれいします: đã đến lúc xin phép về. だんだん nghĩa là dần dần.',
                en: 'そろそろ しつれいします: it is about time to leave. だんだん means little by little.'
              }
            },
            {
              id: 'v3-6',
              prompt: '電車の 中に かばんを わすれたので、えきに （　　）しました。',
              choices: ['けいけん', 'れんらく', 'きょうそう', 'けんぶつ'],
              answer: 1,
              explanation: {
                vi: 'れんらくする là liên lạc, ở đây là liên lạc với nhà ga.',
                en: 'れんらくする is to contact someone, here the station.'
              }
            },
            {
              id: 'v3-7',
              prompt: 'パソコンが （　　）ので、みせで なおして もらいました。',
              choices: ['われた', 'おれた', 'こわれた', 'やぶれた'],
              answer: 2,
              explanation: {
                vi: 'Máy móc hỏng là こわれる. われる dùng cho kính, おれる cho cành cây hoặc xương, やぶれる cho giấy hoặc vải.',
                en: 'A machine こわれる (breaks down). われる is for glass, おれる for a branch or bone, やぶれる for paper or cloth.'
              }
            },
            {
              id: 'v3-8',
              prompt: 'らいしゅうまでに、日本の れきしの （　　）を 書かなければ なりません。',
              choices: ['サービス', 'スクリーン', 'アルバム', 'レポート'],
              answer: 3,
              explanation: {
                vi: 'Bài viết về lịch sử là レポート (bài báo cáo). アルバム là quyển để ảnh.',
                en: 'What you write about history for a class is a レポート (report). An アルバム holds photos.'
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
              prompt: '[[あねは デパートに つとめて います。]]',
              choices: [
                'あねは デパートで はたらいて います。',
                'あねは デパートで 買いものを して います。',
                'あねは デパートの ちかくに すんで います。',
                'あねは デパートへ よく 行きます。'
              ],
              answer: 0,
              explanation: {
                vi: '〜に つとめて いる là làm việc ở một công ty hay cửa hàng, giống như 〜で はたらいて いる.',
                en: '〜に つとめて いる is to work for a company or a shop, the same as 〜で はたらいて いる.'
              }
            },
            {
              id: 'v4-2',
              prompt: '[[わたしは 山田さんに カメラを かりました。]]',
              choices: [
                'わたしは 山田さんに カメラを かしました。',
                '山田さんは わたしに カメラを かえしました。',
                '山田さんは わたしに カメラを かして くれました。',
                '山田さんは わたしの カメラを なおして くれました。'
              ],
              answer: 2,
              explanation: {
                vi: 'Tôi mượn của Yamada, tức là Yamada cho tôi mượn: かして くれました.',
                en: 'I borrowed it from Yamada, so Yamada lent it to me: かして くれました.'
              }
            },
            {
              id: 'v4-3',
              prompt: '[[じゅぎょうに まにあいませんでした。]]',
              choices: [
                'じゅぎょうが はじまる 前に つきました。',
                'じゅぎょうが はじまる 時間に おくれました。',
                'じゅぎょうを 休みました。',
                'じゅぎょうが はやく おわりました。'
              ],
              answer: 1,
              explanation: {
                vi: 'まにあう là kịp giờ. Không kịp tức là đến trễ giờ bắt đầu.',
                en: 'まにあう is to be in time. Not in time means late for the start.'
              }
            },
            {
              id: 'v4-4',
              prompt: '[[その 話を 聞いて、あんしんしました。]]',
              choices: [
                'その 話を 聞いて、しんぱいに なりました。',
                'その 話を 聞いて、びっくりしました。',
                'その 話を 聞いて、かなしく なりました。',
                'その 話を 聞いて、もう しんぱいしなく なりました。'
              ],
              answer: 3,
              explanation: {
                vi: 'あんしんする là yên tâm, tức là không còn lo nữa.',
                en: 'あんしんする is to feel relieved: no longer worried.'
              }
            }
          ]
        },
        {
          id: 'v5',
          kind: 'usage',
          instruction:
            'もんだい５　つぎの ことばの つかいかたで いちばん いい ものを １・２・３・４から ひとつ えらんで ください。',
          questions: [
            {
              id: 'v5-1',
              prompt: 'よやく',
              choices: [
                'あした 友だちと 会う [[よやく]]が あります。',
                '電話で レストランの せきを [[よやく]]しました。',
                'しょうらい、いしゃに なる [[よやく]]です。',
                'じゅぎょうの 前に、新しい ことばを [[よやく]]して ください。'
              ],
              answer: 1,
              explanation: {
                vi: 'よやく là đặt trước chỗ, phòng hay vé. Các câu khác phải dùng やくそく (hẹn gặp), つもり (dự định) và よしゅう (chuẩn bị bài).',
                en: 'よやく is to book a seat, a room or a ticket. The others need やくそく (promise to meet), つもり (intention) and よしゅう (preparing a lesson).'
              }
            },
            {
              id: 'v5-2',
              prompt: 'うえる',
              choices: [
                '母は にわに 花を [[うえました]]。',
                'かべに 山の えを [[うえました]]。',
                'つくえの 上に 本を [[うえました]]。',
                'さむいので、コートを [[うえました]]。'
              ],
              answer: 0,
              explanation: {
                vi: 'うえる là trồng cây. Các câu khác phải dùng かける (treo), おく (đặt) và きる (mặc).',
                en: 'うえる is to plant. The others need かける (hang), おく (put) and きる (wear).'
              }
            },
            {
              id: 'v5-3',
              prompt: 'おおぜい',
              choices: [
                'つくえの 上に 本が [[おおぜい]] あります。',
                'きのう、水を [[おおぜい]] 飲みました。',
                'この みちは 車が [[おおぜい]] はしって います。',
                'えきの 前に 人が [[おおぜい]] います。'
              ],
              answer: 3,
              explanation: {
                vi: 'おおぜい chỉ dùng cho người. Với sách, nước và xe thì nói たくさん.',
                en: 'おおぜい counts only people. For books, water and cars say たくさん.'
              }
            },
            {
              id: 'v5-4',
              prompt: 'しらせる',
              choices: [
                '先生に ことばの いみを [[しらせて]]、よく わかりました。',
                'その ニュースを テレビで [[しらせて]]、びっくりしました。',
                'けっこんする ことを、友だちに メールで [[しらせました]]。',
                'いい レストランを インターネットで [[しらせて]]、よやくしました。'
              ],
              answer: 2,
              explanation: {
                vi: 'しらせる là báo cho ai biết. Các câu khác phải dùng きく (hỏi), しる (biết) và しらべる (tra tìm).',
                en: 'しらせる is to let someone know. The others need きく (ask), しる (learn) and しらべる (look up).'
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
      minutes: 55,
      score: 'languageReading',
      mondai: [
        {
          id: 'g1',
          kind: 'grammarForm',
          instruction: 'もんだい１　（　　）に 何を 入れますか。' + CHOOSE_ONE_KANJI,
          questions: [
            {
              id: 'g1-1',
              prompt: '駅まで 歩いて １時間（　　） かかりました。とても {疲|つか}れました。',
              choices: ['しか', 'も', 'に', 'を'],
              answer: 1,
              explanation: {
                vi: 'Số lượng + も nhấn mạnh là nhiều. しか phải đi với phủ định (かかりませんでした).',
                en: 'Number + も stresses that it is a lot. しか needs a negative (かかりませんでした).'
              }
            },
            {
              id: 'g1-2',
              prompt: 'ゆうべは 電気を つけた（　　） {寝|ね}て しまいました。',
              choices: ['まま', 'ながら', 'ため', 'あいだ'],
              answer: 0,
              explanation: {
                vi: 'V-た まま: ngủ quên khi đèn vẫn còn bật.',
                en: 'V-た まま: fell asleep with the light still on.'
              }
            },
            {
              id: 'g1-3',
              prompt: '{兄|あに}は ゲームを（　　）、まだ {宿|しゅく}{題|だい}を して いません。',
              choices: ['する ように', 'して みると', 'しやすくて', 'して ばかり いて'],
              answer: 3,
              explanation: {
                vi: 'V-て ばかり いる: suốt ngày chỉ chơi game nên chưa làm bài tập.',
                en: 'V-て ばかり いる: doing nothing but playing games, so the homework is not done.'
              }
            },
            {
              id: 'g1-4',
              prompt: '{弟|おとうと}は まだ ５{才|さい}ですが、もう {漢|かん}{字|じ}が （　　）。',
              choices: ['読みます', '読まれます', '読めます', '読ませます'],
              answer: 2,
              explanation: {
                vi: 'Thể khả năng đi với が: 漢字が 読めます (đọc được kanji).',
                en: 'The potential form with が: 漢字が 読めます (can read kanji).'
              }
            },
            {
              id: 'g1-5',
              prompt:
                'A「カメラを 買いたいんですが、どこが いいですか。」\nB「カメラ（　　）、駅の 前の 店が 安いですよ。」',
              choices: ['しか', 'なら', 'ほど', 'でも'],
              answer: 1,
              explanation: {
                vi: 'N なら nhắc lại chủ đề người kia vừa nói rồi đưa ra lời khuyên.',
                en: 'N なら picks up the topic the other person brought up and gives advice on it.'
              }
            },
            {
              id: 'g1-6',
              prompt: 'この 本は {難|むずか}しいので、子ども（　　） 読めないと 思います。',
              choices: ['へは', 'からは', 'までは', 'には'],
              answer: 3,
              explanation: {
                vi: 'Người làm được hay không làm được đi với に: 子どもには 読めない.',
                en: 'The person who can or cannot do something takes に: 子どもには 読めない.'
              }
            },
            {
              id: 'g1-7',
              prompt:
                '{姉|あね}は 来{年|ねん}の {春|はる}に {結|けっ}{婚|こん}する（　　） なりました。',
              choices: ['ことに', 'ように', 'ところに', 'ために'],
              answer: 0,
              explanation: {
                vi: 'V-る ことに なる: đã được quyết định. ように なる nói về khả năng hoặc thói quen mới.',
                en: 'V-る ことに なる: it has been decided. ように なる is for a new ability or habit.'
              }
            },
            {
              id: 'g1-8',
              prompt: '先生は、もう うちへ （　　）。',
              choices: [
                'お帰りしました',
                'お帰りに しました',
                'お帰りに なりました',
                '帰って さしあげました'
              ],
              answer: 2,
              explanation: {
                vi: 'Kính ngữ cho hành động của giáo viên: お + gốc V-ます + に なる. Không dùng お帰りする cho giáo viên.',
                en: 'Honorific for what the teacher does: お + V-ます stem + に なる. お帰りする is not said of a teacher.'
              }
            },
            {
              id: 'g1-9',
              prompt: '母が 入{院|いん}して いる（　　）、わたしが 毎日 ごはんを 作りました。',
              choices: ['まえに', 'あいだ', 'あとで', 'までに'],
              answer: 1,
              explanation: {
                vi: '〜て いる あいだ: trong suốt thời gian mẹ nằm viện.',
                en: '〜て いる あいだ: all through the time my mother was in hospital.'
              }
            },
            {
              id: 'g1-10',
              prompt:
                '日本の {冬|ふゆ}は、わたしの 国の {冬|ふゆ}（　　） {寒|さむ}く ありません。',
              choices: ['ばかり', 'だけ', 'ほど', 'しか'],
              answer: 2,
              explanation: {
                vi: 'A は B ほど 〜ない: Nhật không lạnh bằng nước tôi.',
                en: 'A は B ほど 〜ない: Japan is not as cold as my country.'
              }
            },
            {
              id: 'g1-11',
              prompt: 'さとうさんは、{歌|か}{手|しゅ}（　　） {歌|うた}が 上{手|ず}です。',
              choices: ['みたいな', 'ような', 'そうに', 'のように'],
              answer: 3,
              explanation: {
                vi: 'N の ように đứng trước động từ, tính từ: hát hay như ca sĩ. みたいな phải có danh từ theo sau, còn ような phải có の đứng trước.',
                en: 'N の ように before a verb or adjective: sings well, like a singer. みたいな needs a noun after it and ような needs の before it.'
              }
            },
            {
              id: 'g1-12',
              prompt:
                '母に 何{回|かい}も {注|ちゅう}{意|い}された（　　）、また 同じ ことを して しまいました。',
              choices: ['のに', 'ので', 'なら', 'まで'],
              answer: 0,
              explanation: {
                vi: 'のに: bị nhắc nhiều lần, vậy mà lại làm y như thế.',
                en: 'のに: warned many times, and yet did it again.'
              }
            },
            {
              id: 'g1-13',
              prompt:
                'A「パーティーの {飲|の}み物は どこですか。」\nB「もう {冷|れい}{蔵|ぞう}{庫|こ}に 入れて（　　）。」',
              choices: ['みます', 'ほしいです', 'いきます', 'あります'],
              answer: 3,
              explanation: {
                vi: 'V-て ある: đồ uống đã được cho vào tủ lạnh sẵn rồi.',
                en: 'V-て ある: the drinks have been put in the fridge and are ready.'
              }
            }
          ]
        },
        {
          id: 'g2',
          kind: 'sentenceComposition',
          instruction: 'もんだい２　★に 入る ものは どれですか。' + CHOOSE_ONE_KANJI,
          questions: [
            {
              id: 'g2-1',
              prompt: 'きのう ＿＿ ＿＿ ★ ＿＿ は、とても おいしかったです。',
              choices: ['カレー', '友だちが', 'くれた', '作って'],
              answer: 2,
              explanation: {
                vi: '友だちが 作って くれた カレー は (món cà ri một người bạn nấu cho tôi). ★ là くれた.',
                en: '友だちが 作って くれた カレー は (the curry a friend made for me). ★ is くれた.'
              }
            },
            {
              id: 'g2-2',
              prompt: 'ニュースに よると、あしたは ＿＿ ＿＿ ★ ＿＿ です。',
              choices: ['来る', 'かもしれない', 'そう', '{台|たい}{風|ふう}が'],
              answer: 1,
              explanation: {
                vi: '台風が 来る かもしれない そう です (nghe nói có thể sẽ có bão). ★ là かもしれない.',
                en: '台風が 来る かもしれない そう です (they say a typhoon may come). ★ is かもしれない.'
              }
            },
            {
              id: 'g2-3',
              prompt:
                'A「{田|た}中さんの 新しい 家は どこですか。」\nB「すみません、＿＿ ★ ＿＿ ＿＿ {聞|き}いて いません。」',
              choices: ['か', 'どこに', 'いる', '住んで'],
              answer: 3,
              explanation: {
                vi: 'どこに 住んで いる か 聞いて いません (tôi chưa nghe nói Tanaka sống ở đâu). ★ là 住んで.',
                en: 'どこに 住んで いる か 聞いて いません (I have not heard where Tanaka lives). ★ is 住んで.'
              }
            },
            {
              id: 'g2-4',
              prompt: '{兄|あに}に 教えて もらって、わたしも やっと ＿＿ ＿＿ ★ ＿＿ なりました。',
              choices: ['できる', '車の', '{運|うん}{転|てん}が', 'ように'],
              answer: 0,
              explanation: {
                vi: '車の 運転が できる ように なりました (tôi đã lái được xe). ★ là できる.',
                en: '車の 運転が できる ように なりました (I became able to drive). ★ is できる.'
              }
            }
          ]
        },
        {
          id: 'g3',
          kind: 'textGrammar',
          instruction:
            'もんだい３　（１）から（４）に 何を 入れますか。{文|ぶん}{章|しょう}の {意|い}{味|み}を {考|かんが}えて、' +
            CHOOSE_ONE_KANJI,
          passages: [
            {
              titleJa: '新しい 自{転|てん}車',
              lines: [
                '先月、アルバイトの お金で 自{転|てん}車を 買いました。前は バスで 学{校|こう}へ 行って いましたが、今は 自{転|てん}車で 行って います。バスを {待|ま}たなくても いい（１）、お金も かかりません。',
                'はじめて 自{転|てん}車で 行った 日、道を まちがえて しまいました。こまって いると、犬の さんぽを して いた おじいさんが、学{校|こう}まで いっしょに 来て（２）。',
                'おじいさんは「この 道は 車が {多|おお}くて あぶないですよ。川の {横|よこ}の 道の ほうが いいです」と 言いました。（３）、{次|つぎ}の 日から、川の {横|よこ}の 道を {通|とお}る ことに しました。',
                'その 道は {静|しず}かで、いろいろな {鳥|とり}も 見られます。朝 {早|はや}く {起|お}きるのは 大{変|へん}ですが、今は 学{校|こう}へ 行くのが（４）。'
              ]
            }
          ],
          questions: [
            {
              id: 'g3-1',
              prompt: '（１）',
              choices: ['ても', 'のに', 'し', 'なら'],
              answer: 2,
              explanation: {
                vi: 'し liệt kê lý do: không phải đợi xe buýt, cũng không tốn tiền (お金も).',
                en: 'し lists reasons: no waiting for a bus, and no fare either (お金も).'
              }
            },
            {
              id: 'g3-2',
              prompt: '（２）',
              choices: ['くれました', 'あげました', 'もらいました', 'やりました'],
              answer: 0,
              explanation: {
                vi: 'Ông cụ (が) làm giúp tôi: V-て くれました.',
                en: 'The old man (が) did it for me: V-て くれました.'
              }
            },
            {
              id: 'g3-3',
              prompt: '（３）',
              choices: ['けれども', 'たとえば', 'それでは', 'それで'],
              answer: 3,
              explanation: {
                vi: 'それで: vì lời khuyên đó nên tôi đổi đường đi.',
                en: 'それで: because of that advice, I changed my route.'
              }
            },
            {
              id: 'g3-4',
              prompt: '（４）',
              choices: [
                '楽しみかもしれません',
                '楽しみに なりました',
                '楽しみに して ください',
                '楽しみでは ありません'
              ],
              answer: 1,
              explanation: {
                vi: '大変ですが dẫn đến mặt tốt: việc đi học đã trở thành điều đáng mong chờ.',
                en: '大変ですが leads to the good side: going to school has become something to look forward to.'
              }
            }
          ]
        },
        {
          id: 'g4',
          kind: 'shortReading',
          instruction:
            'もんだい４　つぎの（１）から（３）の{文|ぶん}{章|しょう}を読んで、質問に答えてください。答えは、' +
            CHOOSE_ONE_READING,
          passages: [
            {
              titleJa: '（１）　ミンさんに、このメールがとどきました。',
              lines: [
                'ミンさん',
                '金曜日の食事会のことですが、{予|よ}{約|やく}した店が{急|きゅう}に休みになりました。それで、駅の北口の{近|ちか}くにある「さくら」という店にしました。始まる時間は同じで、６時です。店の場所がわかりにくいので、１５分前に北口に{集|あつ}まって、みんなでいっしょに行きましょう。来られなくなった人は、木曜日までに電話をください。',
                '中村'
              ]
            },
            {
              titleJa: '（２）',
              lines: [
                'わたしは{写|しゃ}{真|しん}をとるのが{好|す}きで、{旅|りょ}行に行くと、いつも何{百|びゃく}まいもとっていました。でも、先月の{旅|りょ}行では、一日{目|め}にカメラがこわれてしまいました。はじめは{残|ざん}{念|ねん}でしたが、カメラがなかったので、きれいな{景色|けしき}をゆっくり見たり、町の人と話したりすることができました。それで、これからの{旅|りょ}行では、{写|しゃ}{真|しん}は少しだけにしようと思っています。'
              ]
            },
            {
              titleJa: '（３）　アパートの入口に、このお知らせがあります。',
              lines: [
                'みなさんへ',
                '{使|つか}っていない古い自{転|てん}車が{多|おお}くて、自{転|てん}車をおく場所が足りません。今{使|つか}っている自{転|てん}車には、{名|な}前と{部屋|へや}の{番|ばん}{号|ごう}を書いた{紙|かみ}を、今月３０日までにつけてください。{紙|かみ}は入口のつくえの上にあります。',
                '来月５日に、{紙|かみ}がついていない自{転|てん}車をかたづけます。自{転|てん}車がいらない人は、{紙|かみ}をつけないで、そのままにしておいてください。'
              ]
            }
          ],
          questions: [
            {
              id: 'g4-1',
              prompt: '（１）食事会に行くとき、ミンさんはどうしますか。',
              choices: [
                '６時に北口へ行く。',
                '５時４５分に北口へ行く。',
                '５時４５分に一人で「さくら」へ行く。',
                '木曜日までに店に電話をする。'
              ],
              answer: 1,
              explanation: {
                vi: 'Bữa ăn bắt đầu lúc 6 giờ, mọi người tập trung ở cửa Bắc trước đó 15 phút. Chỉ người không đến được mới gọi điện, và gọi cho Nakamura.',
                en: 'It starts at 6:00, and they gather at the north exit 15 minutes before. The phone call is only for people who cannot come, and to Nakamura.'
              }
            },
            {
              id: 'g4-2',
              prompt:
                '（２）「わたし」は、どうして{写|しゃ}{真|しん}は少しだけにしようと思っていますか。',
              choices: [
                'またカメラがこわれるかもしれないから',
                '{写|しゃ}{真|しん}をとるのがきらいになったから',
                '町の人が{写|しゃ}{真|しん}をとられるのをいやがったから',
                '{写|しゃ}{真|しん}をとらないほうが{旅|りょ}行を楽しめたから'
              ],
              answer: 3,
              explanation: {
                vi: 'Không có máy ảnh, người viết được ngắm cảnh thong thả và nói chuyện với người dân, nên chuyến đi vui hơn.',
                en: 'Without the camera the writer could take in the views and talk to people, so the trip was more enjoyable.'
              }
            },
            {
              id: 'g4-3',
              prompt:
                '（３）今も自{転|てん}車を{使|つか}っている人は、何をしなければなりませんか。',
              choices: [
                '{名|な}前と{部屋|へや}の{番|ばん}{号|ごう}を書いた{紙|かみ}を自{転|てん}車につける。',
                '{名|な}前を書いた{紙|かみ}を入口のつくえの上におく。',
                '今月３０日までに自{転|てん}車をほかの場所へ持っていく。',
                '来月５日に古い自{転|てん}車をかたづける。'
              ],
              answer: 0,
              explanation: {
                vi: 'Xe còn dùng phải gắn giấy ghi tên và số phòng trước ngày 30. Giấy thì lấy ở trên bàn chứ không phải để lại đó.',
                en: 'Bikes in use need a slip of paper with the name and room number by the 30th. The slips are picked up from the desk, not left there.'
              }
            }
          ]
        },
        {
          id: 'g5',
          kind: 'midReading',
          instruction:
            'もんだい５　つぎの{文|ぶん}{章|しょう}を読んで、質問に答えてください。答えは、' +
            CHOOSE_ONE_READING,
          passages: [
            {
              titleJa: '駅のピアノ',
              lines: [
                'わたしの町の駅には、だれでも自{由|ゆう}にひけるピアノがあります。{去|きょ}{年|ねん}、駅が新しくなったときにおかれました。',
                'わたしは子どものとき、ピアノを{習|なら}っていました。でも、{練|れん}{習|しゅう}がきらいで、１{年|ねん}でやめてしまいました。だから、駅のピアノを見ても、[[いつも前を{通|とお}るだけでした]]。',
                'ある日の{夕|ゆう}方、駅で男の人がピアノをひいていました。何{回|かい}もまちがえて、上{手|ず}だとは言えませんでしたが、とても楽しそうでした。ひき終わると、{聞|き}いていた人たちが{手|て}をたたきました。男の人は「下{手|た}ですけど、ひくのが{好|す}きなんです」と、少しはずかしそうに言いました。それを{聞|き}いて、わたしは[[びっくりしました]]。駅のピアノは、上{手|ず}な人がひくものだと思っていたからです。',
                'その夜、わたしは古いピアノの本をさがして、子どものときにひいた{曲|きょく}を{練|れん}{習|しゅう}してみました。{指|ゆび}は思ったように{動|うご}きませんでしたが、今{度|ど}はいやだと思いませんでした。来月、{遠|とお}くに住んでいる友だちが、この町に{遊|あそ}びに来ます。その日は駅のピアノで、友だちの{好|す}きな{曲|きょく}をひいて、むかえるつもりです。'
              ]
            }
          ],
          questions: [
            {
              id: 'g5-1',
              prompt: '「わたし」は、どうして[[いつも前を{通|とお}るだけでした]]か。',
              choices: [
                'ピアノをひいている人がいつもいたから',
                '電車に{乗|の}る時間がなかったから',
                'ピアノをひいたことがなかったから',
                '子どものときにピアノをやめてしまったから'
              ],
              answer: 3,
              explanation: {
                vi: 'だから chỉ về câu trước: người viết ghét luyện tập và bỏ học đàn sau một năm.',
                en: 'だから points back: the writer hated practising and gave up after a year.'
              }
            },
            {
              id: 'g5-2',
              prompt: '「わたし」は、どうして[[びっくりしました]]か。',
              choices: [
                '男の人の{年|とし}が思ったより上だったから',
                '上{手|ず}ではない人も駅のピアノをひくのだとわかったから',
                '男の人がピアノの先生だったから',
                '{聞|き}いていた人たちが{手|て}をたたかなかったから'
              ],
              answer: 1,
              explanation: {
                vi: 'Người viết vốn nghĩ đàn ở ga là dành cho người chơi giỏi, vậy mà người đàn ông nói mình chơi dở.',
                en: 'The writer had thought the piano was for people who play well, but the man said he was not good.'
              }
            },
            {
              id: 'g5-3',
              prompt: '「わたし」は、来月何をするつもりですか。',
              choices: [
                '友だちのために駅でピアノをひく。',
                '友だちにピアノを教えてもらう。',
                '友だちの町へ行って、ピアノをひく。',
                '友だちといっしょにピアノを{習|なら}いはじめる。'
              ],
              answer: 0,
              explanation: {
                vi: 'Đoạn cuối: bạn đến chơi, người viết sẽ chơi bản nhạc bạn thích ở nhà ga.',
                en: 'The last paragraph: a friend is coming to visit, and the writer will play a tune the friend likes on the station piano.'
              }
            }
          ]
        },
        {
          id: 'g6',
          kind: 'infoRetrieval',
          instruction:
            'もんだい６　右のページの「{秋|あき}のバス{旅|りょ}{行|こう}」のお知らせを見て、下の質問に答えてください。答えは、' +
            CHOOSE_ONE_READING,
          passages: [
            {
              titleJa: 'あおば{旅|りょ}行　{秋|あき}のバス{旅|りょ}行（１１月）',
              lines: [
                '①もみじの山を歩く{旅|りょ}行：２日（土）　８時～１７時　５０００円（お{弁|べん}{当|とう}は自分で{用|よう}{意|い}してください）',
                '②{海|うみ}で{魚|さかな}を食べる{旅|りょ}行：３日（日）　９時～１６時　８０００円（{昼|ひる}ごはんのお金も入っています）',
                '③古いお{寺|てら}を見る{旅|りょ}行：９日（土）　９時～１９時　６０００円（{昼|ひる}ごはんのお金も入っています）',
                '④おかしの工場を見る{旅|りょ}行：１０日（日）　１０時～１５時　４０００円（{昼|ひる}ごはんは、行く前か帰ってから食べてください）',
                '【{集|あつ}まる場所】①と③は北駅、②と④は南駅です。出{発|ぱつ}の１０分前までに来てください。',
                '【お子さん】小学生は、どの{旅|りょ}行も半分の料金です。①は{長|なが}い時間歩きますから、１０{才|さい}より小さいお子さんは行くことができません。',
                '【{申|もう}し{込|こ}み】出{発|ぱつ}の５日前までに、電話かインターネットで{申|もう}し{込|こ}んでください。インターネットで{申|もう}し{込|こ}むと、大人は一人５００円安くなります（小学生は安くなりません）。'
              ]
            }
          ],
          questions: [
            {
              id: 'g6-1',
              prompt:
                'カルロスさんは、{昼|ひる}ごはんのお金も入っている{旅|りょ}行に行きたいです。日曜日はアルバイトがあります。カルロスさんが行ける{旅|りょ}行はどれですか。',
              choices: ['①', '②', '③', '④'],
              answer: 2,
              explanation: {
                vi: '② và ③ gồm cả tiền ăn trưa, nhưng ② vào chủ nhật. ③ là thứ bảy ngày 9.',
                en: '② and ③ include lunch, but ② is on Sunday. ③ is on Saturday the 9th.'
              }
            },
            {
              id: 'g6-2',
              prompt:
                '{林|はやし}さんは、８{才|さい}の子どもと{二人|ふたり}で④の{旅|りょ}行に行きます。インターネットで{申|もう}し{込|こ}むと、{二人|ふたり}でいくらですか。',
              choices: ['５０００円', '５５００円', '６０００円', '７５００円'],
              answer: 1,
              explanation: {
                vi: 'Người lớn trả 4.000 - 500 = 3.500 yên. Trẻ em trả một nửa của 4.000 là 2.000 yên, không được giảm khi đăng ký qua mạng. Tổng là 5.500 yên.',
                en: 'The adult pays 4,000 - 500 = 3,500 yen. The child pays half of 4,000, which is 2,000 yen, with no internet discount. The total is 5,500 yen.'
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
      minutes: 35,
      score: 'listening',
      mondai: [
        {
          id: 'l1',
          kind: 'taskListening',
          instruction:
            'もんだい１では、まず しつもんを {聞|き}いて ください。それから {話|はなし}を {聞|き}いて、もんだいようしの １から４の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
          instructionTranslation: {
            vi: 'Ở phần 1, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4 trong đề.',
            en: 'In part 1, first listen to the question. Then listen to the conversation and choose the best answer from 1 to 4 in the question booklet.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l1-example',
            script: [
              {
                ja: '{会|かい}{社|しゃ}で、{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は、まず{何|なに}をしますか。',
                translation: {
                  vi: 'Ở công ty, một người nữ và một người nam đang nói chuyện. Người nam sẽ làm gì trước tiên?',
                  en: 'At a company, a woman and a man are talking. What will the man do first?'
                }
              },
              {
                speakerId: 'f',
                ja: '{会|かい}{議|ぎ}の{部屋|へや}、いすが{足|た}りないから、{隣|となり}の{部屋|へや}から{持|も}ってきてくれる？'
              },
              {
                speakerId: 'm',
                ja: 'はい。{飲|の}み{物|もの}も{買|か}ってきましょうか。'
              },
              {
                speakerId: 'f',
                ja: 'それは、いすのあとでいいよ。'
              }
            ],
            scriptQuestion: '{男|おとこ}の{人|ひと}は、まず{何|なに}をしますか。',
            scriptQuestionTranslation: {
              vi: 'Người nam sẽ làm gì trước tiên?',
              en: 'What will the man do first?'
            },
            choices: [
              'つくえを ならべる',
              'いすを はこぶ',
              '{飲|の}みものを 買う',
              'へやを そうじする'
            ],
            answer: 1,
            explanation: {
              vi: 'Phải mang ghế trước. Đồ uống thì mua sau cũng được.',
              en: 'The chairs come first. The drinks can wait until after that.'
            }
          },
          questions: [
            {
              id: 'l1-1',
              script: [
                {
                  ja: '{美|び}{術|じゅつ}{館|かん}で、{係|かかり}の{人|ひと}が{話|はな}しています。お{客|きゃく}さんは、{何|なに}を{持|も}って{中|なか}に{入|はい}りますか。'
                },
                {
                  speakerId: 'f',
                  ja: '{今|いま}から{美|び}{術|じゅつ}{館|かん}の{中|なか}に{入|はい}ります。{中|なか}では{写|しゃ}{真|しん}を{撮|と}ることができませんので、カメラは{入|いり}{口|ぐち}の{箱|はこ}に{入|い}れてください。{飲|の}み{物|もの}や{食|た}べ{物|もの}も、{持|も}って{入|はい}ることはできません。'
                },
                {
                  speakerId: 'f',
                  ja: 'かさは、ぬれていなくても、{入|いり}{口|ぐち}に{置|お}いてください。それから、{今日|きょう}は{中|なか}が{少|すこ}し{寒|さむ}いですから、コートはここに{置|お}かないで、{持|も}って{入|はい}ったほうがいいと{思|おも}います。では、{行|い}きましょう。'
                }
              ],
              scriptQuestion:
                'お{客|きゃく}さんは、{何|なに}を{持|も}って{中|なか}に{入|はい}りますか。',
              choices: ['コート', 'コートと かさ', 'カメラと コート', 'かさと カメラ'],
              choicePictures: [
                {
                  kind: 'items',
                  items: ['coat']
                },
                {
                  kind: 'items',
                  items: ['coat', 'umbrella']
                },
                {
                  kind: 'items',
                  items: ['camera', 'coat']
                },
                {
                  kind: 'items',
                  items: ['umbrella', 'camera']
                }
              ],
              answer: 0,
              explanation: {
                vi: 'Máy ảnh cho vào hộp, ô để ở lối vào. Bên trong lạnh nên khách mang áo khoác vào.',
                en: 'Cameras go in the box and umbrellas stay at the entrance. It is cold inside, so they keep their coats.'
              }
            },
            {
              id: 'l1-2',
              script: [
                {
                  ja: '{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{電|でん}{話|わ}で{話|はな}しています。{二人|ふたり}は、あした{何|なん}{時|じ}に{会|あ}いますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'あしたの{映|えい}{画|が}、２{時|じ}{半|はん}からだよね。２{時|じ}に{駅|えき}で{会|あ}おうか。'
                },
                {
                  speakerId: 'm',
                  ja: '{映|えい}{画|が}の{前|まえ}に、{昼|ひる}ご{飯|はん}を{食|た}べない？１２{時|じ}はどう？'
                },
                {
                  speakerId: 'f',
                  ja: 'ごめん。{午|ご}{前|ぜん}{中|ちゅう}は{歯|は}{医|い}{者|しゃ}に{行|い}くから、１２{時|じ}はちょっと{難|むずか}しいな。１{時|じ}ならだいじょうぶだけど、{食|た}べる{時|じ}{間|かん}が{短|みじか}い？'
                },
                {
                  speakerId: 'm',
                  ja: '{映|えい}{画|が}{館|かん}の{隣|となり}の{店|みせ}なら、１{時|じ}{間|かん}{半|はん}あれば{十|じゅう}{分|ぶん}だよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうだね。じゃあ、そうしよう。'
                }
              ],
              scriptQuestion: '{二人|ふたり}は、あした{何|なん}{時|じ}に{会|あ}いますか。',
              choices: ['１２時', '１時', '２時', '２時半'],
              choicePictures: [
                {
                  kind: 'clock',
                  hour: 12,
                  minute: 0
                },
                {
                  kind: 'clock',
                  hour: 1,
                  minute: 0
                },
                {
                  kind: 'clock',
                  hour: 2,
                  minute: 0
                },
                {
                  kind: 'clock',
                  hour: 2,
                  minute: 30
                }
              ],
              answer: 1,
              explanation: {
                vi: '12 giờ thì không kịp vì người nữ đi nha sĩ. Gặp lúc 1 giờ vẫn đủ thời gian ăn trưa trước phim 2 giờ rưỡi.',
                en: 'Twelve is too early because of the dentist. Meeting at 1:00 leaves enough time for lunch before the 2:30 film.'
              }
            },
            {
              id: 'l1-3',
              script: [
                {
                  ja: '{大|だい}{学|がく}で、{先|せん}{生|せい}と{男|おとこ}の{学|がく}{生|せい}が{話|はな}しています。{男|おとこ}の{学|がく}{生|せい}は、このあとまず{何|なに}をしますか。'
                },
                {
                  speakerId: 'f',
                  ja: '{山|やま}{本|もと}さん、{来|らい}{週|しゅう}の{発|はっ}{表|ぴょう}の{準|じゅん}{備|び}はどうですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい、{書|か}いたものを{持|も}ってきました。{見|み}ていただけますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうですね。{書|か}いてあることはいいですが、{字|じ}が{小|ちい}さくて、{少|すこ}し{読|よ}みにくいですね。もっと{大|おお}きくしたほうがいいですよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかりました。すぐに{直|なお}します。{写|しゃ}{真|しん}も{入|い}れたほうがいいですか。'
                },
                {
                  speakerId: 'f',
                  ja: '{写|しゃ}{真|しん}は、{今|いま}あるもので{十|じゅう}{分|ぶん}です。{直|なお}したら、わたしにメールで{送|おく}ってください。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。みんなに{渡|わた}すコピーは、そのあとでします。'
                }
              ],
              scriptQuestion:
                '{男|おとこ}の{学|がく}{生|せい}は、このあとまず{何|なに}をしますか。',
              choices: [
                'しゃしんを 入れる',
                'メールを おくる',
                'コピーを する',
                '{字|じ}を 大きく する'
              ],
              answer: 3,
              explanation: {
                vi: 'Trước tiên sửa chữ cho to hơn, sau đó gửi mail, rồi mới photo. Không cần thêm ảnh.',
                en: 'He fixes the size of the letters first, then sends it by email, then makes the copies. No more photos are needed.'
              }
            },
            {
              id: 'l1-4',
              script: [
                {
                  ja: '{家|いえ}で、{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は、{何|なに}を{買|か}ってきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ちょっとスーパーに{行|い}ってきてくれない？{卵|たまご}がもうないの。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいよ。{牛|ぎゅう}{乳|にゅう}は？'
                },
                {
                  speakerId: 'f',
                  ja: '{牛|ぎゅう}{乳|にゅう}は{昨日|きのう}{買|か}ったから、まだたくさんあるよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'パンも、あと{少|すこ}ししかないけど。'
                },
                {
                  speakerId: 'f',
                  ja: 'あ、{本|ほん}{当|とう}だ。じゃあ、それもお{願|ねが}い。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかった。{果|くだ}{物|もの}も{買|か}ってこようか。'
                },
                {
                  speakerId: 'f',
                  ja: '{果|くだ}{物|もの}は、{午|ご}{後|ご}、{母|はは}が{持|も}ってきてくれるから、だいじょうぶ。'
                }
              ],
              scriptQuestion: '{男|おとこ}の{人|ひと}は、{何|なに}を{買|か}ってきますか。',
              choices: [
                'たまごと {牛|ぎゅう}{乳|にゅう}',
                'たまごと パン',
                'パンと くだもの',
                'たまごと くだもの'
              ],
              answer: 1,
              explanation: {
                vi: 'Trứng đã hết, bánh mì còn ít. Sữa mới mua hôm qua, còn trái cây thì mẹ người nữ sẽ mang đến.',
                en: 'There are no eggs and little bread left. Milk was bought yesterday, and her mother brings fruit.'
              }
            },
            {
              id: 'l1-5',
              script: [
                {
                  ja: '{会|かい}{社|しゃ}で、{男|おとこ}の{人|ひと}が、{新|あたら}しく{入|はい}った{人|ひと}たちに{話|はな}しています。{新|あたら}しく{入|はい}った{人|ひと}たちは、あしたの{朝|あさ}、まずどこへ{行|い}きますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{今日|きょう}は{会|かい}{社|しゃ}の{中|なか}を{案|あん}{内|ない}しましたが、あしたからは{仕|し}{事|ごと}の{練|れん}{習|しゅう}が{始|はじ}まります。いつもは９{時|じ}に３{階|がい}の{事|じ}{務|む}{所|しょ}に{来|き}てもらいますが、あしたは、{朝|あさ}、２{階|かい}の{会|かい}{議|ぎ}{室|しつ}に{来|き}てください。'
                },
                {
                  speakerId: 'm',
                  ja: 'そこで{社|しゃ}{長|ちょう}の{話|はなし}を{聞|き}いて、そのあと、１{階|かい}の{入|いり}{口|ぐち}で{写|しゃ}{真|しん}を{撮|と}ります。{午|ご}{後|ご}は、３{階|がい}の{事|じ}{務|む}{所|しょ}でパソコンの{使|つか}い{方|かた}を{勉|べん}{強|きょう}します。{昼|ひる}ご{飯|はん}は、{地|ち}{下|か}の{食|しょく}{堂|どう}で{食|た}べることができます。'
                }
              ],
              scriptQuestion:
                '{新|あたら}しく{入|はい}った{人|ひと}たちは、あしたの{朝|あさ}、まずどこへ{行|い}きますか。',
              choices: [
                'ちかの しょくどう',
                '１かいの 入口',
                '２かいの かいぎしつ',
                '３がいの じむしょ'
              ],
              answer: 2,
              explanation: {
                vi: 'Bình thường thì đến văn phòng tầng 3, nhưng sáng mai phải đến phòng họp ở tầng 2 trước.',
                en: 'Usually it is the office on the third floor, but tomorrow morning they go to the meeting room on the second floor first.'
              }
            },
            {
              id: 'l1-6',
              script: [
                {
                  ja: '{店|みせ}で、{女|おんな}の{人|ひと}と{店|みせ}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、どのかばんを{買|か}いますか。'
                },
                {
                  speakerId: 'f',
                  ja: '{父|ちち}にプレゼントする、{仕|し}{事|ごと}のかばんを{探|さが}しているんですが。'
                },
                {
                  speakerId: 'm',
                  ja: 'こちらの{黒|くろ}いかばんはいかがですか。{軽|かる}くて{使|つか}いやすいですよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいですね。でも、{父|ちち}はいつもパソコンを{持|も}っていくので、これは{少|すこ}し{小|ちい}さいと{思|おも}います。'
                },
                {
                  speakerId: 'm',
                  ja: 'では、こちらはどうですか。{大|おお}きいですよ。{茶|ちゃ}{色|いろ}と{黒|くろ}があります。'
                },
                {
                  speakerId: 'f',
                  ja: '{茶|ちゃ}{色|いろ}もすてきですね。でも、{父|ちち}のスーツは{黒|くろ}だから、{同|おな}じ{色|いろ}のほうがいいかな。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですね。よく{合|あ}うと{思|おも}いますよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、それにします。'
                }
              ],
              scriptQuestion: '{女|おんな}の{人|ひと}は、どのかばんを{買|か}いますか。',
              choices: [
                'くろくて 大きい かばん',
                'くろくて 小さい かばん',
                'ちゃいろくて 大きい かばん',
                'ちゃいろくて 小さい かばん'
              ],
              answer: 0,
              explanation: {
                vi: 'Chiếc cặp đen đầu tiên quá nhỏ để đựng máy tính. Người nữ lấy chiếc to, màu đen cho hợp với bộ vest của bố.',
                en: "The first black bag is too small for a computer. She takes the big one, in black to match her father's suit."
              }
            },
            {
              id: 'l1-7',
              script: [
                {
                  ja: '{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{電|でん}{話|わ}で{話|はな}しています。{男|おとこ}の{人|ひと}は、このあと{何|なに}をしますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'もしもし、{田|た}{中|なか}です。{今|いま}、{駅|えき}にいるんですが、{会|かい}{議|ぎ}で{使|つか}う{紙|かみ}を{机|つくえ}の{上|うえ}に{忘|わす}れてしまったんです。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。{駅|えき}まで{持|も}っていきましょうか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、もう{電|でん}{車|しゃ}が{来|き}ますから、{間|ま}に{合|あ}いません。すみませんが、{写|しゃ}{真|しん}に{撮|と}って、メールで{送|おく}ってもらえませんか。'
                },
                {
                  speakerId: 'm',
                  ja: '{全|ぜん}{部|ぶ}で２０{枚|まい}ぐらいありますね。'
                },
                {
                  speakerId: 'f',
                  ja: '{全|ぜん}{部|ぶ}じゃなくて、{最|さい}{初|しょ}の１{枚|まい}だけでいいんです。ほかは、{向|む}こうの{会|かい}{社|しゃ}の{人|ひと}が{持|も}っていますから。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかりました。すぐに{送|おく}ります。'
                }
              ],
              scriptQuestion: '{男|おとこ}の{人|ひと}は、このあと{何|なに}をしますか。',
              choices: [
                'かみを えきへ もって いく',
                'かみを ぜんぶ コピーする',
                'はじめの １まいの しゃしんを おくる',
                'むこうの 会社に 電話を する'
              ],
              answer: 2,
              explanation: {
                vi: 'Không kịp mang giấy đến ga. Người nam chỉ chụp tờ đầu tiên rồi gửi qua mail.',
                en: 'There is no time to bring the papers. He takes a photo of the first page only and sends it by email.'
              }
            },
            {
              id: 'l1-8',
              script: [
                {
                  ja: '{日|に}{本|ほん}{語|ご}の{学|がっ}{校|こう}で、{男|おとこ}の{学|がく}{生|せい}と{受|うけ}{付|つけ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{学|がく}{生|せい}は、どのクラスに{入|はい}りますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'すみません。{会|かい}{話|わ}のクラスに{入|はい}りたいんですが。'
                },
                {
                  speakerId: 'f',
                  ja: '{会|かい}{話|わ}のクラスは、{月|げつ}{曜|よう}{日|び}の{午|ご}{前|ぜん}と{土|ど}{曜|よう}{日|び}の{午|ご}{後|ご}にあります。'
                },
                {
                  speakerId: 'm',
                  ja: '{午|ご}{前|ぜん}は{仕|し}{事|ごと}があるので、{土|ど}{曜|よう}{日|び}がいいです。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません。{土|ど}{曜|よう}{日|び}のクラスは、もう{人|ひと}がいっぱいなんです。{火|か}{曜|よう}{日|び}の{夜|よる}に{漢|かん}{字|じ}のクラスならありますが。'
                },
                {
                  speakerId: 'm',
                  ja: '{漢|かん}{字|じ}は{自|じ}{分|ぶん}で{勉|べん}{強|きょう}しているので、{会|かい}{話|わ}がいいんです。'
                },
                {
                  speakerId: 'f',
                  ja: 'それでしたら、{来|らい}{月|げつ}から、{木|もく}{曜|よう}{日|び}の{夜|よる}にも{会|かい}{話|わ}のクラスが{始|はじ}まります。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。じゃあ、{来|らい}{月|げつ}まで{待|ま}って、それに{入|はい}ります。'
                }
              ],
              scriptQuestion: '{男|おとこ}の{学|がく}{生|せい}は、どのクラスに{入|はい}りますか。',
              choices: [
                '月よう日の ごぜんの クラス',
                '{火|か}よう日の よるの クラス',
                '土よう日の ごごの クラス',
                '木よう日の よるの クラス'
              ],
              answer: 3,
              explanation: {
                vi: 'Sáng thứ hai bận làm, thứ bảy đã đủ người, thứ ba là lớp kanji. Người nam chờ lớp tối thứ năm.',
                en: 'He works on Monday morning, Saturday is full, and Tuesday is the kanji class. The man waits for the Thursday evening class.'
              }
            }
          ]
        },
        {
          id: 'l2',
          kind: 'pointListening',
          instruction:
            'もんだい２では、まず しつもんを {聞|き}いて ください。そのあと、もんだいようしを {見|み}て ください。{読|よ}む {時|じ}{間|かん}が あります。それから {話|はなし}を {聞|き}いて、もんだいようしの １から４の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
          instructionTranslation: {
            vi: 'Ở phần 2, trước tiên hãy nghe câu hỏi. Sau đó xem đề, bạn sẽ có thời gian để đọc. Tiếp theo, nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4.',
            en: 'In part 2, first listen to the question. Then look at the question booklet. You will have time to read. After that, listen to the conversation and choose the best answer from 1 to 4.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l2-example',
            script: [
              {
                ja: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、だれと{旅|りょ}{行|こう}に{行|い}きますか。',
                translation: {
                  vi: 'Một người nam và một người nữ đang nói chuyện. Người nữ đi du lịch với ai?',
                  en: 'A man and a woman are talking. Who will the woman travel with?'
                }
              },
              {
                speakerId: 'f',
                ja: '{来|らい}{週|しゅう}、{北|ほっ}{海|かい}{道|どう}へ{旅|りょ}{行|こう}に{行|い}くんです。'
              },
              {
                speakerId: 'm',
                ja: 'いいですね。ご{家|か}{族|ぞく}とですか。'
              },
              {
                speakerId: 'f',
                ja: 'いいえ、{大|だい}{学|がく}のときの{友|とも}{達|だち}とです。{家|か}{族|ぞく}とは、{夏|なつ}に{行|い}きましたから。'
              }
            ],
            scriptQuestion: '{女|おんな}の{人|ひと}は、だれと{旅|りょ}{行|こう}に{行|い}きますか。',
            scriptQuestionTranslation: {
              vi: 'Người nữ đi du lịch với ai?',
              en: 'Who will the woman travel with?'
            },
            choices: ['かぞく', '会社の 人', '大学の ときの 友だち', 'ひとりで'],
            answer: 2,
            explanation: {
              vi: 'Người nữ đi với bạn thời đại học. Chuyến đi với gia đình là hồi mùa hè.',
              en: 'She goes with friends from university. The family trip was in the summer.'
            }
          },
          questions: [
            {
              id: 'l2-1',
              script: [
                {
                  ja: '{会|かい}{社|しゃ}で、{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は、どうして{電|でん}{車|しゃ}で{会|かい}{社|しゃ}に{来|く}るようになりましたか。'
                },
                {
                  speakerId: 'f',
                  ja: '{最|さい}{近|きん}、{電|でん}{車|しゃ}で{来|き}ているそうですね。{車|くるま}が{壊|こわ}れたんですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、{車|くるま}は{先|せん}{週|しゅう}も{家|か}{族|ぞく}で{使|つか}いましたよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、ガソリンが{高|たか}くなったからですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'それはあまり{気|き}にしていません。{電|でん}{車|しゃ}なら、{中|なか}で{本|ほん}が{読|よ}めるんです。{車|くるま}だと{読|よ}めませんから。'
                },
                {
                  speakerId: 'f',
                  ja: 'なるほど。でも、{朝|あさ}の{電|でん}{車|しゃ}は{込|こ}んでいて、{大|たい}{変|へん}じゃないですか。'
                },
                {
                  speakerId: 'm',
                  ja: '{早|はや}い{時|じ}{間|かん}に{乗|の}るので、だいじょうぶです。'
                }
              ],
              scriptQuestion:
                '{男|おとこ}の{人|ひと}は、どうして{電|でん}{車|しゃ}で{会|かい}{社|しゃ}に{来|く}るようになりましたか。',
              choices: [
                '車が こわれたから',
                'ガソリンが {高|たか}いから',
                '電車の 中で 本が 読めるから',
                '電車の ほうが {早|はや}く つくから'
              ],
              answer: 2,
              explanation: {
                vi: 'Xe vẫn chạy tốt, giá xăng thì người nam không để ý. Đi tàu thì đọc sách được.',
                en: 'The car is fine and he does not mind the price of petrol. On the train he can read.'
              }
            },
            {
              id: 'l2-2',
              script: [
                {
                  ja: '{女|おんな}の{学|がく}{生|せい}と{男|おとこ}の{学|がく}{生|せい}が{話|はな}しています。{二人|ふたり}は、いつ{先|せん}{生|せい}の{家|いえ}へ{行|い}くつもりですか。'
                },
                {
                  speakerId: 'f',
                  ja: '{先|せん}{生|せい}のお{宅|たく}に{伺|うかが}う{日|ひ}、{今|こん}{週|しゅう}の{土|ど}{曜|よう}{日|び}はどう？'
                },
                {
                  speakerId: 'm',
                  ja: '{土|ど}{曜|よう}{日|び}は、{先|せん}{生|せい}はご{旅|りょ}{行|こう}でいらっしゃらないよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、{来|らい}{週|しゅう}の{月|げつ}{曜|よう}{日|び}は？'
                },
                {
                  speakerId: 'm',
                  ja: '{月|げつ}{曜|よう}{日|び}は{授|じゅ}{業|ぎょう}が５{時|じ}まであるんだ。{火|か}{曜|よう}{日|び}なら、{早|はや}く{終|お}わるけど。'
                },
                {
                  speakerId: 'f',
                  ja: '{火|か}{曜|よう}{日|び}は、わたしがアルバイト。{水|すい}{曜|よう}{日|び}は？'
                },
                {
                  speakerId: 'm',
                  ja: '{水|すい}{曜|よう}{日|び}は、{授|じゅ}{業|ぎょう}は{午|ご}{前|ぜん}だけだから、いいよ。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、{先|せん}{生|せい}に{聞|き}いてみるね。'
                }
              ],
              scriptQuestion:
                '{二人|ふたり}は、いつ{先|せん}{生|せい}の{家|いえ}へ{行|い}くつもりですか。',
              choices: ['土よう日', '月よう日', '{火|か}よう日', '水よう日'],
              answer: 3,
              explanation: {
                vi: 'Thứ bảy giáo viên đi vắng, thứ hai người nam có giờ học, thứ ba người nữ làm thêm. Thứ tư thì cả hai đều được.',
                en: 'The teacher is away on Saturday, the man has class on Monday, and the woman works part-time on Tuesday. Wednesday is fine for both.'
              }
            },
            {
              id: 'l2-3',
              script: [
                {
                  ja: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、{今|いま}のアパートのどんなところが{一|いち}{番|ばん}{好|す}きですか。'
                },
                {
                  speakerId: 'm',
                  ja: '{新|あたら}しいアパートはどうですか。{駅|えき}から{近|ちか}いんですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、{歩|ある}いて２０{分|ぷん}もかかるんです。{部屋|へや}もあまり{広|ひろ}くありません。'
                },
                {
                  speakerId: 'm',
                  ja: 'へえ。じゃあ、{安|やす}いんですか。'
                },
                {
                  speakerId: 'f',
                  ja: '{前|まえ}のアパートと{同|おな}じぐらいです。でも、{窓|まど}から{大|おお}きい{公|こう}{園|えん}が{見|み}えるんですよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'それはいいですね。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。{朝|あさ}、{公|こう}{園|えん}の{木|き}を{見|み}ながらコーヒーを{飲|の}むのが、{一|いち}{番|ばん}の{楽|たの}しみなんです。'
                }
              ],
              scriptQuestion:
                '{女|おんな}の{人|ひと}は、{今|いま}のアパートのどんなところが{一|いち}{番|ばん}{好|す}きですか。',
              choices: [
                'まどから こうえんが 見える ところ',
                'えきに {近|ちか}い ところ',
                'へやが {広|ひろ}い ところ',
                '前の アパートより 安い ところ'
              ],
              answer: 0,
              explanation: {
                vi: 'Căn hộ xa ga, không rộng lắm và giá cũng như chỗ cũ. Điều người nữ thích là nhìn thấy công viên từ cửa sổ.',
                en: 'It is far from the station, not very big and no cheaper than before. What she likes is the park she sees from the window.'
              }
            },
            {
              id: 'l2-4',
              script: [
                {
                  ja: '{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は、だれにギターを{教|おし}えてもらいましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ギターが{上|じょう}{手|ず}ですね。{学|がっ}{校|こう}で{習|なら}ったんですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、{学|がっ}{校|こう}で{習|なら}ったのはピアノです。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、お{父|とう}さんに？{音|おん}{楽|がく}が{好|す}きだと{聞|き}きましたけど。'
                },
                {
                  speakerId: 'm',
                  ja: '{父|ちち}は{聞|き}くのが{好|す}きなだけなんです。このギターは{兄|あに}にもらったんですが、{兄|あに}も{全|ぜん}{然|ぜん}{弾|ひ}けなくて。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、{自|じ}{分|ぶん}で{練|れん}{習|しゅう}したんですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'はじめはそうでしたが、{難|むずか}しかったので、{隣|となり}のおじいさんに{教|おし}えてもらいました。{昔|むかし}、ギターの{先|せん}{生|せい}だったんですよ。'
                }
              ],
              scriptQuestion:
                '{男|おとこ}の{人|ひと}は、だれにギターを{教|おし}えてもらいましたか。',
              choices: ['お父さん', 'お{兄|にい}さん', 'となりの おじいさん', '学{校|こう}の 先生'],
              answer: 2,
              explanation: {
                vi: 'Bố chỉ thích nghe, anh trai chỉ cho cây đàn. Ông cụ hàng xóm mới là người dạy.',
                en: 'His father only listens, and his brother just gave him the guitar. The old man next door taught him.'
              }
            },
            {
              id: 'l2-5',
              script: [
                {
                  ja: '{駅|えき}でお{知|し}らせを{聞|き}いています。{電|でん}{車|しゃ}は、どうして{遅|おく}れていますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'お{客|きゃく}{様|さま}にお{知|し}らせいたします。ただ{今|いま}、{南|みなみ}{駅|えき}へ{行|い}く{電|でん}{車|しゃ}が２０{分|ぷん}ほど{遅|おく}れております。{今朝|けさ}から{雪|ゆき}が{降|ふ}っていますが、{雪|ゆき}のためではありません。{西|にし}{駅|えき}で、{電|でん}{車|しゃ}に{乗|の}っていたお{客|きゃく}{様|さま}の{具|ぐ}{合|あい}が{悪|わる}くなったためです。'
                },
                {
                  speakerId: 'f',
                  ja: '{電|でん}{車|しゃ}は、{先|さき}ほど{西|にし}{駅|えき}を{出|で}ましたので、あと５{分|ふん}ぐらいで{参|まい}ります。{駅|えき}の{前|まえ}からバスも{出|で}ていますが、{道|みち}が{込|こ}んでいるため、{時|じ}{間|かん}がかかると{思|おも}います。'
                }
              ],
              scriptQuestion: '{電|でん}{車|しゃ}は、どうして{遅|おく}れていますか。',
              choices: [
                'ゆきが たくさん ふって いるから',
                'ぐあいが わるく なった 人が いたから',
                'みちが こんで いるから',
                '電車が こわれたから'
              ],
              answer: 1,
              explanation: {
                vi: 'Không phải vì tuyết mà vì có hành khách bị mệt ở ga Nishi. Đường đông là nói về xe buýt.',
                en: 'It is not the snow: a passenger was taken ill at Nishi Station. The crowded roads are about the buses.'
              }
            },
            {
              id: 'l2-6',
              script: [
                {
                  ja: '{女|おんな}の{学|がく}{生|せい}と{男|おとこ}の{学|がく}{生|せい}が{話|はな}しています。{男|おとこ}の{学|がく}{生|せい}は、{夏|なつ}{休|やす}みに{何|なに}をしますか。'
                },
                {
                  speakerId: 'f',
                  ja: '{夏|なつ}{休|やす}みはどうするの？{去|きょ}{年|ねん}みたいに{国|くに}へ{帰|かえ}る？'
                },
                {
                  speakerId: 'm',
                  ja: '{帰|かえ}りたいけど、{飛|ひ}{行|こう}{機|き}が{高|たか}いから、{今年|ことし}はやめたんだ。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、アルバイト？'
                },
                {
                  speakerId: 'm',
                  ja: '{店|みせ}が８{月|がつ}は{休|やす}みなんだよ。だから、{車|くるま}の{運|うん}{転|てん}を{習|なら}いに{行|い}くことにした。'
                },
                {
                  speakerId: 'f',
                  ja: 'へえ、いいね。{車|くるま}を{買|か}うの？'
                },
                {
                  speakerId: 'm',
                  ja: 'まだ{買|か}えないよ。でも、{来|らい}{年|ねん}、{友|とも}{達|だち}と{車|くるま}で{旅|りょ}{行|こう}をしようと{思|おも}っているんだ。'
                }
              ],
              scriptQuestion:
                '{男|おとこ}の{学|がく}{生|せい}は、{夏|なつ}{休|やす}みに{何|なに}をしますか。',
              choices: [
                '国へ かえる',
                'うんてんを ならう',
                'アルバイトを する',
                '友だちと りょこうを する'
              ],
              answer: 1,
              explanation: {
                vi: 'Vé máy bay về nước đắt, quán nghỉ tháng 8, còn chuyến đi với bạn bè là năm sau. Hè này người nam đi học lái xe.',
                en: 'Flights home are too expensive and the shop is closed in August. The trip with friends is next year. This summer he learns to drive.'
              }
            },
            {
              id: 'l2-7',
              script: [
                {
                  ja: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、{昨日|きのう}のレストランの{何|なに}がよくなかったと{言|い}っていますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{昨日|きのう}のレストラン、どうだった？{料|りょう}{理|り}がおいしいって{有|ゆう}{名|めい}だよね。'
                },
                {
                  speakerId: 'f',
                  ja: 'うん、{料|りょう}{理|り}は{本|ほん}{当|とう}においしかったよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'じゃあ、{値|ね}{段|だん}が{高|たか}かったの？'
                },
                {
                  speakerId: 'f',
                  ja: 'ううん、{思|おも}ったより{安|やす}かった。でもね、{店|みせ}の{中|なか}がとてもうるさくて、{友|とも}{達|だち}の{声|こえ}がよく{聞|き}こえなかったの。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうか。いつも{人|ひと}が{多|おお}い{店|みせ}だからね。{店|みせ}の{人|ひと}は{親|しん}{切|せつ}だった？'
                },
                {
                  speakerId: 'f',
                  ja: 'うん。{忙|いそが}しそうだったけど、とても{丁|てい}{寧|ねい}だったよ。'
                }
              ],
              scriptQuestion:
                '{女|おんな}の{人|ひと}は、{昨日|きのう}のレストランの{何|なに}がよくなかったと{言|い}っていますか。',
              choices: [
                'りょうりが おいしくなかった こと',
                'ねだんが {高|たか}かった こと',
                'みせの 人が しんせつじゃ なかった こと',
                'みせの 中が うるさかった こと'
              ],
              answer: 3,
              explanation: {
                vi: 'Món ăn, giá cả và nhân viên đều tốt. Chỉ có điều quán ồn đến mức không nghe rõ bạn nói.',
                en: 'The food, price and staff were all good. The place was so noisy that she could not hear her friend.'
              }
            }
          ]
        },
        {
          id: 'l3',
          kind: 'utteranceListening',
          instruction:
            'もんだい３では、えを {見|み}ながら しつもんを {聞|き}いて ください。やじるしの {人|ひと}は なんと {言|い}いますか。１から３の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
          instructionTranslation: {
            vi: 'Ở phần 3, hãy vừa nhìn tranh vừa nghe câu hỏi. Người có mũi tên sẽ nói gì? Chọn một đáp án đúng nhất từ 1 đến 3.',
            en: 'In part 3, look at the picture and listen to the question. What does the person with the arrow say? Choose the best answer from 1 to 3.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l3-example',
            situation: '{駅|えき}へ{行|い}きたいですが、{道|みち}がわかりません。',
            situationPicture: 'askWay',
            script: [
              {
                ja: '{駅|えき}へ{行|い}きたいですが、{道|みち}がわかりません。なんと{言|い}いますか。',
                translation: {
                  vi: 'Bạn muốn đến nhà ga nhưng không biết đường. Bạn nói gì?',
                  en: 'You want to go to the station, but you do not know the way. What do you say?'
                }
              }
            ],
            spokenChoices: [
              '{駅|えき}まで、どうやって{行|い}けばいいですか。',
              '{駅|えき}まで、{送|おく}りましょうか。',
              '{駅|えき}は、あの{角|かど}を{曲|ま}がったところですよ。'
            ],
            answer: 0,
            explanation: {
              vi: 'どうやって 行けば いいですか là hỏi đường. Câu thứ ba là câu trả lời.',
              en: 'どうやって 行けば いいですか asks for the way. The third choice is the answer to it.'
            }
          },
          questions: [
            {
              id: 'l3-1',
              situation: '{友|とも}{達|だち}に{借|か}りた{本|ほん}を{汚|よご}してしまいました。',
              situationPicture: 'dirtyBook',
              script: [
                {
                  ja: '{友|とも}{達|だち}に{借|か}りた{本|ほん}を{汚|よご}してしまいました。{友|とも}{達|だち}になんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                'ごめん、{本|ほん}を{汚|よご}しちゃったんだ。',
                'ねえ、{本|ほん}を{汚|よご}さないでね。',
                'この{本|ほん}、{汚|よご}してもいい？'
              ],
              answer: 0,
              explanation: {
                vi: '汚しちゃった là cách nói thân mật của 汚して しまった, tỏ ý lấy làm tiếc. 汚さないでね là dặn người khác đừng làm bẩn.',
                en: '汚しちゃった is the casual 汚して しまった, said with regret. 汚さないでね asks the other person not to.'
              }
            },
            {
              id: 'l3-2',
              situation:
                '{隣|となり}の{部屋|へや}の{音|おん}{楽|がく}がうるさくて、{眠|ねむ}れません。',
              situationPicture: 'loudMusic',
              script: [
                {
                  ja: '{隣|となり}の{部屋|へや}の{音|おん}{楽|がく}がうるさくて、{眠|ねむ}れません。{隣|となり}の{人|ひと}になんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                '{音|おと}を{小|ちい}さくしてもいいですか。',
                '{音|おと}が{小|ちい}さくて、よく{聞|き}こえませんよ。',
                '{音|おと}を{小|ちい}さくしていただけませんか。'
              ],
              answer: 2,
              explanation: {
                vi: '〜て いただけませんか là nhờ người hàng xóm làm. 〜ても いいですか là xin phép để mình làm.',
                en: '〜て いただけませんか asks the neighbour to do it. 〜ても いいですか asks to do it yourself.'
              }
            },
            {
              id: 'l3-3',
              situation:
                '{先|せん}{生|せい}の{家|いえ}で{食|しょく}{事|じ}をしました。もう{帰|かえ}る{時|じ}{間|かん}です。',
              situationPicture: 'leaveHouse',
              script: [
                {
                  ja: '{先|せん}{生|せい}の{家|いえ}で{食|しょく}{事|じ}をしました。もう{帰|かえ}る{時|じ}{間|かん}です。{先|せん}{生|せい}になんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                'どうぞ、ごゆっくり。',
                'そろそろ{失|しつ}{礼|れい}します。',
                'お{帰|かえ}りなさい。'
              ],
              answer: 1,
              explanation: {
                vi: 'そろそろ 失礼します là câu khách nói trước khi về. お帰りなさい dùng để chào người về nhà.',
                en: 'そろそろ 失礼します is what a guest says before leaving. お帰りなさい greets someone who comes home.'
              }
            },
            {
              id: 'l3-4',
              situation:
                'ホテルの{受|うけ}{付|つけ}に、{夕|ゆう}{方|がた}まで{荷|に}{物|もつ}を{置|お}いておきたいです。',
              situationPicture: 'hotelBag',
              script: [
                {
                  ja: 'ホテルの{受|うけ}{付|つけ}に、{夕|ゆう}{方|がた}まで{荷|に}{物|もつ}を{置|お}いておきたいです。ホテルの{人|ひと}になんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                '{夕|ゆう}{方|がた}まで、{荷|に}{物|もつ}を{置|お}きましょうか。',
                '{夕|ゆう}{方|がた}まで、{荷|に}{物|もつ}を{置|お}かせていただけませんか。',
                '{夕|ゆう}{方|がた}まで、{荷|に}{物|もつ}を{置|お}いていらっしゃいますか。'
              ],
              answer: 1,
              explanation: {
                vi: '〜させて いただけませんか là xin phép cho mình làm: để hành lý lại đây. 置きましょうか là đề nghị đặt giúp người khác.',
                en: '〜させて いただけませんか asks to be allowed to do it yourself: leave the bag here. 置きましょうか offers to put it down for someone else.'
              }
            },
            {
              id: 'l3-5',
              situation: '{服|ふく}を{買|か}う{前|まえ}に、{着|き}てみたいです。',
              situationPicture: 'tryOn',
              script: [
                {
                  ja: '{服|ふく}を{買|か}う{前|まえ}に、{着|き}てみたいです。{店|みせ}の{人|ひと}になんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                'これ、{着|き}てみませんか。',
                'これ、{着|き}てみたらどうですか。',
                'これ、{着|き}てみてもいいですか。'
              ],
              answer: 2,
              explanation: {
                vi: '〜て みても いいですか là xin mặc thử. Hai câu kia là gợi ý người khác mặc thử.',
                en: '〜て みても いいですか asks to try it on. The other two suggest that someone else try it.'
              }
            }
          ]
        },
        {
          id: 'l4',
          kind: 'quickResponse',
          instruction:
            'もんだい４では、えなどが ありません。まず ぶんを {聞|き}いて ください。それから、そのへんじを {聞|き}いて、１から３の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
          instructionTranslation: {
            vi: 'Phần 4 không có tranh. Trước tiên hãy nghe câu nói. Sau đó nghe các câu đáp lại và chọn một câu đúng nhất từ 1 đến 3.',
            en: 'There are no pictures in part 4. First listen to the sentence. Then listen to the replies and choose the best one from 1 to 3.'
          },
          speakers: SPEAKERS,
          example: {
            id: 'l4-example',
            script: [
              {
                speakerId: 'm',
                ja: '{仕|し}{事|ごと}、もう{終|お}わった？'
              }
            ],
            spokenChoices: [
              'うん、{今|いま}から{始|はじ}めるよ。',
              'ううん、もう{少|すこ}しかかりそう。',
              'ううん、もう{帰|かえ}ったよ。'
            ],
            answer: 1,
            explanation: {
              vi: 'もう 終わった？ hỏi đã xong chưa. Chưa xong, có vẻ còn một lúc nữa.',
              en: 'もう 終わった？ asks if it is done. Not yet: it looks like it will take a little longer.'
            }
          },
          questions: [
            {
              id: 'l4-1',
              script: [
                {
                  speakerId: 'f',
                  ja: '{荷|に}{物|もつ}、{重|おも}そうですね。'
                }
              ],
              spokenChoices: [
                'ええ、でも、だいじょうぶです。',
                'はい、{持|も}ったことがあります。',
                'いいえ、{重|おも}そうでした。'
              ],
              answer: 0,
              explanation: {
                vi: 'Người nói thấy hành lý có vẻ nặng nên hỏi thăm: vâng, nhưng không sao đâu.',
                en: 'The speaker is worried that the bag looks heavy: yes, but I can manage.'
              }
            },
            {
              id: 'l4-2',
              script: [
                {
                  speakerId: 'm',
                  ja: 'すみません、この{席|せき}、{空|あ}いていますか。'
                }
              ],
              spokenChoices: [
                'はい、{開|あ}けてもいいですよ。',
                'はい、とても{広|ひろ}いですね。',
                'あ、すみません、{友|とも}{達|だち}が{来|く}るんです。'
              ],
              answer: 2,
              explanation: {
                vi: '空いて いますか hỏi ghế có trống không. Sắp có bạn đến ngồi nên là không trống. 開ける (mở) chỉ có âm giống.',
                en: '空いて いますか asks if the seat is free. A friend is coming, so it is not. 開ける (to open) only sounds alike.'
              }
            },
            {
              id: 'l4-3',
              script: [
                {
                  speakerId: 'f',
                  ja: '{鈴|すず}{木|き}さん、まだ{来|き}ていないんですか。'
                }
              ],
              spokenChoices: [
                'ええ、１０{分|ぷん}ぐらい{遅|おく}れるそうです。',
                'いいえ、まだ{来|き}たことがありません。',
                'ええ、もう{来|き}ていますよ。'
              ],
              answer: 0,
              explanation: {
                vi: 'まだ来ていない: đúng vậy, nghe nói Suzuki sẽ đến muộn. Câu thứ ba nói Suzuki đã đến, không hợp với ええ.',
                en: 'まだ来ていない: right, I hear Suzuki will be late. The third says Suzuki is already here, which does not go with ええ.'
              }
            },
            {
              id: 'l4-4',
              script: [
                {
                  speakerId: 'm',
                  ja: '{会|かい}{議|ぎ}{室|しつ}の{電|でん}{気|き}、ついたままでしたよ。'
                }
              ],
              spokenChoices: [
                'じゃあ、つけておきます。',
                'すみません、{消|け}すのを{忘|わす}れました。',
                'ええ、{会|かい}{議|ぎ}{室|しつ}は２{階|かい}ですよ。'
              ],
              answer: 1,
              explanation: {
                vi: 'ついた まま là nhắc rằng đèn vẫn để sáng, nên xin lỗi vì quên tắt.',
                en: 'ついた まま points out that the light was left on, so you apologize for not turning it off.'
              }
            },
            {
              id: 'l4-5',
              script: [
                {
                  speakerId: 'f',
                  ja: '{雨|あめ}がやんだら、{買|か}い{物|もの}に{行|い}かない？'
                }
              ],
              spokenChoices: [
                'うん、{雨|あめ}はやまなかったよ。',
                'ううん、{何|なに}も{買|か}わなかったよ。',
                'うん、そうしよう。'
              ],
              answer: 2,
              explanation: {
                vi: '〜たら、行かない？ là lời rủ cho lát nữa. Hai câu kia nói về chuyện đã qua.',
                en: '〜たら、行かない？ is an invitation for later. The other two talk about the past.'
              }
            },
            {
              id: 'l4-6',
              script: [
                {
                  speakerId: 'm',
                  ja: '{元|げん}{気|き}がないね。{何|なに}かあったの？'
                }
              ],
              spokenChoices: [
                'うん、{元|げん}{気|き}になってよかったね。',
                '{実|じつ}は、{財|さい}{布|ふ}を{落|お}としちゃったんだ。',
                'ううん、{何|なに}もいらないよ。'
              ],
              answer: 1,
              explanation: {
                vi: '何か あったの？ là hỏi có chuyện gì: tôi làm rơi ví. いらない nghĩa là không cần.',
                en: '何か あったの？ asks what happened: I lost my wallet. いらない means not needed.'
              }
            },
            {
              id: 'l4-7',
              script: [
                {
                  speakerId: 'f',
                  ja: 'この{仕|し}{事|ごと}、{明日|あした}までにできそうですか。'
                }
              ],
              spokenChoices: [
                'はい、{明日|あした}から{始|はじ}めます。',
                'すみません、もう{一|いち}{日|にち}いただけませんか。',
                'いいえ、{昨日|きのう}はできませんでした。'
              ],
              answer: 1,
              explanation: {
                vi: 'Được hỏi đến mai có xong không thì xin thêm một ngày.',
                en: 'Asked whether it can be done by tomorrow, you ask for one more day.'
              }
            },
            {
              id: 'l4-8',
              script: [
                {
                  speakerId: 'm',
                  ja: '{北|ほっ}{海|かい}{道|どう}は、もう{寒|さむ}いでしょうね。'
                }
              ],
              spokenChoices: [
                'ええ、もう{雪|ゆき}が{降|ふ}ったそうですよ。',
                'いいえ、{寒|さむ}くなかったでしょう。',
                'じゃあ、{暖|あたた}かくしておきました。'
              ],
              answer: 0,
              explanation: {
                vi: '〜でしょうね là tìm sự đồng tình: vâng, nghe nói ở đó đã có tuyết rồi.',
                en: '〜でしょうね looks for agreement: yes, they say it has already snowed there.'
              }
            }
          ]
        }
      ]
    }
  ]
};
