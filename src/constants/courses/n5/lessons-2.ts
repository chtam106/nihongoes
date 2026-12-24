import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 2 (Things around you (これ/その/あの, の)). */
export const n5Lesson2: Lesson = {
  id: 'lesson-2',
  number: 2,
  title: { vi: 'Cái này là gì?' },
  focus: {
    vi: 'Chỉ và gọi tên đồ vật với これ/それ/あれ, この/その/あの và の, rồi trả lời bằng そうです / ちがいます.'
  },
  vocab: [
    {
      word: 'これ',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái này (gần tôi)' }
    },
    {
      word: 'それ',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái đó (gần bạn)' }
    },
    {
      word: 'あれ',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái kia (xa cả hai)' }
    },
    {
      word: 'この',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ này (+ danh từ)' }
    },
    {
      word: 'その',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ đó (+ danh từ)' }
    },
    {
      word: 'あの',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ kia (+ danh từ)' }
    },
    {
      word: '{本|ほん}',
      partOfSpeech: 'noun',

      meaning: { vi: 'sách' }
    },
    {
      word: '{辞|じ}{書|しょ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'từ điển' }
    },
    {
      word: '{雑|ざっ}{誌|し}',
      partOfSpeech: 'noun',

      meaning: { vi: 'tạp chí' }
    },
    {
      word: '{新|しん}{聞|ぶん}',
      partOfSpeech: 'noun',

      meaning: { vi: 'tờ báo' }
    },
    {
      word: 'ノート',
      partOfSpeech: 'noun',
      meaning: { vi: 'notebook - vở (ghi bài)' }
    },
    {
      word: '{名|めい}{刺|し}',
      partOfSpeech: 'noun',

      meaning: { vi: 'danh thiếp' }
    },
    {
      word: '{手|て}{帳|ちょう}',
      partOfSpeech: 'noun',

      meaning: { vi: 'sổ tay (nhỏ, ghi lịch hẹn)' }
    },
    {
      word: 'カード',
      partOfSpeech: 'noun',
      meaning: { vi: 'card - thẻ (thẻ tín dụng, thẻ ngân hàng...)' }
    },
    {
      word: 'テレホンカード',
      partOfSpeech: 'noun',
      meaning: { vi: 'telephone card - thẻ điện thoại' }
    },
    {
      word: '{鉛|えん}{筆|ぴつ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'bút chì' }
    },
    {
      word: 'ボールペン',
      partOfSpeech: 'noun',
      meaning: { vi: 'ballpoint pen - bút bi' }
    },
    {
      word: 'シャープペンシル',
      partOfSpeech: 'noun',
      meaning: { vi: 'sharp pencil - bút chì bấm' }
    },
    {
      word: '{鍵|かぎ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'chìa khóa' }
    },
    {
      word: '{時|と}{計|けい}',
      partOfSpeech: 'noun',

      meaning: { vi: 'đồng hồ' }
    },
    {
      word: '{傘|かさ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'ô, dù' }
    },
    {
      word: 'かばん',
      partOfSpeech: 'noun',
      meaning: { vi: 'cặp, túi xách' }
    },
    { word: 'CD', partOfSpeech: 'noun', meaning: { vi: 'đĩa CD' } },
    {
      word: 'テレビ',
      partOfSpeech: 'noun',
      meaning: { vi: 'television - tivi' }
    },
    {
      word: 'ラジオ',
      partOfSpeech: 'noun',
      meaning: { vi: 'radio' }
    },
    {
      word: 'カメラ',
      partOfSpeech: 'noun',
      meaning: { vi: 'camera - máy ảnh' }
    },
    {
      word: 'テープ',
      partOfSpeech: 'noun',
      meaning: { vi: 'tape - băng (cát-xét)' }
    },
    {
      word: 'テープレコーダー',
      partOfSpeech: 'noun',
      meaning: { vi: 'tape recorder - máy ghi âm' }
    },
    {
      word: 'コンピューター',
      partOfSpeech: 'noun',
      meaning: { vi: 'computer - máy tính' }
    },
    {
      word: '{車|くるま}',
      partOfSpeech: 'noun',

      meaning: { vi: 'xe hơi (cách nói thông dụng)' }
    },
    {
      word: '{自|じ}{動|どう}{車|しゃ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'ô tô, xe hơi (cách nói trang trọng)' }
    },
    {
      word: '{机|つくえ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'bàn học, bàn làm việc' }
    },
    {
      word: '{椅|い}{子|す}',
      partOfSpeech: 'noun',

      meaning: { vi: 'ghế' }
    },
    {
      word: 'チョコレート',
      partOfSpeech: 'noun',
      meaning: { vi: 'chocolate - sô-cô-la' }
    },
    {
      word: 'コーヒー',
      partOfSpeech: 'noun',
      meaning: { vi: 'coffee - cà phê' }
    },
    {
      word: 'お{土|み}{産|やげ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'quà (mua khi đi xa về, hoặc mang khi đến thăm nhà)' }
    },
    {
      word: '{日|に}{本|ほん}{語|ご}',
      partOfSpeech: 'noun',

      meaning: { vi: 'tiếng Nhật' }
    },
    {
      word: '{英|えい}{語|ご}',
      partOfSpeech: 'noun',

      meaning: { vi: 'tiếng Anh' }
    },
    {
      word: '{何|なん}',
      partOfSpeech: 'pronoun',

      meaning: { vi: 'cái gì' }
    },
    {
      word: 'そう',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'đúng vậy (như điều vừa nói)' }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'không phải, khác' }
    },
    {
      word: '〜{語|ご}',
      partOfSpeech: 'suffix',
      speech: 'ご',

      meaning: { vi: 'tiếng ~ (hậu tố)' }
    }
  ],
  phrases: [
    {
      word: 'あのう、すみません。',
      partOfSpeech: 'expression',
      meaning: { vi: 'À, xin lỗi.' }
    },
    {
      word: 'これは{何|なん}ですか。',
      reading: 'これは なんですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cái này là gì?' }
    },
    {
      word: 'そうですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Vậy à. / Ra vậy.' }
    },
    {
      word: 'どうも ありがとうございます。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cảm ơn rất nhiều.' }
    },
    {
      word: 'どうぞ。',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: { vi: 'Mời bạn. / Xin mời.' }
    },
    {
      word: 'えっ。',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Hả? (nghe điều không ngờ)' }
    },
    {
      word: 'あ。',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Ồ! (vừa nhận ra điều gì)' }
    },
    {
      word: 'これから お{世|せ}{話|わ}に なります。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Từ nay mong được anh/chị giúp đỡ. (câu cố định, nói khi mới chuyển đến, mới vào làm)'
      }
    },
    {
      word: 'こちらこそ どうぞ よろしく おねがいします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chính tôi mới mong được anh/chị giúp đỡ. (câu cố định, đáp lại どうぞよろしくおねがいします)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson2-1',
      title: { vi: 'Đây là cái gì?' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。これは {何|なん}ですか。',
          meaning: { vi: 'Xin lỗi. Đây là cái gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'それは {本|ほん}です。',
          meaning: { vi: 'Đó là quyển sách.' }
        },
        {
          speakerId: 'alex',
          ja: 'あれは {何|なん}ですか。',
          meaning: { vi: 'Cái kia là gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'あれは {傘|かさ}です。',
          meaning: { vi: 'Cái kia là cái ô.' }
        }
      ]
    },
    {
      id: 'conv-lesson2-2',
      title: { vi: 'Cái cặp và quyển sách' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'この かばんは だれのですか。',
          meaning: { vi: 'Cái cặp này là của ai?' }
        },
        {
          speakerId: 'maria',
          ja: 'その かばんは {私|わたし}のです。',
          meaning: { vi: 'Cái cặp đó là của tôi.' }
        },
        {
          speakerId: 'alex',
          ja: 'それは {何|なん}の {本|ほん}ですか。',
          meaning: { vi: 'Đó là sách gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'これは {日|に}{本|ほん}{語|ご}の {本|ほん}です。',
          meaning: { vi: 'Đây là sách tiếng Nhật.' }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。',
          meaning: { vi: 'Vậy à.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      flashcardSentences: [{ ja: 'それは {傘|かさ}です。', meaning: { vi: 'Đó là cái ô.' } }],
      highlights: [['これ', 'それ', 'あれ'], 'は', 'です'],
      clozes: [
        {
          before: '',
          answer: 'これ',
          after: 'は {辞|じ}{書|しょ}です。',
          distractors: ['それ', 'あれ', 'この'],
          meaning: { vi: 'Đây là từ điển. (vật ở gần người nói)' }
        },
        {
          before: '',
          answer: 'それ',
          after: 'は {私|わたし}の {傘|かさ}です。',
          distractors: ['これ', 'あれ', 'その'],
          meaning: { vi: 'Cái đó là ô của tôi. (vật ở gần người nghe)' }
        },
        {
          before: '',
          answer: 'あれ',
          after: 'は {時|と}{計|けい}です。',
          distractors: ['これ', 'それ', 'あの'],
          meaning: { vi: 'Cái kia là đồng hồ. (vật ở xa cả hai người)' }
        }
      ],
      title: { vi: 'これ / それ / あれ (cái này / cái đó / cái kia)' },
      explanation: {
        vi: 'これ = gần người nói, それ = gần người nghe, あれ = xa cả hai. Chúng đứng độc lập như "cái này/đó/kia".\nNhóm này dùng cho đồ vật. Khi giới thiệu người đang ở cạnh mình, nói こちらは ～さんです.'
      },
      examples: [
        { ja: 'これは {辞|じ}{書|しょ}です。', meaning: { vi: 'Đây là từ điển.' } },
        { ja: 'それは {本|ほん}ですか。', meaning: { vi: 'Cái đó là sách phải không?' } },
        { ja: 'あれは {時|と}{計|けい}です。', meaning: { vi: 'Cái kia là đồng hồ.' } }
      ]
    },
    {
      pattern: 'この / その / あの N',
      flashcardSentences: [
        {
          ja: 'その {時|と}{計|けい}は {私|わたし}のです。',
          meaning: { vi: 'Cái đồng hồ đó là của tôi.' }
        }
      ],
      highlights: [['この', 'その', 'あの']],
      clozes: [
        {
          before: '',
          answer: 'この',
          after: ' かばんは {私|わたし}のです。',
          distractors: ['その', 'あの', 'これ'],
          meaning: { vi: 'Cái cặp này là của tôi.' }
        },
        {
          before: '',
          answer: 'その',
          after: ' {時|と}{計|けい}は {日|に}{本|ほん}のです。',
          distractors: ['この', 'あの', 'それ'],
          meaning: { vi: 'Cái đồng hồ đó là hàng Nhật.' }
        },
        {
          before: '',
          answer: 'あの',
          after: ' {人|ひと}は だれですか。',
          distractors: ['この', 'その', 'あれ'],
          meaning: { vi: 'Người kia là ai?' }
        }
      ],
      title: { vi: 'この / その / あの + danh từ' },
      explanation: {
        vi: 'Khác với これ/それ/あれ, nhóm này luôn đứng ngay trước danh từ: この{本|ほん} = "quyển sách này". Không nói これ{本|ほん}.'
      },

      examples: [
        { ja: 'この かばんは {私|わたし}のです。', meaning: { vi: 'Cái cặp này là của tôi.' } },
        {
          ja: 'その {時|と}{計|けい}は {日|に}{本|ほん}のです。',
          meaning: { vi: 'Cái đồng hồ đó là hàng Nhật.' }
        },
        { ja: 'あの {人|ひと}は だれですか。', meaning: { vi: 'Người kia là ai vậy?' } }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'これは {日|に}{本|ほん}{語|ご}の {本|ほん}です。',
          meaning: { vi: 'Đây là sách tiếng Nhật.' }
        }
      ],
      highlights: ['の'],
      clozes: [
        {
          before: 'これは {私|わたし}',
          answer: 'の',
          after: ' {本|ほん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Đây là sách của tôi.' }
        },
        {
          before: 'それは {日|に}{本|ほん}{語|ご}',
          answer: 'の',
          after: ' {雑|ざっ}{誌|し}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Cái đó là tạp chí tiếng Nhật.' }
        },
        {
          before: 'あれは だれ',
          answer: 'の',
          after: ' {傘|かさ}ですか。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Kia là ô của ai?' }
        }
      ],
      title: { vi: 'の (sở hữu / nội dung / xuất xứ)' },
      explanation: {
        vi: 'の nối hai danh từ. Thứ tự ngược với tiếng Việt: từ bổ nghĩa đứng trước, danh từ chính đứng sau.\n- Sở hữu: {私|わたし}の {本|ほん} (sách của tôi).\n- Nội dung, loại: {日|に}{本|ほん}{語|ご}の {本|ほん} (sách tiếng Nhật).\n- Xuất xứ: {日|に}{本|ほん}の {時|と}{計|けい} (đồng hồ Nhật).\nKhi vật đã rõ, の có thể thay cho danh từ đó: {山|やま}{田|だ}さんのです = "của anh Yamada". Chỉ nói vậy khi thứ được sở hữu là đồ vật, không phải người.'
      },

      examples: [
        { ja: 'これは {私|わたし}の {本|ほん}です。', meaning: { vi: 'Đây là sách của tôi.' } },
        {
          ja: 'それは {日|に}{本|ほん}{語|ご}の {雑|ざっ}{誌|し}です。',
          meaning: { vi: 'Cái đó là tạp chí tiếng Nhật.' }
        },
        {
          ja: 'これは {日|に}{本|ほん}の {時|と}{計|けい}です。',
          meaning: { vi: 'Đây là đồng hồ Nhật.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi chủ sở hữu thì dùng だれの (của ai). Hỏi nội dung hay loại thì dùng {何|なん}の (gì, về cái gì).'
        },
        examples: [
          {
            ja: 'あれは だれの {傘|かさ}ですか。',
            meaning: { vi: 'Kia là ô của ai?' },

            dialogueGroup: 'qa-2-3-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{山|やま}{田|だ}さんのです。',
            meaning: { vi: 'Của anh Yamada.' },

            dialogueGroup: 'qa-2-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'それは {何|なん}の {雑|ざっ}{誌|し}ですか。',
            meaning: { vi: 'Đó là tạp chí gì?' },

            dialogueGroup: 'qa-2-3-2',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'これは {車|くるま}の {雑|ざっ}{誌|し}です。',
            meaning: { vi: 'Đây là tạp chí về xe hơi.' },

            dialogueGroup: 'qa-2-3-2',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'N は {何|なん} ですか',
      flashcardSentences: [
        {
          ja: 'それは {鍵|かぎ}です。',
          meaning: { vi: 'Đó là cái chìa khóa. (trả lời câu "Đây là cái gì?")' }
        },
        { ja: 'これは {何|なん}ですか。', meaning: { vi: 'Đây là cái gì?' } }
      ],

      highlights: ['は', '何', 'です', 'か'],
      clozes: [
        {
          before: 'これは ',
          answer: '{何|なん}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}{歳|さい}'],
          meaning: { vi: 'Đây là cái gì?' }
        },
        {
          before: 'あれは ',
          answer: '{何|なん}',
          after: 'の {雑|ざっ}{誌|し}ですか。',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: { vi: 'Cái kia là tạp chí về gì?' }
        },
        {
          before: 'お{名|な}{前|まえ}は ',
          answer: '{何|なん}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: { vi: 'Tên của bạn là gì?' }
        }
      ],
      title: { vi: 'Hỏi "là cái gì?" với {何|なん}' },

      explanation: {
        vi: '{何|なん} (なん) nghĩa là "cái gì". Đặt vào vị trí danh từ chưa biết để hỏi đó là gì.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng tên của vật đó: ～です. Chọn từ theo vị trí của chính mình nên thường phải đổi: hỏi これ thì đáp それ, hỏi それ thì đáp これ, hỏi あれ thì vẫn đáp あれ. Nếu vật ở gần cả hai người thì cả hai cùng dùng これ. この, その, あの cũng đổi như vậy.'
        },
        examples: [
          {
            ja: 'これは {何|なん}ですか。',
            meaning: { vi: 'Đây là cái gì?' },

            dialogueGroup: 'qa-2-4-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'それは {手|て}{帳|ちょう}です。',
            meaning: { vi: 'Đó là sổ tay.' },

            dialogueGroup: 'qa-2-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'それは {何|なん}ですか。',
            meaning: { vi: 'Đó là cái gì?' },

            dialogueGroup: 'qa-2-4-2',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'これは {鍵|かぎ}です。',
            meaning: { vi: 'Đây là chìa khóa.' },

            dialogueGroup: 'qa-2-4-2',
            speaker: { name: 'アレックス', gender: 'male' }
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
          meaning: { vi: 'Đây có phải là chìa khóa của bạn không?' }
        },
        {
          ja: 'はい、そうです。',
          meaning: { vi: 'Vâng, đúng vậy. (trả lời câu "Đây có phải là chìa khóa của bạn không?")' }
        },
        {
          ja: 'いいえ、{違|ちが}います。',
          meaning: {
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
          meaning: { vi: 'Đó là từ điển phải không? - Vâng, đúng vậy.' }
        },
        {
          before: '「これは シャープペンシルですか。」「いいえ、',
          answer: '{違|ちが}います',
          after: '。ボールペンです。」',
          distractors: ['そうです', 'そうですか', 'ですか'],
          meaning: { vi: 'Đây là bút chì bấm phải không? - Không, không phải. Là bút bi.' }
        },
        {
          before: '「これは あなたの {鍵|かぎ}ですか。」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'ですか'],
          meaning: { vi: 'Đây là chìa khóa của bạn phải không? - Vâng, đúng vậy.' }
        }
      ],
      title: { vi: 'Trả lời có/không cho câu danh từ' },
      explanation: {
        vi: 'Với câu hỏi có/không về danh từ, nếu đúng thì trả lời はい、そうです. Nếu sai thì ít khi nói そうではありません (chỉ cần nhận ra), mà nói {違|ちが}います hoặc nêu đúng danh từ đó.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'それは {辞|じ}{書|しょ}ですか。',
            meaning: { vi: 'Cái đó là từ điển phải không?' },

            dialogueGroup: 'qa-2-5-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'はい、そうです。',
            meaning: { vi: 'Vâng, đúng rồi.' },
            dialogueGroup: 'qa-2-5-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'これは シャープペンシルですか。',
            meaning: { vi: 'Đây là bút chì bấm phải không?' },
            dialogueGroup: 'qa-2-5-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'いいえ、{違|ちが}います。ボールペンです。',
            meaning: { vi: 'Không, không phải. Là bút bi.' },

            dialogueGroup: 'qa-2-5-2',
            speaker: { name: '山田', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: '～か、～か',
      flashcardSentences: [
        {
          ja: 'それは ボールペンですか、シャープペンシルですか。',
          meaning: { vi: 'Đó là bút bi hay bút chì bấm?' }
        },
        {
          ja: 'ボールペンです。',
          meaning: { vi: 'Là bút bi. (trả lời câu "Đó là bút bi hay bút chì bấm?")' }
        }
      ],
      highlights: ['か', 'か'],
      clozes: [
        {
          before: 'これは {本|ほん}です',
          answer: 'か',
          after: '、{雑|ざっ}{誌|し}ですか。',
          distractors: ['ね', 'よ', 'と'],
          meaning: { vi: 'Đây là sách hay tạp chí?' }
        },
        {
          before: 'それは ボールペンです',
          answer: 'か',
          after: '、シャープペンシルですか。',
          distractors: ['ね', 'よ', 'と'],
          meaning: { vi: 'Cái đó là bút bi hay bút chì bấm?' }
        },
        {
          before: 'あの{人|ひと}は {先|せん}{生|せい}です',
          answer: 'か',
          after: '、{学|がく}{生|せい}ですか。',
          distractors: ['ね', 'よ', 'と'],
          meaning: { vi: 'Người kia là giáo viên hay sinh viên?' }
        }
      ],
      title: { vi: 'Chọn một trong hai' },
      explanation: { vi: 'Đặt hai câu hỏi có か liền nhau để người nghe chọn một.' },
      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng phương án đã chọn, không dùng はい hay いいえ.' },
        examples: [
          {
            ja: 'これは {本|ほん}ですか、{雑|ざっ}{誌|し}ですか。',
            meaning: { vi: 'Đây là sách hay tạp chí?' },

            dialogueGroup: 'qa-2-6-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: '{本|ほん}です。',
            meaning: { vi: 'Là sách.' },

            dialogueGroup: 'qa-2-6-1',
            speaker: { name: 'マイ', gender: 'female' }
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
          meaning: { vi: 'Sô-cô-la này là quà.' }
        }
      ],
      highlights: ['お'],
      clozes: [
        {
          before: 'これは ',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Đây là quà.' }
        },
        {
          before: '',
          answer: 'お',
          after: '{名|な}{前|まえ}は {何|なん}ですか。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Tên của bạn là gì?' }
        },
        {
          before: 'これは {山|やま}{田|だ}さんの ',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Đây là quà của anh Yamada.' }
        }
      ],
      title: { vi: 'Tiền tố lịch sự お' },
      explanation: {
        vi: 'お đứng trước danh từ để lịch sự hơn, như お{名|な}{前|まえ} (tên của bạn). Không phải danh từ nào cũng thêm được (không nói おかばん, おテレビ), nên hãy học theo từng từ. Có từ luôn đi với お, như お{土|み}{産|やげ}.'
      },

      examples: [{ ja: 'これは お{土|み}{産|やげ}です。', meaning: { vi: 'Đây là quà.' } }]
    },
    {
      pattern: 'そうですか',
      flashcardSentences: [{ ja: 'あ、そうですか。', meaning: { vi: 'À, vậy à. Tôi hiểu rồi.' } }],
      highlights: ['そう', 'です', 'か'],
      clozes: [
        {
          before: '「この {傘|かさ}は {山|やま}{田|だ}さんのです。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'ですか'],
          meaning: { vi: 'Cái ô này là của anh Yamada. - Vậy à.' }
        },
        {
          before:
            '「あの{人|ひと}は {先|せん}{生|せい}じゃありません。{学|がく}{生|せい}です。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'ですか'],
          meaning: { vi: 'Người kia không phải là giáo viên. Là sinh viên. - Thế à.' }
        },
        {
          before: '「これは {日|に}{本|ほん}の チョコレートです。」「あ、',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'ですか'],
          meaning: { vi: 'Đây là sô-cô-la của Nhật. - À, vậy à.' }
        }
      ],
      title: { vi: 'Xác nhận thông tin mới' },
      explanation: {
        vi: 'そうですか bày tỏ vừa nhận được thông tin mới và đã hiểu. Đọc với giọng xuống.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この {傘|かさ}は あなたのですか。',
            meaning: { vi: 'Cái ô này là của bạn phải không?' },

            dialogueGroup: 'qa-2-8-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{違|ちが}います。{山|やま}{田|だ}さんのです。',
            meaning: { vi: 'Không. Của anh Yamada.' },

            dialogueGroup: 'qa-2-8-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'そうですか。',
            meaning: { vi: 'Vậy à.' },
            dialogueGroup: 'qa-2-8-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { vi: 'Cái đó là gì?' },
      titleJa: 'それは {何|なん}ですか',

      lines: [
        {
          ja: 'すみません。それは {何|なん}ですか。',
          meaning: { vi: 'Xin lỗi. Cái đó là gì vậy?' }
        },
        {
          ja: 'この {本|ほん}ですか。これは {日|に}{本|ほん}{語|ご}の {辞|じ}{書|しょ}です。',
          meaning: { vi: 'Quyển sách này à? Đây là từ điển tiếng Nhật.' }
        },
        {
          ja: 'その {辞|じ}{書|しょ}は あなたのですか。',
          meaning: { vi: 'Cuốn từ điển đó là của bạn phải không?' }
        },
        { ja: 'はい、{私|わたし}のです。', meaning: { vi: 'Vâng, của tôi.' } }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Đồ vật đó là gì?' },
          ja: 'それは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Từ điển tiếng Nhật' },
              ja: '{日|に}{本|ほん}{語|ご}の {辞|じ}{書|しょ}'
            },
            {
              id: 'b',
              label: { vi: 'Tạp chí' },
              ja: '{雑|ざっ}{誌|し}'
            },
            { id: 'c', label: { vi: 'Quyển vở' }, ja: 'ノート' },
            {
              id: 'd',
              label: { vi: 'Tờ báo' },
              ja: '{新|しん}{聞|ぶん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Nó là của ai?' },
          ja: '{辞|じ}{書|しょ}は だれのですか。',

          choices: [
            { id: 'a', label: { vi: 'Của anh Yamada' }, ja: 'やまださんのです' },
            {
              id: 'b',
              label: { vi: 'Của người trả lời' },
              ja: '{私|わたし}のです'
            },
            { id: 'c', label: { vi: 'Của Maria' }, ja: 'マリアさんのです' },
            {
              id: 'd',
              label: { vi: 'Của giáo viên' },
              ja: '{先|せん}{生|せい}のです'
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { vi: 'Đồ trong phòng' },
      titleJa: 'あれは {何|なん}ですか',
      lines: [
        { ja: 'これは {私|わたし}の {本|ほん}です。', meaning: { vi: 'Đây là sách của tôi.' } },
        {
          ja: 'あれは {先|せん}{生|せい}の {傘|かさ}です。',
          meaning: { vi: 'Cái kia là ô của giáo viên.' }
        },
        { ja: 'この かばんは {私|わたし}のです。', meaning: { vi: 'Cái cặp này là của tôi.' } },
        { ja: 'その かばんは だれのですか。', meaning: { vi: 'Cái cặp đó là của ai?' } }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Cái kia (あれ) là gì?' },
          ja: 'あれは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Cái ô' },
              ja: '{傘|かさ}'
            },
            {
              id: 'b',
              label: { vi: 'Quyển sách' },
              ja: '{本|ほん}'
            },
            { id: 'c', label: { vi: 'Cái cặp' }, ja: 'かばん' },
            {
              id: 'd',
              label: { vi: 'Chìa khóa' },
              ja: '{鍵|かぎ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: '"Cái cặp này" (この かばん) là của ai?' },
          ja: 'この かばんは だれのですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Người nói' },
              ja: '{私|わたし}のです'
            },
            { id: 'b', label: { vi: 'Maria' }, ja: 'マリアさんのです' },
            {
              id: 'c',
              label: { vi: 'Giáo viên' },
              ja: '{先|せん}{生|せい}のです'
            },
            { id: 'd', label: { vi: 'Yamada' }, ja: 'やまださんのです' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { vi: 'Có đúng không?' },
      titleJa: 'はい、そうです',
      lines: [
        {
          ja: 'その {時|と}{計|けい}は {日|に}{本|ほん}のですか。',
          meaning: { vi: 'Cái đồng hồ đó là hàng Nhật phải không?' }
        },
        { ja: 'はい、そうです。', meaning: { vi: 'Vâng, đúng vậy.' } },
        { ja: 'それは シャープペンシルですか。', meaning: { vi: 'Đó là bút chì bấm phải không?' } },
        {
          ja: 'いいえ、{違|ちが}います。これは ボールペンです。',
          meaning: { vi: 'Không, không phải. Đây là bút bi.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Đồng hồ là hàng Mỹ à?' },
          ja: '{時|と}{計|けい}は アメリカのですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Không, hàng Nhật' },
              ja: 'いいえ、{日|に}{本|ほん}のです'
            },
            {
              id: 'b',
              label: { vi: 'Vâng, hàng Mỹ' },
              ja: 'はい、アメリカのです'
            },
            {
              id: 'c',
              label: { vi: 'Không, hàng Trung Quốc' },
              ja: 'いいえ、{中|ちゅう}{国|ごく}のです'
            },
            {
              id: 'd',
              label: { vi: 'Không, hàng Brazil' },
              ja: 'いいえ、ブラジルのです'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Vật đó thực ra là gì?' },
          ja: 'これは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Bút bi' },
              ja: 'ボールペン'
            },
            {
              id: 'b',
              label: { vi: 'Bút chì bấm' },
              ja: 'シャープペンシル'
            },
            {
              id: 'c',
              label: { vi: 'Bút chì' },
              ja: '{鉛|えん}{筆|ぴつ}'
            },
            {
              id: 'd',
              label: { vi: 'Đồng hồ' },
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
      title: { vi: 'Họ thường gặp' },
      includeInQuiz: false,
      intro: { vi: 'Họ (姓): 20 họ phổ biến nhất ở Nhật Bản.' },
      items: [
        {
          word: '{佐|さ}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Satō' }
        },
        {
          word: '{鈴|すず}{木|き}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Suzuki' }
        },
        {
          word: '{高|たか}{橋|はし}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Takahashi' }
        },
        {
          word: '{田|た}{中|なか}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Tanaka' }
        },
        {
          word: '{渡|わた}{辺|なべ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Watanabe' }
        },
        {
          word: '{伊|い}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Itō' }
        },
        {
          word: '{山|やま}{本|もと}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Yamamoto' }
        },
        {
          word: '{中|なか}{村|むら}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Nakamura' }
        },
        {
          word: '{小|こ}{林|ばやし}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Kobayashi' }
        },
        {
          word: '{加|か}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Katō' }
        },
        {
          word: '{吉|よし}{田|だ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Yoshida' }
        },
        {
          word: '{山|やま}{田|だ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Yamada' }
        },
        {
          word: '{佐|さ}{々|さ}{木|き}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Sasaki' }
        },
        {
          word: '{斎|さい}{藤|とう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Saitō' }
        },
        {
          word: '{山|やま}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Yamaguchi' }
        },
        {
          word: '{松|まつ}{本|もと}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Matsumoto' }
        },
        {
          word: '{井|い}{上|のうえ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Inoue' }
        },
        {
          word: '{木|き}{村|むら}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Kimura' }
        },
        {
          word: '{林|はやし}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Hayashi' }
        },
        {
          word: '{清|し}{水|みず}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Shimizu' }
        }
      ],
      notes: [
        {
          vi: 'Nguồn: trích từ cơ sở dữ liệu xếp hạng họ người Nhật toàn quốc của Keiji Shirooka và Tadashige Murayama (tháng 8/2011).'
        }
      ]
    },
    {
      kind: 'list',
      title: { vi: 'Chào hỏi' },
      rows: [
        {
          ja: 'はじめまして。',
          meaning: { vi: 'Rất vui được gặp bạn. Dùng khi lần đầu gặp ai đó.' },
          note: {
            vi: 'Trong công việc, khi lần đầu gặp nhau người Nhật thường trao đổi danh thiếp.'
          }
        },
        {
          ja: 'どうぞ よろしく お{願|ねが}いします。',
          meaning: { vi: 'Rất mong được giúp đỡ. Xin được giúp đỡ.' },
          note: {
            vi: 'Khi chuyển nhà, người Nhật thường sang chào hàng xóm và mang quà nhỏ như khăn tắm, xà phòng, bánh kẹo, v.v.'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Đồ dùng học tập' },
      items: [
        {
          word: '{消|け}しゴム',
          partOfSpeech: 'noun',

          meaning: { vi: 'cục tẩy' }
        },
        {
          word: '{定|じょう}{規|ぎ}',
          partOfSpeech: 'noun',

          meaning: { vi: 'thước kẻ' }
        },
        {
          word: 'はさみ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cái kéo, cây kéo' }
        },
        {
          word: 'のり',
          partOfSpeech: 'noun',
          meaning: { vi: 'keo dán' }
        },
        {
          word: '{筆|ふで}{箱|ばこ}',
          partOfSpeech: 'noun',

          meaning: { vi: 'hộp bút' }
        },
        {
          word: 'カレンダー',
          partOfSpeech: 'noun',
          meaning: { vi: 'calendar - lịch' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Đồ điện tử' },
      items: [
        {
          word: 'パソコン',
          partOfSpeech: 'noun',
          meaning: { vi: 'personal computer - máy tính' }
        },
        {
          word: 'スマートフォン',
          partOfSpeech: 'noun',
          meaning: { vi: 'smartphone - điện thoại thông minh' }
        },
        {
          word: '{電|でん}{話|わ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'điện thoại' }
        },
        {
          word: '{冷|れい}{蔵|ぞう}{庫|こ}',
          partOfSpeech: 'noun',

          meaning: { vi: 'tủ lạnh' }
        },
        {
          word: 'エアコン',
          partOfSpeech: 'noun',
          meaning: { vi: 'air conditioner - máy lạnh' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Từ để hỏi' },
      items: [
        {
          word: 'どれ',
          partOfSpeech: 'pronoun',
          meaning: { vi: 'cái nào' }
        },
        {
          word: 'どの',
          partOfSpeech: 'determiner',
          meaning: { vi: '~ nào (+ danh từ)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Đồ vật thường ngày khác' },
      items: [
        {
          word: 'お{金|かね}',
          partOfSpeech: 'noun',

          meaning: { vi: 'tiền' }
        },
        {
          word: '{財|さい}{布|ふ}',
          partOfSpeech: 'noun',

          meaning: { vi: 'ví' }
        },
        {
          word: '{眼|め}{鏡|がね}',
          partOfSpeech: 'noun',

          meaning: { vi: 'kính mắt' }
        },
        {
          word: '{携|けい}{帯|たい}{電|でん}{話|わ}',
          partOfSpeech: 'noun',

          meaning: { vi: 'điện thoại di động' }
        },
        {
          word: 'ハンカチ',
          partOfSpeech: 'noun',
          meaning: { vi: 'handkerchief - khăn tay' }
        }
      ]
    }
  ]
};
