import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 43 (V/Adj そう, V-te kimasu, V-te kuremasen ka). */
export const n4Lesson43: Lesson<Bilingual> = {
  id: 'lesson-43',
  number: 43,
  title: {
    vi: 'Trời có vẻ sắp mưa rồi',
    en: "It looks like it's about to rain"
  },
  focus: {
    vi: 'Mô tả sắp xảy ra hoặc vẻ ngoài với 〜そうです, nói đi làm việc gì rồi về với V-te 来ます, và nhờ vừa phải với V-te くれませんか.',
    en: 'Say that something looks about to happen, or how it looks, with 〜そうです, say you will go do something and come back with V-て 来ます, and make moderately polite requests with V-て くれませんか.'
  },
  vocab: [
    {
      word: '{増|ふ}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tăng [xuất khẩu ~]',
        en: 'to increase [exports ~]'
      }
    },
    {
      word: '{減|へ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giảm [xuất khẩu ~]',
        en: 'to decrease [exports ~]'
      }
    },
    {
      word: '{上|あ}がります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tăng [giá cả ~]',
        en: 'to go up, to rise [prices ~]'
      }
    },
    {
      word: '{下|さ}がります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giảm [giá cả ~]',
        en: 'to go down [prices ~]'
      }
    },
    {
      word: '{切|き}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị đứt [sợi dây ~]',
        en: 'to snap, to break [a string ~]'
      }
    },
    {
      word: 'とれます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị tuột [cúc áo ~]',
        en: 'to come off [a button ~]'
      }
    },
    {
      word: '{落|お}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị rơi [hành lý ~]',
        en: 'to fall [luggage ~]'
      }
    },
    {
      word: 'なくなります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hết [xăng ~]',
        en: 'to run out [gasoline ~]'
      }
    },
    {
      word: '{変|へん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'lạ, kỳ quặc',
        en: 'strange, odd'
      }
    },
    {
      word: '{幸|しあわ}せ [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'hạnh phúc',
        en: 'happy'
      }
    },
    {
      word: '{楽|らく} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nhàn, nhàn nhã',
        en: 'easy, comfortable (little effort or stress)'
      }
    },
    {
      word: 'うまい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ngon, giỏi',
        en: 'delicious; good at something'
      }
    },
    {
      word: 'まずい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'dở, tệ',
        en: 'bad-tasting, bad'
      }
    },
    {
      word: 'つまらない',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'chán, không hay',
        en: 'boring, uninteresting'
      }
    },
    {
      word: '{優|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'hiền lành, tốt bụng',
        en: 'gentle, kind'
      }
    },
    {
      word: 'ガソリン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gasoline - xăng',
        en: 'gasoline'
      }
    },
    {
      word: '{火|ひ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lửa',
        en: 'fire'
      }
    },
    {
      word: 'パンフレット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'pamphlet - tờ rơi quảng cáo',
        en: 'pamphlet, brochure'
      }
    },
    {
      word: '{今|いま}にも',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'bất kỳ lúc nào (ngay trước khi biến đổi xảy ra)',
        en: 'at any moment (just before a change happens)'
      }
    },
    {
      word: 'わあ',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Ôi!',
        en: 'Wow!'
      }
    },
    {
      word: 'ばら',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hoa hồng',
        en: 'rose'
      }
    },
    {
      word: 'ドライブ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'drive - lái xe ô tô (theo sở thích)',
        en: 'drive (for pleasure)'
      }
    },
    {
      word: '{理|り}{由|ゆう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lý do',
        en: 'reason'
      }
    },
    {
      word: '{謝|あやま}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xin lỗi',
        en: 'to apologize'
      }
    },
    {
      word: '{知|し}り{合|あ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'quen biết',
        en: 'to get to know (someone)'
      }
    }
  ],
  phrases: [
    {
      word: '{今|いま}にも {雨|あめ}が {降|ふ}りそうです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Trời có vẻ sắp mưa đến nơi rồi.',
        en: "It looks like it's going to rain at any moment."
      }
    },
    {
      word: 'ちょっと {切|きっ}{符|ぷ}を {買|か}って {来|き}ます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi đi mua vé một chút.',
        en: "I'm just going to buy a ticket. I'll be right back."
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson43-hans',
      title: {
        vi: 'Hàng ngày có vẻ vui lắm',
        en: 'He seems to have fun every day'
      },
      speakers: [
        {
          id: 'hayashi',
          name: '林',
          gender: 'female'
        },
        {
          id: 'schmidt',
          name: 'シュミット',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'hayashi',
          ja: 'この {写|しゃ}{真|しん}は だれですか。',
          meaning: {
            vi: 'Đây là ảnh của ai thế?',
            en: 'Who is this in the photo?'
          }
        },
        {
          speakerId: 'schmidt',
          ja: 'ハンスです。うちの {子|こ}どもです。この {写|しゃ}{真|しん}は {体|たい}{育|いく}の {大|たい}{会|かい}の ときです。',
          meaning: {
            vi: 'Là Hans, con trai tôi đấy. Tấm ảnh này chụp trong hội thi thể thao.',
            en: "That's Hans, our son. This photo was taken at a sports meet."
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{元|げん}{気|き}そうですね。',
          meaning: {
            vi: 'Trông cậu bé khỏe mạnh nhỉ.',
            en: 'He looks healthy and full of energy.'
          }
        },
        {
          speakerId: 'schmidt',
          ja: 'ええ。ハンスは {速|はや}く {走|はし}ります。{日|に}{本|ほん}の {小|しょう}{学|がっ}{校|こう}にも {慣|な}れて、{友|とも}{達|だち}も できて、{毎|まい}{日|にち} {楽|たの}しそうです。',
          meaning: {
            vi: 'Vâng. Hans chạy rất nhanh đấy. Cháu đã quen với trường tiểu học của Nhật, đã có bạn bè, nên hàng ngày có vẻ vui lắm.',
            en: "Yes. Hans runs fast. He's gotten used to his Japanese elementary school and made friends, and he seems to have fun every day."
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'よかったですね。そして、こちらは {奥|おく}さんですね。きれいですね。',
          meaning: {
            vi: 'Tốt quá nhỉ. Còn đây là vợ anh nhỉ? Chị nhà xinh quá.',
            en: "That's great. And this is your wife, right? She's beautiful."
          }
        },
        {
          speakerId: 'schmidt',
          ja: 'ありがとう ございます。{妻|つま}は いろいろな ことに {興|きょう}{味|み}が あって、{一|いっ}{緒|しょ}に いると {楽|たの}しいです。',
          meaning: {
            vi: 'Cảm ơn chị. Vợ tôi thích và quan tâm nhiều thứ, nên khi ở cùng nhau rất là thú vị.',
            en: "Thank you. My wife is interested in all kinds of things, so it's fun being with her."
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですか。',
          meaning: {
            vi: 'Thế à.',
            en: 'I see.'
          }
        },
        {
          speakerId: 'schmidt',
          ja: '{特|とく}に {歴|れき}{史|し}が {好|す}きで、{時|じ}{間|かん}があると {古|ふる}い {町|まち}を {散|さん}{歩|ぽ}します。',
          meaning: {
            vi: 'Đặc biệt là cô ấy rất thích lịch sử, nên cứ có thời gian là cô ấy đi lòng vòng các khu phố cổ.',
            en: 'She especially likes history, so whenever she has time, she walks around old towns.'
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
          meaning: {
            vi: 'Cái bánh này trông ngon quá.',
            en: 'This cake looks delicious.'
          }
        },
        {
          ja: '{雨|あめ}が {降|ふ}りそうです。',
          meaning: {
            vi: 'Trời có vẻ sắp mưa.',
            en: "It looks like it's going to rain."
          }
        }
      ],
      clozes: [
        {
          before: '{今|いま}にも {雨|あめ}が ',
          answer: '{降|ふ}り',
          after: 'そうです。',
          distractors: ['{降|ふ}る', '{降|ふ}って', '{降|ふ}った'],
          meaning: {
            vi: 'Trời trông như sắp mưa đến nơi.',
            en: 'It looks like it could rain at any moment.'
          }
        },
        {
          before: 'この {料|りょう}{理|り}は ',
          answer: '{辛|から}',
          after: 'そうです。',
          distractors: ['{辛|から}い', '{辛|から}く', '{辛|から}いな'],
          meaning: {
            vi: 'Món này trông có vẻ cay.',
            en: 'This dish looks spicy.'
          }
        },
        {
          before: 'ワンさんは ',
          answer: '{元|げん}{気|き}',
          after: 'そうです。',
          distractors: ['{元|げん}{気|き}な', '{元|げん}{気|き}だ', '{元|げん}{気|き}の'],
          meaning: {
            vi: 'Anh Wang trông có vẻ khỏe.',
            en: 'Mr. Wang looks well.'
          }
        }
      ],
      title: {
        vi: 'Có vẻ (~そうです)',
        en: 'Looks like (~そうです)'
      },
      explanation: {
        vi: 'Gốc ます + そうです cho thấy việc gì đó sắp xảy ra (thường kèm {今|いま}にも, もうすぐ). Tính từ い bỏ い (おいしそう, riêng いい thành よさそう). Tính từ な thêm そう vào thân ({元|げん}{気|き}そう). Cũng dùng để tả cảm xúc trông thấy ở người khác.',
        en: 'The ます stem + そうです says that something looks about to happen (often with {今|いま}にも or もうすぐ). An い-adjective drops い (おいしそう, but いい becomes よさそう). A な-adjective adds そう without な ({元|げん}{気|き}そう). It is also used for feelings you can see in other people.'
      },

      examples: [
        {
          ja: '{今|いま}にも {雨|あめ}が {降|ふ}りそうです。',
          meaning: {
            vi: 'Trời có vẻ sắp mưa đến nơi rồi.',
            en: "It looks like it's going to rain at any moment."
          }
        },
        {
          ja: 'もうすぐ {桜|さくら}が {咲|さ}きそうです。',
          meaning: {
            vi: 'Hoa anh đào trông có vẻ sắp nở.',
            en: 'The cherry blossoms look like they will bloom soon.'
          }
        },
        {
          ja: 'この {料|りょう}{理|り}は {辛|から}そうです。',
          meaning: {
            vi: 'Món ăn này có vẻ cay.',
            en: 'This food looks spicy.'
          }
        }
      ]
    },
    {
      pattern: 'V-te {来|き}ます',
      flashcardSentences: [
        {
          ja: 'ちょっと {飲|の}み{物|もの}を {買|か}って {来|き}ます。',
          meaning: {
            vi: 'Tôi đi mua đồ uống một chút rồi quay lại.',
            en: "I'm just going to buy some drinks. I'll be right back."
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
            vi: 'Tôi đi mua thuốc lá một chút rồi về.',
            en: "I'm just going to buy some cigarettes. I'll be right back."
          }
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}へ {行|い}って ',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['{来|き}ました', 'います', '{行|い}きます'],
          meaning: {
            vi: 'Tôi đi đến bưu điện rồi về.',
            en: "I'll go to the post office and come back."
          }
        },
        {
          before: 'スーパーで {牛|ぎゅう}{乳|にゅう}を {買|か}って ',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['あります', 'おきます', 'います'],
          meaning: {
            vi: 'Tôi đi đến siêu thị mua sữa rồi về.',
            en: "I'll go buy some milk at the supermarket and come back."
          }
        }
      ],
      title: {
        vi: 'Đi làm rồi về (V-te 来ます)',
        en: 'Go do something and come back (V-て 来ます)'
      },
      explanation: {
        vi: 'V-te {来|き}ます: đi làm việc gì rồi quay lại. Dùng で cho nơi làm việc đó (スーパーで), から khi mang thứ gì từ nơi đó về ({台|だい}{所|どころ}から). Có thể không nói việc gì (N へ {行|い}って {来|き}ます) hoặc không nói nơi đến ({出|で}かけて {来|き}ます).',
        en: 'V-て {来|き}ます means to go somewhere, do something and come back. Use で for the place where you do it (スーパーで), and から when you bring something back from that place ({台|だい}{所|どころ}から). You can leave out what you will do (N へ {行|い}って {来|き}ます) or where you are going ({出|で}かけて {来|き}ます).'
      },

      examples: [
        {
          ja: 'ちょっと たばこを {買|か}って {来|き}ます。',
          meaning: {
            vi: 'Tôi đi mua thuốc lá một chút rồi về.',
            en: "I'm just going to buy some cigarettes. I'll be right back."
          }
        },
        {
          ja: 'スーパーで {牛|ぎゅう}{乳|にゅう}を {買|か}って {来|き}ます。',
          meaning: {
            vi: 'Tôi ra siêu thị mua sữa rồi về.',
            en: "I'm going to the supermarket to buy some milk, and then I'll be back."
          }
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}へ {行|い}って {来|き}ます。',
          meaning: {
            vi: 'Tôi đi đến bưu điện (rồi về).',
            en: "I'm going to the post office (and coming back)."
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
            vi: 'Bạn đóng cửa sổ giúp tôi được không? (nhờ người quen, lịch sự vừa phải)',
            en: 'Could you close the window for me? (asking someone you know, moderately polite)'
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
            vi: 'Bạn mua giúp tôi hộp cơm được không? (nhờ đồng nghiệp)',
            en: 'Could you go buy me a boxed lunch? (asking a coworker)'
          }
        },
        {
          before: 'ちょっと {手|て}{伝|つだ}って ',
          answer: 'くれませんか',
          after: '。',
          distractors: ['くれましたか', 'あげませんか', 'もらいませんか'],
          meaning: {
            vi: 'Bạn giúp tôi một chút được không? (nhờ đồng nghiệp)',
            en: 'Could you help me for a moment? (asking a coworker)'
          }
        },
        {
          before: 'その {窓|まど}を ',
          answer: '{閉|し}めて',
          after: ' くれませんか。',
          distractors: ['{閉|し}まって', '{閉|し}めって', '{閉|し}めた'],
          meaning: {
            vi: 'Bạn đóng giúp tôi cái cửa sổ đó được không?',
            en: 'Could you close that window for me?'
          }
        }
      ],
      title: {
        vi: 'Làm ơn ~ giúp? (V-te くれませんか)',
        en: 'Could you ~ for me? (V-て くれませんか)'
      },
      explanation: {
        vi: 'V-te くれませんか là cách nhờ lịch sự, lịch sự hơn 〜てください nhưng kém hơn 〜ていただけませんか. Dùng với đồng nghiệp hoặc cấp dưới.',
        en: 'V-て くれませんか is a polite way to ask for something. It is more polite than 〜てください but less polite than 〜ていただけませんか. Use it with coworkers or people below you in rank.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{弁|べん}{当|とう}を {買|か}って {来|き}て くれませんか。',
            meaning: {
              vi: 'Anh/chị làm ơn mua giúp tôi cơm hộp được không?',
              en: 'Could you please go buy me a boxed lunch?'
            },

            dialogueGroup: 'qa-43-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: {
              vi: 'Ừ, được thôi.',
              en: 'Sure, no problem.'
            },
            dialogueGroup: 'qa-43-3-1',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
