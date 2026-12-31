import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 2 (Things around you (これ/その/あの, の)). */
export const n5Lesson2: Lesson<Bilingual> = {
  id: 'lesson-2',
  number: 2,
  title: {
    vi: 'Cái này là gì?',
    en: 'What is this?'
  },
  focus: {
    vi: 'Chỉ và gọi tên đồ vật với これ/それ/あれ, この/その/あの và の, rồi trả lời bằng そうです / ちがいます.',
    en: 'Point at things and say what they are with これ/それ/あれ, この/その/あの and の, and answer with そうです / ちがいます.'
  },
  vocab: [
    {
      word: 'これ',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cái này (gần tôi)',
        en: 'this, this one (near me)'
      }
    },
    {
      word: 'それ',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cái đó (gần bạn)',
        en: 'that, that one (near you)'
      }
    },
    {
      word: 'あれ',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cái kia (xa cả hai)',
        en: 'that one over there (far from both of us)'
      }
    },
    {
      word: 'この',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ này (+ danh từ)',
        en: 'this ~ (+ noun)'
      }
    },
    {
      word: 'その',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ đó (+ danh từ)',
        en: 'that ~ (+ noun)'
      }
    },
    {
      word: 'あの',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ kia (+ danh từ)',
        en: 'that ~ over there (+ noun)'
      }
    },
    {
      word: 'どれ',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cái nào (đứng một mình, chọn trong ba thứ trở lên)',
        en: 'which one (used on its own, choosing from three or more)'
      }
    },
    {
      word: 'どの',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ nào (+ danh từ, chọn trong ba thứ trở lên, ví dụ: quyển sách nào)',
        en: 'which ~ (+ noun, choosing from three or more, for example: which book)'
      }
    },
    {
      word: '{本|ほん}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'sách',
        en: 'book'
      }
    },
    {
      word: '{辞|じ}{書|しょ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'từ điển',
        en: 'dictionary'
      }
    },
    {
      word: '{雑|ざっ}{誌|し}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'tạp chí',
        en: 'magazine'
      }
    },
    {
      word: '{新|しん}{聞|ぶん}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'tờ báo',
        en: 'newspaper'
      }
    },
    {
      word: 'ノート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'notebook - vở (ghi bài)',
        en: 'notebook (for class notes)'
      }
    },
    {
      word: '{名|めい}{刺|し}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'danh thiếp',
        en: 'business card'
      }
    },
    {
      word: '{手|て}{帳|ちょう}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'sổ tay (nhỏ, để ghi lịch hẹn, việc cần làm, ...)',
        en: 'pocket notebook, planner (small, for appointments, things to do, ...)'
      }
    },
    {
      word: 'カード',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'card - thẻ (nói chung), thẻ tín dụng',
        en: 'card (in general), credit card'
      }
    },
    {
      word: 'テレホンカード',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'telephone card - thẻ điện thoại',
        en: 'telephone card'
      }
    },
    {
      word: '{鉛|えん}{筆|ぴつ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'bút chì',
        en: 'pencil'
      }
    },
    {
      word: 'ボールペン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ballpoint pen - bút bi',
        en: 'ballpoint pen'
      }
    },
    {
      word: 'シャープペンシル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sharp pencil - bút chì bấm',
        en: 'mechanical pencil'
      }
    },
    {
      word: '{鍵|かぎ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'chìa khóa',
        en: 'key'
      }
    },
    {
      word: '{時計|とけい}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'đồng hồ',
        en: 'watch, clock'
      }
    },
    {
      word: '{傘|かさ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'ô, dù',
        en: 'umbrella'
      }
    },
    {
      word: 'かばん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cặp, túi xách',
        en: 'bag, briefcase'
      }
    },
    {
      word: '{CD|シーディー}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đĩa CD',
        en: 'CD'
      }
    },
    {
      word: 'テレビ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'television - tivi',
        en: 'TV'
      }
    },
    {
      word: 'ラジオ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'radio',
        en: 'radio'
      }
    },
    {
      word: 'カメラ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'camera - máy ảnh',
        en: 'camera'
      }
    },
    {
      word: 'テープ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tape - băng cassette',
        en: 'cassette tape'
      }
    },
    {
      word: 'テープレコーダー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tape recorder - máy ghi âm',
        en: 'tape recorder'
      }
    },
    {
      word: 'コンピューター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'computer - máy tính (nói chung)',
        en: 'computer (in general)'
      }
    },
    {
      word: '{車|くるま}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'xe hơi (cách nói thông dụng)',
        en: 'car (the everyday word)'
      }
    },
    {
      word: '{自|じ}{動|どう}{車|しゃ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'ô tô, xe hơi (cách nói trang trọng)',
        en: 'automobile, car (the formal word)'
      }
    },
    {
      word: '{机|つくえ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'bàn học, bàn làm việc',
        en: 'desk'
      }
    },
    {
      word: '{椅|い}{子|す}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'ghế',
        en: 'chair'
      }
    },
    {
      word: 'チョコレート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chocolate - sô cô la',
        en: 'chocolate'
      }
    },
    {
      word: 'コーヒー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'coffee - cà phê',
        en: 'coffee'
      }
    },
    {
      word: 'お{土産|みやげ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'quà (mua khi đi xa về, hoặc mang khi đến thăm nhà)',
        en: "souvenir, gift (brought back from a trip, or taken when visiting someone's home)"
      }
    },
    {
      word: '{日|に}{本|ほん}{語|ご}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'tiếng Nhật',
        en: 'Japanese (language)'
      }
    },
    {
      word: '{英|えい}{語|ご}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'tiếng Anh',
        en: 'English (language)'
      }
    },
    {
      word: '{何|なん}',
      partOfSpeech: 'pronoun',

      meaning: {
        vi: 'gì, cái gì (cách đọc khi đứng trước です, の, ...)',
        en: 'what (the reading used before です, の, ...)'
      }
    },
    {
      word: 'そう',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'đúng vậy (như điều vừa nói)',
        en: "so, that's right (as was just said)"
      }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'không phải, sai rồi',
        en: "that's not right, wrong"
      }
    },
    {
      word: '〜{語|ご}',
      partOfSpeech: 'suffix',
      speech: 'ご',

      meaning: {
        vi: 'tiếng ~ (hậu tố)',
        en: '~ language (suffix)'
      }
    }
  ],
  phrases: [
    {
      word: 'あのう、すみません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'À, xin lỗi... (mở lời để hỏi hoặc nhờ)',
        en: 'Um, excuse me... (before asking a question or a favor)'
      }
    },
    {
      word: 'これは{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cái này là gì?',
        en: 'What is this?'
      }
    },
    {
      word: 'そうですか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Vậy à. / Ra vậy.',
        en: 'I see. / Is that so.'
      }
    },
    {
      word: 'どうもありがとうございます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cảm ơn rất nhiều.',
        en: 'Thank you very much.'
      }
    },
    {
      word: 'どうぞ。',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'Mời anh/chị. / Xin mời. (nói khi mời ai làm gì, đưa đồ cho ai, ...)',
        en: 'Here you are. / Please, go ahead. (when inviting someone to do something, handing something over, ...)'
      }
    },
    {
      word: 'えっ。',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Hả? (khi nghe điều bất ngờ)',
        en: 'Huh? / What? (when you hear something unexpected)'
      }
    },
    {
      word: 'あ。',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'À! / Ồ! (vừa nhận ra điều gì)',
        en: 'Ah! / Oh! (when you have just noticed something)'
      }
    },
    {
      word: 'これからお{世|せ}{話|わ}になります。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Từ nay mong được anh/chị giúp đỡ. (câu cố định, nói khi mới chuyển đến, mới vào làm, ...)',
        en: 'I look forward to your help from now on. (a set phrase, said when you have just moved in, started a job, ...)'
      }
    },
    {
      word: 'こちらこそ、どうぞよろしくお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi cũng rất mong được anh/chị giúp đỡ. (câu cố định, đáp lại どうぞよろしくおねがいします)',
        en: 'I look forward to your support too. (a set phrase, the reply to どうぞよろしくおねがいします)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson2-1',
      title: {
        vi: 'Cái này là gì?',
        en: 'What is this?'
      },
      summary: {
        vi: 'Anh Alex hỏi chị Maria tên gọi của mấy đồ vật gần đó.',
        en: 'Alex asks Maria what a few things nearby are.'
      },
      speakers: [
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        },
        {
          id: 'maria',
          name: 'マリア',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。これは{何|なん}ですか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi cái này là gì?',
            en: 'Excuse me. What is this?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'それはノートです。',
          meaning: {
            vi: 'Đó là quyển vở.',
            en: "That's a notebook."
          }
        },
        {
          speakerId: 'alex',
          ja: 'あれもノートですか？',
          meaning: {
            vi: 'Cái kia cũng là vở à?',
            en: 'Is that one over there a notebook too?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'いいえ、{違|ちが}います。あれは{辞|じ}{書|しょ}です。',
          meaning: {
            vi: 'Không, không phải. Cái kia là từ điển.',
            en: "No, it isn't. That one is a dictionary."
          }
        },
        {
          speakerId: 'alex',
          ja: '{英|えい}{語|ご}の{辞|じ}{書|しょ}ですか、{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}ですか？',
          meaning: {
            vi: 'Từ điển tiếng Anh hay từ điển tiếng Nhật?',
            en: 'Is it an English dictionary or a Japanese dictionary?'
          }
        },
        {
          speakerId: 'maria',
          ja: '{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}です。',
          meaning: {
            vi: 'Từ điển tiếng Nhật.',
            en: "It's a Japanese dictionary."
          }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。どうもありがとうございます。',
          meaning: {
            vi: 'Vậy à. Cảm ơn chị rất nhiều.',
            en: 'I see. Thank you very much.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson2-2',
      title: {
        vi: 'Cái cặp và quyển sách',
        en: 'The bag and the book'
      },
      summary: {
        vi: 'Anh Alex hỏi chị Maria cái cặp là của ai và quyển sách là sách gì.',
        en: 'Alex asks Maria whose bag it is and what kind of book she has.'
      },
      speakers: [
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        },
        {
          id: 'maria',
          name: 'マリア',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'このかばんはだれのですか？',
          meaning: {
            vi: 'Cái cặp này là của ai?',
            en: 'Whose bag is this?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'そのかばんは{私|わたし}のです。',
          meaning: {
            vi: 'Cái cặp đó là của tôi.',
            en: 'That bag is mine.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。どうぞ。',
          meaning: {
            vi: 'Vậy à. Của chị đây.',
            en: 'I see. Here you are.'
          }
        },
        {
          speakerId: 'maria',
          ja: 'どうもありがとうございます。',
          meaning: {
            vi: 'Cảm ơn anh rất nhiều.',
            en: 'Thank you very much.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'その{本|ほん}は{何|なん}の{本|ほん}ですか？',
          meaning: {
            vi: 'Quyển sách đó là sách gì?',
            en: 'What kind of book is that?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'これは{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
          meaning: {
            vi: 'Đây là sách tiếng Nhật.',
            en: 'This is a Japanese language book.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson2-3',
      title: {
        vi: 'Món quà',
        en: 'The souvenir'
      },
      summary: {
        vi: 'Chị Maria tặng anh Alex một món quà từ nước mình.',
        en: 'Maria gives Alex a gift from her country.'
      },
      speakers: [
        {
          id: 'maria',
          name: 'マリア',
          gender: 'female'
        },
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'maria',
          ja: 'あのう、アレックスさん。これはブラジルのチョコレートです。どうぞ。',
          meaning: {
            vi: 'Anh Alex ơi, đây là sô cô la Brazil. Anh nhận nhé.',
            en: 'Um, Alex, this is Brazilian chocolate. Here, please have it.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'えっ、お{土産|みやげ}ですか？',
          meaning: {
            vi: 'Hả, quà à?',
            en: 'Oh, is it a souvenir?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'はい、そうです。',
          meaning: {
            vi: 'Vâng, đúng vậy.',
            en: "Yes, that's right."
          }
        },
        {
          speakerId: 'alex',
          ja: 'どうもありがとうございます。',
          meaning: {
            vi: 'Cảm ơn chị rất nhiều.',
            en: 'Thank you very much.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      flashcardSentences: [
        {
          ja: 'それは{傘|かさ}です。',
          meaning: {
            vi: 'Đó là cái ô.',
            en: 'That is an umbrella.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'これ',
          after: 'は{辞|じ}{書|しょ}です。',
          distractors: ['それ', 'あれ', 'この'],
          meaning: {
            vi: 'Đây là từ điển. (vật ở gần người nói)',
            en: 'This is a dictionary. (near the speaker)'
          }
        },
        {
          before: '',
          answer: 'それ',
          after: 'は{私|わたし}の{傘|かさ}です。',
          distractors: ['これ', 'あれ', 'その'],
          meaning: {
            vi: 'Đó là ô của tôi. (vật ở gần người nghe)',
            en: 'That is my umbrella. (near the listener)'
          }
        },
        {
          before: '',
          answer: 'あれ',
          after: 'は{時計|とけい}です。',
          distractors: ['これ', 'それ', 'あの'],
          meaning: {
            vi: 'Cái kia là đồng hồ. (vật ở xa cả hai người)',
            en: 'That over there is a clock. (far from both people)'
          }
        }
      ],
      title: {
        vi: 'Cái này / cái đó / cái kia',
        en: 'This / that / that over there'
      },
      explanation: {
        vi: 'これ = gần người nói, それ = gần người nghe, あれ = xa cả hai. Chúng đứng độc lập như "cái này/đó/kia".\nNhóm này dùng cho đồ vật. Khi giới thiệu người đang ở cạnh mình, nói こちらは 〜さんです.',
        en: 'これ = near the speaker, それ = near the listener, あれ = far from both. English has only "this" and "that", so "that" can be それ or あれ. These words stand on their own, with no noun after them.\nThey are for things. To introduce a person who is next to you, say こちらは 〜さんです.'
      },
      examples: [
        {
          ja: 'これは{辞|じ}{書|しょ}です。',
          meaning: {
            vi: 'Đây là từ điển.',
            en: 'This is a dictionary.'
          }
        },
        {
          ja: 'それは{新|しん}{聞|ぶん}です。',
          meaning: {
            vi: 'Đó là tờ báo.',
            en: 'That is a newspaper.'
          }
        },
        {
          ja: 'あれは{時計|とけい}です。',
          meaning: {
            vi: 'Cái kia là đồng hồ.',
            en: 'That over there is a clock.'
          }
        }
      ]
    },
    {
      pattern: 'この / その / あの N',
      flashcardSentences: [
        {
          ja: 'その{時計|とけい}は{私|わたし}のです。',
          meaning: {
            vi: 'Cái đồng hồ đó là của tôi.',
            en: 'That watch is mine.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'この',
          after: 'かばんは{私|わたし}のです。',
          distractors: ['その', 'あの', 'これ'],
          meaning: {
            vi: 'Cái cặp này là của tôi.',
            en: 'This bag is mine.'
          }
        },
        {
          before: '',
          answer: 'その',
          after: '{時計|とけい}は{日|に}{本|ほん}のです。',
          distractors: ['この', 'あの', 'それ'],
          meaning: {
            vi: 'Cái đồng hồ đó là hàng Nhật. (vật ở gần người nghe)',
            en: 'That watch is a Japanese one. (near the listener)'
          }
        },
        {
          before: '',
          answer: 'あの',
          after: '{人|ひと}はだれですか？',
          distractors: ['この', 'その', 'あれ'],
          meaning: {
            vi: 'Người kia là ai?',
            en: 'Who is that person over there?'
          }
        }
      ],
      explanation: {
        vi: 'Khác với [これ/それ/あれ](n5-2: これ / それ / あれ は N です), nhóm này không đứng một mình mà phải có danh từ theo sau: この{本|ほん} = "quyển sách này". Không nói これ{本|ほん}.\nKhoảng cách tính như これ, それ, あれ: この gần người nói, その gần người nghe, あの xa cả hai. Nhóm này dùng được cả cho người: あの{人|ひと} (người kia).\nHỏi "cái nào" trong ba thứ trở lên thì dùng どれ (đứng một mình, như これ) hoặc どの + danh từ (như この). Ví dụ: リンさんの {傘|かさ}は どれですか (Ô của chị Lin là cái nào?).',
        en: 'Unlike [これ/それ/あれ](n5-2: これ / それ / あれ は N です), these words cannot stand alone. A noun has to follow: この{本|ほん} = "this book". You cannot say これ{本|ほん}.\nThe distances are the same as for これ, それ, あれ: この is near the speaker, その is near the listener, あの is far from both. You can use these words for people too: あの{人|ひと} (that person over there).\nTo ask "which" out of three or more, use どれ (on its own, like これ) or どの + noun (like この). For example: リンさんの {傘|かさ}は どれですか (Which one is Ms. Lin\'s umbrella?).'
      },

      examples: [
        {
          ja: 'このかばんは{私|わたし}のです。',
          meaning: {
            vi: 'Cái cặp này là của tôi.',
            en: 'This bag is mine.'
          }
        },
        {
          ja: 'その{時計|とけい}は{日|に}{本|ほん}のです。',
          meaning: {
            vi: 'Cái đồng hồ đó là hàng Nhật.',
            en: 'That watch is a Japanese one.'
          }
        },
        {
          ja: 'あの{人|ひと}はだれですか？',
          meaning: {
            vi: 'Người kia là ai?',
            en: 'Who is that person over there?'
          }
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'これは{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
          meaning: {
            vi: 'Đây là sách tiếng Nhật.',
            en: 'This is a Japanese language book.'
          }
        }
      ],
      clozes: [
        {
          before: 'これは{私|わたし}',
          answer: 'の',
          after: '{本|ほん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            vi: 'Đây là sách của tôi.',
            en: 'This is my book.'
          }
        },
        {
          before: 'それは{日|に}{本|ほん}{語|ご}',
          answer: 'の',
          after: '{雑|ざっ}{誌|し}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            vi: 'Đó là tạp chí tiếng Nhật.',
            en: 'That is a Japanese language magazine.'
          }
        },
        {
          before: 'あれは',
          answer: 'だれの',
          after: '{傘|かさ}ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}の'],
          meaning: {
            vi: 'Kia là ô của ai?',
            en: 'Whose umbrella is that over there?'
          }
        }
      ],
      title: {
        vi: 'の (sở hữu / nội dung / xuất xứ)',
        en: 'の (owner / content / origin)'
      },
      explanation: {
        vi: 'の nối hai danh từ. Ngoài cách nói [một người thuộc nơi nào](n5-1: N1 の N2), の còn có các nghĩa dưới đây. Thứ tự ngược với tiếng Việt: từ bổ nghĩa đứng trước, danh từ chính đứng sau.\n- Sở hữu: {私|わたし}の {本|ほん} (sách của tôi).\n- Nội dung, loại: {日|に}{本|ほん}{語|ご}の {本|ほん} (sách tiếng Nhật).\n- Xuất xứ: {日|に}{本|ほん}の {時計|とけい} (đồng hồ Nhật).\nKhi đã rõ đang nói về vật gì, の có thể thay cho danh từ chỉ vật đó: {山|やま}{田|だ}さんのです = "của anh Yamada". Chỉ nói vậy khi thứ được sở hữu là đồ vật, không phải người: không nói ミラーさんは IMCのです để chỉ nhân viên của IMC. Lúc đó phải nói đủ: ミラーさんは IMCの {社|しゃ}{員|いん}です.\nPhủ định: {私|わたし}のじゃありません (không phải của tôi).',
        en: 'の joins two nouns. Besides saying [where a person belongs](n5-1: N1 の N2), の has the uses below. The noun that describes comes first, and the main noun comes last.\n- Owner: {私|わたし}の {本|ほん} (my book).\n- Content, type: {日|に}{本|ほん}{語|ご}の {本|ほん} (a Japanese language book).\n- Origin: {日|に}{本|ほん}の {時計|とけい} (a Japanese watch).\nWhen it is clear what thing you are talking about, you can leave out the noun after の: {山|やま}{田|だ}さんのです = "It\'s Mr. Yamada\'s". This works only when what belongs to someone is a thing, not a person: do not say ミラーさんは IMCのです to mean that he is an IMC employee. In that case, say the whole phrase: ミラーさんは IMCの {社|しゃ}{員|いん}です.\nNegative: {私|わたし}のじゃありません (it is not mine).'
      },

      examples: [
        {
          ja: 'これは{私|わたし}の{本|ほん}です。',
          meaning: {
            vi: 'Đây là sách của tôi.',
            en: 'This is my book.'
          }
        },
        {
          ja: 'それは{日|に}{本|ほん}{語|ご}の{雑|ざっ}{誌|し}です。',
          meaning: {
            vi: 'Đó là tạp chí tiếng Nhật.',
            en: 'That is a Japanese language magazine.'
          }
        },
        {
          ja: 'これは{日|に}{本|ほん}の{時計|とけい}です。',
          meaning: {
            vi: 'Đây là đồng hồ Nhật.',
            en: 'This is a Japanese watch.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi chủ sở hữu thì dùng だれの (của ai). Hỏi nội dung hay loại thì dùng {何|なん}の (gì, về cái gì).',
          en: 'Ask about the owner with だれの (whose). Ask about the content or type with {何|なん}の (what kind of, about what).'
        },
        examples: [
          {
            ja: 'あれはだれの{傘|かさ}ですか？',
            meaning: {
              vi: 'Kia là ô của ai?',
              en: 'Whose umbrella is that over there?'
            },

            dialogueGroup: 'qa-2-3-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{山|やま}{田|だ}さんのです。',
            meaning: {
              vi: 'Của anh Yamada.',
              en: "It's Mr. Yamada's."
            },

            dialogueGroup: 'qa-2-3-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'それは{何|なん}の{雑|ざっ}{誌|し}ですか？',
            meaning: {
              vi: 'Đó là tạp chí gì?',
              en: 'What kind of magazine is that?'
            },

            dialogueGroup: 'qa-2-3-2',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'これは{車|くるま}の{雑|ざっ}{誌|し}です。',
            meaning: {
              vi: 'Đây là tạp chí về xe hơi.',
              en: 'This is a car magazine.'
            },

            dialogueGroup: 'qa-2-3-2',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N は {何|なん} ですか',
      flashcardSentences: [
        {
          ja: 'それは{鍵|かぎ}です。',
          meaning: {
            vi: 'Đó là cái chìa khóa. (trả lời câu "Cái này là gì?")',
            en: 'That\'s a key. (answer to "What is this?")'
          }
        },
        {
          ja: 'あれは{何|なん}ですか？',
          meaning: {
            vi: 'Cái kia là gì?',
            en: 'What is that over there?'
          }
        }
      ],

      clozes: [
        {
          before: 'これは',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}{歳|さい}'],
          meaning: {
            vi: 'Cái này là gì?',
            en: 'What is this?'
          }
        },
        {
          before: 'あれは',
          answer: '{何|なん}',
          after: 'の{雑|ざっ}{誌|し}ですか？',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: {
            vi: 'Cái kia là tạp chí gì?',
            en: 'What kind of magazine is that over there?'
          }
        },
        {
          before: 'お{名|な}{前|まえ}は',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: {
            vi: 'Anh/Chị tên là gì?',
            en: 'What is your name?'
          }
        }
      ],
      title: {
        vi: 'Hỏi cái gì',
        en: 'Asking what'
      },

      explanation: {
        vi: 'Dùng {何|なん} (gì, cái gì) để hỏi một vật là gì. Đặt {何|なん} vào chỗ của danh từ mình chưa biết.',
        en: 'Use {何|なん} (what) to ask what something is. Put {何|なん} in the place of the noun you do not know.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng tên của vật + です. Câu đầy đủ có これ, それ hoặc あれ ở đầu: それは {手|て}{帳|ちょう}です. Câu gọn thì bỏ phần đầu: {手|て}{帳|ちょう}です.\nNgười trả lời chọn これ, それ, あれ theo vị trí của chính mình, nên từ đó thường khác với từ trong câu hỏi:\n- Hỏi これ (vật gần người hỏi) thì đáp それ.\n- Hỏi それ (vật gần người trả lời) thì đáp これ.\n- Hỏi あれ (vật xa cả hai người) thì vẫn đáp あれ.\n- Vật gần cả hai người thì cả hai cùng dùng これ.\nこの, その, あの cũng đổi như vậy.',
          en: 'Answer with the name of the thing + です. A full answer starts with これ, それ or あれ: それは {手|て}{帳|ちょう}です. A short answer leaves that part out: {手|て}{帳|ちょう}です.\nThe person answering chooses これ, それ or あれ by where they themselves are, so the word is often different from the one in the question:\n- Asked with これ (near the asker), answer with それ.\n- Asked with それ (near the person answering), answer with これ.\n- Asked with あれ (far from both), still answer with あれ.\n- If the thing is near both people, both say これ.\nこの, その and あの change in the same way.'
        },
        examples: [
          {
            ja: 'これは{何|なん}ですか？',
            meaning: {
              vi: 'Cái này là gì?',
              en: 'What is this?'
            },

            dialogueGroup: 'qa-2-4-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'それは{手|て}{帳|ちょう}です。',
            meaning: {
              vi: 'Đó là sổ tay.',
              en: 'That is a pocket notebook.'
            },

            dialogueGroup: 'qa-2-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'それは{何|なん}ですか？',
            meaning: {
              vi: 'Cái đó là gì?',
              en: 'What is that?'
            },

            dialogueGroup: 'qa-2-4-2',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          },
          {
            ja: 'これは{鍵|かぎ}です。',
            meaning: {
              vi: 'Đây là chìa khóa.',
              en: 'This is a key.'
            },

            dialogueGroup: 'qa-2-4-2',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'はい、そうです / いいえ、{違|ちが}います',
      flashcardSentences: [
        {
          ja: 'これはリンさんの{鍵|かぎ}ですか？',
          meaning: {
            vi: 'Đây là chìa khóa của chị Lin phải không?',
            en: "Is this Ms. Lin's key?"
          }
        },
        {
          ja: 'はい、そうです。',
          meaning: {
            vi: 'Vâng, đúng vậy. (trả lời câu "Đây là chìa khóa của chị Lin phải không?")',
            en: 'Yes, that\'s right. (answer to "Is this Ms. Lin\'s key?")'
          }
        },
        {
          ja: 'いいえ、{違|ちが}います。',
          meaning: {
            vi: 'Không, không phải. (trả lời câu "Đây là chìa khóa của chị Lin phải không?")',
            en: 'No, it isn\'t. (answer to "Is this Ms. Lin\'s key?")'
          }
        }
      ],

      clozes: [
        {
          before: '「それは{辞|じ}{書|しょ}ですか？」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'じゃありません'],
          meaning: {
            vi: 'Đó là từ điển phải không? - Vâng, đúng vậy.',
            en: "Is that a dictionary? - Yes, that's right."
          }
        },
        {
          before: '「これはシャープペンシルですか？」「いいえ、',
          answer: '{違|ちが}います',
          after: '。ボールペンです。」',
          distractors: ['そうです', 'そうですか', 'じゃありません'],
          meaning: {
            vi: 'Đây là bút chì bấm phải không? - Không, không phải. Là bút bi.',
            en: "Is this a mechanical pencil? - No, it isn't. It's a ballpoint pen."
          }
        },
        {
          before: '「これはリンさんの{鍵|かぎ}ですか？」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'じゃありません'],
          meaning: {
            vi: 'Đây là chìa khóa của chị Lin phải không? - Vâng, đúng vậy.',
            en: "Is this Ms. Lin's key? - Yes, that's right."
          }
        }
      ],
      title: {
        vi: 'Trả lời có / không',
        en: 'Answering yes / no'
      },
      explanation: {
        vi: 'Với [câu hỏi có/không](n5-1: N1 は N2 ですか) về danh từ, nếu đúng thì trả lời はい、そうです. Nếu sai thì nói いいえ、{違|ちが}います hoặc nói luôn câu trả lời đúng. いいえ、そうではありません cùng nghĩa nhưng ít dùng hơn.',
        en: 'When a [yes/no question](n5-1: N1 は N2 ですか) is about a noun, answer はい、そうです if it is right. If it is wrong, say いいえ、{違|ちが}います or simply give the right answer. いいえ、そうではありません means the same but is less common.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'それは{辞|じ}{書|しょ}ですか？',
            meaning: {
              vi: 'Đó là từ điển phải không?',
              en: 'Is that a dictionary?'
            },

            dialogueGroup: 'qa-2-5-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'はい、そうです。',
            meaning: {
              vi: 'Vâng, đúng vậy.',
              en: "Yes, that's right."
            },
            dialogueGroup: 'qa-2-5-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'これはシャープペンシルですか？',
            meaning: {
              vi: 'Đây là bút chì bấm phải không?',
              en: 'Is this a mechanical pencil?'
            },
            dialogueGroup: 'qa-2-5-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{違|ちが}います。ボールペンです。',
            meaning: {
              vi: 'Không, không phải. Là bút bi.',
              en: "No, it isn't. It's a ballpoint pen."
            },

            dialogueGroup: 'qa-2-5-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: '〜か、〜か',
      flashcardSentences: [
        {
          ja: 'それはボールペンですか、シャープペンシルですか？',
          meaning: {
            vi: 'Đó là bút bi hay bút chì bấm?',
            en: 'Is that a ballpoint pen or a mechanical pencil?'
          }
        },
        {
          ja: 'ボールペンです。',
          meaning: {
            vi: 'Là bút bi. (trả lời câu "Đó là bút bi hay bút chì bấm?")',
            en: 'It\'s a ballpoint pen. (answer to "Is that a ballpoint pen or a mechanical pencil?")'
          }
        }
      ],
      clozes: [
        {
          before: 'これは{本|ほん}です',
          answer: 'か',
          after: '、{雑|ざっ}{誌|し}ですか？',
          distractors: ['は', 'も', 'の'],
          meaning: {
            vi: 'Đây là sách hay tạp chí?',
            en: 'Is this a book or a magazine?'
          }
        },
        {
          before: 'それはボールペンです',
          answer: 'か',
          after: '、シャープペンシルですか？',
          distractors: ['は', 'も', 'の'],
          meaning: {
            vi: 'Đó là bút bi hay bút chì bấm?',
            en: 'Is that a ballpoint pen or a mechanical pencil?'
          }
        },
        {
          before: 'あの{人|ひと}は{先|せん}{生|せい}です',
          answer: 'か',
          after: '、{学|がく}{生|せい}ですか？',
          distractors: ['は', 'も', 'の'],
          meaning: {
            vi: 'Người kia là giáo viên hay sinh viên?',
            en: 'Is that person a teacher or a student?'
          }
        }
      ],
      title: {
        vi: 'Chọn một trong các phương án',
        en: 'Choosing between options'
      },
      explanation: {
        vi: 'Dùng khi muốn người nghe chọn một trong hai hay nhiều phương án, giống "A hay B?". Mẫu này không có từ nào ứng với chữ "hay": chỉ cần đặt liền nhau các câu hỏi có か, mỗi câu một phương án.',
        en: 'Use this to let the listener choose one of two or more options, like "A or B?". This pattern has no word for "or": just put questions ending in か one after the other, one for each option.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng phương án đã chọn, không dùng はい hay いいえ.',
          en: 'Answer with the option you choose, not with はい or いいえ.'
        },
        examples: [
          {
            ja: 'これは{本|ほん}ですか、{雑|ざっ}{誌|し}ですか？',
            meaning: {
              vi: 'Đây là sách hay tạp chí?',
              en: 'Is this a book or a magazine?'
            },

            dialogueGroup: 'qa-2-6-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: '{本|ほん}です。',
            meaning: {
              vi: 'Là sách.',
              en: "It's a book."
            },

            dialogueGroup: 'qa-2-6-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'お〜',
      flashcardSentences: [
        {
          ja: 'このチョコレートはお{土産|みやげ}です。',
          meaning: {
            vi: 'Sô cô la này là quà.',
            en: 'This chocolate is a souvenir.'
          }
        }
      ],
      clozes: [
        {
          before: 'これは',
          answer: 'お',
          after: '{土産|みやげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: {
            vi: 'Đây là quà.',
            en: 'This is a souvenir.'
          }
        },
        {
          before: '',
          answer: 'お',
          after: '{名|な}{前|まえ}は{何|なん}ですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: {
            vi: 'Anh/Chị tên là gì?',
            en: 'What is your name?'
          }
        },
        {
          before: 'これは{山|やま}{田|だ}さんの',
          answer: 'お',
          after: '{土産|みやげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: {
            vi: 'Đây là quà của anh Yamada.',
            en: "This is Mr. Yamada's souvenir."
          }
        }
      ],
      title: {
        vi: 'Tiền tố lịch sự お',
        en: 'Polite prefix お'
      },
      explanation: {
        vi: 'お thêm vào trước một số danh từ để nói cho lịch sự khi nói về thứ của người nghe. Thứ của chính mình thì không thêm お: tên mình chỉ nói {名|な}{前|まえ}. Vì vậy nghe お{名|な}{前|まえ} là hiểu đó là tên của người nghe, dù bản thân お không có nghĩa "của bạn".\nLưu ý:\n- Không phải danh từ nào cũng thêm được, nên học theo từng từ: không nói おノート, おテレビ.\n- Một số từ gần như lúc nào cũng có お, kể cả khi là đồ của mình, như お{土産|みやげ} (quà).',
        en: 'Put お before some nouns to speak politely about something that belongs to the listener. Do not add お to your own things: your own name is just {名|な}{前|まえ}. So when you hear お{名|な}{前|まえ}, you know it is the listener\'s name, even though お itself does not mean "your".\nNote:\n- You cannot add it to every noun, so learn it word by word: おノート and おテレビ are not said.\n- Some words almost always have お, even for your own things, like お{土産|みやげ} (souvenir).'
      },

      examples: [
        {
          ja: 'これはお{土産|みやげ}です。',
          meaning: {
            vi: 'Đây là quà.',
            en: 'This is a souvenir.'
          }
        }
      ]
    },
    {
      pattern: 'そうですか',
      flashcardSentences: [
        {
          ja: 'あ、そうですか。',
          meaning: {
            vi: 'À, vậy à. (vừa nghe được thông tin mới)',
            en: 'Oh, I see. (you have just heard something new)'
          }
        }
      ],
      clozes: [
        {
          before: '「この{傘|かさ}は{山|やま}{田|だ}さんのです。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: {
            vi: 'Cái ô này là của anh Yamada. - Vậy à.',
            en: "This umbrella is Mr. Yamada's. - I see."
          }
        },
        {
          before: '「あの{人|ひと}は{先|せん}{生|せい}じゃありません。{学|がく}{生|せい}です。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: {
            vi: 'Người kia không phải là giáo viên. Là sinh viên. - Vậy à.',
            en: "That person is not a teacher. They're a student. - I see."
          }
        },
        {
          before: '「これは{日|に}{本|ほん}のチョコレートです。」「あ、',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: {
            vi: 'Đây là sô cô la Nhật. - À, vậy à.',
            en: 'This is Japanese chocolate. - Oh, I see.'
          }
        }
      ],
      title: {
        vi: 'Đáp lại khi nghe thông tin mới',
        en: 'Responding to new information'
      },
      explanation: {
        vi: 'Dùng để đáp lại khi vừa nghe một điều mình chưa biết, giống "Vậy à.". Tuy có か ở cuối nhưng đây không phải câu hỏi, nên đọc xuống giọng.',
        en: 'Use this to respond when you have just heard something you did not know, like "Oh, I see." It ends in か, but it is not a question, so your voice goes down.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この{傘|かさ}はリンさんのですか？',
            meaning: {
              vi: 'Cái ô này là của chị Lin phải không?',
              en: "Is this umbrella Ms. Lin's?"
            },

            dialogueGroup: 'qa-2-8-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{違|ちが}います。{山|やま}{田|だ}さんのです。',
            meaning: {
              vi: 'Không, không phải. Của anh Yamada.',
              en: "No, it isn't. It's Mr. Yamada's."
            },

            dialogueGroup: 'qa-2-8-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'そうですか。',
            meaning: {
              vi: 'Vậy à.',
              en: 'I see.'
            },
            dialogueGroup: 'qa-2-8-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'list',
      title: {
        vi: 'Chào hỏi',
        en: 'Greetings'
      },
      rows: [
        {
          ja: 'はじめまして。',
          meaning: {
            vi: 'Rất vui được gặp anh/chị. Dùng khi lần đầu gặp ai đó.',
            en: 'Nice to meet you. Said when meeting someone for the first time.'
          },
          note: {
            vi: 'Trong công việc, khi lần đầu gặp nhau người Nhật thường trao đổi danh thiếp.',
            en: 'In business, Japanese people usually exchange business cards when they meet for the first time.'
          }
        },
        {
          ja: 'どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Rất mong được giúp đỡ. Xin được giúp đỡ.',
            en: 'I look forward to your support. Said when asking someone to be kind to you or to help you.'
          },
          note: {
            vi: 'Khi chuyển nhà, người Nhật thường sang chào hàng xóm và mang quà nhỏ như khăn tắm, xà phòng, bánh kẹo, v.v.',
            en: 'When they move to a new home, Japanese people often visit the neighbors to say hello and bring a small gift such as towels, soap or sweets.'
          }
        }
      ]
    }
  ]
};
