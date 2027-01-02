import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 38 (〜のは, 〜のが, 〜のを 忘れました, 〜のを 知っていますか, 〜のは N です). */
export const n4Lesson38: Lesson<Bilingual> = {
  id: 'lesson-38',
  number: 38,
  title: {
    vi: 'Tôi quên tắt đèn mất rồi',
    en: 'I forgot to turn off the light'
  },
  focus: {
    vi: 'Biến hành động thành danh từ với の, nói quên làm việc gì với 〜のを 忘れました, hỏi có biết một việc không với 〜のを 知っていますか và nhấn mạnh danh từ với 〜のは N です.',
    en: 'Turn actions into nouns with の, say what you forgot to do with 〜のを 忘れました, ask whether someone knows about something with 〜のを 知っていますか, and stress a noun with 〜のは N です.'
  },
  vocab: [
    {
      word: '{育|そだ}てます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nuôi (con), trồng (hoa, cây, ...)',
        en: 'to raise (a child), to grow (flowers, trees, ...)'
      }
    },
    {
      word: '{入|にゅう}{院|いん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhập viện',
        en: 'to go into the hospital'
      }
    },
    {
      word: '{退|たい}{院|いん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ra viện',
        en: 'to leave the hospital'
      }
    },
    {
      word: '{入|い}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bật [電源を〜: bật nguồn]',
        en: 'to turn on [電源を〜: to turn on the power]'
      }
    },
    {
      word: '{切|き}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tắt [電源を〜: tắt nguồn]',
        en: 'to turn off [電源を〜: to turn off the power]'
      }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khóa [かぎを〜: khóa cửa]',
        en: 'to lock [かぎを〜: to lock a door]'
      }
    },
    {
      word: 'つきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nói (dối) [うそを〜: nói dối]',
        en: 'to tell (a lie) [うそを〜: to tell a lie]'
      }
    },
    {
      word: '{気|き}{持|も}ちがいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'dễ chịu, sảng khoái',
        en: 'to feel good, to feel refreshed'
      }
    },
    {
      word: '{気|き}{持|も}ちが{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'ghê, thấy ghê (sâu bọ, mùi hôi, ...); khó chịu, buồn nôn',
        en: 'to be disgusting, creepy (a bug, a bad smell, ...); to feel sick'
      }
    },
    {
      word: '{大|おお}きな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'lớn, to (chỉ đứng ngay trước danh từ)',
        en: 'big, large (only right before a noun)'
      }
    },
    {
      word: '{小|ちい}さな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'bé, nhỏ (chỉ đứng ngay trước danh từ)',
        en: 'small, little (only right before a noun)'
      }
    },
    {
      word: '{赤|あか}ちゃん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'em bé',
        en: 'baby'
      }
    },
    {
      word: '{小|しょう}{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường tiểu học',
        en: 'elementary school'
      }
    },
    {
      word: '{中|ちゅう}{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường cấp hai',
        en: 'junior high school'
      }
    },
    {
      word: '{海|かい}{岸|がん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bờ biển',
        en: 'coast, seashore'
      }
    },
    {
      word: 'かな',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chữ kana',
        en: 'kana'
      }
    },
    {
      word: '{指|ゆび}{輪|わ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiếc nhẫn',
        en: 'ring (jewelry)'
      }
    },
    {
      word: '{電|でん}{源|げん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nguồn điện',
        en: 'power, power supply'
      }
    },
    {
      word: '{習|しゅう}{慣|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thói quen, tập quán',
        en: 'habit, custom'
      }
    },
    {
      word: '〜{製|せい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'hàng ~, do ~ sản xuất (tên nước, hãng, ...)',
        en: 'made in ~, made by ~ (a country, a company, ...)'
      }
    },
    {
      word: 'おととし',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'năm kia (hai năm trước)',
        en: 'the year before last'
      }
    },
    {
      word: '{回|かい}{覧|らん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tài liệu thông báo (chuyền tay nhau xem)',
        en: 'circular (a notice passed around)'
      }
    },
    {
      word: '{研|けん}{究|きゅう}{室|しつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phòng nghiên cứu, phòng làm việc của giáo sư',
        en: "professor's office, research room"
      }
    },
    {
      word: 'きちんと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'gọn gàng, đàng hoàng, đúng cách',
        en: 'neatly, properly'
      }
    },
    {
      word: '{整|せい}{理|り}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sắp xếp',
        en: 'to organize, to put in order'
      }
    },
    {
      word: '{方|ほう}{法|ほう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phương pháp',
        en: 'method'
      }
    },
    {
      word: '〜という',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'có tên gọi là ~',
        en: 'called ~, named ~'
      }
    },
    {
      word: '〜{冊|さつ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm sách, vở, ...',
        en: 'counter for books, notebooks, ...'
      }
    },
    {
      word: 'はんこ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con dấu',
        en: 'personal seal, stamp'
      }
    },
    {
      word: '{押|お}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đóng [はんこを〜: đóng dấu]',
        en: 'to stamp [はんこを〜: to stamp your seal]'
      }
    },
    {
      word: '{双|ふた}{子|ご}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cặp sinh đôi',
        en: 'twins'
      }
    },
    {
      word: '{姉|し}{妹|まい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chị em gái',
        en: 'sisters'
      }
    },
    {
      word: '〜{年|ねん}{生|せい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'học sinh lớp ~, sinh viên năm thứ ~',
        en: 'student in grade ~, ~-year student'
      }
    },
    {
      word: '{似|に}ています',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giống nhau, trông giống',
        en: 'to look alike, to look like'
      }
    },
    {
      word: '{性|せい}{格|かく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tính cách',
        en: 'personality'
      }
    },
    {
      word: 'おとなしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'hiền, trầm tính, ít nói',
        en: 'quiet, well-behaved'
      }
    },
    {
      word: '{優|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'hiền lành, dịu dàng (tính cách)',
        en: 'gentle, kind-hearted'
      }
    },
    {
      word: '{世|せ}{話|わ}をします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chăm sóc (trẻ em, người ốm, con vật, ...)',
        en: 'to take care of (a child, a sick person, an animal, ...)'
      }
    },
    {
      word: '〜{点|てん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ điểm (điểm thi, ...)',
        en: '~ points (on a test, ...)'
      }
    },
    {
      word: '{気|き}が{強|つよ}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'cứng cỏi, không chịu thua (tính cách)',
        en: 'strong-willed, unyielding'
      }
    },
    {
      word: 'けんかします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cãi nhau',
        en: 'to quarrel, to argue'
      }
    },
    {
      word: '{年|ねん}{齢|れい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tuổi tác',
        en: 'age'
      }
    },
    {
      word: 'しかた',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cách làm (một việc gì đó)',
        en: 'way of doing'
      }
    }
  ],
  phrases: [
    {
      word: 'あ、いけない。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'Ôi, chết rồi! (nói khi làm nhầm, quên hoặc làm hỏng việc gì)',
        en: 'Oh no! (said when you make a mistake, forget something or spoil something)'
      }
    },
    {
      word: '{整|せい}{理|り}するのが{好|す}きなんです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi thích sắp xếp đồ đạc.',
        en: 'I like organizing things.'
      }
    },
    {
      word: 'お{先|さき}に{失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi xin phép về trước.',
        en: 'Excuse me for leaving before you.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson38-watt',
      title: {
        vi: 'Giáo sư gọn gàng',
        en: 'A tidy professor'
      },
      summary: {
        vi: 'Nhân viên trường đại học đến phòng thầy Watt xin đóng dấu và trò chuyện với thầy.',
        en: "A university staff member visits Professor Watt's office for his seal, and they chat."
      },
      speakers: [
        {
          id: 'staff',
          name: '大学職員',
          gender: 'female'
        },
        {
          id: 'watt',
          name: 'ワット',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'ワット{先|せん}{生|せい}、{回|かい}{覧|らん}です。はんこをお{願|ねが}いします。',
          meaning: {
            vi: 'Thầy Watt ơi, có tập thông báo ạ. Nhờ thầy đóng dấu giúp tôi ạ.',
            en: 'Professor Watt, here is the circular. Could you stamp it with your seal, please?'
          }
        },
        {
          speakerId: 'watt',
          ja: 'あ、どうも。……はい、{押|お}しました。',
          meaning: {
            vi: 'À, cảm ơn chị. ... Đây, tôi đóng dấu rồi.',
            en: "Oh, thanks. ... There, I've stamped it."
          }
        },
        {
          speakerId: 'staff',
          ja: 'ありがとうございます。{研|けん}{究|きゅう}{室|しつ}はいつもきれいですね。{整|せい}{理|り}するのが{上手|じょうず}ですね。',
          meaning: {
            vi: 'Cảm ơn thầy. Phòng nghiên cứu lúc nào cũng ngăn nắp. Thầy khéo sắp xếp nhỉ.',
            en: "Thank you. Your office is always neat. You're good at organizing, aren't you?"
          }
        },
        {
          speakerId: 'watt',
          ja: '{整|せい}{理|り}するのが{好|す}きなんです。{本|ほん}もきちんと{並|なら}べています。',
          meaning: {
            vi: 'Tôi thích sắp xếp đồ đạc. Sách cũng được xếp ngay ngắn.',
            en: 'I like organizing things. I keep my books lined up neatly too.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'あ、「{上手|じょうず}な{整|せい}{理|り}の{方|ほう}{法|ほう}」という{本|ほん}を{書|か}いたのは、{先|せん}{生|せい}ですか？',
          meaning: {
            vi: 'A, thầy là người viết cuốn "Phương pháp sắp xếp khéo léo" ạ?',
            en: 'Oh, are you the one who wrote the book "How to Organize Things Well"?'
          }
        },
        {
          speakerId: 'watt',
          ja: 'ええ、そうです。よかったら、{１冊|いっさつ}どうぞ。',
          meaning: {
            vi: 'Vâng, đúng rồi. Nếu chị thích thì tôi tặng chị một quyển.',
            en: 'Yes, I am. Please take a copy if you like.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'いいんですか？ありがとうございます。',
          meaning: {
            vi: 'Thật ạ? Cảm ơn thầy.',
            en: 'Are you sure? Thank you very much.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dictionary ＋ のは Adj です',
      flashcardSentences: [
        {
          ja: '{朝|あさ}{早|はや}く{起|お}きるのは{大|たい}{変|へん}です。',
          meaning: {
            vi: 'Dậy sớm thật là vất vả. (cách nói thông dụng khi trò chuyện)',
            en: 'Getting up early in the morning is hard. (a common way to say it in conversation)'
          }
        },
        {
          ja: 'いろいろな{国|くに}の{人|ひと}と{話|はな}すのは{楽|たの}しいです。',
          meaning: {
            vi: 'Nói chuyện với người từ nhiều nước rất vui. (cách nói thông dụng khi trò chuyện)',
            en: 'Talking with people from many countries is fun. (a common way to say it in conversation)'
          }
        }
      ],
      clozes: [
        {
          before: '{漢|かん}{字|じ}の{意|い}{味|み}を{調|しら}べる',
          answer: 'の',
          after: 'は{楽|たの}しいです。',
          distractors: ['な', 'ので', 'から'],
          meaning: {
            vi: 'Tra nghĩa chữ Hán rất vui.',
            en: 'Looking up the meanings of kanji is fun.'
          }
        },
        {
          before: '{一人|ひとり}で{山|やま}に{登|のぼ}るの',
          answer: 'は',
          after: '{危|あぶ}ないです。',
          distractors: ['を', 'へ', 'と'],
          meaning: {
            vi: 'Leo núi một mình thì nguy hiểm.',
            en: 'Climbing a mountain alone is dangerous.'
          }
        },
        {
          before: '{朝|あさ}{早|はや}く',
          answer: '{散|さん}{歩|ぽ}する',
          after: 'のは{気|き}{持|も}ちがいいです。',
          distractors: ['{散|さん}{歩|ぽ}します', '{散|さん}{歩|ぽ}して', '{散|さん}{歩|ぽ}しよう'],
          meaning: {
            vi: 'Đi dạo sáng sớm thật dễ chịu.',
            en: 'Taking a walk early in the morning feels good.'
          }
        }
      ],
      title: {
        vi: 'Nhận xét về một việc',
        en: 'Commenting on an activity'
      },
      explanation: {
        vi: 'の biến một cụm động từ thành danh từ ("việc ..."), nên cụm đó gắn được trợ từ và đứng ở chỗ của danh từ. Trước の không dùng thể ます.\nThể nguyên dạng + のは + tính từ dùng để nhận xét về một việc. Tính từ hay gặp: {難|むずか}しい, {易|やさ}しい, おもしろい, {楽|たの}しい, {危|あぶ}ない, {大|たい}{変|へん} [な].\nテニスは おもしろいです chỉ nói chung là quần vợt thú vị. テニスを {見|み}るのは おもしろいです nói rõ là việc xem quần vợt thú vị.\nの ở đây gần nghĩa với [〜こと](n5-25: Plain form ＋ こと), khi trò chuyện hay dùng の hơn. Riêng [〜ことが できます](n5-18: N が できます / V-ことが できます), [〜たことが あります](n5-19: V-た ことが あります) và [{趣|しゅ}{味|み}は 〜ことです](n5-18: {私|わたし}の {趣|しゅ}{味|み}は N / V-こと です) thì phải dùng こと.',
        en: 'の turns a verb phrase into a noun ("doing ..."), so it can take a particle and go where a noun goes. Do not use the ます form before の.\nDictionary form + のは + adjective comments on an activity. Common adjectives: {難|むずか}しい, {易|やさ}しい, おもしろい, {楽|たの}しい, {危|あぶ}ない, {大|たい}{変|へん} [な].\nテニスは おもしろいです only says that tennis in general is interesting. テニスを {見|み}るのは おもしろいです makes it clear that watching tennis is interesting.\nHere の is close in meaning to [〜こと](n5-25: Plain form ＋ こと), and の is more common in conversation. But [〜ことが できます](n5-18: N が できます / V-ことが できます), [〜たことが あります](n5-19: V-た ことが あります) and [{趣|しゅ}{味|み}は 〜ことです](n5-18: {私|わたし}の {趣|しゅ}{味|み}は N / V-こと です) always need こと.'
      },
      examples: [
        {
          ja: '{絵|え}をかくのは{楽|たの}しいです。',
          meaning: {
            vi: 'Vẽ tranh rất vui.',
            en: 'Drawing pictures is fun.'
          }
        },
        {
          ja: 'テニスを{見|み}るのはおもしろいです。',
          meaning: {
            vi: 'Xem quần vợt rất thú vị.',
            en: 'Watching tennis is interesting.'
          }
        },
        {
          ja: '{一人|ひとり}でこの{荷|に}{物|もつ}を{運|はこ}ぶのは{無|む}{理|り}です。',
          meaning: {
            vi: 'Một mình thì không mang nổi chỗ hành lý này.',
            en: 'Carrying this luggage by yourself is impossible.'
          }
        }
      ]
    },
    {
      pattern: 'V-dictionary ＋ のが Adj です',
      flashcardSentences: [
        {
          ja: '{妹|いもうと}は{絵|え}をかくのが{上手|じょうず}です。',
          meaning: {
            vi: 'Em gái tôi vẽ giỏi.',
            en: 'My younger sister is good at drawing.'
          }
        },
        {
          ja: '{私|わたし}は{本|ほん}を{読|よ}むのが{好|す}きです。',
          meaning: {
            vi: 'Tôi thích đọc sách.',
            en: 'I like reading books.'
          }
        }
      ],
      clozes: [
        {
          before: '{東|とう}{京|きょう}の{人|ひと}は{歩|ある}くの',
          answer: 'が',
          after: '{速|はや}いです。',
          distractors: ['を', 'へ', 'と'],
          meaning: {
            vi: 'Người Tokyo đi bộ nhanh.',
            en: 'People in Tokyo walk fast.'
          }
        },
        {
          before: '{夫|おっと}は{花|はな}を{育|そだ}てる',
          answer: 'の',
          after: 'が{上手|じょうず}です。',
          distractors: ['な', 'もの', 'を'],
          meaning: {
            vi: 'Chồng tôi trồng hoa giỏi.',
            en: 'My husband is good at growing flowers.'
          }
        },
        {
          before: '{妹|いもうと}は{絵|え}を',
          answer: 'かく',
          after: 'のが{上手|じょうず}です。',
          distractors: ['かきます', 'かいて', 'かき'],
          meaning: {
            vi: 'Em gái tôi vẽ tranh giỏi.',
            en: 'My younger sister is good at drawing pictures.'
          }
        }
      ],
      title: {
        vi: 'Thích làm gì, giỏi làm gì',
        en: 'Liking or being good at doing something'
      },
      explanation: {
        vi: 'Thể nguyên dạng + のが + tính từ: nói thích, ghét, giỏi, kém hoặc nhanh, chậm ở việc gì. Tính từ hay gặp: {好|す}き, {嫌|きら}い, {上手|じょうず}, {下手|へた}, {速|はや}い, {遅|おそ}い.\nỞ mẫu [N が {好|す}きです](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です), trước が là danh từ ({花|はな}が {好|す}きです). Muốn nói thích làm việc gì thì thêm の sau động từ ({花|はな}を {育|そだ}てるのが {好|す}きです). Khi nói giỏi, kém, nhanh, chậm thì dùng の, không thay bằng こと ({歩|ある}くのが {速|はや}いです).',
        en: 'Dictionary form + のが + adjective says that someone likes, dislikes, is good or bad at, or is fast or slow at doing something. Common adjectives: {好|す}き, {嫌|きら}い, {上手|じょうず}, {下手|へた}, {速|はや}い, {遅|おそ}い.\nIn [N が {好|す}きです](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です), a noun comes before が ({花|はな}が {好|す}きです). To say that you like doing something, add の after the verb ({花|はな}を {育|そだ}てるのが {好|す}きです). To say that someone is good, bad, fast or slow at something, use の, not こと ({歩|ある}くのが {速|はや}いです).'
      },
      examples: [
        {
          ja: '{星|ほし}を{見|み}るのが{好|す}きです。',
          meaning: {
            vi: 'Tôi thích ngắm sao.',
            en: 'I like looking at the stars.'
          }
        },
        {
          ja: '{夫|おっと}は{花|はな}を{育|そだ}てるのが{上手|じょうず}です。',
          meaning: {
            vi: 'Chồng tôi trồng hoa giỏi.',
            en: 'My husband is good at growing flowers.'
          }
        },
        {
          ja: '{東|とう}{京|きょう}の{人|ひと}は{歩|ある}くのが{速|はや}いです。',
          meaning: {
            vi: 'Người Tokyo đi bộ nhanh.',
            en: 'People in Tokyo walk fast.'
          }
        }
      ]
    },
    {
      pattern: 'V-dictionary ＋ のを {忘|わす}れました',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}を{持|も}って{来|く}るのを{忘|わす}れました。',
          meaning: {
            vi: 'Tôi quên mang bài tập đến.',
            en: 'I forgot to bring my homework.'
          }
        },
        {
          ja: '{牛|ぎゅう}{乳|にゅう}を{買|か}うのを{忘|わす}れました。',
          meaning: {
            vi: 'Tôi quên mua sữa.',
            en: 'I forgot to buy milk.'
          }
        }
      ],
      clozes: [
        {
          before: '{車|くるま}の{窓|まど}を{閉|し}めるのを',
          answer: '{忘|わす}れました',
          after: '。',
          distractors: ['{忘|わす}れられました', '{覚|おぼ}えました', '{忘|わす}れません'],
          meaning: {
            vi: 'Tôi quên đóng cửa sổ xe ô tô.',
            en: 'I forgot to close the car window.'
          }
        },
        {
          before: '{電|でん}{気|き}を',
          answer: '{消|け}す',
          after: 'のを{忘|わす}れました。',
          distractors: ['{消|け}します', '{消|き}えて', '{消|き}えた'],
          meaning: {
            vi: 'Tôi quên tắt đèn.',
            en: 'I forgot to turn off the light.'
          }
        },
        {
          before: '{宿|しゅく}{題|だい}を{出|だ}す',
          answer: 'の',
          after: 'を{忘|わす}れてしまいました。',
          distractors: ['もの', 'ところ', 'ため'],
          meaning: {
            vi: 'Tôi lỡ quên nộp bài tập mất rồi.',
            en: 'Oh no, I forgot to hand in my homework.'
          }
        }
      ],
      title: {
        vi: 'Quên làm việc gì',
        en: 'Forgetting to do something'
      },
      explanation: {
        vi: 'Thể nguyên dạng + のを {忘|わす}れました nói rõ mình quên làm việc gì. {鍵|かぎ}を {忘|わす}れました là quên chìa khóa, còn {鍵|かぎ}を {掛|か}けるのを {忘|わす}れました là quên khóa cửa.\nTrước の dùng thể nguyên dạng, không dùng thể た, dù chuyện đã qua.',
        en: 'Dictionary form + のを {忘|わす}れました says exactly what you forgot to do. {鍵|かぎ}を {忘|わす}れました means you forgot your key, while {鍵|かぎ}を {掛|か}けるのを {忘|わす}れました means you forgot to lock the door.\nUse the dictionary form before の, not the た form, even though it is about the past.'
      },
      examples: [
        {
          ja: '{車|くるま}の{窓|まど}を{閉|し}めるのを{忘|わす}れました。',
          meaning: {
            vi: 'Tôi quên đóng cửa sổ ô tô.',
            en: 'I forgot to close the car window.'
          }
        },
        {
          ja: '{財|さい}{布|ふ}を{持|も}って{来|く}るのを{忘|わす}れました。',
          meaning: {
            vi: 'Tôi quên mang ví theo.',
            en: 'I forgot to bring my wallet.'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ のを {知|し}っていますか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんが{会|かい}{社|しゃ}をやめたのを{知|し}っていますか？',
          meaning: {
            vi: 'Anh/Chị có biết anh Tanaka đã nghỉ việc ở công ty không?',
            en: 'Do you know that Mr. Tanaka quit his job at the company?'
          }
        },
        {
          ja: 'はい、{知|し}っています。',
          meaning: {
            vi: 'Có, tôi biết. (trả lời câu "Anh/Chị có biết anh Tanaka đã nghỉ việc ở công ty không?")',
            en: 'Yes, I do. (the answer to "Do you know that Mr. Tanaka quit his job at the company?")'
          }
        },
        {
          ja: 'いいえ、{知|し}りませんでした。',
          meaning: {
            vi: 'Không, giờ tôi mới biết đấy. (trả lời câu "Anh/Chị có biết anh Tanaka đã nghỉ việc ở công ty không?")',
            en: 'No, I didn\'t know that. (the answer to "Do you know that Mr. Tanaka quit his job at the company?")'
          }
        },
        {
          ja: 'いいえ、{知|し}りません。',
          meaning: {
            vi: 'Không, tôi không biết. (trả lời câu "Anh/Chị có biết địa chỉ của anh Miller không?", nghe hỏi xong vẫn không biết)',
            en: 'No, I don\'t. (the answer to "Do you know Mr. Miller\'s address?", still not knowing it after the question)'
          }
        }
      ],
      clozes: [
        {
          before: '{宮|みや}{崎|ざき}さんに{赤|あか}ちゃんが{生|う}まれた',
          answer: 'の',
          after: 'を{知|し}っていますか？',
          distractors: ['もの', 'ところ', 'な'],
          meaning: {
            vi: 'Anh/Chị có biết chị Miyazaki đã sinh em bé không?',
            en: 'Do you know that Ms. Miyazaki had a baby?'
          }
        },
        {
          before: '{駅|えき}の{前|まえ}に{新|あたら}しい{店|みせ}ができたのを',
          answer: '{知|し}っていますか',
          after: '？',
          distractors: ['{知|し}りますか', '{知|し}らせますか', '{分|わ}かりますか'],
          meaning: {
            vi: 'Anh/Chị có biết trước ga mới mở một cửa hàng không?',
            en: 'Do you know that a new store opened in front of the station?'
          }
        },
        {
          before:
            '「{田|た}{中|なか}さんが{結|けっ}{婚|こん}するのを{知|し}っていますか？」「いいえ、',
          answer: '{知|し}りませんでした',
          after: '。」',
          distractors: ['{知|し}っていませんでした', '{知|し}っています', '{知|し}っていました'],
          meaning: {
            vi: 'Anh/Chị có biết anh Tanaka sắp kết hôn không? - Không, giờ tôi mới biết đấy.',
            en: "Do you know that Mr. Tanaka is getting married? - No, I didn't know that."
          }
        }
      ],
      title: {
        vi: 'Hỏi có biết việc gì không',
        en: 'Asking whether someone knows'
      },
      explanation: {
        vi: 'Thể thường + のを {知|し}っていますか hỏi người nghe có biết một sự việc không. Trước の dùng được cả việc đã xảy ra ({生|う}まれたの) và việc sắp xảy ra ({結|けっ}{婚|こん}するの). Tính từ な thì giữ な, danh từ thì thêm な (あした {休|やす}みなのを {知|し}って いますか). Chủ ngữ của sự việc đó dùng が, không dùng は. Ví dụ: {鈴|すず}{木|き}さんが {来|らい}{月|げつ} {結|けっ}{婚|こん}するのを {知|し}って いますか.',
        en: 'Plain form + のを {知|し}っていますか asks whether the listener knows about something. The part before の can be something that already happened ({生|う}まれたの) or something that is going to happen ({結|けっ}{婚|こん}するの). な-adjectives keep な, and nouns add な (あした {休|やす}みなのを {知|し}って いますか). The subject of the part before の takes が, not は. For example: {鈴|すず}{木|き}さんが {来|らい}{月|げつ} {結|けっ}{婚|こん}するのを {知|し}って いますか.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Biết thì trả lời はい、{知|し}っています. Không biết thì có hai cách:\n- いいえ、{知|し}りませんでした: trước đó không biết, nghe hỏi mới biết. Câu hỏi 〜のを {知|し}っていますか đã nói luôn sự việc, nên thường trả lời như vậy.\n- いいえ、{知|し}りません: nghe hỏi xong vẫn không biết. Ví dụ: được hỏi ミラーさんの {住|じゅう}{所|しょ}を {知|し}っていますか mà không biết địa chỉ.',
          en: 'If you know, answer はい、{知|し}っています. If you do not, there are two answers:\n- いいえ、{知|し}りませんでした: you did not know before, and you learn it from the question. The question 〜のを {知|し}っていますか already tells you the fact, so this is the usual answer.\n- いいえ、{知|し}りません: you still do not know after hearing the question. For example, someone asks ミラーさんの {住|じゅう}{所|しょ}を {知|し}っていますか and you do not know the address.'
        },
        examples: [
          {
            ja: '{宮|みや}{崎|ざき}さんに{赤|あか}ちゃんが{生|う}まれたのを{知|し}っていますか？',
            meaning: {
              vi: 'Anh có biết chị Miyazaki đã sinh em bé không?',
              en: 'Do you know that Ms. Miyazaki had a baby?'
            },
            dialogueGroup: 'qa-38-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{知|し}りませんでした。いつですか？',
            meaning: {
              vi: 'Không, giờ tôi mới biết đấy. Bao giờ thế chị?',
              en: "No, I didn't know that. When was it?"
            },
            dialogueGroup: 'qa-38-4-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Plain form ＋ のは N です',
      flashcardSentences: [
        {
          ja: '{初|はじ}めて{会|あ}ったのはいつですか？',
          meaning: {
            vi: 'Lần đầu tiên hai người gặp nhau là khi nào? (nhấn mạnh vào thời điểm)',
            en: 'When was it that you two first met? (stressing the time)'
          }
        },
        {
          ja: '{私|わたし}が{会|あ}いたいのは{田|た}{中|なか}さんです。',
          meaning: {
            vi: 'Người tôi muốn gặp là anh Tanaka. (nhấn mạnh đúng người đó, không phải người khác)',
            en: 'The one I want to see is Mr. Tanaka. (stressing that person and nobody else)'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}が{日|に}{本|ほん}へ{来|き}た',
          answer: 'のは',
          after: '{去|きょ}{年|ねん}の{３|さん}{月|がつ}です。',
          distractors: ['のを', 'ことは', 'ので'],
          meaning: {
            vi: 'Tôi sang Nhật là vào tháng 3 năm ngoái.',
            en: 'It was in March last year that I came to Japan.'
          }
        },
        {
          before: '{父|ちち}',
          answer: 'が',
          after: '{生|う}まれたのは{小|ちい}さな{村|むら}です。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Nơi bố tôi sinh ra là một ngôi làng nhỏ.',
            en: 'The place where my father was born is a small village.'
          }
        },
        {
          before: '{一|いち}{番|ばん}{大|たい}{切|せつ}',
          answer: 'な',
          after: 'のは{家|か}{族|ぞく}の{健|けん}{康|こう}です。',
          distractors: ['の', 'だ', 'で'],
          meaning: {
            vi: 'Điều quan trọng nhất là sức khỏe của gia đình.',
            en: "The most important thing is my family's health."
          }
        }
      ],
      title: {
        vi: 'Nhấn mạnh danh từ',
        en: 'Stressing a noun'
      },
      explanation: {
        vi: 'Dùng để nhấn mạnh một danh từ (N): nói trước điều người nghe đã biết, rồi mới nêu N là điều muốn cho biết hoặc muốn hỏi. Hay dùng để hỏi đúng một điều, hoặc để sửa lại điều người kia vừa nói.\nCách ghép trước のは:\n- Động từ, tính từ い: thể thường ({生|う}まれたのは, {欲|ほ}しいのは).\n- Tính từ な: giữ な ({大|たい}{切|せつ}なのは).\n- Danh từ: thêm な ({休|やす}みなのは).\nLưu ý:\n- Ở [mẫu のは + tính từ](n4-38: V-dictionary ＋ のは Adj です), sau のは là tính từ. Ở đây, sau のは là danh từ hoặc từ để hỏi ({生|う}まれたのは どこですか).\n- Chủ ngữ đứng trước のは dùng が, không dùng は ({父|ちち}が {生|う}まれたのは).\n- Ở mẫu này không thay の bằng こと được.',
        en: 'Use this to stress a noun (N): first say what the listener already knows, then give N, the thing you want to tell or ask about. It is often used to ask about exactly one thing, or to correct what the other person just said.\nWhat comes before のは:\n- Verbs, い-adjectives: plain form ({生|う}まれたのは, {欲|ほ}しいのは).\n- な-adjectives: keep な ({大|たい}{切|せつ}なのは).\n- Nouns: add な ({休|やす}みなのは).\nNote:\n- In the [のは + adjective](n4-38: V-dictionary ＋ のは Adj です) pattern, an adjective comes after のは. Here a noun or a question word comes after it ({生|う}まれたのは どこですか).\n- The subject before のは takes が, not は ({父|ちち}が {生|う}まれたのは).\n- In this pattern の cannot be replaced by こと.'
      },
      examples: [
        {
          ja: '{父|ちち}が{生|う}まれたのは{北|ほっ}{海|かい}{道|どう}の{小|ちい}さな{村|むら}です。',
          meaning: {
            vi: 'Nơi bố tôi sinh ra là một ngôi làng nhỏ ở Hokkaido.',
            en: 'The place where my father was born is a small village in Hokkaido.'
          }
        },
        {
          ja: '{私|わたし}が{欲|ほ}しいのはイタリア{製|せい}の{靴|くつ}です。',
          meaning: {
            vi: 'Thứ tôi muốn có là đôi giày của Ý.',
            en: 'What I want is a pair of Italian shoes.'
          }
        },
        {
          ja: '{一|いち}{番|ばん}{大|たい}{切|せつ}なのは{家|か}{族|ぞく}の{健|けん}{康|こう}です。',
          meaning: {
            vi: 'Điều quan trọng nhất là sức khỏe của gia đình.',
            en: "The most important thing is my family's health."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Khi người kia nói chưa đúng, trả lời いいえ rồi nói lại phần đúng bằng 〜のは N です.',
          en: 'When the other person has something wrong, answer いいえ and give the right part with 〜のは N です.'
        },
        examples: [
          {
            ja: 'そのネクタイはデパートで{買|か}ったんですか？',
            meaning: {
              vi: 'Cái cà vạt đó anh mua ở cửa hàng bách hóa à?',
              en: 'Did you buy that tie at a department store?'
            },
            dialogueGroup: 'qa-38-5-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{買|か}ったのは{駅|えき}{前|まえ}のスーパーです。',
            meaning: {
              vi: 'Không, tôi mua ở siêu thị trước ga.',
              en: 'No, it was at the supermarket in front of the station that I bought it.'
            },
            dialogueGroup: 'qa-38-5-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
