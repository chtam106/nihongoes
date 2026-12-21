import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 7 (tools with で, giving and receiving, もう). */
export const n5Lesson7: Lesson = {
  id: 'lesson-7',
  number: 7,
  title: {
    en: 'I got a gift from a friend',
    vi: 'Tôi nhận quà từ một người bạn'
  },
  focus: {
    en: 'Say what you do something with, who you give to or receive from, and whether it is done already.',
    vi: 'Nói bạn làm bằng gì, cho ai hoặc nhận từ ai, và việc đó đã xong chưa.'
  },
  vocab: [
    {
      kana: 'きります',
      partOfSpeech: 'verb',
      kanji: '切ります',
      romaji: 'kirimasu',
      meaning: { en: 'to cut', vi: 'cắt' },
      ruby: [{ base: '切', reading: 'き' }]
    },
    {
      kana: 'おくります',
      partOfSpeech: 'verb',
      kanji: '送ります',
      romaji: 'okurimasu',
      meaning: { en: 'to send', vi: 'gửi' },
      ruby: [{ base: '送', reading: 'おく' }]
    },
    {
      kana: 'あげます',
      partOfSpeech: 'verb',
      romaji: 'agemasu',
      meaning: { en: 'to give', vi: 'cho, tặng' }
    },
    {
      kana: 'もらいます',
      partOfSpeech: 'verb',
      romaji: 'moraimasu',
      meaning: { en: 'to receive', vi: 'nhận' }
    },
    {
      kana: 'かします',
      partOfSpeech: 'verb',
      kanji: '貸します',
      romaji: 'kashimasu',
      meaning: { en: 'to lend', vi: 'cho mượn, cho vay' },
      ruby: [{ base: '貸', reading: 'か' }]
    },
    {
      kana: 'かります',
      partOfSpeech: 'verb',
      kanji: '借ります',
      romaji: 'karimasu',
      meaning: { en: 'to borrow', vi: 'mượn, vay' },
      ruby: [{ base: '借', reading: 'か' }]
    },
    {
      kana: 'おしえます',
      partOfSpeech: 'verb',
      kanji: '教えます',
      romaji: 'oshiemasu',
      meaning: { en: 'to teach', vi: 'dạy' },
      ruby: [{ base: '教', reading: 'おし' }]
    },
    {
      kana: 'ならいます',
      partOfSpeech: 'verb',
      kanji: '習います',
      romaji: 'naraimasu',
      meaning: { en: 'to learn', vi: 'học, tập' },
      ruby: [{ base: '習', reading: 'なら' }]
    },
    {
      kana: 'かけます',
      partOfSpeech: 'verb',
      romaji: 'kakemasu',
      meaning: { en: 'to make (a phone call)', vi: 'gọi (điện thoại)' }
    },
    {
      kana: 'て',
      partOfSpeech: 'noun',
      kanji: '手',
      romaji: 'te',
      meaning: { en: 'hand', vi: 'tay' },
      ruby: [{ base: '手', reading: 'て' }]
    },
    {
      kana: 'はし',
      partOfSpeech: 'noun',
      romaji: 'hashi',
      meaning: { en: 'chopsticks', vi: 'đũa' }
    },
    {
      kana: 'スプーン',
      partOfSpeech: 'noun',
      romaji: 'supūn',
      meaning: { en: 'spoon', vi: 'spoon - thìa' }
    },
    {
      kana: 'ナイフ',
      partOfSpeech: 'noun',
      romaji: 'naifu',
      meaning: { en: 'knife', vi: 'knife - dao' }
    },
    {
      kana: 'フォーク',
      partOfSpeech: 'noun',
      romaji: 'fōku',
      meaning: { en: 'fork', vi: 'fork - dĩa, nĩa' }
    },
    {
      kana: 'はさみ',
      partOfSpeech: 'noun',
      romaji: 'hasami',
      meaning: { en: 'scissors', vi: 'cái kéo, cây kéo' }
    },
    {
      kana: 'パソコン',
      partOfSpeech: 'noun',
      romaji: 'pasokon',
      meaning: { en: 'personal computer', vi: 'personal computer - máy vi tính cá nhân' }
    },
    {
      kana: 'ケータイ',
      partOfSpeech: 'noun',
      romaji: 'kētai',
      meaning: { en: 'mobile phone', vi: 'điện thoại di động' }
    },
    {
      kana: 'メール',
      partOfSpeech: 'noun',
      romaji: 'mēru',
      meaning: { en: 'email', vi: 'mail - thư điện tử, email' }
    },
    {
      kana: 'ねんがじょう',
      partOfSpeech: 'noun',
      kanji: '年賀状',
      romaji: 'nengajō',
      meaning: { en: "New Year's card", vi: 'thiếp mừng năm mới' },
      ruby: [
        { base: '年', reading: 'ねん' },
        { base: '賀', reading: 'が' },
        { base: '状', reading: 'じょう' }
      ]
    },
    {
      kana: 'パンチ',
      partOfSpeech: 'noun',
      romaji: 'panchi',
      meaning: { en: 'hole punch', vi: 'punch - cái đục lỗ' }
    },
    {
      kana: 'ホッチキス',
      partOfSpeech: 'noun',
      romaji: 'hotchikisu',
      meaning: { en: 'stapler', vi: 'cái dập ghim' }
    },
    {
      kana: 'セロテープ',
      partOfSpeech: 'noun',
      romaji: 'serotēpu',
      meaning: { en: 'adhesive tape', vi: 'cellophane tape - băng dính' }
    },
    {
      kana: 'けしゴム',
      partOfSpeech: 'noun',
      kanji: '消しゴム',
      romaji: 'keshigomu',
      meaning: { en: 'eraser', vi: 'cái tẩy, cục tẩy' },
      ruby: [{ base: '消', reading: 'け' }]
    },
    {
      kana: 'かみ',
      partOfSpeech: 'noun',
      kanji: '紙',
      romaji: 'kami',
      meaning: { en: 'paper', vi: 'giấy' },
      ruby: [{ base: '紙', reading: 'かみ' }]
    },
    {
      kana: 'はな',
      partOfSpeech: 'noun',
      kanji: '花',
      romaji: 'hana',
      meaning: { en: 'flower', vi: 'hoa' },
      ruby: [{ base: '花', reading: 'はな' }]
    },
    {
      kana: 'シャツ',
      partOfSpeech: 'noun',
      romaji: 'shatsu',
      meaning: { en: 'shirt', vi: 'shirt - áo sơ mi' }
    },
    {
      kana: 'プレゼント',
      partOfSpeech: 'noun',
      romaji: 'purezento',
      meaning: { en: 'present, gift', vi: 'present - quà tặng, tặng phẩm' }
    },
    {
      kana: 'にもつ',
      partOfSpeech: 'noun',
      kanji: '荷物',
      romaji: 'nimotsu',
      meaning: { en: 'luggage, package', vi: 'đồ đạc, hành lý' },
      ruby: [
        { base: '荷', reading: 'に' },
        { base: '物', reading: 'もつ' }
      ]
    },
    {
      kana: 'おかね',
      partOfSpeech: 'noun',
      kanji: 'お金',
      romaji: 'okane',
      meaning: { en: 'money', vi: 'tiền' },
      ruby: [{ base: '金', reading: 'かね' }]
    },
    {
      kana: 'きっぷ',
      partOfSpeech: 'noun',
      kanji: '切符',
      romaji: 'kippu',
      meaning: { en: 'transport ticket', vi: 'vé tàu, xe' },
      ruby: [
        { base: '切', reading: 'きっ' },
        { base: '符', reading: 'ぷ' }
      ]
    },
    {
      kana: 'クリスマス',
      partOfSpeech: 'noun',
      romaji: 'kurisumasu',
      meaning: { en: 'Christmas', vi: 'Christmas - Giáng sinh' }
    },
    {
      kana: 'ちち',
      partOfSpeech: 'noun',
      kanji: '父',
      romaji: 'chichi',
      meaning: {
        en: 'my father (talking about your own)',
        vi: 'bố (khi nói về bố mình)'
      },
      ruby: [{ base: '父', reading: 'ちち' }]
    },
    {
      kana: 'はは',
      partOfSpeech: 'noun',
      kanji: '母',
      romaji: 'haha',
      meaning: {
        en: 'my mother (talking about your own)',
        vi: 'mẹ (khi nói về mẹ mình)'
      },
      ruby: [{ base: '母', reading: 'はは' }]
    },
    {
      kana: 'おとうさん',
      partOfSpeech: 'noun',
      kanji: 'お父さん',
      romaji: 'otōsan',
      meaning: {
        en: "father (someone else's, or addressing your own)",
        vi: 'bố (bố người khác, hoặc khi gọi bố mình)'
      },
      ruby: [{ base: '父', reading: 'とう' }]
    },
    {
      kana: 'おかあさん',
      partOfSpeech: 'noun',
      kanji: 'お母さん',
      romaji: 'okāsan',
      meaning: {
        en: "mother (someone else's, or addressing your own)",
        vi: 'mẹ (mẹ người khác, hoặc khi gọi mẹ mình)'
      },
      ruby: [{ base: '母', reading: 'かあ' }]
    },
    {
      kana: 'もう',
      partOfSpeech: 'adverb',
      romaji: 'mō',
      meaning: { en: 'already', vi: 'đã, rồi' }
    },
    {
      kana: 'まだ',
      partOfSpeech: 'adverb',
      romaji: 'mada',
      meaning: { en: 'not yet', vi: 'vẫn chưa' }
    },
    {
      kana: 'これから',
      partOfSpeech: 'adverb',
      romaji: 'korekara',
      meaning: { en: 'from now on, after this', vi: 'từ bây giờ, sau đây' }
    }
  ],
  phrases: [
    {
      kana: 'すてきですね。',
      partOfSpeech: 'expression',
      romaji: 'suteki desu ne.',
      meaning: { en: 'How lovely. / That is nice.', vi: 'Hay nhỉ. / Đẹp nhỉ.' }
    },
    {
      kana: 'いらっしゃい。',
      partOfSpeech: 'expression',
      romaji: 'irasshai.',
      meaning: {
        en: 'Welcome. (greeting a visitor to your home)',
        vi: 'Hoan nghênh anh/chị đã đến chơi.'
      }
    },
    {
      kana: 'どうぞ おあがり ください。',
      partOfSpeech: 'expression',
      kanji: 'どうぞ お上がり ください。',
      romaji: 'dōzo oagari kudasai.',
      meaning: { en: 'Please come in.', vi: 'Mời anh/chị vào.' },
      ruby: [{ base: '上', reading: 'あ' }]
    },
    {
      kana: 'しつれいします。',
      partOfSpeech: 'expression',
      kanji: '失礼します。',
      romaji: 'shitsurei shimasu.',
      meaning: {
        en: "Excuse me. (said when entering someone else's home)",
        vi: 'Xin phép tôi vào. (khi bước vào nhà người khác)'
      },
      ruby: [
        { base: '失', reading: 'しつ' },
        { base: '礼', reading: 'れい' }
      ]
    },
    {
      kana: 'いかがですか。',
      partOfSpeech: 'expression',
      romaji: 'ikaga desu ka.',
      meaning: { en: 'Would you like some?', vi: 'Anh/Chị dùng ~ nhé?' }
    },
    {
      kana: 'いただきます。',
      partOfSpeech: 'expression',
      romaji: 'itadakimasu.',
      meaning: {
        en: 'I will start the meal. (said before eating or drinking)',
        vi: 'Tôi xin dùng. (nói trước khi ăn hoặc uống)'
      }
    },
    {
      kana: 'ごちそうさまでした。',
      partOfSpeech: 'expression',
      romaji: 'gochisōsama deshita.',
      meaning: {
        en: 'Thank you for the meal. (said after eating)',
        vi: 'Cảm ơn vì bữa ăn ngon. (nói sau khi ăn xong)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson7-visiting-a-home',
      title: { en: 'Visiting a home', vi: 'Đến thăm nhà' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          jp: 'いらっしゃい。どうぞ お上がり ください。',
          romaji: 'Irasshai. Dōzo oagari kudasai.',
          meaning: { en: 'Welcome. Please come in.', vi: 'Hoan nghênh. Mời bạn vào.' },
          ruby: [{ base: '上', reading: 'あ' }]
        },
        {
          speakerId: 'tom',
          jp: '失礼します。',
          romaji: 'Shitsurei shimasu.',
          meaning: { en: 'Excuse me.', vi: 'Xin phép.' },
          ruby: [
            { base: '失', reading: 'しつ' },
            { base: '礼', reading: 'れい' }
          ]
        },
        {
          speakerId: 'yuki',
          jp: 'お茶は いかがですか。',
          romaji: 'Ocha wa ikaga desu ka.',
          meaning: { en: 'Would you like some tea?', vi: 'Bạn dùng trà nhé?' },
          ruby: [{ base: '茶', reading: 'ちゃ' }]
        },
        {
          speakerId: 'tom',
          jp: 'ええ、ありがとう ございます。',
          romaji: 'Ee, arigatō gozaimasu.',
          meaning: { en: 'Yes, thank you.', vi: 'Vâng, cảm ơn bạn.' }
        },
        {
          speakerId: 'yuki',
          jp: 'どうぞ。',
          romaji: 'Dōzo.',
          meaning: { en: 'Here you are.', vi: 'Mời bạn.' }
        },
        {
          speakerId: 'tom',
          jp: 'いただきます。',
          romaji: 'Itadakimasu.',
          meaning: { en: 'Thank you for the food.', vi: 'Tôi xin dùng.' }
        }
      ]
    },
    {
      id: 'conv-lesson7-a-present',
      title: { en: 'A present', vi: 'Món quà' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          jp: 'この シャツは すてきですね。',
          romaji: 'Kono shatsu wa suteki desu ne.',
          meaning: { en: 'This shirt is lovely.', vi: 'Cái áo sơ mi này đẹp nhỉ.' }
        },
        {
          speakerId: 'alex',
          jp: '母に もらいました。',
          romaji: 'Haha ni moraimashita.',
          meaning: { en: 'I got it from my mother.', vi: 'Tôi được mẹ cho.' },
          ruby: [{ base: '母', reading: 'はは' }]
        },
        {
          speakerId: 'mai',
          jp: 'そうですか。いいですね。',
          romaji: 'Sō desu ka. Ii desu ne.',
          meaning: { en: 'I see. How nice.', vi: 'Thế à. Hay quá nhỉ.' }
        },
        {
          speakerId: 'alex',
          jp: 'クリスマスの プレゼントです。',
          romaji: 'Kurisumasu no purezento desu.',
          meaning: { en: 'It is a Christmas present.', vi: 'Đó là quà Giáng sinh.' }
        }
      ]
    },
    {
      id: 'conv-lesson7-sending-a-package',
      title: { en: 'Sending a package', vi: 'Gửi hành lý' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: 'もう 荷物を 送りましたか。',
          romaji: 'Mō nimotsu o okurimashita ka.',
          meaning: {
            en: 'Have you sent the package already?',
            vi: 'Bạn đã gửi hành lý chưa?'
          },
          ruby: [
            { base: '荷', reading: 'に' },
            { base: '物', reading: 'もつ' },
            { base: '送', reading: 'おく' }
          ]
        },
        {
          speakerId: 'ken',
          jp: 'いいえ、まだです。これから 郵便局へ 行きます。',
          romaji: 'Iie, mada desu. Korekara yūbinkyoku e ikimasu.',
          meaning: {
            en: 'No, not yet. I am going to the post office now.',
            vi: 'Chưa. Bây giờ tôi đi đến bưu điện.'
          },
          ruby: [
            { base: '郵', reading: 'ゆう' },
            { base: '便', reading: 'びん' },
            { base: '局', reading: 'きょく' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'lin',
          jp: '何で 行きますか。',
          romaji: 'Nan de ikimasu ka.',
          meaning: { en: 'How are you going?', vi: 'Bạn đi bằng gì?' },
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'ken',
          jp: '自転車で 行きます。',
          romaji: 'Jitensha de ikimasu.',
          meaning: { en: 'By bicycle.', vi: 'Tôi đi bằng xe đạp.' },
          ruby: [
            { base: '自', reading: 'じ' },
            { base: '転', reading: 'てん' },
            { base: '車', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N で V',
      flashcardSentences: [
        {
          jp: 'ナイフで パンを 切ります。',
          romaji: 'Naifu de pan o kirimasu.',
          meaning: { en: 'I cut the bread with a knife.', vi: 'Tôi cắt bánh mì bằng dao.' },
          ruby: [{ base: '切', reading: 'き' }]
        },
        {
          jp: 'スプーンで 食べます。',
          romaji: 'Supūn de tabemasu.',
          meaning: {
            en: 'I eat it with a spoon. (answer to "What do you eat this with?")',
            vi: 'Tôi ăn bằng thìa. (trả lời câu "Bạn ăn món này bằng gì?")'
          },
          ruby: [{ base: '食', reading: 'た' }]
        },
        {
          jp: 'これは 何で 食べますか。',
          romaji: 'Kore wa nan de tabemasu ka.',
          meaning: { en: 'What do you eat this with?', vi: 'Bạn ăn món này bằng gì?' },
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      highlights: ['で'],
      title: { en: 'Tool or method (で)', vi: 'Công cụ hoặc cách thức (で)' },
      explanation: {
        en: 'で after a tool, an instrument, or a language marks what you use to carry out the action. Lesson 6 used で for the place of an action; this is the means.',
        vi: 'で sau công cụ, dụng cụ hoặc ngôn ngữ cho biết bạn dùng gì để thực hiện hành động. Bài 6 dùng で cho địa điểm, ở đây で chỉ phương tiện, cách thức.'
      },
      examples: [
        {
          jp: 'はしで 食べます。',
          romaji: 'Hashi de tabemasu.',
          meaning: { en: 'I eat with chopsticks.', vi: 'Tôi ăn bằng đũa.' },
          ruby: [{ base: '食', reading: 'た' }]
        },
        {
          jp: '日本語で メールを 書きます。',
          romaji: 'Nihongo de mēru o kakimasu.',
          meaning: { en: 'I write emails in Japanese.', vi: 'Tôi viết email bằng tiếng Nhật.' },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '書', reading: 'か' }
          ]
        },
        {
          jp: 'はさみで 紙を 切ります。',
          romaji: 'Hasami de kami o kirimasu.',
          meaning: { en: 'I cut paper with scissors.', vi: 'Tôi cắt giấy bằng kéo.' },
          ruby: [
            { base: '紙', reading: 'かみ' },
            { base: '切', reading: 'き' }
          ]
        },
        {
          jp: 'ケータイで 写真を 撮ります。',
          romaji: 'Kētai de shashin o torimasu.',
          meaning: {
            en: 'I take photos with my phone.',
            vi: 'Tôi chụp ảnh bằng điện thoại.'
          },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        }
      ],
      answers: {
        explanation: {
          en: 'Ask which tool or method with 何で. Answer with the tool + で.',
          vi: 'Dùng 何で để hỏi làm bằng công cụ hay cách gì. Trả lời bằng công cụ + で.'
        },
        explanationRuby: [{ base: '何', reading: 'なん' }],
        highlights: ['何', 'で', 'か'],
        examples: [
          {
            jp: '何で ごはんを 食べますか。',
            romaji: 'Nan de gohan o tabemasu ka.',
            meaning: { en: 'What do you eat with?', vi: 'Bạn ăn cơm bằng gì?' },
            dialogueGroup: 'with-what',
            ruby: [
              { base: '何', reading: 'なん' },
              { base: '食', reading: 'た' }
            ]
          },
          {
            jp: 'はしで 食べます。',
            romaji: 'Hashi de tabemasu.',
            meaning: { en: 'With chopsticks.', vi: 'Tôi ăn bằng đũa.' },
            dialogueGroup: 'with-what',
            ruby: [{ base: '食', reading: 'た' }]
          }
        ]
      }
    },
    {
      pattern: 'N は 〜語 で 何 ですか',
      flashcardSentences: [
        {
          jp: '「さようなら」は 英語で 何ですか。',
          romaji: '"Sayōnara" wa Eigo de nan desu ka.',
          meaning: {
            en: 'How do you say "sayonara" in English?',
            vi: '"Sayonara" tiếng Anh là gì?'
          },
          ruby: [
            { base: '英', reading: 'えい' },
            { base: '語', reading: 'ご' },
            { base: '何', reading: 'なん' }
          ]
        }
      ],
      patternRuby: [
        { base: '語', reading: 'ご' },
        { base: '何', reading: 'なん' }
      ],
      highlights: ['は', 'で', '何', 'です', 'か'],
      title: { en: 'Asking for a translation', vi: 'Hỏi cách nói ở tiếng khác' },
      explanation: {
        en: 'Ask how a word or a sentence is said in another language. The language name plus で marks the language you want it in.',
        vi: 'Hỏi một từ hay một câu được nói thế nào trong ngôn ngữ khác. Tên ngôn ngữ kèm で cho biết bạn muốn nói bằng tiếng nào.'
      },
      examples: [],
      answers: {
        examples: [
          {
            jp: '「ありがとう」は 英語で 何ですか。',
            romaji: '"Arigatō" wa eigo de nan desu ka.',
            meaning: {
              en: 'How do you say "arigatou" in English?',
              vi: '"Arigatou" tiếng Anh nói thế nào?'
            },
            ruby: [
              { base: '英', reading: 'えい' },
              { base: '語', reading: 'ご' },
              { base: '何', reading: 'なん' }
            ],
            dialogueGroup: 'qa-7-2-1'
          },
          {
            jp: '「Thank you」です。',
            romaji: '"Thank you" desu.',
            meaning: { en: 'It is "thank you".', vi: 'Là "thank you".' },
            dialogueGroup: 'qa-7-2-1'
          },
          {
            jp: '「Thank you」は 日本語で 何ですか。',
            romaji: '"Thank you" wa nihongo de nan desu ka.',
            meaning: {
              en: 'How do you say "thank you" in Japanese?',
              vi: '"Thank you" tiếng Nhật nói thế nào?'
            },
            ruby: [
              { base: '日', reading: 'に' },
              { base: '本', reading: 'ほん' },
              { base: '語', reading: 'ご' },
              { base: '何', reading: 'なん' }
            ],
            dialogueGroup: 'qa-7-2-2'
          },
          {
            jp: '「ありがとう」です。',
            romaji: '"Arigatō" desu.',
            meaning: { en: 'It is "arigatou".', vi: 'Là "arigatou".' },
            dialogueGroup: 'qa-7-2-2'
          }
        ]
      }
    },
    {
      pattern: 'N1 に N2 を あげます',
      flashcardSentences: [
        {
          jp: '私は 母に 花を あげました。',
          romaji: 'Watashi wa haha ni hana o agemashita.',
          meaning: { en: 'I gave my mother flowers.', vi: 'Tôi đã tặng hoa cho mẹ.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '母', reading: 'はは' },
            { base: '花', reading: 'はな' }
          ]
        }
      ],
      highlights: ['に', 'を', ['あげます', 'あげました', '貸しました', '教えます']],
      title: { en: 'Giving to someone (に)', vi: 'Cho ai đó (に)' },
      explanation: {
        en: 'Verbs such as あげます, 貸します and 教えます pass something - an object, information, a skill - to another person. Mark that person with に.',
        vi: 'Các động từ như あげます, 貸します, 教えます chuyển một thứ gì đó - đồ vật, thông tin, kỹ năng - tới người khác. Đánh dấu người nhận bằng に.'
      },
      explanationRuby: [
        { base: '貸', reading: 'か' },
        { base: '教', reading: 'おし' }
      ],
      examples: [
        {
          jp: '山田さんに 花を あげました。',
          romaji: 'Yamada-san ni hana o agemashita.',
          meaning: {
            en: 'I gave flowers to Yamada-san.',
            vi: 'Tôi đã tặng hoa cho anh/chị Yamada.'
          },
          ruby: [
            { base: '山', reading: 'やま' },
            { base: '田', reading: 'だ' },
            { base: '花', reading: 'はな' }
          ]
        },
        {
          jp: 'リンさんに 本を 貸しました。',
          romaji: 'Rin-san ni hon o kashimashita.',
          meaning: { en: 'I lent Lin a book.', vi: 'Tôi đã cho Lin mượn sách.' },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '貸', reading: 'か' }
          ]
        },
        {
          jp: 'ケンさんに 英語を 教えます。',
          romaji: 'Ken-san ni eigo o oshiemasu.',
          meaning: { en: 'I teach Ken English.', vi: 'Tôi dạy tiếng Anh cho Ken.' },
          ruby: [
            { base: '英', reading: 'えい' },
            { base: '語', reading: 'ご' },
            { base: '教', reading: 'おし' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 に / から N2 を もらいます',
      flashcardSentences: [
        {
          jp: '私は 父に 時計を もらいました。',
          romaji: 'Watashi wa chichi ni tokei o moraimashita.',
          meaning: {
            en: 'I got a watch from my father.',
            vi: 'Tôi đã nhận được đồng hồ từ bố.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '父', reading: 'ちち' },
            { base: '時', reading: 'と' },
            { base: '計', reading: 'けい' }
          ]
        },
        {
          jp: '学校から 辞書を もらいました。',
          romaji: 'Gakkō kara jisho o moraimashita.',
          meaning: {
            en: 'I got a dictionary from my school.',
            vi: 'Tôi đã nhận được từ nhà trường một cuốn từ điển.'
          },
          ruby: [
            { base: '学', reading: 'がっ' },
            { base: '校', reading: 'こう' },
            { base: '辞', reading: 'じ' },
            { base: '書', reading: 'しょ' }
          ]
        }
      ],
      highlights: ['に', 'から', 'を', ['もらいました', '借りました', '習います']],
      title: { en: 'Receiving from someone (に / から)', vi: 'Nhận từ ai đó (に / から)' },
      explanation: {
        en: 'Verbs such as もらいます, 借ります and 習います bring something to you from someone. Mark the source with に or から. When the source is an organization - a company, a school, a bank - use から, not に.',
        vi: 'Các động từ như もらいます, 借ります, 習います nhận một thứ gì đó từ người khác. Đánh dấu nguồn bằng に hoặc から. Khi nguồn là một tổ chức - công ty, trường học, ngân hàng - thì dùng から, không dùng に.'
      },
      explanationRuby: [
        { base: '借', reading: 'か' },
        { base: '習', reading: 'なら' }
      ],
      examples: [
        {
          jp: '山田さんに 花を もらいました。',
          romaji: 'Yamada-san ni hana o moraimashita.',
          meaning: {
            en: 'I received flowers from Yamada-san.',
            vi: 'Tôi đã nhận hoa từ anh/chị Yamada.'
          },
          ruby: [
            { base: '山', reading: 'やま' },
            { base: '田', reading: 'だ' },
            { base: '花', reading: 'はな' }
          ]
        },
        {
          jp: 'リンさんに 本を 借りました。',
          romaji: 'Rin-san ni hon o karimashita.',
          meaning: { en: 'I borrowed a book from Lin.', vi: 'Tôi đã mượn sách của Lin.' },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '借', reading: 'か' }
          ]
        },
        {
          jp: '先生に 日本語を 習います。',
          romaji: 'Sensei ni nihongo o naraimasu.',
          meaning: {
            en: 'I learn Japanese from my teacher.',
            vi: 'Tôi học tiếng Nhật từ thầy/cô.'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '習', reading: 'なら' }
          ]
        },
        {
          jp: '銀行から お金を 借りました。',
          romaji: 'Ginkō kara okane o karimashita.',
          meaning: {
            en: 'I borrowed money from the bank.',
            vi: 'Tôi đã vay tiền từ ngân hàng.'
          },
          ruby: [
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '金', reading: 'かね' },
            { base: '借', reading: 'か' }
          ]
        }
      ]
    },
    {
      pattern: 'もう V ました',
      flashcardSentences: [
        {
          jp: 'もう 昼ごはんを 食べました。',
          romaji: 'Mō hirugohan o tabemashita.',
          meaning: { en: "I've already had lunch.", vi: 'Tôi đã ăn trưa rồi.' },
          ruby: [
            { base: '昼', reading: 'ひる' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          jp: 'もう 荷物を 送りましたか。',
          romaji: 'Mō nimotsu o okurimashita ka.',
          meaning: {
            en: 'Have you sent the package yet?',
            vi: 'Bạn đã gửi gói hàng chưa?'
          },
          ruby: [
            { base: '荷', reading: 'に' },
            { base: '物', reading: 'もつ' },
            { base: '送', reading: 'おく' }
          ]
        },
        {
          jp: 'はい、もう 送りました。',
          romaji: 'Hai, mō okurimashita.',
          meaning: {
            en: 'Yes, I already sent it. (answer to "Have you sent the package yet?")',
            vi: 'Rồi, tôi gửi rồi. (trả lời câu "Bạn đã gửi gói hàng chưa?")'
          },
          ruby: [{ base: '送', reading: 'おく' }]
        },
        {
          jp: 'いいえ、まだです。',
          romaji: 'Iie, mada desu.',
          meaning: {
            en: 'No, not yet. (answer to "Have you sent the package yet?")',
            vi: 'Chưa, vẫn chưa. (trả lời câu "Bạn đã gửi gói hàng chưa?")'
          }
        }
      ],
      highlights: ['もう', 'ました'],
      title: { en: 'Already done (もう)', vi: 'Đã làm rồi (もう)' },
      explanation: {
        en: 'もう means "already" and goes with the past form ました to say an action is finished as of now.',
        vi: 'もう nghĩa là "đã, rồi", đi với dạng quá khứ ました để nói một hành động đã xong ở thời điểm hiện tại.'
      },
      examples: [
        {
          jp: 'もう 荷物を 送りました。',
          romaji: 'Mō nimotsu o okurimashita.',
          meaning: { en: 'I have already sent the package.', vi: 'Tôi đã gửi hành lý rồi.' },
          ruby: [
            { base: '荷', reading: 'に' },
            { base: '物', reading: 'もつ' },
            { base: '送', reading: 'おく' }
          ]
        },
        {
          jp: 'もう 昼ごはんを 食べました。',
          romaji: 'Mō hirugohan o tabemashita.',
          meaning: { en: 'I have already had lunch.', vi: 'Tôi đã ăn cơm trưa rồi.' },
          ruby: [
            { base: '昼', reading: 'ひる' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      answers: {
        explanation: {
          en: 'Answer a もう〜ましたか question with はい、もう〜ました, or with いいえ、まだです when it is not done. Do not answer with ませんでした - that would mean you never did it at all.',
          vi: 'Trả lời câu hỏi もう〜ましたか bằng はい、もう〜ました, hoặc いいえ、まだです khi chưa xong. Không trả lời bằng ませんでした - câu đó có nghĩa là bạn chưa từng làm việc ấy.'
        },
        examples: [
          {
            jp: 'もう 切符を 買いましたか。',
            romaji: 'Mō kippu o kaimashita ka.',
            meaning: { en: 'Have you bought the ticket yet?', vi: 'Bạn đã mua vé chưa?' },
            ruby: [
              { base: '切', reading: 'きっ' },
              { base: '符', reading: 'ぷ' },
              { base: '買', reading: 'か' }
            ],
            dialogueGroup: 'qa-7-5-1'
          },
          {
            jp: 'はい、もう 買いました。',
            romaji: 'Hai, mō kaimashita.',
            meaning: { en: 'Yes, I already bought it.', vi: 'Rồi, tôi đã mua rồi.' },
            ruby: [{ base: '買', reading: 'か' }],
            dialogueGroup: 'qa-7-5-1'
          }
        ],
        highlights: ['もう', 'まだ', 'ました', 'です', 'か']
      }
    },
    {
      pattern: 'N [は] / N [を]',
      flashcardSentences: [
        {
          jp: 'コーヒーは いかがですか。',
          romaji: 'Kōhī wa ikaga desu ka.',
          meaning: {
            en: 'Would you like some coffee? (polite offer)',
            vi: 'Bạn có muốn uống cà phê không? (mời một cách lịch sự)'
          }
        }
      ],
      highlights: ['は', 'を', 'です', 'か'],
      title: { en: 'Dropping particles in speech', vi: 'Lược trợ từ khi nói' },
      explanation: {
        en: 'In casual conversation は and を are often left out when the link between the sentences already makes the meaning clear.',
        vi: 'Trong hội thoại thân mật, は và を thường được lược khi nghĩa vẫn rõ.'
      },
      examples: [
        {
          jp: 'この スプーンは すてきですね。',
          romaji: 'Kono supūn wa suteki desu ne.',
          meaning: { en: 'This spoon is lovely.', vi: 'Cái thìa này đẹp nhỉ.' }
        },
        {
          jp: 'お茶は いかがですか。',
          romaji: 'Ocha wa ikaga desu ka.',
          meaning: { en: 'Would you like some tea?', vi: 'Bạn dùng trà nhé?' },
          ruby: [{ base: '茶', reading: 'ちゃ' }]
        },
        {
          jp: '年賀状を 書きますか。',
          romaji: 'Nengajō o kakimasu ka.',
          meaning: {
            en: "Are you writing New Year's cards?",
            vi: 'Bạn có viết thiếp mừng năm mới không?'
          },
          ruby: [
            { base: '年', reading: 'ねん' },
            { base: '賀', reading: 'が' },
            { base: '状', reading: 'じょう' },
            { base: '書', reading: 'か' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson7-new-year-cards',
      title: { en: "New Year's cards", vi: 'Thiếp mừng năm mới' },
      titleJp: '年賀状',
      titleRuby: [
        { base: '年', reading: 'ねん' },
        { base: '賀', reading: 'が' },
        { base: '状', reading: 'じょう' }
      ],
      lines: [
        {
          jp: '12月に 年賀状を 書きます。',
          romaji: 'Jūni-gatsu ni nengajō o kakimasu.',
          meaning: {
            en: "I write New Year's cards in December.",
            vi: 'Tháng 12 tôi viết thiếp mừng năm mới.'
          },
          ruby: [
            { base: '月', reading: 'がつ' },
            { base: '年', reading: 'ねん' },
            { base: '賀', reading: 'が' },
            { base: '状', reading: 'じょう' },
            { base: '書', reading: 'か' }
          ]
        },
        {
          jp: '先生と 友達に 送ります。',
          romaji: 'Sensei to tomodachi ni okurimasu.',
          meaning: {
            en: 'I send them to my teacher and my friends.',
            vi: 'Tôi gửi cho thầy/cô và bạn bè.'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '送', reading: 'おく' }
          ]
        },
        {
          jp: '母に 紙を もらいました。',
          romaji: 'Haha ni kami o moraimashita.',
          meaning: {
            en: 'I got the paper from my mother.',
            vi: 'Tôi được mẹ cho giấy.'
          },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '紙', reading: 'かみ' }
          ]
        },
        {
          jp: '私は いつも パソコンで 書きます。',
          romaji: 'Watashi wa itsumo pasokon de kakimasu.',
          meaning: {
            en: 'I always write them on my computer.',
            vi: 'Tôi luôn viết bằng máy vi tính.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '書', reading: 'か' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: "When does the speaker write New Year's cards?",
            vi: 'Người nói viết thiếp mừng năm mới vào lúc nào?'
          },
          jp: 'いつ 年賀状を 書きますか。',
          ruby: [
            { base: '年', reading: 'ねん' },
            { base: '賀', reading: 'が' },
            { base: '状', reading: 'じょう' },
            { base: '書', reading: 'か' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'In December', vi: 'Tháng 12' },
              jp: '12月に',
              ruby: [{ base: '月', reading: 'がつ' }]
            },
            {
              id: 'b',
              label: { en: 'In January', vi: 'Tháng 1' },
              jp: '1月に',
              ruby: [{ base: '月', reading: 'がつ' }]
            },
            { id: 'c', label: { en: 'At Christmas', vi: 'Dịp Giáng sinh' }, jp: 'クリスマスに' },
            {
              id: 'd',
              label: { en: 'Every Sunday', vi: 'Mỗi chủ nhật' },
              jp: '毎週 日曜日',
              ruby: [
                { base: '毎', reading: 'まい' },
                { base: '週', reading: 'しゅう' },
                { base: '日', reading: 'にち' },
                { base: '曜', reading: 'よう' },
                { base: '日', reading: 'び' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Who did the paper come from?', vi: 'Giấy là do ai cho?' },
          jp: '紙は だれに もらいましたか。',
          ruby: [{ base: '紙', reading: 'かみ' }],
          choices: [
            {
              id: 'a',
              label: { en: 'The teacher', vi: 'Thầy/cô' },
              jp: '先生',
              ruby: [
                { base: '先', reading: 'せん' },
                { base: '生', reading: 'せい' }
              ]
            },
            {
              id: 'b',
              label: { en: 'A friend', vi: 'Một người bạn' },
              jp: '友達',
              ruby: [
                { base: '友', reading: 'とも' },
                { base: '達', reading: 'だち' }
              ]
            },
            {
              id: 'c',
              label: { en: 'The mother', vi: 'Mẹ' },
              jp: '母',
              ruby: [{ base: '母', reading: 'はは' }]
            },
            {
              id: 'd',
              label: { en: 'The father', vi: 'Bố' },
              jp: '父',
              ruby: [{ base: '父', reading: 'ちち' }]
            }
          ],
          correctId: 'c'
        },
        {
          id: 'q3',
          question: { en: 'What does the speaker write with?', vi: 'Người nói viết bằng gì?' },
          jp: '何で 書きますか。',
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '書', reading: 'か' }
          ],
          choices: [
            { id: 'a', label: { en: 'A computer', vi: 'Máy vi tính' }, jp: 'パソコンで' },
            {
              id: 'b',
              label: { en: 'A mobile phone', vi: 'Điện thoại di động' },
              jp: '携帯電話で',
              ruby: [
                { base: '携', reading: 'けい' },
                { base: '帯', reading: 'たい' },
                { base: '電', reading: 'でん' },
                { base: '話', reading: 'わ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'A pencil', vi: 'Bút chì' },
              jp: '鉛筆で',
              ruby: [
                { base: '鉛', reading: 'えん' },
                { base: '筆', reading: 'ぴつ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'By hand', vi: 'Bằng tay' },
              jp: '手で',
              ruby: [{ base: '手', reading: 'て' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson7-lending',
      title: { en: 'Lending and borrowing', vi: 'Cho mượn và đi mượn' },
      titleJp: '貸す・借りる',
      titleRuby: [
        { base: '貸', reading: 'か' },
        { base: '借', reading: 'か' }
      ],
      lines: [
        {
          jp: 'きのう リンさんに 本を 貸しました。',
          romaji: 'Kinō Rin-san ni hon o kashimashita.',
          meaning: {
            en: 'Yesterday I lent Lin a book.',
            vi: 'Hôm qua tôi đã cho Lin mượn sách.'
          },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '貸', reading: 'か' }
          ]
        },
        {
          jp: 'リンさんは 私に メールを 送りました。',
          romaji: 'Rin-san wa watashi ni mēru o okurimashita.',
          meaning: { en: 'Lin sent me an email.', vi: 'Lin đã gửi email cho tôi.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '送', reading: 'おく' }
          ]
        },
        {
          jp: '私は 銀行から お金を 借りました。',
          romaji: 'Watashi wa ginkō kara okane o karimashita.',
          meaning: {
            en: 'I borrowed money from the bank.',
            vi: 'Tôi đã vay tiền từ ngân hàng.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '金', reading: 'かね' },
            { base: '借', reading: 'か' }
          ]
        },
        {
          jp: 'これから 切符を 買います。',
          romaji: 'Korekara kippu o kaimasu.',
          meaning: { en: 'I will buy a ticket after this.', vi: 'Sau đây tôi sẽ mua vé.' },
          ruby: [
            { base: '切', reading: 'きっ' },
            { base: '符', reading: 'ぷ' },
            { base: '買', reading: 'か' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What did the speaker lend Lin?', vi: 'Người nói cho Lin mượn gì?' },
          jp: 'リンさんに 何を 貸しましたか。',
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '貸', reading: 'か' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A book', vi: 'Sách' },
              jp: '本',
              ruby: [{ base: '本', reading: 'ほん' }]
            },
            {
              id: 'b',
              label: { en: 'Money', vi: 'Tiền' },
              jp: 'お金',
              ruby: [{ base: '金', reading: 'かね' }]
            },
            { id: 'c', label: { en: 'Scissors', vi: 'Kéo' }, jp: 'はさみ' },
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
          question: { en: 'Where did the money come from?', vi: 'Tiền vay từ đâu?' },
          jp: 'お金は どこから 借りましたか。',
          ruby: [
            { base: '金', reading: 'かね' },
            { base: '借', reading: 'か' }
          ],
          choices: [
            { id: 'a', label: { en: 'From Lin', vi: 'Từ Lin' }, jp: 'リンさんから' },
            {
              id: 'b',
              label: { en: 'From the bank', vi: 'Từ ngân hàng' },
              jp: '銀行から',
              ruby: [
                { base: '銀', reading: 'ぎん' },
                { base: '行', reading: 'こう' }
              ]
            },
            {
              id: 'c',
              label: { en: 'From the mother', vi: 'Từ mẹ' },
              jp: '母から',
              ruby: [{ base: '母', reading: 'はは' }]
            },
            {
              id: 'd',
              label: { en: 'From the post office', vi: 'Từ bưu điện' },
              jp: '郵便局から',
              ruby: [
                { base: '郵', reading: 'ゆう' },
                { base: '便', reading: 'びん' },
                { base: '局', reading: 'きょく' }
              ]
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-lesson7-christmas',
      title: { en: 'A Christmas present', vi: 'Quà Giáng sinh' },
      titleJp: 'クリスマスの プレゼント',
      lines: [
        {
          jp: 'クリスマスに 父に プレゼントを あげました。',
          romaji: 'Kurisumasu ni chichi ni purezento o agemashita.',
          meaning: {
            en: 'At Christmas I gave my father a present.',
            vi: 'Dịp Giáng sinh tôi đã tặng quà cho bố.'
          },
          ruby: [{ base: '父', reading: 'ちち' }]
        },
        {
          jp: 'シャツを あげました。',
          romaji: 'Shatsu o agemashita.',
          meaning: { en: 'I gave him a shirt.', vi: 'Tôi đã tặng một cái áo sơ mi.' }
        },
        {
          jp: '母から 花を もらいました。',
          romaji: 'Haha kara hana o moraimashita.',
          meaning: {
            en: 'I received flowers from my mother.',
            vi: 'Tôi đã nhận hoa từ mẹ.'
          },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '花', reading: 'はな' }
          ]
        },
        {
          jp: 'もう メールを 送りました。',
          romaji: 'Mō mēru o okurimashita.',
          meaning: { en: 'I have already sent an email.', vi: 'Tôi đã gửi email rồi.' },
          ruby: [{ base: '送', reading: 'おく' }]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What did the speaker give their father?', vi: 'Người nói tặng bố gì?' },
          jp: '父に 何を あげましたか。',
          ruby: [
            { base: '父', reading: 'ちち' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Flowers', vi: 'Hoa' },
              jp: '花',
              ruby: [{ base: '花', reading: 'はな' }]
            },
            { id: 'b', label: { en: 'A shirt', vi: 'Áo sơ mi' }, jp: 'シャツ' },
            {
              id: 'c',
              label: { en: 'A book', vi: 'Sách' },
              jp: '本',
              ruby: [{ base: '本', reading: 'ほん' }]
            },
            {
              id: 'd',
              label: { en: 'Money', vi: 'Tiền' },
              jp: 'お金',
              ruby: [{ base: '金', reading: 'かね' }]
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: {
            en: 'What did the speaker receive from their mother?',
            vi: 'Người nói nhận gì từ mẹ?'
          },
          jp: '母から 何を もらいましたか。',
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Flowers', vi: 'Hoa' },
              jp: '花',
              ruby: [{ base: '花', reading: 'はな' }]
            },
            { id: 'b', label: { en: 'A shirt', vi: 'Áo sơ mi' }, jp: 'シャツ' },
            {
              id: 'c',
              label: { en: 'Paper', vi: 'Giấy' },
              jp: '紙',
              ruby: [{ base: '紙', reading: 'かみ' }]
            },
            { id: 'd', label: { en: 'A present', vi: 'Quà' }, jp: 'プレゼント' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Has the email been sent?', vi: 'Email đã gửi chưa?' },
          jp: 'メールは もう 送りましたか。',
          ruby: [{ base: '送', reading: 'おく' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Yes, already', vi: 'Rồi, đã gửi' },
              jp: 'はい、もう 送りました',
              ruby: [{ base: '送', reading: 'おく' }]
            },
            { id: 'b', label: { en: 'Not yet', vi: 'Chưa' }, jp: 'まだです' },
            {
              id: 'c',
              label: { en: 'It will be sent tomorrow', vi: 'Mai mới gửi' },
              jp: 'あした 送ります',
              ruby: [{ base: '送', reading: 'おく' }]
            },
            {
              id: 'd',
              label: { en: 'The text does not say', vi: 'Bài không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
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
      title: { en: 'My own family', vi: 'Gia đình của tôi' },
      intro: {
        en: 'Humble words, used when you talk about your own relatives to someone else.',
        vi: 'Từ khiêm nhường, dùng khi nói về người thân của mình với người khác.'
      },
      items: [
        {
          kana: 'そふ',
          partOfSpeech: 'noun',
          kanji: '祖父',
          romaji: 'sofu',
          meaning: { en: 'my grandfather', vi: 'ông của tôi' },
          ruby: [
            { base: '祖', reading: 'そ' },
            { base: '父', reading: 'ふ' }
          ]
        },
        {
          kana: 'そぼ',
          partOfSpeech: 'noun',
          kanji: '祖母',
          romaji: 'sobo',
          meaning: { en: 'my grandmother', vi: 'bà của tôi' },
          ruby: [
            { base: '祖', reading: 'そ' },
            { base: '母', reading: 'ぼ' }
          ]
        },
        {
          kana: 'そふぼ',
          partOfSpeech: 'noun',
          kanji: '祖父母',
          romaji: 'sofubo',
          meaning: { en: 'my grandparents', vi: 'ông bà của tôi' },
          ruby: [
            { base: '祖', reading: 'そ' },
            { base: '父', reading: 'ふ' },
            { base: '母', reading: 'ぼ' }
          ]
        },
        {
          kana: 'りょうしん',
          partOfSpeech: 'noun',
          kanji: '両親',
          romaji: 'ryōshin',
          meaning: { en: 'my parents', vi: 'bố mẹ tôi' },
          ruby: [
            { base: '両', reading: 'りょう' },
            { base: '親', reading: 'しん' }
          ]
        },
        {
          kana: 'あに',
          partOfSpeech: 'noun',
          kanji: '兄',
          romaji: 'ani',
          meaning: { en: 'my older brother', vi: 'anh trai tôi' },
          ruby: [{ base: '兄', reading: 'あに' }]
        },
        {
          kana: 'あね',
          partOfSpeech: 'noun',
          kanji: '姉',
          romaji: 'ane',
          meaning: { en: 'my older sister', vi: 'chị gái tôi' },
          ruby: [{ base: '姉', reading: 'あね' }]
        },
        {
          kana: 'おとうと',
          partOfSpeech: 'noun',
          kanji: '弟',
          romaji: 'otōto',
          meaning: { en: 'my younger brother', vi: 'em trai tôi' },
          ruby: [{ base: '弟', reading: 'おとうと' }]
        },
        {
          kana: 'いもうと',
          partOfSpeech: 'noun',
          kanji: '妹',
          romaji: 'imōto',
          meaning: { en: 'my younger sister', vi: 'em gái tôi' },
          ruby: [{ base: '妹', reading: 'いもうと' }]
        },
        {
          kana: 'きょうだい',
          partOfSpeech: 'noun',
          kanji: '兄弟',
          romaji: 'kyōdai',
          meaning: { en: 'my siblings', vi: 'anh chị em tôi' },
          ruby: [
            { base: '兄', reading: 'きょう' },
            { base: '弟', reading: 'だい' }
          ]
        },
        {
          kana: 'おっと',
          partOfSpeech: 'noun',
          kanji: '夫',
          romaji: 'otto',
          meaning: { en: 'my husband', vi: 'chồng tôi' },
          ruby: [{ base: '夫', reading: 'おっと' }]
        },
        {
          kana: 'つま',
          partOfSpeech: 'noun',
          kanji: '妻',
          romaji: 'tsuma',
          meaning: { en: 'my wife', vi: 'vợ tôi' },
          ruby: [{ base: '妻', reading: 'つま' }]
        },
        {
          kana: 'ふうふ',
          partOfSpeech: 'noun',
          kanji: '夫婦',
          romaji: 'fūfu',
          meaning: { en: 'married couple', vi: 'vợ chồng' },
          ruby: [
            { base: '夫', reading: 'ふう' },
            { base: '婦', reading: 'ふ' }
          ]
        },
        {
          kana: 'むすこ',
          partOfSpeech: 'noun',
          kanji: '息子',
          romaji: 'musuko',
          meaning: { en: 'my son', vi: 'con trai tôi' },
          ruby: [
            { base: '息', reading: 'むす' },
            { base: '子', reading: 'こ' }
          ]
        },
        {
          kana: 'むすめ',
          partOfSpeech: 'noun',
          kanji: '娘',
          romaji: 'musume',
          meaning: { en: 'my daughter', vi: 'con gái tôi' },
          ruby: [{ base: '娘', reading: 'むすめ' }]
        },
        {
          kana: 'こども',
          partOfSpeech: 'noun',
          kanji: '子ども',
          romaji: 'kodomo',
          meaning: { en: 'my children', vi: 'con của tôi' },
          ruby: [{ base: '子', reading: 'こ' }]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: "Someone else's family", vi: 'Gia đình người khác' },
      intro: {
        en: "Polite words for another person's relatives. The prefixes お and ご plus the suffix さん show respect.",
        vi: 'Từ lịch sự dùng cho người thân của người khác. Tiền tố お, ご cùng hậu tố さん thể hiện sự tôn trọng.'
      },
      items: [
        {
          kana: 'おじいさん',
          partOfSpeech: 'noun',
          romaji: 'ojiisan',
          meaning: {
            en: "grandfather (someone else's), old man",
            vi: 'ông (của người khác), ông cụ'
          }
        },
        {
          kana: 'おばあさん',
          partOfSpeech: 'noun',
          romaji: 'obāsan',
          meaning: {
            en: "grandmother (someone else's), old woman",
            vi: 'bà (của người khác), bà cụ'
          }
        },
        {
          kana: 'ごりょうしん',
          partOfSpeech: 'noun',
          kanji: 'ご両親',
          romaji: 'goryōshin',
          meaning: { en: "parents (someone else's)", vi: 'bố mẹ (của người khác)' },
          ruby: [
            { base: '両', reading: 'りょう' },
            { base: '親', reading: 'しん' }
          ]
        },
        {
          kana: 'おにいさん',
          partOfSpeech: 'noun',
          kanji: 'お兄さん',
          romaji: 'oniisan',
          meaning: { en: "older brother (someone else's)", vi: 'anh trai (của người khác)' },
          ruby: [{ base: '兄', reading: 'にい' }]
        },
        {
          kana: 'おねえさん',
          partOfSpeech: 'noun',
          kanji: 'お姉さん',
          romaji: 'onēsan',
          meaning: { en: "older sister (someone else's)", vi: 'chị gái (của người khác)' },
          ruby: [{ base: '姉', reading: 'ねえ' }]
        },
        {
          kana: 'おとうとさん',
          partOfSpeech: 'noun',
          kanji: '弟さん',
          romaji: 'otōtosan',
          meaning: { en: "younger brother (someone else's)", vi: 'em trai (của người khác)' },
          ruby: [{ base: '弟', reading: 'おとうと' }]
        },
        {
          kana: 'いもうとさん',
          partOfSpeech: 'noun',
          kanji: '妹さん',
          romaji: 'imōtosan',
          meaning: { en: "younger sister (someone else's)", vi: 'em gái (của người khác)' },
          ruby: [{ base: '妹', reading: 'いもうと' }]
        },
        {
          kana: 'ごきょうだい',
          partOfSpeech: 'noun',
          kanji: 'ご兄弟',
          romaji: 'gokyōdai',
          meaning: { en: "siblings (someone else's)", vi: 'anh chị em (của người khác)' },
          ruby: [
            { base: '兄', reading: 'きょう' },
            { base: '弟', reading: 'だい' }
          ]
        },
        {
          kana: 'ごしゅじん',
          partOfSpeech: 'noun',
          kanji: 'ご主人',
          romaji: 'goshujin',
          meaning: { en: "husband (someone else's)", vi: 'chồng (của người khác)' },
          ruby: [
            { base: '主', reading: 'しゅ' },
            { base: '人', reading: 'じん' }
          ]
        },
        {
          kana: 'おくさん',
          partOfSpeech: 'noun',
          kanji: '奥さん',
          romaji: 'okusan',
          meaning: { en: "wife (someone else's)", vi: 'vợ (của người khác)' },
          ruby: [{ base: '奥', reading: 'おく' }]
        },
        {
          kana: 'ごふうふ',
          partOfSpeech: 'noun',
          kanji: 'ご夫婦',
          romaji: 'gofūfu',
          meaning: { en: "married couple (someone else's)", vi: 'vợ chồng (của người khác)' },
          ruby: [
            { base: '夫', reading: 'ふう' },
            { base: '婦', reading: 'ふ' }
          ]
        },
        {
          kana: 'むすこさん',
          partOfSpeech: 'noun',
          kanji: '息子さん',
          romaji: 'musukosan',
          meaning: { en: "son (someone else's)", vi: 'con trai (của người khác)' },
          ruby: [
            { base: '息', reading: 'むす' },
            { base: '子', reading: 'こ' }
          ]
        },
        {
          kana: 'むすめさん',
          partOfSpeech: 'noun',
          kanji: '娘さん',
          romaji: 'musumesan',
          meaning: { en: "daughter (someone else's)", vi: 'con gái (của người khác)' },
          ruby: [{ base: '娘', reading: 'むすめ' }]
        },
        {
          kana: 'おこさん',
          partOfSpeech: 'noun',
          kanji: 'お子さん',
          romaji: 'okosan',
          meaning: { en: "children (someone else's)", vi: 'con (của người khác)' },
          ruby: [{ base: '子', reading: 'こ' }]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'スペイン',
          partOfSpeech: 'noun',
          romaji: 'Supein',
          meaning: { en: 'Spain', vi: 'Spain - Tây Ban Nha' }
        }
      ]
    }
  ]
};
