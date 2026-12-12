import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 15 (ご家族はお元気ですか - permission, prohibition, 〜ています states). */
export const n5Lesson15: Lesson = {
  id: 'lesson-15',
  number: 15,
  title: {
    en: 'How is your family?',
    vi: 'Gia đình anh thế nào?'
  },
  focus: {
    en: 'Ask permission with 〜ても いいですか, express prohibition with 〜ては いけません, and describe states and occupations with 〜ています.',
    vi: 'Xin phép với 〜ても いいですか, nói cấm với 〜ては いけません, và miêu tả trạng thái và nghề nghiệp với 〜ています.'
  },
  vocab: [
    {
      kana: 'おきます',
      partOfSpeech: 'verb',
      kanji: '置きます',
      romaji: 'okimasu',
      meaning: { en: 'to put, to place', vi: 'đặt, để' },
      ruby: [{ base: '置', reading: 'お' }]
    },
    {
      kana: 'つくります',
      partOfSpeech: 'verb',
      kanji: '作ります',
      romaji: 'tsukurimasu',
      meaning: { en: 'to make, to produce', vi: 'làm, chế tạo, sản xuất' },
      ruby: [{ base: '作', reading: 'つく' }]
    },
    {
      kana: 'うります',
      partOfSpeech: 'verb',
      kanji: '売ります',
      romaji: 'urimasu',
      meaning: { en: 'to sell', vi: 'bán' },
      ruby: [{ base: '売', reading: 'う' }]
    },
    {
      kana: 'しります',
      partOfSpeech: 'verb',
      kanji: '知ります',
      romaji: 'shirimasu',
      meaning: {
        en: 'to get to know (state: 知っています / 知りません)',
        vi: 'biết (trạng thái: 知っています / 知りません)'
      },
      ruby: [{ base: '知', reading: 'し' }]
    },
    {
      kana: 'すみます',
      partOfSpeech: 'verb',
      kanji: '住みます',
      romaji: 'sumimasu',
      meaning: { en: 'to live, to reside', vi: 'sống, ở' },
      ruby: [{ base: '住', reading: 'す' }]
    },
    {
      kana: 'けんきゅうします',
      partOfSpeech: 'verb',
      kanji: '研究します',
      romaji: 'kenkyū shimasu',
      meaning: { en: 'to research', vi: 'nghiên cứu' },
      ruby: [
        { base: '研', reading: 'けん' },
        { base: '究', reading: 'きゅう' }
      ]
    },
    {
      kana: 'おもいだします',
      partOfSpeech: 'verb',
      kanji: '思い出します',
      romaji: 'omoidashimasu',
      meaning: { en: 'to remember, to recall', vi: 'nhớ ra' },
      ruby: [
        { base: '思', reading: 'おも' },
        { base: '出', reading: 'だ' }
      ]
    },
    {
      kana: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      romaji: 'irasshaimasu',
      meaning: {
        en: 'honorific for います / 行きます / 来ます (to be, to go, to come)',
        vi: 'kính ngữ của います / 行きます / 来ます (ở, đi, đến)'
      }
    },
    {
      kana: 'しりょう',
      partOfSpeech: 'noun',
      kanji: '資料',
      romaji: 'shiryō',
      meaning: { en: 'materials, documents', vi: 'tài liệu' },
      ruby: [
        { base: '資', reading: 'し' },
        { base: '料', reading: 'りょう' }
      ]
    },
    {
      kana: 'カタログ',
      partOfSpeech: 'noun',
      romaji: 'katarogu',
      meaning: { en: 'catalog', vi: 'ca-ta-lô' }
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
      kana: 'ふく',
      partOfSpeech: 'noun',
      kanji: '服',
      romaji: 'fuku',
      meaning: { en: 'clothes', vi: 'quần áo' },
      ruby: [{ base: '服', reading: 'ふく' }]
    },
    {
      kana: 'せいひん',
      partOfSpeech: 'noun',
      kanji: '製品',
      romaji: 'seihin',
      meaning: { en: 'product, manufactured goods', vi: 'sản phẩm' },
      ruby: [
        { base: '製', reading: 'せい' },
        { base: '品', reading: 'ひん' }
      ]
    },
    {
      kana: 'ソフト',
      partOfSpeech: 'noun',
      romaji: 'sofuto',
      meaning: { en: 'software', vi: 'phần mềm' }
    },
    {
      kana: 'でんしじしょ',
      partOfSpeech: 'noun',
      kanji: '電子辞書',
      romaji: 'denshi jisho',
      meaning: { en: 'electronic dictionary', vi: 'kim từ điển' },
      ruby: [
        { base: '電', reading: 'でん' },
        { base: '子', reading: 'し' },
        { base: '辞', reading: 'じ' },
        { base: '書', reading: 'しょ' }
      ]
    },
    {
      kana: 'けいざい',
      partOfSpeech: 'noun',
      kanji: '経済',
      romaji: 'keizai',
      meaning: { en: 'economy', vi: 'kinh tế' },
      ruby: [
        { base: '経', reading: 'けい' },
        { base: '済', reading: 'ざい' }
      ]
    },
    {
      kana: 'しやくしょ',
      partOfSpeech: 'noun',
      kanji: '市役所',
      romaji: 'shiyakusho',
      meaning: { en: 'city hall', vi: 'tòa thị chính' },
      ruby: [
        { base: '市', reading: 'し' },
        { base: '役', reading: 'やく' },
        { base: '所', reading: 'しょ' }
      ]
    },
    {
      kana: 'こうこう',
      partOfSpeech: 'noun',
      kanji: '高校',
      romaji: 'kōkō',
      meaning: { en: 'high school', vi: 'trường trung học phổ thông' },
      ruby: [
        { base: '高', reading: 'こう' },
        { base: '校', reading: 'こう' }
      ]
    },
    {
      kana: 'はいしゃ',
      partOfSpeech: 'noun',
      kanji: '歯医者',
      romaji: 'haisha',
      meaning: { en: 'dentist', vi: 'nha sĩ' },
      ruby: [
        { base: '歯', reading: 'は' },
        { base: '医', reading: 'い' },
        { base: '者', reading: 'しゃ' }
      ]
    },
    {
      kana: 'とこや',
      partOfSpeech: 'noun',
      kanji: '床屋',
      romaji: 'tokoya',
      meaning: { en: 'barbershop, barber', vi: 'tiệm cắt tóc nam, thợ cắt tóc' },
      ruby: [
        { base: '床', reading: 'とこ' },
        { base: '屋', reading: 'や' }
      ]
    },
    {
      kana: 'プレイガイド',
      partOfSpeech: 'noun',
      romaji: 'pureigaido',
      meaning: {
        en: 'ticket agency (concerts, sports)',
        vi: 'đại lý bán vé (ca nhạc, thể thao)'
      }
    },
    {
      kana: 'どくしん',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      kanji: '独身',
      romaji: 'dokushin',
      meaning: { en: 'single, unmarried', vi: 'độc thân' },
      ruby: [
        { base: '独', reading: 'どく' },
        { base: '身', reading: 'しん' }
      ]
    },
    {
      kana: 'せんもん',
      partOfSpeech: 'noun',
      kanji: '専門',
      romaji: 'senmon',
      meaning: { en: 'specialty, field of expertise', vi: 'chuyên môn, chuyên ngành' },
      ruby: [
        { base: '専', reading: 'せん' },
        { base: '門', reading: 'もん' }
      ]
    }
  ],
  phrases: [
    {
      kana: 'ごかぞくは おげんきですか。',
      partOfSpeech: 'expression',
      kanji: 'ご家族は お元気ですか。',
      romaji: 'Go-kazoku wa o-genki desu ka.',
      meaning: { en: 'How is your family?', vi: 'Gia đình anh/chị thế nào?' },
      ruby: [
        { base: '家', reading: 'か' },
        { base: '族', reading: 'ぞく' },
        { base: '元', reading: 'げん' },
        { base: '気', reading: 'き' }
      ]
    },
    {
      kana: 'みなさん',
      partOfSpeech: 'pronoun',
      kanji: '皆さん',
      romaji: 'minasan',
      meaning: { en: 'everyone, all of you', vi: 'mọi người, các anh/chị' },
      ruby: [{ base: '皆', reading: 'みな' }]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson15-family',
      title: { en: 'After the movie', vi: 'Sau buổi xem phim' },
      speakers: [
        { id: 'miller', name: 'ミラー' },
        { id: 'yamada', name: '山田' }
      ],
      lines: [
        {
          speakerId: 'miller',
          jp: '山田さん、ご家族は お元気ですか。',
          romaji: 'Yamada-san, go-kazoku wa o-genki desu ka.',
          meaning: {
            en: 'Mr. Yamada, how is your family?',
            vi: 'Anh Yamada, gia đình anh thế nào?'
          },
          ruby: [
            { base: '山', reading: 'やま' },
            { base: '田', reading: 'だ' },
            { base: '家', reading: 'か' },
            { base: '族', reading: 'ぞく' },
            { base: '元', reading: 'げん' },
            { base: '気', reading: 'き' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: 'ええ、元気です。ありがとう ございます。ミラーさんは？',
          romaji: 'Ee, genki desu. Arigatō gozaimasu. Mirā-san wa?',
          meaning: {
            en: 'Yes, they are fine. Thank you. And you, Mr. Miller?',
            vi: 'Vâng, khỏe cả. Cảm ơn anh. Còn anh Miller?'
          },
          ruby: [
            { base: '元', reading: 'げん' },
            { base: '気', reading: 'き' }
          ]
        },
        {
          speakerId: 'miller',
          jp: '私の 兄と 妹も 元気です。',
          romaji: 'Watashi no ani to imōto mo genki desu.',
          meaning: {
            en: 'My older brother and younger sister are fine too.',
            vi: 'Anh trai và em gái tôi cũng khỏe.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '兄', reading: 'あに' },
            { base: '妹', reading: 'いもうと' },
            { base: '元', reading: 'げん' },
            { base: '気', reading: 'き' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: 'そうですか。さっきの 映画は どうでしたか。',
          romaji: 'Sō desu ka. Sakki no eiga wa dō deshita ka.',
          meaning: {
            en: 'I see. How was the movie just now?',
            vi: 'Vậy à. Phim vừa rồi thế nào?'
          },
          ruby: [
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'とても 面白かったです。皆さんも 楽しそうでしたね。',
          romaji: 'Totemo omoshirokatta desu. Minasan mo tanoshisō deshita ne.',
          meaning: {
            en: 'It was very interesting. Everyone looked like they enjoyed it too.',
            vi: 'Rất hay. Mọi người cũng trông vui lắm nhỉ.'
          },
          ruby: [
            { base: '面', reading: 'おも' },
            { base: '白', reading: 'しろ' },
            { base: '皆', reading: 'みな' },
            { base: '楽', reading: 'たの' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: 'ええ。来週 また 行きましょう。',
          romaji: 'Ee. Raishū mata ikimashō.',
          meaning: { en: 'Yes. Let\u0027s go again next week.', vi: 'Ừ. Tuần sau đi nữa nhé.' },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '週', reading: 'しゅう' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson15-catalog',
      title: { en: 'At the product booth', vi: 'Ở quầy sản phẩm' },
      speakers: [
        { id: 'lee', name: 'イー' },
        { id: 'sato', name: '佐藤' }
      ],
      lines: [
        {
          speakerId: 'lee',
          jp: 'すみません。この カタログを 見ても いいですか。',
          romaji: 'Sumimasen. Kono katarogu o mite mo ii desu ka.',
          meaning: {
            en: 'Excuse me. May I look at this catalog?',
            vi: 'Xin lỗi. Tôi xem ca-ta-lô này được không?'
          },
          ruby: [{ base: '見', reading: 'み' }]
        },
        {
          speakerId: 'sato',
          jp: 'はい、どうぞ。',
          romaji: 'Hai, dōzo.',
          meaning: { en: 'Yes, go ahead.', vi: 'Vâng, mời anh.' }
        },
        {
          speakerId: 'lee',
          jp: 'この 製品の 資料も 見ても いいですか。',
          romaji: 'Kono seihin no shiryō mo mite mo ii desu ka.',
          meaning: {
            en: 'May I look at the materials for this product too?',
            vi: 'Tôi xem tài liệu của sản phẩm này nữa được không?'
          },
          ruby: [
            { base: '製', reading: 'せい' },
            { base: '品', reading: 'ひん' },
            { base: '資', reading: 'し' },
            { base: '料', reading: 'りょう' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          speakerId: 'sato',
          jp: 'ええ、見ても いいですよ。こちらに 置いて あります。',
          romaji: 'Ee, mite mo ii desu yo. Kochira ni oite arimasu.',
          meaning: {
            en: 'Yes, you may. They are placed here.',
            vi: 'Ừ, xem cũng được. Tài liệu để ở đây.'
          },
          ruby: [
            { base: '見', reading: 'み' },
            { base: '置', reading: 'お' }
          ]
        },
        {
          speakerId: 'lee',
          jp: 'ありがとう ございます。ソフトの 専門は 何ですか。',
          romaji: 'Arigatō gozaimasu. Sofuto no senmon wa nan desu ka.',
          meaning: {
            en: 'Thank you. What is your software specialty?',
            vi: 'Cảm ơn. Chuyên môn phần mềm của công ty là gì?'
          },
          ruby: [
            { base: '専', reading: 'せん' },
            { base: '門', reading: 'もん' },
            { base: '何', reading: 'なん' }
          ]
        },
        {
          speakerId: 'sato',
          jp: '経済の 資料を 作る ソフトです。',
          romaji: 'Keizai no shiryō o tsukuru sofuto desu.',
          meaning: {
            en: 'It is software for making economic materials.',
            vi: 'Là phần mềm làm tài liệu kinh tế.'
          },
          ruby: [
            { base: '経', reading: 'けい' },
            { base: '済', reading: 'ざい' },
            { base: '資', reading: 'し' },
            { base: '料', reading: 'りょう' },
            { base: '作', reading: 'つく' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson15-smoking',
      title: { en: 'No smoking here', vi: 'Cấm hút thuốc' },
      speakers: [
        { id: 'lin', name: 'リン' },
        { id: 'staff', name: '店員' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: 'すみません。ここで タバコを 吸っても いいですか。',
          romaji: 'Sumimasen. Koko de tabako o sutte mo ii desu ka.',
          meaning: {
            en: 'Excuse me. May I smoke here?',
            vi: 'Xin lỗi. Tôi hút thuốc ở đây được không?'
          },
          ruby: [{ base: '吸', reading: 'す' }]
        },
        {
          speakerId: 'staff',
          jp: 'いいえ、ここで 吸っては いけません。',
          romaji: 'Iie, koko de sutte wa ikemasen.',
          meaning: {
            en: 'No, you must not smoke here.',
            vi: 'Không, ở đây không được hút thuốc.'
          },
          ruby: [{ base: '吸', reading: 'す' }]
        },
        {
          speakerId: 'staff',
          jp: '喫煙所は あちらです。',
          romaji: 'Kitsuensho wa achira desu.',
          meaning: {
            en: 'The smoking area is over there.',
            vi: 'Khu hút thuốc ở phía kia.'
          },
          ruby: [
            { base: '喫', reading: 'きつ' },
            { base: '煙', reading: 'えん' },
            { base: '所', reading: 'しょ' }
          ]
        },
        {
          speakerId: 'lin',
          jp: 'わかりました。すみません。',
          romaji: 'Wakarimashita. Sumimasen.',
          meaning: { en: 'Understood. Sorry.', vi: 'Tôi hiểu rồi. Xin lỗi.' },
          ruby: [{ base: '分', reading: 'わ' }]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ても いいですか / V-ても いいです',
      answers: {
        explanation: {
          en: 'Yes: はい、いいです or ええ、いいですよ. No: すみません、ちょっと…… is the soft, usual refusal; you can also say sorry and give a reason or another way. いいえ、V-ては いけません is strong and states a rule, said by a teacher or staff; to a guest or someone above you it sounds like an order. Do not answer いいえ、よくないです.',
          vi: 'Đồng ý: はい、いいです hoặc ええ、いいですよ. Không cho phép: すみません、ちょっと…… là cách từ chối mềm, hay dùng nhất; cũng có thể xin lỗi rồi nêu lý do hoặc cách khác. いいえ、V-ては いけません thì mạnh, nêu quy định, do giáo viên hay nhân viên nói; nói với khách hay người trên thì nghe như ra lệnh. Không trả lời いいえ、よくないです.'
        },
        examples: [
          {
            jp: 'ええ、いいですよ。どうぞ。',
            romaji: 'Ee, ii desu yo. Dōzo.',
            meaning: { en: 'Sure, go ahead.', vi: 'Vâng, được chứ. Xin mời.' }
          },
          {
            jp: 'すみません、ちょっと……。',
            romaji: 'Sumimasen, chotto...',
            meaning: {
              en: 'Sorry, that is a bit... (a soft no)',
              vi: 'Xin lỗi, chắc là hơi khó... (từ chối khéo)'
            }
          },
          {
            jp: 'すみません、あとで 使って ください。',
            romaji: 'Sumimasen, ato de tsukatte kudasai.',
            meaning: { en: 'Sorry, please use it later.', vi: 'Xin lỗi, bạn dùng sau nhé.' },
            ruby: [{ base: '使', reading: 'つか' }]
          },
          {
            jp: 'いいえ、ここで 写真を 撮っては いけません。',
            romaji: 'Iie, koko de shashin o totte wa ikemasen.',
            meaning: {
              en: 'No, you may not take photos here.',
              vi: 'Không, ở đây không được chụp ảnh.'
            },
            ruby: [
              { base: '写', reading: 'しゃ' },
              { base: '真', reading: 'しん' },
              { base: '撮', reading: 'と' }
            ]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: 'この 辞書を 使っても いいですか。',
          romaji: 'Kono jisho o tsukatte mo ii desu ka.',
          meaning: {
            en: 'May I use this dictionary?',
            vi: 'Tôi dùng cuốn từ điển này được không?'
          },
          ruby: [
            { base: '辞', reading: 'じ' },
            { base: '書', reading: 'しょ' },
            { base: '使', reading: 'つか' }
          ]
        },
        {
          jp: 'ここで 写真を 撮っても いいです。',
          romaji: 'Koko de shashin o totte mo ii desu.',
          meaning: { en: 'You may take photos here.', vi: 'Ở đây bạn chụp ảnh cũng được.' },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          jp: 'ええ、いいですよ。',
          romaji: 'Ee, ii desu yo.',
          meaning: {
            en: 'Sure, go ahead. (answer to "May I use this dictionary?")',
            vi: 'Vâng, được chứ. (trả lời câu "Tôi dùng cuốn từ điển này được không?")'
          }
        },
        {
          jp: 'すみません、ちょっと……。',
          romaji: 'Sumimasen, chotto...',
          meaning: {
            en: 'Sorry, I\'d rather you didn\'t... (answer to "May I use this dictionary?")',
            vi: 'Xin lỗi, chắc là không được... (trả lời câu "Tôi dùng cuốn từ điển này được không?")'
          }
        },
        {
          jp: 'ここで タバコを 吸っても いいですか。',
          romaji: 'Koko de tabako o sutte mo ii desu ka.',
          meaning: { en: 'May I smoke here?', vi: 'Tôi hút thuốc ở đây được không?' },
          ruby: [{ base: '吸', reading: 'す' }]
        },
        {
          jp: 'いいえ、吸っては いけません。',
          romaji: 'Iie, sutte wa ikemasen.',
          meaning: {
            en: 'No, you may not smoke. (answer to "May I smoke here?", a rule stated by staff or a teacher)',
            vi: 'Không, không được hút. (trả lời câu "Tôi hút thuốc ở đây được không?", nêu quy định, nhân viên hay giáo viên nói)'
          },
          ruby: [{ base: '吸', reading: 'す' }]
        },
        {
          jp: 'すみません、外で 吸って ください。',
          romaji: 'Sumimasen, soto de sutte kudasai.',
          meaning: {
            en: 'Sorry, please smoke outside. (answer to "May I smoke here?", refusing gently)',
            vi: 'Xin lỗi, bạn ra ngoài hút nhé. (trả lời câu "Tôi hút thuốc ở đây được không?", từ chối nhẹ nhàng)'
          },
          ruby: [
            { base: '外', reading: 'そと' },
            { base: '吸', reading: 'す' }
          ]
        }
      ],
      highlights: ['ても', 'いい', 'です', 'か'],
      title: { en: 'Asking permission (〜ても いいですか)', vi: 'Xin phép (〜ても いいですか)' },
      explanation: {
        en: 'V-ても いいですか asks whether you may do something. V-ても いいです (without か) gives permission.',
        vi: 'V-ても いいですか hỏi có được làm gì không. V-ても いいです (không có か) cho phép.'
      },
      examples: [
        {
          jp: 'この カタログを 見ても いいですか。',
          romaji: 'Kono katarogu o mite mo ii desu ka.',
          meaning: { en: 'May I look at this catalog?', vi: 'Tôi xem ca-ta-lô này được không?' },
          dialogueGroup: 'catalog',
          ruby: [{ base: '見', reading: 'み' }]
        },
        {
          jp: 'はい、見ても いいですよ。',
          romaji: 'Hai, mite mo ii desu yo.',
          meaning: { en: 'Yes, you may.', vi: 'Vâng, xem cũng được.' },
          dialogueGroup: 'catalog',
          ruby: [{ base: '見', reading: 'み' }]
        },
        {
          jp: 'ここで 写真を 撮っても いいですか。',
          romaji: 'Koko de shashin o totte mo ii desu ka.',
          meaning: { en: 'May I take photos here?', vi: 'Tôi chụp ảnh ở đây được không?' },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ],
          dialogueGroup: 'photo'
        },
        {
          jp: 'ええ、撮っても いいです。',
          romaji: 'Ee, totte mo ii desu.',
          meaning: { en: 'Yes, you may take photos.', vi: 'Ừ, chụp cũng được.' },
          ruby: [{ base: '撮', reading: 'と' }],
          dialogueGroup: 'photo'
        }
      ]
    },
    {
      pattern: 'V-ては いけません',
      flashcardSentences: [
        {
          jp: '教室で 食べては いけません。',
          romaji: 'Kyōshitsu de tabete wa ikemasen.',
          meaning: { en: 'You must not eat in the classroom.', vi: 'Không được ăn trong lớp học.' },
          ruby: [
            { base: '教', reading: 'きょう' },
            { base: '室', reading: 'しつ' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      highlights: ['ては', 'いけません'],
      title: { en: 'Prohibition (〜ては いけません)', vi: 'Cấm (〜ては いけません)' },
      explanation: {
        en: 'V-ては いけません states that something is not allowed. Often seen on signs (e.g. 吸っては いけません). Spoken short form: だめです.',
        vi: 'V-ては いけません nói không được phép làm gì. Thường thấy trên biển báo (ví dụ 吸っては いけません). Nói ngắn: だめです.'
      },
      explanationRuby: [{ base: '吸', reading: 'す' }],
      examples: [
        {
          jp: 'ここで タバコを 吸っては いけません。',
          romaji: 'Koko de tabako o sutte wa ikemasen.',
          meaning: { en: 'You must not smoke here.', vi: 'Ở đây không được hút thuốc.' },
          ruby: [{ base: '吸', reading: 'す' }]
        },
        {
          jp: '図書館で 食べては いけません。',
          romaji: 'Toshokan de tabete wa ikemasen.',
          meaning: { en: 'You must not eat in the library.', vi: 'Trong thư viện không được ăn.' },
          ruby: [
            { base: '図', reading: 'と' },
            { base: '書', reading: 'しょ' },
            { base: '館', reading: 'かん' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          jp: 'この 部屋に 入っては いけません。',
          romaji: 'Kono heya ni haitte wa ikemasen.',
          meaning: { en: 'You must not enter this room.', vi: 'Không được vào phòng này.' },
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '入', reading: 'はい' }
          ]
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      flashcardSentences: [
        {
          jp: '姉は 結婚して います。',
          romaji: 'Ane wa kekkon shite imasu.',
          meaning: { en: 'My older sister is married.', vi: 'Chị gái tôi đã lập gia đình.' },
          ruby: [
            { base: '姉', reading: 'あね' },
            { base: '結', reading: 'けっ' },
            { base: '婚', reading: 'こん' }
          ]
        }
      ],
      highlights: ['て', 'います', 'いません'],
      title: { en: 'Resultant state (〜ています)', vi: 'Trạng thái kết quả (〜ています)' },
      explanation: {
        en: 'V-ています can describe a continuing state that resulted from a past action: 知っています (I know), 住んでいます (I live), 持っています (I have). Negative of 知る is 知りません, not 知っていません.',
        vi: 'V-ています có thể miêu tả trạng thái kéo dài do hành động trước đó: 知っています (tôi biết), 住んでいます (tôi sống), 持っています (tôi có). Phủ định của 知る là 知りません, không phải 知っていません.'
      },
      explanationRuby: [
        { base: '知', reading: 'し' },
        { base: '住', reading: 'す' },
        { base: '持', reading: 'も' },
        { base: '知', reading: 'し' },
        { base: '知', reading: 'し' },
        { base: '知', reading: 'し' }
      ],
      examples: [
        {
          jp: '私は その 人を 知っています。',
          romaji: 'Watashi wa sono hito o shitte imasu.',
          meaning: { en: 'I know that person.', vi: 'Tôi biết người đó.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '人', reading: 'ひと' },
            { base: '知', reading: 'し' }
          ]
        },
        {
          jp: 'すみません、知りません。',
          romaji: 'Sumimasen, shirimasen.',
          meaning: { en: 'Sorry, I do not know.', vi: 'Xin lỗi, tôi không biết.' },
          ruby: [{ base: '知', reading: 'し' }]
        },
        {
          jp: '今 大阪に 住んでいます。',
          romaji: 'Ima Ōsaka ni sunde imasu.',
          meaning: { en: 'I live in Osaka now.', vi: 'Bây giờ tôi sống ở Osaka.' },
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '大', reading: 'おお' },
            { base: '阪', reading: 'さか' },
            { base: '住', reading: 'す' }
          ]
        },
        {
          jp: '電子辞書を 持っていますか。',
          romaji: 'Denshi jisho o motte imasu ka.',
          meaning: {
            en: 'Do you have an electronic dictionary?',
            vi: 'Anh/chị có từ điển điện tử không?'
          },
          dialogueGroup: 'dict',
          ruby: [
            { base: '電', reading: 'でん' },
            { base: '子', reading: 'し' },
            { base: '辞', reading: 'じ' },
            { base: '書', reading: 'しょ' },
            { base: '持', reading: 'も' }
          ]
        },
        {
          jp: 'はい、持っています。',
          romaji: 'Hai, motte imasu.',
          meaning: { en: 'Yes, I have one.', vi: 'Có, tôi có.' },
          dialogueGroup: 'dict',
          ruby: [{ base: '持', reading: 'も' }]
        }
      ]
    },
    {
      pattern: 'V-ています (occupation)',
      flashcardSentences: [
        {
          jp: '兄は 銀行で 働いて います。',
          romaji: 'Ani wa ginkō de hataraite imasu.',
          meaning: {
            en: 'My older brother works at a bank.',
            vi: 'Anh trai tôi làm việc ở ngân hàng.'
          },
          ruby: [
            { base: '兄', reading: 'あに' },
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '働', reading: 'はたら' }
          ]
        }
      ],
      highlights: ['て', 'います'],
      title: { en: 'Occupation (〜ています)', vi: 'Nghề nghiệp (〜ています)' },
      explanation: {
        en: 'V-ています also describes what someone does for work: 作っています (makes), 働いています (works). Often used with a workplace: 工場で 作っています.',
        vi: 'V-ています cũng nói nghề nghiệp: 作っています (làm/chế tạo), 働いています (làm việc). Thường kèm nơi làm việc: 工場で 作っています.'
      },
      explanationRuby: [
        { base: '作', reading: 'つく' },
        { base: '働', reading: 'はたら' },
        { base: '工', reading: 'こう' },
        { base: '場', reading: 'じょう' },
        { base: '作', reading: 'つく' }
      ],
      examples: [
        {
          jp: '父は 工場で 服を 作っています。',
          romaji: 'Chichi wa kōjō de fuku o tsukutte imasu.',
          meaning: {
            en: 'My father makes clothes at a factory.',
            vi: 'Bố tôi làm quần áo ở nhà máy.'
          },
          ruby: [
            { base: '父', reading: 'ちち' },
            { base: '工', reading: 'こう' },
            { base: '場', reading: 'じょう' },
            { base: '服', reading: 'ふく' },
            { base: '作', reading: 'つく' }
          ]
        },
        {
          jp: '兄は 銀行で 働いています。',
          romaji: 'Ani wa ginkō de hataraitte imasu.',
          meaning: { en: 'My older brother works at a bank.', vi: 'Anh trai tôi làm ở ngân hàng.' },
          ruby: [
            { base: '兄', reading: 'あに' },
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '働', reading: 'はたら' }
          ]
        },
        {
          jp: '佐藤さんは 大学で 経済を 研究しています。',
          romaji: 'Satō-san wa daigaku de keizai o kenkyū shite imasu.',
          meaning: {
            en: 'Ms. Sato researches economics at the university.',
            vi: 'Chị Sato nghiên cứu kinh tế ở trường đại học.'
          },
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '大', reading: 'だい' },
            { base: '学', reading: 'がく' },
            { base: '経', reading: 'けい' },
            { base: '済', reading: 'ざい' },
            { base: '研', reading: 'けん' },
            { base: '究', reading: 'きゅう' }
          ]
        }
      ]
    },
    {
      pattern: 'N に V',
      flashcardSentences: [
        {
          jp: '駅で 電車に 乗ります。',
          romaji: 'Eki de densha ni norimasu.',
          meaning: { en: 'I get on the train at the station.', vi: 'Tôi lên tàu điện ở nhà ga.' },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '電', reading: 'でん' },
            { base: '車', reading: 'しゃ' },
            { base: '乗', reading: 'の' }
          ]
        }
      ],
      highlights: ['に'],
      title: { en: 'Enter or sit (N に V)', vi: 'Vào hoặc ngồi (N に V)' },
      explanation: {
        en: 'Use に with verbs of entering or sitting to mark the destination: 喫茶店に 入ります (enter a cafe), いすに 座ります (sit on a chair).',
        vi: 'Dùng に với động từ vào hoặc ngồi để chỉ đích đến: 喫茶店に 入ります (vào quán giải khát), いすに 座ります (ngồi trên ghế).'
      },
      explanationRuby: [
        { base: '喫', reading: 'きっ' },
        { base: '茶', reading: 'さ' },
        { base: '店', reading: 'てん' },
        { base: '入', reading: 'はい' },
        { base: '座', reading: 'すわ' }
      ],
      examples: [
        {
          jp: '喫茶店に 入ります。',
          romaji: 'Kissaten ni hairimasu.',
          meaning: { en: 'I enter the cafe.', vi: 'Tôi vào quán giải khát.' },
          ruby: [
            { base: '喫', reading: 'きっ' },
            { base: '茶', reading: 'さ' },
            { base: '店', reading: 'てん' },
            { base: '入', reading: 'はい' }
          ]
        },
        {
          jp: 'ここに 座ります。',
          romaji: 'Koko ni suwarimasu.',
          meaning: { en: 'I sit here.', vi: 'Tôi ngồi ở đây.' },
          ruby: [{ base: '座', reading: 'すわ' }]
        },
        {
          jp: '会議室に 入って ください。',
          romaji: 'Kaigishitsu ni haite kudasai.',
          meaning: { en: 'Please enter the meeting room.', vi: 'Anh/chị hãy vào phòng họp.' },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '室', reading: 'しつ' },
            { base: '入', reading: 'はい' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      flashcardSentences: [
        {
          jp: '箱に 本を 入れます。',
          romaji: 'Hako ni hon o iremasu.',
          meaning: { en: 'I put the books in the box.', vi: 'Tôi bỏ sách vào hộp.' },
          ruby: [
            { base: '箱', reading: 'はこ' },
            { base: '本', reading: 'ほん' },
            { base: '入', reading: 'い' }
          ]
        }
      ],
      highlights: ['に', 'を'],
      title: { en: 'Place on/in (N1 に N2 を V)', vi: 'Đặt vào/lên (N1 に N2 を V)' },
      explanation: {
        en: 'N1 に N2 を V marks where something is placed or written: ここに 車を 止めて (park the car here), この 紙に 住所を 書いて (write the address on this paper).',
        vi: 'N1 に N2 を V chỉ nơi đặt hoặc viết: ここに 車を 止めて (đỗ xe ở đây), この 紙に 住所を 書いて (viết địa chỉ lên giấy này).'
      },
      explanationRuby: [
        { base: '車', reading: 'くるま' },
        { base: '止', reading: 'と' },
        { base: '紙', reading: 'かみ' },
        { base: '住', reading: 'じゅう' },
        { base: '所', reading: 'しょ' },
        { base: '書', reading: 'か' }
      ],
      examples: [
        {
          jp: 'ここに 車を 止めて ください。',
          romaji: 'Koko ni kuruma o tomete kudasai.',
          meaning: { en: 'Please park the car here.', vi: 'Anh/chị hãy đỗ xe ở đây.' },
          ruby: [
            { base: '車', reading: 'くるま' },
            { base: '止', reading: 'と' }
          ]
        },
        {
          jp: 'この 紙に 名前と 住所を 書いて ください。',
          romaji: 'Kono kami ni namae to jūsho o kaite kudasai.',
          meaning: {
            en: 'Please write your name and address on this paper.',
            vi: 'Anh/chị hãy viết tên và địa chỉ lên giấy này.'
          },
          ruby: [
            { base: '紙', reading: 'かみ' },
            { base: '名', reading: 'な' },
            { base: '前', reading: 'まえ' },
            { base: '住', reading: 'じゅう' },
            { base: '所', reading: 'しょ' },
            { base: '書', reading: 'か' }
          ]
        },
        {
          jp: '机の 上に 資料を 置いて ください。',
          romaji: 'Tsukue no ue ni shiryō o oite kudasai.',
          meaning: {
            en: 'Please place the materials on the desk.',
            vi: 'Anh/chị hãy đặt tài liệu lên bàn.'
          },
          ruby: [
            { base: '机', reading: 'つくえ' },
            { base: '上', reading: 'うえ' },
            { base: '資', reading: 'し' },
            { base: '料', reading: 'りょう' },
            { base: '置', reading: 'お' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson15-researcher',
      title: { en: 'Where Ms. Lee lives and works', vi: 'Nơi ở và công việc của chị Lee' },
      titleJp: 'イーさんの 仕事と 家',
      titleRuby: [
        { base: '仕', reading: 'し' },
        { base: '事', reading: 'ごと' },
        { base: '家', reading: 'いえ' }
      ],
      lines: [
        {
          jp: 'イーさんは 今 横浜に 住んでいます。',
          romaji: 'Ī-san wa ima Yokohama ni sunde imasu.',
          meaning: {
            en: 'Ms. Lee lives in Yokohama now.',
            vi: 'Chị Lee bây giờ sống ở Yokohama.'
          },
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '横', reading: 'よこ' },
            { base: '浜', reading: 'はま' },
            { base: '住', reading: 'す' }
          ]
        },
        {
          jp: '大学で 経済を 研究しています。',
          romaji: 'Daigaku de keizai o kenkyū shite imasu.',
          meaning: {
            en: 'She researches economics at the university.',
            vi: 'Cô ấy nghiên cứu kinh tế ở trường đại học.'
          },
          ruby: [
            { base: '大', reading: 'だい' },
            { base: '学', reading: 'がく' },
            { base: '経', reading: 'けい' },
            { base: '済', reading: 'ざい' },
            { base: '研', reading: 'けん' },
            { base: '究', reading: 'きゅう' }
          ]
        },
        {
          jp: '独身で、家族は 中国に います。',
          romaji: 'Dokushin de, kazoku wa Chūgoku ni imasu.',
          meaning: {
            en: 'She is single; her family is in China.',
            vi: 'Cô ấy độc thân; gia đình ở Trung Quốc.'
          },
          ruby: [
            { base: '独', reading: 'どく' },
            { base: '身', reading: 'しん' },
            { base: '家', reading: 'か' },
            { base: '族', reading: 'ぞく' },
            { base: '中', reading: 'ちゅう' },
            { base: '国', reading: 'ごく' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where does Ms. Lee live now?', vi: 'Chị Lee bây giờ sống ở đâu?' },
          jp: 'イーさんは 今 どこに 住んでいますか。',
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '住', reading: 'す' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Yokohama', vi: 'Yokohama' },
              jp: '横浜',
              ruby: [
                { base: '横', reading: 'よこ' },
                { base: '浜', reading: 'はま' }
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
              label: { en: 'China', vi: 'Trung Quốc' },
              jp: '中国',
              ruby: [
                { base: '中', reading: 'ちゅう' },
                { base: '国', reading: 'ごく' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              jp: '東京',
              ruby: [
                { base: '東', reading: 'とう' },
                { base: '京', reading: 'きょう' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What does she research?', vi: 'Cô ấy nghiên cứu gì?' },
          jp: '何を 研究していますか。',
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '研', reading: 'けん' },
            { base: '究', reading: 'きゅう' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Economics', vi: 'Kinh tế' },
              jp: '経済',
              ruby: [
                { base: '経', reading: 'けい' },
                { base: '済', reading: 'ざい' }
              ]
            },
            { id: 'b', label: { en: 'Software', vi: 'Phần mềm' }, jp: 'ソフト' },
            {
              id: 'c',
              label: { en: 'Medicine', vi: 'Y khoa' },
              jp: '医学',
              ruby: [
                { base: '医', reading: 'い' },
                { base: '学', reading: 'がく' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Art', vi: 'Mỹ thuật' },
              jp: '美術',
              ruby: [
                { base: '美', reading: 'び' },
                { base: '術', reading: 'じゅつ' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where is her family?', vi: 'Gia đình cô ấy ở đâu?' },
          jp: '家族は どこに いますか。',
          ruby: [
            { base: '家', reading: 'か' },
            { base: '族', reading: 'ぞく' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'China', vi: 'Trung Quốc' },
              jp: '中国',
              ruby: [
                { base: '中', reading: 'ちゅう' },
                { base: '国', reading: 'ごく' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Yokohama', vi: 'Yokohama' },
              jp: '横浜',
              ruby: [
                { base: '横', reading: 'よこ' },
                { base: '浜', reading: 'はま' }
              ]
            },
            {
              id: 'c',
              label: { en: 'At the university', vi: 'Ở trường đại học' },
              jp: '大学',
              ruby: [
                { base: '大', reading: 'だい' },
                { base: '学', reading: 'がく' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson15-office-rules',
      title: { en: 'Office rules', vi: 'Quy định văn phòng' },
      titleJp: '会社の 規則',
      titleRuby: [
        { base: '会', reading: 'かい' },
        { base: '社', reading: 'しゃ' },
        { base: '規', reading: 'き' },
        { base: '則', reading: 'そく' }
      ],
      lines: [
        {
          jp: '会議室で 食べては いけません。',
          romaji: 'Kaigishitsu de tabete wa ikemasen.',
          meaning: {
            en: 'You must not eat in the meeting room.',
            vi: 'Không được ăn trong phòng họp.'
          },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '室', reading: 'しつ' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          jp: '資料を コピーしても いいですか。',
          romaji: 'Shiryō o kopī shite mo ii desu ka.',
          meaning: { en: 'May I photocopy the materials?', vi: 'Tôi phô-tô tài liệu được không?' },
          ruby: [
            { base: '資', reading: 'し' },
            { base: '料', reading: 'りょう' }
          ]
        },
        {
          jp: 'はい、コピーしても いいです。机の 上に 置いて ください。',
          romaji: 'Hai, kopī shite mo ii desu. Tsukue no ue ni oite kudasai.',
          meaning: {
            en: 'Yes, you may copy them. Please place them on the desk.',
            vi: 'Vâng, phô-tô cũng được. Hãy đặt tài liệu lên bàn.'
          },
          ruby: [
            { base: '机', reading: 'つくえ' },
            { base: '上', reading: 'うえ' },
            { base: '置', reading: 'お' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What is not allowed in the meeting room?',
            vi: 'Trong phòng họp không được làm gì?'
          },
          jp: '会議室で 何を しては いけませんか。',
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '室', reading: 'しつ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Eating', vi: 'Ăn' },
              jp: '食べること',
              ruby: [{ base: '食', reading: 'た' }]
            },
            { id: 'b', label: { en: 'Copying', vi: 'Phô-tô' }, jp: 'コピーすること' },
            {
              id: 'c',
              label: { en: 'Talking', vi: 'Nói chuyện' },
              jp: '話すこと',
              ruby: [{ base: '話', reading: 'はな' }]
            },
            {
              id: 'd',
              label: { en: 'Sitting', vi: 'Ngồi' },
              jp: '座ること',
              ruby: [{ base: '座', reading: 'すわ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'May the person copy the materials?',
            vi: 'Người đó có được phô-tô tài liệu không?'
          },
          jp: '資料を コピーしても いいですか。',
          ruby: [
            { base: '資', reading: 'し' },
            { base: '料', reading: 'りょう' }
          ],
          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Only outside', vi: 'Chỉ ở ngoài' },
              jp: '外だけ',
              ruby: [{ base: '外', reading: 'そと' }]
            },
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
          question: {
            en: 'Where should the materials be placed?',
            vi: 'Tài liệu nên đặt ở đâu?'
          },
          jp: '資料は どこに 置きますか。',
          ruby: [
            { base: '資', reading: 'し' },
            { base: '料', reading: 'りょう' },
            { base: '置', reading: 'お' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'On the desk', vi: 'Lên bàn' },
              jp: '机の 上',
              ruby: [
                { base: '机', reading: 'つくえ' },
                { base: '上', reading: 'うえ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'On the floor', vi: 'Xuống sàn' },
              jp: '床',
              ruby: [{ base: '床', reading: 'ゆか' }]
            },
            {
              id: 'c',
              label: { en: 'In the meeting room', vi: 'Trong phòng họp' },
              jp: '会議室',
              ruby: [
                { base: '会', reading: 'かい' },
                { base: '議', reading: 'ぎ' },
                { base: '室', reading: 'しつ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Outside', vi: 'Bên ngoài' },
              jp: '外',
              ruby: [{ base: '外', reading: 'そと' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson15-factory',
      title: { en: 'At the factory', vi: 'Ở nhà máy' },
      titleJp: '工場で',
      titleRuby: [
        { base: '工', reading: 'こう' },
        { base: '場', reading: 'じょう' }
      ],
      lines: [
        {
          jp: 'この 工場では 服と 製品を 作っています。',
          romaji: 'Kono kōjō de wa fuku to seihin o tsukutte imasu.',
          meaning: {
            en: 'At this factory they make clothes and products.',
            vi: 'Ở nhà máy này họ làm quần áo và sản phẩm.'
          },
          ruby: [
            { base: '工', reading: 'こう' },
            { base: '場', reading: 'じょう' },
            { base: '服', reading: 'ふく' },
            { base: '製', reading: 'せい' },
            { base: '品', reading: 'ひん' },
            { base: '作', reading: 'つく' }
          ]
        },
        {
          jp: 'カタログは ここに あります。',
          romaji: 'Katarogu wa koko ni arimasu.',
          meaning: { en: 'The catalogs are here.', vi: 'Catalogue ở đây.' }
        },
        {
          jp: '見ても いいですが、あちらの 部屋に 入っては いけません。',
          romaji: 'Mite mo ii desu ga, achira no heya ni haitte wa ikemasen.',
          meaning: {
            en: 'You may look at them, but you must not go into that room over there.',
            vi: 'Xem thì được, nhưng không được vào căn phòng đằng kia.'
          },
          ruby: [
            { base: '見', reading: 'み' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '入', reading: 'はい' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does the factory make?', vi: 'Nhà máy làm gì?' },
          jp: '工場では 何を 作っていますか。',
          ruby: [
            { base: '工', reading: 'こう' },
            { base: '場', reading: 'じょう' },
            { base: '何', reading: 'なに' },
            { base: '作', reading: 'つく' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Clothes and products', vi: 'Quần áo và sản phẩm' },
              jp: '服と 製品',
              ruby: [
                { base: '服', reading: 'ふく' },
                { base: '製', reading: 'せい' },
                { base: '品', reading: 'ひん' }
              ]
            },
            { id: 'b', label: { en: 'Software only', vi: 'Chỉ phần mềm' }, jp: 'ソフトだけ' },
            {
              id: 'c',
              label: { en: 'Food', vi: 'Thức ăn' },
              jp: '食べ物',
              ruby: [
                { base: '食', reading: 'た' },
                { base: '物', reading: 'もの' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Cars', vi: 'Xe ô tô' },
              jp: '車',
              ruby: [{ base: '車', reading: 'くるま' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where are the catalogs?', vi: 'Ca-ta-lô ở đâu?' },
          jp: 'カタログは どこに ありますか。',
          choices: [
            { id: 'a', label: { en: 'Here (where indicated)', vi: 'Ở đây' }, jp: 'ここです' },
            {
              id: 'b',
              label: { en: 'In the meeting room', vi: 'Trong phòng họp' },
              jp: '会議室',
              ruby: [
                { base: '会', reading: 'かい' },
                { base: '議', reading: 'ぎ' },
                { base: '室', reading: 'しつ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'At city hall', vi: 'Ở ủy ban thành phố' },
              jp: '市役所',
              ruby: [
                { base: '市', reading: 'し' },
                { base: '役', reading: 'やく' },
                { base: '所', reading: 'しょ' }
              ]
            },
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
          question: {
            en: 'What must visitors not do?',
            vi: 'Khách không được làm gì?'
          },
          jp: '見学者は 何を しては いけませんか。',
          ruby: [
            { base: '見', reading: 'けん' },
            { base: '学', reading: 'がく' },
            { base: '者', reading: 'しゃ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Enter the room over there', vi: 'Vào căn phòng đằng kia' },
              jp: 'あちらの 部屋に 入る',
              ruby: [
                { base: '部', reading: 'へ' },
                { base: '屋', reading: 'や' },
                { base: '入', reading: 'はい' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Look at catalogs', vi: 'Xem ca-ta-lô' },
              jp: 'カタログを 見る',
              ruby: [{ base: '見', reading: 'み' }]
            },
            {
              id: 'c',
              label: { en: 'Work at the factory', vi: 'Làm việc ở nhà máy' },
              jp: '工場で 働く',
              ruby: [
                { base: '工', reading: 'こう' },
                { base: '場', reading: 'じょう' },
                { base: '働', reading: 'はたら' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Buy products', vi: 'Mua sản phẩm' },
              jp: '製品を 買う',
              ruby: [
                { base: '製', reading: 'せい' },
                { base: '品', reading: 'ひん' },
                { base: '買', reading: 'か' }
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
      title: { en: 'Occupations', vi: 'Nghề nghiệp' },
      includeInQuiz: false,
      intro: {
        en: 'Common job titles grouped for reference.',
        vi: 'Tên nghề thường gặp, nhóm tham khảo.'
      },
      items: [
        {
          kana: 'かいしゃいん',
          partOfSpeech: 'noun',
          kanji: '会社員',
          romaji: 'kaishain',
          meaning: { en: 'company employee', vi: 'nhân viên công ty' },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '員', reading: 'いん' }
          ]
        },
        {
          kana: 'こうむいん',
          partOfSpeech: 'noun',
          kanji: '公務員',
          romaji: 'kōmuin',
          meaning: { en: 'public servant, government worker', vi: 'công chức' },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '務', reading: 'む' },
            { base: '員', reading: 'いん' }
          ]
        },
        {
          kana: 'えきいん',
          partOfSpeech: 'noun',
          kanji: '駅員',
          romaji: 'ekiin',
          meaning: { en: 'station staff', vi: 'nhân viên nhà ga' },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '員', reading: 'いん' }
          ]
        },
        {
          kana: 'ぎんこういん',
          partOfSpeech: 'noun',
          kanji: '銀行員',
          romaji: 'ginkōin',
          meaning: { en: 'bank clerk', vi: 'nhân viên ngân hàng' },
          ruby: [
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '員', reading: 'いん' }
          ]
        },
        {
          kana: 'ゆうびんきょくいん',
          partOfSpeech: 'noun',
          kanji: '郵便局員',
          romaji: 'yūbinkyokuin',
          meaning: { en: 'post office worker', vi: 'nhân viên bưu điện' },
          ruby: [
            { base: '郵', reading: 'ゆう' },
            { base: '便', reading: 'びん' },
            { base: '局', reading: 'きょく' },
            { base: '員', reading: 'いん' }
          ]
        },
        {
          kana: 'てんいん',
          partOfSpeech: 'noun',
          kanji: '店員',
          romaji: 'tenin',
          meaning: { en: 'shop clerk', vi: 'nhân viên cửa hàng' },
          ruby: [
            { base: '店', reading: 'てん' },
            { base: '員', reading: 'いん' }
          ]
        },
        {
          kana: 'ちょうりし',
          partOfSpeech: 'noun',
          kanji: '調理師',
          romaji: 'chōrishi',
          meaning: { en: 'chef, cook (licensed)', vi: 'đầu bếp (có chứng chỉ)' },
          ruby: [
            { base: '調', reading: 'ちょう' },
            { base: '理', reading: 'り' },
            { base: '師', reading: 'し' }
          ]
        },
        {
          kana: 'りようし',
          partOfSpeech: 'noun',
          kanji: '理容師',
          romaji: 'riyōshi',
          meaning: { en: 'barber (licensed)', vi: 'thợ cắt tóc nam (có chứng chỉ)' },
          ruby: [
            { base: '理', reading: 'り' },
            { base: '容', reading: 'よう' },
            { base: '師', reading: 'し' }
          ]
        },
        {
          kana: 'びようし',
          partOfSpeech: 'noun',
          kanji: '美容師',
          romaji: 'biyōshi',
          meaning: {
            en: 'hairdresser, beautician (licensed)',
            vi: 'thợ làm tóc/nail (có chứng chỉ)'
          },
          ruby: [
            { base: '美', reading: 'び' },
            { base: '容', reading: 'よう' },
            { base: '師', reading: 'し' }
          ]
        },
        {
          kana: 'きょうし',
          partOfSpeech: 'noun',
          kanji: '教師',
          romaji: 'kyōshi',
          meaning: { en: 'teacher (school)', vi: 'giáo viên (trường học)' },
          ruby: [
            { base: '教', reading: 'きょう' },
            { base: '師', reading: 'し' }
          ]
        },
        {
          kana: 'べんごし',
          partOfSpeech: 'noun',
          kanji: '弁護士',
          romaji: 'bengoshi',
          meaning: { en: 'lawyer', vi: 'luật sư' },
          ruby: [
            { base: '弁', reading: 'べん' },
            { base: '護', reading: 'ご' },
            { base: '士', reading: 'し' }
          ]
        },
        {
          kana: 'けんきゅうしゃ',
          partOfSpeech: 'noun',
          kanji: '研究者',
          romaji: 'kenkyūsha',
          meaning: { en: 'researcher', vi: 'nhà nghiên cứu' },
          ruby: [
            { base: '研', reading: 'けん' },
            { base: '究', reading: 'きゅう' },
            { base: '者', reading: 'しゃ' }
          ]
        },
        {
          kana: 'いしゃ',
          partOfSpeech: 'noun',
          kanji: '医者',
          romaji: 'isha',
          meaning: { en: 'doctor, physician', vi: 'bác sĩ' },
          ruby: [
            { base: '医', reading: 'い' },
            { base: '者', reading: 'しゃ' }
          ]
        },
        {
          kana: 'かんごし',
          partOfSpeech: 'noun',
          kanji: '看護師',
          romaji: 'kangoshi',
          meaning: { en: 'nurse (licensed)', vi: 'y tá (có chứng chỉ)' },
          ruby: [
            { base: '看', reading: 'かん' },
            { base: '護', reading: 'ご' },
            { base: '師', reading: 'し' }
          ]
        },
        {
          kana: 'うんてんしゅ',
          partOfSpeech: 'noun',
          kanji: '運転手',
          romaji: 'untenshu',
          meaning: { en: 'driver', vi: 'tài xế' },
          ruby: [
            { base: '運', reading: 'うん' },
            { base: '転', reading: 'てん' },
            { base: '手', reading: 'しゅ' }
          ]
        },
        {
          kana: 'けいさつかん',
          partOfSpeech: 'noun',
          kanji: '警察官',
          romaji: 'keisatsukan',
          meaning: { en: 'police officer', vi: 'cảnh sát' },
          ruby: [
            { base: '警', reading: 'けい' },
            { base: '察', reading: 'さつ' },
            { base: '官', reading: 'かん' }
          ]
        },
        {
          kana: 'がいこうかん',
          partOfSpeech: 'noun',
          kanji: '外交官',
          romaji: 'gaikōkan',
          meaning: { en: 'diplomat', vi: 'nhà ngoại giao' },
          ruby: [
            { base: '外', reading: 'がい' },
            { base: '交', reading: 'こう' },
            { base: '官', reading: 'かん' }
          ]
        },
        {
          kana: 'せいじか',
          partOfSpeech: 'noun',
          kanji: '政治家',
          romaji: 'seijika',
          meaning: { en: 'politician', vi: 'chính trị gia' },
          ruby: [
            { base: '政', reading: 'せい' },
            { base: '治', reading: 'じ' },
            { base: '家', reading: 'か' }
          ]
        },
        {
          kana: 'がか',
          partOfSpeech: 'noun',
          kanji: '画家',
          romaji: 'gaka',
          meaning: { en: 'painter, artist', vi: 'họa sĩ' },
          ruby: [
            { base: '画', reading: 'が' },
            { base: '家', reading: 'か' }
          ]
        },
        {
          kana: 'さっか',
          partOfSpeech: 'noun',
          kanji: '作家',
          romaji: 'sakka',
          meaning: { en: 'writer, author', vi: 'nhà văn' },
          ruby: [
            { base: '作', reading: 'さっ' },
            { base: '家', reading: 'か' }
          ]
        },
        {
          kana: 'おんがくか',
          partOfSpeech: 'noun',
          kanji: '音楽家',
          romaji: 'ongakuka',
          meaning: { en: 'musician', vi: 'nhạc sĩ' },
          ruby: [
            { base: '音', reading: 'おん' },
            { base: '楽', reading: 'がく' },
            { base: '家', reading: 'か' }
          ]
        },
        {
          kana: 'けんちくか',
          partOfSpeech: 'noun',
          kanji: '建築家',
          romaji: 'kenchikuka',
          meaning: { en: 'architect', vi: 'kiến trúc sư' },
          ruby: [
            { base: '建', reading: 'けん' },
            { base: '築', reading: 'ちく' },
            { base: '家', reading: 'か' }
          ]
        },
        {
          kana: 'エンジニア',
          partOfSpeech: 'noun',
          romaji: 'enjinia',
          meaning: { en: 'engineer', vi: 'kỹ sư' }
        },
        {
          kana: 'デザイナー',
          partOfSpeech: 'noun',
          romaji: 'dezainā',
          meaning: { en: 'designer', vi: 'nhà thiết kế' }
        },
        {
          kana: 'ジャーナリスト',
          partOfSpeech: 'noun',
          romaji: 'jānarisuto',
          meaning: { en: 'journalist', vi: 'nhà báo' }
        },
        {
          kana: 'かしゅ',
          partOfSpeech: 'noun',
          kanji: '歌手',
          romaji: 'kashu',
          meaning: { en: 'singer', vi: 'ca sĩ' },
          ruby: [
            { base: '歌', reading: 'か' },
            { base: '手', reading: 'しゅ' }
          ]
        },
        {
          kana: 'はいゆう',
          partOfSpeech: 'noun',
          kanji: '俳優',
          romaji: 'haiyū',
          meaning: { en: 'actor', vi: 'diễn viên' },
          ruby: [
            { base: '俳', reading: 'はい' },
            { base: '優', reading: 'ゆう' }
          ]
        },
        {
          kana: 'スポーツせんしゅ',
          partOfSpeech: 'noun',
          kanji: 'スポーツ選手',
          romaji: 'supōtsu senshu',
          meaning: { en: 'athlete', vi: 'vận động viên' },
          ruby: [
            { base: '選', reading: 'せん' },
            { base: '手', reading: 'しゅ' }
          ]
        }
      ]
    }
  ]
};
