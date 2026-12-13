import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 18 (dictionary form, できる, hobbies, まえに). */
export const n5Lesson18: Lesson = {
  id: 'lesson-18',
  number: 18,
  title: {
    en: 'What you can do',
    vi: 'Có thể làm gì'
  },
  focus: {
    en: 'Use the dictionary form, express ability with 〜ことができます, talk about hobbies, and say "before" with 〜まえに.',
    vi: 'Dùng thể nguyên dạng, nói khả năng với 〜ことができます, nói về sở thích, và dùng 〜まえに cho "trước khi".'
  },
  vocab: [
    {
      kana: 'できます',
      partOfSpeech: 'verb',
      romaji: 'dekimasu',
      meaning: { en: 'can do, to be able to', vi: 'có thể, làm được' }
    },
    {
      kana: 'あらいます',
      partOfSpeech: 'verb',
      kanji: '洗います',
      romaji: 'araimasu',
      meaning: { en: 'to wash', vi: 'rửa' },
      ruby: [{ base: '洗', reading: 'あら' }]
    },
    {
      kana: 'ひきます',
      partOfSpeech: 'verb',
      kanji: '弾きます',
      romaji: 'hikimasu',
      meaning: {
        en: 'to play (a stringed instrument or piano)',
        vi: 'chơi (nhạc cụ, piano, v.v.)'
      },
      ruby: [{ base: '弾', reading: 'ひ' }]
    },
    {
      kana: 'うたいます',
      partOfSpeech: 'verb',
      kanji: '歌います',
      romaji: 'utaimasu',
      meaning: { en: 'to sing', vi: 'hát' },
      ruby: [{ base: '歌', reading: 'うた' }]
    },
    {
      kana: 'あつめます',
      partOfSpeech: 'verb',
      kanji: '集めます',
      romaji: 'atsumemasu',
      meaning: { en: 'to collect, to gather', vi: 'sưu tầm, thu thập' },
      ruby: [{ base: '集', reading: 'あつ' }]
    },
    {
      kana: 'すてます',
      partOfSpeech: 'verb',
      kanji: '捨てます',
      romaji: 'sutemasu',
      meaning: { en: 'to throw away, to discard', vi: 'vứt, bỏ đi' },
      ruby: [{ base: '捨', reading: 'す' }]
    },
    {
      kana: 'かえます',
      partOfSpeech: 'verb',
      kanji: '換えます',
      romaji: 'kaemasu',
      meaning: { en: 'to exchange (money), to change', vi: 'đổi (tiền), trao đổi' },
      ruby: [{ base: '換', reading: 'か' }]
    },
    {
      kana: 'うんてんします',
      partOfSpeech: 'verb',
      kanji: '運転します',
      romaji: 'unten shimasu',
      meaning: { en: 'to drive', vi: 'lái (xe)' },
      ruby: [
        { base: '運', reading: 'うん' },
        { base: '転', reading: 'てん' }
      ]
    },
    {
      kana: 'よやくします',
      partOfSpeech: 'verb',
      kanji: '予約します',
      romaji: 'yoyaku shimasu',
      meaning: { en: 'to reserve, to book', vi: 'đặt chỗ, đặt trước' },
      ruby: [
        { base: '予', reading: 'よ' },
        { base: '約', reading: 'やく' }
      ]
    },
    {
      kana: 'ピアノ',
      partOfSpeech: 'noun',
      romaji: 'piano',
      meaning: { en: 'piano', vi: 'đàn piano' }
    },
    {
      kana: '～メートル',
      partOfSpeech: 'suffix',
      romaji: '~mētoru',
      meaning: { en: 'meter (unit of length)', vi: 'mét (đơn vị đo)' }
    },
    {
      kana: 'げんきん',
      partOfSpeech: 'noun',
      kanji: '現金',
      romaji: 'genkin',
      meaning: { en: 'cash', vi: 'tiền mặt' },
      ruby: [
        { base: '現', reading: 'げん' },
        { base: '金', reading: 'きん' }
      ]
    },
    {
      kana: 'しゅみ',
      partOfSpeech: 'noun',
      kanji: '趣味',
      romaji: 'shumi',
      meaning: { en: 'hobby', vi: 'sở thích, thú vui' },
      ruby: [
        { base: '趣', reading: 'しゅ' },
        { base: '味', reading: 'み' }
      ]
    },
    {
      kana: 'にっき',
      partOfSpeech: 'noun',
      kanji: '日記',
      romaji: 'nikki',
      meaning: { en: 'diary', vi: 'nhật ký' },
      ruby: [
        { base: '日', reading: 'にっ' },
        { base: '記', reading: 'き' }
      ]
    },
    {
      kana: 'おいのり',
      partOfSpeech: 'noun',
      kanji: 'お祈り',
      romaji: 'o-inori',
      meaning: {
        en: 'prayer (～を します: to pray)',
        vi: 'việc cầu nguyện (～を します: cầu nguyện)'
      },
      ruby: [{ base: '祈', reading: 'いの' }]
    },
    {
      kana: 'かちょう',
      partOfSpeech: 'noun',
      kanji: '課長',
      romaji: 'kachō',
      meaning: { en: 'section chief', vi: 'tổ trưởng' },
      ruby: [
        { base: '課', reading: 'か' },
        { base: '長', reading: 'ちょう' }
      ]
    },
    {
      kana: 'ぶちょう',
      partOfSpeech: 'noun',
      kanji: '部長',
      romaji: 'buchō',
      meaning: { en: 'department manager', vi: 'trưởng phòng' },
      ruby: [
        { base: '部', reading: 'ぶ' },
        { base: '長', reading: 'ちょう' }
      ]
    },
    {
      kana: 'しゃちょう',
      partOfSpeech: 'noun',
      kanji: '社長',
      romaji: 'shachō',
      meaning: { en: 'company president', vi: 'giám đốc công ty' },
      ruby: [
        { base: '社', reading: 'しゃ' },
        { base: '長', reading: 'ちょう' }
      ]
    },
    {
      kana: 'どうぶつ',
      partOfSpeech: 'noun',
      kanji: '動物',
      romaji: 'dōbutsu',
      meaning: { en: 'animal', vi: 'động vật' },
      ruby: [
        { base: '動', reading: 'どう' },
        { base: '物', reading: 'ぶつ' }
      ]
    },
    {
      kana: 'うま',
      partOfSpeech: 'noun',
      kanji: '馬',
      romaji: 'uma',
      meaning: { en: 'horse', vi: 'ngựa' },
      ruby: [{ base: '馬', reading: 'うま' }]
    },
    {
      kana: 'インターネット',
      partOfSpeech: 'noun',
      romaji: 'intānetto',
      meaning: { en: 'Internet', vi: 'In-tơ-nét, Internet' }
    }
  ],
  phrases: [
    {
      kana: 'とくに',
      partOfSpeech: 'adverb',
      kanji: '特に',
      romaji: 'Toku ni.',
      meaning: { en: 'especially', vi: 'đặc biệt là' },
      ruby: [{ base: '特', reading: 'とく' }]
    },
    {
      kana: 'へえ',
      partOfSpeech: 'interjection',
      romaji: 'Hē.',
      meaning: {
        en: 'Oh, really? (shows surprise)',
        vi: 'Thế á! (biểu thị sự ngạc nhiên)'
      }
    },
    {
      kana: 'それは おもしろいですね。',
      partOfSpeech: 'expression',
      kanji: 'それは 面白いですね。',
      romaji: 'Sore wa omoshiroi desu ne.',
      meaning: { en: 'That is interesting, is it not?', vi: 'Hay thật nhỉ.' },
      ruby: [
        { base: '面', reading: 'おも' },
        { base: '白', reading: 'しろ' }
      ]
    },
    {
      kana: 'なかなか',
      partOfSpeech: 'adverb',
      romaji: 'naka naka',
      meaning: {
        en: 'not easily, not as expected (with negative)',
        vi: 'khó mà, mãi mà (dùng với thể phủ định)'
      }
    },
    {
      kana: 'ほんとうですか。',
      partOfSpeech: 'expression',
      kanji: '本当ですか。',
      romaji: 'Hontō desu ka.',
      meaning: { en: 'Really?', vi: 'Thật không ạ?' },
      ruby: [
        { base: '本', reading: 'ほん' },
        { base: '当', reading: 'とう' }
      ]
    },
    {
      kana: 'ぜひ',
      partOfSpeech: 'adverb',
      romaji: 'Zehi.',
      meaning: { en: 'by all means, definitely', vi: 'nhất định' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson18-hobby',
      title: { en: 'What is your hobby?', vi: 'Sở thích của anh là gì?' },
      speakers: [
        { id: 'yamada', name: '山田' },
        { id: 'santos', name: 'サントス' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          jp: 'サントスさんの 趣味は 何ですか。',
          romaji: 'Santosu-san no shumi wa nan desu ka.',
          meaning: {
            en: 'Mr. Santos, what is your hobby?',
            vi: 'Anh Santos, sở thích của anh là gì?'
          },
          ruby: [
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '何', reading: 'なん' }
          ]
        },
        {
          speakerId: 'santos',
          jp: '写真を 撮る ことです。',
          romaji: 'Shashin o toru koto desu.',
          meaning: { en: 'Taking photos.', vi: 'Là chụp ảnh.' },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: 'どんな 写真を 撮りますか。',
          romaji: 'Donna shashin o torimasu ka.',
          meaning: { en: 'What kind of photos do you take?', vi: 'Anh chụp ảnh gì?' },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          speakerId: 'santos',
          jp: '動物の 写真です。特に 馬が 好きです。',
          romaji: 'Dōbutsu no shashin desu. Toku ni uma ga suki desu.',
          meaning: {
            en: 'Photos of animals. I especially like horses.',
            vi: 'Ảnh động vật. Đặc biệt tôi rất thích ngựa.'
          },
          ruby: [
            { base: '動', reading: 'どう' },
            { base: '物', reading: 'ぶつ' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '特', reading: 'とく' },
            { base: '馬', reading: 'うま' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: 'へえ、それは 面白いですね。日本に 来てから 馬の 写真を 撮りましたか。',
          romaji:
            'Hē, sore wa omoshiroi desu ne. Nihon ni kite kara uma no shashin o torimashita ka.',
          meaning: {
            en: 'Oh, that is interesting. Since you came to Japan, have you taken photos of horses?',
            vi: 'Thế à. Thú vị nhỉ. Từ khi anh đến Nhật, anh đã chụp ảnh ngựa chưa?'
          },
          ruby: [
            { base: '面', reading: 'おも' },
            { base: '白', reading: 'しろ' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'き' },
            { base: '馬', reading: 'うま' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          speakerId: 'santos',
          jp: 'いいえ、まだです。日本では なかなか 馬を 見る ことが できません。',
          romaji: 'Iie, mada desu. Nihon de wa naka naka uma o miru koto ga dekimasen.',
          meaning: {
            en: 'No, not yet. In Japan it is hard to find chances to see horses.',
            vi: 'Chưa ạ. Ở Nhật khó mà có cơ hội để xem ngựa.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '馬', reading: 'うま' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: '北海道には 馬が たくさん いますよ。',
          romaji: 'Hokkaidō ni wa uma ga takusan imasu yo.',
          meaning: {
            en: 'There are many horses in Hokkaido.',
            vi: 'Ở Hokkaido có rất nhiều ngựa đấy.'
          },
          ruby: [
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '馬', reading: 'うま' }
          ]
        },
        {
          speakerId: 'santos',
          jp: '本当ですか。じゃ、夏休みに ぜひ 行きたいです。',
          romaji: 'Hontō desu ka. Ja, natsuyasumi ni zehi ikitai desu.',
          meaning: {
            en: 'Really? Then I definitely want to go during summer vacation.',
            vi: 'Thật không ạ? Thế thì nghỉ hè nhất định tôi phải đi.'
          },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '当', reading: 'とう' },
            { base: '夏', reading: 'なつ' },
            { base: '休', reading: 'やす' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson18-ability',
      title: { en: 'Can you drive?', vi: 'Anh biết lái xe không?' },
      speakers: [
        { id: 'lin', name: 'リン' },
        { id: 'miller', name: 'ミラー' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: 'ミラーさんは 運転が できますか。',
          romaji: 'Mirā-san wa unten ga dekimasu ka.',
          meaning: { en: 'Mr. Miller, can you drive?', vi: 'Anh Miller biết lái xe không?' },
          ruby: [
            { base: '運', reading: 'うん' },
            { base: '転', reading: 'てん' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'はい、できます。でも 日本では まだ 運転した ことが ありません。',
          romaji: 'Hai, dekimasu. Demo Nihon de wa mada unten shita koto ga arimasen.',
          meaning: {
            en: 'Yes, I can. But I have never driven in Japan yet.',
            vi: 'Có, tôi biết lái. Nhưng ở Nhật tôi chưa từng lái xe.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '運', reading: 'うん' },
            { base: '転', reading: 'てん' }
          ]
        },
        {
          speakerId: 'lin',
          jp: '日本に 来る 前に 免許を 取りましたか。',
          romaji: 'Nihon ni kuru mae ni menkyo o torimashita ka.',
          meaning: {
            en: 'Did you get a license before coming to Japan?',
            vi: 'Trước khi đến Nhật anh đã lấy bằng lái chưa?'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'く' },
            { base: '前', reading: 'まえ' },
            { base: '免', reading: 'めん' },
            { base: '許', reading: 'きょ' },
            { base: '取', reading: 'と' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'いいえ、国で 取りました。日本の 免許に 換えたいです。',
          romaji: 'Iie, kuni de torimashita. Nihon no menkyo ni kaetai desu.',
          meaning: {
            en: 'No, I got it in my country. I want to exchange it for a Japanese license.',
            vi: 'Không, tôi lấy ở nước tôi. Tôi muốn đổi sang bằng Nhật.'
          },
          ruby: [
            { base: '国', reading: 'くに' },
            { base: '取', reading: 'と' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '免', reading: 'めん' },
            { base: '許', reading: 'きょ' },
            { base: '換', reading: 'か' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson18-diary',
      title: { en: 'Before bed', vi: 'Trước khi đi ngủ' },
      speakers: [
        { id: 'kim', name: 'キム' },
        { id: 'sato', name: '佐藤' }
      ],
      lines: [
        {
          speakerId: 'kim',
          jp: '佐藤さんの 趣味は 何ですか。',
          romaji: 'Satō-san no shumi wa nan desu ka.',
          meaning: { en: 'Ms. Sato, what is your hobby?', vi: 'Chị Sato, sở thích chị là gì?' },
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '何', reading: 'なん' }
          ]
        },
        {
          speakerId: 'sato',
          jp: '音楽を 聞く ことです。ピアノも 少し 弾く ことが できます。',
          romaji: 'Ongaku o kiku koto desu. Piano mo sukoshi hiku koto ga dekimasu.',
          meaning: {
            en: 'Listening to music. I can also play the piano a little.',
            vi: 'Nghe nhạc. Tôi cũng chơi piano được một chút.'
          },
          ruby: [
            { base: '音', reading: 'おん' },
            { base: '楽', reading: 'がく' },
            { base: '聞', reading: 'き' },
            { base: '少', reading: 'すこ' },
            { base: '弾', reading: 'ひ' }
          ]
        },
        {
          speakerId: 'kim',
          jp: 'すごいですね。寝る 前に 何を しますか。',
          romaji: 'Sugoi desu ne. Neru mae ni nani o shimasu ka.',
          meaning: {
            en: 'That is amazing. What do you do before going to bed?',
            vi: 'Giỏi thật. Trước khi ngủ chị làm gì?'
          },
          ruby: [
            { base: '寝', reading: 'ね' },
            { base: '前', reading: 'まえ' },
            { base: '何', reading: 'なに' }
          ]
        },
        {
          speakerId: 'sato',
          jp: '日記を 書きます。今日の ことを 書いて から 寝ます。',
          romaji: 'Nikki o kakimasu. Kyō no koto o kaite kara nemasu.',
          meaning: {
            en: 'I write in my diary. I go to sleep after writing about today.',
            vi: 'Tôi viết nhật ký. Viết xong việc hôm nay rồi mới ngủ.'
          },
          ruby: [
            { base: '日', reading: 'にっ' },
            { base: '記', reading: 'き' },
            { base: '書', reading: 'か' },
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '書', reading: 'か' },
            { base: '寝', reading: 'ね' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V (dictionary form)',
      flashcardSentences: [
        {
          jp: '毎晩 日記を 書く。',
          romaji: 'Maiban nikki o kaku.',
          meaning: {
            en: 'I write in my diary every night. (casual)',
            vi: 'Tối nào tôi cũng viết nhật ký. (nói thân mật)'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '晩', reading: 'ばん' },
            { base: '日', reading: 'にっ' },
            { base: '記', reading: 'き' },
            { base: '書', reading: 'か' }
          ]
        }
      ],
      highlights: ['dictionary form'],
      title: { en: 'Dictionary form (plain form)', vi: 'Thể nguyên dạng' },
      explanation: {
        en: 'The dictionary form is the plain non-past form of a verb, the form you look up in a dictionary: 書きます→書く, 食べます→食べる, 来ます→来る. Friends and family use it in casual speech; this lesson builds ことが できます, 趣味は 〜ことです and まえに on it.',
        vi: 'Thể nguyên dạng là dạng thân mật không quá khứ của động từ, cũng là dạng tra trong từ điển: 書きます→書く, 食べます→食べる, 来ます→来る. Bạn bè, người nhà dùng thể này khi nói chuyện thân mật; bài này ghép nó vào các mẫu ことが できます, 趣味は 〜ことです và まえに.'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '食', reading: 'た' },
        { base: '食', reading: 'た' },
        { base: '来', reading: 'き' },
        { base: '来', reading: 'く' },
        { base: '趣', reading: 'しゅ' },
        { base: '味', reading: 'み' }
      ],
      link: {
        href: `${routes.practice.verbs.dictionary}#guide`,
        label: {
          en: 'How to change the ます form to the dictionary form',
          vi: 'Xem cách đổi từ thể ます sang thể nguyên dạng'
        }
      },
      examples: [
        {
          jp: '私は 毎朝 新聞を 読みます。',
          romaji: 'Watashi wa maiasa shinbun o yomimasu.',
          meaning: { en: 'I read the newspaper every morning.', vi: 'Mỗi sáng tôi đọc báo.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '毎', reading: 'まい' },
            { base: '朝', reading: 'あさ' },
            { base: '新', reading: 'しん' },
            { base: '聞', reading: 'ぶん' },
            { base: '読', reading: 'よ' }
          ]
        },
        {
          jp: '毎朝 新聞を 読む。',
          romaji: 'Maiasa shinbun o yomu.',
          meaning: {
            en: 'Read the newspaper every morning. (plain)',
            vi: 'Mỗi sáng đọc báo. (thân mật)'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '朝', reading: 'あさ' },
            { base: '新', reading: 'しん' },
            { base: '聞', reading: 'ぶん' },
            { base: '読', reading: 'よ' }
          ]
        }
      ]
    },
    {
      pattern: 'N / V-こと が できます',
      flashcardSentences: [
        {
          jp: '私は ピアノを 弾く ことが できます。',
          romaji: 'Watashi wa piano o hiku koto ga dekimasu.',
          meaning: {
            en: 'I can play the piano. (full, slightly formal phrasing)',
            vi: 'Tôi có thể chơi piano. (nói đầy đủ, hơi trang trọng)'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '弾', reading: 'ひ' }
          ]
        },
        {
          jp: 'ミラーさんは 日本語が できます。',
          romaji: 'Mirā-san wa Nihongo ga dekimasu.',
          meaning: { en: 'Mr. Miller can speak Japanese.', vi: 'Anh Miller biết tiếng Nhật.' },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' }
          ]
        }
      ],
      patternRuby: [{ base: 'こと', reading: 'こと' }],
      highlights: ['が', 'できます', 'か'],
      title: {
        en: 'Expressing ability (〜ことができます)',
        vi: 'Nói khả năng (〜ことができます)'
      },
      explanation: {
        en: 'N が できます expresses ability with a noun of action or skill (運転, 日本語, ピアノ). For verbs, use dictionary form + こと: 漢字を 読むことができます. The particle が marks what you can do.',
        vi: 'N が できます diễn tả khả năng với danh từ hành động hoặc kỹ năng (運転, 日本語, ピアノ). Với động từ: thể nguyên dạng + こと, ví dụ 漢字を 読むことができます. Trợ từ が đánh dấu việc có thể làm.'
      },
      explanationRuby: [
        { base: '運', reading: 'うん' },
        { base: '転', reading: 'てん' },
        { base: '日', reading: 'に' },
        { base: '本', reading: 'ほん' },
        { base: '語', reading: 'ご' },
        { base: '漢', reading: 'かん' },
        { base: '字', reading: 'じ' },
        { base: '読', reading: 'よ' }
      ],
      examples: [
        {
          jp: 'ミラーさんは 漢字を 読む ことが できます。',
          romaji: 'Mirā-san wa kanji o yomu koto ga dekimasu.',
          meaning: { en: 'Mr. Miller can read kanji.', vi: 'Anh Miller có thể đọc chữ Hán.' },
          ruby: [
            { base: '漢', reading: 'かん' },
            { base: '字', reading: 'じ' },
            { base: '読', reading: 'よ' }
          ]
        },
        {
          jp: '運転が できますか。',
          romaji: 'Unten ga dekimasu ka.',
          meaning: { en: 'Can you drive?', vi: 'Anh/Chị biết lái xe không?' },
          dialogueGroup: 'drive',
          ruby: [
            { base: '運', reading: 'うん' },
            { base: '転', reading: 'てん' }
          ]
        },
        {
          jp: 'はい、できます。',
          romaji: 'Hai, dekimasu.',
          meaning: { en: 'Yes, I can.', vi: 'Có, tôi biết lái.' },
          dialogueGroup: 'drive'
        },
        {
          jp: 'カードで 払う ことが できますか。',
          romaji: 'Kādo de harau koto ga dekimasu ka.',
          meaning: { en: 'Can I pay by card?', vi: 'Tôi có thể trả bằng thẻ được không?' },
          dialogueGroup: 'pay',
          ruby: [{ base: '払', reading: 'はら' }]
        },
        {
          jp: 'すみません。現金で 払って ください。',
          romaji: 'Sumimasen. Genkin de haratte kudasai.',
          meaning: {
            en: 'Sorry. Please pay in cash.',
            vi: 'Xin lỗi, xin anh/chị hãy trả bằng tiền mặt.'
          },
          dialogueGroup: 'pay',
          ruby: [
            { base: '現', reading: 'げん' },
            { base: '金', reading: 'きん' },
            { base: '払', reading: 'はら' }
          ]
        },
        {
          jp: '雪が たくさん 降りましたから、ことしは スキーが できます。',
          romaji: 'Yuki ga takusan furimashita kara, kotoshi wa sukī ga dekimasu.',
          meaning: {
            en: 'It snowed a lot, so we can ski this year.',
            vi: 'Vì tuyết rơi nhiều nên năm nay có thể trượt tuyết.'
          },
          ruby: [
            { base: '雪', reading: 'ゆき' },
            { base: '降', reading: 'ふ' }
          ]
        }
      ]
    },
    {
      pattern: '私の 趣味は N / V-こと です',
      flashcardSentences: [
        {
          jp: '私の 趣味は 写真を 撮る ことです。',
          romaji: 'Watashi no shumi wa shashin o toru koto desu.',
          meaning: { en: 'My hobby is taking photos.', vi: 'Sở thích của tôi là chụp ảnh.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          jp: '私の 趣味は 音楽です。',
          romaji: 'Watashi no shumi wa ongaku desu.',
          meaning: { en: 'My hobby is music.', vi: 'Sở thích của tôi là âm nhạc.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '音', reading: 'おん' },
            { base: '楽', reading: 'がく' }
          ]
        }
      ],
      patternRuby: [
        { base: '私', reading: 'わたし' },
        { base: '趣', reading: 'しゅ' },
        { base: '味', reading: 'み' }
      ],
      highlights: ['私', '趣味', 'は', 'です', 'か'],
      title: { en: 'Talking about hobbies', vi: 'Nói về sở thích' },
      explanation: {
        en: '私の 趣味は N です states a hobby with a noun (音楽). Use dictionary form + こと for a specific activity: 音楽を 聞く ことです (listening to music).',
        vi: '私の 趣味は N です nói sở thích bằng danh từ (音楽). Dùng thể nguyên dạng + こと để nói cụ thể hơn: 音楽を 聞く ことです (nghe nhạc).'
      },
      explanationRuby: [
        { base: '私', reading: 'わたし' },
        { base: '趣', reading: 'しゅ' },
        { base: '味', reading: 'み' },
        { base: '音', reading: 'おん' },
        { base: '楽', reading: 'がく' },
        { base: '音', reading: 'おん' },
        { base: '楽', reading: 'がく' },
        { base: '聞', reading: 'き' }
      ],
      examples: [
        {
          jp: '私の 趣味は 音楽です。',
          romaji: 'Watashi no shumi wa ongaku desu.',
          meaning: { en: 'My hobby is music.', vi: 'Sở thích của tôi là âm nhạc.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '音', reading: 'おん' },
            { base: '楽', reading: 'がく' }
          ]
        },
        {
          jp: '私の 趣味は 音楽を 聞く ことです。',
          romaji: 'Watashi no shumi wa ongaku o kiku koto desu.',
          meaning: { en: 'My hobby is listening to music.', vi: 'Sở thích của tôi là nghe nhạc.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '音', reading: 'おん' },
            { base: '楽', reading: 'がく' },
            { base: '聞', reading: 'き' }
          ]
        },
        {
          jp: '趣味は 何ですか。',
          romaji: 'Shumi wa nan desu ka.',
          meaning: { en: 'What is your hobby?', vi: 'Sở thích của anh/chị là gì?' },
          dialogueGroup: 'hobby',
          ruby: [
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '何', reading: 'なん' }
          ]
        },
        {
          jp: '古い 時計を 集める ことです。',
          romaji: 'Furui tokei o atsumeru koto desu.',
          meaning: { en: 'Collecting old watches.', vi: 'Là sưu tầm đồng hồ cũ.' },
          dialogueGroup: 'hobby',
          ruby: [
            { base: '古', reading: 'ふる' },
            { base: '時', reading: 'と' },
            { base: '計', reading: 'けい' },
            { base: '集', reading: 'あつ' }
          ]
        }
      ]
    },
    {
      pattern: 'V / N の / time まえに',
      flashcardSentences: [
        {
          jp: 'テレビを 見る 前に、宿題を します。',
          romaji: 'Terebi o miru mae ni, shukudai o shimasu.',
          meaning: {
            en: 'I do my homework before watching TV.',
            vi: 'Tôi làm bài tập trước khi xem tivi.'
          },
          ruby: [
            { base: '見', reading: 'み' },
            { base: '前', reading: 'まえ' },
            { base: '宿', reading: 'しゅく' },
            { base: '題', reading: 'だい' }
          ]
        },
        {
          jp: '旅行の 前に、カメラを 買いました。',
          romaji: 'Ryokō no mae ni, kamera o kaimashita.',
          meaning: {
            en: 'Before the trip, I bought a camera.',
            vi: 'Trước chuyến du lịch, tôi đã mua máy ảnh.'
          },
          ruby: [
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' },
            { base: '前', reading: 'まえ' },
            { base: '買', reading: 'か' }
          ]
        },
        {
          jp: '3年前に 日本へ 来ました。',
          romaji: 'San-nen mae ni Nihon e kimashita.',
          meaning: {
            en: 'I came to Japan three years ago.',
            vi: 'Tôi đã đến Nhật cách đây 3 năm.'
          },
          ruby: [
            { base: '年', reading: 'ねん' },
            { base: '前', reading: 'まえ' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'き' }
          ]
        }
      ],
      highlights: ['まえに'],
      title: { en: 'Before doing something (〜まえに)', vi: 'Trước khi (〜まえに)' },
      explanation: {
        en: 'A まえに、B: B happens first, then A. 寝る まえに、本を 読みます means I read first, then go to bed. The A verb is always in dictionary form, even for past events; the tense goes on the last verb of the sentence (勉強しました). After an action noun add の (食事の まえに: before a meal). After an amount of time drop の, and it means "ago" (1時間 まえに: one hour ago).',
        vi: 'A まえに、B: việc B làm trước, việc A làm sau. 寝る まえに、本を 読みます nghĩa là đọc sách trước, rồi mới đi ngủ. Động từ ở vế A luôn ở thể nguyên dạng, kể cả khi chuyện đã xảy ra; thì quá khứ hay hiện tại nằm ở động từ cuối câu (勉強しました). Sau danh từ chỉ hoạt động thì thêm の (食事の まえに: trước bữa ăn). Sau một khoảng thời gian thì không dùng の, và nghĩa là "cách đây" (1時間 まえに: cách đây 1 tiếng).'
      },
      explanationRuby: [
        { base: '寝', reading: 'ね' },
        { base: '本', reading: 'ほん' },
        { base: '読', reading: 'よ' },
        { base: '勉', reading: 'べん' },
        { base: '強', reading: 'きょう' },
        { base: '食', reading: 'しょく' },
        { base: '事', reading: 'じ' },
        { base: '時', reading: 'じ' },
        { base: '間', reading: 'かん' }
      ],
      examples: [
        {
          jp: '日本に 来る 前に、日本語を 勉強しました。',
          romaji: 'Nihon ni kuru mae ni, nihongo o benkyō shimashita.',
          meaning: {
            en: 'Before coming to Japan, I studied Japanese.',
            vi: 'Trước khi đến Nhật tôi đã học tiếng Nhật.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'く' },
            { base: '前', reading: 'まえ' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' }
          ]
        },
        {
          jp: '寝る 前に、本を 読みます。',
          romaji: 'Neru mae ni, hon o yomimasu.',
          meaning: {
            en: 'Before going to bed, I read a book.',
            vi: 'Trước khi đi ngủ, tôi đọc sách.'
          },
          ruby: [
            { base: '寝', reading: 'ね' },
            { base: '前', reading: 'まえ' },
            { base: '本', reading: 'ほん' },
            { base: '読', reading: 'よ' }
          ]
        },
        {
          jp: '食事の 前に、手を 洗います。',
          romaji: 'Shokuji no mae ni, te o araimasu.',
          meaning: { en: 'Before a meal, I wash my hands.', vi: 'Trước bữa ăn, tôi rửa tay.' },
          ruby: [
            { base: '食', reading: 'しょく' },
            { base: '事', reading: 'じ' },
            { base: '前', reading: 'まえ' },
            { base: '手', reading: 'て' },
            { base: '洗', reading: 'あら' }
          ]
        },
        {
          jp: '田中さんは 1時間 前に 出かけました。',
          romaji: 'Tanaka-san wa ichijikan mae ni dekakemashita.',
          meaning: {
            en: 'Mr. Tanaka went out one hour ago.',
            vi: 'Anh Tanaka đã đi ra ngoài cách đây 1 tiếng.'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '時', reading: 'じ' },
            { base: '間', reading: 'かん' },
            { base: '前', reading: 'まえ' },
            { base: '出', reading: 'で' }
          ]
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      flashcardSentences: [
        {
          jp: 'バスが なかなか 来ません。',
          romaji: 'Basu ga nakanaka kimasen.',
          meaning: { en: "The bus just won't come.", vi: 'Mãi mà xe buýt không đến.' },
          ruby: [{ base: '来', reading: 'き' }]
        }
      ],
      highlights: ['なかなか'],
      title: { en: 'Not easily (なかなか)', vi: 'Khó mà (なかなか)' },
      explanation: {
        en: 'なかなか with a negative verb means something does not happen easily or as expected. Often used with 〜では to set the place or situation.',
        vi: 'なかなか kèm động từ phủ định nghĩa việc khó xảy ra hoặc không như mong đợi. Thường dùng với 〜では để nói địa điểm hoặc hoàn cảnh.'
      },
      examples: [
        {
          jp: '日本では なかなか 馬を 見る ことが できません。',
          romaji: 'Nihon de wa naka naka uma o miru koto ga dekimasen.',
          meaning: {
            en: 'In Japan it is hard to find chances to see horses.',
            vi: 'Ở Nhật khó mà có cơ hội để thấy ngựa.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '馬', reading: 'うま' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: '忙しくて、なかなか 映画を 見に 行けません。',
          romaji: 'Isogashikute, naka naka eiga o mi ni ikemasen.',
          meaning: {
            en: 'I am busy, so I can hardly go to see movies.',
            vi: 'Bận nên khó mà đi xem phim.'
          },
          ruby: [
            { base: '忙', reading: 'いそ' },
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' },
            { base: '見', reading: 'み' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'ぜひ',
      flashcardSentences: [
        {
          jp: 'ぜひ 一度 日本へ 来て ください。',
          romaji: 'Zehi ichido Nihon e kite kudasai.',
          meaning: {
            en: 'Please be sure to come to Japan sometime.',
            vi: 'Nhất định hãy đến Nhật Bản một lần nhé.'
          },
          ruby: [
            { base: '一', reading: 'いち' },
            { base: '度', reading: 'ど' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'き' }
          ]
        }
      ],
      highlights: ['ぜひ'],
      title: { en: 'By all means (ぜひ)', vi: 'Nhất định (ぜひ)' },
      explanation: {
        en: 'ぜひ adds strong emphasis to a wish (〜たい) or to a request or invitation (〜てください), like "by all means". Do not use it with a negative or to guess what will happen.',
        vi: 'ぜひ nhấn mạnh khi nói mong muốn (〜たい) hoặc khi nhờ, khi mời (〜てください), giống "nhất định", "rất mong". Không dùng ぜひ trong câu phủ định hay câu đoán chuyện sẽ xảy ra.'
      },
      examples: [
        {
          jp: 'ぜひ 北海道へ 行きたいです。',
          romaji: 'Zehi Hokkaidō e ikitai desu.',
          meaning: {
            en: 'I definitely want to go to Hokkaido.',
            vi: 'Tôi rất muốn đi đến Hokkaido.'
          },
          ruby: [
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'ぜひ 遊びに 来て ください。',
          romaji: 'Zehi asobi ni kite kudasai.',
          meaning: {
            en: 'Please do come and visit.',
            vi: 'Nhất định anh/chị phải đến chơi nhé.'
          },
          ruby: [
            { base: '遊', reading: 'あそ' },
            { base: '来', reading: 'き' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson18-hobby',
      title: { en: 'Weekend hobbies', vi: 'Sở thích cuối tuần' },
      titleJp: '週末の 趣味',
      titleRuby: [
        { base: '週', reading: 'しゅう' },
        { base: '末', reading: 'まつ' },
        { base: '趣', reading: 'しゅ' },
        { base: '味', reading: 'み' }
      ],
      lines: [
        {
          jp: 'サントスさんの 趣味は 写真です。動物の 写真を よく 撮ります。',
          romaji: 'Santosu-san no shumi wa shashin desu. Dōbutsu no shashin o yoku torimasu.',
          meaning: {
            en: "Mr. Santos's hobby is photography. He often takes photos of animals.",
            vi: 'Sở thích của anh Santos là chụp ảnh. Anh ấy hay chụp ảnh động vật.'
          },
          ruby: [
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '動', reading: 'どう' },
            { base: '物', reading: 'ぶつ' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          jp: '特に 馬が 好きです。でも 日本では なかなか 馬を 見る ことが できません。',
          romaji:
            'Toku ni uma ga suki desu. Demo Nihon de wa naka naka uma o miru koto ga dekimasen.',
          meaning: {
            en: 'He especially likes horses. But in Japan he can hardly see horses.',
            vi: 'Anh ấy đặc biệt thích ngựa. Nhưng ở Nhật khó mà thấy ngựa.'
          },
          ruby: [
            { base: '特', reading: 'とく' },
            { base: '馬', reading: 'うま' },
            { base: '好', reading: 'す' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '馬', reading: 'うま' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: '夏休みに ぜひ 北海道へ 行きたいと 思っています。',
          romaji: 'Natsuyasumi ni zehi Hokkaidō e ikitai to omotte imasu.',
          meaning: {
            en: 'He definitely wants to go to Hokkaido during summer vacation.',
            vi: 'Anh ấy nhất định muốn đi đến Hokkaido vào kỳ nghỉ hè.'
          },
          ruby: [
            { base: '夏', reading: 'なつ' },
            { base: '休', reading: 'やす' },
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '行', reading: 'い' },
            { base: '思', reading: 'おも' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: "What is Mr. Santos's hobby?", vi: 'Sở thích của anh Santos là gì?' },
          jp: 'サントスさんの 趣味は 何ですか。',
          ruby: [
            { base: '趣', reading: 'しゅ' },
            { base: '味', reading: 'み' },
            { base: '何', reading: 'なん' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Photography', vi: 'Chụp ảnh' },
              jp: '写真',
              ruby: [
                { base: '写', reading: 'しゃ' },
                { base: '真', reading: 'しん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Driving', vi: 'Lái xe' },
              jp: '運転',
              ruby: [
                { base: '運', reading: 'うん' },
                { base: '転', reading: 'てん' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Singing', vi: 'Hát' },
              jp: '歌',
              ruby: [{ base: '歌', reading: 'うた' }]
            },
            {
              id: 'd',
              label: { en: 'Collecting coins', vi: 'Sưu tầm tiền xu' },
              jp: 'コイン集め',
              ruby: [{ base: '集', reading: 'あつ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What animal does he especially like?',
            vi: 'Anh ấy đặc biệt thích con gì?'
          },
          jp: '特に どの 動物が 好きですか。',
          ruby: [
            { base: '特', reading: 'とく' },
            { base: '動', reading: 'どう' },
            { base: '物', reading: 'ぶつ' },
            { base: '好', reading: 'す' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Horses', vi: 'Ngựa' },
              jp: '馬',
              ruby: [{ base: '馬', reading: 'うま' }]
            },
            {
              id: 'b',
              label: { en: 'Cats', vi: 'Mèo' },
              jp: '猫',
              ruby: [{ base: '猫', reading: 'ねこ' }]
            },
            {
              id: 'c',
              label: { en: 'Birds', vi: 'Chim' },
              jp: '鳥',
              ruby: [{ base: '鳥', reading: 'とり' }]
            },
            {
              id: 'd',
              label: { en: 'Fish', vi: 'Cá' },
              jp: '魚',
              ruby: [{ base: '魚', reading: 'さかな' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where does he want to go?', vi: 'Anh ấy muốn đi đâu?' },
          jp: 'どこへ 行きたいと 思っていますか。',
          ruby: [
            { base: '行', reading: 'い' },
            { base: '思', reading: 'おも' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Hokkaido', vi: 'Hokkaido' },
              jp: '北海道',
              ruby: [
                { base: '北', reading: 'ほっ' },
                { base: '海', reading: 'かい' },
                { base: '道', reading: 'どう' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Osaka', vi: 'Osaka' },
              jp: '大阪',
              ruby: [
                { base: '大', reading: 'おお' },
                { base: '阪', reading: 'さか' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              jp: '京都',
              ruby: [
                { base: '京', reading: 'きょう' },
                { base: '都', reading: 'と' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Akihabara', vi: 'Akihabara' },
              jp: '秋葉原',
              ruby: [
                { base: '秋', reading: 'あき' },
                { base: '葉', reading: 'は' },
                { base: '原', reading: 'ばら' }
              ]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson18-diary',
      title: { en: 'Before bed', vi: 'Trước khi ngủ' },
      titleJp: '寝る 前',
      titleRuby: [
        { base: '寝', reading: 'ね' },
        { base: '前', reading: 'まえ' }
      ],
      lines: [
        {
          jp: '佐藤さんは 寝る 前に 日記を 書きます。',
          romaji: 'Satō-san wa neru mae ni nikki o kakimasu.',
          meaning: {
            en: 'Ms. Sato writes in her diary before going to bed.',
            vi: 'Chị Sato viết nhật ký trước khi đi ngủ.'
          },
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '寝', reading: 'ね' },
            { base: '前', reading: 'まえ' },
            { base: '日', reading: 'にっ' },
            { base: '記', reading: 'き' },
            { base: '書', reading: 'か' }
          ]
        },
        {
          jp: 'その 日の ことと、次の 日の 予定を 書きます。',
          romaji: 'Sono hi no koto to, tsugi no hi no yotei o kakimasu.',
          meaning: {
            en: 'She writes about that day and her plans for the next day.',
            vi: 'Cô ấy viết về chuyện trong ngày và kế hoạch ngày hôm sau.'
          },
          ruby: [
            { base: '日', reading: 'ひ' },
            { base: '次', reading: 'つぎ' },
            { base: '日', reading: 'ひ' },
            { base: '予', reading: 'よ' },
            { base: '定', reading: 'てい' },
            { base: '書', reading: 'か' }
          ]
        },
        {
          jp: '食事の 前には 必ず 手を 洗います。',
          romaji: 'Shokuji no mae ni wa kanarazu te o araimasu.',
          meaning: {
            en: 'Before meals she always washes her hands.',
            vi: 'Trước bữa ăn chị ấy luôn rửa tay.'
          },
          ruby: [
            { base: '食', reading: 'しょく' },
            { base: '事', reading: 'じ' },
            { base: '前', reading: 'まえ' },
            { base: '必', reading: 'かなら' },
            { base: '手', reading: 'て' },
            { base: '洗', reading: 'あら' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'When does Ms. Sato write her diary?',
            vi: 'Chị Sato viết nhật ký khi nào?'
          },
          jp: '佐藤さんは いつ 日記を 書きますか。',
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '日', reading: 'にっ' },
            { base: '記', reading: 'き' },
            { base: '書', reading: 'か' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Before bed', vi: 'Trước khi ngủ' },
              jp: '寝る 前',
              ruby: [
                { base: '寝', reading: 'ね' },
                { base: '前', reading: 'まえ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'After breakfast', vi: 'Sau bữa sáng' },
              jp: '朝ごはんの あと',
              ruby: [{ base: '朝', reading: 'あさ' }]
            },
            {
              id: 'c',
              label: { en: 'At lunch', vi: 'Lúc trưa' },
              jp: '昼',
              ruby: [{ base: '昼', reading: 'ひる' }]
            },
            {
              id: 'd',
              label: { en: 'On the train', vi: 'Trên tàu' },
              jp: '電車の 中',
              ruby: [
                { base: '電', reading: 'でん' },
                { base: '車', reading: 'しゃ' },
                { base: '中', reading: 'なか' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What does she write about?', vi: 'Chị ấy viết về gì?' },
          jp: '何について 書きますか。',
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '書', reading: 'か' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Today and tomorrow', vi: 'Hôm nay và ngày mai' },
              jp: '今日と 明日',
              ruby: [
                { base: '今日', reading: 'きょう' },
                { base: '明日', reading: 'あした' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Only weather', vi: 'Chỉ thời tiết' },
              jp: '天気だけ',
              ruby: [
                { base: '天', reading: 'てん' },
                { base: '気', reading: 'き' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Only work', vi: 'Chỉ công việc' },
              jp: '仕事だけ',
              ruby: [
                { base: '仕', reading: 'し' },
                { base: '事', reading: 'ごと' }
              ]
            },
            { id: 'd', label: { en: 'Recipes', vi: 'Công thức nấu ăn' }, jp: 'レシピ' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What does she do before meals?', vi: 'Trước bữa ăn chị ấy làm gì?' },
          jp: '食事の 前に 何を しますか。',
          ruby: [
            { base: '食', reading: 'しょく' },
            { base: '事', reading: 'じ' },
            { base: '前', reading: 'まえ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Washes her hands', vi: 'Rửa tay' },
              jp: '手を 洗います',
              ruby: [
                { base: '手', reading: 'て' },
                { base: '洗', reading: 'あら' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Takes a bath', vi: 'Tắm bồn' },
              jp: 'お風呂に 入ります',
              ruby: [
                { base: '風', reading: 'ふ' },
                { base: '呂', reading: 'ろ' },
                { base: '入', reading: 'はい' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Calls a friend', vi: 'Gọi bạn' },
              jp: '友達に 電話します',
              ruby: [
                { base: '友', reading: 'とも' },
                { base: '達', reading: 'だち' },
                { base: '電', reading: 'でん' },
                { base: '話', reading: 'わ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Drives a car', vi: 'Lái xe' },
              jp: '車を 運転します',
              ruby: [
                { base: '車', reading: 'くるま' },
                { base: '運', reading: 'うん' },
                { base: '転', reading: 'てん' }
              ]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson18-internet',
      title: { en: 'Booking online', vi: 'Đặt chỗ trên mạng' },
      titleJp: 'ネットで 予約',
      titleRuby: [
        { base: '予', reading: 'よ' },
        { base: '約', reading: 'やく' }
      ],
      lines: [
        {
          jp: 'ミラーさんは インターネットで ホテルを 予約する ことが できます。',
          romaji: 'Mirā-san wa intānetto de hoteru o yoyaku suru koto ga dekimasu.',
          meaning: {
            en: 'Mr. Miller can book a hotel on the Internet.',
            vi: 'Anh Miller có thể đặt khách sạn trên mạng.'
          },
          ruby: [
            { base: '予', reading: 'よ' },
            { base: '約', reading: 'やく' }
          ]
        },
        {
          jp: 'でも、カードで 払う ことが できません。現金で 払わなければ なりません。',
          romaji: 'Demo, kādo de harau koto ga dekimasen. Genkin de harawanakereba narimasen.',
          meaning: {
            en: 'But he cannot pay by card. He has to pay in cash.',
            vi: 'Nhưng không trả bằng thẻ được. Phải trả bằng tiền mặt.'
          },
          ruby: [
            { base: '払', reading: 'はら' },
            { base: '現', reading: 'げん' },
            { base: '金', reading: 'きん' },
            { base: '払', reading: 'はら' }
          ]
        },
        {
          jp: '出発の 1週間 前に 予約しました。',
          romaji: 'Shuppatsu no isshūkan mae ni yoyaku shimashita.',
          meaning: {
            en: 'He booked one week before departure.',
            vi: 'Anh ấy đặt trước một tuần so với ngày đi.'
          },
          ruby: [
            { base: '出', reading: 'しゅっ' },
            { base: '発', reading: 'ぱつ' },
            { base: '週', reading: 'しゅう' },
            { base: '間', reading: 'かん' },
            { base: '前', reading: 'まえ' },
            { base: '予', reading: 'よ' },
            { base: '約', reading: 'やく' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What can Mr. Miller do online?', vi: 'Anh Miller làm gì trên mạng?' },
          jp: 'ミラーさんは インターネットで 何が できますか。',
          ruby: [{ base: '何', reading: 'なに' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Book a hotel', vi: 'Đặt khách sạn' },
              jp: 'ホテルを 予約する',
              ruby: [
                { base: '予', reading: 'よ' },
                { base: '約', reading: 'やく' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Drive a car', vi: 'Lái xe' },
              jp: '車を 運転する',
              ruby: [
                { base: '車', reading: 'くるま' },
                { base: '運', reading: 'うん' },
                { base: '転', reading: 'てん' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Sing songs', vi: 'Hát' },
              jp: '歌を 歌う',
              ruby: [
                { base: '歌', reading: 'うた' },
                { base: '歌', reading: 'うた' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Wash clothes', vi: 'Giặt quần áo' },
              jp: '洗濯を する',
              ruby: [
                { base: '洗', reading: 'せん' },
                { base: '濯', reading: 'たく' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How can he pay?', vi: 'Anh ấy trả tiền thế nào?' },
          jp: 'どう 払いますか。',
          ruby: [{ base: '払', reading: 'はら' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Cash only', vi: 'Chỉ tiền mặt' },
              jp: '現金だけ',
              ruby: [
                { base: '現', reading: 'げん' },
                { base: '金', reading: 'きん' }
              ]
            },
            { id: 'b', label: { en: 'Card only', vi: 'Chỉ thẻ' }, jp: 'カードだけ' },
            { id: 'c', label: { en: 'Either way', vi: 'Cả hai đều được' }, jp: 'どちらでも' },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'When did he book?', vi: 'Anh ấy đặt khi nào?' },
          jp: 'いつ 予約しましたか。',
          ruby: [
            { base: '予', reading: 'よ' },
            { base: '約', reading: 'やく' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'One week before departure', vi: 'Một tuần trước khi đi' },
              jp: '出発の 1週間 前',
              ruby: [
                { base: '出', reading: 'しゅっ' },
                { base: '発', reading: 'ぱつ' },
                { base: '週', reading: 'しゅう' },
                { base: '間', reading: 'かん' },
                { base: '前', reading: 'まえ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'On the day of departure', vi: 'Ngày đi' },
              jp: '出発の 日',
              ruby: [
                { base: '出', reading: 'しゅっ' },
                { base: '発', reading: 'ぱつ' },
                { base: '日', reading: 'ひ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'One month after', vi: 'Một tháng sau' },
              jp: '1か月 あと',
              ruby: [{ base: '月', reading: 'げつ' }]
            },
            {
              id: 'd',
              label: { en: 'He did not book', vi: 'Không đặt' },
              jp: '予約して いません',
              ruby: [
                { base: '予', reading: 'よ' },
                { base: '約', reading: 'やく' }
              ]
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
      title: { en: 'Movement verbs', vi: 'Động tác chuyển động' },
      includeInQuiz: false,
      intro: {
        en: 'Common action verbs for describing physical movement.',
        vi: 'Động từ hành động thường gặp khi miêu tả chuyển động cơ thể.'
      },
      items: [
        {
          kana: 'とぶ',
          partOfSpeech: 'verb',
          kanji: '飛ぶ',
          romaji: 'tobu',
          meaning: { en: 'to fly', vi: 'bay' },
          ruby: [{ base: '飛', reading: 'と' }]
        },
        {
          kana: 'とぶ',
          partOfSpeech: 'verb',
          kanji: '跳ぶ',
          romaji: 'tobu',
          meaning: { en: 'to jump', vi: 'nhảy' },
          ruby: [{ base: '跳', reading: 'と' }]
        },
        {
          kana: 'のぼる',
          partOfSpeech: 'verb',
          kanji: '登る',
          romaji: 'noboru',
          meaning: { en: 'to climb', vi: 'leo, trèo' },
          ruby: [{ base: '登', reading: 'のぼ' }]
        },
        {
          kana: 'はしる',
          partOfSpeech: 'verb',
          kanji: '走る',
          romaji: 'hashiru',
          meaning: { en: 'to run', vi: 'chạy' },
          ruby: [{ base: '走', reading: 'はし' }]
        },
        {
          kana: 'およぐ',
          partOfSpeech: 'verb',
          kanji: '泳ぐ',
          romaji: 'oyogu',
          meaning: { en: 'to swim', vi: 'bơi' },
          ruby: [{ base: '泳', reading: 'およ' }]
        },
        {
          kana: 'もぐる',
          partOfSpeech: 'verb',
          romaji: 'moguru',
          meaning: { en: 'to dive, to go underwater', vi: 'lặn' }
        },
        {
          kana: 'とびこむ',
          partOfSpeech: 'verb',
          kanji: '飛び込む',
          romaji: 'tobikomu',
          meaning: { en: 'to jump into', vi: 'nhảy xuống' },
          ruby: [
            { base: '飛', reading: 'と' },
            { base: '込', reading: 'こ' }
          ]
        },
        {
          kana: 'さかだちする',
          partOfSpeech: 'verb',
          kanji: '逆立ちする',
          romaji: 'sakadachi suru',
          meaning: { en: 'to do a handstand', vi: 'lộn ngược, trồng cây chuối' },
          ruby: [
            { base: '逆', reading: 'さか' },
            { base: '立', reading: 'だ' }
          ]
        },
        {
          kana: 'はう',
          partOfSpeech: 'verb',
          romaji: 'hau',
          meaning: { en: 'to crawl', vi: 'bò, trườn' }
        },
        {
          kana: 'ける',
          partOfSpeech: 'verb',
          romaji: 'keru',
          meaning: { en: 'to kick', vi: 'đá (bằng chân)' }
        },
        {
          kana: 'ふる',
          partOfSpeech: 'verb',
          kanji: '振る',
          romaji: 'furu',
          meaning: { en: 'to wave, to shake', vi: 'vẫy' },
          ruby: [{ base: '振', reading: 'ふ' }]
        },
        {
          kana: 'もちあげる',
          partOfSpeech: 'verb',
          kanji: '持ち上げる',
          romaji: 'mochiageru',
          meaning: { en: 'to lift up', vi: 'nâng, nhấc' },
          ruby: [
            { base: '持', reading: 'も' },
            { base: '上', reading: 'あ' }
          ]
        },
        {
          kana: 'なげる',
          partOfSpeech: 'verb',
          kanji: '投げる',
          romaji: 'nageru',
          meaning: { en: 'to throw', vi: 'ném' },
          ruby: [{ base: '投', reading: 'な' }]
        },
        {
          kana: 'たたく',
          partOfSpeech: 'verb',
          romaji: 'tataku',
          meaning: { en: 'to hit, to strike', vi: 'đấm, đập, vỗ' }
        },
        {
          kana: 'ひく',
          partOfSpeech: 'verb',
          kanji: '引く',
          romaji: 'hiku',
          meaning: { en: 'to pull', vi: 'kéo' },
          ruby: [{ base: '引', reading: 'ひ' }]
        },
        {
          kana: 'おす',
          partOfSpeech: 'verb',
          kanji: '押す',
          romaji: 'osu',
          meaning: { en: 'to push', vi: 'đẩy' },
          ruby: [{ base: '押', reading: 'お' }]
        },
        {
          kana: 'まげる',
          partOfSpeech: 'verb',
          kanji: '曲げる',
          romaji: 'mageru',
          meaning: { en: 'to bend', vi: 'uốn, gập' },
          ruby: [{ base: '曲', reading: 'ま' }]
        },
        {
          kana: 'のばす',
          partOfSpeech: 'verb',
          kanji: '伸ばす',
          romaji: 'nobasu',
          meaning: { en: 'to stretch, to straighten', vi: 'duỗi thẳng, kéo dài' },
          ruby: [{ base: '伸', reading: 'の' }]
        },
        {
          kana: 'ころぶ',
          partOfSpeech: 'verb',
          kanji: '転ぶ',
          romaji: 'korobu',
          meaning: { en: 'to fall down, to trip', vi: 'ngã' },
          ruby: [{ base: '転', reading: 'ころ' }]
        },
        {
          kana: 'ふりむく',
          partOfSpeech: 'verb',
          kanji: '振り向く',
          romaji: 'furimuku',
          meaning: { en: 'to look back, to turn around', vi: 'ngoảnh lại' },
          ruby: [
            { base: '振', reading: 'ふ' },
            { base: '向', reading: 'む' }
          ]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'ふるさと',
          partOfSpeech: 'noun',
          kanji: '故郷',
          romaji: 'Furusato',
          meaning: {
            en: 'Furusato (song title meaning "hometown")',
            vi: 'Furusato (tên bài hát nghĩa là "quê nhà")'
          },
          ruby: [
            { base: '故', reading: 'ふる' },
            { base: '郷', reading: 'さと' }
          ]
        },
        {
          kana: 'ビートルズ',
          partOfSpeech: 'noun',
          romaji: 'Bītoruzu',
          meaning: { en: 'the Beatles (British band)', vi: 'Beatles (ban nhạc Anh)' }
        },
        {
          kana: 'あきはばら',
          partOfSpeech: 'noun',
          kanji: '秋葉原',
          romaji: 'Akihabara',
          meaning: { en: 'Akihabara (district in Tokyo)', vi: 'Akihabara (quận ở Tokyo)' },
          ruby: [
            { base: '秋', reading: 'あき' },
            { base: '葉', reading: 'は' },
            { base: '原', reading: 'ばら' }
          ]
        }
      ]
    }
  ]
};
