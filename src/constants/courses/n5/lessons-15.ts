import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 15 (ご家族はお元気ですか - permission, prohibition, 〜ています states). */
export const n5Lesson15: Lesson<Bilingual> = {
  id: 'lesson-15',
  number: 15,
  title: {
    vi: 'Tôi chụp ảnh ở đây được không?',
    en: 'May I take photos here?'
  },
  focus: {
    vi: 'Xin phép với 〜ても いいですか, cấm làm gì với 〜ては いけません, nói trạng thái, nghề nghiệp với 〜ています, và nói vào đâu, để ở đâu với に.',
    en: 'Ask permission with 〜ても いいですか, say what is not allowed with 〜ては いけません, talk about states and jobs with 〜ています, and say what you go into or where you put things with に.'
  },
  vocab: [
    {
      word: '{置|お}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đặt, để (nhóm 1: 置いて, khác 起きます "thức dậy" nhóm 2: 起きて)',
        en: 'to put, to place (Group 1: 置いて; not 起きます "to get up", which is Group 2: 起きて)'
      }
    },
    {
      word: '{作|つく}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm (đồ vật, món ăn, phần mềm, ...), chế tạo, sản xuất',
        en: 'to make (things, food, software, ...), to produce'
      }
    },
    {
      word: '{売|う}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bán (車を〜: bán xe hơi)',
        en: 'to sell (車を〜: sell cars)'
      }
    },
    {
      word: '{知|し}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'biết (người, số điện thoại, ...; 知っています: biết, 知りません: không biết)',
        en: "to get to know (a person, a phone number, ...; 知っています: know, 知りません: don't know)"
      }
    },
    {
      word: '{住|す}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sinh sống, ở lâu dài (tại một nơi)',
        en: 'to live (in a place, long-term)'
      }
    },
    {
      word: '{研|けん}{究|きゅう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nghiên cứu',
        en: 'to research, to do research'
      }
    },
    {
      word: '{思|おも}い{出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhớ ra, nhớ lại (名前を〜: nhớ ra tên)',
        en: 'to remember, to recall (名前を〜: recall a name)'
      }
    },
    {
      word: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'kính ngữ của います / 行きます / 来ます (có, ở, đi, đến), dùng cho khách, người trên, không dùng cho mình (先生は いらっしゃいますか: Thầy/Cô có ở đây không ạ?)',
        en: 'respectful form of います / 行きます / 来ます (to be, to go, to come), used for customers and people above you, never for yourself (先生は いらっしゃいますか: Is the teacher here?)'
      }
    },
    {
      word: '{資|し}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tài liệu',
        en: 'materials, documents'
      }
    },
    {
      word: 'カタログ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'catalog (cuốn giới thiệu sản phẩm)',
        en: 'catalog'
      }
    },
    {
      word: '{時|じ}{刻|こく}{表|ひょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bảng giờ chạy (tàu, xe buýt, ...)',
        en: 'timetable (trains, buses, ...)'
      }
    },
    {
      word: '{服|ふく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quần áo',
        en: 'clothes'
      }
    },
    {
      word: '{製|せい}{品|ひん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sản phẩm',
        en: 'product'
      }
    },
    {
      word: 'ソフト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'software - phần mềm',
        en: 'software'
      }
    },
    {
      word: '{電|でん}{子|し}{辞|じ}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'từ điển điện tử',
        en: 'electronic dictionary'
      }
    },
    {
      word: '{経|けい}{済|ざい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kinh tế',
        en: 'economy, economics'
      }
    },
    {
      word: '{市|し}{役|やく}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tòa thị chính',
        en: 'city hall'
      }
    },
    {
      word: '{工|こう}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà máy, xưởng',
        en: 'factory'
      }
    },
    {
      word: '{高|こう}{校|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường trung học phổ thông',
        en: 'high school'
      }
    },
    {
      word: '{歯|は}{医|い}{者|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nha sĩ, phòng khám nha khoa',
        en: "dentist, dentist's office"
      }
    },
    {
      word: '{床|とこ}{屋|や}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiệm cắt tóc nam, thợ cắt tóc',
        en: 'barbershop, barber'
      }
    },
    {
      word: 'プレイガイド',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'play guide - đại lý bán vé (ca nhạc, thể thao, ...)',
        en: 'ticket agency (concerts, sports, ...)'
      }
    },
    {
      word: '{独|どく}{身|しん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'độc thân',
        en: 'single, unmarried'
      }
    },
    {
      word: '{専|せん}{門|もん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chuyên môn, chuyên ngành',
        en: 'specialty, major (field of study)'
      }
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'mọi người, các anh/chị (lịch sự, không tính mình)',
        en: 'everyone, all of you (polite; does not include yourself)'
      }
    }
  ],
  phrases: [
    {
      word: 'ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Gia đình anh/chị có khỏe không ạ?',
        en: 'How is your family? (polite)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson15-family',
      title: {
        vi: 'Ảnh gia đình',
        en: 'A family photo'
      },
      summary: {
        vi: 'Anh Yamada cho anh Miller xem ảnh, hai người nói chuyện về gia đình.',
        en: 'Mr. Yamada shows Mr. Miller a photo, and they talk about their families.'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{山|やま}{田|だ}さん、ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？',
          meaning: {
            vi: 'Anh Yamada, gia đình anh có khỏe không?',
            en: 'Mr. Yamada, how is your family?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ、{元|げん}{気|き}です。ありがとうございます。これは{家|か}{族|ぞく}の{写|しゃ}{真|しん}です。',
          meaning: {
            vi: 'Vâng, khỏe cả. Cảm ơn anh. Đây là ảnh gia đình tôi.',
            en: "Yes, they're all well. Thank you. This is a photo of my family."
          }
        },
        {
          speakerId: 'miller',
          ja: 'すてきな{写|しゃ}{真|しん}ですね。この{方|かた}は{妹|いもうと}さんですか？',
          meaning: {
            vi: 'Ảnh đẹp quá. Người này là em gái anh à?',
            en: 'What a lovely photo. Is this your younger sister?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'はい。{妹|いもうと}は{独|どく}{身|しん}です。{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}しています。',
          meaning: {
            vi: 'Vâng. Em gái tôi còn độc thân. Em ấy nghiên cứu kinh tế ở trường đại học.',
            en: 'Yes. My younger sister is single. She does research in economics at a university.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'お{兄|にい}さんもいらっしゃいますか？',
          meaning: {
            vi: 'Anh còn có anh trai nữa không?',
            en: 'Do you have an older brother too?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ。{兄|あに}は{結|けっ}{婚|こん}しています。{今|いま}、{北|ほっ}{海|かい}{道|どう}に{住|す}んでいます。',
          meaning: {
            vi: 'Có. Anh trai tôi đã có gia đình. Bây giờ anh ấy sống ở Hokkaido.',
            en: 'Yes. My older brother is married. He lives in Hokkaido now.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。{私|わたし}の{兄|あに}はアメリカの{会|かい}{社|しゃ}でソフトを{作|つく}っています。',
          meaning: {
            vi: 'Vậy à. Anh trai tôi làm phần mềm ở một công ty bên Mỹ.',
            en: 'I see. My older brother makes software at a company in America.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。アメリカは{遠|とお}いですね。',
          meaning: {
            vi: 'Vậy à. Mỹ xa nhỉ.',
            en: "I see. America is far away, isn't it?"
          }
        }
      ]
    },
    {
      id: 'conv-lesson15-catalog',
      title: {
        vi: 'Ở quầy sản phẩm',
        en: 'At the product booth'
      },
      summary: {
        vi: 'Một vị khách xin chị Sato cho xem catalog và tài liệu sản phẩm.',
        en: 'A visitor asks Ms. Sato if she can look at a catalog and product materials.'
      },
      speakers: [
        {
          id: 'lee',
          name: 'イー',
          gender: 'female'
        },
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'lee',
          ja: 'すみません。このカタログを{見|み}てもいいですか？',
          meaning: {
            vi: 'Xin lỗi, tôi xem catalog này được không?',
            en: 'Excuse me, may I look at this catalog?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'はい、どうぞ。こちらに{座|すわ}ってください。',
          meaning: {
            vi: 'Vâng, mời chị. Chị ngồi đây ạ.',
            en: 'Yes, please do. Please have a seat here.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'この{製|せい}{品|ひん}の{資|し}{料|りょう}も{見|み}てもいいですか？',
          meaning: {
            vi: 'Tôi xem thêm tài liệu của sản phẩm này được không?',
            en: 'May I look at the materials for this product too?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、いいですよ。すみませんが、この{紙|かみ}に{名|な}{前|まえ}と{電|でん}{話|わ}{番|ばん}{号|ごう}を{書|か}いてください。',
          meaning: {
            vi: 'Vâng, được chứ. Xin lỗi, chị viết tên và số điện thoại vào tờ giấy này giúp tôi.',
            en: 'Yes, of course. Excuse me, please write your name and phone number on this piece of paper.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'はい、わかりました。この{製|せい}{品|ひん}は{何|なん}のソフトですか？',
          meaning: {
            vi: 'Vâng ạ. Sản phẩm này là phần mềm gì vậy chị?',
            en: 'All right. What kind of software is this product?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{日|に}{本|ほん}{語|ご}の{勉|べん}{強|きょう}のソフトです。',
          meaning: {
            vi: 'Là phần mềm học tiếng Nhật.',
            en: "It's software for studying Japanese."
          }
        },
        {
          speakerId: 'lee',
          ja: 'そうですか。ありがとうございます。',
          meaning: {
            vi: 'Vậy à. Cảm ơn chị.',
            en: 'I see. Thank you.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson15-smoking',
      title: {
        vi: 'Hút thuốc ở đây được không?',
        en: 'May I smoke here?'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'staff',
          name: '店員',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。ここでたばこを{吸|す}ってもいいですか？',
          meaning: {
            vi: 'Xin lỗi, tôi hút thuốc ở đây được không?',
            en: 'Excuse me, may I smoke here?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'すみません、ここはちょっと……。',
          meaning: {
            vi: 'Xin lỗi, ở đây thì không tiện ạ.',
            en: "I'm sorry, not here..."
          }
        },
        {
          speakerId: 'staff',
          ja: 'あちらで{吸|す}ってください。',
          meaning: {
            vi: 'Mời chị ra đằng kia hút.',
            en: 'Please smoke over there.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'わかりました。すみません。',
          meaning: {
            vi: 'Vâng ạ. Xin lỗi chị.',
            en: "All right. I'm sorry."
          }
        }
      ]
    },
    {
      id: 'conv-lesson15-test',
      title: {
        vi: 'Trước giờ kiểm tra',
        en: 'Before the test'
      },
      summary: {
        vi: 'Tom hỏi thầy Yamada được dùng những gì trong giờ kiểm tra.',
        en: 'Tom asks Mr. Yamada what he may use during the test.'
      },
      speakers: [
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: '{皆|みな}さん、これから{試|し}{験|けん}です。この{紙|かみ}に{名|な}{前|まえ}を{書|か}いてください。',
          meaning: {
            vi: 'Các em, bây giờ là giờ kiểm tra. Các em viết tên vào tờ giấy này.',
            en: 'Everyone, the test is about to start. Please write your names on this piece of paper.'
          }
        },
        {
          speakerId: 'tom',
          ja: '{先|せん}{生|せい}、{電|でん}{子|し}{辞|じ}{書|しょ}を{使|つか}ってもいいですか？',
          meaning: {
            vi: 'Thưa thầy, em dùng từ điển điện tử được không ạ?',
            en: 'Mr. Yamada, may I use an electronic dictionary?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'いいえ、{辞|じ}{書|しょ}を{使|つか}ってはいけません。',
          meaning: {
            vi: 'Không, không được dùng từ điển.',
            en: 'No, you must not use a dictionary.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'はい、わかりました。ボールペンで{書|か}いてもいいですか？',
          meaning: {
            vi: 'Vâng, em hiểu rồi. Em viết bằng bút bi được không ạ?',
            en: 'All right. May I write with a ballpoint pen?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ、いいですよ。',
          meaning: {
            vi: 'Ừ, được.',
            en: "Yes, that's fine."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ても いいですか / V-ても いいです',
      flashcardSentences: [
        {
          ja: 'ここで{写|しゃ}{真|しん}を{撮|と}ってもいいです。',
          meaning: {
            vi: 'Ở đây được phép chụp ảnh.',
            en: 'You may take photos here.'
          }
        },
        {
          ja: 'ええ、いいですよ。',
          meaning: {
            vi: 'Vâng, được chứ. (trả lời câu "Tôi hút thuốc ở đây được không?")',
            en: 'Yes, that\'s fine. (answer to "May I smoke here?")'
          }
        },
        {
          ja: 'ここでたばこを{吸|す}ってもいいですか？',
          meaning: {
            vi: 'Tôi hút thuốc ở đây được không?',
            en: 'May I smoke here?'
          }
        },
        {
          ja: 'いいえ、{吸|す}ってはいけません。',
          meaning: {
            vi: 'Không, không được hút. (trả lời câu "Tôi hút thuốc ở đây được không?", nêu quy định, giáo viên hay người quản lý nói)',
            en: 'No, you must not smoke. (answer to "May I smoke here?"; states a rule, said by a teacher or a person in charge)'
          }
        },
        {
          ja: 'すみません、{外|そと}で{吸|す}ってください。',
          meaning: {
            vi: 'Xin lỗi, anh/chị ra ngoài hút nhé. (trả lời câu "Tôi hút thuốc ở đây được không?", từ chối nhẹ nhàng)',
            en: 'I\'m sorry, please smoke outside. (answer to "May I smoke here?"; a gentle refusal)'
          }
        }
      ],
      clozes: [
        {
          before: 'このカタログを{見|み}',
          answer: 'ても',
          after: 'いいですか？',
          distractors: ['ては', 'でも', 'に'],
          meaning: {
            vi: 'Tôi xem catalog này được không?',
            en: 'May I look at this catalog?'
          }
        },
        {
          before: 'ここで{写|しゃ}{真|しん}を',
          answer: '{撮|と}っても',
          after: 'いいですか？',
          distractors: ['{撮|と}りても', '{撮|と}っては', '{撮|と}んでも'],
          meaning: {
            vi: 'Tôi chụp ảnh ở đây được không?',
            en: 'May I take photos here?'
          }
        },
        {
          before: '「この{部屋|へや}に{入|はい}ってもいいですか？」「ええ、',
          answer: 'いいですよ',
          after: '。」',
          distractors: ['いけません', 'いいですか', 'だめです'],
          meaning: {
            vi: 'Tôi vào phòng này được không? - Vâng, được chứ.',
            en: "May I go into this room? - Yes, that's fine."
          }
        }
      ],
      title: {
        vi: 'Xin phép, cho phép',
        en: 'Asking and giving permission'
      },
      explanation: {
        vi: 'Thể て + も いいですか ({吸|す}って → {吸|す}っても いいですか) hỏi có được làm gì không. V-ても いいです (không có か) cho phép. [Xem cách chia thể て ở đây](/guides/verb-forms#te).',
        en: 'The て form + も いいですか ({吸|す}って → {吸|す}っても いいですか) asks whether you may do something. V-ても いいです (without か) gives permission. [See how to make the て form here](/guides/verb-forms#te).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Đồng ý: はい、いいです hoặc ええ、いいですよ. Không cho phép: すみません、ちょっと…… là cách từ chối mềm, hay dùng nhất. Cũng có thể xin lỗi rồi nêu lý do hoặc cách khác. いいえ、[V-ては いけません](n5-15: V-ては いけません) thì mạnh, nêu quy định, do giáo viên hay người quản lý nói. Nói với khách hay người trên thì nghe như ra lệnh. Không trả lời いいえ、よくないです.',
          en: 'To say yes: はい、いいです or ええ、いいですよ. To say no: すみません、ちょっと…… is the soft refusal, and the most common one. You can also say sorry and then give a reason or another way. いいえ、[V-ては いけません](n5-15: V-ては いけません) is strong: it states a rule and is said by a teacher or a person in charge. To a customer or someone above you it sounds like an order. Do not answer いいえ、よくないです.'
        },
        examples: [
          {
            ja: 'このカタログを{見|み}てもいいですか？',
            meaning: {
              vi: 'Tôi xem catalog này được không?',
              en: 'May I look at this catalog?'
            },

            dialogueGroup: 'qa-15-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、いいですよ。どうぞ。',
            meaning: {
              vi: 'Vâng, được chứ. Xin mời.',
              en: "Yes, that's fine. Please go ahead."
            },
            dialogueGroup: 'qa-15-1-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          },
          {
            ja: 'ここで{写|しゃ}{真|しん}を{撮|と}ってもいいですか？',
            meaning: {
              vi: 'Tôi chụp ảnh ở đây được không?',
              en: 'May I take photos here?'
            },

            dialogueGroup: 'qa-15-1-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: 'すみません、ちょっと……。',
            meaning: {
              vi: 'Xin lỗi, chỗ này thì không tiện...',
              en: "I'm sorry, that's a bit..."
            },
            dialogueGroup: 'qa-15-1-2',
            speaker: {
              name: '係員',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-ては いけません',
      flashcardSentences: [
        {
          ja: '{教|きょう}{室|しつ}で{食|た}べてはいけません。',
          meaning: {
            vi: 'Không được ăn trong lớp học.',
            en: 'You must not eat in the classroom.'
          }
        }
      ],
      clozes: [
        {
          before: 'ここでたばこを{吸|す}っ',
          answer: 'ては',
          after: 'いけません。',
          distractors: ['ても', 'て', 'では'],
          meaning: {
            vi: 'Không được hút thuốc ở đây.',
            en: 'You must not smoke here.'
          }
        },
        {
          before: '{図|と}{書|しょ}{館|かん}で',
          answer: '{食|た}べては',
          after: 'いけません。',
          distractors: ['{食|た}べても', '{食|た}べりては', '{食|た}べっては'],
          meaning: {
            vi: 'Không được ăn trong thư viện.',
            en: 'You must not eat in the library.'
          }
        },
        {
          before: 'この{部屋|へや}に{入|はい}っては',
          answer: 'いけません',
          after: '。',
          distractors: ['いいです', 'いいですか', 'いけませんか'],
          meaning: {
            vi: 'Không được vào phòng này.',
            en: 'You must not go into this room.'
          }
        }
      ],
      title: {
        vi: 'Cấm, không được làm',
        en: 'Not allowed'
      },
      explanation: {
        vi: 'Thể て + は いけません ({吸|す}って → {吸|す}っては いけません) nói không được phép làm gì. Thường dùng khi nêu quy định, nội quy, hoặc khi thầy cô, bố mẹ nhắc. Nói ngắn: だめです.',
        en: 'The て form + は いけません ({吸|す}って → {吸|す}っては いけません) says that something is not allowed. It is mostly used to state rules, or when teachers and parents correct children. A short way to say it: だめです.'
      },

      examples: [
        {
          ja: 'ここでたばこを{吸|す}ってはいけません。',
          meaning: {
            vi: 'Không được hút thuốc ở đây.',
            en: 'You must not smoke here.'
          }
        },
        {
          ja: '{図|と}{書|しょ}{館|かん}で{食|た}べてはいけません。',
          meaning: {
            vi: 'Không được ăn trong thư viện.',
            en: 'You must not eat in the library.'
          }
        },
        {
          ja: 'この{部屋|へや}に{入|はい}ってはいけません。',
          meaning: {
            vi: 'Không được vào phòng này.',
            en: 'You must not go into this room.'
          }
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      flashcardSentences: [
        {
          ja: '{姉|あね}は{結|けっ}{婚|こん}しています。',
          meaning: {
            vi: 'Chị gái tôi đã có gia đình.',
            en: 'My older sister is married.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}はその{人|ひと}を',
          answer: '{知|し}っています',
          after: '。',
          distractors: ['{知|し}ります', '{知|し}りています', '{知|し}っていません'],
          meaning: {
            vi: 'Tôi biết người đó.',
            en: 'I know that person.'
          }
        },
        {
          before: '「その{人|ひと}を{知|し}っていますか？」「すみません、',
          answer: '{知|し}りません',
          after: '。」',
          distractors: ['{知|し}っていません', '{知|し}りませんでした', '{知|し}っています'],
          meaning: {
            vi: 'Anh/Chị có biết người đó không? - Xin lỗi, tôi không biết.',
            en: "Do you know that person? - Sorry, I don't."
          }
        },
        {
          before: '{今|いま}、{大|おお}{阪|さか}に',
          answer: '{住|す}んでいます',
          after: '。',
          distractors: ['{住|す}みます', '{住|す}みています', '{住|す}んでいません'],
          meaning: {
            vi: 'Bây giờ tôi sống ở Osaka.',
            en: 'I live in Osaka now.'
          }
        }
      ],
      explanation: {
        vi: '[V-ています](n5-14: V-て います) thường là đang làm. Với một số động từ, V-ています lại nói một việc đã xảy ra từ trước và kết quả vẫn còn đến bây giờ: đã biết nên giờ vẫn biết, đã cưới nên giờ có gia đình. Khi dịch không thêm "đang".\nBốn từ cần nhớ: {知|し}っています (biết), {住|す}んでいます (sống ở), {持|も}っています (có), {結|けっ}{婚|こん}しています (đã có gia đình).\nLưu ý:\n- Phủ định của {知|し}っています là {知|し}りません, không nói {知|し}っていません. Các từ khác phủ định như thường: {住|す}んでいません, {持|も}っていません.\n- {持|も}っています còn có nghĩa đang cầm trên tay. Nói có một đồ vật thì dùng [あります](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です) cũng được. Riêng {時|じ}{間|かん} và {約|やく}{束|そく} (cuộc hẹn) thì chỉ dùng あります.\n- {行|い}っています (đã đi và đang ở đó), {来|き}ています (đã đến và đang ở đây) cũng chỉ trạng thái, không phải đang trên đường đi.\n- Nơi sống đi với に, không dùng で: {大|おお}{阪|さか}に {住|す}んでいます. Nơi làm việc thì dùng で: {銀|ぎん}{行|こう}で {働|はたら}いています.',
        en: '[V-ています](n5-14: V-て います) usually means doing something right now. With some verbs, though, V-ています says that something happened earlier and its result still holds now: you learned it, so you still know it; you got married, so you are married now. Do not translate these with "-ing".\nFour to remember: {知|し}っています (to know), {住|す}んでいます (to live in), {持|も}っています (to have), {結|けっ}{婚|こん}しています (to be married).\nNotes:\n- The negative of {知|し}っています is {知|し}りません, not {知|し}っていません. The others make the negative as usual: {住|す}んでいません, {持|も}っていません.\n- {持|も}っています can also mean holding something in your hand. To say you have a thing, [あります](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です) works too. But for {時|じ}{間|かん} and {約|やく}{束|そく} (an appointment), use only あります.\n- {行|い}っています (has gone and is there now) and {来|き}ています (has come and is here now) also describe a state, not being on the way.\n- The place where you live takes に, not で: {大|おお}{阪|さか}に {住|す}んでいます. The place where you work takes で: {銀|ぎん}{行|こう}で {働|はたら}いています.'
      },

      examples: [
        {
          ja: '{私|わたし}はその{人|ひと}を{知|し}っています。',
          meaning: {
            vi: 'Tôi biết người đó.',
            en: 'I know that person.'
          }
        },
        {
          ja: 'すみません、{知|し}りません。',
          meaning: {
            vi: 'Xin lỗi, tôi không biết.',
            en: "Sorry, I don't know."
          }
        },
        {
          ja: '{今|いま}、{大|おお}{阪|さか}に{住|す}んでいます。',
          meaning: {
            vi: 'Bây giờ tôi sống ở Osaka.',
            en: 'I live in Osaka now.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{電|でん}{子|し}{辞|じ}{書|しょ}を{持|も}っていますか？',
            meaning: {
              vi: 'Anh có từ điển điện tử không?',
              en: 'Do you have an electronic dictionary?'
            },

            dialogueGroup: 'qa-15-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はい、{持|も}っています。',
            meaning: {
              vi: 'Có, tôi có.',
              en: 'Yes, I have one.'
            },

            dialogueGroup: 'qa-15-3-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{結|けっ}{婚|こん}していますか？',
            meaning: {
              vi: 'Anh đã có gia đình chưa?',
              en: 'Are you married?'
            },
            dialogueGroup: 'qa-15-3-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{独|どく}{身|しん}です。',
            meaning: {
              vi: 'Chưa, tôi còn độc thân.',
              en: "No, I'm single."
            },
            dialogueGroup: 'qa-15-3-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-ています (occupation)',
      flashcardSentences: [
        {
          ja: '{兄|あに}は{銀|ぎん}{行|こう}で{働|はたら}いています。',
          meaning: {
            vi: 'Anh trai tôi làm việc ở ngân hàng.',
            en: 'My older brother works at a bank.'
          }
        }
      ],
      clozes: [
        {
          before: '{兄|あに}は{銀|ぎん}{行|こう}で',
          answer: '{働|はたら}いています',
          after: '。',
          distractors: [
            '{働|はたら}きています',
            '{働|はたら}いてください',
            '{働|はたら}いていません'
          ],
          meaning: {
            vi: 'Anh trai tôi làm việc ở ngân hàng.',
            en: 'My older brother works at a bank.'
          }
        },
        {
          before: '{父|ちち}は{工|こう}{場|じょう}で{服|ふく}を',
          answer: '{作|つく}っています',
          after: '。',
          distractors: ['{作|つく}りています', '{作|つく}ってください', '{作|つく}っていません'],
          meaning: {
            vi: 'Bố tôi may quần áo ở nhà máy.',
            en: 'My father makes clothes at a factory.'
          }
        },
        {
          before: 'リンさんは{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}し',
          answer: 'ています',
          after: '。',
          distractors: ['てください', 'ていません', 'ましょう'],
          meaning: {
            vi: 'Chị Lin nghiên cứu kinh tế ở trường đại học.',
            en: 'Ms. Lin does research in economics at a university.'
          }
        }
      ],
      explanation: {
        vi: 'V-ています cũng dùng để nói nghề nghiệp, tức việc mình làm hằng ngày chứ không phải việc đang làm lúc nói, thường kèm nơi làm việc. Cũng dùng cho việc lặp lại đều đặn trong thời gian dài: cửa hàng bán gì, công ty làm ra gì, ai đang học ở đâu.',
        en: 'V-ています is also used to say what someone does for a living, meaning their everyday work, not what they are doing at the moment, often with the place where they work. It also covers things that happen regularly over a long time: what a shop sells, what a company makes, where someone is studying.'
      },
      examples: [
        {
          ja: '{父|ちち}は{工|こう}{場|じょう}で{服|ふく}を{作|つく}っています。',
          meaning: {
            vi: 'Bố tôi may quần áo ở nhà máy.',
            en: 'My father makes clothes at a factory.'
          }
        },
        {
          ja: '{兄|あに}は{銀|ぎん}{行|こう}で{働|はたら}いています。',
          meaning: {
            vi: 'Anh trai tôi làm việc ở ngân hàng.',
            en: 'My older brother works at a bank.'
          }
        },
        {
          ja: 'リンさんは{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}しています。',
          meaning: {
            vi: 'Chị Lin nghiên cứu kinh tế ở trường đại học.',
            en: 'Ms. Lin does research in economics at a university.'
          }
        },
        {
          ja: 'あのスーパーでナンプラーを{売|う}っています。',
          meaning: {
            vi: 'Siêu thị kia có bán nước mắm.',
            en: 'That supermarket sells fish sauce.'
          }
        }
      ]
    },
    {
      pattern: 'N に V',
      flashcardSentences: [
        {
          ja: 'この{椅|い}{子|す}に{座|すわ}ってください。',
          meaning: {
            vi: 'Mời anh/chị ngồi ghế này.',
            en: 'Please sit on this chair.'
          }
        }
      ],
      clozes: [
        {
          before: '{喫|きっ}{茶|さ}{店|てん}',
          answer: 'に',
          after: '{入|はい}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: {
            vi: 'Tôi vào quán cà phê.',
            en: 'I go into the cafe.'
          }
        },
        {
          before: 'ここ',
          answer: 'に',
          after: '{座|すわ}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: {
            vi: 'Tôi ngồi ở đây.',
            en: 'I sit here.'
          }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}に',
          answer: '{入|はい}って',
          after: 'ください。',
          distractors: ['{出|で}て', '{座|すわ}って', '{入|はい}りて'],
          meaning: {
            vi: 'Mời anh/chị vào phòng họp.',
            en: 'Please go into the meeting room.'
          }
        }
      ],
      title: {
        vi: 'Vào, ngồi ở đâu',
        en: 'Where you enter or sit'
      },
      explanation: {
        vi: 'Dùng cho việc đi vào một nơi hoặc ngồi xuống một chỗ. Với {入|はい}ります (vào) và {座|すわ}ります (ngồi), nơi mình vào và chỗ mình ngồi đi với に, vì đó là nơi mình có mặt sau khi làm xong.\nMời ai vào hoặc ngồi thì dùng [〜て ください](n5-14: V-て ください).',
        en: 'Use this for going into a place or sitting down somewhere. With {入|はい}ります (to enter) and {座|すわ}ります (to sit), the place you go into and the seat you sit on take に, because that is where you are once you have done it.\nTo invite someone to come in or sit down, use [〜て ください](n5-14: V-て ください).'
      },
      examples: [
        {
          ja: '{喫|きっ}{茶|さ}{店|てん}に{入|はい}ります。',
          meaning: {
            vi: 'Tôi vào quán cà phê.',
            en: 'I go into the cafe.'
          }
        },
        {
          ja: 'ここに{座|すわ}ります。',
          meaning: {
            vi: 'Tôi ngồi ở đây.',
            en: 'I sit here.'
          }
        },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}に{入|はい}ってください。',
          meaning: {
            vi: 'Mời anh/chị vào phòng họp.',
            en: 'Please go into the meeting room.'
          }
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      flashcardSentences: [
        {
          ja: 'ここに{名|な}{前|まえ}を{書|か}いてください。',
          meaning: {
            vi: 'Anh/Chị viết tên vào đây nhé.',
            en: 'Please write your name here.'
          }
        }
      ],
      clozes: [
        {
          before: 'ここに{車|くるま}',
          answer: 'を',
          after: '{止|と}めてください。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Anh/Chị đỗ xe ở đây nhé.',
            en: 'Please park the car here.'
          }
        },
        {
          before: 'この{紙|かみ}',
          answer: 'に',
          after: '{名|な}{前|まえ}と{住|じゅう}{所|しょ}を{書|か}いてください。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Anh/Chị viết tên và địa chỉ vào tờ giấy này nhé.',
            en: 'Please write your name and address on this paper.'
          }
        },
        {
          before: '{机|つくえ}の{上|うえ}',
          answer: 'に',
          after: '{資|し}{料|りょう}を{置|お}いてください。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Anh/Chị để tài liệu lên bàn nhé.',
            en: 'Please put the materials on the desk.'
          }
        }
      ],
      title: {
        vi: 'Đặt, để vào đâu',
        en: 'Where you put something'
      },
      explanation: {
        vi: 'Dùng khi nói đặt, đỗ, viết một thứ vào đâu. Chỗ thứ đó nằm lại đi với に, thứ được đặt, đỗ, viết đi với を.\nLưu ý:\n- に là chỗ thứ đó nằm lại sau khi làm xong, で là chỗ mình ở khi làm việc đó: {紙|かみ}に {名|な}{前|まえ}を {書|か}きます (tên nằm trên giấy), {会|かい}{議|ぎ}{室|しつ}で {名|な}{前|まえ}を {書|か}きます (viết tên khi đang ở phòng họp).\n- Đỗ xe rồi để xe ở đó thì dùng に. Chỉ dừng xe một lát, như khi đi taxi, thì dùng で: {銀|ぎん}{行|こう}の {前|まえ}で {止|と}めて ください (dừng ở trước ngân hàng giúp tôi).\n- Nơi làm một việc vẫn dùng [で](n5-6: N で V).\n- [Vào, ngồi](n5-15: N に V) và [sống](n5-15: V-ています (state)) ở đâu vẫn dùng に.',
        en: 'Use this to say that you put, park or write something somewhere. The place where it stays takes に, and the thing you put, park or write takes を.\nNotes:\n- に is where the thing stays after you finish, and で is where you are while you do it: {紙|かみ}に {名|な}{前|まえ}を {書|か}きます (the name ends up on the paper), {会|かい}{議|ぎ}{室|しつ}で {名|な}{前|まえ}を {書|か}きます (write a name while you are in the meeting room).\n- When you park a car and leave it there, use に. When you only stop for a moment, as in a taxi, use で: {銀|ぎん}{行|こう}の {前|まえ}で {止|と}めて ください (please stop in front of the bank).\n- The place where you do something still takes [で](n5-6: N で V).\n- [Entering, sitting](n5-15: N に V) and [living](n5-15: V-ています (state)) somewhere still take に.'
      },
      examples: [
        {
          ja: 'ここに{車|くるま}を{止|と}めてください。',
          meaning: {
            vi: 'Anh/Chị đỗ xe ở đây nhé.',
            en: 'Please park the car here.'
          }
        },
        {
          ja: 'この{紙|かみ}に{名|な}{前|まえ}と{住|じゅう}{所|しょ}を{書|か}いてください。',
          meaning: {
            vi: 'Anh/Chị viết tên và địa chỉ vào tờ giấy này nhé.',
            en: 'Please write your name and address on this paper.'
          }
        },
        {
          ja: '{机|つくえ}の{上|うえ}に{資|し}{料|りょう}を{置|お}いてください。',
          meaning: {
            vi: 'Anh/Chị để tài liệu lên bàn nhé.',
            en: 'Please put the materials on the desk.'
          }
        }
      ]
    }
  ]
};
