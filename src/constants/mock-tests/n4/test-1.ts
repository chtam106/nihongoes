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

/** N4 mock test 1, written by hand to the N4 layout (question types and counts). */
export const n4MockTest1: MockTest<Bilingual> = {
  id: 'test-1',
  title: {
    vi: 'Đề thi thử N4 số 1',
    en: 'N4 mock test 1'
  },
  intro: {
    vi: 'Đề N4 đầy đủ: cách dùng từ, thể bị động và sai khiến, kính ngữ, thông báo của trung tâm văn hóa và hội thoại ở công ty, ở nhà.',
    en: 'A full N4 paper: word usage, passive and causative forms, honorific and humble language, a culture centre notice and everyday conversations at work and home.'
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
              prompt: 'この まちには 大きな [[工場]]が あります。',
              choices: ['こうじょ', 'こうじょう', 'こうちょう', 'くうじょう'],
              answer: 1,
              explanation: {
                vi: '工場 đọc là こうじょう (nhà máy), じょう là âm dài. こうちょう là 校長 (hiệu trưởng).',
                en: '工場 is こうじょう (factory), with a long じょう. こうちょう is 校長 (head teacher).'
              }
            },
            {
              id: 'v1-2',
              prompt: 'からだの ために、まいにち [[運動]]して います。',
              choices: ['うんとう', 'うんてん', 'うんどう', 'うどう'],
              answer: 2,
              explanation: {
                vi: '運動 đọc là うんどう (vận động). うんてん là 運転 (lái xe).',
                en: '運動 is うんどう (exercise). うんてん is 運転 (driving).'
              }
            },
            {
              id: 'v1-3',
              prompt: 'この へやは すこし [[暗い]]です。',
              choices: ['あかるい', 'くろい', 'くらい', 'ひろい'],
              answer: 2,
              explanation: {
                vi: '暗い đọc là くらい (tối). くろい là 黒い (đen), あかるい là 明るい (sáng).',
                en: '暗い is くらい (dark). くろい is 黒い (black) and あかるい is 明るい (bright).'
              }
            },
            {
              id: 'v1-4',
              prompt: 'じかんが なかったので、えきまで [[急いで]] 行きました。',
              choices: ['いそいで', 'さわいで', 'およいで', 'ぬいで'],
              answer: 0,
              explanation: {
                vi: '急いで đọc là いそいで (vội vàng). およいで là 泳いで (bơi).',
                en: '急いで is いそいで (in a hurry). およいで is 泳いで (swimming).'
              }
            },
            {
              id: 'v1-5',
              prompt: 'あねは [[台所]]で りょうりを つくって います。',
              choices: ['だいところ', 'たいどころ', 'たいところ', 'だいどころ'],
              answer: 3,
              explanation: {
                vi: '台所 đọc là だいどころ (nhà bếp): 台 là だい, còn ところ biến âm thành どころ.',
                en: '台所 is だいどころ (kitchen): 台 is だい, and ところ becomes どころ inside the word.'
              }
            },
            {
              id: 'v1-6',
              prompt: 'あには [[医者]]に なりました。',
              choices: ['いっしゃ', 'いしゃ', 'いじゃ', 'いしや'],
              answer: 1,
              explanation: {
                vi: '医者 đọc là いしゃ (bác sĩ), chữ ゃ nhỏ. いしや là cách đọc sai.',
                en: '医者 is いしゃ (doctor), with a small ゃ. いしや is not how it is read.'
              }
            },
            {
              id: 'v1-7',
              prompt: '国の ともだちに にもつを [[送りました]]。',
              choices: ['おくりました', 'かえりました', 'とおりました', 'うつりました'],
              answer: 0,
              explanation: {
                vi: '送りました đọc là おくりました (đã gửi). かえりました là 帰りました, とおりました là 通りました.',
                en: '送りました is おくりました (sent). かえりました is 帰りました and とおりました is 通りました.'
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
              prompt: 'きのう ともだちに 本を [[かしました]]。',
              choices: ['借しました', '貸しました', '買しました', '員しました'],
              answer: 1,
              explanation: {
                vi: 'かします (cho mượn) viết là 貸します. 借 là chữ của かります (mượn).',
                en: 'かします (to lend) is 貸します. 借 is the kanji of かります (to borrow).'
              }
            },
            {
              id: 'v2-2',
              prompt: 'まどが 大きいので、この へやは [[あかるい]]です。',
              choices: ['明るい', '朝るい', '赤るい', '光るい'],
              answer: 0,
              explanation: {
                vi: 'あかるい (sáng) viết là 明るい: mặt trời 日 đi với mặt trăng 月.',
                en: 'あかるい (bright) is 明るい: the sun 日 and the moon 月 together.'
              }
            },
            {
              id: 'v2-3',
              prompt: 'しゅうまつは うちで [[えいが]]を 見ます。',
              choices: ['英画', '映面', '映画', '英面'],
              answer: 2,
              explanation: {
                vi: 'えいが (phim) viết là 映画. 英 là chữ trong 英語, còn 面 chỉ có hình gần giống 画.',
                en: 'えいが (film) is 映画. 英 is the kanji of 英語 and 面 only looks like 画.'
              }
            },
            {
              id: 'v2-4',
              prompt: 'しけんの [[もんだい]]は むずかしかったです。',
              choices: ['門題', '問頭', '門頭', '問題'],
              answer: 3,
              explanation: {
                vi: 'もんだい (câu hỏi, vấn đề) viết là 問題. 門 là cái cổng, còn 問 có thêm 口 ở trong.',
                en: 'もんだい (question, problem) is 問題. 門 is a gate, and 問 has 口 inside it.'
              }
            },
            {
              id: 'v2-5',
              prompt: 'かぜを ひいたので、[[くすり]]を 飲みました。',
              choices: ['楽', '薬', '茶', '葉'],
              answer: 1,
              explanation: {
                vi: 'くすり (thuốc) viết là 薬: chữ 楽 thêm bộ cỏ 艹 ở trên. 葉 là は (lá cây).',
                en: 'くすり (medicine) is 薬: 楽 with the grass top 艹. 葉 is は (leaf).'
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
              prompt: 'しけんに （　　）ように、まいにち べんきょうして います。',
              choices: ['ちゅういする', 'しっぱいする', 'ごうかくする', 'しょうたいする'],
              answer: 2,
              explanation: {
                vi: '試験に 合格する là thi đỗ. Các từ còn lại là thất bại, chú ý và mời.',
                en: '試験に 合格する is to pass an exam. The others are to fail, to be careful and to invite.'
              }
            },
            {
              id: 'v3-2',
              prompt: 'みちが （　　）いたので、バスが おくれました。',
              choices: ['すいて', 'こんで', 'とまって', 'ならんで'],
              answer: 1,
              explanation: {
                vi: '道が 込んで いる là đường đông, nên xe buýt đến muộn. すいて thì ngược lại, là vắng.',
                en: '道が 込んで いる: the road is crowded, so the bus was late. すいて is the opposite, empty.'
              }
            },
            {
              id: 'v3-3',
              prompt: 'さむいですから、（　　）を つけましょうか。',
              choices: ['れいぼう', 'だんぼう', 'かがみ', 'ひきだし'],
              answer: 1,
              explanation: {
                vi: 'Trời lạnh nên bật 暖房 (máy sưởi). 冷房 (máy lạnh) dùng khi trời nóng.',
                en: 'It is cold, so 暖房 (heating). 冷房 (air conditioning) is for when it is hot.'
              }
            },
            {
              id: 'v3-4',
              prompt: 'バスに かさを （　　）しまいました。',
              choices: ['なくなって', 'こわれて', 'とまって', 'わすれて'],
              answer: 3,
              explanation: {
                vi: 'バスに かさを 忘れる là để quên ô trên xe buýt. Các động từ còn lại không đi với を.',
                en: 'バスに かさを 忘れる is to leave an umbrella on the bus. The other verbs do not take を.'
              }
            },
            {
              id: 'v3-5',
              prompt: 'でんわで レストランの せきを （　　）しました。',
              choices: ['よやく', 'やくそく', 'ほんやく', 'ゆしゅつ'],
              answer: 0,
              explanation: {
                vi: '席を 予約する là đặt chỗ. 約束 là lời hẹn giữa người với người, 翻訳 là biên dịch.',
                en: '席を 予約する is to book a table. 約束 is a promise between people and 翻訳 is translation.'
              }
            },
            {
              id: 'v3-6',
              prompt: '子どもが ねて いますから、（　　）して ください。',
              choices: ['にぎやかに', 'ふくざつに', 'しずかに', 'じゆうに'],
              answer: 2,
              explanation: {
                vi: 'Có trẻ đang ngủ nên cần giữ yên lặng: 静かに して ください.',
                en: 'A child is asleep, so please be quiet: 静かに して ください.'
              }
            },
            {
              id: 'v3-7',
              prompt: 'この くつは 小さいです。もっと 大きい （　　）は ありますか。',
              choices: ['サービス', 'スイッチ', 'スピーチ', 'サイズ'],
              answer: 3,
              explanation: {
                vi: 'サイズ là cỡ quần áo, giày dép. スイッチ là công tắc, スピーチ là bài phát biểu.',
                en: 'サイズ is the size of clothes or shoes. スイッチ is a switch and スピーチ a speech.'
              }
            },
            {
              id: 'v3-8',
              prompt: 'もう ９時なのに、先生が （　　） きません。',
              choices: ['なかなか', 'だいたい', 'やっと', 'ちょうど'],
              answer: 0,
              explanation: {
                vi: 'なかなか + phủ định: việc đang mong mãi mà chưa xảy ra. やっと (cuối cùng cũng) dùng khi việc đã xảy ra.',
                en: 'なかなか + a negative verb: something you have been waiting for still has not happened. やっと (at last) goes with something that did happen.'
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
              prompt: '[[父は 今 るすです。]]',
              choices: [
                '父は 今 いえに いません。',
                '父は 今 ねて います。',
                '父は 今 いえに います。',
                '父は 今 いそがしいです。'
              ],
              answer: 0,
              explanation: {
                vi: '留守 là vắng nhà, tức là いえに いません.',
                en: '留守 means being away from home: いえに いません.'
              }
            },
            {
              id: 'v4-2',
              prompt: '[[この みせは いつも すいて います。]]',
              choices: [
                'この みせは いつも ものが すくないです。',
                'この みせは いつも きゃくが おおいです。',
                'この みせは いつも きゃくが すくないです。',
                'この みせは いつも ねだんが やすいです。'
              ],
              answer: 2,
              explanation: {
                vi: 'すいて いる là vắng, tức là ít khách.',
                en: 'すいて いる is not crowded: there are few customers.'
              }
            },
            {
              id: 'v4-3',
              prompt: '[[おとうとは 母に しかられました。]]',
              choices: [
                '母は おとうとに 「よく できたね」と 言いました。',
                '母は おとうとに 「そんな ことを しては いけません」と 言いました。',
                'おとうとは 母に 「そんな ことを しては いけません」と 言いました。',
                'おとうとは 母に 「てつだって ください」と 言いました。'
              ],
              answer: 1,
              explanation: {
                vi: '母に しかられました là thể bị động: em trai bị mẹ mắng, tức là mẹ nói với em rằng không được làm như thế.',
                en: '母に しかられました is passive: my younger brother was scolded by my mother, so she is the one telling him not to do that.'
              }
            },
            {
              id: 'v4-4',
              prompt: '[[ゆうべ ともだちの うちに とまりました。]]',
              choices: [
                'きのうの よる ともだちと でんわで はなしました。',
                'きのうの よる ともだちが わたしの うちへ 来ました。',
                'きのうの よる ともだちの うちから かえりました。',
                'きのうの よる ともだちの うちで ねました。'
              ],
              answer: 3,
              explanation: {
                vi: 'ゆうべ là tối hôm qua, うちに 泊まる là ở lại nhà ai đó qua đêm, tức là ngủ ở đó.',
                en: 'ゆうべ is last night, and うちに 泊まる is to stay the night at a home, so to sleep there.'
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
              prompt: 'おみまい',
              choices: [
                'ともだちが にゅういんしたので、[[おみまい]]に 行きました。',
                'ともだちが けっこんしたので、[[おみまい]]を あげました。',
                '国へ かえる まえに、先生に [[おみまい]]を 言いました。',
                'レストランで さかなの [[おみまい]]を ちゅうもんしました。'
              ],
              answer: 0,
              explanation: {
                vi: 'お見舞い là đi thăm người ốm. Mừng đám cưới thì dùng お祝い.',
                en: 'お見舞い is a visit to someone who is ill. For a wedding it is お祝い.'
              }
            },
            {
              id: 'v5-2',
              prompt: 'やめる',
              choices: [
                '雨が [[やめた]]ので、さんぽに 行きました。',
                'バスが えきの 前で [[やめました]]。',
                'からだに わるいので、たばこを [[やめました]]。',
                'でんきが [[やめて]]、へやが くらく なりました。'
              ],
              answer: 2,
              explanation: {
                vi: 'やめる là bỏ một việc mình đang làm. Mưa tạnh là やむ, xe buýt dừng là 止まる, đèn tắt là 消える.',
                en: 'やめる is to give up something you do. For rain stopping, use やむ, for a bus stopping, 止まる, and for a light going out, 消える.'
              }
            },
            {
              id: 'v5-3',
              prompt: 'あさい',
              choices: [
                'この 本は [[あさい]]ので、すぐ 読みおわります。',
                'かみを もう すこし [[あさく]] きって ください。',
                'わたしの うちは えきから [[あさい]]です。',
                'この かわは [[あさい]]ので、子どもも あるいて わたれます。'
              ],
              answer: 3,
              explanation: {
                vi: '浅い là nông (nước). Sách mỏng là 薄い, tóc ngắn là 短い, nơi chốn gần là 近い.',
                en: '浅い is shallow (water). For a thin book, use 薄い, for short hair, 短い, and for a place that is near, 近い.'
              }
            },
            {
              id: 'v5-4',
              prompt: 'せわ',
              choices: [
                'わからない ことばの [[せわ]]を じしょで しらべました。',
                'りょこうの あいだ、いもうとが いぬの [[せわ]]を して くれました。',
                'まいあさ、となりの 人に 「おはよう」と [[せわ]]を します。',
                'きのう えいがを 見て、[[せわ]]を 書きました。'
              ],
              answer: 1,
              explanation: {
                vi: '世話を する là chăm sóc người hoặc con vật. Nghĩa của từ là 意味, còn nói おはよう là あいさつ (chào hỏi).',
                en: '世話を する is to look after a person or an animal. A word has a 意味 (meaning), and おはよう is a あいさつ (greeting).'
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
              prompt: 'さいふに １００円（　　） ないので、何も 買えません。',
              choices: ['だけ', 'しか', 'でも', 'まで'],
              answer: 1,
              explanation: {
                vi: 'しか đi với thể phủ định, nghĩa là "chỉ có": trong ví chỉ có 100 yên. だけ cũng là "chỉ" nhưng đi với câu khẳng định: １００円だけ あります.',
                en: 'しか with a negative means "only": there is no more than 100 yen. だけ also means "only" but goes with an affirmative: １００円だけ あります.'
              }
            },
            {
              id: 'g1-2',
              prompt:
                'あした 雨が （　　）、{試|し}{合|あい}は あります。かさを {持|も}って 来て ください。',
              choices: ['{降|ふ}ると', '{降|ふ}っても', '{降|ふ}って', '{降|ふ}りながら'],
              answer: 1,
              explanation: {
                vi: 'V-ても nghĩa là "dù ... thì vẫn": dù mưa thì trận đấu vẫn diễn ra. と nói kết quả luôn xảy ra theo sau nên không hợp.',
                en: 'V-ても means "even if": the match goes ahead even if it rains. と says what always follows, which does not fit here.'
              }
            },
            {
              id: 'g1-3',
              prompt: '電車で {知|し}らない 人に 足を（　　）。',
              choices: ['ふみました', 'ふんで くれました', 'ふまれました', 'ふんで います'],
              answer: 2,
              explanation: {
                vi: 'Người lạ giẫm chân mình nên dùng thể bị động: 人に 足を ふまれました (bị giẫm vào chân).',
                en: 'The stranger did it to me, so the passive: 人に 足を ふまれました (my foot was stepped on).'
              }
            },
            {
              id: 'g1-4',
              prompt: '母は {弟|おとうと}に {庭|にわ}の そうじを（　　）。',
              choices: ['させました', 'しられました', 'できました', 'もらいました'],
              answer: 0,
              explanation: {
                vi: 'Thể sai khiến của します là させます: mẹ bắt em trai dọn vườn.',
                en: 'The causative of します is させます: my mother made my younger brother clean the garden.'
              }
            },
            {
              id: 'g1-5',
              prompt: 'あした（　　）、{海|うみ}へ 行く つもりです。',
              choices: ['{晴|は}れながら', '{晴|は}れたり', '{晴|は}れるまで', '{晴|は}れたら'],
              answer: 3,
              explanation: {
                vi: 'V-たら: nếu ngày mai trời nắng. ながら là vừa làm việc này vừa làm việc kia, まで là cho đến khi.',
                en: 'V-たら: if it is sunny tomorrow. ながら is for two actions at once and まで means until.'
              }
            },
            {
              id: 'g1-6',
              prompt:
                'すみません、{会|かい}{議|ぎ}が 何時に {始|はじ}まる（　　）、{教|おし}えて ください。',
              choices: ['か', 'かどうか', 'のを', 'と'],
              answer: 0,
              explanation: {
                vi: 'Câu hỏi có từ để hỏi (何時) nằm trong câu khác thì dùng か. かどうか dùng khi không có từ để hỏi.',
                en: 'A question with a question word (何時) inside a sentence takes か. かどうか is for questions without one.'
              }
            },
            {
              id: 'g1-7',
              prompt: 'この ケーキは {甘|あま}（　　）、{全|ぜん}{部|ぶ} 食べられません。',
              choices: ['やすくて', 'にくくて', 'すぎて', 'たくて'],
              answer: 2,
              explanation: {
                vi: '甘い bỏ い rồi thêm すぎる: quá ngọt. やすい, にくい và たい thì đi với động từ.',
                en: '甘い drops い before すぎる: too sweet. やすい, にくい and たい attach to verbs.'
              }
            },
            {
              id: 'g1-8',
              prompt: '先生、その {荷|に}{物|もつ}は わたしが（　　）。',
              choices: [
                'お{持|も}ちに なります',
                '{持|も}って いらっしゃいます',
                'お{持|も}ちします',
                '{持|も}って くださいます'
              ],
              answer: 2,
              explanation: {
                vi: 'お + gốc ます + します là khiêm nhường ngữ: tôi làm cho thầy cô. Các cách còn lại tôn kính người làm nên không dùng cho 私.',
                en: 'お + V-ます stem + します is humble: I do it for the teacher. The others raise the person who acts, so they cannot be used for 私.'
              }
            },
            {
              id: 'g1-9',
              prompt: 'あ、たなから {荷|に}{物|もつ}が（　　）ですよ。あぶないです。',
              choices: ['{落|お}ちたい', '{落|お}ちそう', '{落|お}ちにくい', '{落|お}ちる つもり'],
              answer: 1,
              explanation: {
                vi: 'Gốc ます + そう: trông như sắp rơi.',
                en: 'V-ます stem + そう: it looks as if it is about to fall.'
              }
            },
            {
              id: 'g1-10',
              prompt: '先週 買った（　　）の {時計|とけい}が、もう こわれて しまいました。',
              choices: ['だけ', 'ところ', 'まま', 'ばかり'],
              answer: 3,
              explanation: {
                vi: 'V-た ばかり: vừa mới mua, theo cảm nhận của người nói. ところ chỉ ngay lúc này nên không đi với 先週.',
                en: "V-た ばかり: only just bought, in the speaker's view. ところ is for this very moment and does not go with 先週."
              }
            },
            {
              id: 'g1-11',
              prompt:
                '{試|し}{験|けん}の 日は、{朝|あさ} {早|はや}く（　　）。おくれると、{試|し}{験|けん}が {受|う}けられません。',
              choices: [
                '{起|お}きなければ なりません',
                '{起|お}きては いけません',
                '{起|お}きなくても いいです',
                '{起|お}きた ことが あります'
              ],
              answer: 0,
              explanation: {
                vi: 'Đến muộn là không được thi, nên phải dậy sớm: V-なければ なりません.',
                en: 'Being late means no exam, so you must get up early: V-なければ なりません.'
              }
            },
            {
              id: 'g1-12',
              prompt:
                'A「山下さんは もう {帰|かえ}りましたか。」\nB「かばんが ありますから、まだ 会社に いる（　　）。」',
              choices: ['つもりです', 'ところです', 'ことです', 'はずです'],
              answer: 3,
              explanation: {
                vi: 'はず: túi vẫn còn nên có cơ sở để nghĩ Yamashita còn ở công ty. つもり là dự định của bản thân.',
                en: "はず: the bag is there, so it is reasonable to expect Yamashita is too. つもり is a plan of one's own."
              }
            },
            {
              id: 'g1-13',
              prompt:
                '子どもの とき、父は よく わたしを {公|こう}{園|えん}へ {連|つ}れて 行って（　　）。',
              choices: ['もらいました', 'くれました', 'あげました', 'やりました'],
              answer: 1,
              explanation: {
                vi: 'Bố (は) làm cho tôi nên dùng くれました. Nếu dùng もらいました thì chủ ngữ là tôi: 父に 連れて 行って もらいました.',
                en: 'My father (は) did it for me, so くれました. With もらいました I would be the subject: 父に 連れて 行って もらいました.'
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
              prompt: 'わたしの しゅみは ＿＿ ＿＿ ★ ＿＿ です。',
              choices: ['こと', '{切|きっ}{手|て}を', '{集|あつ}める', '外国の'],
              answer: 2,
              explanation: {
                vi: '私の しゅみは 外国の 切手を 集める こと です。(Sở thích của tôi là sưu tầm tem nước ngoài.)',
                en: '私の しゅみは 外国の 切手を 集める こと です。(My hobby is collecting foreign stamps.)'
              }
            },
            {
              id: 'g2-2',
              prompt: '新しい ＿＿ ＿＿ ★ ＿＿ んですが、どの 店が いいですか。',
              choices: ['{思|おも}って', 'いる', 'パソコンを', '買おうと'],
              answer: 0,
              explanation: {
                vi: '新しい パソコンを 買おうと 思って いる んですが。(Tôi đang định mua một chiếc máy tính mới.)',
                en: '新しい パソコンを 買おうと 思って いる んですが。(I am thinking of buying a new computer.)'
              }
            },
            {
              id: 'g2-3',
              prompt: '{兄|あに}は ＿＿ ★ ＿＿ ＿＿ {勉|べん}{強|きょう}して います。',
              choices: ['ために', '日本の', '入る', '大学に'],
              answer: 3,
              explanation: {
                vi: '兄は 日本の 大学に 入る ために 勉強して います。(Anh tôi đang học để vào một trường đại học ở Nhật Bản.)',
                en: '兄は 日本の 大学に 入る ために 勉強して います。(My brother is studying to get into a Japanese university.)'
              }
            },
            {
              id: 'g2-4',
              prompt: 'この {漢|かん}{字|じ}は、＿＿ ★ ＿＿ ＿＿ わかりません。',
              choices: ['いい', '読めば', 'か', 'どう'],
              answer: 1,
              explanation: {
                vi: 'この 漢字は、どう 読めば いい か わかりません。(Tôi không biết phải đọc chữ kanji này thế nào.)',
                en: 'この 漢字は、どう 読めば いい か わかりません。(I do not know how to read this kanji.)'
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
              titleJa: '日本の 電車',
              lines: [
                'はじめて 日本の 電車に {乗|の}った とき、とても びっくりしました。人が おおぜい いる（１）、とても {静|しず}かだったからです。わたしの 国では、みんな 電車の 中で 大きい {声|こえ}で 話します。',
                'ある 日、電車の 中で 友だちから 電話が かかって きました。わたしが 話して いると、となりの おばあさんに「電車の 中では 電話を しないで ください」と（２）。わたしは はずかしく なって、すぐに 電話を {切|き}りました。',
                '（３）、おばあさんは「日本語が {上手|じょうず}ですね」と やさしく 話して くれました。{駅|えき}に {着|つ}くまで、わたしたちは 小さい {声|こえ}で 話しました。',
                '今は、電車に {乗|の}る 前に、電話の {音|おと}が 出ない（４）。'
              ]
            }
          ],
          questions: [
            {
              id: 'g3-1',
              prompt: '（１）',
              choices: ['ので', 'ために', 'のに', 'なら'],
              answer: 2,
              explanation: {
                vi: 'Đông người mà lại yên tĩnh: hai việc trái nhau nên dùng のに.',
                en: 'Many people but quiet: two facts that clash, so のに.'
              }
            },
            {
              id: 'g3-2',
              prompt: '（２）',
              choices: ['言われました', '言いました', '言わせました', '言って あげました'],
              answer: 0,
              explanation: {
                vi: 'Bà cụ nói với người viết nên dùng thể bị động: おばあさんに ... と 言われました.',
                en: 'The old woman said it to the writer, so the passive: おばあさんに ... と 言われました.'
              }
            },
            {
              id: 'g3-3',
              prompt: '（３）',
              choices: ['だから', 'たとえば', 'もし', 'そのあと'],
              answer: 3,
              explanation: {
                vi: 'Bà cụ nói chuyện thân thiện sau khi cuộc gọi kết thúc: そのあと (sau đó).',
                en: 'The kind words came next, after the phone call ended: そのあと.'
              }
            },
            {
              id: 'g3-4',
              prompt: '（４）',
              choices: ['ところです', 'ように して います', 'つもりでした', 'はずでした'],
              answer: 1,
              explanation: {
                vi: '今は cho biết đây là thói quen hiện tại: 音が 出ない ように して います (chú ý để không phát ra tiếng).',
                en: '今は shows a present habit: 音が 出ない ように して います (I make sure it makes no sound).'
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
              titleJa: '（１）　リーさんのつくえの上に、このメモがあります。',
              lines: [
                'リーさん',
                'あしたの{会|かい}{議|ぎ}ですが、時間が{変|か}わりました。１０時からではなくて、午後２時からです。場所は同じです。コピーはわたしがしておきますから、リーさんは{会|かい}{議|ぎ}{室|しつ}の{予|よ}{約|やく}の時間を{変|か}えてください。{部|ぶ}{長|ちょう}には、もう{伝|つた}えてあります。',
                '木村'
              ]
            },
            {
              titleJa: '（２）',
              lines: [
                'わたしは毎朝、会社の一つ前の駅で電車を{降|お}りて、会社まで歩いています。はじめは体のために始めましたが、今は[[ほかの{理|り}{由|ゆう}]]もあります。歩いていると、花がさいていたり、新しい店ができていたりします。電車に{乗|の}っているときはわからなかったことに気がつくのが、とても楽しいのです。'
              ]
            },
            {
              titleJa: '（３）　{図|と}{書|しょ}{館|かん}の入口に、このお知らせがあります。',
              lines: [
                '来週の月曜日から金曜日まで、工事のために{図|と}{書|しょ}{館|かん}は休みです。中に入ることはできません。',
                'その間、本を{返|かえ}す人は、入口の{横|よこ}の{箱|はこ}に入れてください。CDはわれることがありますから、{箱|はこ}に入れないで、工事が終わってから{受|うけ}{付|つけ}へ持ってきてください。',
                'みどり{図|と}{書|しょ}{館|かん}'
              ]
            }
          ],
          questions: [
            {
              id: 'g4-1',
              prompt: '（１）このメモを読んで、リーさんは何をしなければなりませんか。',
              choices: [
                '{会|かい}{議|ぎ}のコピーをする。',
                '{部|ぶ}{長|ちょう}に時間を{伝|つた}える。',
                '{会|かい}{議|ぎ}{室|しつ}の{予|よ}{約|やく}の時間を{変|か}える。',
                '{会|かい}{議|ぎ}の場所を{変|か}える。'
              ],
              answer: 2,
              explanation: {
                vi: 'Kimura lo việc photo và đã báo cho trưởng phòng. Địa điểm không đổi. Việc của Lee là đổi giờ đặt phòng họp.',
                en: 'Kimura does the copies and has already told the manager. The place stays the same. Lee changes the booking time.'
              }
            },
            {
              id: 'g4-2',
              prompt: '（２）[[ほかの{理|り}{由|ゆう}]]は何ですか。',
              choices: [
                '新しいことに気がつくのが楽しいから',
                '歩くと体にいいから',
                '朝の電車がこんでいるから',
                '新しい店で買い物ができるから'
              ],
              answer: 0,
              explanation: {
                vi: 'Sức khỏe là lý do ban đầu. Lý do khác nằm ở câu cuối: thấy vui khi nhận ra những điều mới.',
                en: 'Health was the first reason. The other one is in the last sentence: noticing new things is fun.'
              }
            },
            {
              id: 'g4-3',
              prompt: '（３）工事の間、何ができますか。',
              choices: [
                '{図|と}{書|しょ}{館|かん}の中で本を読むこと',
                '{受|うけ}{付|つけ}でCDを{返|かえ}すこと',
                '{箱|はこ}にCDを入れて{返|かえ}すこと',
                '{箱|はこ}に本を入れて{返|かえ}すこと'
              ],
              answer: 3,
              explanation: {
                vi: 'Trong lúc sửa chữa không vào được thư viện, CD thì phải đợi sửa xong. Chỉ sách mới được bỏ vào thùng.',
                en: 'Nobody can go in, and CDs must wait until the work is over. Only books go in the box.'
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
              titleJa: '{祖|そ}{母|ぼ}のノート',
              lines: [
                'わたしは{去|きょ}{年|ねん}、大学に入って、一人で住みはじめました。はじめは{自|じ}{由|ゆう}でうれしかったです。でも、毎日コンビニのおべんとうばかり食べていたら、体の{具|ぐ}{合|あい}が悪くなってしまいました。',
                '電話で[[そのこと]]を話すと、{祖|そ}{母|ぼ}はとても{心|しん}{配|ぱい}しました。そして、何日かあとで、{祖|そ}{母|ぼ}から大きい{箱|はこ}がとどきました。わたしは食べ物が入っていると思いましたが、中にあったのは、古いなべと{一|いっ}{冊|さつ}のノートでした。ノートには、{祖|そ}{母|ぼ}の料理の作り方が、{絵|え}といっしょに書いてありました。',
                'わたしは料理をしたことがなかったので、{何|なん}{回|かい}も{失|しっ}{敗|ぱい}しました。もうやめようと思ったとき、ノートの{最|さい}{後|ご}のページを見ました。そこには「{失|しっ}{敗|ぱい}してもだいじょうぶ。自分で作ったごはんは、体にも心にもいいですよ」と書いてありました。それを読んで、もう少し{続|つづ}けてみることにしました。',
                '今では、友だちをよんで、いっしょに食べることもあります。来月、家に帰ったら、{今|こん}{度|ど}はわたしが{祖|そ}{母|ぼ}にばんごはんを作ってあげるつもりです。'
              ]
            }
          ],
          questions: [
            {
              id: 'g5-1',
              prompt: '[[そのこと]]は何ですか。',
              choices: [
                '大学に入ったこと',
                '体の{具|ぐ}{合|あい}が悪くなったこと',
                '一人で住みはじめたこと',
                '料理を{失|しっ}{敗|ぱい}したこと'
              ],
              answer: 1,
              explanation: {
                vi: 'その こと chỉ việc ở câu ngay trước: người viết bị ốm người đi. Vì thế người bà mới lo.',
                en: 'そのこと points back to the sentence just before: the writer had become unwell. That is why the grandmother worried.'
              }
            },
            {
              id: 'g5-2',
              prompt: '{祖|そ}{母|ぼ}はどうしてなべとノートを送りましたか。',
              choices: [
                '古いなべがいらなくなったから',
                '「わたし」がなべをほしいと言ったから',
                '「わたし」に自分でごはんを作ってほしかったから',
                '「わたし」に{絵|え}を見てほしかったから'
              ],
              answer: 2,
              explanation: {
                vi: 'Bà lo vì cháu toàn ăn cơm hộp, và trong vở bà viết rằng cơm tự nấu tốt cho cả cơ thể lẫn tinh thần.',
                en: 'She was worried because the writer had become unwell from eating only convenience store lunches, and her notebook says that food you make yourself is good for both body and heart.'
              }
            },
            {
              id: 'g5-3',
              prompt: '「わたし」は来月何をするつもりですか。',
              choices: [
                '{祖|そ}{母|ぼ}に料理を作る。',
                '{祖|そ}{母|ぼ}に料理を教えてもらう。',
                '友だちを家につれて帰る。',
                '{祖|そ}{母|ぼ}に新しいなべを送る。'
              ],
              answer: 0,
              explanation: {
                vi: 'Câu cuối: tháng sau về nhà, người viết sẽ nấu bữa tối cho bà.',
                en: 'The last sentence: next month the writer will cook dinner for the grandmother.'
              }
            }
          ]
        },
        {
          id: 'g6',
          kind: 'infoRetrieval',
          instruction:
            'もんだい６　右のページの「{夏|なつ}の教室」のお知らせを見て、下の質問に答えてください。答えは、' +
            CHOOSE_ONE_READING,
          passages: [
            {
              titleJa: 'みなみ{文|ぶん}{化|か}センター　{夏|なつ}の教室（７月）',
              lines: [
                '・料理：毎週土曜日　１０時～１２時　３０００円（{材|ざい}{料|りょう}のお金が、{別|べつ}に５００円かかります）',
                '・{水|すい}{泳|えい}：毎週木曜日　１９時～２０時　４０００円（{水|みず}{着|ぎ}は自分で{用|よう}{意|い}してください）',
                '・花：毎週水曜日　１８時～１９時　２０００円（花は、うちへ持って帰ることができます）',
                '・ギター：毎週金曜日　１９時～２０時　４０００円（ギターは{貸|か}します）',
                '【{場|ば}{所|しょ}】料理と花とギターはセンターの２{階|かい}、{水|すい}{泳|えい}はとなりのプールです。',
                '【休み】７月２０日から２５日までは、センターが休みですから、教室もありません。',
                '【{申|もう}し{込|こ}み】６月２０日までに、電話か{受|うけ}{付|つけ}で{申|もう}し{込|こ}んでください。{受|うけ}{付|つけ}は９時から２０時までです。どの教室も２０人までで、２０人になったら、{申|もう}し{込|こ}みは終わります。',
                '【学生のみなさんへ】学生は、どの教室も半分の{値|ね}{段|だん}です。学生だとわかるカードを見せていただきますので、電話ではなく、{受|うけ}{付|つけ}で{申|もう}し{込|こ}んでください。'
              ]
            }
          ],
          questions: [
            {
              id: 'g6-1',
              prompt:
                'タンさんは会社員です。月曜日から金曜日まで１８時半まで{働|はたら}いています。木曜日の夜と土曜日は{用|よう}{事|じ}があります。タンさんが行ける教室はどれですか。',
              choices: ['料理', '{水|すい}{泳|えい}', '花', 'ギター'],
              answer: 3,
              explanation: {
                vi: 'Lớp nấu ăn vào thứ bảy, bơi vào tối thứ năm, lớp hoa bắt đầu lúc 18 giờ, trong khi 18 giờ 30 Tan mới hết giờ làm. Lớp guitar vào thứ sáu lúc 19 giờ.',
                en: 'The cooking class is on Saturday, swimming is on Thursday evening, and the flower class starts at 6 p.m., but Tan finishes work at 6:30. The guitar class is on Friday at 7 p.m.'
              }
            },
            {
              id: 'g6-2',
              prompt:
                '大学生のユリさんは{水|すい}{泳|えい}の教室に行きたいです。安い{値|ね}{段|だん}で行きたいとき、どうしますか。',
              choices: [
                '電話で{申|もう}し{込|こ}んで、４０００円{払|はら}う。',
                '電話で{申|もう}し{込|こ}んで、２０００円{払|はら}う。',
                '{受|うけ}{付|つけ}で{申|もう}し{込|こ}んで、２０００円{払|はら}う。',
                '{受|うけ}{付|つけ}で{申|もう}し{込|こ}んで、４０００円{払|はら}う。'
              ],
              answer: 2,
              explanation: {
                vi: 'Sinh viên được giảm một nửa (4.000 còn 2.000 yên), nhưng phải đăng ký tại quầy và cho xem thẻ.',
                en: 'Students pay half (2,000 yen instead of 4,000), but must sign up at the desk and show their student card.'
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
                ja: '{図|と}{書|しょ}{館|かん}で、{男|おとこ}の{人|ひと}と{受|うけ}{付|つけ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は、まず{何|なに}をしますか。',
                translation: {
                  vi: 'Ở thư viện, một người nam và nhân viên quầy đang nói chuyện. Người nam sẽ làm gì trước tiên?',
                  en: 'At a library, a man and the person at the desk are talking. What will the man do first?'
                }
              },
              {
                speakerId: 'm',
                ja: 'すみません、{本|ほん}を{借|か}りたいんですが。'
              },
              {
                speakerId: 'f',
                ja: 'はじめてのかたは、{先|さき}にカードを{作|つく}ります。この{紙|かみ}にお{名|な}{前|まえ}とご{住|じゅう}{所|しょ}を{書|か}いてください。'
              },
              {
                speakerId: 'm',
                ja: 'わかりました。{本|ほん}はそのあとで{選|えら}びます。'
              }
            ],
            scriptQuestion: '{男|おとこ}の{人|ひと}は、まず{何|なに}をしますか。',
            scriptQuestionTranslation: {
              vi: 'Người nam sẽ làm gì trước tiên?',
              en: 'What will the man do first?'
            },
            choices: [
              'かみに {名|な}{前|まえ}を {書|か}く',
              '{本|ほん}を えらぶ',
              '{本|ほん}を かえす',
              '{電|でん}{話|わ}を かける'
            ],
            answer: 0,
            explanation: {
              vi: 'Phải làm thẻ trước nên người nam điền giấy. Chọn sách là việc sau đó.',
              en: 'He needs a card first, so he fills in the form. Choosing the books comes after that.'
            }
          },
          questions: [
            {
              id: 'l1-1',
              script: [
                {
                  ja: '{学|がっ}{校|こう}で、{先|せん}{生|せい}が{話|はな}しています。{学|がく}{生|せい}は、あした{何|なに}を{持|も}っていきますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'あしたはみんなで{山|やま}に{登|のぼ}ります。{山|やま}の{上|うえ}には{店|みせ}がありませんから、{飲|の}み{物|もの}を{忘|わす}れないでください。お{弁|べん}{当|とう}は{学|がっ}{校|こう}で{用|よう}{意|い}しますから、{持|も}ってこなくてもいいです。'
                },
                {
                  speakerId: 'f',
                  ja: '{天|てん}{気|き}{予|よ}{報|ほう}では、あしたは{晴|は}れるそうですから、かさはいりません。でも、{山|やま}の{上|うえ}は{町|まち}より{寒|さむ}いので、コートを{持|も}ってきてください。{朝|あさ}は８{時|じ}に{学|がっ}{校|こう}の{前|まえ}に{集|あつ}まってください。'
                }
              ],
              scriptQuestion: '{学|がく}{生|せい}は、あした{何|なに}を{持|も}っていきますか。',
              choices: [
                '{飲|の}みものと かさ',
                '{飲|の}みものと コート',
                'おべんとうと コート',
                'おべんとうと かさ'
              ],
              choicePictures: [
                {
                  kind: 'items',
                  items: ['drink', 'umbrella']
                },
                {
                  kind: 'items',
                  items: ['drink', 'coat']
                },
                {
                  kind: 'items',
                  items: ['bento', 'coat']
                },
                {
                  kind: 'items',
                  items: ['bento', 'umbrella']
                }
              ],
              answer: 1,
              explanation: {
                vi: 'Cơm hộp do trường chuẩn bị, còn ô thì không cần. Học sinh mang đồ uống và áo khoác.',
                en: 'The school prepares the lunches and no umbrella is needed. They bring a drink and a coat.'
              }
            },
            {
              id: 'l1-2',
              script: [
                {
                  ja: '{家|いえ}で、{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{二人|ふたり}は、お{客|きゃく}さんにはじめに{何|なに}を{出|だ}しますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'もうすぐ{山|やま}{田|だ}さんたちが{来|く}るね。{飲|の}み{物|もの}はビールでいい？'
                },
                {
                  speakerId: 'm',
                  ja: '{山|やま}{田|だ}さんは{車|くるま}で{来|く}るから、ビールはだめだよ。お{茶|ちゃ}にしよう。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうだね。{子|こ}どもも{来|く}るから、ジュースも{出|だ}そうか。'
                },
                {
                  speakerId: 'm',
                  ja: 'うん。ジュースは{冷|れい}{蔵|ぞう}{庫|こ}に{入|はい}っているよ。{果|くだ}{物|もの}はどうする？'
                },
                {
                  speakerId: 'f',
                  ja: 'それは{食|しょく}{事|じ}のあとで{出|だ}すつもり。ケーキもあるから、いっしょに{出|だ}そう。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかった。じゃあ、{先|さき}に{飲|の}み{物|もの}だけ{出|だ}そう。'
                }
              ],
              scriptQuestion:
                '{二人|ふたり}は、お{客|きゃく}さんにはじめに{何|なに}を{出|だ}しますか。',
              choices: [
                'ジュースと ビール',
                'ジュースと くだもの',
                'ジュースと おちゃ',
                'ビールと おちゃ'
              ],
              choicePictures: [
                {
                  kind: 'items',
                  items: ['juice', 'beer']
                },
                {
                  kind: 'items',
                  items: ['juice', 'fruit']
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
              answer: 2,
              explanation: {
                vi: 'Yamada lái xe đến nên không mời bia. Trà cho người lớn và nước ép cho trẻ em được mời trước, còn trái cây để sau bữa ăn.',
                en: 'Yamada is driving, so no beer. Tea for the adults and juice for the child come first, and the fruit after the meal.'
              }
            },
            {
              id: 'l1-3',
              script: [
                {
                  ja: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{二人|ふたり}は、あした{何|なん}{時|じ}に{家|いえ}を{出|で}ますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'あしたの{新|しん}{幹|かん}{線|せん}は８{時|じ}だよね。{駅|えき}まで３０{分|ぷん}だから、７{時|じ}２０{分|ぷん}に{出|で}れば{間|ま}に{合|あ}うね。'
                },
                {
                  speakerId: 'f',
                  ja: 'でも、{駅|えき}でお{弁|べん}{当|とう}を{買|か}いたいし、{道|みち}が{込|こ}むかもしれないよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうか。じゃあ、もう{少|すこ}し{早|はや}く{出|で}よう。'
                },
                {
                  speakerId: 'f',
                  ja: '３０{分|ぷん}{早|はや}く{出|で}たほうがいいかな。'
                },
                {
                  speakerId: 'm',
                  ja: 'そんなに{早|はや}くなくてもいいよ。２０{分|ぷん}{早|はや}ければ、だいじょうぶ。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうだね。じゃあ、そうしよう。'
                }
              ],
              scriptQuestion: '{二人|ふたり}は、あした{何|なん}{時|じ}に{家|いえ}を{出|で}ますか。',
              choices: [
                '６{時|じ}５０{分|ぷん}',
                '７{時|じ}',
                '７{時|じ}２０{分|ぷん}',
                '８{時|じ}'
              ],
              choicePictures: [
                {
                  kind: 'clock',
                  hour: 6,
                  minute: 50
                },
                {
                  kind: 'clock',
                  hour: 7,
                  minute: 0
                },
                {
                  kind: 'clock',
                  hour: 7,
                  minute: 20
                },
                {
                  kind: 'clock',
                  hour: 8,
                  minute: 0
                }
              ],
              answer: 1,
              explanation: {
                vi: 'Lúc đầu định đi lúc 7 giờ 20. Đi sớm hơn 30 phút (6 giờ 50) thì không cần, nên hai người đi sớm hơn 20 phút: 7 giờ. 8 giờ là giờ tàu chạy.',
                en: 'The first idea was 7:20. Leaving 30 minutes earlier (6:50) is too early, so they leave 20 minutes earlier: 7:00. The train is at 8:00.'
              }
            },
            {
              id: 'l1-4',
              script: [
                {
                  ja: '{会|かい}{社|しゃ}で、{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は、このあとまず{何|なに}をしますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません、この{手|て}{紙|がみ}を{郵|ゆう}{便|びん}{局|きょく}で{出|だ}してきてもらえますか。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい。{切|きっ}{手|て}も{買|か}いましょうか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、{切|きっ}{手|て}はもうはってあります。あ、{出|だ}す{前|まえ}に、{住|じゅう}{所|しょ}が{正|ただ}しいかどうか、{見|み}てください。'
                },
                {
                  speakerId: 'm',
                  ja: 'わかりました。{会|かい}{議|ぎ}で{使|つか}うコピーは、どうしましょうか。'
                },
                {
                  speakerId: 'f',
                  ja: 'それは{田|た}{中|なか}さんがしてくれましたから、だいじょうぶです。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。じゃあ、{住|じゅう}{所|しょ}を{見|み}てから、{郵|ゆう}{便|びん}{局|きょく}へ{行|い}ってきます。'
                }
              ],
              scriptQuestion: '{男|おとこ}の{人|ひと}は、このあとまず{何|なに}をしますか。',
              choices: [
                'コピーを する',
                'きってを {買|か}う',
                'ゆうびんきょくへ {行|い}く',
                'じゅうしょを {見|み}る'
              ],
              answer: 3,
              explanation: {
                vi: 'Tem đã dán rồi, còn bản sao thì Tanaka đã làm. Người nam xem lại địa chỉ trước, sau đó mới ra bưu điện.',
                en: 'The stamps are already on, and Tanaka has made the copies. He checks the address first and only then goes to the post office.'
              }
            },
            {
              id: 'l1-5',
              script: [
                {
                  ja: '{病|びょう}{院|いん}で、{医|い}{者|しゃ}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、きょうから{薬|くすり}をどのように{飲|の}みますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{薬|くすり}を{二|ふた}つ{出|だ}します。{白|しろ}い{薬|くすり}は、{朝|あさ}と{晩|ばん}、ごはんのあとに{飲|の}んでください。'
                },
                {
                  speakerId: 'f',
                  ja: '{昼|ひる}は{飲|の}まなくてもいいですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ええ、{昼|ひる}はいりません。{赤|あか}い{薬|くすり}は、{熱|ねつ}が{高|たか}いときだけ{飲|の}んでください。'
                },
                {
                  speakerId: 'f',
                  ja: '{今|いま}は{熱|ねつ}がありませんから、{赤|あか}いのは{飲|の}まなくてもいいですね。'
                },
                {
                  speakerId: 'm',
                  ja: 'はい、そうです。{白|しろ}い{薬|くすり}は、{元|げん}{気|き}になっても、{全|ぜん}{部|ぶ}なくなるまで{飲|の}んでください。'
                },
                {
                  speakerId: 'f',
                  ja: 'わかりました。お{酒|さけ}は{飲|の}んでもいいですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、{薬|くすり}を{飲|の}んでいるあいだは、やめてください。'
                }
              ],
              scriptQuestion:
                '{女|おんな}の{人|ひと}は、きょうから{薬|くすり}をどのように{飲|の}みますか。',
              choices: [
                '{白|しろ}い くすりを １{日|にち}に ２{回|かい}',
                '{白|しろ}い くすりを １{日|にち}に ３{回|かい}',
                'あかい くすりを １{日|にち}に ２{回|かい}',
                '{白|しろ}い くすりと あかい くすりを １{日|にち}に ２{回|かい}'
              ],
              answer: 0,
              explanation: {
                vi: 'Thuốc trắng uống sáng và tối, tức là ngày 2 lần. Thuốc đỏ chỉ uống khi sốt cao, mà bây giờ người nữ không sốt.',
                en: 'The white medicine is for morning and evening, twice a day. The red one is only for a high fever, which she does not have.'
              }
            },
            {
              id: 'l1-6',
              script: [
                {
                  ja: '{男|おとこ}の{学|がく}{生|せい}と{女|おんな}の{学|がく}{生|せい}が{話|はな}しています。{男|おとこ}の{学|がく}{生|せい}は、パーティーに{何|なに}を{持|も}っていきますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{土|ど}{曜|よう}{日|び}のパーティー、{何|なに}か{持|も}っていくよ。ケーキはどう？'
                },
                {
                  speakerId: 'f',
                  ja: 'ありがとう。でも、ケーキはリーさんが{作|つく}ってくれるの。{飲|の}み{物|もの}も、もう{買|か}ってあるし。'
                },
                {
                  speakerId: 'm',
                  ja: 'じゃあ、{果|くだ}{物|もの}は？{駅|えき}の{前|まえ}の{店|みせ}で{安|やす}く{売|う}っていたよ。'
                },
                {
                  speakerId: 'f',
                  ja: '{果|くだ}{物|もの}は{田|た}{中|なか}さんが{持|も}ってきてくれるから、だいじょうぶ。それより、お{皿|さら}が{足|た}りないんだ。{持|も}ってきてもらえる？'
                },
                {
                  speakerId: 'm',
                  ja: 'わかった。うちにあるのを{持|も}っていくよ。なんまいぐらいいる？'
                },
                {
                  speakerId: 'f',
                  ja: '１０まいあれば、だいじょうぶ。'
                }
              ],
              scriptQuestion:
                '{男|おとこ}の{学|がく}{生|せい}は、パーティーに{何|なに}を{持|も}っていきますか。',
              choices: ['ケーキ', '{飲|の}みもの', 'おさら', 'くだもの'],
              choicePictures: [
                {
                  kind: 'cake',
                  size: 'big',
                  top: 'fruit'
                },
                {
                  kind: 'items',
                  items: ['drink']
                },
                {
                  kind: 'items',
                  items: ['plate']
                },
                {
                  kind: 'items',
                  items: ['fruit']
                }
              ],
              answer: 2,
              explanation: {
                vi: 'Lee làm bánh, đồ uống và trái cây đã có rồi. Chỉ thiếu đĩa nên người nam mang đĩa.',
                en: 'Lee makes the cake, and drinks and fruit are taken care of. There are not enough plates, so he brings those.'
              }
            },
            {
              id: 'l1-7',
              script: [
                {
                  ja: '{日|に}{本|ほん}{語|ご}の{教|きょう}{室|しつ}で、{先|せん}{生|せい}が{話|はな}しています。{学|がく}{生|せい}は、{月|げつ}{曜|よう}{日|び}までに{何|なに}をしなければなりませんか。'
                },
                {
                  speakerId: 'm',
                  ja: 'きょうの{授|じゅ}{業|ぎょう}はこれで{終|お}わりです。{漢|かん}{字|じ}のテストは{月|げつ}{曜|よう}{日|び}の{予|よ}{定|てい}でしたが、{水|すい}{曜|よう}{日|び}にします。{作|さく}{文|ぶん}は{来|らい}{週|しゅう}、{教|きょう}{室|しつ}で{書|か}きますから、うちで{書|か}いてこなくてもいいです。'
                },
                {
                  speakerId: 'm',
                  ja: '{月|げつ}{曜|よう}{日|び}は{新|あたら}しいところを{勉|べん}{強|きょう}しますから、{教|きょう}{科|か}{書|しょ}の３０ページを{読|よ}んでおいてください。CDは{授|じゅ}{業|ぎょう}で{聞|き}きますから、まだ{聞|き}かなくてもいいです。わからないことばがあったら、{授|じゅ}{業|ぎょう}のときに{質|しつ}{問|もん}してください。'
                }
              ],
              scriptQuestion:
                '{学|がく}{生|せい}は、{月|げつ}{曜|よう}{日|び}までに{何|なに}をしなければなりませんか。',
              choices: [
                'かんじを おぼえる',
                'さくぶんを {書|か}く',
                'CDを {聞|き}く',
                'きょうかしょを {読|よ}む'
              ],
              answer: 3,
              explanation: {
                vi: 'Bài kiểm tra kanji vào thứ tư, bài văn và CD thì làm trên lớp. Trước thứ hai phải đọc sẵn trang 30.',
                en: 'The kanji test is on Wednesday, and the essay and the CD are done in class. Page 30 must be read before Monday.'
              }
            },
            {
              id: 'l1-8',
              script: [
                {
                  ja: 'ホテルで、{女|おんな}の{人|ひと}とホテルの{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、なにで{空|くう}{港|こう}へ{行|い}きますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません、{空|くう}{港|こう}へは{電|でん}{車|しゃ}で{行|い}くのが{一|いち}{番|ばん}{早|はや}いですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いつもはそうですが、{今|いま}、{事|じ}{故|こ}で{電|でん}{車|しゃ}が{止|と}まっています。{地|ち}{下|か}{鉄|てつ}なら{動|うご}いていますよ。'
                },
                {
                  speakerId: 'f',
                  ja: '{地|ち}{下|か}{鉄|てつ}は{時|じ}{間|かん}がかかりますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{電|でん}{車|しゃ}より２０{分|ぷん}ぐらい{長|なが}くかかります。'
                },
                {
                  speakerId: 'f',
                  ja: 'そうですか。じゃあ、バスかタクシーはどうですか。'
                },
                {
                  speakerId: 'm',
                  ja: '{今|いま}の{時|じ}{間|かん}は{道|みち}が{込|こ}んでいますから、もっと{時|じ}{間|かん}がかかると{思|おも}います。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、{地|ち}{下|か}{鉄|てつ}にします。'
                }
              ],
              scriptQuestion:
                '{女|おんな}の{人|ひと}は、なにで{空|くう}{港|こう}へ{行|い}きますか。',
              choices: ['タクシー', '{電|でん}{車|しゃ}', 'バス', 'ちかてつ'],
              answer: 3,
              explanation: {
                vi: 'Tàu điện dừng vì tai nạn, đường thì đông nên xe buýt và taxi còn lâu hơn. Người nữ đi tàu điện ngầm, dù chậm hơn tàu điện.',
                en: 'The train has stopped because of an accident, and the roads are crowded, so a bus or taxi takes even longer. She takes the subway, though it is slower than the train.'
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
                ja: '{女|おんな}の{学|がく}{生|せい}と{男|おとこ}の{学|がく}{生|せい}が{話|はな}しています。{男|おとこ}の{学|がく}{生|せい}は、どうしてきのう{学|がっ}{校|こう}を{休|やす}みましたか。',
                translation: {
                  vi: 'Một học sinh nữ và một học sinh nam đang nói chuyện. Vì sao hôm qua học sinh nam nghỉ học?',
                  en: 'A female student and a male student are talking. Why was the male student absent from school yesterday?'
                }
              },
              {
                speakerId: 'f',
                ja: 'きのう、{休|やす}みだったね。かぜ？'
              },
              {
                speakerId: 'm',
                ja: 'ううん。{国|くに}から{母|はは}が{来|き}たから、{空|くう}{港|こう}まで{迎|むか}えに{行|い}ったんだ。'
              },
              {
                speakerId: 'f',
                ja: 'そうなんだ。よかったね。'
              }
            ],
            scriptQuestion:
              '{男|おとこ}の{学|がく}{生|せい}は、どうしてきのう{学|がっ}{校|こう}を{休|やす}みましたか。',
            scriptQuestionTranslation: {
              vi: 'Vì sao hôm qua học sinh nam nghỉ học?',
              en: 'Why was the male student absent from school yesterday?'
            },
            choices: [
              'かぜを ひいたから',
              '{母|はは}を むかえに {行|い}ったから',
              '{国|くに}へ かえったから',
              'りょこうに {行|い}ったから'
            ],
            answer: 1,
            explanation: {
              vi: 'Học sinh nam không bị ốm. Mẹ từ quê sang nên bạn ấy ra sân bay đón.',
              en: 'He was not ill. His mother came from their country and he went to meet her at the airport.'
            }
          },
          questions: [
            {
              id: 'l2-1',
              script: [
                {
                  ja: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、どうしてアルバイトをやめますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{来|らい}{月|げつ}、アルバイトをやめるそうですね。{仕|し}{事|ごと}が{大|たい}{変|へん}なんですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、{仕|し}{事|ごと}は{楽|たの}しいですし、{店|みせ}の{人|ひと}もみんな{親|しん}{切|せつ}です。'
                },
                {
                  speakerId: 'm',
                  ja: 'じゃあ、{勉|べん}{強|きょう}が{忙|いそが}しくなるんですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、{勉|べん}{強|きょう}はだいじょうぶです。{店|みせ}が{遠|とお}い{町|まち}に{移|うつ}るんです。{電|でん}{車|しゃ}で２{時|じ}{間|かん}もかかるので、{残|ざん}{念|ねん}ですが、{通|かよ}えません。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。２{時|じ}{間|かん}はちょっと{大|たい}{変|へん}ですね。'
                }
              ],
              scriptQuestion: '{女|おんな}の{人|ひと}は、どうしてアルバイトをやめますか。',
              choices: [
                'みせが とおくなるから',
                'しごとが たいへんだから',
                'みせの {人|ひと}が しんせつじゃ ないから',
                'べんきょうが いそがしいから'
              ],
              answer: 0,
              explanation: {
                vi: 'Cửa hàng chuyển đến thị trấn cách 2 tiếng đi tàu. Công việc thì vui, mọi người tử tế, việc học cũng không vướng gì.',
                en: 'The shop is moving to a town two hours away. The work is fun, the people are kind, and her studies are no problem.'
              }
            },
            {
              id: 'l2-2',
              script: [
                {
                  ja: '{大|だい}{学|がく}で、{男|おとこ}の{学|がく}{生|せい}と{女|おんな}の{先|せん}{生|せい}が{話|はな}しています。{男|おとこ}の{学|がく}{生|せい}は、いつ{先|せん}{生|せい}に{会|あ}いますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{先|せん}{生|せい}、{作|さく}{文|ぶん}を{見|み}ていただきたいんですが、あしたお{時|じ}{間|かん}はありますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'すみません。あしたは{出|しゅっ}{張|ちょう}なんです。{木|もく}{曜|よう}{日|び}の{午|ご}{前|ぜん}はどうですか。'
                },
                {
                  speakerId: 'm',
                  ja: '{木|もく}{曜|よう}{日|び}も{金|きん}{曜|よう}{日|び}もアルバイトがあるんです。{土|ど}{曜|よう}{日|び}はいらっしゃいますか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。{土|ど}{曜|よう}{日|び}なら、１１{時|じ}に{研|けん}{究|きゅう}{室|しつ}にいますよ。'
                },
                {
                  speakerId: 'm',
                  ja: 'ありがとうございます。じゃあ、その{時|じ}{間|かん}に{伺|うかが}います。'
                }
              ],
              scriptQuestion:
                '{男|おとこ}の{学|がく}{生|せい}は、いつ{先|せん}{生|せい}に{会|あ}いますか。',
              choices: ['あした', 'もくようび', 'きんようび', 'どようび'],
              answer: 3,
              explanation: {
                vi: 'Ngày mai cô giáo đi công tác, thứ năm và thứ sáu thì người nam đi làm thêm. Cuối cùng hẹn thứ bảy lúc 11 giờ.',
                en: 'The teacher is on a business trip tomorrow, and the man works part-time on Thursday and Friday. In the end they agree on Saturday at 11.'
              }
            },
            {
              id: 'l2-3',
              script: [
                {
                  ja: '{女|おんな}の{学|がく}{生|せい}と{男|おとこ}の{学|がく}{生|せい}が{話|はな}しています。{女|おんな}の{学|がく}{生|せい}は、{新|あたら}しい{先|せん}{生|せい}のどんなところがいいと{言|い}っていますか。'
                },
                {
                  speakerId: 'm',
                  ja: '{英|えい}{語|ご}の{新|あたら}しい{先|せん}{生|せい}、どう？{話|はなし}がおもしろいって{聞|き}いたけど。'
                },
                {
                  speakerId: 'f',
                  ja: 'うーん、{話|はなし}は{普|ふ}{通|つう}かな。{前|まえ}の{先|せん}{生|せい}のほうがおもしろかった。'
                },
                {
                  speakerId: 'm',
                  ja: 'ふうん。{宿|しゅく}{題|だい}は{少|すく}ないの？'
                },
                {
                  speakerId: 'f',
                  ja: 'ううん、{毎|まい}{日|にち}たくさん{出|で}るよ。{授|じゅ}{業|ぎょう}{中|ちゅう}も{厳|きび}しいし。'
                },
                {
                  speakerId: 'm',
                  ja: 'へえ、{大|たい}{変|へん}だね。'
                },
                {
                  speakerId: 'f',
                  ja: 'でもね、{質|しつ}{問|もん}すると、わかるまで{丁|てい}{寧|ねい}に{教|おし}えてくれるの。そこがいいと{思|おも}う。'
                }
              ],
              scriptQuestion:
                '{女|おんな}の{学|がく}{生|せい}は、{新|あたら}しい{先|せん}{生|せい}のどんなところがいいと{言|い}っていますか。',
              choices: [
                '{話|はなし}が おもしろい ところ',
                'しゅくだいが {少|すく}ない ところ',
                'きびしくない ところ',
                'しつもんに ていねいに こたえる ところ'
              ],
              answer: 3,
              explanation: {
                vi: 'Cách nói chuyện thì bình thường, bài tập lại nhiều. Điều học sinh nữ thích là hỏi gì cũng được giải thích cẩn thận.',
                en: 'The way the teacher talks is nothing special, and there is a lot of homework. What she likes is the careful answers to questions.'
              }
            },
            {
              id: 'l2-4',
              script: [
                {
                  ja: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、だれに{時計|とけい}をもらいましたか。'
                },
                {
                  speakerId: 'm',
                  ja: 'すてきな{時計|とけい}ですね。ご{主|しゅ}{人|じん}のプレゼントですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ。{主|しゅ}{人|じん}にはこのかばんをもらいました。{時計|とけい}は、{大|だい}{学|がく}に{入|はい}ったとき、{父|ちち}がくれたんです。'
                },
                {
                  speakerId: 'm',
                  ja: 'そうですか。お{母|かあ}さんも{何|なに}かくださったんですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。{母|はは}はコートを{買|か}ってくれました。'
                },
                {
                  speakerId: 'm',
                  ja: 'じゃあ、その{時計|とけい}、もう{長|なが}く{使|つか}っているんですね。'
                },
                {
                  speakerId: 'f',
                  ja: 'ええ。{兄|あに}も{同|おな}じのを{持|も}っているんですよ。'
                }
              ],
              scriptQuestion: '{女|おんな}の{人|ひと}は、だれに{時計|とけい}をもらいましたか。',
              choices: ['ごしゅじん', 'おとうさん', 'おかあさん', 'おにいさん'],
              answer: 1,
              explanation: {
                vi: 'Bố tặng đồng hồ khi người nữ vào đại học. Chồng tặng túi, mẹ mua áo khoác, còn anh trai chỉ có chiếc đồng hồ giống như vậy.',
                en: 'Her father gave her the watch when she entered university. The bag is from her husband and the coat from her mother, and her brother just has the same watch.'
              }
            },
            {
              id: 'l2-5',
              script: [
                {
                  ja: 'スーパーで{案|あん}{内|ない}を{聞|き}いています。{今日|きょう}の{夜|よる}７{時|じ}から、{何|なに}が{安|やす}くなりますか。'
                },
                {
                  speakerId: 'f',
                  ja: '{今日|きょう}もみどりスーパーをご{利|り}{用|よう}くださいまして、ありがとうございます。{今|いま}、{魚|さかな}がお{安|やす}くなっています。{魚|さかな}は６{時|じ}までですから、お{急|いそ}ぎください。'
                },
                {
                  speakerId: 'f',
                  ja: 'それから、{夜|よる}７{時|じ}からは、パンが{全|ぜん}{部|ぶ}{半|はん}{分|ぶん}の{値|ね}{段|だん}になります。{肉|にく}と{野|や}{菜|さい}は、あしたの{朝|あさ}１０{時|じ}から{安|やす}くなります。あしたの{夜|よる}は、{店|みせ}が８{時|じ}に{閉|し}まりますので、ご{注|ちゅう}{意|い}ください。'
                }
              ],
              scriptQuestion:
                '{今日|きょう}の{夜|よる}７{時|じ}から、{何|なに}が{安|やす}くなりますか。',
              choices: ['パン', 'にく', 'やさい', 'さかな'],
              answer: 0,
              explanation: {
                vi: 'Cá đang giảm giá, đến 6 giờ là hết. Thịt và rau giảm từ sáng mai. Từ 7 giờ tối nay là bánh mì.',
                en: 'Fish is cheap now, until 6. Meat and vegetables are cheap from tomorrow morning. From 7 this evening it is the bread.'
              }
            },
            {
              id: 'l2-6',
              script: [
                {
                  ja: '{会|かい}{社|しゃ}で、{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、{日|にち}{曜|よう}{日|び}に{何|なに}をしましたか。'
                },
                {
                  speakerId: 'm',
                  ja: '{日|にち}{曜|よう}{日|び}はテニスをしましたか。'
                },
                {
                  speakerId: 'f',
                  ja: 'その{予|よ}{定|てい}だったんですが、できませんでした。{姉|あね}が{急|きゅう}に{仕|し}{事|ごと}に{行|い}くことになったんです。'
                },
                {
                  speakerId: 'm',
                  ja: 'お{姉|ねえ}さんの{仕|し}{事|ごと}を{手|て}{伝|つだ}ったんですか。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ。{姉|あね}の{子|こ}どもがまだ{小|ちい}さいので、{一|いち}{日|にち}うちで{世|せ}{話|わ}をしていました。'
                },
                {
                  speakerId: 'm',
                  ja: 'それは{大|たい}{変|へん}でしたね。'
                },
                {
                  speakerId: 'f',
                  ja: 'いいえ、{楽|たの}しかったですよ。{木|き}{村|むら}さんは？'
                },
                {
                  speakerId: 'm',
                  ja: 'わたしは{家|いえ}でそうじをしたり、{映|えい}{画|が}を{見|み}たりしていました。'
                }
              ],
              scriptQuestion:
                '{女|おんな}の{人|ひと}は、{日|にち}{曜|よう}{日|び}に{何|なに}をしましたか。',
              choices: [
                'テニスを した',
                'しごとに {行|い}った',
                '{子|こ}どもの せわを した',
                'えいがを {見|み}た'
              ],
              answer: 2,
              explanation: {
                vi: 'Người nữ định chơi tennis, nhưng chị gái đột xuất phải đi làm nên cô trông con giúp chị. Người xem phim là người nam.',
                en: "She planned to play tennis, but her sister suddenly had to go to work, so she looked after her sister's child. It was the man who watched a film."
              }
            },
            {
              id: 'l2-7',
              script: [
                {
                  ja: '{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は、どうして{車|くるま}を{買|か}いませんか。'
                },
                {
                  speakerId: 'f',
                  ja: '{運|うん}{転|てん}ができるのに、どうして{車|くるま}を{買|か}わないんですか。{高|たか}いからですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'いいえ、お{金|かね}はあるんです。'
                },
                {
                  speakerId: 'f',
                  ja: 'じゃあ、ほしい{車|くるま}がないんですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'ほしいのはあるんですが、{家|いえ}の{近|ちか}くに、{車|くるま}を{止|と}める{場|ば}{所|しょ}がないんです。'
                },
                {
                  speakerId: 'f',
                  ja: '{駅|えき}の{前|まえ}に{止|と}めたらどうですか。'
                },
                {
                  speakerId: 'm',
                  ja: 'あそこは{家|いえ}から{遠|とお}いので、{不|ふ}{便|べん}なんです。{近|ちか}くにあれば、すぐに{買|か}うんですけどね。'
                }
              ],
              scriptQuestion: '{男|おとこ}の{人|ひと}は、どうして{車|くるま}を{買|か}いませんか。',
              choices: [
                'お{金|かね}が ないから',
                '{車|くるま}を とめる ばしょが ないから',
                'うんてんが できないから',
                'ほしい {車|くるま}が ないから'
              ],
              answer: 1,
              explanation: {
                vi: 'Người nam biết lái, có tiền và đã có xe muốn mua, nhưng gần nhà không có chỗ đỗ.',
                en: 'He can drive, has the money and knows which car he wants, but there is nowhere near his home to park it.'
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
            situation: '{部|へ}{屋|や}が{暑|あつ}いので、{窓|まど}を{開|あ}けたいです。',
            situationPicture: 'askWindow',
            script: [
              {
                ja: '{部|へ}{屋|や}が{暑|あつ}いので、{窓|まど}を{開|あ}けたいです。なんと{言|い}いますか。',
                translation: {
                  vi: 'Phòng nóng nên bạn muốn mở cửa sổ. Bạn nói gì?',
                  en: 'The room is hot and you want to open the window. What do you say?'
                }
              }
            ],
            spokenChoices: [
              '{窓|まど}を{開|あ}けてもいいですか。',
              '{窓|まど}があいていますか。',
              '{窓|まど}を{開|あ}けたことがありますか。'
            ],
            answer: 0,
            explanation: {
              vi: 'V-ても いいですか dùng để xin phép. Hai câu còn lại hỏi cửa sổ có đang mở không và đã từng mở cửa sổ chưa.',
              en: 'V-ても いいですか asks for permission. The others ask whether the window is open and whether someone has ever opened it.'
            }
          },
          questions: [
            {
              id: 'l3-1',
              situation:
                '{具|ぐ}{合|あい}が{悪|わる}いので、{仕|し}{事|ごと}の{途|と}{中|ちゅう}で{帰|かえ}りたいです。',
              situationPicture: 'leaveEarly',
              script: [
                {
                  ja: '{具|ぐ}{合|あい}が{悪|わる}いので、{早|はや}く{家|いえ}に{帰|かえ}りたいです。{部|ぶ}{長|ちょう}になんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                '{早|はや}く{帰|かえ}っていただけませんか。',
                '{早|はや}く{帰|かえ}らせていただけませんか。',
                '{早|はや}く{帰|かえ}ったほうがいいですよ。'
              ],
              answer: 1,
              explanation: {
                vi: 'V-(さ)せて いただけませんか là xin phép cho mình được làm. Nói 帰って いただけませんか thì thành nhờ trưởng phòng đi về.',
                en: 'V-(さ)せて いただけませんか asks to be allowed to do something yourself. 帰って いただけませんか would ask the manager to go home.'
              }
            },
            {
              id: 'l3-2',
              situation: 'コピーの{機|き}{械|かい}の{使|つか}い{方|かた}がわかりません。',
              situationPicture: 'copyMachine',
              script: [
                {
                  ja: 'コピーの{機|き}{械|かい}の{使|つか}い{方|かた}がわかりません。{近|ちか}くの{人|ひと}になんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                '{使|つか}い{方|かた}を{教|おし}えていただけませんか。',
                '{使|つか}い{方|かた}を{教|おし}えましょうか。',
                '{使|つか}い{方|かた}を{教|おし}えてあげます。'
              ],
              answer: 0,
              explanation: {
                vi: 'Bạn cần người khác chỉ nên dùng 教えて いただけませんか. Hai câu còn lại là đề nghị mình dạy cho người khác.',
                en: 'You need help, so 教えて いただけませんか. The other two offer to teach someone else.'
              }
            },
            {
              id: 'l3-3',
              situation:
                '{前|まえ}を{歩|ある}いている{人|ひと}の{財|さい}{布|ふ}が{落|お}ちました。',
              situationPicture: 'droppedWallet',
              script: [
                {
                  ja: '{前|まえ}を{歩|ある}いている{人|ひと}の{財|さい}{布|ふ}が{落|お}ちました。なんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                'あの、{財|さい}{布|ふ}をなくしました。',
                'あの、{財|さい}{布|ふ}を{拾|ひろ}ってください。',
                'あの、{財|さい}{布|ふ}が{落|お}ちましたよ。'
              ],
              answer: 2,
              explanation: {
                vi: '落ちましたよ là báo cho người kia biết ví bị rơi. なくしました là nói mình làm mất ví của mình.',
                en: '落ちましたよ tells the person what just happened. なくしました would mean you lost your own.'
              }
            },
            {
              id: 'l3-4',
              situation: 'ここは{写|しゃ}{真|しん}を{撮|と}ってはいけないところです。',
              situationPicture: 'noPhotos',
              script: [
                {
                  ja: 'ここでは{写|しゃ}{真|しん}を{撮|と}ってはいけません。お{客|きゃく}さんになんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                '{写|しゃ}{真|しん}を{撮|と}らなくてもいいですか。',
                '{写|しゃ}{真|しん}を{撮|と}らないでいただけませんか。',
                '{写|しゃ}{真|しん}を{撮|と}っていただけませんか。'
              ],
              answer: 1,
              explanation: {
                vi: 'V-ないで いただけませんか là lịch sự nhờ ai đừng làm. 撮って いただけませんか lại là nhờ chụp ảnh giúp.',
                en: 'V-ないで いただけませんか politely asks someone not to do something. 撮って いただけませんか asks them to take a photo.'
              }
            },
            {
              id: 'l3-5',
              situation: '{先|せん}{生|せい}が{重|おも}そうな{本|ほん}を{持|も}っています。',
              situationPicture: 'carryBooks',
              script: [
                {
                  ja: '{先|せん}{生|せい}が{重|おも}そうな{本|ほん}を{持|も}っています。{手|て}{伝|つだ}いたいです。なんと{言|い}いますか。'
                }
              ],
              spokenChoices: [
                '{先|せん}{生|せい}、{持|も}ってくださいませんか。',
                '{先|せん}{生|せい}、お{持|も}ちになりますか。',
                '{先|せん}{生|せい}、お{持|も}ちします。'
              ],
              answer: 2,
              explanation: {
                vi: 'お持ちします là khiêm nhường ngữ: để em mang. お持ちに なります là nói việc thầy cô mang.',
                en: 'お持ちします is humble: I will carry them. お持ちに なります is about the teacher carrying them.'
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
                speakerId: 'f',
                ja: '{昼|ひる}ごはん、もう{食|た}べた？'
              }
            ],
            spokenChoices: [
              'ううん、まだ{食|た}べていない。',
              'うん、これから{食|た}べる。',
              'じゃあ、いただきます。'
            ],
            answer: 0,
            explanation: {
              vi: 'もう … た？ hỏi đã làm chưa. Chưa thì đáp まだ 食べて いない.',
              en: 'もう … た？ asks whether it is done. Not yet: まだ 食べて いない.'
            }
          },
          questions: [
            {
              id: 'l4-1',
              script: [
                {
                  speakerId: 'f',
                  ja: 'この{本|ほん}、{借|か}りてもいいですか。'
                }
              ],
              spokenChoices: [
                'ええ、{来|らい}{週|しゅう}までに{返|かえ}してくださいね。',
                'はい、もう{借|か}りました。',
                'いいえ、{返|かえ}しませんでした。'
              ],
              answer: 0,
              explanation: {
                vi: 'Người nữ xin mượn sách. Câu đáp đồng ý và nói khi nào phải trả.',
                en: 'She asks to borrow the book. The answer allows it and says when to return it.'
              }
            },
            {
              id: 'l4-2',
              script: [
                {
                  speakerId: 'm',
                  ja: '{田|た}{中|なか}{部|ぶ}{長|ちょう}は、{何|なん}{時|じ}ごろこちらにいらっしゃいますか。'
                }
              ],
              spokenChoices: [
                'きのういらっしゃいました。',
                'いいえ、こちらです。',
                '３{時|じ}ごろ{参|まい}ります。'
              ],
              answer: 2,
              explanation: {
                vi: '何時ごろ hỏi giờ. Khi nói với người ngoài về cấp trên của công ty mình thì dùng khiêm nhường ngữ 参ります.',
                en: '何時ごろ asks the time. Speaking to an outsider about your own manager, you use the humble 参ります.'
              }
            },
            {
              id: 'l4-3',
              script: [
                {
                  speakerId: 'f',
                  ja: '{雨|あめ}がふりそうですね。'
                }
              ],
              spokenChoices: [
                'ええ、いい{天|てん}{気|き}でしたね。',
                'じゃあ、かさを{持|も}っていきましょう。',
                'もうやんだんですか。'
              ],
              answer: 1,
              explanation: {
                vi: '降りそう là trông như sắp mưa, chưa mưa. Vì vậy câu hợp nhất là rủ mang ô theo.',
                en: '降りそう: it looks like rain, but it has not started. So take an umbrella.'
              }
            },
            {
              id: 'l4-4',
              script: [
                {
                  speakerId: 'm',
                  ja: '{遅|おそ}かったですね。どうしたんですか。'
                }
              ],
              spokenChoices: [
                'じゃあ、もう{少|すこ}し{待|ま}ちましょう。',
                'もっと{早|はや}く{来|き}てください。',
                'すみません、{電|でん}{車|しゃ}が{遅|おく}れたんです。'
              ],
              answer: 2,
              explanation: {
                vi: 'どうしたんですか hỏi vì sao đến muộn, nên xin lỗi rồi nêu lý do với んです.',
                en: 'どうしたんですか asks why you are late, so apologize and give the reason with んです.'
              }
            },
            {
              id: 'l4-5',
              script: [
                {
                  speakerId: 'f',
                  ja: 'コーヒーと{紅|こう}{茶|ちゃ}と、どちらになさいますか。'
                }
              ],
              spokenChoices: [
                'はい、なさいます。',
                'どちらもありません。',
                'コーヒーをお{願|ねが}いします。'
              ],
              answer: 2,
              explanation: {
                vi: 'どちらに なさいますか là kính ngữ của どちらに しますか: hãy chọn một thứ. Không dùng なさる cho bản thân.',
                en: 'どちらに なさいますか is the honorific of どちらに しますか: pick one. You never use なさる about yourself.'
              }
            },
            {
              id: 'l4-6',
              script: [
                {
                  speakerId: 'f',
                  ja: 'すみません、お{借|か}りしたかさをなくしてしまったんです。'
                }
              ],
              spokenChoices: [
                'じゃあ、{借|か}りてもいいですか。',
                'いいですよ。{古|ふる}いかさでしたから。',
                'かさはありませんでしたよ。'
              ],
              answer: 1,
              explanation: {
                vi: 'Người nữ xin lỗi vì làm mất chiếc ô đã mượn. Người nam bảo không sao vì ô đã cũ.',
                en: 'She apologizes for losing the umbrella she borrowed. He tells her not to worry, since it was old.'
              }
            },
            {
              id: 'l4-7',
              script: [
                {
                  speakerId: 'm',
                  ja: '{山|やま}{田|だ}さんに、{会|かい}{議|ぎ}の{時|じ}{間|かん}を{伝|つた}えておいてくれる？'
                }
              ],
              spokenChoices: [
                'はい、{伝|つた}えてくれました。',
                'はい、{伝|つた}えておきます。',
                'いいえ、{山|やま}{田|だ}さんではありません。'
              ],
              answer: 1,
              explanation: {
                vi: 'V-て おいて くれる？ là lời nhờ thân mật, nên nhận lời bằng V-て おきます.',
                en: 'V-て おいて くれる？ is a casual request, so agree with V-て おきます.'
              }
            },
            {
              id: 'l4-8',
              script: [
                {
                  speakerId: 'f',
                  ja: 'この{荷|に}{物|もつ}、ここに{置|お}いてもかまいませんか。'
                }
              ],
              spokenChoices: [
                'ええ、どうぞ。',
                'いいえ、{重|おも}くないです。',
                'はい、{置|お}いてありました。'
              ],
              answer: 0,
              explanation: {
                vi: 'V-ても かまいませんか là xin phép, giống V-ても いいですか. どうぞ là đồng ý.',
                en: 'V-ても かまいませんか asks for permission, like V-ても いいですか. どうぞ gives it.'
              }
            }
          ]
        }
      ]
    }
  ]
};
