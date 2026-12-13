import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 14 (て形, 〜てください, 〜ています, 〜ましょうか). */
export const n5Lesson14: Lesson = {
  id: 'lesson-14',
  number: 14,
  title: {
    en: 'Requests and directions',
    vi: 'Yêu cầu và chỉ đường'
  },
  focus: {
    en: 'Make polite requests with 〜てください, describe ongoing actions with 〜ています, and offer help with 〜ましょうか.',
    vi: 'Yêu cầu lịch sự với 〜てください, nói hành động đang diễn ra với 〜ています, và đề nghị giúp với 〜ましょうか.'
  },
  vocab: [
    {
      kana: 'つけます',
      partOfSpeech: 'verb',
      kanji: '付けます',
      romaji: 'tsukemasu',
      meaning: { en: 'to turn on (light, air conditioner)', vi: 'bật (đèn, điều hòa)' },
      ruby: [{ base: '付', reading: 'つ' }]
    },
    {
      kana: 'けします',
      partOfSpeech: 'verb',
      kanji: '消します',
      romaji: 'keshimasu',
      meaning: { en: 'to turn off (light, air conditioner)', vi: 'tắt (đèn, điều hòa)' },
      ruby: [{ base: '消', reading: 'け' }]
    },
    {
      kana: 'あけます',
      partOfSpeech: 'verb',
      kanji: '開けます',
      romaji: 'akemasu',
      meaning: { en: 'to open (door, window)', vi: 'mở (cửa, cửa sổ)' },
      ruby: [{ base: '開', reading: 'あ' }]
    },
    {
      kana: 'しめます',
      partOfSpeech: 'verb',
      kanji: '閉めます',
      romaji: 'shimemasu',
      meaning: { en: 'to close (door, window)', vi: 'đóng (cửa, cửa sổ)' },
      ruby: [{ base: '閉', reading: 'し' }]
    },
    {
      kana: 'いそぎます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '急ぎます',
      romaji: 'isogimasu',
      meaning: { en: 'to hurry', vi: 'vội, gấp' },
      ruby: [{ base: '急', reading: 'いそ' }]
    },
    {
      kana: 'まちます',
      partOfSpeech: 'verb',
      kanji: '待ちます',
      romaji: 'machimasu',
      meaning: { en: 'to wait', vi: 'đợi, chờ' },
      ruby: [{ base: '待', reading: 'ま' }]
    },
    {
      kana: 'もちます',
      partOfSpeech: 'verb',
      kanji: '持ちます',
      romaji: 'mochimasu',
      meaning: { en: 'to hold, to carry', vi: 'mang, cầm' },
      ruby: [{ base: '持', reading: 'も' }]
    },
    {
      kana: 'とります',
      partOfSpeech: 'verb',
      kanji: '取ります',
      romaji: 'torimasu',
      meaning: { en: 'to pass, to hand (salt, an object)', vi: 'lấy, chuyển (muối, đồ vật)' },
      ruby: [{ base: '取', reading: 'と' }]
    },
    {
      kana: 'てつだいます',
      partOfSpeech: 'verb',
      kanji: '手伝います',
      romaji: 'tetsudaimasu',
      meaning: { en: 'to help (with a task)', vi: 'giúp (làm việc gì)' },
      ruby: [
        { base: '手', reading: 'て' },
        { base: '伝', reading: 'つだ' }
      ]
    },
    {
      kana: 'よびます',
      partOfSpeech: 'verb',
      kanji: '呼びます',
      romaji: 'yobimasu',
      meaning: { en: 'to call (a taxi, someone)', vi: 'gọi (taxi, ai đó)' },
      ruby: [{ base: '呼', reading: 'よ' }]
    },
    {
      kana: 'はなします',
      partOfSpeech: 'verb',
      kanji: '話します',
      romaji: 'hanashimasu',
      meaning: { en: 'to speak, to talk', vi: 'nói, nói chuyện' },
      ruby: [{ base: '話', reading: 'はな' }]
    },
    {
      kana: 'つかいます',
      partOfSpeech: 'verb',
      kanji: '使います',
      romaji: 'tsukaimasu',
      meaning: { en: 'to use', vi: 'dùng, sử dụng' },
      ruby: [{ base: '使', reading: 'つか' }]
    },
    {
      kana: 'とめます',
      partOfSpeech: 'verb',
      kanji: '止めます',
      romaji: 'tomemasu',
      meaning: { en: 'to stop, to park (a car)', vi: 'dừng, đỗ (xe)' },
      ruby: [{ base: '止', reading: 'と' }]
    },
    {
      kana: 'みせます',
      partOfSpeech: 'verb',
      kanji: '見せます',
      romaji: 'misemasu',
      meaning: { en: 'to show', vi: 'cho xem, trình' },
      ruby: [{ base: '見', reading: 'み' }]
    },
    {
      kana: 'おしえます',
      partOfSpeech: 'verb',
      kanji: '教えます',
      romaji: 'oshiemasu',
      meaning: {
        en: 'to tell, to teach (住所を～: tell an address)',
        vi: 'nói, cho biết (住所を～: nói địa chỉ)'
      },
      ruby: [{ base: '教', reading: 'おし' }]
    },
    {
      kana: 'すわります',
      partOfSpeech: 'verb',
      kanji: '座ります',
      romaji: 'suwarimasu',
      meaning: { en: 'to sit down', vi: 'ngồi' },
      ruby: [{ base: '座', reading: 'すわ' }]
    },
    {
      kana: 'たちます',
      partOfSpeech: 'verb',
      kanji: '立ちます',
      romaji: 'tachimasu',
      meaning: { en: 'to stand up', vi: 'đứng' },
      ruby: [{ base: '立', reading: 'た' }]
    },
    {
      kana: 'はいります',
      partOfSpeech: 'verb',
      kanji: '入ります',
      romaji: 'hairimasu',
      meaning: {
        en: 'to enter (喫茶店に～: enter a cafe)',
        vi: 'vào (喫茶店に～: vào quán giải khát)'
      },
      ruby: [{ base: '入', reading: 'はい' }]
    },
    {
      kana: 'でます',
      partOfSpeech: 'verb',
      kanji: '出ます',
      romaji: 'demasu',
      meaning: {
        en: 'to leave, to exit (喫茶店を～: leave a cafe)',
        vi: 'ra, ra khỏi (喫茶店を～: ra khỏi quán giải khát)'
      },
      ruby: [{ base: '出', reading: 'で' }]
    },
    {
      kana: 'ふります',
      partOfSpeech: 'verb',
      kanji: '降ります',
      romaji: 'furimasu',
      meaning: { en: 'to fall (rain, snow) (雨が～: rain)', vi: 'rơi (mưa, tuyết) (雨が～: mưa)' },
      ruby: [{ base: '降', reading: 'ふ' }]
    },
    {
      kana: 'コピーします',
      partOfSpeech: 'verb',
      romaji: 'kopī shimasu',
      meaning: { en: 'to copy, to photocopy', vi: 'copy, phô-tô' }
    },
    {
      kana: 'でんき',
      partOfSpeech: 'noun',
      kanji: '電気',
      romaji: 'denki',
      meaning: { en: 'electricity, electric light', vi: 'điện, đèn điện' },
      ruby: [
        { base: '電', reading: 'でん' },
        { base: '気', reading: 'き' }
      ]
    },
    {
      kana: 'エアコン',
      partOfSpeech: 'noun',
      romaji: 'eakon',
      meaning: { en: 'air conditioner', vi: 'máy điều hòa (nhiệt độ)' }
    },
    {
      kana: 'パスポート',
      partOfSpeech: 'noun',
      romaji: 'pasupōto',
      meaning: { en: 'passport', vi: 'hộ chiếu' }
    },
    {
      kana: 'なまえ',
      partOfSpeech: 'noun',
      kanji: '名前',
      romaji: 'namae',
      meaning: { en: 'name', vi: 'tên' },
      ruby: [
        { base: '名', reading: 'な' },
        { base: '前', reading: 'まえ' }
      ]
    },
    {
      kana: 'じゅうしょ',
      partOfSpeech: 'noun',
      kanji: '住所',
      romaji: 'jūsho',
      meaning: { en: 'address', vi: 'địa chỉ' },
      ruby: [
        { base: '住', reading: 'じゅう' },
        { base: '所', reading: 'しょ' }
      ]
    },
    {
      kana: 'ちず',
      partOfSpeech: 'noun',
      kanji: '地図',
      romaji: 'chizu',
      meaning: { en: 'map', vi: 'bản đồ' },
      ruby: [
        { base: '地', reading: 'ち' },
        { base: '図', reading: 'ず' }
      ]
    },
    {
      kana: 'しお',
      partOfSpeech: 'noun',
      kanji: '塩',
      romaji: 'shio',
      meaning: { en: 'salt', vi: 'muối' },
      ruby: [{ base: '塩', reading: 'しお' }]
    },
    {
      kana: 'さとう',
      partOfSpeech: 'noun',
      kanji: '砂糖',
      romaji: 'satō',
      meaning: { en: 'sugar', vi: 'đường ăn' },
      ruby: [
        { base: '砂', reading: 'さ' },
        { base: '糖', reading: 'とう' }
      ]
    },
    {
      kana: 'もんだい',
      partOfSpeech: 'noun',
      kanji: '問題',
      romaji: 'mondai',
      meaning: { en: 'question, problem', vi: 'câu hỏi, vấn đề' },
      ruby: [
        { base: '問', reading: 'もん' },
        { base: '題', reading: 'だい' }
      ]
    },
    {
      kana: 'こたえ',
      partOfSpeech: 'noun',
      kanji: '答え',
      romaji: 'kotae',
      meaning: { en: 'answer', vi: 'câu trả lời' },
      ruby: [{ base: '答', reading: 'こた' }]
    },
    {
      kana: 'よみかた',
      partOfSpeech: 'noun',
      kanji: '読み方',
      romaji: 'yomikata',
      meaning: { en: 'way of reading, how to read', vi: 'cách đọc' },
      ruby: [
        { base: '読', reading: 'よ' },
        { base: '方', reading: 'かた' }
      ]
    },
    {
      kana: '～かた',
      partOfSpeech: 'suffix',
      kanji: '～方',
      romaji: '~kata',
      meaning: { en: 'way of ~, how to ~', vi: 'cách ~' },
      ruby: [{ base: '方', reading: 'かた' }]
    },
    {
      kana: 'まっすぐ',
      partOfSpeech: 'adverb',
      romaji: 'massugu',
      meaning: { en: 'straight', vi: 'thẳng' }
    },
    {
      kana: 'ゆっくり',
      partOfSpeech: 'adverb',
      romaji: 'yukkuri',
      meaning: { en: 'slowly, leisurely', vi: 'chậm, thong thả' }
    },
    {
      kana: 'すぐ',
      partOfSpeech: 'adverb',
      romaji: 'sugu',
      meaning: { en: 'immediately, soon', vi: 'ngay, lập tức' }
    },
    {
      kana: 'また',
      partOfSpeech: 'adverb',
      romaji: 'mata',
      meaning: { en: 'again', vi: 'lại, lần nữa' }
    },
    {
      kana: 'あとで',
      partOfSpeech: 'adverb',
      romaji: 'ato de',
      meaning: { en: 'later', vi: 'sau, lát nữa' }
    },
    {
      kana: 'もう すこし',
      partOfSpeech: 'adverb',
      kanji: 'もう 少し',
      romaji: 'mō sukoshi',
      meaning: { en: 'a little more', vi: 'thêm một chút nữa' },
      ruby: [{ base: '少', reading: 'すこ' }]
    },
    {
      kana: 'もう ～',
      partOfSpeech: 'adverb',
      romaji: 'mō ~',
      meaning: { en: 'another ~, more ~', vi: 'thêm ~' }
    }
  ],
  phrases: [
    {
      kana: 'さあ',
      partOfSpeech: 'interjection',
      romaji: 'saa',
      meaning: { en: 'Come on, well then (encouraging)', vi: 'Thôi, nào (thúc giục, khuyến khích)' }
    },
    {
      kana: 'あれ？',
      partOfSpeech: 'interjection',
      romaji: 'are?',
      meaning: {
        en: 'Huh? (surprise at something unexpected)',
        vi: 'Ô? (ngạc nhiên khi thấy điều lạ)'
      }
    },
    {
      kana: 'しんごうを みぎへ まがってください。',
      partOfSpeech: 'expression',
      kanji: '信号を 右へ 曲がってください。',
      romaji: 'Shingō o migi e magatte kudasai.',
      meaning: {
        en: 'Please turn right at the traffic light.',
        vi: 'Anh/Chị hãy rẽ phải ở đèn tín hiệu.'
      },
      ruby: [
        { base: '信', reading: 'しん' },
        { base: '号', reading: 'ごう' },
        { base: '右', reading: 'みぎ' },
        { base: '曲', reading: 'ま' }
      ]
    },
    {
      kana: 'これで おねがいします。',
      partOfSpeech: 'expression',
      kanji: 'これで お願いします。',
      romaji: 'Kore de onegaishimasu.',
      meaning: { en: 'Here is the payment.', vi: 'Gửi anh tiền này.' },
      ruby: [{ base: '願', reading: 'ねが' }]
    },
    {
      kana: 'おつり',
      partOfSpeech: 'noun',
      kanji: 'お釣り',
      romaji: 'otsuri',
      meaning: { en: 'change (money returned)', vi: 'tiền thừa, tiền thối lại' },
      ruby: [{ base: '釣', reading: 'つ' }]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson14-taxi',
      title: { en: 'Taxi to Midoricho', vi: 'Taxi đến Midoricho' },
      speakers: [
        { id: 'karina', name: 'カリナ' },
        { id: 'driver', name: '運転手' }
      ],
      lines: [
        {
          speakerId: 'karina',
          jp: 'すみません。みどり町まで 連れて 行って ください。',
          romaji: 'Sumimasen. Midorichō made tsurete itte kudasai.',
          meaning: {
            en: 'Excuse me. Please take me to Midoricho.',
            vi: 'Xin lỗi. Làm ơn đưa tôi đến Midoricho.'
          },
          ruby: [
            { base: '町', reading: 'ちょう' },
            { base: '連', reading: 'つ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'driver',
          jp: 'はい、わかりました。',
          romaji: 'Hai, wakarimashita.',
          meaning: { en: 'Yes, understood.', vi: 'Vâng, tôi hiểu rồi.' },
          ruby: [{ base: '分', reading: 'わ' }]
        },
        {
          speakerId: 'karina',
          jp: 'すみませんが、あの 信号を 右へ 曲がって ください。',
          romaji: 'Sumimasen ga, ano shingō o migi e magatte kudasai.',
          meaning: {
            en: 'Excuse me, please turn right at that traffic light.',
            vi: 'Xin lỗi, anh hãy rẽ phải ở đèn tín hiệu kia.'
          },
          ruby: [
            { base: '信', reading: 'しん' },
            { base: '号', reading: 'ごう' },
            { base: '右', reading: 'みぎ' },
            { base: '曲', reading: 'ま' }
          ]
        },
        {
          speakerId: 'driver',
          jp: '右ですね。',
          romaji: 'Migi desu ne.',
          meaning: { en: 'Right, correct?', vi: 'Rẽ phải nhỉ?' },
          ruby: [{ base: '右', reading: 'みぎ' }]
        },
        {
          speakerId: 'driver',
          jp: 'まっすぐ 行きますね。',
          romaji: 'Massugu ikimasu ne.',
          meaning: { en: 'I will go straight, correct?', vi: 'Đi thẳng nhỉ?' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          speakerId: 'karina',
          jp: 'はい、まっすぐ 行って ください。',
          romaji: 'Hai, massugu itte kudasai.',
          meaning: { en: 'Yes, please keep going straight.', vi: 'Vâng, anh cứ đi thẳng.' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          speakerId: 'karina',
          jp: 'あの 花屋の 前で 止めて ください。',
          romaji: 'Ano hanaya no mae de tomete kudasai.',
          meaning: {
            en: 'Please stop in front of that flower shop.',
            vi: 'Anh dừng trước tiệm hoa kia.'
          },
          ruby: [
            { base: '花', reading: 'はな' },
            { base: '屋', reading: 'や' },
            { base: '前', reading: 'まえ' },
            { base: '止', reading: 'と' }
          ]
        },
        {
          speakerId: 'driver',
          jp: 'はい。1,800円です。',
          romaji: 'Hai. Sen hachi-hyaku en desu.',
          meaning: { en: 'Certainly. That is 1,800 yen.', vi: 'Vâng. Hết 1.800 yen.' },
          ruby: [{ base: '円', reading: 'えん' }]
        },
        {
          speakerId: 'karina',
          jp: 'はい、これで お願いします。',
          romaji: 'Hai, kore de onegaishimasu.',
          meaning: { en: 'Yes, here is the payment.', vi: 'Vâng, gửi anh tiền này.' },
          ruby: [{ base: '願', reading: 'ねが' }]
        },
        {
          speakerId: 'driver',
          jp: 'お釣りは 3,200円です。ありがとう ございました。',
          romaji: 'Otsuri wa san-zen nihyaku en desu. Arigatō gozaimashita.',
          meaning: {
            en: 'Your change is 3,200 yen. Thank you very much.',
            vi: 'Tiền thối 3.200 yen. Cảm ơn anh/chị.'
          },
          ruby: [
            { base: '釣', reading: 'つ' },
            { base: '円', reading: 'えん' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson14-office',
      title: { en: 'On the phone', vi: 'Đang gọi điện' },
      speakers: [
        { id: 'sato', name: '佐藤' },
        { id: 'colleague', name: '同僚' }
      ],
      lines: [
        {
          speakerId: 'colleague',
          jp: '佐藤さんは 今 どこですか。',
          romaji: 'Satō-san wa ima doko desu ka.',
          meaning: { en: 'Where is Ms. Sato now?', vi: 'Chị Sato bây giờ ở đâu?' },
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '今', reading: 'いま' }
          ]
        },
        {
          speakerId: 'sato',
          jp: '今 会議室で 松本さんと 話して います。',
          romaji: 'Ima kaigishitsu de Matsumoto-san to hanashite imasu.',
          meaning: {
            en: 'She is talking with Mr. Matsumoto in the meeting room now.',
            vi: 'Chị ấy đang nói chuyện với anh Matsumoto ở phòng họp.'
          },
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '室', reading: 'しつ' },
            { base: '松', reading: 'まつ' },
            { base: '本', reading: 'もと' },
            { base: '話', reading: 'はな' }
          ]
        },
        {
          speakerId: 'colleague',
          jp: 'そうですか。じゃ、あとで また 来ます。',
          romaji: 'Sō desu ka. Ja, ato de mata kimasu.',
          meaning: {
            en: 'I see. Then I will come again later.',
            vi: 'Vậy à. Thế tôi quay lại sau.'
          },
          ruby: [{ base: '来', reading: 'き' }]
        }
      ]
    },
    {
      id: 'conv-lesson14-help',
      title: { en: 'At the station', vi: 'Ở nhà ga' },
      speakers: [
        { id: 'lin', name: 'リン' },
        { id: 'ken', name: 'ケン' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: '荷物が 重いです。持ちましょうか。',
          romaji: 'Nimotsu ga omoi desu. Mochimashō ka.',
          meaning: {
            en: 'The luggage is heavy. Shall I carry it for you?',
            vi: 'Hành lý nặng quá. Tôi mang giúp anh nhé?'
          },
          ruby: [
            { base: '荷', reading: 'に' },
            { base: '物', reading: 'もつ' },
            { base: '重', reading: 'おも' },
            { base: '持', reading: 'も' }
          ]
        },
        {
          speakerId: 'ken',
          jp: 'すみません。お願いします。',
          romaji: 'Sumimasen. Onegaishimasu.',
          meaning: { en: 'Thank you. Please do.', vi: 'Cảm ơn. Nhờ anh.' },
          ruby: [{ base: '願', reading: 'ねが' }]
        },
        {
          speakerId: 'lin',
          jp: 'タクシーで 帰りますか。',
          romaji: 'Takushī de kaerimasu ka.',
          meaning: { en: 'Will you go home by taxi?', vi: 'Anh về bằng taxi à?' },
          ruby: [{ base: '帰', reading: 'かえ' }]
        },
        {
          speakerId: 'ken',
          jp: 'はい。駅まで 迎えに 来て もらいます。',
          romaji: 'Hai. Eki made mukae ni kite moraimasu.',
          meaning: {
            en: 'Yes. Someone will come to pick me up at the station.',
            vi: 'Vâng. Có người đến đón tôi ở ga.'
          },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '迎', reading: 'むか' },
            { base: '来', reading: 'き' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-て ください',
      flashcardSentences: [
        {
          jp: 'ここに 名前を 書いて ください。',
          romaji: 'Koko ni namae o kaite kudasai.',
          meaning: { en: 'Please write your name here.', vi: 'Vui lòng viết tên vào đây.' },
          ruby: [
            { base: '名', reading: 'な' },
            { base: '前', reading: 'まえ' },
            { base: '書', reading: 'か' }
          ]
        }
      ],
      highlights: ['て', 'ください'],
      title: { en: 'Please do (〜てください)', vi: 'Hãy ~ (〜てください)' },
      explanation: {
        en: 'Put the verb in the て form, then add ください to make a polite request or instruction: 書きます→書いて ください, 読みます→読んで ください, 食べます→食べて ください, 来ます→来て ください. How the て form is made depends on the verb group.',
        vi: 'Chia động từ sang thể て rồi thêm ください để yêu cầu hoặc chỉ thị lịch sự: 書きます→書いて ください, 読みます→読んで ください, 食べます→食べて ください, 来ます→来て ください. Cách đổi sang thể て tùy theo nhóm động từ.'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '読', reading: 'よ' },
        { base: '読', reading: 'よ' },
        { base: '食', reading: 'た' },
        { base: '食', reading: 'た' },
        { base: '来', reading: 'き' },
        { base: '来', reading: 'き' }
      ],
      link: {
        href: `${routes.practice.verbs.te}#guide`,
        label: {
          en: 'How to change the ます form to the て form',
          vi: 'Xem cách đổi từ thể ます sang thể て'
        }
      },
      examples: [
        {
          jp: 'ちょっと 待って ください。',
          romaji: 'Chotto matte kudasai.',
          meaning: { en: 'Please wait a moment.', vi: 'Anh/Chị vui lòng đợi một chút.' },
          ruby: [{ base: '待', reading: 'ま' }]
        },
        {
          jp: 'ボールペンで 名前を 書いて ください。',
          romaji: 'Bōrupen de namae o kaite kudasai.',
          meaning: {
            en: 'Please write your name with a ballpoint pen.',
            vi: 'Anh/Chị hãy viết tên bằng bút bi.'
          },
          ruby: [
            { base: '名', reading: 'な' },
            { base: '前', reading: 'まえ' },
            { base: '書', reading: 'か' }
          ]
        },
        {
          jp: 'すみませんが、この 漢字の 読み方を 教えて ください。',
          romaji: 'Sumimasen ga, kono kanji no yomikata o oshiete kudasai.',
          meaning: {
            en: 'Excuse me, please tell me how to read this kanji.',
            vi: 'Xin lỗi, hãy chỉ cho tôi cách đọc chữ Hán này.'
          },
          ruby: [
            { base: '漢', reading: 'かん' },
            { base: '字', reading: 'じ' },
            { base: '読', reading: 'よ' },
            { base: '方', reading: 'かた' },
            { base: '教', reading: 'おし' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て います',
      flashcardSentences: [
        {
          jp: '子供たちは 公園で 遊んで います。',
          romaji: 'Kodomotachi wa kōen de asonde imasu.',
          meaning: {
            en: 'The children are playing in the park.',
            vi: 'Bọn trẻ đang chơi ở công viên.'
          },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '供', reading: 'ども' },
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '遊', reading: 'あそ' }
          ]
        },
        {
          jp: '雨が 降って います。',
          romaji: 'Ame ga futte imasu.',
          meaning: { en: 'It is raining.', vi: 'Trời đang mưa.' },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ]
        }
      ],
      highlights: ['て', 'います', 'いません'],
      title: { en: 'Action in progress (〜ています)', vi: 'Đang ~ (〜ています)' },
      explanation: {
        en: 'V-て います shows an action happening now. Negative: 〜ていません. Also used for ongoing natural states (雨が降っています).',
        vi: 'V-て います diễn tả hành động đang xảy ra. Phủ định: 〜ていません. Cũng dùng cho trạng thái tự nhiên đang kéo dài (雨が降っています).'
      },
      explanationRuby: [
        { base: '雨', reading: 'あめ' },
        { base: '降', reading: 'ふ' }
      ],
      examples: [
        {
          jp: 'ミラーさんは 今 電話を かけて います。',
          romaji: 'Mirā-san wa ima denwa o kakete imasu.',
          meaning: { en: 'Mr. Miller is on the phone now.', vi: 'Anh Miller đang gọi điện thoại.' },
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '電', reading: 'でん' },
            { base: '話', reading: 'わ' }
          ]
        },
        {
          jp: '今 雨が 降っていますか。',
          romaji: 'Ima ame ga futte imasu ka.',
          meaning: { en: 'Is it raining now?', vi: 'Bây giờ trời có mưa không?' },
          dialogueGroup: 'rain',
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ]
        },
        {
          jp: 'はい、降っています。',
          romaji: 'Hai, futte imasu.',
          meaning: { en: 'Yes, it is raining.', vi: 'Có, trời đang mưa.' },
          dialogueGroup: 'rain',
          ruby: [{ base: '降', reading: 'ふ' }]
        },
        {
          jp: 'いいえ、降っていません。',
          romaji: 'Iie, futte imasen.',
          meaning: { en: 'No, it is not raining.', vi: 'Không, trời không mưa.' },
          dialogueGroup: 'rain',
          ruby: [{ base: '降', reading: 'ふ' }]
        }
      ]
    },
    {
      pattern: 'V-ましょうか',
      flashcardSentences: [
        {
          jp: '窓を 開けましょうか。',
          romaji: 'Mado o akemashō ka.',
          meaning: { en: 'Shall I open the window?', vi: 'Tôi mở cửa sổ nhé?' },
          ruby: [
            { base: '窓', reading: 'まど' },
            { base: '開', reading: 'あ' }
          ]
        },
        {
          jp: 'ええ、お願いします。',
          romaji: 'Ee, onegai shimasu.',
          meaning: {
            en: 'Yes, please. (answer to "Shall I open the window?")',
            vi: 'Vâng, nhờ bạn. (trả lời câu "Tôi mở cửa sổ nhé?")'
          },
          ruby: [{ base: '願', reading: 'ねが' }]
        },
        {
          jp: 'いいえ、けっこうです。',
          romaji: 'Iie, kekkō desu.',
          meaning: {
            en: 'No, thank you. (answer to "Shall I open the window?")',
            vi: 'Không, không cần đâu ạ. (trả lời câu "Tôi mở cửa sổ nhé?")'
          }
        }
      ],
      highlights: ['ましょうか'],
      title: { en: 'Shall I...? (〜ましょうか)', vi: 'Tôi ~ nhé? (〜ましょうか)' },
      explanation: {
        en: 'Use the ます-stem + ましょうか to offer to do something for the listener: 荷物を 持ちましょうか. To accept, say お願いします; to decline politely, say いいえ、けっこうです.',
        vi: 'Dùng gốc ます + ましょうか để đề nghị làm gì đó giúp người nghe: 荷物を 持ちましょうか. Nhận lời: お願いします; từ chối lịch sự: いいえ、けっこうです.'
      },
      explanationRuby: [
        { base: '荷', reading: 'に' },
        { base: '物', reading: 'もつ' },
        { base: '持', reading: 'も' },
        { base: '願', reading: 'ねが' }
      ],
      examples: [
        {
          jp: '荷物を 持ちましょうか。',
          romaji: 'Nimotsu o mochimashō ka.',
          meaning: { en: 'Shall I carry your luggage?', vi: 'Tôi mang hành lý giúp anh/chị nhé?' },
          ruby: [
            { base: '荷', reading: 'に' },
            { base: '物', reading: 'もつ' },
            { base: '持', reading: 'も' }
          ],
          dialogueGroup: 'luggage'
        },
        {
          jp: 'いいえ、結構です。タクシーで 帰ります。',
          romaji: 'Iie, kekkō desu. Takushī de kaerimasu.',
          meaning: {
            en: 'No thank you. I will go home by taxi.',
            vi: 'Không, tôi tự mang được. Tôi về bằng taxi.'
          },
          ruby: [
            { base: '結', reading: 'けっ' },
            { base: '構', reading: 'こう' },
            { base: '帰', reading: 'かえ' }
          ],
          dialogueGroup: 'luggage'
        },
        {
          jp: '駅まで 迎えに 行きましょうか。',
          romaji: 'Eki made mukae ni ikimashō ka.',
          meaning: {
            en: 'Shall I go to pick you up at the station?',
            vi: 'Tôi đến ga đón anh/chị nhé?'
          },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '迎', reading: 'むか' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'N が V',
      flashcardSentences: [
        {
          jp: 'あ、バスが 来ました。',
          romaji: 'A, basu ga kimashita.',
          meaning: { en: 'Oh, the bus is here.', vi: 'À, xe buýt đến rồi.' },
          ruby: [{ base: '来', reading: 'き' }]
        }
      ],
      highlights: ['が'],
      title: { en: 'Natural phenomena (N が V)', vi: 'Hiện tượng tự nhiên (N が V)' },
      explanation: {
        en: 'Use が (not は) with natural phenomena or objective facts: 雨が降ります, 風が吹きます. Also for noticing someone is absent: ミラーさんが いませんね.',
        vi: 'Dùng が (không phải は) với hiện tượng tự nhiên hoặc sự việc khách quan: 雨が降ります, 風が吹きます. Cũng dùng khi nhận ra ai đó vắng mặt: ミラーさんが いませんね.'
      },
      explanationRuby: [
        { base: '雨', reading: 'あめ' },
        { base: '降', reading: 'ふ' },
        { base: '風', reading: 'かぜ' },
        { base: '吹', reading: 'ふ' }
      ],
      examples: [
        {
          jp: '雨が 降っています。',
          romaji: 'Ame ga futte imasu.',
          meaning: { en: 'It is raining.', vi: 'Trời đang mưa.' },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ]
        },
        {
          jp: 'ミラーさんが いませんね。',
          romaji: 'Mirā-san ga imasen ne.',
          meaning: { en: 'Mr. Miller is not here, is he?', vi: 'Anh Miller không có ở đây nhỉ!' }
        }
      ]
    },
    {
      pattern: 'すみませんが',
      flashcardSentences: [
        {
          jp: 'すみませんが、ペンを 貸して ください。',
          romaji: 'Sumimasen ga, pen o kashite kudasai.',
          meaning: {
            en: 'Excuse me, could you lend me a pen?',
            vi: 'Xin lỗi, làm ơn cho tôi mượn cây bút.'
          },
          ruby: [{ base: '貸', reading: 'か' }]
        }
      ],
      highlights: ['すみませんが'],
      title: { en: 'Polite opener (すみませんが)', vi: 'Mở đầu lịch sự (すみませんが)' },
      explanation: {
        en: 'Start a request with すみませんが or 失礼ですが to soften the approach. It does not mean "but" here - it simply opens the sentence politely.',
        vi: 'Bắt đầu yêu cầu bằng すみませんが hoặc 失礼ですが để mở lời nhẹ nhàng. Ở đây không mang nghĩa "nhưng" - chỉ mở đầu câu lịch sự.'
      },
      explanationRuby: [
        { base: '失', reading: 'しつ' },
        { base: '礼', reading: 'れい' }
      ],
      examples: [
        {
          jp: 'すみませんが、塩を 取って ください。',
          romaji: 'Sumimasen ga, shio o totte kudasai.',
          meaning: {
            en: 'Excuse me, please pass the salt.',
            vi: 'Xin lỗi, anh/chị lấy giúp tôi muối.'
          },
          ruby: [
            { base: '塩', reading: 'しお' },
            { base: '取', reading: 'と' }
          ]
        },
        {
          jp: '失礼ですが、お名前は？',
          romaji: 'Shitsurei desu ga, o-namae wa?',
          meaning: { en: 'Excuse me, may I ask your name?', vi: 'Xin lỗi, anh/chị tên gì ạ?' },
          ruby: [
            { base: '失', reading: 'しつ' },
            { base: '礼', reading: 'れい' },
            { base: '名', reading: 'な' },
            { base: '前', reading: 'まえ' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson14-rain',
      title: { en: 'Before the meeting', vi: 'Trước cuộc họp' },
      titleJp: '会議の 前',
      titleRuby: [
        { base: '会', reading: 'かい' },
        { base: '議', reading: 'ぎ' },
        { base: '前', reading: 'まえ' }
      ],
      lines: [
        {
          jp: '今朝 雨が 降っていました。',
          romaji: 'Kesa ame ga futte imashita.',
          meaning: { en: 'It was raining this morning.', vi: 'Sáng nay trời đang mưa.' },
          ruby: [
            { base: '今', reading: 'け' },
            { base: '朝', reading: 'さ' },
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ]
        },
        {
          jp: '今は もう 降っていません。',
          romaji: 'Ima wa mō futte imasen.',
          meaning: { en: 'It is not raining anymore now.', vi: 'Bây giờ thì không mưa nữa.' },
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '降', reading: 'ふ' }
          ]
        },
        {
          jp: '会議室で 資料を コピーして います。',
          romaji: 'Kaigishitsu de shiryō o kopī shite imasu.',
          meaning: {
            en: 'They are photocopying materials in the meeting room.',
            vi: 'Mọi người đang phô-tô tài liệu ở phòng họp.'
          },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '室', reading: 'しつ' },
            { base: '資', reading: 'し' },
            { base: '料', reading: 'りょう' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Was it raining this morning?', vi: 'Sáng nay có mưa không?' },
          jp: '今朝 雨が 降っていましたか。',
          ruby: [
            { base: '今', reading: 'け' },
            { base: '朝', reading: 'さ' },
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ],
          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            },
            {
              id: 'd',
              label: { en: 'It will rain', vi: 'Sẽ mưa' },
              jp: 'これから 降ります',
              ruby: [{ base: '降', reading: 'ふ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Is it raining now?', vi: 'Bây giờ có mưa không?' },
          jp: '今 雨が 降っていますか。',
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ],
          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            { id: 'b', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            {
              id: 'c',
              label: { en: 'A little', vi: 'Một chút' },
              jp: '少しです',
              ruby: [{ base: '少', reading: 'すこ' }]
            },
            {
              id: 'd',
              label: { en: 'Snowing', vi: 'Có tuyết' },
              jp: '雪です',
              ruby: [{ base: '雪', reading: 'ゆき' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What are they doing in the meeting room?',
            vi: 'Ở phòng họp họ đang làm gì?'
          },
          jp: '会議室で 何を していますか。',
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '室', reading: 'しつ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            { id: 'a', label: { en: 'Photocopying', vi: 'Phô-tô' }, jp: 'コピーしています' },
            {
              id: 'b',
              label: { en: 'Eating lunch', vi: 'Ăn trưa' },
              jp: '昼ごはんを 食べています',
              ruby: [
                { base: '昼', reading: 'ひる' },
                { base: '食', reading: 'た' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Swimming', vi: 'Bơi' },
              jp: '泳いで います',
              ruby: [{ base: '泳', reading: 'およ' }]
            },
            {
              id: 'd',
              label: { en: 'Sleeping', vi: 'Ngủ' },
              jp: '寝ています',
              ruby: [{ base: '寝', reading: 'ね' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson14-map',
      title: { en: 'Finding an address', vi: 'Tìm địa chỉ' },
      titleJp: '住所を 探す',
      titleRuby: [
        { base: '住', reading: 'じゅう' },
        { base: '所', reading: 'しょ' },
        { base: '探', reading: 'さが' }
      ],
      lines: [
        {
          jp: 'すみませんが、地図を 見せて ください。',
          romaji: 'Sumimasen ga, chizu o misete kudasai.',
          meaning: { en: 'Excuse me, please show me the map.', vi: 'Xin lỗi, cho tôi xem bản đồ.' },
          ruby: [
            { base: '地', reading: 'ち' },
            { base: '図', reading: 'ず' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: 'この 住所は どこですか。',
          romaji: 'Kono jūsho wa doko desu ka.',
          meaning: { en: 'Where is this address?', vi: 'Địa chỉ này ở đâu?' },
          ruby: [
            { base: '住', reading: 'じゅう' },
            { base: '所', reading: 'しょ' }
          ]
        },
        {
          jp: 'まっすぐ 行って、2番目の 信号を 左へ 曲がって ください。',
          romaji: 'Massugu itte, ni-banme no shingō o hidari e magatte kudasai.',
          meaning: {
            en: 'Go straight, then turn left at the second traffic light.',
            vi: 'Đi thẳng, rồi rẽ trái ở đèn tín hiệu thứ hai.'
          },
          ruby: [
            { base: '行', reading: 'い' },
            { base: '番', reading: 'ばん' },
            { base: '目', reading: 'め' },
            { base: '信', reading: 'しん' },
            { base: '号', reading: 'ごう' },
            { base: '左', reading: 'ひだり' },
            { base: '曲', reading: 'ま' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does the person ask to see?', vi: 'Người đó nhờ xem gì?' },
          jp: '何を 見せて ほしいですか。',
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '見', reading: 'み' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A map', vi: 'Bản đồ' },
              jp: '地図',
              ruby: [
                { base: '地', reading: 'ち' },
                { base: '図', reading: 'ず' }
              ]
            },
            { id: 'b', label: { en: 'A passport', vi: 'Hộ chiếu' }, jp: 'パスポート' },
            { id: 'c', label: { en: 'A menu', vi: 'Thực đơn' }, jp: 'メニュー' },
            {
              id: 'd',
              label: { en: 'A ticket', vi: 'Vé' },
              jp: '切符',
              ruby: [
                { base: '切', reading: 'きっ' },
                { base: '符', reading: 'ぷ' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Which way to turn at the traffic light?',
            vi: 'Rẽ hướng nào ở đèn tín hiệu?'
          },
          jp: '信号を どちらへ 曲がりますか。',
          ruby: [
            { base: '信', reading: 'しん' },
            { base: '号', reading: 'ごう' },
            { base: '曲', reading: 'ま' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Left', vi: 'Trái' },
              jp: '左',
              ruby: [{ base: '左', reading: 'ひだり' }]
            },
            {
              id: 'b',
              label: { en: 'Right', vi: 'Phải' },
              jp: '右',
              ruby: [{ base: '右', reading: 'みぎ' }]
            },
            {
              id: 'c',
              label: { en: 'Back', vi: 'Quay lại' },
              jp: '戻ります',
              ruby: [{ base: '戻', reading: 'もど' }]
            },
            {
              id: 'd',
              label: { en: 'Stop', vi: 'Dừng' },
              jp: '止まります',
              ruby: [{ base: '止', reading: 'と' }]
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
      title: { en: 'At the station', vi: 'Ở nhà ga' },
      includeInQuiz: false,
      intro: {
        en: 'Signs and services you see around a train station.',
        vi: 'Biển báo và dịch vụ quanh nhà ga.'
      },
      items: [
        {
          kana: 'きっぷうりば',
          partOfSpeech: 'noun',
          kanji: '切符売り場',
          romaji: 'kippu uriba',
          meaning: { en: 'ticket counter', vi: 'chỗ bán vé' },
          ruby: [
            { base: '切', reading: 'きっ' },
            { base: '符', reading: 'ぷ' },
            { base: '売', reading: 'う' },
            { base: '場', reading: 'ば' }
          ]
        },
        {
          kana: 'じどうけんばいき',
          partOfSpeech: 'noun',
          kanji: '自動券売機',
          romaji: 'jidō kenbaiki',
          meaning: { en: 'ticket vending machine', vi: 'máy bán vé tự động' },
          ruby: [
            { base: '自', reading: 'じ' },
            { base: '動', reading: 'どう' },
            { base: '券', reading: 'けん' },
            { base: '売', reading: 'ばい' },
            { base: '機', reading: 'き' }
          ]
        },
        {
          kana: 'せいさんき',
          partOfSpeech: 'noun',
          kanji: '精算機',
          romaji: 'seisanki',
          meaning: { en: 'fare adjustment machine', vi: 'máy thanh toán tiền vé còn thiếu' },
          ruby: [
            { base: '精', reading: 'せい' },
            { base: '算', reading: 'さん' },
            { base: '機', reading: 'き' }
          ]
        },
        {
          kana: 'かいさつぐち',
          partOfSpeech: 'noun',
          kanji: '改札口',
          romaji: 'kaisatsuguchi',
          meaning: { en: 'ticket gate', vi: 'cửa soát vé' },
          ruby: [
            { base: '改', reading: 'かい' },
            { base: '札', reading: 'さつ' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'でぐち',
          partOfSpeech: 'noun',
          kanji: '出口',
          romaji: 'deguchi',
          meaning: { en: 'exit', vi: 'cửa ra' },
          ruby: [
            { base: '出', reading: 'で' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'いりぐち',
          partOfSpeech: 'noun',
          kanji: '入口',
          romaji: 'iriguchi',
          meaning: { en: 'entrance', vi: 'cửa vào' },
          ruby: [
            { base: '入', reading: 'いり' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'ひがしぐち',
          partOfSpeech: 'noun',
          kanji: '東口',
          romaji: 'higashiguchi',
          meaning: { en: 'east exit', vi: 'cửa Đông' },
          ruby: [
            { base: '東', reading: 'ひがし' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'にしぐち',
          partOfSpeech: 'noun',
          kanji: '西口',
          romaji: 'nishiguchi',
          meaning: { en: 'west exit', vi: 'cửa Tây' },
          ruby: [
            { base: '西', reading: 'にし' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'みなみぐち',
          partOfSpeech: 'noun',
          kanji: '南口',
          romaji: 'minamiguchi',
          meaning: { en: 'south exit', vi: 'cửa Nam' },
          ruby: [
            { base: '南', reading: 'みなみ' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'きたぐち',
          partOfSpeech: 'noun',
          kanji: '北口',
          romaji: 'kitaguchi',
          meaning: { en: 'north exit', vi: 'cửa Bắc' },
          ruby: [
            { base: '北', reading: 'きた' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'ちゅうおうぐち',
          partOfSpeech: 'noun',
          kanji: '中央口',
          romaji: 'chūōguchi',
          meaning: { en: 'central exit', vi: 'cửa Trung tâm' },
          ruby: [
            { base: '中', reading: 'ちゅう' },
            { base: '央', reading: 'おう' },
            { base: '口', reading: 'ぐち' }
          ]
        },
        {
          kana: 'ホーム',
          partOfSpeech: 'noun',
          romaji: 'hōmu',
          meaning: { en: 'platform', vi: 'sân ga' }
        },
        {
          kana: 'ばいてん',
          partOfSpeech: 'noun',
          kanji: '売店',
          romaji: 'baiten',
          meaning: { en: 'kiosk, shop', vi: 'quầy bán hàng, ki-ốt' },
          ruby: [
            { base: '売', reading: 'ばい' },
            { base: '店', reading: 'てん' }
          ]
        },
        {
          kana: 'コインロッカー',
          partOfSpeech: 'noun',
          romaji: 'koin rokkā',
          meaning: { en: 'coin locker', vi: 'hòm để đồ cho thuê bằng tiền xu' }
        },
        {
          kana: 'タクシーのりば',
          partOfSpeech: 'noun',
          kanji: 'タクシー乗り場',
          romaji: 'takushī noriba',
          meaning: { en: 'taxi stand', vi: 'điểm lên xe tắc-xi' },
          ruby: [
            { base: '乗', reading: 'の' },
            { base: '場', reading: 'ば' }
          ]
        },
        {
          kana: 'バスターミナル',
          partOfSpeech: 'noun',
          romaji: 'basu tāminaru',
          meaning: { en: 'bus terminal', vi: 'bến xe buýt' }
        },
        {
          kana: 'バスてい',
          partOfSpeech: 'noun',
          kanji: 'バス停',
          romaji: 'basutei',
          meaning: { en: 'bus stop', vi: 'điểm lên xuống xe buýt' },
          ruby: [{ base: '停', reading: 'てい' }]
        },
        {
          kana: 'とっきゅう',
          partOfSpeech: 'noun',
          kanji: '特急',
          romaji: 'tokkyū',
          meaning: { en: 'limited express', vi: 'tàu tốc hành đặc biệt' },
          ruby: [
            { base: '特', reading: 'とっ' },
            { base: '急', reading: 'きゅう' }
          ]
        },
        {
          kana: 'きゅうこう',
          partOfSpeech: 'noun',
          kanji: '急行',
          romaji: 'kyūkō',
          meaning: { en: 'express train', vi: 'tàu tốc hành' },
          ruby: [
            { base: '急', reading: 'きゅう' },
            { base: '行', reading: 'こう' }
          ]
        },
        {
          kana: 'かいそく',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
          kanji: '快速',
          romaji: 'kaisoku',
          meaning: { en: 'rapid (train)', vi: 'tàu nhanh' },
          ruby: [
            { base: '快', reading: 'かい' },
            { base: '速', reading: 'そく' }
          ]
        },
        {
          kana: 'じゅんきゅう',
          partOfSpeech: 'noun',
          kanji: '準急',
          romaji: 'junkyū',
          meaning: { en: 'semi-express', vi: 'tàu bán tốc hành' },
          ruby: [
            { base: '準', reading: 'じゅん' },
            { base: '急', reading: 'きゅう' }
          ]
        },
        {
          kana: 'ふつう',
          partOfSpeech: 'noun',
          kanji: '普通',
          romaji: 'futsū',
          meaning: { en: 'local (train)', vi: 'tàu thường, địa phương' },
          ruby: [
            { base: '普', reading: 'ふ' },
            { base: '通', reading: 'つう' }
          ]
        },
        {
          kana: 'じこくひょう',
          partOfSpeech: 'noun',
          kanji: '時刻表',
          romaji: 'jikokuhyō',
          meaning: { en: 'timetable', vi: 'bảng giờ chạy tàu' },
          ruby: [
            { base: '時', reading: 'じ' },
            { base: '刻', reading: 'こく' },
            { base: '表', reading: 'ひょう' }
          ]
        },
        {
          kana: '～はつ',
          partOfSpeech: 'suffix',
          kanji: '～発',
          romaji: '~hatsu',
          meaning: { en: 'departing from ~', vi: 'xuất phát từ ~' },
          ruby: [{ base: '発', reading: 'はつ' }]
        },
        {
          kana: '～ちゃく',
          partOfSpeech: 'suffix',
          kanji: '～着',
          romaji: '~chaku',
          meaning: { en: 'arriving at ~', vi: 'đến ~' },
          ruby: [{ base: '着', reading: 'ちゃく' }]
        },
        {
          kana: '～いき',
          partOfSpeech: 'suffix',
          kanji: '～行き',
          romaji: '~iki',
          meaning: { en: 'bound for ~', vi: 'đi ~' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          kana: 'ていきけん',
          partOfSpeech: 'noun',
          kanji: '定期券',
          romaji: 'teikiken',
          meaning: { en: 'commuter pass', vi: 'vé tháng' },
          ruby: [
            { base: '定', reading: 'てい' },
            { base: '期', reading: 'き' },
            { base: '券', reading: 'けん' }
          ]
        },
        {
          kana: 'かいすうけん',
          partOfSpeech: 'noun',
          kanji: '回数券',
          romaji: 'kaisūken',
          meaning: { en: 'coupon tickets', vi: 'vé giảm giá khi đi nhiều' },
          ruby: [
            { base: '回', reading: 'かい' },
            { base: '数', reading: 'すう' },
            { base: '券', reading: 'けん' }
          ]
        },
        {
          kana: 'かたみち',
          partOfSpeech: 'noun',
          kanji: '片道',
          romaji: 'katamichi',
          meaning: { en: 'one way', vi: 'một chiều' },
          ruby: [
            { base: '片', reading: 'かた' },
            { base: '道', reading: 'みち' }
          ]
        },
        {
          kana: 'おうふく',
          partOfSpeech: 'noun',
          kanji: '往復',
          romaji: 'ōfuku',
          meaning: { en: 'round trip', vi: 'hai chiều, đi và về' },
          ruby: [
            { base: '往', reading: 'おう' },
            { base: '復', reading: 'ふく' }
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
          kana: 'みどりちょう',
          partOfSpeech: 'noun',
          kanji: 'みどり町',
          romaji: 'Midorichō',
          meaning: { en: 'Midoricho (fictional town)', vi: 'Midoricho (thành phố giả định)' },
          ruby: [{ base: '町', reading: 'ちょう' }]
        }
      ]
    }
  ]
};
