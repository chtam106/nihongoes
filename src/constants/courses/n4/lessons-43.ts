import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 43 (〜そうです, V-て 来ます, V-て くれませんか). */
export const n4Lesson43: Lesson<Bilingual> = {
  id: 'lesson-43',
  number: 43,
  title: {
    vi: 'Trời có vẻ sắp mưa rồi',
    en: "It looks like it's about to rain"
  },
  focus: {
    vi: 'Đoán việc sắp xảy ra hoặc đoán theo vẻ ngoài với 〜そうです, nói đi làm gì đó rồi về với V-て 来ます, và nhờ vả lịch sự vừa phải với V-て くれませんか.',
    en: 'Say that something looks about to happen, or how it looks, with 〜そうです, say you will go do something and come back with V-て 来ます, and make moderately polite requests with V-て くれませんか.'
  },
  vocab: [
    {
      word: '{増|ふ}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tăng (về số lượng) [輸出が～: xuất khẩu tăng]',
        en: 'to increase (in amount) [輸出が～: exports increase]'
      }
    },
    {
      word: '{減|へ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giảm (về số lượng) [輸出が～: xuất khẩu giảm]',
        en: 'to decrease (in amount) [輸出が～: exports decrease]'
      }
    },
    {
      word: '{上|あ}がります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tăng, lên [値段が～: giá tăng]',
        en: 'to go up, to rise [値段が～: prices go up]'
      }
    },
    {
      word: '{下|さ}がります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giảm, xuống [値段が～: giá giảm]',
        en: 'to go down [値段が～: prices go down]'
      }
    },
    {
      word: '{切|き}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị đứt [ひもが～: dây bị đứt]',
        en: 'to snap, to break [ひもが～: a string snaps]'
      }
    },
    {
      word: 'とれます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị đứt, rời ra [ボタンが～: cúc áo bị đứt]',
        en: 'to come off [ボタンが～: a button comes off]'
      }
    },
    {
      word: '{落|お}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị rơi [荷物が～: hành lý bị rơi]',
        en: 'to fall [荷物が～: luggage falls]'
      }
    },
    {
      word: 'なくなります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hết [ガソリンが～: hết xăng]; mất, không thấy đâu nữa',
        en: 'to run out [ガソリンが～: gasoline runs out]; to be lost, to disappear'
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
        vi: 'chán, không hay; vặt vãnh, không đáng kể (lý do, chuyện, ...)',
        en: 'boring, uninteresting; trivial (a reason, a matter, ...)'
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
        vi: '(trông như) sắp ~ đến nơi',
        en: '(looking) about to ~, at any moment'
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
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson43-hans',
      title: {
        vi: 'Hàng ngày có vẻ vui lắm',
        en: 'He seems to have fun every day'
      },
      summary: {
        vi: 'Chị Hayashi xem ảnh gia đình anh Schmidt và hỏi chuyện về vợ con anh.',
        en: "Ms. Hayashi looks at Mr. Schmidt's family photos and they talk about his wife and son."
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
          ja: 'この{写|しゃ}{真|しん}はだれですか？',
          meaning: {
            vi: 'Đây là ảnh của ai thế?',
            en: 'Who is this in the photo?'
          }
        },
        {
          speakerId: 'schmidt',
          ja: 'ハンスです。うちの{子|こ}どもです。これは{運|うん}{動|どう}{会|かい}の{写|しゃ}{真|しん}です。',
          meaning: {
            vi: 'Là Hans, con trai tôi đấy. Đây là ảnh chụp ở ngày hội thể thao.',
            en: "That's Hans, our son. This photo is from his school's sports day."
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
          ja: 'ええ。ハンスは{速|はや}く{走|はし}ります。{日|に}{本|ほん}の{小|しょう}{学|がっ}{校|こう}にも{慣|な}れて、{友|とも}{達|だち}もできて、{毎|まい}{日|にち}{楽|たの}しそうです。',
          meaning: {
            vi: 'Vâng. Hans chạy rất nhanh đấy. Cháu đã quen với trường tiểu học của Nhật, đã có bạn bè, nên hàng ngày có vẻ vui lắm.',
            en: "Yes. Hans runs fast. He's gotten used to his Japanese elementary school and made friends, and he seems to have fun every day."
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'よかったですね。そして、こちらは{奥|おく}さんですね。きれいですね。',
          meaning: {
            vi: 'Tốt quá nhỉ. Còn đây là vợ anh nhỉ? Chị nhà xinh quá.',
            en: "That's great. And this is your wife, right? She's beautiful."
          }
        },
        {
          speakerId: 'schmidt',
          ja: 'ありがとうございます。{妻|つま}はいろいろなことに{興|きょう}{味|み}があって、{一|いっ}{緒|しょ}にいると、{楽|たの}しいです。',
          meaning: {
            vi: 'Cảm ơn chị. Vợ tôi thích và quan tâm nhiều thứ, nên khi ở cùng nhau rất là thú vị.',
            en: "Thank you. My wife is interested in all kinds of things, so it's fun being with her."
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
          }
        },
        {
          speakerId: 'schmidt',
          ja: '{特|とく}に{歴|れき}{史|し}が{好|す}きで、{時|じ}{間|かん}があると、{古|ふる}い{町|まち}を{散|さん}{歩|ぽ}します。',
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
          ja: 'このケーキはおいしそうです。',
          meaning: {
            vi: 'Cái bánh này trông ngon quá.',
            en: 'This cake looks delicious.'
          }
        },
        {
          ja: '{雨|あめ}が{降|ふ}りそうです。',
          meaning: {
            vi: 'Trời có vẻ sắp mưa.',
            en: "It looks like it's going to rain."
          }
        }
      ],
      clozes: [
        {
          before: '{今|いま}にも{雨|あめ}が',
          answer: '{降|ふ}り',
          after: 'そうです。',
          distractors: ['{降|ふ}ります', '{降|ふ}って', '{降|ふ}れ'],
          meaning: {
            vi: 'Trời trông như sắp mưa đến nơi.',
            en: 'It looks like it could rain at any moment.'
          }
        },
        {
          before: 'この{料|りょう}{理|り}は',
          answer: '{辛|から}',
          after: 'そうです。',
          distractors: ['{辛|から}く', '{辛|から}くて', '{辛|から}いな'],
          meaning: {
            vi: 'Món này trông có vẻ cay.',
            en: 'This dish looks spicy.'
          }
        },
        {
          before: 'ワンさんは',
          answer: '{元|げん}{気|き}',
          after: 'そうです。',
          distractors: ['{元|げん}{気|き}な', '{元|げん}{気|き}に', '{元|げん}{気|き}の'],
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
        vi: 'Nhìn dấu hiệu trước mắt rồi đoán: "có vẻ sắp ~", "trông có vẻ ~".\n- Động từ: bỏ ます ({降|ふ}ります → {降|ふ}りそうです). Nói một việc có vẻ sắp xảy ra. Hay đi với {今|いま}にも (sắp ~ đến nơi), もうすぐ (sắp), これから (từ giờ).\n- Tính từ い: bỏ い ({辛|から}い → {辛|から}そうです). Riêng いい thành よさそうです.\n- Tính từ な: bỏ な ({丈|じょう}{夫|ぶ}な → {丈|じょう}{夫|ぶ}そうです).\n- Tính từ ở thể phủ định: đổi ない thành なさそうです ({辛|から}くない → {辛|から}くなさそうです, {丈|じょう}{夫|ぶ}じゃない → {丈|じょう}{夫|ぶ}じゃなさそうです).\nVới tính từ, đây là đoán theo vẻ ngoài, chưa biết thật ra thế nào. Chưa ăn thì nói おいしそうです, ăn rồi thì nói おいしいです. Điều nhìn là biết ngay (きれいな, かわいい, {赤|あか}い, ...) thì không dùng そうです, nói thẳng きれいです, かわいいです. かわいそうです có nghĩa khác: tội nghiệp.\nVới tâm trạng của người khác (うれしい, {悲|かな}しい, {寂|さび}しい, ...), không nói thẳng bằng tính từ mà phải thêm そうです:\nSai: {彼|かの}{女|じょ}は うれしいです。\nĐúng: {彼|かの}{女|じょ}は うれしそうです。\nKhác với でしょう (bài 32): でしょう đoán dựa trên điều mình biết, còn そうです đoán từ dấu hiệu đang thấy trước mắt.',
        en: 'You look at the signs in front of you and guess: "it looks like it is about to ~", "it looks ~".\n- Verbs: drop ます ({降|ふ}ります → {降|ふ}りそうです). Something looks about to happen. Often used with {今|いま}にも (at any moment), もうすぐ (soon) and これから (from now on).\n- い-adjectives: drop い ({辛|から}い → {辛|から}そうです). Only いい changes, to よさそうです.\n- な-adjectives: drop な ({丈|じょう}{夫|ぶ}な → {丈|じょう}{夫|ぶ}そうです).\n- Adjectives in the negative: change ない to なさそうです ({辛|から}くない → {辛|から}くなさそうです, {丈|じょう}{夫|ぶ}じゃない → {丈|じょう}{夫|ぶ}じゃなさそうです).\nWith an adjective, you guess from how something looks, without knowing what it is really like. Say おいしそうです before you eat, and おいしいです once you have tasted it. For what you can tell just by looking (きれいな, かわいい, {赤|あか}い, ...), do not use そうです. Just say きれいです or かわいいです. かわいそうです means something else: you feel sorry for someone ("poor thing").\nFor how another person feels (うれしい, {悲|かな}しい, {寂|さび}しい, ...), do not use the adjective alone. Add そうです:\nWrong: {彼|かの}{女|じょ}は うれしいです。\nRight: {彼|かの}{女|じょ}は うれしそうです。\nHow it differs from でしょう (Lesson 32): でしょう is a guess based on what you know, while そうです is a guess from the signs you can see now.'
      },

      examples: [
        {
          ja: '{今|いま}にも{雨|あめ}が{降|ふ}りそうです。',
          meaning: {
            vi: 'Trời có vẻ sắp mưa đến nơi rồi.',
            en: "It looks like it's going to rain at any moment."
          }
        },
        {
          ja: 'もうすぐ{桜|さくら}が{咲|さ}きそうです。',
          meaning: {
            vi: 'Hoa anh đào trông có vẻ sắp nở.',
            en: 'The cherry blossoms look like they will bloom soon.'
          }
        },
        {
          ja: 'この{料|りょう}{理|り}は{辛|から}そうです。',
          meaning: {
            vi: 'Món ăn này có vẻ cay.',
            en: 'This food looks spicy.'
          }
        },
        {
          ja: 'これから{寒|さむ}くなりそうです。',
          meaning: {
            vi: 'Có vẻ từ giờ trời sẽ lạnh dần.',
            en: "It looks like it's going to get colder from now on."
          }
        },
        {
          ja: 'この{机|つくえ}は{丈|じょう}{夫|ぶ}そうです。',
          meaning: {
            vi: 'Cái bàn này trông có vẻ chắc chắn.',
            en: 'This desk looks sturdy.'
          }
        },
        {
          ja: 'このアルバイトはよさそうです。',
          meaning: {
            vi: 'Việc làm thêm này có vẻ tốt.',
            en: 'This part-time job looks good.'
          }
        },
        {
          ja: '{彼|かの}{女|じょ}はうれしそうです。',
          meaning: {
            vi: 'Cô ấy trông có vẻ vui.',
            en: 'She looks happy.'
          }
        }
      ]
    },
    {
      pattern: 'V-て {来|き}ます',
      flashcardSentences: [
        {
          ja: 'ちょっと{飲|の}み{物|もの}を{買|か}って{来|き}ます。',
          meaning: {
            vi: 'Tôi đi mua đồ uống một chút rồi quay lại.',
            en: "I'm just going to buy some drinks. I'll be right back."
          }
        }
      ],

      clozes: [
        {
          before: 'ちょっとたばこを',
          answer: '{買|か}って',
          after: '{来|き}ます。',
          distractors: ['{買|か}いて', '{買|か}う', '{買|か}った'],
          meaning: {
            vi: 'Tôi đi mua thuốc lá một chút rồi về.',
            en: "I'm just going to buy some cigarettes. I'll be right back."
          }
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}へ{行|い}って',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['{行|い}きます', 'なります', 'します'],
          meaning: {
            vi: 'Tôi đi đến bưu điện rồi về.',
            en: "I'll go to the post office and come back."
          }
        },
        {
          before: 'スーパー',
          answer: 'で',
          after: '{牛|ぎゅう}{乳|にゅう}を{買|か}って{来|き}ます。',
          distractors: ['に', 'へ', 'を'],
          meaning: {
            vi: 'Tôi đi đến siêu thị mua sữa rồi về.',
            en: "I'll go buy some milk at the supermarket and come back."
          }
        }
      ],
      title: {
        vi: 'Đi làm gì đó rồi về (V-て {来|き}ます)',
        en: 'Go do something and come back (V-て {来|き}ます)'
      },
      explanation: {
        vi: 'V-て {来|き}ます: đi đâu đó làm một việc rồi quay về.\n- Nơi làm việc đó đi với で: スーパーで {買|か}って {来|き}ます.\n- Lấy thứ gì từ nơi đó về thì dùng から (hay đi với {取|と}って, {持|も}って, {運|はこ}んで): {台|だい}{所|どころ}から {取|と}って {来|き}ます.\n- Không cần nói đi làm gì: N へ {行|い}って {来|き}ます.\n- Không cần nói đi đâu, làm gì: {出|で}かけて {来|き}ます.\nKhác với V-ます に {行|い}きます (bài 13): {買|か}いに {行|い}きます chỉ nói đi để mua, còn {買|か}って {来|き}ます nói cả việc quay về.',
        en: 'V-て {来|き}ます means to go somewhere, do something and come back.\n- The place where you do it takes で: スーパーで {買|か}って {来|き}ます.\n- When you bring something back from that place, use から (often with {取|と}って, {持|も}って or {運|はこ}んで): {台|だい}{所|どころ}から {取|と}って {来|き}ます.\n- No need to say what you will do there: N へ {行|い}って {来|き}ます.\n- No need to say where you are going or why: {出|で}かけて {来|き}ます.\nHow it differs from V-ます に {行|い}きます (Lesson 13): {買|か}いに {行|い}きます only says you go in order to buy something, while {買|か}って {来|き}ます also says you come back.'
      },

      examples: [
        {
          ja: 'ちょっとたばこを{買|か}って{来|き}ます。',
          meaning: {
            vi: 'Tôi đi mua thuốc lá một chút rồi về.',
            en: "I'm just going to buy some cigarettes. I'll be right back."
          }
        },
        {
          ja: 'スーパーで{牛|ぎゅう}{乳|にゅう}を{買|か}って{来|き}ます。',
          meaning: {
            vi: 'Tôi ra siêu thị mua sữa rồi về.',
            en: "I'm going to the supermarket to buy some milk, and then I'll be back."
          }
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}へ{行|い}って{来|き}ます。',
          meaning: {
            vi: 'Tôi đi đến bưu điện (rồi về).',
            en: "I'm going to the post office (and coming back)."
          }
        },
        {
          ja: '{台|だい}{所|どころ}からコップを{取|と}って{来|き}ます。',
          meaning: {
            vi: 'Tôi vào bếp lấy cái cốc rồi quay lại.',
            en: "I'll go get a glass from the kitchen."
          }
        },
        {
          ja: 'ちょっと{出|で}かけて{来|き}ます。',
          meaning: {
            vi: 'Tôi ra ngoài một chút rồi về.',
            en: "I'm going out for a bit. I'll be back."
          }
        }
      ]
    },
    {
      pattern: 'V-て くれませんか',
      flashcardSentences: [
        {
          ja: '{窓|まど}を{閉|し}めてくれませんか？',
          meaning: {
            vi: 'Anh/Chị đóng cửa sổ giúp tôi được không? (nhờ người quen, lịch sự vừa phải)',
            en: 'Could you close the window for me? (asking someone you know, moderately polite)'
          }
        }
      ],
      clozes: [
        {
          before: 'お{弁|べん}{当|とう}を{買|か}って{来|き}て',
          answer: 'くれませんか',
          after: '？',
          distractors: ['くださいか', 'くれてください', 'くれましょうか'],
          meaning: {
            vi: 'Anh/Chị mua giúp tôi hộp cơm được không? (nhờ đồng nghiệp)',
            en: 'Could you go buy me a boxed lunch? (asking a coworker)'
          }
        },
        {
          before: 'ちょっと',
          answer: '{手|て}{伝|つだ}ってくれませんか',
          after: '？',
          distractors: [
            '{手|て}{伝|つだ}うくれませんか',
            '{手|て}{伝|つだ}いくれませんか',
            '{手|て}{伝|つだ}ってくださいか'
          ],
          meaning: {
            vi: 'Anh/Chị giúp tôi một chút được không? (nhờ đồng nghiệp)',
            en: 'Could you help me for a moment? (asking a coworker)'
          }
        },
        {
          before: 'その{窓|まど}を',
          answer: '{閉|し}めて',
          after: 'くれませんか？',
          distractors: ['{閉|し}まって', '{閉|し}めって', '{閉|し}めた'],
          meaning: {
            vi: 'Anh/Chị đóng giúp tôi cái cửa sổ đó được không?',
            en: 'Could you close that window for me?'
          }
        }
      ],
      title: {
        vi: '~ giúp tôi được không? (V-て くれませんか)',
        en: 'Could you ~ for me? (V-て くれませんか)'
      },
      explanation: {
        vi: 'V-て くれませんか là lời nhờ lịch sự hơn 〜て ください (bài 14), nhưng không bằng 〜て いただけませんか (bài 26) và 〜て くださいませんか (bài 41).\nDùng với người ngang hàng (bạn bè, đồng nghiệp) hoặc người dưới mình.',
        en: 'V-て くれませんか is a more polite request than 〜て ください (Lesson 14), but less polite than 〜て いただけませんか (Lesson 26) and 〜て くださいませんか (Lesson 41).\nUse it with your equals (friends, coworkers) or with people below you in rank or age.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{弁|べん}{当|とう}を{買|か}って{来|き}てくれませんか？',
            meaning: {
              vi: 'Anh mua giúp tôi hộp cơm được không?',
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
              vi: 'Vâng, được chứ.',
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
