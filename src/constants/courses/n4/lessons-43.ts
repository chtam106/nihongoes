import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 43 (V/Adj そう, V-te kimasu, V-te kuremasen ka). */
export const n4Lesson43: Lesson = {
  id: 'lesson-43',
  number: 43,
  title: { vi: 'Trời có vẻ sắp mưa rồi' },
  focus: {
    vi: 'Mô tả sắp xảy ra hoặc vẻ ngoài với 〜そうです, nói đi làm việc gì rồi về với V-te 来ます, và nhờ vừa phải với V-te くれませんか.'
  },
  vocab: [
    {
      word: '{増|ふ}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tăng [xuất khẩu ~]' }
    },
    {
      word: '{減|へ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'giảm [xuất khẩu ~]' }
    },
    {
      word: '{上|あ}がります',
      partOfSpeech: 'verb',
      meaning: { vi: 'tăng [giá cả ~]' }
    },
    {
      word: '{下|さ}がります',
      partOfSpeech: 'verb',
      meaning: { vi: 'giảm [giá cả ~]' }
    },
    {
      word: '{切|き}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bị đứt [sợi dây ~]' }
    },
    {
      word: 'とれます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bị tuột [cúc áo ~]' }
    },
    {
      word: '{落|お}ちます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bị rơi [hành lý ~]' }
    },
    {
      word: 'なくなります',
      partOfSpeech: 'verb',
      meaning: { vi: 'hết [xăng ~]' }
    },
    {
      word: '{変|へん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'lạ, kỳ quặc' }
    },
    {
      word: '{幸|しあわ}せ [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'hạnh phúc' }
    },
    {
      word: '{楽|らく} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nhàn, nhàn nhã' }
    },
    {
      word: 'うまい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'ngon, giỏi' }
    },
    {
      word: 'まずい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'dở, tệ' }
    },
    {
      word: 'つまらない',
      partOfSpeech: 'adjective',
      meaning: { vi: 'chán, không hay' }
    },
    {
      word: '{優|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'hiền lành, tốt bụng' }
    },
    {
      word: 'ガソリン',
      partOfSpeech: 'noun',
      meaning: { vi: 'gasoline - xăng' }
    },
    {
      word: '{火|ひ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lửa' }
    },
    {
      word: 'パンフレット',
      partOfSpeech: 'noun',
      meaning: { vi: 'pamphlet - tờ rơi quảng cáo' }
    },
    {
      word: '{今|いま}にも',
      partOfSpeech: 'adverb',
      meaning: { vi: 'bất kỳ lúc nào (ngay trước khi biến đổi xảy ra)' }
    },
    {
      word: 'わあ',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Ôi!' }
    },
    {
      word: 'ばら',
      partOfSpeech: 'noun',
      meaning: { vi: 'hoa hồng' }
    },
    {
      word: 'ドライブ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'drive - lái xe ô tô (theo sở thích)' }
    },
    {
      word: '{理|り}{由|ゆう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lý do' }
    },
    {
      word: '{謝|あやま}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'xin lỗi' }
    },
    {
      word: '{知|し}り{合|あ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'quen biết' }
    }
  ],
  phrases: [
    {
      word: '{今|いま}にも {雨|あめ}が {降|ふ}りそうです。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Trời có vẻ sắp mưa đến nơi rồi.' }
    },
    {
      word: 'ちょっと {切|きっ}{符|ぷ}を {買|か}って {来|き}ます。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi đi mua vé một chút.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson43-hans',
      title: { vi: 'Hàng ngày có vẻ vui lắm' },
      speakers: [
        { id: 'hayashi', name: '林', gender: 'female' },
        { id: 'schmidt', name: 'シュミット', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'hayashi',
          ja: 'この {写|しゃ}{真|しん}は だれですか。',
          meaning: { vi: 'Đây là ảnh của ai thế?' }
        },
        {
          speakerId: 'schmidt',
          ja: 'ハンスです。うちの {子|こ}どもです。この {写|しゃ}{真|しん}は {体|たい}{育|いく}の {大|たい}{会|かい}の ときです。',
          meaning: { vi: 'Là Hans, con trai tôi đấy. Tấm ảnh này chụp trong hội thi thể thao.' }
        },
        {
          speakerId: 'hayashi',
          ja: '{元|げん}{気|き}そうですね。',
          meaning: { vi: 'Trông cậu bé khỏe mạnh nhỉ.' }
        },
        {
          speakerId: 'schmidt',
          ja: 'ええ。ハンスは {速|はや}く {走|はし}ります。{日|に}{本|ほん}の {小|しょう}{学|がっ}{校|こう}にも {慣|な}れて、{友|とも}{達|だち}も できて、{毎|まい}{日|にち} {楽|たの}しそうです。',
          meaning: {
            vi: 'Vâng. Hans chạy rất nhanh đấy. Cháu đã quen với trường tiểu học của Nhật, đã có bạn bè, nên hàng ngày có vẻ vui lắm.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'よかったですね。そして、こちらは {奥|おく}さんですね。きれいですね。',
          meaning: { vi: 'Tốt quá nhỉ. Còn đây là vợ anh nhỉ? Chị nhà xinh quá.' }
        },
        {
          speakerId: 'schmidt',
          ja: 'ありがとう ございます。{妻|つま}は いろいろな ことに {興|きょう}{味|み}が あって、{一|いっ}{緒|しょ}に いると {楽|たの}しいです。',
          meaning: {
            vi: 'Cảm ơn chị. Vợ tôi thích và quan tâm nhiều thứ, nên khi ở cùng nhau rất là thú vị.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですか。',
          meaning: { vi: 'Thế à.' }
        },
        {
          speakerId: 'schmidt',
          ja: '{特|とく}に {歴|れき}{史|し}が {好|す}きで、{時|じ}{間|かん}があると {古|ふる}い {町|まち}を {散|さん}{歩|ぽ}します。',
          meaning: {
            vi: 'Đặc biệt là cô ấy rất thích lịch sử, nên cứ có thời gian là cô ấy đi lòng vòng các khu phố cổ.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ます そうです / Adj そうです',
      flashcardSentences: [
        { ja: 'この ケーキは おいしそうです。', meaning: { vi: 'Cái bánh này trông ngon quá.' } },
        { ja: '{雨|あめ}が {降|ふ}りそうです。', meaning: { vi: 'Trời có vẻ sắp mưa.' } }
      ],
      clozes: [
        {
          before: '{今|いま}にも {雨|あめ}が ',
          answer: '{降|ふ}り',
          after: 'そうです。',
          distractors: ['{降|ふ}る', '{降|ふ}って', '{降|ふ}った'],
          meaning: { vi: 'Trời trông như sắp mưa đến nơi.' }
        },
        {
          before: 'この {料|りょう}{理|り}は ',
          answer: '{辛|から}',
          after: 'そうです。',
          distractors: ['{辛|から}い', '{辛|から}く', '{辛|から}いな'],
          meaning: { vi: 'Món này trông có vẻ cay.' }
        },
        {
          before: 'ワンさんは ',
          answer: '{元|げん}{気|き}',
          after: 'そうです。',
          distractors: ['{元|げん}{気|き}な', '{元|げん}{気|き}だ', '{元|げん}{気|き}の'],
          meaning: { vi: 'Anh Wang trông có vẻ khỏe.' }
        }
      ],
      highlights: ['そう'],
      title: { vi: 'Có vẻ (~そうです)' },
      explanation: {
        vi: 'Gốc ます + そうです cho thấy việc gì đó sắp xảy ra (thường kèm {今|いま}にも, もうすぐ). Tính từ い bỏ い (おいしそう, riêng いい thành よさそう). Tính từ な thêm そう vào thân ({元|げん}{気|き}そう). Cũng dùng để tả cảm xúc trông thấy ở người khác.'
      },

      examples: [
        {
          ja: '{今|いま}にも {雨|あめ}が {降|ふ}りそうです。',
          meaning: { vi: 'Trời có vẻ sắp mưa đến nơi rồi.' }
        },
        {
          ja: 'もうすぐ {桜|さくら}が {咲|さ}きそうです。',
          meaning: { vi: 'Hoa anh đào trông có vẻ sắp nở.' }
        },
        {
          ja: 'この {料|りょう}{理|り}は {辛|から}そうです。',
          meaning: { vi: 'Món ăn này có vẻ cay.' }
        }
      ]
    },
    {
      pattern: 'V-te {来|き}ます',
      flashcardSentences: [
        {
          ja: 'ちょっと {飲|の}み{物|もの}を {買|か}って {来|き}ます。',
          meaning: { vi: 'Tôi đi mua đồ uống một chút rồi quay lại.' }
        }
      ],

      clozes: [
        {
          before: 'ちょっと たばこを ',
          answer: '{買|か}って',
          after: ' {来|き}ます。',
          distractors: ['{買|か}いて', '{買|か}う', '{買|か}った'],
          meaning: { vi: 'Tôi đi mua thuốc lá một chút rồi về.' }
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}へ {行|い}って ',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['{来|き}ました', 'います', '{行|い}きます'],
          meaning: { vi: 'Tôi đi đến bưu điện rồi về.' }
        },
        {
          before: 'スーパーで {牛|ぎゅう}{乳|にゅう}を {買|か}って ',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['あります', 'おきます', 'います'],
          meaning: { vi: 'Tôi đi đến siêu thị mua sữa rồi về.' }
        }
      ],
      highlights: ['来'],
      title: { vi: 'Đi làm rồi về (V-te 来ます)' },
      explanation: {
        vi: 'V-te {来|き}ます: đi làm việc gì rồi quay lại. Dùng で cho nơi làm việc đó (スーパーで), から khi mang thứ gì từ nơi đó về ({台|だい}{所|どころ}から). Có thể không nói việc gì (N へ {行|い}って {来|き}ます) hoặc không nói nơi đến ({出|で}かけて {来|き}ます).'
      },

      examples: [
        {
          ja: 'ちょっと たばこを {買|か}って {来|き}ます。',
          meaning: { vi: 'Tôi đi mua thuốc lá một chút rồi về.' }
        },
        {
          ja: 'スーパーで {牛|ぎゅう}{乳|にゅう}を {買|か}って {来|き}ます。',
          meaning: { vi: 'Tôi ra siêu thị mua sữa rồi về.' }
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}へ {行|い}って {来|き}ます。',
          meaning: { vi: 'Tôi đi đến bưu điện (rồi về).' }
        }
      ]
    },
    {
      pattern: 'V-te くれませんか',
      flashcardSentences: [
        {
          ja: '{窓|まど}を {閉|し}めて くれませんか。',
          meaning: { vi: 'Bạn đóng cửa sổ giúp tôi được không? (nhờ người quen, lịch sự vừa phải)' }
        }
      ],
      clozes: [
        {
          before: 'お{弁|べん}{当|とう}を {買|か}って {来|き}て ',
          answer: 'くれませんか',
          after: '。',
          distractors: ['くれましたか', 'あげませんか', 'もらいませんか'],
          meaning: { vi: 'Bạn mua giúp tôi hộp cơm được không? (nhờ đồng nghiệp)' }
        },
        {
          before: 'ちょっと {手|て}{伝|つだ}って ',
          answer: 'くれませんか',
          after: '。',
          distractors: ['くれましたか', 'あげませんか', 'もらいませんか'],
          meaning: { vi: 'Bạn giúp tôi một chút được không? (nhờ đồng nghiệp)' }
        },
        {
          before: 'その {窓|まど}を ',
          answer: '{閉|し}めて',
          after: ' くれませんか。',
          distractors: ['{閉|し}まって', '{閉|し}めって', '{閉|し}めた'],
          meaning: { vi: 'Bạn đóng giúp tôi cái cửa sổ đó được không?' }
        }
      ],
      highlights: ['くれ', 'ません', 'か'],
      title: { vi: 'Làm ơn ~ giúp? (V-te くれませんか)' },
      explanation: {
        vi: 'V-te くれませんか là cách nhờ lịch sự, lịch sự hơn 〜てください nhưng kém hơn 〜ていただけませんか. Dùng với đồng nghiệp hoặc cấp dưới.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{弁|べん}{当|とう}を {買|か}って {来|き}て くれませんか。',
            meaning: { vi: 'Anh/chị làm ơn mua giúp tôi cơm hộp được không?' },

            dialogueGroup: 'qa-43-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: { vi: 'Ừ, được thôi.' },
            dialogueGroup: 'qa-43-3-1',
            speaker: { name: '鈴木', gender: 'male' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson43-rose',
      title: { vi: 'Những bông hồng bên đường' },
      titleJa: '{道|みち}の わきの ばら',

      lines: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{友|とも}{達|だち}と ドライブに {行|い}きました。',
          meaning: { vi: 'Chủ nhật tôi đi lái xe dạo chơi với bạn bè.' }
        },
        {
          ja: '{途|と}{中|ちゅう}で、{道|みち}の わきに {赤|あか}い ばらが たくさん {咲|さ}いていました。',
          meaning: { vi: 'Trên đường đi, có rất nhiều hoa hồng đỏ nở bên vệ đường.' }
        },
        {
          ja: '{写|しゃ}{真|しん}を {撮|と}って いると、{家|いえ}から {優|やさ}しそうな おばあさんが {出|で}て {来|き}ました。',
          meaning: { vi: 'Đang chụp ảnh thì một bà cụ trông hiền hậu từ trong nhà đi ra.' }
        },
        {
          ja: '「ちょっと {待|ま}って いて ください」と {言|い}って、ばらを {何|なん}{本|ぼん}か {切|き}って {来|き}て くれました。',
          meaning: {
            vi: 'Bà nói "Đợi một chút nhé" rồi đi cắt mấy bông hồng mang ra cho chúng tôi.'
          }
        },
        {
          ja: '{帰|かえ}りの {車|くるま}の {中|なか}は、ばらの いい においで いっぱいでした。',
          meaning: { vi: 'Trên đường về, trong xe ngập mùi hoa hồng thơm.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Ai từ trong nhà đi ra?' },
          ja: '{家|いえ}から だれが {出|で}て {来|き}ましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Một bà cụ trông hiền hậu' },
              ja: '{優|やさ}しそうな おばあさん'
            },
            {
              id: 'b',
              label: { vi: 'Một người đàn ông trẻ' },
              ja: '{若|わか}い {男|おとこ}の {人|ひと}'
            },
            {
              id: 'c',
              label: { vi: 'Một cảnh sát' },
              ja: '{警|けい}{官|かん}'
            },
            {
              id: 'd',
              label: { vi: 'Mấy đứa trẻ' },
              ja: '{子|こ}どもたち'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Bà cụ đã làm gì cho họ?' },
          ja: 'おばあさんは {何|なに}を して くれましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Cắt hoa hồng mang ra cho họ' },
              ja: 'ばらを {切|き}って {来|き}て くれた'
            },
            {
              id: 'b',
              label: { vi: 'Chỉ đường cho họ' },
              ja: '{道|みち}を {教|おし}えて くれた'
            },
            {
              id: 'c',
              label: { vi: 'Pha trà cho họ' },
              ja: 'お{茶|ちゃ}を {入|い}れて くれた'
            },
            {
              id: 'd',
              label: { vi: 'Chụp ảnh cho họ' },
              ja: '{写|しゃ}{真|しん}を {撮|と}って くれた'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { vi: 'Tính cách và tính chất' },
      introTerm: {
        ja: '{性|せい}{格|かく}・{性|せい}{質|しつ}'
      },
      layout: 'stacked',
      rows: [
        { ja: '{明|あか}るい', meaning: { vi: 'sáng, vui tươi' } },
        { ja: '{暗|くら}い', meaning: { vi: 'tối, buồn tẻ' } },
        { ja: '{優|やさ}しい', meaning: { vi: 'tốt bụng, hiền lành' } },
        { ja: 'おとなしい', meaning: { vi: 'hiền, trầm' } },
        { ja: '{冷|つめ}たい', meaning: { vi: 'lạnh' } },
        { ja: '{厳|きび}しい', meaning: { vi: 'nghiêm, nghiêm khắc' } },
        { ja: '{気|き}が{長|なが}い', meaning: { vi: 'kiên nhẫn' } },
        { ja: '{気|き}が{短|みじか}い', meaning: { vi: 'thiếu kiên nhẫn, nóng tính' } },
        { ja: '{活|かっ}{発|はつ} [な]', meaning: { vi: 'hoạt bát' } },
        { ja: '{誠|せい}{実|じつ} [な]', meaning: { vi: 'thành thật' } },
        { ja: 'まじめ [な]', meaning: { vi: 'nghiêm túc' } },
        { ja: '{素|す}{直|なお} [な]', meaning: { vi: 'dễ bảo, ngoan ngoãn' } }
      ]
    }
  ]
};
