import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 2 (Things around you (これ/その/あの, の)). */
export const n5Lesson2: Lesson = {
  id: 'lesson-2',
  number: 2,
  title: 'Cái này là gì?',
  focus:
    'Chỉ và gọi tên đồ vật với これ/それ/あれ, この/その/あの và の, rồi trả lời bằng そうです / ちがいます.',
  vocab: [
    {
      word: 'これ',
      partOfSpeech: 'pronoun',
      meaning: 'cái này (gần tôi)'
    },
    {
      word: 'それ',
      partOfSpeech: 'pronoun',
      meaning: 'cái đó (gần bạn)'
    },
    {
      word: 'あれ',
      partOfSpeech: 'pronoun',
      meaning: 'cái kia (xa cả hai)'
    },
    {
      word: 'この',
      partOfSpeech: 'determiner',
      meaning: '~ này (+ danh từ)'
    },
    {
      word: 'その',
      partOfSpeech: 'determiner',
      meaning: '~ đó (+ danh từ)'
    },
    {
      word: 'あの',
      partOfSpeech: 'determiner',
      meaning: '~ kia (+ danh từ)'
    },
    {
      word: 'どれ',
      partOfSpeech: 'pronoun',
      meaning: 'cái nào (đứng một mình, chọn trong ba thứ trở lên)'
    },
    {
      word: 'どの',
      partOfSpeech: 'determiner',
      meaning: '~ nào (+ danh từ, chọn trong ba thứ trở lên, ví dụ: quyển sách nào)'
    },
    {
      word: '{本|ほん}',
      partOfSpeech: 'noun',

      meaning: 'sách'
    },
    {
      word: '{辞|じ}{書|しょ}',
      partOfSpeech: 'noun',

      meaning: 'từ điển'
    },
    {
      word: '{雑|ざっ}{誌|し}',
      partOfSpeech: 'noun',

      meaning: 'tạp chí'
    },
    {
      word: '{新|しん}{聞|ぶん}',
      partOfSpeech: 'noun',

      meaning: 'tờ báo'
    },
    {
      word: 'ノート',
      partOfSpeech: 'noun',
      meaning: 'notebook - vở (ghi bài)'
    },
    {
      word: '{名|めい}{刺|し}',
      partOfSpeech: 'noun',

      meaning: 'danh thiếp'
    },
    {
      word: '{手|て}{帳|ちょう}',
      partOfSpeech: 'noun',

      meaning: 'sổ tay (nhỏ, để ghi lịch hẹn, việc cần làm, ...)'
    },
    {
      word: 'カード',
      partOfSpeech: 'noun',
      meaning: 'card - thẻ (nói chung), thẻ tín dụng'
    },
    {
      word: 'テレホンカード',
      partOfSpeech: 'noun',
      meaning: 'telephone card - thẻ điện thoại'
    },
    {
      word: '{鉛|えん}{筆|ぴつ}',
      partOfSpeech: 'noun',

      meaning: 'bút chì'
    },
    {
      word: 'ボールペン',
      partOfSpeech: 'noun',
      meaning: 'ballpoint pen - bút bi'
    },
    {
      word: 'シャープペンシル',
      partOfSpeech: 'noun',
      meaning: 'sharp pencil - bút chì bấm'
    },
    {
      word: '{鍵|かぎ}',
      partOfSpeech: 'noun',

      meaning: 'chìa khóa'
    },
    {
      word: '{時|と}{計|けい}',
      partOfSpeech: 'noun',

      meaning: 'đồng hồ'
    },
    {
      word: '{傘|かさ}',
      partOfSpeech: 'noun',

      meaning: 'ô, dù'
    },
    {
      word: 'かばん',
      partOfSpeech: 'noun',
      meaning: 'cặp, túi xách'
    },
    { word: '{CD|シーディー}', partOfSpeech: 'noun', meaning: 'đĩa CD' },
    {
      word: 'テレビ',
      partOfSpeech: 'noun',
      meaning: 'television - tivi'
    },
    {
      word: 'ラジオ',
      partOfSpeech: 'noun',
      meaning: 'radio'
    },
    {
      word: 'カメラ',
      partOfSpeech: 'noun',
      meaning: 'camera - máy ảnh'
    },
    {
      word: 'テープ',
      partOfSpeech: 'noun',
      meaning: 'tape - băng cassette'
    },
    {
      word: 'テープレコーダー',
      partOfSpeech: 'noun',
      meaning: 'tape recorder - máy ghi âm'
    },
    {
      word: 'コンピューター',
      partOfSpeech: 'noun',
      meaning: 'computer - máy tính (nói chung)'
    },
    {
      word: '{車|くるま}',
      partOfSpeech: 'noun',

      meaning: 'xe hơi (cách nói thông dụng)'
    },
    {
      word: '{自|じ}{動|どう}{車|しゃ}',
      partOfSpeech: 'noun',

      meaning: 'ô tô, xe hơi (cách nói trang trọng)'
    },
    {
      word: '{机|つくえ}',
      partOfSpeech: 'noun',

      meaning: 'bàn học, bàn làm việc'
    },
    {
      word: '{椅|い}{子|す}',
      partOfSpeech: 'noun',

      meaning: 'ghế'
    },
    {
      word: 'チョコレート',
      partOfSpeech: 'noun',
      meaning: 'chocolate - sô cô la'
    },
    {
      word: 'コーヒー',
      partOfSpeech: 'noun',
      meaning: 'coffee - cà phê'
    },
    {
      word: 'お{土|み}{産|やげ}',
      partOfSpeech: 'noun',

      meaning: 'quà (mua khi đi xa về, hoặc mang khi đến thăm nhà)'
    },
    {
      word: '{日|に}{本|ほん}{語|ご}',
      partOfSpeech: 'noun',

      meaning: 'tiếng Nhật'
    },
    {
      word: '{英|えい}{語|ご}',
      partOfSpeech: 'noun',

      meaning: 'tiếng Anh'
    },
    {
      word: '{何|なん}',
      partOfSpeech: 'pronoun',

      meaning: 'gì, cái gì'
    },
    {
      word: 'そう',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'đúng vậy (như điều vừa nói)'
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaning: 'không phải, sai rồi; khác nhau'
    },
    {
      word: '〜{語|ご}',
      partOfSpeech: 'suffix',
      speech: 'ご',

      meaning: 'tiếng ~ (hậu tố)'
    }
  ],
  phrases: [
    {
      word: 'あのう、すみません。',
      partOfSpeech: 'expression',
      meaning: 'À, xin lỗi... (mở lời để hỏi hoặc nhờ)'
    },
    {
      word: 'これは{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: 'Cái này là gì?'
    },
    {
      word: 'そうですか。',
      partOfSpeech: 'expression',
      meaning: 'Vậy à. / Ra vậy.'
    },
    {
      word: 'どうもありがとうございます。',
      partOfSpeech: 'expression',
      meaning: 'Cảm ơn rất nhiều.'
    },
    {
      word: 'どうぞ。',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'expression',
      meaning: 'Mời bạn. / Xin mời. (nói khi mời ai làm gì, đưa đồ cho ai, ...)'
    },
    {
      word: 'えっ。',
      partOfSpeech: 'interjection',
      meaning: 'Hả? (khi nghe điều bất ngờ)'
    },
    {
      word: 'あ。',
      partOfSpeech: 'interjection',
      meaning: 'À! / Ồ! (vừa nhận ra điều gì)'
    },
    {
      word: 'これからお{世|せ}{話|わ}になります。',
      partOfSpeech: 'expression',
      meaning:
        'Từ nay mong được anh/chị giúp đỡ. (câu cố định, nói khi mới chuyển đến, mới vào làm, ...)'
    },
    {
      word: 'こちらこそ、どうぞよろしくお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning:
        'Tôi cũng rất mong được anh/chị giúp đỡ. (câu cố định, đáp lại どうぞよろしくおねがいします)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson2-1',
      title: 'Cái này là gì?',
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。これは{何|なん}ですか？',
          meaning: 'Xin lỗi, cho hỏi cái này là gì?'
        },
        {
          speakerId: 'maria',
          ja: 'それはノートです。',
          meaning: 'Đó là quyển vở.'
        },
        {
          speakerId: 'alex',
          ja: 'あれもノートですか？',
          meaning: 'Cái kia cũng là vở à?'
        },
        {
          speakerId: 'maria',
          ja: 'いいえ、{違|ちが}います。あれは{辞|じ}{書|しょ}です。',
          meaning: 'Không, không phải. Cái kia là từ điển.'
        },
        {
          speakerId: 'alex',
          ja: '{英|えい}{語|ご}の{辞|じ}{書|しょ}ですか、{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}ですか？',
          meaning: 'Từ điển tiếng Anh hay từ điển tiếng Nhật?'
        },
        {
          speakerId: 'maria',
          ja: '{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}です。',
          meaning: 'Từ điển tiếng Nhật.'
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。どうもありがとうございます。',
          meaning: 'Vậy à. Cảm ơn chị rất nhiều.'
        }
      ]
    },
    {
      id: 'conv-lesson2-2',
      title: 'Cái cặp và quyển sách',
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'このかばんはだれのですか？',
          meaning: 'Cái cặp này là của ai?'
        },
        {
          speakerId: 'maria',
          ja: 'そのかばんは{私|わたし}のです。',
          meaning: 'Cái cặp đó là của tôi.'
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。どうぞ。',
          meaning: 'Vậy à. Của chị đây.'
        },
        {
          speakerId: 'maria',
          ja: 'どうもありがとうございます。',
          meaning: 'Cảm ơn anh rất nhiều.'
        },
        {
          speakerId: 'alex',
          ja: 'その{本|ほん}は{何|なん}の{本|ほん}ですか？',
          meaning: 'Quyển sách đó là sách gì?'
        },
        {
          speakerId: 'maria',
          ja: 'これは{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
          meaning: 'Đây là sách tiếng Nhật.'
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。',
          meaning: 'Vậy à.'
        }
      ]
    },
    {
      id: 'conv-lesson2-3',
      title: 'Món quà',
      speakers: [
        { id: 'maria', name: 'マリア', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'maria',
          ja: 'あのう、アレックスさん。これはブラジルのチョコレートです。どうぞ。',
          meaning: 'Anh Alex ơi, đây là sô cô la Brazil. Anh nhận nhé.'
        },
        {
          speakerId: 'alex',
          ja: 'えっ、お{土|み}{産|やげ}ですか？',
          meaning: 'Hả, quà à?'
        },
        { speakerId: 'maria', ja: 'はい、そうです。', meaning: 'Vâng, đúng vậy.' },
        {
          speakerId: 'alex',
          ja: 'どうもありがとうございます。',
          meaning: 'Cảm ơn chị rất nhiều.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      flashcardSentences: [{ ja: 'それは{傘|かさ}です。', meaning: 'Đó là cái ô.' }],
      clozes: [
        {
          before: '',
          answer: 'これ',
          after: 'は{辞|じ}{書|しょ}です。',
          distractors: ['それ', 'あれ', 'この'],
          meaning: 'Đây là từ điển. (vật ở gần người nói)'
        },
        {
          before: '',
          answer: 'それ',
          after: 'は{私|わたし}の{傘|かさ}です。',
          distractors: ['これ', 'あれ', 'その'],
          meaning: 'Đó là ô của tôi. (vật ở gần người nghe)'
        },
        {
          before: '',
          answer: 'あれ',
          after: 'は{時|と}{計|けい}です。',
          distractors: ['これ', 'それ', 'あの'],
          meaning: 'Cái kia là đồng hồ. (vật ở xa cả hai người)'
        }
      ],
      title: 'これ / それ / あれ (cái này / cái đó / cái kia)',
      explanation:
        'これ = gần người nói, それ = gần người nghe, あれ = xa cả hai. Chúng đứng độc lập như "cái này/đó/kia".\nNhóm này dùng cho đồ vật. Khi giới thiệu người đang ở cạnh mình, nói こちらは ～さんです.',
      examples: [
        { ja: 'これは{辞|じ}{書|しょ}です。', meaning: 'Đây là từ điển.' },
        { ja: 'それは{新|しん}{聞|ぶん}です。', meaning: 'Đó là tờ báo.' },
        { ja: 'あれは{時|と}{計|けい}です。', meaning: 'Cái kia là đồng hồ.' }
      ]
    },
    {
      pattern: 'この / その / あの N',
      flashcardSentences: [
        {
          ja: 'その{時|と}{計|けい}は{私|わたし}のです。',
          meaning: 'Cái đồng hồ đó là của tôi.'
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'この',
          after: 'かばんは{私|わたし}のです。',
          distractors: ['その', 'あの', 'これ'],
          meaning: 'Cái cặp này là của tôi.'
        },
        {
          before: '',
          answer: 'その',
          after: '{時|と}{計|けい}は{日|に}{本|ほん}のです。',
          distractors: ['この', 'あの', 'それ'],
          meaning: 'Cái đồng hồ đó là hàng Nhật.'
        },
        {
          before: '',
          answer: 'あの',
          after: '{人|ひと}はだれですか？',
          distractors: ['この', 'その', 'あれ'],
          meaning: 'Người kia là ai?'
        }
      ],
      title: 'この / その / あの + danh từ',
      explanation:
        'Khác với これ/それ/あれ, nhóm này luôn đứng ngay trước danh từ: この{本|ほん} = "quyển sách này". Không nói これ{本|ほん}.\nKhoảng cách tính như これ, それ, あれ: この gần người nói, その gần người nghe, あの xa cả hai. Nhóm này dùng được cả cho người: あの{人|ひと} (người kia).\nHỏi "cái nào" trong ba thứ trở lên thì dùng どれ (đứng một mình, như これ) hoặc どの + danh từ (như この). Ví dụ: リンさんの {傘|かさ}は どれですか (Ô của chị Lin là cái nào?).',

      examples: [
        { ja: 'このかばんは{私|わたし}のです。', meaning: 'Cái cặp này là của tôi.' },
        {
          ja: 'その{時|と}{計|けい}は{日|に}{本|ほん}のです。',
          meaning: 'Cái đồng hồ đó là hàng Nhật.'
        },
        { ja: 'あの{人|ひと}はだれですか？', meaning: 'Người kia là ai?' }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'これは{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
          meaning: 'Đây là sách tiếng Nhật.'
        }
      ],
      clozes: [
        {
          before: 'これは{私|わたし}',
          answer: 'の',
          after: '{本|ほん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: 'Đây là sách của tôi.'
        },
        {
          before: 'それは{日|に}{本|ほん}{語|ご}',
          answer: 'の',
          after: '{雑|ざっ}{誌|し}です。',
          distractors: ['は', 'も', 'と'],
          meaning: 'Đó là tạp chí tiếng Nhật.'
        },
        {
          before: 'あれは',
          answer: 'だれの',
          after: '{傘|かさ}ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}の'],
          meaning: 'Kia là ô của ai?'
        }
      ],
      title: 'の (sở hữu / nội dung / xuất xứ)',
      explanation:
        'の nối hai danh từ. Thứ tự ngược với tiếng Việt: từ bổ nghĩa đứng trước, danh từ chính đứng sau.\n- Sở hữu: {私|わたし}の {本|ほん} (sách của tôi).\n- Nội dung, loại: {日|に}{本|ほん}{語|ご}の {本|ほん} (sách tiếng Nhật).\n- Xuất xứ: {日|に}{本|ほん}の {時|と}{計|けい} (đồng hồ Nhật).\nKhi đã rõ đang nói về vật gì, の có thể thay cho danh từ chỉ vật đó: {山|やま}{田|だ}さんのです = "của anh Yamada". Chỉ nói vậy khi thứ được sở hữu là đồ vật, không phải người: không nói ミラーさんは IMCのです để chỉ nhân viên của IMC. Lúc đó phải nói đủ: ミラーさんは IMCの {社|しゃ}{員|いん}です.\nPhủ định: {私|わたし}のじゃありません (không phải của tôi).',

      examples: [
        { ja: 'これは{私|わたし}の{本|ほん}です。', meaning: 'Đây là sách của tôi.' },
        {
          ja: 'それは{日|に}{本|ほん}{語|ご}の{雑|ざっ}{誌|し}です。',
          meaning: 'Đó là tạp chí tiếng Nhật.'
        },
        {
          ja: 'これは{日|に}{本|ほん}の{時|と}{計|けい}です。',
          meaning: 'Đây là đồng hồ Nhật.'
        }
      ],
      answers: {
        explanation:
          'Hỏi chủ sở hữu thì dùng だれの (của ai). Hỏi nội dung hay loại thì dùng {何|なん}の (gì, về cái gì).',
        examples: [
          {
            ja: 'あれはだれの{傘|かさ}ですか？',
            meaning: 'Kia là ô của ai?',

            dialogueGroup: 'qa-2-3-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{山|やま}{田|だ}さんのです。',
            meaning: 'Của anh Yamada.',

            dialogueGroup: 'qa-2-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'それは{何|なん}の{雑|ざっ}{誌|し}ですか？',
            meaning: 'Đó là tạp chí gì?',

            dialogueGroup: 'qa-2-3-2',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'これは{車|くるま}の{雑|ざっ}{誌|し}です。',
            meaning: 'Đây là tạp chí về xe hơi.',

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
          meaning: 'Đó là cái chìa khóa. (trả lời câu "Cái này là gì?")'
        },
        { ja: 'あれは{何|なん}ですか？', meaning: 'Cái kia là gì?' }
      ],

      clozes: [
        {
          before: 'これは',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}{歳|さい}'],
          meaning: 'Cái này là gì?'
        },
        {
          before: 'あれは',
          answer: '{何|なん}',
          after: 'の{雑|ざっ}{誌|し}ですか？',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: 'Cái kia là tạp chí gì?'
        },
        {
          before: 'お{名|な}{前|まえ}は',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', 'おいくつ'],
          meaning: 'Bạn tên là gì?'
        }
      ],
      title: 'Hỏi "là cái gì?" với {何|なん}',

      explanation:
        '{何|なん} (なん) nghĩa là "gì, cái gì". Đặt vào vị trí danh từ chưa biết để hỏi đó là gì.',

      examples: [],
      answers: {
        explanation:
          'Trả lời bằng tên của vật đó: ～です. Chọn từ theo vị trí của chính mình nên thường phải đổi: hỏi これ thì đáp それ, hỏi それ thì đáp これ, hỏi あれ thì vẫn đáp あれ. Nếu vật ở gần cả hai người thì cả hai cùng dùng これ. この, その, あの cũng đổi như vậy.',
        examples: [
          {
            ja: 'これは{何|なん}ですか？',
            meaning: 'Cái này là gì?',

            dialogueGroup: 'qa-2-4-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'それは{手|て}{帳|ちょう}です。',
            meaning: 'Đó là sổ tay.',

            dialogueGroup: 'qa-2-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'それは{何|なん}ですか？',
            meaning: 'Cái đó là gì?',

            dialogueGroup: 'qa-2-4-2',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'これは{鍵|かぎ}です。',
            meaning: 'Đây là chìa khóa.',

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
          meaning: 'Đây là chìa khóa của chị Lin phải không?'
        },
        {
          ja: 'はい、そうです。',
          meaning: 'Vâng, đúng vậy. (trả lời câu "Đây là chìa khóa của chị Lin phải không?")'
        },
        {
          ja: 'いいえ、{違|ちが}います。',
          meaning: 'Không, không phải. (trả lời câu "Đây là chìa khóa của chị Lin phải không?")'
        }
      ],

      clozes: [
        {
          before: '「それは{辞|じ}{書|しょ}ですか？」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'じゃありません'],
          meaning: 'Đó là từ điển phải không? - Vâng, đúng vậy.'
        },
        {
          before: '「これはシャープペンシルですか？」「いいえ、',
          answer: '{違|ちが}います',
          after: '。ボールペンです。」',
          distractors: ['そうです', 'そうですか', 'じゃありません'],
          meaning: 'Đây là bút chì bấm phải không? - Không, không phải. Là bút bi.'
        },
        {
          before: '「これはリンさんの{鍵|かぎ}ですか？」「はい、',
          answer: 'そうです',
          after: '。」',
          distractors: ['{違|ちが}います', 'そうですか', 'じゃありません'],
          meaning: 'Đây là chìa khóa của chị Lin phải không? - Vâng, đúng vậy.'
        }
      ],
      title: 'Trả lời câu hỏi có/không về danh từ',
      explanation:
        'Với câu hỏi có/không về danh từ, nếu đúng thì trả lời はい、そうです. Nếu sai thì nói {違|ちが}います hoặc nói luôn câu trả lời đúng. そうではありません cùng nghĩa nhưng ít dùng, nghe hiểu là đủ.',

      examples: [],
      answers: {
        examples: [
          {
            ja: 'それは{辞|じ}{書|しょ}ですか？',
            meaning: 'Đó là từ điển phải không?',

            dialogueGroup: 'qa-2-5-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'はい、そうです。',
            meaning: 'Vâng, đúng vậy.',
            dialogueGroup: 'qa-2-5-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'これはシャープペンシルですか？',
            meaning: 'Đây là bút chì bấm phải không?',
            dialogueGroup: 'qa-2-5-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'いいえ、{違|ちが}います。ボールペンです。',
            meaning: 'Không, không phải. Là bút bi.',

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
          meaning: 'Đó là bút bi hay bút chì bấm?'
        },
        {
          ja: 'ボールペンです。',
          meaning: 'Là bút bi. (trả lời câu "Đó là bút bi hay bút chì bấm?")'
        }
      ],
      clozes: [
        {
          before: 'これは{本|ほん}です',
          answer: 'か',
          after: '、{雑|ざっ}{誌|し}ですか？',
          distractors: ['は', 'も', 'の'],
          meaning: 'Đây là sách hay tạp chí?'
        },
        {
          before: 'それはボールペンです',
          answer: 'か',
          after: '、シャープペンシルですか？',
          distractors: ['は', 'も', 'の'],
          meaning: 'Đó là bút bi hay bút chì bấm?'
        },
        {
          before: 'あの{人|ひと}は{先|せん}{生|せい}です',
          answer: 'か',
          after: '、{学|がく}{生|せい}ですか？',
          distractors: ['は', 'も', 'の'],
          meaning: 'Người kia là giáo viên hay sinh viên?'
        }
      ],
      title: 'Chọn một trong các phương án',
      explanation: 'Đặt hai hay nhiều câu hỏi có か liền nhau để người nghe chọn một.',
      examples: [],
      answers: {
        explanation: 'Trả lời bằng phương án đã chọn, không dùng はい hay いいえ.',
        examples: [
          {
            ja: 'これは{本|ほん}ですか、{雑|ざっ}{誌|し}ですか？',
            meaning: 'Đây là sách hay tạp chí?',

            dialogueGroup: 'qa-2-6-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: '{本|ほん}です。',
            meaning: 'Là sách.',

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
          meaning: 'Sô cô la này là quà.'
        }
      ],
      clozes: [
        {
          before: 'これは',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: 'Đây là quà.'
        },
        {
          before: '',
          answer: 'お',
          after: '{名|な}{前|まえ}は{何|なん}ですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: 'Bạn tên là gì?'
        },
        {
          before: 'これは{山|やま}{田|だ}さんの',
          answer: 'お',
          after: '{土|み}{産|やげ}です。',
          distractors: ['ご', 'の', 'も'],
          meaning: 'Đây là quà của anh Yamada.'
        }
      ],
      title: 'Tiền tố lịch sự お',
      explanation:
        'お đứng trước danh từ để lịch sự hơn, như お{名|な}{前|まえ} (tên của bạn). Không phải danh từ nào cũng thêm được (không nói おかばん, おテレビ), nên hãy học theo từng từ. Có từ thường được nói kèm お, như お{土|み}{産|やげ}.',

      examples: [{ ja: 'これはお{土|み}{産|やげ}です。', meaning: 'Đây là quà.' }]
    },
    {
      pattern: 'そうですか',
      flashcardSentences: [
        { ja: 'あ、そうですか。', meaning: 'À, vậy à. (vừa nghe được thông tin mới)' }
      ],
      clozes: [
        {
          before: '「この{傘|かさ}は{山|やま}{田|だ}さんのです。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: 'Cái ô này là của anh Yamada. - Vậy à.'
        },
        {
          before: '「あの{人|ひと}は{先|せん}{生|せい}じゃありません。{学|がく}{生|せい}です。」「',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: 'Người kia không phải là giáo viên. Là sinh viên. - Vậy à.'
        },
        {
          before: '「これは{日|に}{本|ほん}のチョコレートです。」「あ、',
          answer: 'そうですか',
          after: '。」',
          distractors: ['そうです', '{違|ちが}います', 'じゃありません'],
          meaning: 'Đây là sô cô la Nhật. - À, vậy à.'
        }
      ],
      title: 'Đáp lại khi nghe thông tin mới',
      explanation:
        'そうですか cho biết mình vừa nghe được thông tin mới và đã hiểu. Đọc xuống giọng, khác với câu hỏi có か.',
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この{傘|かさ}はリンさんのですか？',
            meaning: 'Cái ô này là của chị Lin phải không?',

            dialogueGroup: 'qa-2-8-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{違|ちが}います。{山|やま}{田|だ}さんのです。',
            meaning: 'Không, không phải. Của anh Yamada.',

            dialogueGroup: 'qa-2-8-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'そうですか。',
            meaning: 'Vậy à.',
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
      title: 'Chào hỏi',
      rows: [
        {
          ja: 'はじめまして。',
          meaning: 'Rất vui được gặp bạn. Dùng khi lần đầu gặp ai đó.',
          note: 'Trong công việc, khi lần đầu gặp nhau người Nhật thường trao đổi danh thiếp.'
        },
        {
          ja: 'どうぞよろしくお{願|ねが}いします。',
          meaning: 'Rất mong được giúp đỡ. Xin được giúp đỡ.',
          note: 'Khi chuyển nhà, người Nhật thường sang chào hàng xóm và mang quà nhỏ như khăn tắm, xà phòng, bánh kẹo, v.v.'
        }
      ]
    }
  ]
};
