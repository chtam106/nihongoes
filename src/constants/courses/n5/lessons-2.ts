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
      word: 'どれ',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái nào (đứng một mình, chọn trong ba thứ trở lên)' }
    },
    {
      word: 'どの',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ nào (+ danh từ, chọn trong ba thứ trở lên, ví dụ: quyển sách nào)' }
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
      meaning: { vi: 'card - thẻ (nói chung), thẻ tín dụng' }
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
    { word: '{CD|シーディー}', partOfSpeech: 'noun', meaning: { vi: 'đĩa CD' } },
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
      meaning: { vi: 'tape - băng cassette' }
    },
    {
      word: 'テープレコーダー',
      partOfSpeech: 'noun',
      meaning: { vi: 'tape recorder - máy ghi âm' }
    },
    {
      word: 'コンピューター',
      partOfSpeech: 'noun',
      meaning: { vi: 'computer - máy tính (nói chung)' }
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
      meaning: { vi: 'chocolate - sô cô la' }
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

      meaning: { vi: 'gì, cái gì' }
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
      meaning: { vi: 'không phải, sai rồi; khác nhau' }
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
      meaning: { vi: 'À, xin lỗi... (mở lời để hỏi hoặc nhờ)' }
    },
    {
      word: 'これは{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cái này là gì?' }
    },
    {
      word: 'そうですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Vậy à. / Ra vậy.' }
    },
    {
      word: 'どうもありがとうございます。',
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
      meaning: { vi: 'Hả? (khi nghe điều bất ngờ)' }
    },
    {
      word: 'あ。',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Ồ! (vừa nhận ra điều gì)' }
    },
    {
      word: 'これからお{世|せ}{話|わ}になります。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Từ nay mong được anh/chị giúp đỡ. (câu cố định, nói khi mới chuyển đến, mới vào làm)'
      }
    },
    {
      word: 'こちらこそ、どうぞよろしくお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi cũng rất mong được anh/chị giúp đỡ. (câu cố định, đáp lại どうぞよろしくおねがいします)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson2-1',
      title: { vi: 'Cái này là gì?' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。これは{何|なん}ですか？',
          meaning: { vi: 'Xin lỗi. Cái này là gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'それはノートです。',
          meaning: { vi: 'Đó là quyển vở.' }
        },
        {
          speakerId: 'alex',
          ja: 'あれもノートですか？',
          meaning: { vi: 'Cái kia cũng là vở à?' }
        },
        {
          speakerId: 'maria',
          ja: 'いいえ、{違|ちが}います。あれは{辞|じ}{書|しょ}です。',
          meaning: { vi: 'Không, không phải. Cái kia là từ điển.' }
        },
        {
          speakerId: 'alex',
          ja: '{英|えい}{語|ご}の{辞|じ}{書|しょ}ですか、{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}ですか？',
          meaning: { vi: 'Từ điển tiếng Anh hay từ điển tiếng Nhật?' }
        },
        {
          speakerId: 'maria',
          ja: '{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}です。',
          meaning: { vi: 'Từ điển tiếng Nhật.' }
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
          ja: 'このかばんはだれのですか？',
          meaning: { vi: 'Cái cặp này là của ai?' }
        },
        {
          speakerId: 'maria',
          ja: 'そのかばんは{私|わたし}のです。',
          meaning: { vi: 'Cái cặp đó là của tôi.' }
        },
        {
          speakerId: 'alex',
          ja: 'それは{何|なん}の{本|ほん}ですか？',
          meaning: { vi: 'Đó là sách gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'これは{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
          meaning: { vi: 'Đây là sách tiếng Nhật.' }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。',
          meaning: { vi: 'Vậy à.' }
        }
      ]
    },
    {
      id: 'conv-lesson2-3',
      title: { vi: 'Món quà' },
      speakers: [
        { id: 'maria', name: 'マリア', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'maria',
          ja: 'あのう、アレックスさん。これは{日|に}{本|ほん}のチョコレートです。どうぞ。',
          meaning: { vi: 'À, anh Alex. Đây là sô cô la Nhật. Mời anh.' }
        },
        {
          speakerId: 'alex',
          ja: 'えっ、お{土|み}{産|やげ}ですか？',
          meaning: { vi: 'Hả, quà à?' }
        },
        { speakerId: 'maria', ja: 'はい、そうです。', meaning: { vi: 'Vâng, đúng vậy.' } },
        {
          speakerId: 'alex',
          ja: 'どうもありがとうございます。',
          meaning: { vi: 'Cảm ơn chị rất nhiều.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      flashcardSentences: [{ ja: 'それは{傘|かさ}です。', meaning: { vi: 'Đó là cái ô.' } }],
      clozes: [
        {
          before: '',
          answer: 'これ',
          after: 'は{辞|じ}{書|しょ}です。',
          distractors: ['それ', 'あれ', 'この'],
          meaning: { vi: 'Đây là từ điển. (vật ở gần người nói)' }
        },
        {
          before: '',
          answer: 'それ',
          after: 'は{私|わたし}の{傘|かさ}です。',
          distractors: ['これ', 'あれ', 'その'],
          meaning: { vi: 'Cái đó là ô của tôi. (vật ở gần người nghe)' }
        },
        {
          before: '',
          answer: 'あれ',
          after: 'は{時|と}{計|けい}です。',
          distractors: ['これ', 'それ', 'あの'],
          meaning: { vi: 'Cái kia là đồng hồ. (vật ở xa cả hai người)' }
        }
      ],
      title: { vi: 'これ / それ / あれ (cái này / cái đó / cái kia)' },
      explanation: {
        vi: 'これ = gần người nói, それ = gần người nghe, あれ = xa cả hai. Chúng đứng độc lập như "cái này/đó/kia".\nNhóm này dùng cho đồ vật. Khi giới thiệu người đang ở cạnh mình, nói こちらは ～さんです.'
      },
      examples: [
        { ja: 'これは{辞|じ}{書|しょ}です。', meaning: { vi: 'Đây là từ điển.' } },
        { ja: 'それは{新|しん}{聞|ぶん}です。', meaning: { vi: 'Cái đó là tờ báo.' } },
        { ja: 'あれは{時|と}{計|けい}です。', meaning: { vi: 'Cái kia là đồng hồ.' } }
      ]
    },
    {
      pattern: 'この / その / あの N',
      flashcardSentences: [
        {
          ja: 'その{時|と}{計|けい}は{私|わたし}のです。',
          meaning: { vi: 'Cái đồng hồ đó là của tôi.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'この',
          after: 'かばんは{私|わたし}のです。',
          distractors: ['その', 'あの', 'これ'],
          meaning: { vi: 'Cái cặp này là của tôi.' }
        },
        {
          before: '',
          answer: 'その',
          after: '{時|と}{計|けい}は{日|に}{本|ほん}のです。',
          distractors: ['この', 'あの', 'それ'],
          meaning: { vi: 'Cái đồng hồ đó là hàng Nhật.' }
        },
        {
          before: '',
          answer: 'あの',
          after: '{人|ひと}はだれですか？',
          distractors: ['この', 'その', 'あれ'],
          meaning: { vi: 'Người kia là ai?' }
        }
      ],
      title: { vi: 'この / その / あの + danh từ' },
      explanation: {
        vi: 'Khác với これ/それ/あれ, nhóm này luôn đứng ngay trước danh từ: この{本|ほん} = "quyển sách này". Không nói これ{本|ほん}.\nKhoảng cách tính như これ, それ, あれ: この gần người nói, その gần người nghe, あの xa cả hai. Nhóm này dùng được cả cho người: あの{人|ひと} (người kia).\nHỏi "cái nào" trong ba thứ trở lên thì dùng どれ (đứng một mình, như これ) hoặc どの + danh từ (như この). Ví dụ: リンさんの {傘|かさ}は どれですか (Ô của chị Lin là cái nào?).'
      },

      examples: [
        { ja: 'このかばんは{私|わたし}のです。', meaning: { vi: 'Cái cặp này là của tôi.' } },
        {
          ja: 'その{時|と}{計|けい}は{日|に}{本|ほん}のです。',
          meaning: { vi: 'Cái đồng hồ đó là hàng Nhật.' }
        },
        { ja: 'あの{人|ひと}はだれですか？', meaning: { vi: 'Người kia là ai?' } }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'これは{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
          meaning: { vi: 'Đây là sách tiếng Nhật.' }
        }
      ],
      clozes: [
        {
          before: 'これは{私|わたし}',
          answer: 'の',
          after: '{本|ほん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Đây là sách của tôi.' }
        },
        {
          before: 'それは{日|に}{本|ほん}{語|ご}',
          answer: 'の',
          after: '{雑|ざっ}{誌|し}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Cái đó là tạp chí tiếng Nhật.' }
        },
        {
          before: 'あれはだれ',
          answer: 'の',
          after: '{傘|かさ}ですか？',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Kia là ô của ai?' }
        }
      ],
      title: { vi: 'の (sở hữu / nội dung / xuất xứ)' },
      explanation: {
        vi: 'の nối hai danh từ. Thứ tự ngược với tiếng Việt: từ bổ nghĩa đứng trước, danh từ chính đứng sau.\n- Sở hữu: {私|わたし}の {本|ほん} (sách của tôi).\n- Nội dung, loại: {日|に}{本|ほん}{語|ご}の {本|ほん} (sách tiếng Nhật).\n- Xuất xứ: {日|に}{本|ほん}の {時|と}{計|けい} (đồng hồ Nhật).\nKhi đã rõ đang nói về vật gì, の có thể thay cho danh từ chỉ vật đó: {山|やま}{田|だ}さんのです = "của anh Yamada". Chỉ nói vậy khi thứ được sở hữu là đồ vật, không phải người: không nói ミラーさんは IMCのです để chỉ nhân viên của IMC. Lúc đó phải nói đủ: ミラーさんは IMCの {社|しゃ}{員|いん}です.\nPhủ định: {私|わたし}のじゃありません (không phải của tôi).'
      },

      examples: [
        { ja: 'これは{私|わたし}の{本|ほん}です。', meaning: { vi: 'Đây là sách của tôi.' } },
        {
          ja: 'それは{日|に}{本|ほん}{語|ご}の{雑|ざっ}{誌|し}です。',
          meaning: { vi: 'Cái đó là tạp chí tiếng Nhật.' }
        },
        {
          ja: 'これは{日|に}{本|ほん}の{時|と}{計|けい}です。',
          meaning: { vi: 'Đây là đồng hồ Nhật.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi chủ sở hữu thì dùng だれの (của ai). Hỏi nội dung hay loại thì dùng {何|なん}の (gì, về cái gì).'
        },
        examples: [
          {
            ja: 'あれはだれの{傘|かさ}ですか？',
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
            ja: 'それは{何|なん}の{雑|ざっ}{誌|し}ですか？',
            meaning: { vi: 'Đó là tạp chí gì?' },

            dialogueGroup: 'qa-2-3-2',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'これは{車|くるま}の{雑|ざっ}{誌|し}です。',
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
          ja: 'それは{鍵|かぎ}です。',
          meaning: { vi: 'Đó là cái chìa khóa. (trả lời câu "Cái này là gì?")' }
        },
        { ja: 'あれは{何|なん}ですか？', meaning: { vi: 'Cái kia là gì?' } }
      ],

      clozes: [
        {
          before: 'これは',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}{歳|さい}'],
          meaning: { vi: 'Cái này là gì?' }
        },
        {
          before: 'あれは',
          answer: '{何|なん}',
          after: 'の{雑|ざっ}{誌|し}ですか？',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: { vi: 'Cái kia là tạp chí gì?' }
        },
        {
          before: 'お{名|な}{前|まえ}は',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: { vi: 'Bạn tên là gì?' }
        }
      ],
      title: { vi: 'Hỏi "là cái gì?" với {何|なん}' },

      explanation: {
        vi: '{何|なん} (なん) nghĩa là "gì, cái gì". Đặt vào vị trí danh từ chưa biết để hỏi đó là gì.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng tên của vật đó: ～です. Chọn từ theo vị trí của chính mình nên thường phải đổi: hỏi これ thì đáp それ, hỏi それ thì đáp これ, hỏi あれ thì vẫn đáp あれ. Nếu vật ở gần cả hai người thì cả hai cùng dùng これ. この, その, あの cũng đổi như vậy.'
        },
        examples: [
          {
            ja: 'これは{何|なん}ですか？',
            meaning: { vi: 'Cái này là gì?' },

            dialogueGroup: 'qa-2-4-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'それは{手|て}{帳|ちょう}です。',
            meaning: { vi: 'Đó là sổ tay.' },

            dialogueGroup: 'qa-2-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'それは{何|なん}ですか？',
            meaning: { vi: 'Đó là cái gì?' },

            dialogueGroup: 'qa-2-4-2',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'これは{鍵|かぎ}です。',
            meaning: { vi: 'Đây là chìa khóa.' },

            dialogueGroup: 'qa-2-4-2',
            speaker: { name: 'アレックス', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'はい、そうです / いいえ、{違|ちが}います',
      flashcardSentences: [
        {
          ja: 'これはリンさんの{鍵|かぎ}ですか？',
          meaning: { vi: 'Đây có phải là chìa khóa của chị Lin không?' }
        },
        {
          ja: 'はい、そうです。',
          meaning: {
            vi: 'Vâng, đúng vậy. (trả lời câu "Đây có phải là chìa khóa của chị Lin không?")'
          }
        },
        {
          ja: 'いいえ、{違|ちが}います。',
          meaning: {
            vi: 'Không, không phải. (trả lời câu "Đây có phải là chìa khóa của chị Lin không?")'
          }
        }
      ],

      clozes: [
        {
          before: '「それは{辞|じ}{書|しょ}ですか？」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'じゃありません'],
          meaning: { vi: 'Đó là từ điển phải không? - Vâng, đúng vậy.' }
        },
        {
          before: '「これはシャープペンシルですか？」「いいえ、',
          answer: '{違|ちが}います',
          after: '。ボールペンです。」',
          distractors: ['そうです', 'そうですか', 'じゃありません'],
          meaning: { vi: 'Đây là bút chì bấm phải không? - Không, không phải. Là bút bi.' }
        },
        {
          before: '「これはリンさんの{鍵|かぎ}ですか？」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'じゃありません'],
          meaning: { vi: 'Đây là chìa khóa của chị Lin phải không? - Vâng, đúng vậy.' }
        }
      ],
      title: { vi: 'Trả lời câu hỏi có/không về danh từ' },
      explanation: {
        vi: 'Với câu hỏi có/không về danh từ, nếu đúng thì trả lời はい、そうです. Nếu sai thì nói {違|ちが}います hoặc nói luôn câu trả lời đúng. そうではありません cùng nghĩa nhưng ít dùng, nghe hiểu là đủ.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'それは{辞|じ}{書|しょ}ですか？',
            meaning: { vi: 'Đó là từ điển phải không?' },

            dialogueGroup: 'qa-2-5-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'はい、そうです。',
            meaning: { vi: 'Vâng, đúng vậy.' },
            dialogueGroup: 'qa-2-5-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'これはシャープペンシルですか？',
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
          ja: 'それはボールペンですか、シャープペンシルですか？',
          meaning: { vi: 'Đó là bút bi hay bút chì bấm?' }
        },
        {
          ja: 'ボールペンです。',
          meaning: { vi: 'Là bút bi. (trả lời câu "Đó là bút bi hay bút chì bấm?")' }
        }
      ],
      clozes: [
        {
          before: 'これは{本|ほん}です',
          answer: 'か',
          after: '、{雑|ざっ}{誌|し}ですか？',
          distractors: ['は', 'も', 'の'],
          meaning: { vi: 'Đây là sách hay tạp chí?' }
        },
        {
          before: 'それはボールペンです',
          answer: 'か',
          after: '、シャープペンシルですか？',
          distractors: ['は', 'も', 'の'],
          meaning: { vi: 'Đó là bút bi hay bút chì bấm?' }
        },
        {
          before: 'あの{人|ひと}は{先|せん}{生|せい}です',
          answer: 'か',
          after: '、{学|がく}{生|せい}ですか？',
          distractors: ['は', 'も', 'の'],
          meaning: { vi: 'Người kia là giáo viên hay sinh viên?' }
        }
      ],
      title: { vi: 'Chọn một trong các phương án' },
      explanation: { vi: 'Đặt hai hay nhiều câu hỏi có か liền nhau để người nghe chọn một.' },
      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng phương án đã chọn, không dùng はい hay いいえ.' },
        examples: [
          {
            ja: 'これは{本|ほん}ですか、{雑|ざっ}{誌|し}ですか？',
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
        ]
      }
    },
    {
      pattern: 'お～',
      flashcardSentences: [
        {
          ja: 'このチョコレートはお{土|み}{産|やげ}です。',
          meaning: { vi: 'Sô cô la này là quà.' }
        }
      ],
      clozes: [
        {
          before: 'これは',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Đây là quà.' }
        },
        {
          before: '',
          answer: 'お',
          after: '{名|な}{前|まえ}は{何|なん}ですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Bạn tên là gì?' }
        },
        {
          before: 'これは{山|やま}{田|だ}さんの',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Đây là quà của anh Yamada.' }
        }
      ],
      title: { vi: 'Tiền tố lịch sự お' },
      explanation: {
        vi: 'お đứng trước danh từ để lịch sự hơn, như お{名|な}{前|まえ} (tên của bạn). Không phải danh từ nào cũng thêm được (không nói おかばん, おテレビ), nên hãy học theo từng từ. Có từ thường được nói kèm お, như お{土|み}{産|やげ}.'
      },

      examples: [{ ja: 'これはお{土|み}{産|やげ}です。', meaning: { vi: 'Đây là quà.' } }]
    },
    {
      pattern: 'そうですか',
      flashcardSentences: [
        { ja: 'あ、そうですか。', meaning: { vi: 'À, vậy à. (vừa nghe được thông tin mới)' } }
      ],
      clozes: [
        {
          before: '「この{傘|かさ}は{山|やま}{田|だ}さんのです。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: { vi: 'Cái ô này là của anh Yamada. - Vậy à.' }
        },
        {
          before: '「あの{人|ひと}は{先|せん}{生|せい}じゃありません。{学|がく}{生|せい}です。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: { vi: 'Người kia không phải là giáo viên. Là sinh viên. - Vậy à.' }
        },
        {
          before: '「これは{日|に}{本|ほん}のチョコレートです。」「あ、',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: { vi: 'Đây là sô cô la Nhật. - À, vậy à.' }
        }
      ],
      title: { vi: 'Đáp lại khi nghe thông tin mới' },
      explanation: {
        vi: 'そうですか cho biết mình vừa nghe được thông tin mới và đã hiểu. Đọc xuống giọng, khác với câu hỏi có か.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この{傘|かさ}はリンさんのですか？',
            meaning: { vi: 'Cái ô này là của chị Lin phải không?' },

            dialogueGroup: 'qa-2-8-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{違|ちが}います。{山|やま}{田|だ}さんのです。',
            meaning: { vi: 'Không, không phải. Của anh Yamada.' },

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
  reference: [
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
          ja: 'どうぞよろしくお{願|ねが}いします。',
          meaning: { vi: 'Rất mong được giúp đỡ. Xin được giúp đỡ.' },
          note: {
            vi: 'Khi chuyển nhà, người Nhật thường sang chào hàng xóm và mang quà nhỏ như khăn tắm, xà phòng, bánh kẹo, v.v.'
          }
        }
      ]
    }
  ]
};
