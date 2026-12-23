import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 43 (V/Adj そう, V-te kimasu, V-te kuremasen ka). */
export const n4Lesson43: Lesson = {
  id: 'lesson-43',
  number: 43,
  title: {
    en: 'It looks about to rain',
    vi: 'Trời có vẻ sắp mưa rồi'
  },
  focus: {
    en: 'Describe imminent change or appearance with 〜そうです, say you will go do something and return with V-te 来ます, and make polite requests with V-te くれませんか.',
    vi: 'Mô tả sắp xảy ra hoặc vẻ ngoài với 〜そうです, nói đi làm việc gì rồi về với V-te 来ます, và nhờ vừa phải với V-te くれませんか.'
  },
  vocab: [
    {
      word: '{増|ふ}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to increase [輸出が～: exports]', vi: 'tăng [xuất khẩu ~]' }
    },
    {
      word: '{減|へ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to decrease [輸出が～: exports]', vi: 'giảm [xuất khẩu ~]' }
    },
    {
      word: '{上|あ}がります',
      partOfSpeech: 'verb',
      meaning: { en: 'to rise [値段が～: prices]', vi: 'tăng [giá cả ~]' }
    },
    {
      word: '{下|さ}がります',
      partOfSpeech: 'verb',
      meaning: { en: 'to fall [値段が～: prices]', vi: 'giảm [giá cả ~]' }
    },
    {
      word: '{切|き}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to snap, to break [ひもが～: a string]', vi: 'bị đứt [sợi dây ~]' }
    },
    {
      word: 'とれます',
      partOfSpeech: 'verb',
      meaning: { en: 'to come off [ボタンが～: a button]', vi: 'bị tuột [cúc áo ~]' }
    },
    {
      word: '{落|お}ちます',
      partOfSpeech: 'verb',
      meaning: { en: 'to fall, to drop [荷物が～: luggage]', vi: 'bị rơi [hành lý ~]' }
    },
    {
      word: 'なくなります',
      partOfSpeech: 'verb',
      meaning: { en: 'to run out [ガソリンが～: gas]', vi: 'hết [xăng ~]' }
    },
    {
      word: '{変|へん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'strange', vi: 'lạ, kỳ quặc' }
    },
    {
      word: '{幸|しあわ}せ [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'happy', vi: 'hạnh phúc' }
    },
    {
      word: '{楽|らく} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'comfortable, easy', vi: 'nhàn, nhàn nhã' }
    },
    {
      word: 'うまい',
      partOfSpeech: 'adjective',
      meaning: { en: 'delicious, skillful', vi: 'ngon, giỏi' }
    },
    {
      word: 'まずい',
      partOfSpeech: 'adjective',
      meaning: { en: 'bad-tasting, awkward', vi: 'dở, tệ' }
    },
    {
      word: 'つまらない',
      partOfSpeech: 'adjective',
      meaning: { en: 'boring, trivial', vi: 'chán, không hay' }
    },
    {
      word: '{優|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'kind, gentle', vi: 'hiền lành, tốt bụng' }
    },
    {
      word: 'ガソリン',
      partOfSpeech: 'noun',
      meaning: { en: 'gasoline', vi: 'gasoline - xăng' }
    },
    {
      word: '{火|ひ}',
      partOfSpeech: 'noun',
      meaning: { en: 'fire', vi: 'lửa' }
    },
    {
      word: 'パンフレット',
      partOfSpeech: 'noun',
      meaning: { en: 'pamphlet', vi: 'pamphlet - tờ rơi quảng cáo' }
    },
    {
      word: '{今|いま}にも',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'at any moment (just before something happens)',
        vi: 'bất kỳ lúc nào (ngay trước khi biến đổi xảy ra)'
      }
    },
    {
      word: 'わあ',
      partOfSpeech: 'interjection',
      meaning: { en: 'wow!', vi: 'Ôi!' }
    },
    {
      word: 'ばら',
      partOfSpeech: 'noun',
      meaning: { en: 'rose', vi: 'hoa hồng' }
    },
    {
      word: 'ドライブ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'drive (for pleasure)', vi: 'drive - lái xe ô tô (theo sở thích)' }
    },
    {
      word: '{理|り}{由|ゆう}',
      partOfSpeech: 'noun',
      meaning: { en: 'reason', vi: 'lý do' }
    },
    {
      word: '{謝|あやま}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to apologize', vi: 'xin lỗi' }
    },
    {
      word: '{知|し}り{合|あ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to get acquainted', vi: 'quen biết' }
    }
  ],
  phrases: [
    {
      word: '{今|いま}にも {雨|あめ}が {降|ふ}りそうです。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'It looks like it will rain any moment.',
        vi: 'Trời có vẻ sắp mưa đến nơi rồi.'
      }
    },
    {
      word: 'ちょっと {切|きっ}{符|ぷ}を {買|か}って {来|き}ます。',
      partOfSpeech: 'expression',
      meaning: { en: 'I will go buy a ticket and come back.', vi: 'Tôi đi mua vé một chút.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson43-hans',
      title: { en: 'Every day looks fun', vi: 'Hàng ngày có vẻ vui lắm' },
      speakers: [
        { id: 'hayashi', name: '林', gender: 'female' },
        { id: 'schmidt', name: 'シュミット', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'hayashi',
          ja: 'この {写|しゃ}{真|しん}は だれですか。',
          meaning: { en: 'Who is in this photo?', vi: 'Đây là ảnh của ai thế?' }
        },
        {
          speakerId: 'schmidt',
          ja: 'ハンスです。うちの {子|こ}どもです。この {写|しゃ}{真|しん}は {体|たい}{育|いく}の {大|たい}{会|かい}の ときです。',
          meaning: {
            en: 'That is Hans, my child. This photo was taken at a sports meet.',
            vi: 'Là Hans, con trai tôi đấy. Tấm ảnh này chụp trong hội thi thể thao.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{元|げん}{気|き}そうですね。',
          meaning: { en: "He looks healthy, doesn't he?", vi: 'Trông cậu bé khỏe mạnh nhỉ.' }
        },
        {
          speakerId: 'schmidt',
          ja: 'ええ。ハンスは {速|はや}く {走|はし}ります。{日|に}{本|ほん}の {小|しょう}{学|がっ}{校|こう}にも {慣|な}れて、{友|とも}{達|だち}も できて、{毎|まい}{日|にち} {楽|たの}しそうです。',
          meaning: {
            en: 'Yes. Hans runs fast. He got used to his Japanese elementary school, made friends, and every day looks fun.',
            vi: 'Vâng. Hans chạy rất nhanh đấy. Cháu đã quen với trường tiểu học của Nhật, đã có bạn bè, nên hàng ngày có vẻ vui lắm.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'よかったですね。そして、こちらは {奥|おく}さんですね。きれいですね。',
          meaning: {
            en: 'That is good. And this is your wife, is she not? She is beautiful.',
            vi: 'Tốt quá nhỉ. Còn đây là vợ anh nhỉ? Chị nhà xinh quá.'
          }
        },
        {
          speakerId: 'schmidt',
          ja: 'ありがとう ございます。{妻|つま}は いろいろな ことに {興|きょう}{味|み}が あって、{一|いっ}{緒|しょ}に いると {楽|たの}しいです。',
          meaning: {
            en: 'Thank you. My wife is interested in many things, so being together is fun.',
            vi: 'Cảm ơn chị. Vợ tôi thích và quan tâm nhiều thứ, nên khi ở cùng nhau rất là thú vị.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですか。',
          meaning: { en: 'I see.', vi: 'Thế à.' }
        },
        {
          speakerId: 'schmidt',
          ja: '{特|とく}に {歴|れき}{史|し}が {好|す}きで、{時|じ}{間|かん}があると {古|ふる}い {町|まち}を {散|さん}{歩|ぽ}します。',
          meaning: {
            en: 'She especially likes history, so when she has time she walks around old towns.',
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
        {
          ja: 'この ケーキは おいしそうです。',
          meaning: { en: 'This cake looks delicious.', vi: 'Cái bánh này trông ngon quá.' }
        },
        {
          ja: '{雨|あめ}が {降|ふ}りそうです。',
          meaning: { en: "It looks like it's going to rain.", vi: 'Trời có vẻ sắp mưa.' }
        }
      ],
      clozes: [
        {
          before: '{今|いま}にも {雨|あめ}が ',
          answer: '{降|ふ}り',
          after: 'そうです。',
          distractors: ['{降|ふ}る', '{降|ふ}って', '{降|ふ}った'],
          meaning: {
            en: 'It looks like it will rain any moment.',
            vi: 'Trời trông như sắp mưa đến nơi.'
          }
        },
        {
          before: 'この {料|りょう}{理|り}は ',
          answer: '{辛|から}',
          after: 'そうです。',
          distractors: ['{辛|から}い', '{辛|から}く', '{辛|から}いな'],
          meaning: { en: 'This dish looks spicy.', vi: 'Món này trông có vẻ cay.' }
        },
        {
          before: 'ワンさんは ',
          answer: '{元|げん}{気|き}',
          after: 'そうです。',
          distractors: ['{元|げん}{気|き}な', '{元|げん}{気|き}だ', '{元|げん}{気|き}の'],
          meaning: { en: 'Mr. Wang looks well.', vi: 'Anh Wang trông có vẻ khỏe.' }
        }
      ],
      highlights: ['そう'],
      title: { en: 'Looks like (そうです)', vi: 'Có vẻ (~そうです)' },
      explanation: {
        en: 'ます-stem + そうです says something looks about to happen (often with {今|いま}にも or もうすぐ). For い-adjectives drop い (おいしそう; いい becomes よさそう); for な-adjectives add そう to the stem ({元|げん}{気|き}そう). It also describes how someone else seems to feel.',
        vi: 'Gốc ます + そうです cho thấy việc gì đó sắp xảy ra (thường kèm {今|いま}にも, もうすぐ). Tính từ い bỏ い (おいしそう, riêng いい thành よさそう). Tính từ な thêm そう vào thân ({元|げん}{気|き}そう). Cũng dùng để tả cảm xúc trông thấy ở người khác.'
      },

      examples: [
        {
          ja: '{今|いま}にも {雨|あめ}が {降|ふ}りそうです。',
          meaning: {
            en: 'It looks like it will rain any moment.',
            vi: 'Trời có vẻ sắp mưa đến nơi rồi.'
          }
        },
        {
          ja: 'もうすぐ {桜|さくら}が {咲|さ}きそうです。',
          meaning: {
            en: 'The cherry blossoms look about to bloom.',
            vi: 'Hoa anh đào trông có vẻ sắp nở.'
          }
        },
        {
          ja: 'この {料|りょう}{理|り}は {辛|から}そうです。',
          meaning: { en: 'This dish looks spicy.', vi: 'Món ăn này có vẻ cay.' }
        }
      ]
    },
    {
      pattern: 'V-te {来|き}ます',
      flashcardSentences: [
        {
          ja: 'ちょっと {飲|の}み{物|もの}を {買|か}って {来|き}ます。',
          meaning: {
            en: "I'll just go and buy some drinks.",
            vi: 'Tôi đi mua đồ uống một chút rồi quay lại.'
          }
        }
      ],

      clozes: [
        {
          before: 'ちょっと たばこを ',
          answer: '{買|か}って',
          after: ' {来|き}ます。',
          distractors: ['{買|か}いて', '{買|か}う', '{買|か}った'],
          meaning: {
            en: "I'll go buy some cigarettes and come back.",
            vi: 'Tôi đi mua thuốc lá một chút rồi về.'
          }
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}へ {行|い}って ',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['{来|き}ました', 'います', '{行|い}きます'],
          meaning: {
            en: "I'll go to the post office and come back.",
            vi: 'Tôi đi đến bưu điện rồi về.'
          }
        },
        {
          before: 'スーパーで {牛|ぎゅう}{乳|にゅう}を {買|か}って ',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['あります', 'おきます', 'います'],
          meaning: {
            en: "I'll go buy some milk at the supermarket and come back.",
            vi: 'Tôi đi đến siêu thị mua sữa rồi về.'
          }
        }
      ],
      highlights: ['来'],
      title: { en: 'Go and come back (V-te 来ます)', vi: 'Đi làm rồi về (V-te 来ます)' },
      explanation: {
        en: 'V-te {来|き}ます means go somewhere, do the action, and return. Use で for the place of action (スーパーで) and から when bringing something from a place ({台|だい}{所|どころ}から). N へ {行|い}って {来|き}ます omits the action; {出|で}かけて {来|き}ます omits the destination.',
        vi: 'V-te {来|き}ます: đi làm việc gì rồi quay lại. Dùng で cho nơi làm việc đó (スーパーで), から khi mang thứ gì từ nơi đó về ({台|だい}{所|どころ}から). Có thể không nói việc gì (N へ {行|い}って {来|き}ます) hoặc không nói nơi đến ({出|で}かけて {来|き}ます).'
      },

      examples: [
        {
          ja: 'ちょっと たばこを {買|か}って {来|き}ます。',
          meaning: {
            en: 'I will go buy cigarettes and come back.',
            vi: 'Tôi đi mua thuốc lá một chút rồi về.'
          }
        },
        {
          ja: 'スーパーで {牛|ぎゅう}{乳|にゅう}を {買|か}って {来|き}ます。',
          meaning: {
            en: 'I will buy milk at the supermarket and come back.',
            vi: 'Tôi ra siêu thị mua sữa rồi về.'
          }
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}へ {行|い}って {来|き}ます。',
          meaning: {
            en: 'I am going to the post office (and coming back).',
            vi: 'Tôi đi đến bưu điện (rồi về).'
          }
        }
      ]
    },
    {
      pattern: 'V-te くれませんか',
      flashcardSentences: [
        {
          ja: '{窓|まど}を {閉|し}めて くれませんか。',
          meaning: {
            en: 'Could you close the window? (asking someone you know, moderately polite)',
            vi: 'Bạn đóng cửa sổ giúp tôi được không? (nhờ người quen, lịch sự vừa phải)'
          }
        }
      ],
      clozes: [
        {
          before: 'お{弁|べん}{当|とう}を {買|か}って {来|き}て ',
          answer: 'くれませんか',
          after: '。',
          distractors: ['くれましたか', 'あげませんか', 'もらいませんか'],
          meaning: {
            en: 'Could you go buy me a boxed lunch? (asking a colleague)',
            vi: 'Bạn mua giúp tôi hộp cơm được không? (nhờ đồng nghiệp)'
          }
        },
        {
          before: 'ちょっと {手|て}{伝|つだ}って ',
          answer: 'くれませんか',
          after: '。',
          distractors: ['くれましたか', 'あげませんか', 'もらいませんか'],
          meaning: {
            en: 'Could you help me a bit? (asking a colleague)',
            vi: 'Bạn giúp tôi một chút được không? (nhờ đồng nghiệp)'
          }
        },
        {
          before: 'その {窓|まど}を ',
          answer: '{閉|し}めて',
          after: ' くれませんか。',
          distractors: ['{閉|し}まって', '{閉|し}めって', '{閉|し}めた'],
          meaning: {
            en: 'Could you close that window?',
            vi: 'Bạn đóng giúp tôi cái cửa sổ đó được không?'
          }
        }
      ],
      highlights: ['くれ', 'ません', 'か'],
      title: {
        en: 'Could you ~ for me? (V-te くれませんか)',
        vi: 'Làm ơn ~ giúp? (V-te くれませんか)'
      },
      explanation: {
        en: 'V-te くれませんか is a polite request, more polite than 〜てください but less than 〜ていただけませんか. Use with peers or people below you in status.',
        vi: 'V-te くれませんか là cách nhờ lịch sự, lịch sự hơn 〜てください nhưng kém hơn 〜ていただけませんか. Dùng với đồng nghiệp hoặc cấp dưới.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{弁|べん}{当|とう}を {買|か}って {来|き}て くれませんか。',
            meaning: {
              en: 'Could you buy a lunch box for me?',
              vi: 'Anh/chị làm ơn mua giúp tôi cơm hộp được không?'
            },

            dialogueGroup: 'qa-43-3-1'
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: { en: 'Sure.', vi: 'Ừ, được thôi.' },
            dialogueGroup: 'qa-43-3-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson43-rose',
      title: { en: 'The roses by the road', vi: 'Những bông hồng bên đường' },
      titleJa: '{道|みち}の わきの ばら',

      lines: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{友|とも}{達|だち}と ドライブに {行|い}きました。',
          meaning: {
            en: 'On Sunday I went for a drive with a friend.',
            vi: 'Chủ nhật tôi đi lái xe dạo chơi với bạn bè.'
          }
        },
        {
          ja: '{途|と}{中|ちゅう}で、{道|みち}の わきに {赤|あか}い ばらが たくさん {咲|さ}いていました。',
          meaning: {
            en: 'On the way, lots of red roses were blooming by the side of the road.',
            vi: 'Trên đường đi, có rất nhiều hoa hồng đỏ nở bên vệ đường.'
          }
        },
        {
          ja: '{写|しゃ}{真|しん}を {撮|と}って いると、{家|いえ}から {優|やさ}しそうな おばあさんが {出|で}て {来|き}ました。',
          meaning: {
            en: 'While we were taking photos, a kind-looking old woman came out of a house.',
            vi: 'Đang chụp ảnh thì một bà cụ trông hiền hậu từ trong nhà đi ra.'
          }
        },
        {
          ja: '「ちょっと {待|ま}って いて ください」と {言|い}って、ばらを {何|なん}{本|ぼん}か {切|き}って {来|き}て くれました。',
          meaning: {
            en: 'She said "Wait a moment," then went and cut some roses for us.',
            vi: 'Bà nói "Đợi một chút nhé" rồi đi cắt mấy bông hồng mang ra cho chúng tôi.'
          }
        },
        {
          ja: '{帰|かえ}りの {車|くるま}の {中|なか}は、ばらの いい においで いっぱいでした。',
          meaning: {
            en: 'On the drive home, the car was full of the lovely smell of roses.',
            vi: 'Trên đường về, trong xe ngập mùi hoa hồng thơm.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Who came out of the house?', vi: 'Ai từ trong nhà đi ra?' },
          ja: '{家|いえ}から だれが {出|で}て {来|き}ましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A kind-looking old woman', vi: 'Một bà cụ trông hiền hậu' },
              ja: '{優|やさ}しそうな おばあさん'
            },
            {
              id: 'b',
              label: { en: 'A young man', vi: 'Một người đàn ông trẻ' },
              ja: '{若|わか}い {男|おとこ}の {人|ひと}'
            },
            {
              id: 'c',
              label: { en: 'A police officer', vi: 'Một cảnh sát' },
              ja: '{警|けい}{官|かん}'
            },
            {
              id: 'd',
              label: { en: 'Some children', vi: 'Mấy đứa trẻ' },
              ja: '{子|こ}どもたち'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What did the old woman do for them?', vi: 'Bà cụ đã làm gì cho họ?' },
          ja: 'おばあさんは {何|なに}を して くれましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Cut some roses for them', vi: 'Cắt hoa hồng mang ra cho họ' },
              ja: 'ばらを {切|き}って {来|き}て くれた'
            },
            {
              id: 'b',
              label: { en: 'Showed them the way', vi: 'Chỉ đường cho họ' },
              ja: '{道|みち}を {教|おし}えて くれた'
            },
            {
              id: 'c',
              label: { en: 'Made them tea', vi: 'Pha trà cho họ' },
              ja: 'お{茶|ちゃ}を {入|い}れて くれた'
            },
            {
              id: 'd',
              label: { en: 'Took their photo', vi: 'Chụp ảnh cho họ' },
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
      title: { en: 'Personality and character', vi: 'Tính cách và tính chất' },
      introTerm: {
        ja: '{性|せい}{格|かく}・{性|せい}{質|しつ}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{明|あか}るい',

          meaning: { en: 'bright, cheerful', vi: 'sáng, vui tươi' }
        },
        {
          ja: '{暗|くら}い',

          meaning: { en: 'gloomy, dark', vi: 'tối, buồn tẻ' }
        },
        {
          ja: '{優|やさ}しい',

          meaning: { en: 'kind, gentle', vi: 'tốt bụng, hiền lành' }
        },
        {
          ja: 'おとなしい',
          meaning: { en: 'quiet, gentle', vi: 'hiền, trầm' }
        },
        {
          ja: '{冷|つめ}たい',

          meaning: { en: 'cold (personality)', vi: 'lạnh' }
        },
        {
          ja: '{厳|きび}しい',

          meaning: { en: 'strict, severe', vi: 'nghiêm, nghiêm khắc' }
        },
        {
          ja: '{気|き}が{長|なが}い',

          meaning: { en: 'patient', vi: 'kiên nhẫn' }
        },
        {
          ja: '{気|き}が{短|みじか}い',

          meaning: { en: 'short-tempered', vi: 'thiếu kiên nhẫn, nóng tính' }
        },
        {
          ja: '{活|かっ}{発|はつ} [な]',

          meaning: { en: 'lively', vi: 'hoạt bát' }
        },
        {
          ja: '{誠|せい}{実|じつ} [な]',

          meaning: { en: 'sincere', vi: 'thành thật' }
        },
        {
          ja: 'まじめ [な]',
          meaning: { en: 'serious', vi: 'nghiêm túc' }
        },
        {
          ja: '{素|す}{直|なお} [な]',

          meaning: { en: 'obedient, honest', vi: 'dễ bảo, ngoan ngoãn' }
        }
      ]
    }
  ]
};
