import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 34 (とおりに, あとで, V-て, V-ないで). */
export const n4Lesson34: Lesson<Bilingual> = {
  id: 'lesson-34',
  number: 34,
  title: {
    vi: 'Làm theo đúng như tôi đã chỉ',
    en: 'Do it just as I showed you'
  },
  focus: {
    vi: 'Làm theo 〜とおりに, trình tự với 〜あとで, kết hợp hành động với V-て, và chọn phương án với V-ないで.',
    en: 'Follow instructions with 〜とおりに, put actions in order with 〜あとで, combine actions with V-て, and choose one thing over another with V-ないで.'
  },
  vocab: [
    {
      word: '{磨|みが}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đánh, chải [歯を〜: đánh răng], đánh bóng (giày, ...)',
        en: 'to brush [歯を〜: to brush your teeth], to polish (shoes, ...)'
      }
    },
    {
      word: '{組|く}み{立|た}てます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lắp ráp',
        en: 'to assemble, to put together'
      }
    },
    {
      word: '{折|お}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gập, bẻ',
        en: 'to fold, to snap'
      }
    },
    {
      word: '{気|き}がつきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhận ra, để ý thấy [忘れ物に〜: nhận ra có đồ để quên]',
        en: 'to notice, to realize [忘れ物に〜: to notice something left behind]'
      }
    },
    {
      word: 'つけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chấm [しょうゆを〜: chấm xì dầu]',
        en: 'to dip in [しょうゆを〜: to dip in soy sauce]'
      }
    },
    {
      word: '{見|み}つかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được tìm thấy [かぎが〜: tìm thấy chìa khóa]',
        en: 'to be found [かぎが〜: a key is found]'
      }
    },
    {
      word: '{質|しつ}{問|もん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hỏi, đặt câu hỏi',
        en: 'to ask a question'
      }
    },
    {
      word: '{差|さ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'che [かさを〜: che ô]',
        en: 'to put up, to hold up [かさを〜: to put up an umbrella]'
      }
    },
    {
      word: 'スポーツクラブ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sports club - câu lạc bộ thể thao',
        en: 'sports club'
      }
    },
    {
      word: 'シートベルト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'seat belt - dây an toàn',
        en: 'seat belt'
      }
    },
    {
      word: 'お{城|しろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thành, lâu đài',
        en: 'castle'
      }
    },
    {
      word: '{説|せつ}{明|めい}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sách hướng dẫn sử dụng',
        en: 'instruction manual'
      }
    },
    {
      word: '{図|ず}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hình vẽ minh họa',
        en: 'diagram, figure'
      }
    },
    {
      word: '{線|せん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đường kẻ',
        en: 'line (drawn)'
      }
    },
    {
      word: '{矢|や}{印|じるし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mũi tên (ký hiệu)',
        en: 'arrow (symbol)'
      }
    },
    {
      word: '{黒|くろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu đen (danh từ)',
        en: 'black (noun)'
      }
    },
    {
      word: '{白|しろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu trắng (danh từ)',
        en: 'white (noun)'
      }
    },
    {
      word: '{赤|あか}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu đỏ (danh từ)',
        en: 'red (noun)'
      }
    },
    {
      word: '{青|あお}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu xanh da trời (danh từ)',
        en: 'blue (noun)'
      }
    },
    {
      word: '{紺|こん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu xanh sẫm (danh từ)',
        en: 'navy blue, dark blue (noun)'
      }
    },
    {
      word: '{黄|き}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu vàng (danh từ)',
        en: 'yellow (noun)'
      }
    },
    {
      word: '{茶|ちゃ}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu nâu (danh từ)',
        en: 'brown (noun)'
      }
    },
    {
      word: 'しょうゆ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xì dầu',
        en: 'soy sauce'
      }
    },
    {
      word: 'ソース',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sauce - nước sốt',
        en: 'sauce'
      }
    },
    {
      word: 'お{客|きゃく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vị khách [〜さん: kính ngữ]',
        en: 'guest, customer [〜さん: respectful]'
      }
    },
    {
      word: '〜か〜',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: '~ hay ~',
        en: '~ or ~'
      }
    },
    {
      word: 'ゆうべ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tối qua',
        en: 'last night'
      }
    },
    {
      word: 'さっき',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'lúc nãy',
        en: 'a little while ago'
      }
    },
    {
      word: '{茶|さ}{道|どう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trà đạo',
        en: 'tea ceremony'
      }
    },
    {
      word: 'お{茶|ちゃ}をたてます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đánh trà (trong trà đạo)',
        en: 'to make tea by whisking it (in a tea ceremony)'
      }
    },
    {
      word: '{先|さき}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trước, trước tiên',
        en: 'first, ahead of something else'
      }
    },
    {
      word: '{載|の}せます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'để lên, đặt lên',
        en: 'to place on, to put on top'
      }
    },
    {
      word: '{苦|にが}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đắng',
        en: 'bitter'
      }
    },
    {
      word: '{親|おや}{子|こ}どんぶり',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cơm gà trứng (oyakodon)',
        en: 'chicken and egg rice bowl (oyakodon)'
      }
    },
    {
      word: '{材|ざい}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nguyên liệu, vật liệu (để nấu ăn, làm đồ, ...)',
        en: 'ingredients, materials (for cooking, making things, ...)'
      }
    },
    {
      word: '〜{分|ぶん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'phần cho ~ (４人分: phần cho 4 người)',
        en: 'portion for ~ (４人分: a portion for 4 people)'
      }
    },
    {
      word: '〜グラム',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ gam (đơn vị khối lượng)',
        en: '~ grams (unit of weight)'
      }
    },
    {
      word: '〜{個|こ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm vật nhỏ (trứng, táo, ...)',
        en: 'counter for small objects (eggs, apples, ...)'
      }
    },
    {
      word: '{玉|たま}ねぎ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hành tây',
        en: 'onion'
      }
    },
    {
      word: '{４|よん}{分|ぶん}の{１|いち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'một phần tư',
        en: 'one quarter'
      }
    },
    {
      word: '{調|ちょう}{味|み}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gia vị',
        en: 'seasoning'
      }
    },
    {
      word: '{適|てき}{当|とう} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'thích hợp, vừa phải',
        en: 'suitable, appropriate'
      }
    },
    {
      word: 'なべ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái nồi',
        en: 'pot'
      }
    },
    {
      word: '{火|ひ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lửa',
        en: 'fire, flame'
      }
    },
    {
      word: '{火|ひ}にかけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bắc lên bếp',
        en: 'to put on the stove, to put over heat'
      }
    },
    {
      word: '{煮|に}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nấu, kho (trong nước, nước dùng, ...)',
        en: 'to simmer, to stew (in water, broth, ...)'
      }
    },
    {
      word: '{煮|に}えます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'chín (thức ăn)',
        en: 'to be cooked, to be done (boiled or simmered food)'
      }
    },
    {
      word: 'どんぶり',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bát tô lớn',
        en: 'large bowl'
      }
    },
    {
      word: '{経|た}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trôi qua [時間が〜: thời gian trôi qua]',
        en: 'to pass [時間が〜: time passes]'
      }
    }
  ],
  phrases: [
    {
      word: 'これでいいですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Như thế này có được không?',
        en: 'Is this all right?'
      }
    },
    {
      word: 'いかがですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị thấy thế nào ạ?',
        en: 'How is it? (polite)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson34-tea',
      title: {
        vi: 'Hãy làm theo đúng như tôi làm',
        en: 'Please do exactly as I do'
      },
      summary: {
        vi: 'Chị Watanabe đưa chị Klara đến lớp trà đạo, cô giáo chỉ chị Klara cách uống trà.',
        en: 'Ms. Watanabe brings Klara to a tea ceremony class, where the teacher shows her how to drink tea.'
      },
      speakers: [
        {
          id: 'klara',
          name: 'クララ',
          gender: 'female'
        },
        {
          id: 'watanabe',
          name: '渡辺',
          gender: 'female'
        },
        {
          id: 'teacher',
          name: '茶道の先生',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'watanabe',
          ja: '{先|せん}{生|せい}、こちらは{友|とも}{達|だち}のクララさんです。',
          meaning: {
            vi: 'Thưa cô, đây là chị Klara, bạn của tôi ạ.',
            en: 'This is my friend Klara.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'はじめまして、クララです。{茶|さ}{道|どう}は{初|はじ}めてです。どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Rất vui được gặp cô, tôi là Klara. Đây là lần đầu tôi đến với trà đạo. Mong cô chỉ giúp ạ.',
            en: "Nice to meet you, I'm Klara. This is my first time at a tea ceremony. Thank you for having me."
          }
        },
        {
          speakerId: 'teacher',
          ja: 'こちらこそ。では、{渡|わた}{辺|なべ}さん、お{茶|ちゃ}を{点|た}ててください。クララさん、どうぞお{菓|か}{子|し}を。',
          meaning: {
            vi: 'Tôi cũng rất vui được gặp chị. Nào, chị Watanabe đánh trà nhé. Chị Klara, mời chị dùng bánh.',
            en: 'Nice to meet you too. Now, Ms. Watanabe, please make the tea. Klara, please have some sweets.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'あ、お{菓|か}{子|し}を{先|さき}に{食|た}べるんですか？',
          meaning: {
            vi: 'Ôi, bánh ăn trước ạ?',
            en: 'Oh, do we eat the sweets first?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。{甘|あま}いお{菓|か}{子|し}を{食|た}べたあとで、お{茶|ちゃ}を{飲|の}むと、おいしいんですよ。',
          meaning: {
            vi: 'Vâng. Sau khi ăn bánh ngọt, uống trà thì mới ngon.',
            en: 'Yes. The tea tastes good when you drink it after eating something sweet.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'そうですか。',
          meaning: {
            vi: 'Thế ạ?',
            en: 'I see.'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'では、お{茶|ちゃ}を{飲|の}みましょう。{私|わたし}が{先|さき}にやりますから、よく{見|み}てください。まず、{右|みぎ}{手|て}で{茶|ちゃ}{碗|わん}を{持|も}って、{左|ひだり}{手|て}に{載|の}せます。それから、{茶|ちゃ}{碗|わん}を{２|に}{回|かい}、{回|まわ}して{飲|の}みます。',
          meaning: {
            vi: 'Bây giờ chúng ta uống trà nhé. Tôi làm trước, chị nhìn kỹ nhé. Trước hết cầm chén bằng tay phải, rồi đặt lên tay trái. Sau đó xoay chén 2 lần và uống.',
            en: "Now let's have the tea. I'll go first, so please watch carefully. First, pick up the bowl with your right hand and place it on your left hand. Then turn the bowl twice and drink."
          }
        },
        {
          speakerId: 'klara',
          ja: 'はい。',
          meaning: {
            vi: 'Vâng.',
            en: 'All right.'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'では、クララさんもどうぞ。{私|わたし}がやったとおりに、やってください。',
          meaning: {
            vi: 'Nào, đến lượt chị Klara. Chị hãy làm đúng như tôi vừa làm.',
            en: "Now it's your turn, Klara. Please do it exactly as I just did."
          }
        },
        {
          speakerId: 'klara',
          ja: 'これでいいですか？',
          meaning: {
            vi: 'Thế này có được không ạ?',
            en: 'Is it all right like this?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。いかがですか？',
          meaning: {
            vi: 'Vâng. Chị thấy thế nào?',
            en: 'Yes. How is it?'
          }
        },
        {
          speakerId: 'klara',
          ja: '{少|すこ}し{苦|にが}いですが、おいしいです。',
          meaning: {
            vi: 'Tôi thấy hơi đắng, nhưng ngon.',
            en: "It's a little bitter, but it's delicious."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N の／V-た とおりに、V',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}が{言|い}ったとおりに、{書|か}いてください。',
          meaning: {
            vi: 'Hãy viết đúng như thầy đã nói.',
            en: 'Please write it just as the teacher said.'
          }
        },
        {
          ja: '{説|せつ}{明|めい}{書|しょ}のとおりに、{組|く}み{立|た}ててください。',
          meaning: {
            vi: 'Hãy lắp ráp đúng theo sách hướng dẫn.',
            en: 'Please assemble it exactly as the instruction manual says.'
          }
        }
      ],
      clozes: [
        {
          before: '{線|せん}',
          answer: 'の',
          after: 'とおりに、{紙|かみ}を{切|き}ってください。',
          distractors: ['な', 'に', 'を'],
          meaning: {
            vi: 'Hãy cắt giấy theo đúng đường kẻ.',
            en: 'Please cut the paper exactly along the line.'
          }
        },
        {
          before: '{私|わたし}が',
          answer: 'やった',
          after: 'とおりに、やってください。',
          distractors: ['やる', 'やって', 'やりた'],
          meaning: {
            vi: 'Hãy làm đúng như tôi đã làm.',
            en: 'Please do it just as I did.'
          }
        },
        {
          before: '{説|せつ}{明|めい}{書|しょ}の',
          answer: 'とおりに',
          after: '、{家|か}{具|ぐ}を{組|く}み{立|た}てました。',
          distractors: ['ために', 'あとで', 'まえに'],
          meaning: {
            vi: 'Tôi đã lắp đồ nội thất theo đúng sách hướng dẫn.',
            en: 'I assembled the furniture exactly as the instruction manual said.'
          }
        }
      ],
      title: {
        vi: 'Làm đúng theo',
        en: 'Doing exactly as shown'
      },
      explanation: {
        vi: 'A とおりに、B: làm B đúng như A, không khác đi.\n- Động từ: thể た. A là điều đã làm, đã nói, đã thấy, đã học, ...\n- Danh từ: thêm の. A là thứ để làm theo: đường kẻ, bản đồ, sách hướng dẫn, ...\nとおり là danh từ nên đứng ngay sau この, その, あの, không thêm の (この とおりに: đúng như thế này).',
        en: 'A とおりに、B: do B exactly as A, with no change.\n- Verb: た form. A is what someone did, said, saw, learned, ...\n- Noun: add の. A is something to follow: a line, a map, an instruction manual, ...\nとおり is a noun, so it comes right after この, その, あの, without の (この とおりに: exactly like this).'
      },
      examples: [
        {
          ja: '{線|せん}のとおりに、{紙|かみ}を{切|き}ってください。',
          meaning: {
            vi: 'Hãy cắt giấy theo đường kẻ.',
            en: 'Please cut the paper along the line.'
          }
        },
        {
          ja: '{私|わたし}がやったとおりに、やってください。',
          meaning: {
            vi: 'Hãy làm theo đúng như tôi đã làm.',
            en: 'Please do exactly as I did.'
          }
        },
        {
          ja: '{見|み}たとおりに{話|はな}してください。',
          meaning: {
            vi: 'Hãy kể lại đúng như những gì anh/chị đã thấy.',
            en: 'Please tell it exactly as you saw it.'
          }
        },
        {
          ja: '{説|せつ}{明|めい}{書|しょ}のとおりに、{家|か}{具|ぐ}を{組|く}み{立|た}てました。',
          meaning: {
            vi: 'Tôi đã lắp đồ nội thất theo đúng sách hướng dẫn.',
            en: 'I assembled the furniture according to the instruction manual.'
          }
        },
        {
          ja: 'このとおりに、{書|か}いてください。',
          meaning: {
            vi: 'Hãy viết đúng như thế này.',
            en: 'Please write it exactly like this.'
          }
        }
      ]
    },
    {
      pattern: 'N の／V-た あとで、V',
      flashcardSentences: [
        {
          ja: '{授|じゅ}{業|ぎょう}のあとで、{図|と}{書|しょ}{館|かん}へ{行|い}きます。',
          meaning: {
            vi: 'Sau giờ học tôi sẽ đến thư viện.',
            en: "I'll go to the library after class."
          }
        },
        {
          ja: '{仕|し}{事|ごと}が{終|お}わったあとで、{飲|の}みに{行|い}きます。',
          meaning: {
            vi: 'Sau khi xong việc, tôi đi uống rượu.',
            en: "I'll go for a drink after I finish work."
          }
        }
      ],
      clozes: [
        {
          before: '{仕|し}{事|ごと}',
          answer: 'の',
          after: 'あとで、{飲|の}みに{行|い}きませんか？',
          distractors: ['な', 'に', 'を'],
          meaning: {
            vi: 'Sau giờ làm, đi uống một chút không?',
            en: 'Would you like to go for a drink after work?'
          }
        },
        {
          before: '{新|あたら}しいのを',
          answer: '{買|か}った',
          after: 'あとで、なくした{時計|とけい}が{見|み}つかりました。',
          distractors: ['{買|か}う', '{買|か}って', '{買|か}わない'],
          meaning: {
            vi: 'Sau khi mua cái mới thì tôi lại tìm thấy cái đồng hồ bị mất.',
            en: 'After I bought a new one, I found the watch I had lost.'
          }
        },
        {
          before: 'しょうゆは{砂|さ}{糖|とう}を{入|い}れた',
          answer: 'あとで',
          after: '、{入|い}れるんですよ。',
          distractors: ['まえに', 'とおりに', 'ながら'],
          meaning: {
            vi: 'Xì dầu thì cho vào sau khi đã cho đường nhé.',
            en: "You add the soy sauce after you've put in the sugar."
          }
        }
      ],
      title: {
        vi: 'Sau khi ~',
        en: 'After ~'
      },
      explanation: {
        vi: 'A あとで、B: A xảy ra trước, B xảy ra sau. Ngược với [まえに](n5-18: V / N の / time {前|まえ}に).\n- Động từ: luôn ở thể た, kể cả khi nói việc sắp làm ({食|た}べた あとで).\n- Danh từ: thêm の ({仕|し}{事|ごと}の あとで).\nSo với [V-てから](n5-16: V1-てから、V2):\n- V-てから: làm xong A rồi mới làm B, nhấn mạnh thứ tự. Danh từ không đi với てから.\n- あとで: chỉ nói B xảy ra vào lúc nào đó sau A, và B có thể là việc ngoài dự tính ({新|あたら}しいのを {買|か}った あとで、{時計|とけい}が {見|み}つかりました: mua cái mới rồi thì lại tìm thấy đồng hồ).\nKể việc mình làm lần lượt thì dùng mẫu nào cũng được: {食|た}べた あとで {散|さん}{歩|ぽ}します, {食|た}べてから {散|さん}{歩|ぽ}します.',
        en: 'A あとで、B: A happens first, then B. It is the opposite of [まえに](n5-18: V / N の / time {前|まえ}に).\n- Verb: always the た form, even for something you are about to do ({食|た}べた あとで).\n- Noun: add の ({仕|し}{事|ごと}の あとで).\nCompared with [V-てから](n5-16: V1-てから、V2):\n- V-てから: B is done only once A is finished, stressing the order. Nouns do not go with てから.\n- あとで: only says B happens some time after A, and B can be something unexpected ({新|あたら}しいのを {買|か}った あとで、{時計|とけい}が {見|み}つかりました: after I bought a new one, I found my watch).\nWhen you tell what you do one after another, either pattern works: {食|た}べた あとで {散|さん}{歩|ぽ}します, {食|た}べてから {散|さん}{歩|ぽ}します.'
      },
      examples: [
        {
          ja: '{食|しょく}{事|じ}のあとで、{歯|は}を{磨|みが}きます。',
          meaning: {
            vi: 'Sau khi ăn cơm tôi đánh răng.',
            en: 'I brush my teeth after meals.'
          }
        },
        {
          ja: '{新|あたら}しいのを{買|か}ったあとで、なくした{時計|とけい}が{見|み}つかりました。',
          meaning: {
            vi: 'Sau khi mua cái mới thì tôi tìm thấy đồng hồ đã mất.',
            en: 'After buying a new one, I found the watch I had lost.'
          }
        },
        {
          ja: 'しょうゆは{砂|さ}{糖|とう}を{入|い}れたあとで、{入|い}れるんですよ。',
          meaning: {
            vi: 'Xì dầu thì cho vào sau khi đã cho đường.',
            en: 'You add the soy sauce after putting in the sugar.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{仕|し}{事|ごと}のあとで、{飲|の}みに{行|い}きませんか？',
            meaning: {
              vi: 'Xong việc chị có đi uống với tôi không?',
              en: 'Would you like to go for a drink with me after work?'
            },
            dialogueGroup: 'qa-34-2-1',
            speaker: {
              name: '高橋',
              gender: 'male'
            }
          },
          {
            ja: 'すみません。きょうはスポーツクラブへ{行|い}く{日|ひ}なんです。',
            meaning: {
              vi: 'Xin lỗi anh. Hôm nay là ngày tôi đi câu lạc bộ thể thao.',
              en: "I'm sorry. Today is my day for the sports club."
            },
            dialogueGroup: 'qa-34-2-1',
            speaker: {
              name: '林',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-て ＋ V',
      flashcardSentences: [
        {
          ja: '{傘|かさ}を{持|も}って{出|で}かけます。',
          meaning: {
            vi: 'Tôi mang ô theo khi ra ngoài.',
            en: 'I take an umbrella with me when I go out.'
          }
        }
      ],
      clozes: [
        {
          before: 'しょうゆを',
          answer: 'つけて',
          after: '{食|た}べます。',
          distractors: ['つけないで', 'つけた', 'つける'],
          meaning: {
            vi: 'Tôi chấm xì dầu rồi ăn.',
            en: 'I eat it dipped in soy sauce.'
          }
        },
        {
          before: '{砂|さ}{糖|とう}を',
          answer: '{入|い}れて',
          after: '{飲|の}みます。',
          distractors: ['{入|い}って', '{入|い}れった', '{入|い}れないで'],
          meaning: {
            vi: 'Tôi cho đường vào rồi uống.',
            en: 'I drink it with sugar in it.'
          }
        },
        {
          before: 'シートベルトを',
          answer: 'して',
          after: '{運|うん}{転|てん}します。',
          distractors: ['しって', 'すて', 'しないで'],
          meaning: {
            vi: 'Tôi thắt dây an toàn khi lái xe.',
            en: 'I drive with my seat belt on.'
          }
        }
      ],
      title: {
        vi: 'Hành động kèm theo',
        en: 'Accompanying action'
      },
      explanation: {
        vi: 'Dùng để nói làm một việc theo cách nào. Câu là V1-て V2: V2 là việc chính. V1 là việc làm trước rồi giữ nguyên trong lúc làm V2, nên nó cho biết V2 được làm ra sao. Người làm V1 và V2 là một.\nVí dụ: {傘|かさ}を {持|も}って {出|で}かけます (mang ô theo khi ra ngoài).\nLưu ý:\n- Khác [V1-て、V2-て](n5-16: V1-て、V2-て、V3): mẫu đó kể các việc nối tiếp nhau, xong việc này mới đến việc kia. Ở đây V1 là cách làm V2, không phải một việc riêng.\n- Khác [V-ながら](n4-28: V-ながら V): ở mẫu đó hai việc cùng kéo dài một lúc. Ở đây V1 làm xong rồi giữ nguyên trạng thái đó trong lúc làm V2.',
        en: 'Use this to say how an action is done. The sentence is V1-て V2: V2 is the main action. V1 is done first and then kept as it is while doing V2, so it tells how V2 is done. The same person does V1 and V2.\nExample: {傘|かさ}を {持|も}って {出|で}かけます (go out with an umbrella).\nNote:\n- Unlike [V1-て、V2-て](n5-16: V1-て、V2-て、V3): that pattern lists actions one after another, each finished before the next. Here V1 is the way V2 is done, not a separate action.\n- Unlike [V-ながら](n4-28: V-ながら V): there, both actions go on at the same time. Here V1 is finished and then stays that way while you do V2.'
      },
      examples: [
        {
          ja: 'しょうゆをつけて{食|た}べます。',
          meaning: {
            vi: 'Tôi chấm xì dầu rồi ăn.',
            en: 'I eat it dipped in soy sauce.'
          }
        },
        {
          ja: '{砂|さ}{糖|とう}を{入|い}れて{飲|の}みます。',
          meaning: {
            vi: 'Tôi cho đường vào rồi uống.',
            en: 'I drink it with sugar in it.'
          }
        },
        {
          ja: 'シートベルトをして{運|うん}{転|てん}します。',
          meaning: {
            vi: 'Tôi thắt dây an toàn khi lái xe.',
            en: 'I drive with my seat belt on.'
          }
        }
      ]
    },
    {
      pattern: 'V-ないで ＋ V',
      flashcardSentences: [
        {
          ja: '{砂|さ}{糖|とう}を{入|い}れないでコーヒーを{飲|の}みます。',
          meaning: {
            vi: 'Tôi uống cà phê không cho đường.',
            en: 'I drink coffee without sugar.'
          }
        }
      ],
      clozes: [
        {
          before: 'しょうゆを',
          answer: 'つけないで',
          after: '{食|た}べます。',
          distractors: ['つけなくて', 'つけて', 'つけなかった'],
          meaning: {
            vi: 'Tôi ăn mà không chấm xì dầu.',
            en: 'I eat it without dipping it in soy sauce.'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}はどこも',
          answer: '{行|い}かないで',
          after: '、{家|うち}でゆっくり{休|やす}みます。',
          distractors: ['{行|い}きないで', '{行|い}かなくて', '{行|い}って'],
          meaning: {
            vi: 'Chủ nhật tôi không đi đâu mà ở nhà nghỉ ngơi thong thả.',
            en: "On Sundays I don't go anywhere. I stay home and take it easy."
          }
        },
        {
          before: '{最|さい}{近|きん}エレベーターに',
          answer: '{乗|の}らないで',
          after: '、{階|かい}{段|だん}を{使|つか}っています。',
          distractors: ['{乗|の}りないで', '{乗|の}らなくて', '{乗|の}って'],
          meaning: {
            vi: 'Dạo này tôi không đi thang máy mà đi cầu thang bộ.',
            en: "Lately I've been using the stairs instead of taking the elevator."
          }
        }
      ],
      title: {
        vi: 'Không làm ~ mà ~',
        en: 'Without doing ~, ~'
      },
      explanation: {
        vi: 'Dùng khi làm một việc mà không làm một việc khác. V1 ở thể ない thêm で, V2 đứng sau. Người làm V1 và V2 là một. Mẫu này có hai nghĩa:\n- "V2 mà không V1": tả cách làm V2. V1 là việc thường làm kèm khi làm V2, nhưng lần này không làm. Ngược với [V1-て V2](n4-34: V-て ＋ V). Ví dụ: しょうゆを つけないで {食|た}べます (ăn mà không chấm xì dầu).\n- "Thay vì V1 thì V2": V1 và V2 là hai việc không làm cùng lúc được, nên bỏ V1 và chọn V2. Ví dụ: エレベーターに {乗|の}らないで、{階|かい}{段|だん}を {使|つか}います (không đi thang máy mà đi cầu thang bộ).',
        en: 'Use this when you do one thing without doing another. V1 takes the ない form plus で, and V2 comes after it. The same person does V1 and V2. This pattern has two meanings:\n- "V2 without V1": it tells how V2 is done. V1 is something usually done along with V2, but not this time. It is the opposite of [V1-て V2](n4-34: V-て ＋ V). Example: しょうゆを つけないで {食|た}べます (eat it without dipping it in soy sauce).\n- "V2 instead of V1": V1 and V2 cannot be done at the same time, so you drop V1 and choose V2. Example: エレベーターに {乗|の}らないで、{階|かい}{段|だん}を {使|つか}います (take the stairs instead of the elevator).'
      },
      examples: [
        {
          ja: 'しょうゆをつけないで{食|た}べます。',
          meaning: {
            vi: 'Tôi ăn mà không chấm xì dầu.',
            en: 'I eat it without dipping it in soy sauce.'
          }
        },
        {
          ja: '{砂|さ}{糖|とう}を{入|い}れないで{飲|の}みます。',
          meaning: {
            vi: 'Tôi uống mà không cho đường.',
            en: 'I drink it without sugar.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}はどこも{行|い}かないで、{家|うち}でゆっくり{休|やす}みます。',
          meaning: {
            vi: 'Chủ nhật tôi không đi đâu mà ở nhà nghỉ ngơi.',
            en: "On Sundays I don't go anywhere. I stay home and rest."
          }
        },
        {
          ja: '{最|さい}{近|きん}エレベーターに{乗|の}らないで、{階|かい}{段|だん}を{使|つか}っています。',
          meaning: {
            vi: 'Gần đây tôi không đi thang máy mà đi cầu thang bộ.',
            en: "Recently I've been using the stairs instead of taking the elevator."
          }
        }
      ]
    }
  ]
};
