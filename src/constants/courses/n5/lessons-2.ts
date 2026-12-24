import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 2 (Things around you (これ/その/あの, の)). */
export const n5Lesson2: Lesson = {
  id: 'lesson-2',
  number: 2,
  title: {
    en: 'What is this?',
    vi: 'Cái này là gì?'
  },
  focus: {
    en: 'Point out and identify objects with これ/それ/あれ, この/その/あの, and の, and answer with そうです / ちがいます.',
    vi: 'Chỉ và gọi tên đồ vật với これ/それ/あれ, この/その/あの và の, rồi trả lời bằng そうです / ちがいます.'
  },
  vocab: [
    {
      word: 'これ',
      partOfSpeech: 'pronoun',
      meaning: { en: 'this (near me)', vi: 'cái này (gần tôi)' }
    },
    {
      word: 'それ',
      partOfSpeech: 'pronoun',
      meaning: { en: 'that (near you)', vi: 'cái đó (gần bạn)' }
    },
    {
      word: 'あれ',
      partOfSpeech: 'pronoun',
      meaning: { en: 'that over there', vi: 'cái kia (xa cả hai)' }
    },
    {
      word: 'この',
      partOfSpeech: 'determiner',
      meaning: { en: 'this ~ (+ noun)', vi: '~ này (+ danh từ)' }
    },
    {
      word: 'その',
      partOfSpeech: 'determiner',
      meaning: { en: 'that ~ (+ noun)', vi: '~ đó (+ danh từ)' }
    },
    {
      word: 'あの',
      partOfSpeech: 'determiner',
      meaning: { en: 'that ~ over there (+ noun)', vi: '~ kia (+ danh từ)' }
    },
    {
      word: '{本|ほん}',
      partOfSpeech: 'noun',

      meaning: { en: 'book', vi: 'sách' }
    },
    {
      word: '{辞|じ}{書|しょ}',
      partOfSpeech: 'noun',

      meaning: { en: 'dictionary', vi: 'từ điển' }
    },
    {
      word: '{雑|ざっ}{誌|し}',
      partOfSpeech: 'noun',

      meaning: { en: 'magazine', vi: 'tạp chí' }
    },
    {
      word: '{新|しん}{聞|ぶん}',
      partOfSpeech: 'noun',

      meaning: { en: 'newspaper', vi: 'tờ báo' }
    },
    {
      word: 'ノート',
      partOfSpeech: 'noun',
      meaning: { en: 'notebook (for notes)', vi: 'notebook - vở (ghi bài)' }
    },
    {
      word: '{名|めい}{刺|し}',
      partOfSpeech: 'noun',

      meaning: { en: 'business card', vi: 'danh thiếp' }
    },
    {
      word: '{手|て}{帳|ちょう}',
      partOfSpeech: 'noun',

      meaning: { en: 'pocket notebook, planner', vi: 'sổ tay (nhỏ, ghi lịch hẹn)' }
    },
    {
      word: 'カード',
      partOfSpeech: 'noun',
      meaning: { en: 'card (credit card, etc.)', vi: 'card - thẻ (thẻ tín dụng, thẻ ngân hàng...)' }
    },
    {
      word: 'テレホンカード',
      partOfSpeech: 'noun',
      meaning: { en: 'telephone card', vi: 'telephone card - thẻ điện thoại' }
    },
    {
      word: '{鉛|えん}{筆|ぴつ}',
      partOfSpeech: 'noun',

      meaning: { en: 'pencil', vi: 'bút chì' }
    },
    {
      word: 'ボールペン',
      partOfSpeech: 'noun',
      meaning: { en: 'ballpoint pen', vi: 'ballpoint pen - bút bi' }
    },
    {
      word: 'シャープペンシル',
      partOfSpeech: 'noun',
      meaning: { en: 'mechanical pencil', vi: 'sharp pencil - bút chì bấm' }
    },
    {
      word: '{鍵|かぎ}',
      partOfSpeech: 'noun',

      meaning: { en: 'key', vi: 'chìa khóa' }
    },
    {
      word: '{時|と}{計|けい}',
      partOfSpeech: 'noun',

      meaning: { en: 'watch, clock', vi: 'đồng hồ' }
    },
    {
      word: '{傘|かさ}',
      partOfSpeech: 'noun',

      meaning: { en: 'umbrella', vi: 'ô, dù' }
    },
    {
      word: 'かばん',
      partOfSpeech: 'noun',
      meaning: { en: 'bag', vi: 'cặp, túi xách' }
    },
    { word: 'CD', partOfSpeech: 'noun', meaning: { en: 'CD', vi: 'đĩa CD' } },
    {
      word: 'テレビ',
      partOfSpeech: 'noun',
      meaning: { en: 'TV', vi: 'television - tivi' }
    },
    {
      word: 'ラジオ',
      partOfSpeech: 'noun',
      meaning: { en: 'radio', vi: 'radio' }
    },
    {
      word: 'カメラ',
      partOfSpeech: 'noun',
      meaning: { en: 'camera', vi: 'camera - máy ảnh' }
    },
    {
      word: 'テープ',
      partOfSpeech: 'noun',
      meaning: { en: 'tape (cassette)', vi: 'tape - băng (cát-xét)' }
    },
    {
      word: 'テープレコーダー',
      partOfSpeech: 'noun',
      meaning: { en: 'tape recorder', vi: 'tape recorder - máy ghi âm' }
    },
    {
      word: 'コンピューター',
      partOfSpeech: 'noun',
      meaning: { en: 'computer', vi: 'computer - máy tính' }
    },
    {
      word: '{車|くるま}',
      partOfSpeech: 'noun',

      meaning: { en: 'car (everyday)', vi: 'xe hơi (cách nói thông dụng)' }
    },
    {
      word: '{自|じ}{動|どう}{車|しゃ}',
      partOfSpeech: 'noun',

      meaning: { en: 'automobile (formal)', vi: 'ô tô, xe hơi (cách nói trang trọng)' }
    },
    {
      word: '{机|つくえ}',
      partOfSpeech: 'noun',

      meaning: { en: 'desk', vi: 'bàn học, bàn làm việc' }
    },
    {
      word: '{椅|い}{子|す}',
      partOfSpeech: 'noun',

      meaning: { en: 'chair', vi: 'ghế' }
    },
    {
      word: 'チョコレート',
      partOfSpeech: 'noun',
      meaning: { en: 'chocolate', vi: 'chocolate - sô-cô-la' }
    },
    {
      word: 'コーヒー',
      partOfSpeech: 'noun',
      meaning: { en: 'coffee', vi: 'coffee - cà phê' }
    },
    {
      word: 'お{土|み}{産|やげ}',
      partOfSpeech: 'noun',

      meaning: {
        en: 'souvenir, gift (from a trip, or for a visit)',
        vi: 'quà (mua khi đi xa về, hoặc mang khi đến thăm nhà)'
      }
    },
    {
      word: '{日|に}{本|ほん}{語|ご}',
      partOfSpeech: 'noun',

      meaning: { en: 'Japanese (language)', vi: 'tiếng Nhật' }
    },
    {
      word: '{英|えい}{語|ご}',
      partOfSpeech: 'noun',

      meaning: { en: 'English (language)', vi: 'tiếng Anh' }
    },
    {
      word: '{何|なん}',
      partOfSpeech: 'pronoun',

      meaning: { en: 'what', vi: 'cái gì' }
    },
    {
      word: 'そう',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'so, right', vi: 'đúng vậy (như điều vừa nói)' }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'expression' },

      meaning: { en: "that's wrong, different", vi: 'không phải, khác' }
    },
    {
      word: '〜{語|ご}',
      partOfSpeech: 'suffix',
      speech: 'ご',

      meaning: { en: '~ language (suffix)', vi: 'tiếng ~ (hậu tố)' }
    }
  ],
  phrases: [
    {
      word: 'あのう、すみません。',
      partOfSpeech: 'expression',
      meaning: { en: 'Um, excuse me.', vi: 'À, xin lỗi.' }
    },
    {
      word: 'これは{何|なん}ですか。',
      reading: 'これは なんですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What is this?', vi: 'Cái này là gì?' }
    },
    {
      word: 'そうですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'I see.', vi: 'Vậy à. / Ra vậy.' }
    },
    {
      word: 'どうも ありがとうございます。',
      partOfSpeech: 'expression',
      meaning: { en: 'Thank you very much.', vi: 'Cảm ơn rất nhiều.' }
    },
    {
      word: 'どうぞ。',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: { en: 'Here you are. / Please.', vi: 'Mời bạn. / Xin mời.' }
    },
    {
      word: 'えっ。',
      partOfSpeech: 'interjection',
      meaning: { en: 'Huh? (surprised, did not expect it)', vi: 'Hả? (nghe điều không ngờ)' }
    },
    {
      word: 'あ。',
      partOfSpeech: 'interjection',
      meaning: { en: 'Oh! (just realized something)', vi: 'Ồ! (vừa nhận ra điều gì)' }
    },
    {
      word: 'これから お{世|せ}{話|わ}に なります。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I look forward to your help from now on.',
        vi: 'Từ nay mong được anh/chị giúp đỡ. (câu cố định, nói khi mới chuyển đến, mới vào làm)'
      }
    },
    {
      word: 'こちらこそ どうぞ よろしく おねがいします。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'The pleasure is mine. (reply to どうぞよろしくおねがいします)',
        vi: 'Chính tôi mới mong được anh/chị giúp đỡ. (câu cố định, đáp lại どうぞよろしくおねがいします)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson2-1',
      title: { en: 'What is this?', vi: 'Đây là cái gì?' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。これは {何|なん}ですか。',
          meaning: { en: 'Excuse me. What is this?', vi: 'Xin lỗi. Đây là cái gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'それは {本|ほん}です。',
          meaning: { en: 'That is a book.', vi: 'Đó là quyển sách.' }
        },
        {
          speakerId: 'alex',
          ja: 'あれは {何|なん}ですか。',
          meaning: { en: 'What is that over there?', vi: 'Cái kia là gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'あれは {傘|かさ}です。',
          meaning: { en: 'That over there is an umbrella.', vi: 'Cái kia là cái ô.' }
        }
      ]
    },
    {
      id: 'conv-lesson2-2',
      title: { en: 'The bag and the book', vi: 'Cái cặp và quyển sách' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'この かばんは だれのですか。',
          meaning: { en: 'Whose bag is this?', vi: 'Cái cặp này là của ai?' }
        },
        {
          speakerId: 'maria',
          ja: 'その かばんは {私|わたし}のです。',
          meaning: { en: 'That bag is mine.', vi: 'Cái cặp đó là của tôi.' }
        },
        {
          speakerId: 'alex',
          ja: 'それは {何|なん}の {本|ほん}ですか。',
          meaning: { en: 'What kind of book is that?', vi: 'Đó là sách gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'これは {日|に}{本|ほん}{語|ご}の {本|ほん}です。',
          meaning: { en: 'This is a Japanese-language book.', vi: 'Đây là sách tiếng Nhật.' }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。',
          meaning: { en: 'I see.', vi: 'Vậy à.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      flashcardSentences: [
        {
          ja: 'それは {傘|かさ}です。',
          meaning: { en: 'That is an umbrella.', vi: 'Đó là cái ô.' }
        }
      ],
      highlights: [['これ', 'それ', 'あれ'], 'は', 'です'],
      clozes: [
        {
          before: '',
          answer: 'これ',
          after: 'は {辞|じ}{書|しょ}です。',
          distractors: ['それ', 'あれ', 'この'],
          meaning: {
            en: 'This is a dictionary. (near the speaker)',
            vi: 'Đây là từ điển. (vật ở gần người nói)'
          }
        },
        {
          before: '',
          answer: 'それ',
          after: 'は {私|わたし}の {傘|かさ}です。',
          distractors: ['これ', 'あれ', 'その'],
          meaning: {
            en: 'That is my umbrella. (near the listener)',
            vi: 'Cái đó là ô của tôi. (vật ở gần người nghe)'
          }
        },
        {
          before: '',
          answer: 'あれ',
          after: 'は {時|と}{計|けい}です。',
          distractors: ['これ', 'それ', 'あの'],
          meaning: {
            en: 'That over there is a clock. (far from both)',
            vi: 'Cái kia là đồng hồ. (vật ở xa cả hai người)'
          }
        }
      ],
      title: {
        en: 'これ / それ / あれ (this / that / that over there)',
        vi: 'これ / それ / あれ (cái này / cái đó / cái kia)'
      },
      explanation: {
        en: 'これ = near the speaker, それ = near the listener, あれ = far from both. They stand alone as "this/that".\nThey are for things. To introduce a person who is next to you, say こちらは ～さんです.',
        vi: 'これ = gần người nói, それ = gần người nghe, あれ = xa cả hai. Chúng đứng độc lập như "cái này/đó/kia".\nNhóm này dùng cho đồ vật. Khi giới thiệu người đang ở cạnh mình, nói こちらは ～さんです.'
      },
      examples: [
        {
          ja: 'これは {辞|じ}{書|しょ}です。',
          meaning: { en: 'This is a dictionary.', vi: 'Đây là từ điển.' }
        },
        {
          ja: 'それは {本|ほん}ですか。',
          meaning: { en: 'Is that a book?', vi: 'Cái đó là sách phải không?' }
        },
        {
          ja: 'あれは {時|と}{計|けい}です。',
          meaning: { en: 'That over there is a clock.', vi: 'Cái kia là đồng hồ.' }
        }
      ]
    },
    {
      pattern: 'この / その / あの N',
      flashcardSentences: [
        {
          ja: 'その {時|と}{計|けい}は {私|わたし}のです。',
          meaning: { en: 'That watch is mine.', vi: 'Cái đồng hồ đó là của tôi.' }
        }
      ],
      highlights: [['この', 'その', 'あの']],
      clozes: [
        {
          before: '',
          answer: 'この',
          after: ' かばんは {私|わたし}のです。',
          distractors: ['その', 'あの', 'これ'],
          meaning: { en: 'This bag is mine.', vi: 'Cái cặp này là của tôi.' }
        },
        {
          before: '',
          answer: 'その',
          after: ' {時|と}{計|けい}は {日|に}{本|ほん}のです。',
          distractors: ['この', 'あの', 'それ'],
          meaning: { en: 'That watch is a Japanese one.', vi: 'Cái đồng hồ đó là hàng Nhật.' }
        },
        {
          before: '',
          answer: 'あの',
          after: ' {人|ひと}は だれですか。',
          distractors: ['この', 'その', 'あれ'],
          meaning: { en: 'Who is that person over there?', vi: 'Người kia là ai?' }
        }
      ],
      title: { en: 'この / その / あの + noun', vi: 'この / その / あの + danh từ' },
      explanation: {
        en: 'Unlike これ/それ/あれ, these always come right before a noun: この{本|ほん} = "this book". Never say これ{本|ほん}.',
        vi: 'Khác với これ/それ/あれ, nhóm này luôn đứng ngay trước danh từ: この{本|ほん} = "quyển sách này". Không nói これ{本|ほん}.'
      },

      examples: [
        {
          ja: 'この かばんは {私|わたし}のです。',
          meaning: { en: 'This bag is mine.', vi: 'Cái cặp này là của tôi.' }
        },
        {
          ja: 'その {時|と}{計|けい}は {日|に}{本|ほん}のです。',
          meaning: { en: 'That watch is a Japanese one.', vi: 'Cái đồng hồ đó là hàng Nhật.' }
        },
        {
          ja: 'あの {人|ひと}は だれですか。',
          meaning: { en: 'Who is that person over there?', vi: 'Người kia là ai vậy?' }
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'これは {日|に}{本|ほん}{語|ご}の {本|ほん}です。',
          meaning: { en: 'This is a Japanese-language book.', vi: 'Đây là sách tiếng Nhật.' }
        }
      ],
      highlights: ['の'],
      clozes: [
        {
          before: 'これは {私|わたし}',
          answer: 'の',
          after: ' {本|ほん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { en: 'This is my book.', vi: 'Đây là sách của tôi.' }
        },
        {
          before: 'それは {日|に}{本|ほん}{語|ご}',
          answer: 'の',
          after: ' {雑|ざっ}{誌|し}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            en: 'That is a Japanese-language magazine.',
            vi: 'Cái đó là tạp chí tiếng Nhật.'
          }
        },
        {
          before: 'あれは だれ',
          answer: 'の',
          after: ' {傘|かさ}ですか。',
          distractors: ['は', 'も', 'と'],
          meaning: { en: 'Whose umbrella is that over there?', vi: 'Kia là ô của ai?' }
        }
      ],
      title: { en: 'の (owner / content / origin)', vi: 'の (sở hữu / nội dung / xuất xứ)' },
      explanation: {
        en: 'の links two nouns. The describing noun comes first and the main noun last.\n- Owner: {私|わたし}の {本|ほん} (my book).\n- Content or type: {日|に}{本|ほん}{語|ご}の {本|ほん} (a book in Japanese).\n- Origin: {日|に}{本|ほん}の {時|と}{計|けい} (a watch made in Japan).\nOnce the thing is clear, の can stand in for it: {山|やま}{田|だ}さんのです = "Yamada\'s". Do this only when what is owned is a thing, not a person.',
        vi: 'の nối hai danh từ. Thứ tự ngược với tiếng Việt: từ bổ nghĩa đứng trước, danh từ chính đứng sau.\n- Sở hữu: {私|わたし}の {本|ほん} (sách của tôi).\n- Nội dung, loại: {日|に}{本|ほん}{語|ご}の {本|ほん} (sách tiếng Nhật).\n- Xuất xứ: {日|に}{本|ほん}の {時|と}{計|けい} (đồng hồ Nhật).\nKhi vật đã rõ, の có thể thay cho danh từ đó: {山|やま}{田|だ}さんのです = "của anh Yamada". Chỉ nói vậy khi thứ được sở hữu là đồ vật, không phải người.'
      },

      examples: [
        {
          ja: 'これは {私|わたし}の {本|ほん}です。',
          meaning: { en: 'This is my book.', vi: 'Đây là sách của tôi.' }
        },
        {
          ja: 'それは {日|に}{本|ほん}{語|ご}の {雑|ざっ}{誌|し}です。',
          meaning: {
            en: 'That is a Japanese-language magazine.',
            vi: 'Cái đó là tạp chí tiếng Nhật.'
          }
        },
        {
          ja: 'これは {日|に}{本|ほん}の {時|と}{計|けい}です。',
          meaning: { en: 'This is a Japanese watch.', vi: 'Đây là đồng hồ Nhật.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask about the owner with だれの (whose). Ask about the content or type with {何|なん}の (what kind of, about what).',
          vi: 'Hỏi chủ sở hữu thì dùng だれの (của ai). Hỏi nội dung hay loại thì dùng {何|なん}の (gì, về cái gì).'
        },
        examples: [
          {
            ja: 'あれは だれの {傘|かさ}ですか。',
            meaning: { en: 'Whose umbrella is that over there?', vi: 'Kia là ô của ai?' },

            dialogueGroup: 'qa-2-3-1'
          },
          {
            ja: '{山|やま}{田|だ}さんのです。',
            meaning: { en: "It is Yamada's.", vi: 'Của anh Yamada.' },

            dialogueGroup: 'qa-2-3-1'
          },
          {
            ja: 'それは {何|なん}の {雑|ざっ}{誌|し}ですか。',
            meaning: { en: 'What kind of magazine is that?', vi: 'Đó là tạp chí gì?' },

            dialogueGroup: 'qa-2-3-2'
          },
          {
            ja: 'これは {車|くるま}の {雑|ざっ}{誌|し}です。',
            meaning: { en: 'This is a car magazine.', vi: 'Đây là tạp chí về xe hơi.' },

            dialogueGroup: 'qa-2-3-2'
          }
        ]
      }
    },
    {
      pattern: 'N は {何|なん} ですか',
      flashcardSentences: [
        {
          ja: 'それは {鍵|かぎ}です。',
          meaning: {
            en: 'That\'s a key. (answer to "What is this?")',
            vi: 'Đó là cái chìa khóa. (trả lời câu "Đây là cái gì?")'
          }
        },
        {
          ja: 'これは {何|なん}ですか。',
          meaning: { en: 'What is this?', vi: 'Đây là cái gì?' }
        }
      ],

      highlights: ['は', '何', 'です', 'か'],
      clozes: [
        {
          before: 'これは ',
          answer: '{何|なん}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}{歳|さい}'],
          meaning: { en: 'What is this?', vi: 'Đây là cái gì?' }
        },
        {
          before: 'あれは ',
          answer: '{何|なん}',
          after: 'の {雑|ざっ}{誌|し}ですか。',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: { en: 'What kind of magazine is that?', vi: 'Cái kia là tạp chí về gì?' }
        },
        {
          before: 'お{名|な}{前|まえ}は ',
          answer: '{何|なん}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: { en: 'What is your name?', vi: 'Tên của bạn là gì?' }
        }
      ],
      title: { en: 'Asking "what is it?" with {何|なん}', vi: 'Hỏi "là cái gì?" với {何|なん}' },

      explanation: {
        en: '{何|なん} (なん) means "what". Put it where the unknown noun would go to ask what something is.',
        vi: '{何|なん} (なん) nghĩa là "cái gì". Đặt vào vị trí danh từ chưa biết để hỏi đó là gì.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Answer by naming the thing: ～です. Choose the word by where YOU are, so it often changes: asked with これ, answer with それ; asked with それ, answer with これ; asked with あれ, answer with あれ. If the thing is near both of you, both say これ. この, その and あの change the same way.',
          vi: 'Trả lời bằng tên của vật đó: ～です. Chọn từ theo vị trí của chính mình nên thường phải đổi: hỏi これ thì đáp それ, hỏi それ thì đáp これ, hỏi あれ thì vẫn đáp あれ. Nếu vật ở gần cả hai người thì cả hai cùng dùng これ. この, その, あの cũng đổi như vậy.'
        },
        examples: [
          {
            ja: 'これは {何|なん}ですか。',
            meaning: { en: 'What is this?', vi: 'Đây là cái gì?' },

            dialogueGroup: 'qa-2-4-1'
          },
          {
            ja: 'それは {手|て}{帳|ちょう}です。',
            meaning: { en: 'It is a pocket notebook.', vi: 'Đó là sổ tay.' },

            dialogueGroup: 'qa-2-4-1'
          },
          {
            ja: 'それは {何|なん}ですか。',
            meaning: { en: 'What is that?', vi: 'Đó là cái gì?' },

            dialogueGroup: 'qa-2-4-2'
          },
          {
            ja: 'これは {鍵|かぎ}です。',
            meaning: { en: 'This is a key.', vi: 'Đây là chìa khóa.' },

            dialogueGroup: 'qa-2-4-2'
          }
        ],
        highlights: ['は', 'です']
      }
    },
    {
      pattern: 'はい、そうです / いいえ、{違|ちが}います',
      flashcardSentences: [
        {
          ja: 'これは あなたの {鍵|かぎ}ですか。',
          meaning: {
            en: 'Is this your key?',
            vi: 'Đây có phải là chìa khóa của bạn không?'
          }
        },
        {
          ja: 'はい、そうです。',
          meaning: {
            en: 'Yes, it is. (answer to "Is this your key?")',
            vi: 'Vâng, đúng vậy. (trả lời câu "Đây có phải là chìa khóa của bạn không?")'
          }
        },
        {
          ja: 'いいえ、{違|ちが}います。',
          meaning: {
            en: 'No, it isn\'t. (answer to "Is this your key?")',
            vi: 'Không, không phải. (trả lời câu "Đây có phải là chìa khóa của bạn không?")'
          }
        }
      ],

      highlights: ['はい', 'そうです', 'いいえ', '違います'],
      clozes: [
        {
          before: '「それは {辞|じ}{書|しょ}ですか。」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'じゃありません'],
          meaning: {
            en: 'Is that a dictionary? - Yes, it is.',
            vi: 'Đó là từ điển phải không? - Vâng, đúng vậy.'
          }
        },
        {
          before: '「これは シャープペンシルですか。」「いいえ、',
          answer: '{違|ちが}います',
          after: '。ボールペンです。」',
          distractors: ['そうです', 'そうですか', 'ですか'],
          meaning: {
            en: 'Is this a mechanical pencil? - No, it is not. It is a ballpoint pen.',
            vi: 'Đây là bút chì bấm phải không? - Không, không phải. Là bút bi.'
          }
        },
        {
          before: '「これは あなたの {鍵|かぎ}ですか。」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'ですか'],
          meaning: {
            en: 'Is this your key? - Yes, it is.',
            vi: 'Đây là chìa khóa của bạn phải không? - Vâng, đúng vậy.'
          }
        }
      ],
      title: { en: 'Yes and no for a noun sentence', vi: 'Trả lời có/không cho câu danh từ' },
      explanation: {
        en: 'Answer a noun yes/no question with はい、そうです. For "no", そうではありません is uncommon (just recognize it); say {違|ちが}います, or give the right noun.',
        vi: 'Với câu hỏi có/không về danh từ, nếu đúng thì trả lời はい、そうです. Nếu sai thì ít khi nói そうではありません (chỉ cần nhận ra), mà nói {違|ちが}います hoặc nêu đúng danh từ đó.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'それは {辞|じ}{書|しょ}ですか。',
            meaning: { en: 'Is that a dictionary?', vi: 'Cái đó là từ điển phải không?' },

            dialogueGroup: 'qa-2-5-1'
          },
          {
            ja: 'はい、そうです。',
            meaning: { en: 'Yes, it is.', vi: 'Vâng, đúng rồi.' },
            dialogueGroup: 'qa-2-5-1'
          },
          {
            ja: 'これは シャープペンシルですか。',
            meaning: { en: 'Is this a mechanical pencil?', vi: 'Đây là bút chì bấm phải không?' },
            dialogueGroup: 'qa-2-5-2'
          },
          {
            ja: 'いいえ、{違|ちが}います。ボールペンです。',
            meaning: {
              en: 'No, it is not. It is a ballpoint pen.',
              vi: 'Không, không phải. Là bút bi.'
            },

            dialogueGroup: 'qa-2-5-2'
          }
        ]
      }
    },
    {
      pattern: '～か、～か',
      flashcardSentences: [
        {
          ja: 'それは ボールペンですか、シャープペンシルですか。',
          meaning: {
            en: 'Is that a ballpoint pen or a mechanical pencil?',
            vi: 'Đó là bút bi hay bút chì bấm?'
          }
        },
        {
          ja: 'ボールペンです。',
          meaning: {
            en: 'It\'s a ballpoint pen. (answer to "Is that a ballpoint pen or a mechanical pencil?")',
            vi: 'Là bút bi. (trả lời câu "Đó là bút bi hay bút chì bấm?")'
          }
        }
      ],
      highlights: ['か', 'か'],
      clozes: [
        {
          before: 'これは {本|ほん}です',
          answer: 'か',
          after: '、{雑|ざっ}{誌|し}ですか。',
          distractors: ['ね', 'よ', 'と'],
          meaning: { en: 'Is this a book or a magazine?', vi: 'Đây là sách hay tạp chí?' }
        },
        {
          before: 'それは ボールペンです',
          answer: 'か',
          after: '、シャープペンシルですか。',
          distractors: ['ね', 'よ', 'と'],
          meaning: {
            en: 'Is that a ballpoint pen or a mechanical pencil?',
            vi: 'Cái đó là bút bi hay bút chì bấm?'
          }
        },
        {
          before: 'あの{人|ひと}は {先|せん}{生|せい}です',
          answer: 'か',
          after: '、{学|がく}{生|せい}ですか。',
          distractors: ['ね', 'よ', 'と'],
          meaning: {
            en: 'Is that person a teacher or a student?',
            vi: 'Người kia là giáo viên hay sinh viên?'
          }
        }
      ],
      title: { en: 'Choosing between two options', vi: 'Chọn một trong hai' },
      explanation: {
        en: 'Line up two questions with か to make the listener pick one.',
        vi: 'Đặt hai câu hỏi có か liền nhau để người nghe chọn một.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with the chosen option, not はい or いいえ.',
          vi: 'Trả lời bằng phương án đã chọn, không dùng はい hay いいえ.'
        },
        examples: [
          {
            ja: 'これは {本|ほん}ですか、{雑|ざっ}{誌|し}ですか。',
            meaning: { en: 'Is this a book or a magazine?', vi: 'Đây là sách hay tạp chí?' },

            dialogueGroup: 'qa-2-6-1'
          },
          {
            ja: '{本|ほん}です。',
            meaning: { en: 'It is a book.', vi: 'Là sách.' },

            dialogueGroup: 'qa-2-6-1'
          }
        ],
        highlights: ['です']
      }
    },
    {
      pattern: 'お～',
      flashcardSentences: [
        {
          ja: 'この チョコレートは お{土|み}{産|やげ}です。',
          meaning: { en: 'This chocolate is a souvenir.', vi: 'Sô-cô-la này là quà.' }
        }
      ],
      highlights: ['お'],
      clozes: [
        {
          before: 'これは ',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: { en: 'This is a souvenir.', vi: 'Đây là quà.' }
        },
        {
          before: '',
          answer: 'お',
          after: '{名|な}{前|まえ}は {何|なん}ですか。',
          distractors: ['ご', 'の', 'も'],
          meaning: { en: 'What is your name?', vi: 'Tên của bạn là gì?' }
        },
        {
          before: 'これは {山|やま}{田|だ}さんの ',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: {
            en: "This is Mr. Yamada's souvenir.",
            vi: 'Đây là quà của anh Yamada.'
          }
        }
      ],
      title: { en: 'Polite prefix お', vi: 'Tiền tố lịch sự お' },
      explanation: {
        en: 'お before a noun adds politeness, as in お{名|な}{前|まえ} (your name). It does not go on every noun (not おかばん or おテレビ), so learn each word with its お. Some words are always said with it, like お{土|み}{産|やげ}.',
        vi: 'お đứng trước danh từ để lịch sự hơn, như お{名|な}{前|まえ} (tên của bạn). Không phải danh từ nào cũng thêm được (không nói おかばん, おテレビ), nên hãy học theo từng từ. Có từ luôn đi với お, như お{土|み}{産|やげ}.'
      },

      examples: [
        {
          ja: 'これは お{土|み}{産|やげ}です。',
          meaning: { en: 'This is a souvenir.', vi: 'Đây là quà.' }
        }
      ]
    },
    {
      pattern: 'そうですか',
      flashcardSentences: [
        {
          ja: 'あ、そうですか。',
          meaning: { en: 'Oh, I see. Got it.', vi: 'À, vậy à. Tôi hiểu rồi.' }
        }
      ],
      highlights: ['そう', 'です', 'か'],
      clozes: [
        {
          before: '「この {傘|かさ}は {山|やま}{田|だ}さんのです。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'ですか'],
          meaning: {
            en: "This umbrella is Mr. Yamada's. - I see.",
            vi: 'Cái ô này là của anh Yamada. - Vậy à.'
          }
        },
        {
          before:
            '「あの{人|ひと}は {先|せん}{生|せい}じゃありません。{学|がく}{生|せい}です。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'ですか'],
          meaning: {
            en: 'That person is not a teacher. A student. - Oh, I see.',
            vi: 'Người kia không phải là giáo viên. Là sinh viên. - Thế à.'
          }
        },
        {
          before: '「これは {日|に}{本|ほん}の チョコレートです。」「あ、',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'ですか'],
          meaning: {
            en: 'This is Japanese chocolate. - Oh, I see.',
            vi: 'Đây là sô-cô-la của Nhật. - À, vậy à.'
          }
        }
      ],
      title: { en: 'Acknowledging new information', vi: 'Xác nhận thông tin mới' },
      explanation: {
        en: 'そうですか shows you heard something new and understood it. Say it with a falling tone.',
        vi: 'そうですか bày tỏ vừa nhận được thông tin mới và đã hiểu. Đọc với giọng xuống.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この {傘|かさ}は あなたのですか。',
            meaning: { en: 'Is this umbrella yours?', vi: 'Cái ô này là của bạn phải không?' },

            dialogueGroup: 'qa-2-8-1'
          },
          {
            ja: 'いいえ、{違|ちが}います。{山|やま}{田|だ}さんのです。',
            meaning: { en: "No. It is Yamada's.", vi: 'Không. Của anh Yamada.' },

            dialogueGroup: 'qa-2-8-1'
          },
          {
            ja: 'そうですか。',
            meaning: { en: 'I see.', vi: 'Vậy à.' },
            dialogueGroup: 'qa-2-8-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { en: 'What is that?', vi: 'Cái đó là gì?' },
      titleJa: 'それは {何|なん}ですか',

      lines: [
        {
          ja: 'すみません。それは {何|なん}ですか。',
          meaning: { en: 'Excuse me. What is that?', vi: 'Xin lỗi. Cái đó là gì vậy?' }
        },
        {
          ja: 'この {本|ほん}ですか。これは {日|に}{本|ほん}{語|ご}の {辞|じ}{書|しょ}です。',
          meaning: {
            en: 'This book? This is a Japanese-language dictionary.',
            vi: 'Quyển sách này à? Đây là từ điển tiếng Nhật.'
          }
        },
        {
          ja: 'その {辞|じ}{書|しょ}は あなたのですか。',
          meaning: {
            en: 'Is that dictionary yours?',
            vi: 'Cuốn từ điển đó là của bạn phải không?'
          }
        },
        {
          ja: 'はい、{私|わたし}のです。',
          meaning: { en: 'Yes, it is mine.', vi: 'Vâng, của tôi.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What is the object?', vi: 'Đồ vật đó là gì?' },
          ja: 'それは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A Japanese-language dictionary', vi: 'Từ điển tiếng Nhật' },
              ja: '{日|に}{本|ほん}{語|ご}の {辞|じ}{書|しょ}'
            },
            {
              id: 'b',
              label: { en: 'A magazine', vi: 'Tạp chí' },
              ja: '{雑|ざっ}{誌|し}'
            },
            { id: 'c', label: { en: 'A notebook', vi: 'Quyển vở' }, ja: 'ノート' },
            {
              id: 'd',
              label: { en: 'A newspaper', vi: 'Tờ báo' },
              ja: '{新|しん}{聞|ぶん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Whose is it?', vi: 'Nó là của ai?' },
          ja: '{辞|じ}{書|しょ}は だれのですか。',

          choices: [
            { id: 'a', label: { en: "Yamada's", vi: 'Của anh Yamada' }, ja: 'やまださんのです' },
            {
              id: 'b',
              label: { en: 'The person who answers', vi: 'Của người trả lời' },
              ja: '{私|わたし}のです'
            },
            { id: 'c', label: { en: "Maria's", vi: 'Của Maria' }, ja: 'マリアさんのです' },
            {
              id: 'd',
              label: { en: "The teacher's", vi: 'Của giáo viên' },
              ja: '{先|せん}{生|せい}のです'
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { en: 'Things in the room', vi: 'Đồ trong phòng' },
      titleJa: 'あれは {何|なん}ですか',
      lines: [
        {
          ja: 'これは {私|わたし}の {本|ほん}です。',
          meaning: { en: 'This is my book.', vi: 'Đây là sách của tôi.' }
        },
        {
          ja: 'あれは {先|せん}{生|せい}の {傘|かさ}です。',
          meaning: {
            en: "That over there is the teacher's umbrella.",
            vi: 'Cái kia là ô của giáo viên.'
          }
        },
        {
          ja: 'この かばんは {私|わたし}のです。',
          meaning: { en: 'This bag is mine.', vi: 'Cái cặp này là của tôi.' }
        },
        {
          ja: 'その かばんは だれのですか。',
          meaning: { en: 'Whose bag is that?', vi: 'Cái cặp đó là của ai?' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What is that over there (あれ)?', vi: 'Cái kia (あれ) là gì?' },
          ja: 'あれは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'An umbrella', vi: 'Cái ô' },
              ja: '{傘|かさ}'
            },
            {
              id: 'b',
              label: { en: 'A book', vi: 'Quyển sách' },
              ja: '{本|ほん}'
            },
            { id: 'c', label: { en: 'A bag', vi: 'Cái cặp' }, ja: 'かばん' },
            {
              id: 'd',
              label: { en: 'A key', vi: 'Chìa khóa' },
              ja: '{鍵|かぎ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Whose is "this bag" (この かばん)?',
            vi: '"Cái cặp này" (この かばん) là của ai?'
          },
          ja: 'この かばんは だれのですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'The speaker', vi: 'Người nói' },
              ja: '{私|わたし}のです'
            },
            { id: 'b', label: { en: 'Maria', vi: 'Maria' }, ja: 'マリアさんのです' },
            {
              id: 'c',
              label: { en: 'The teacher', vi: 'Giáo viên' },
              ja: '{先|せん}{生|せい}のです'
            },
            { id: 'd', label: { en: 'Yamada', vi: 'Yamada' }, ja: 'やまださんのです' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { en: 'Is that right?', vi: 'Có đúng không?' },
      titleJa: 'はい、そうです',
      lines: [
        {
          ja: 'その {時|と}{計|けい}は {日|に}{本|ほん}のですか。',
          meaning: {
            en: 'Is that watch Japanese?',
            vi: 'Cái đồng hồ đó là hàng Nhật phải không?'
          }
        },
        {
          ja: 'はい、そうです。',
          meaning: { en: 'Yes, that is right.', vi: 'Vâng, đúng vậy.' }
        },
        {
          ja: 'それは シャープペンシルですか。',
          meaning: { en: 'Is that a mechanical pencil?', vi: 'Đó là bút chì bấm phải không?' }
        },
        {
          ja: 'いいえ、{違|ちが}います。これは ボールペンです。',
          meaning: {
            en: 'No, it is not. This is a ballpoint pen.',
            vi: 'Không, không phải. Đây là bút bi.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Is the watch American?', vi: 'Đồng hồ là hàng Mỹ à?' },
          ja: '{時|と}{計|けい}は アメリカのですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'No, Japanese', vi: 'Không, hàng Nhật' },
              ja: 'いいえ、{日|に}{本|ほん}のです'
            },
            {
              id: 'b',
              label: { en: 'Yes, American', vi: 'Vâng, hàng Mỹ' },
              ja: 'はい、アメリカのです'
            },
            {
              id: 'c',
              label: { en: 'No, Chinese', vi: 'Không, hàng Trung Quốc' },
              ja: 'いいえ、{中|ちゅう}{国|ごく}のです'
            },
            {
              id: 'd',
              label: { en: 'No, Brazilian', vi: 'Không, hàng Brazil' },
              ja: 'いいえ、ブラジルのです'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What is the object really?', vi: 'Vật đó thực ra là gì?' },
          ja: 'これは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A ballpoint pen', vi: 'Bút bi' },
              ja: 'ボールペン'
            },
            {
              id: 'b',
              label: { en: 'A mechanical pencil', vi: 'Bút chì bấm' },
              ja: 'シャープペンシル'
            },
            {
              id: 'c',
              label: { en: 'A pencil', vi: 'Bút chì' },
              ja: '{鉛|えん}{筆|ぴつ}'
            },
            {
              id: 'd',
              label: { en: 'A clock', vi: 'Đồng hồ' },
              ja: '{時|と}{計|けい}'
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
      title: { en: 'Common Japanese surnames', vi: 'Họ thường gặp' },
      includeInQuiz: false,
      intro: {
        en: 'Surnames (姓): the 20 most common Japanese family names.',
        vi: 'Họ (姓): 20 họ phổ biến nhất ở Nhật Bản.'
      },
      items: [
        {
          word: '{佐|さ}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Satō', vi: 'Satō' }
        },
        {
          word: '{鈴|すず}{木|き}',
          partOfSpeech: 'noun',
          meaning: { en: 'Suzuki', vi: 'Suzuki' }
        },
        {
          word: '{高|たか}{橋|はし}',
          partOfSpeech: 'noun',
          meaning: { en: 'Takahashi', vi: 'Takahashi' }
        },
        {
          word: '{田|た}{中|なか}',
          partOfSpeech: 'noun',
          meaning: { en: 'Tanaka', vi: 'Tanaka' }
        },
        {
          word: '{渡|わた}{辺|なべ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Watanabe', vi: 'Watanabe' }
        },
        {
          word: '{伊|い}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Itō', vi: 'Itō' }
        },
        {
          word: '{山|やま}{本|もと}',
          partOfSpeech: 'noun',
          meaning: { en: 'Yamamoto', vi: 'Yamamoto' }
        },
        {
          word: '{中|なか}{村|むら}',
          partOfSpeech: 'noun',
          meaning: { en: 'Nakamura', vi: 'Nakamura' }
        },
        {
          word: '{小|こ}{林|ばやし}',
          partOfSpeech: 'noun',
          meaning: { en: 'Kobayashi', vi: 'Kobayashi' }
        },
        {
          word: '{加|か}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Katō', vi: 'Katō' }
        },
        {
          word: '{吉|よし}{田|だ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Yoshida', vi: 'Yoshida' }
        },
        {
          word: '{山|やま}{田|だ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Yamada', vi: 'Yamada' }
        },
        {
          word: '{佐|さ}{々|さ}{木|き}',
          partOfSpeech: 'noun',
          meaning: { en: 'Sasaki', vi: 'Sasaki' }
        },
        {
          word: '{斎|さい}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Saitō', vi: 'Saitō' }
        },
        {
          word: '{山|やま}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'Yamaguchi', vi: 'Yamaguchi' }
        },
        {
          word: '{松|まつ}{本|もと}',
          partOfSpeech: 'noun',
          meaning: { en: 'Matsumoto', vi: 'Matsumoto' }
        },
        {
          word: '{井|い}{上|のうえ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Inoue', vi: 'Inoue' }
        },
        {
          word: '{木|き}{村|むら}',
          partOfSpeech: 'noun',
          meaning: { en: 'Kimura', vi: 'Kimura' }
        },
        {
          word: '{林|はやし}',
          partOfSpeech: 'noun',
          meaning: { en: 'Hayashi', vi: 'Hayashi' }
        },
        {
          word: '{清|し}{水|みず}',
          partOfSpeech: 'noun',
          meaning: { en: 'Shimizu', vi: 'Shimizu' }
        }
      ],
      notes: [
        {
          en: "Source: excerpt from Keiji Shirooka and Tadashige Murayama's nationwide Japanese surname ranking database (August 2011).",
          vi: 'Nguồn: trích từ cơ sở dữ liệu xếp hạng họ người Nhật toàn quốc của Keiji Shirooka và Tadashige Murayama (tháng 8/2011).'
        }
      ]
    },
    {
      kind: 'list',
      title: { en: 'Greetings in context', vi: 'Chào hỏi' },
      rows: [
        {
          ja: 'はじめまして。',
          meaning: {
            en: 'Nice to meet you. Said when meeting someone for the first time.',
            vi: 'Rất vui được gặp bạn. Dùng khi lần đầu gặp ai đó.'
          },
          note: {
            en: 'In business, people often exchange business cards when meeting for the first time.',
            vi: 'Trong công việc, khi lần đầu gặp nhau người Nhật thường trao đổi danh thiếp.'
          }
        },
        {
          ja: 'どうぞ よろしく お{願|ねが}いします。',
          meaning: {
            en: 'Please treat me well. I look forward to your support.',
            vi: 'Rất mong được giúp đỡ. Xin được giúp đỡ.'
          },
          note: {
            en: 'When moving to a new neighborhood, people greet neighbors and bring a small gift such as towels, soap, or sweets.',
            vi: 'Khi chuyển nhà, người Nhật thường sang chào hàng xóm và mang quà nhỏ như khăn tắm, xà phòng, bánh kẹo, v.v.'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'School supplies', vi: 'Đồ dùng học tập' },
      items: [
        {
          word: '{消|け}しゴム',
          partOfSpeech: 'noun',

          meaning: { en: 'eraser', vi: 'cục tẩy' }
        },
        {
          word: '{定|じょう}{規|ぎ}',
          partOfSpeech: 'noun',

          meaning: { en: 'ruler', vi: 'thước kẻ' }
        },
        {
          word: 'はさみ',
          partOfSpeech: 'noun',
          meaning: { en: 'scissors', vi: 'cái kéo, cây kéo' }
        },
        {
          word: 'のり',
          partOfSpeech: 'noun',
          meaning: { en: 'glue', vi: 'keo dán' }
        },
        {
          word: '{筆|ふで}{箱|ばこ}',
          partOfSpeech: 'noun',

          meaning: { en: 'pencil case', vi: 'hộp bút' }
        },
        {
          word: 'カレンダー',
          partOfSpeech: 'noun',
          meaning: { en: 'calendar', vi: 'calendar - lịch' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Electronics', vi: 'Đồ điện tử' },
      items: [
        {
          word: 'パソコン',
          partOfSpeech: 'noun',
          meaning: { en: 'PC', vi: 'personal computer - máy tính' }
        },
        {
          word: 'スマートフォン',
          partOfSpeech: 'noun',
          meaning: { en: 'smartphone', vi: 'smartphone - điện thoại thông minh' }
        },
        {
          word: '{電|でん}{話|わ}',
          partOfSpeech: 'noun',
          meaning: { en: 'telephone', vi: 'điện thoại' }
        },
        {
          word: '{冷|れい}{蔵|ぞう}{庫|こ}',
          partOfSpeech: 'noun',

          meaning: { en: 'refrigerator', vi: 'tủ lạnh' }
        },
        {
          word: 'エアコン',
          partOfSpeech: 'noun',
          meaning: { en: 'air conditioner', vi: 'air conditioner - máy lạnh' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Question words', vi: 'Từ để hỏi' },
      items: [
        {
          word: 'どれ',
          partOfSpeech: 'pronoun',
          meaning: { en: 'which one', vi: 'cái nào' }
        },
        {
          word: 'どの',
          partOfSpeech: 'determiner',
          meaning: { en: 'which ~ (+ noun)', vi: '~ nào (+ danh từ)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'More everyday objects', vi: 'Đồ vật thường ngày khác' },
      items: [
        {
          word: 'お{金|かね}',
          partOfSpeech: 'noun',

          meaning: { en: 'money', vi: 'tiền' }
        },
        {
          word: '{財|さい}{布|ふ}',
          partOfSpeech: 'noun',

          meaning: { en: 'wallet', vi: 'ví' }
        },
        {
          word: '{眼|め}{鏡|がね}',
          partOfSpeech: 'noun',

          meaning: { en: 'glasses', vi: 'kính mắt' }
        },
        {
          word: '{携|けい}{帯|たい}{電|でん}{話|わ}',
          partOfSpeech: 'noun',

          meaning: { en: 'mobile phone', vi: 'điện thoại di động' }
        },
        {
          word: 'ハンカチ',
          partOfSpeech: 'noun',
          meaning: { en: 'handkerchief', vi: 'handkerchief - khăn tay' }
        }
      ]
    }
  ]
};
