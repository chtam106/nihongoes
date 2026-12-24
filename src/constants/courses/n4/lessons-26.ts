import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 26 (〜んです, 〜ていただけませんか, 〜たら いいですか). */
export const n4Lesson26: Lesson = {
  id: 'lesson-26',
  number: 26,
  title: {
    en: 'Why are you late?',
    vi: 'Sao bạn đến muộn thế?'
  },
  focus: {
    en: 'Explain reasons with 〜んです, make polite requests with 〜ていただけませんか, and ask for advice with 〜たら いいですか.',
    vi: 'Giải thích lý do với 〜んです, nhờ vả lịch sự với 〜ていただけませんか, và hỏi lời khuyên với 〜たら いいですか.'
  },
  vocab: [
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to examine (a patient), to check', vi: 'khám (bệnh), kiểm tra' }
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to look for, to search', vi: 'tìm, tìm kiếm' }
    },
    {
      word: '{遅|おく}れます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be late [時間に～: for the set time]',
        vi: 'đến muộn, bị trễ [時間に～: trễ giờ]'
      }
    },
    {
      word: '{間|ま}に{合|あ}います',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be in time, to make it [会議に～: for a meeting]',
        vi: 'kịp giờ, đến kịp [会議に～: kịp cuộc họp]'
      }
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: { en: 'to do (more casual than します)', vi: 'làm (thân mật hơn します)' }
    },
    {
      word: '{拾|ひろ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to pick up', vi: 'nhặt, lượm' }
    },
    {
      word: '{連|れん}{絡|らく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to contact, to get in touch', vi: 'liên lạc' }
    },
    {
      word: '{気|き}{分|ぶん}がいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'to feel fine, to feel well', vi: 'thấy khỏe, thấy dễ chịu' }
    },
    {
      word: '{気|き}{分|ぶん}が{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'to feel unwell', vi: 'khó chịu trong người, thấy không khỏe' }
    },
    {
      word: '{運|うん}{動|どう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'sports day, athletic meet', vi: 'hội thao, ngày hội thể thao' }
    },
    {
      word: '{盆|ぼん}{踊|おど}り',
      partOfSpeech: 'noun',
      meaning: {
        en: 'Bon dance (danced at summer festivals)',
        vi: 'điệu múa Bon (ở lễ hội mùa hè)'
      }
    },
    {
      word: 'フリーマーケット',
      partOfSpeech: 'noun',
      meaning: { en: 'flea market', vi: 'flea market - chợ đồ cũ, chợ trời' }
    },
    {
      word: '{場|ば}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'place, location', vi: 'địa điểm, chỗ' }
    },
    {
      word: 'ボランティア',
      partOfSpeech: 'noun',
      meaning: { en: 'volunteer', vi: 'volunteer - tình nguyện viên' }
    },
    {
      word: '{財|さい}{布|ふ}',
      partOfSpeech: 'noun',
      meaning: { en: 'wallet, purse', vi: 'cái ví (đựng tiền)' }
    },
    {
      word: 'ごみ',
      partOfSpeech: 'noun',
      meaning: { en: 'trash, garbage', vi: 'rác' }
    },
    {
      word: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}',
      partOfSpeech: 'noun',
      meaning: { en: 'National Diet Building', vi: 'Tòa nhà Quốc hội' }
    },
    {
      word: '{平|へい}{日|じつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'weekday', vi: 'ngày thường (thứ hai đến thứ sáu)' }
    },
    {
      word: '～{弁|べん}',
      partOfSpeech: 'suffix',
      meaning: {
        en: '~ dialect (大阪弁: Osaka dialect)',
        vi: 'giọng ~, tiếng địa phương ~ (大阪弁: giọng Osaka)'
      }
    },
    {
      word: '{今|こん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: { en: 'next time, soon; this time', vi: 'lần tới, sắp tới; lần này (mới đây)' }
    },
    {
      word: 'ずいぶん',
      partOfSpeech: 'adverb',
      meaning: { en: 'quite, very (more than expected)', vi: 'khá là, rất (hơn mình nghĩ)' }
    },
    {
      word: '{直|ちょく}{接|せつ}',
      partOfSpeech: 'adverb',
      meaning: { en: 'directly', vi: 'trực tiếp, thẳng (không qua ai, không ghé đâu)' }
    },
    {
      word: 'いつでも',
      partOfSpeech: 'adverb',
      meaning: { en: 'anytime', vi: 'lúc nào cũng được, bất cứ lúc nào' }
    },
    {
      word: 'どこでも',
      partOfSpeech: 'adverb',
      meaning: { en: 'anywhere', vi: 'ở đâu cũng được, bất cứ đâu' }
    },
    {
      word: 'だれでも',
      partOfSpeech: 'pronoun',
      meaning: { en: 'anyone', vi: 'ai cũng được, bất cứ ai' }
    },
    {
      word: '{何|なん}でも',
      partOfSpeech: 'pronoun',
      meaning: { en: 'anything', vi: 'cái gì cũng được, bất cứ cái gì' }
    },
    {
      word: 'こんな～',
      partOfSpeech: 'determiner',
      meaning: {
        en: '~ like this (こんな 本: a book like this)',
        vi: '~ như thế này (こんな 本: sách như thế này)'
      }
    },
    {
      word: 'そんな～',
      partOfSpeech: 'determiner',
      meaning: { en: '~ like that (near the listener)', vi: '~ như thế đó (gần người nghe)' }
    },
    {
      word: 'あんな～',
      partOfSpeech: 'determiner',
      meaning: {
        en: '~ like that (far from both speaker and listener)',
        vi: '~ như thế kia (xa cả người nói và người nghe)'
      }
    },
    {
      word: '{片|かた}づきます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be put in order, to be tidied up [荷物が～: belongings]',
        vi: 'được dọn gọn, dọn xong [荷物が～: đồ đạc]'
      }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to put out [ごみを～: trash]', vi: 'đổ, đem ra chỗ để [ごみを～: rác]' }
    },
    {
      word: '{燃|も}えるごみ',
      partOfSpeech: 'noun',
      meaning: { en: 'burnable trash', vi: 'rác cháy được' }
    },
    {
      word: '{置|お}き{場|ば}',
      partOfSpeech: 'noun',
      meaning: { en: 'place to put things', vi: 'chỗ để (đồ, rác)' }
    },
    {
      word: '{横|よこ}',
      partOfSpeech: 'noun',
      meaning: { en: 'side, beside', vi: 'bên cạnh, bên hông (của tòa nhà, đồ vật)' }
    },
    {
      word: '{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: { en: 'bottle', vi: 'cái chai, chai lọ' }
    },
    {
      word: '{缶|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'can', vi: 'lon (nước, đồ hộp)' }
    },
    {
      word: 'ガス',
      partOfSpeech: 'noun',
      meaning: { en: 'gas', vi: 'khí ga' }
    },
    {
      word: '～{会|がい}{社|しゃ}',
      partOfSpeech: 'suffix',
      meaning: {
        en: '~ company (ガス会社: gas company)',
        vi: 'công ty ~ (ガス会社: công ty khí ga)'
      }
    },
    {
      word: '{宇|う}{宙|ちゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'universe, space', vi: 'vũ trụ' }
    },
    {
      word: '～{様|さま}',
      partOfSpeech: 'suffix',
      meaning: { en: 'Mr./Mrs./Ms. ~ (honorific)', vi: 'ông/bà/ngài ~ (kính ngữ)' }
    },
    {
      word: '{宇|う}{宙|ちゅう}{船|せん}',
      partOfSpeech: 'noun',
      meaning: { en: 'spaceship', vi: 'tàu vũ trụ' }
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'scary, frightening', vi: 'đáng sợ, sợ' }
    },
    {
      word: '{宇|う}{宙|ちゅう}ステーション',
      partOfSpeech: 'noun',
      meaning: { en: 'space station', vi: 'trạm vũ trụ' }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to differ, to be different', vi: 'khác, khác nhau' }
    },
    {
      word: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}',
      partOfSpeech: 'noun',
      meaning: { en: 'astronaut', vi: 'nhà du hành vũ trụ' }
    }
  ],
  phrases: [
    {
      word: 'どう したんですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What is the matter?', vi: 'Có chuyện gì vậy?' }
    },
    {
      word: 'どう したら いいですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What should I do?', vi: 'Tôi phải làm thế nào?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson26-wallet',
      title: { en: 'I cannot find my wallet', vi: 'Tôi không thấy ví đâu' },
      speakers: [
        { id: 'yamamoto', name: '山本', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamamoto',
          ja: 'あのう、どう したんですか。',
          meaning: { en: 'Excuse me, what is the matter?', vi: 'Xin lỗi, anh có chuyện gì vậy ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{財|さい}{布|ふ}が ないんです。フリーマーケットで {買|か}い{物|もの}して いる とき、あったんですが……。',
          meaning: {
            en: 'I cannot find my wallet. I had it when I was shopping at the flea market...',
            vi: 'Tôi không thấy ví đâu. Lúc mua đồ ở chợ đồ cũ thì vẫn còn...'
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'どんな {財|さい}{布|ふ}ですか。',
          meaning: { en: 'What kind of wallet is it?', vi: 'Ví như thế nào ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{黒|くろ}い {財|さい}{布|ふ}です。{中|なか}に カードも あるんです。どう したら いいですか。',
          meaning: {
            en: 'It is a black wallet. There is a card in it too. What should I do?',
            vi: 'Ví màu đen. Trong đó còn có cả thẻ nữa. Tôi phải làm thế nào?'
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'すぐ {銀|ぎん}{行|こう}に {連|れん}{絡|らく}したら いいですよ。',
          meaning: {
            en: 'You should contact the bank right away.',
            vi: 'Anh nên liên lạc ngay với ngân hàng.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{財|さい}{布|ふ}は どこで {探|さが}したら いいですか。',
          meaning: {
            en: 'OK. Where should I look for the wallet?',
            vi: 'Vâng. Còn ví thì tôi nên tìm ở đâu ạ?'
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ごみ{置|お}き{場|ば}の {横|よこ}に {事|じ}{務|む}{所|しょ}が あります。{財|さい}{布|ふ}を {拾|ひろ}った {人|ひと}は、そこへ {持|も}って {行|い}きますから。',
          meaning: {
            en: 'There is an office next to the trash area. People who pick up a wallet take it there.',
            vi: 'Bên cạnh chỗ để rác có văn phòng. Ai nhặt được ví cũng đem đến đó mà.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。この {場|ば}{所|しょ}は {初|はじ}めてなんですが、いっしょに {行|い}って いただけませんか。',
          meaning: {
            en: 'I see. It is my first time here. Could you come with me?',
            vi: 'Vậy ạ. Tôi mới đến đây lần đầu, chị đi cùng tôi được không ạ?'
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ええ、いいですよ。{私|わたし}は ボランティアなんです。こちらへ どうぞ。',
          meaning: {
            en: 'Sure. I am a volunteer here. This way, please.',
            vi: 'Vâng, được chứ. Tôi là tình nguyện viên mà. Mời anh đi lối này.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      flashcardSentences: [
        {
          ja: 'どうしたんですか。',
          meaning: {
            en: "What's wrong? (asking about the situation, with concern)",
            vi: 'Bạn sao vậy? (hỏi tình huống, giọng quan tâm)'
          }
        },
        {
          ja: 'かぜを {引|ひ}いたんです。',
          meaning: {
            en: 'I\'ve caught a cold. (explaining, answer to "What\'s wrong?")',
            vi: 'Tôi bị cảm. (giải thích lý do, trả lời câu "Bạn sao vậy?")'
          }
        },
        {
          ja: 'すてきな {時|と}{計|けい}ですね。どこで {買|か}ったんですか。',
          meaning: {
            en: 'Nice watch. Where did you buy it? (you saw it and want to know more)',
            vi: 'Đồng hồ đẹp quá. Bạn mua ở đâu thế? (thấy món đồ, muốn biết thêm)'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は {暇|ひま}なんです。',
          meaning: {
            en: "I'm free on Sunday, you see. (explaining)",
            vi: 'Chủ nhật tôi rảnh mà. (giải thích)'
          }
        }
      ],
      clozes: [
        {
          before: '{明日|あした}から {旅|りょ}{行|こう}に {行|い}く',
          answer: 'んです',
          after: '。',
          distractors: ['なんです', 'んですか', 'ます'],
          meaning: {
            en: "I'm going on a trip from tomorrow, you see. (explaining)",
            vi: 'Từ mai tôi đi du lịch đấy. (giải thích)'
          }
        },
        {
          before: '{今日|きょう}は {休|やす}み',
          answer: 'なん',
          after: 'です。',
          distractors: ['ん', 'だん', 'の'],
          meaning: {
            en: 'Today is a day off, you see. (explaining)',
            vi: 'Hôm nay là ngày nghỉ mà. (giải thích)'
          }
        },
        {
          before: '「どうして {遅|おく}れたんですか。」「バスが ',
          answer: '{来|こ}なかった',
          after: 'んです。」',
          distractors: ['{来|こ}ない', '{来|こ}なかったです', '{来|き}ませんでした'],
          meaning: {
            en: "Why were you late? - The bus didn't come.",
            vi: 'Sao bạn đến muộn vậy? - Vì xe buýt không đến.'
          }
        }
      ],
      highlights: ['ん', 'です'],
      title: { en: 'Explanatory form (〜んです)', vi: 'Thể giải thích (〜んです)' },
      explanation: {
        en: 'Use plain form + んです to explain: to give a reason, or to say more about what was just mentioned. In speech use んです, in writing のです. When you only state a fact and explain nothing, do not use it: introduce yourself with {私|わたし}は ミラーです, not ミラーなんです.\n- Verbs: plain form ({行|い}くんです, {行|い}ったんです).\n- い-adjectives: unchanged ({痛|いた}いんです).\n- な-adjectives: keep な ({暇|ひま}なんです).\n- Nouns: add な ({休|やす}みなんです).\nOnly だ (the plain form of です) becomes な. Negative and past stay as they are ({休|やす}みじゃ ないんです, {休|やす}みだったんです).',
        vi: 'Dùng thể thường + んです khi muốn giải thích: nêu lý do, hoặc nói rõ thêm về điều vừa nhắc tới. Khi nói dùng んです, khi viết dùng のです. Chỉ kể một sự thật mà không giải thích gì thì không dùng: tự giới thiệu là {私|わたし}は ミラーです, không nói ミラーなんです.\n- Động từ: thể thường ({行|い}くんです, {行|い}ったんです).\n- Tính từ い: giữ nguyên ({痛|いた}いんです).\n- Tính từ な: giữ な ({暇|ひま}なんです).\n- Danh từ: thêm な ({休|やす}みなんです).\nChỉ だ (thể thường của です) mới đổi thành な. Phủ định và quá khứ giữ nguyên ({休|やす}みじゃ ないんです, {休|やす}みだったんです).'
      },

      examples: [
        {
          ja: '{明日|あした}から {旅|りょ}{行|こう}に {行|い}くんです。',
          meaning: {
            en: 'From tomorrow I am going on a trip. (explaining my plans)',
            vi: 'Từ ngày mai tôi đi du lịch. (giải thích kế hoạch)'
          }
        },
        {
          ja: 'ちょっと {気|き}{分|ぶん}が {悪|わる}いんです。',
          meaning: { en: 'I feel a bit unwell.', vi: 'Tôi thấy hơi khó chịu trong người.' }
        },
        {
          ja: 'カラオケは {好|す}きじゃ ないんです。',
          meaning: {
            en: 'I do not like karaoke. (explaining why I do not go)',
            vi: 'Tôi không thích karaoke. (giải thích vì sao không đi)'
          }
        },
        {
          ja: '{今日|きょう}は {休|やす}みなんです。',
          meaning: { en: 'I have the day off today, you see.', vi: 'Hôm nay tôi được nghỉ mà.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask with 〜んですか when you want the listener to explain something you have just seen or heard: to check it ({雨|あめ}が {降|ふ}って いるんですか), to ask for more (どこで {買|か}ったんですか), to ask why (どうして {遅|おく}れたんですか), or to ask what is wrong (どう したんですか). Using it when there is no need can sound pushy. Answer with 〜んです when you give a reason. When you only give a piece of information, answer as usual ({駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました).',
          vi: 'Hỏi bằng 〜んですか khi muốn người nghe giải thích điều mình vừa thấy hay nghe: hỏi cho chắc ({雨|あめ}が {降|ふ}って いるんですか), hỏi thêm (どこで {買|か}ったんですか), hỏi lý do (どうして {遅|おく}れたんですか), hay hỏi chuyện gì xảy ra (どう したんですか). Không có gì cần giải thích mà vẫn hỏi 〜んですか thì dễ làm người nghe khó chịu. Khi nêu lý do thì trả lời bằng 〜んです. Khi chỉ cho biết thông tin thì trả lời bình thường ({駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました).'
        },

        examples: [
          {
            ja: 'どうして {遅|おく}れたんですか。',
            meaning: { en: 'Why are you late?', vi: 'Sao anh/chị đến muộn?' },

            dialogueGroup: 'qa-26-1-1'
          },
          {
            ja: 'バスが {来|こ}なかったんです。',
            meaning: { en: 'Because the bus did not come.', vi: 'Vì xe buýt không đến.' },

            dialogueGroup: 'qa-26-1-1'
          },
          {
            ja: 'すてきな {靴|くつ}ですね。どこで {買|か}ったんですか。',
            meaning: {
              en: 'Nice shoes. Where did you buy them?',
              vi: 'Đôi giày đẹp quá. Anh/chị mua ở đâu thế?'
            },

            dialogueGroup: 'qa-26-1-2'
          },
          {
            ja: '{駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました。',
            meaning: {
              en: 'At the shop in front of the station.',
              vi: 'Tôi mua ở cửa hàng trước nhà ga.'
            },

            dialogueGroup: 'qa-26-1-2'
          }
        ]
      }
    },
    {
      pattern: 'Plain form ＋ んですが',
      flashcardSentences: [
        {
          ja: '{切|きっ}{符|ぷ}の {買|か}い{方|かた}が わからないんですが、{教|おし}えて ください。',
          meaning: {
            en: "I don't know how to buy a ticket. Please show me. (explain your situation before asking)",
            vi: 'Tôi không biết cách mua vé, xin chỉ cho tôi với. (nói hoàn cảnh trước khi nhờ)'
          }
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}が {出|で}ない',
          answer: 'んですが',
          after: '……。',
          distractors: ['んですから', 'ですが', 'んですか'],
          meaning: {
            en: "The hot water isn't coming out... (leading into a request)",
            vi: 'Nước nóng không chảy ra ạ... (mở đầu để nhờ giúp)'
          }
        },
        {
          before: '{頭|あたま}が ',
          answer: '{痛|いた}い',
          after: 'んですが、{帰|かえ}っても いいですか。',
          distractors: ['{痛|いた}いな', '{痛|いた}かった', '{痛|いた}くて'],
          meaning: {
            en: 'I have a headache. May I go home?',
            vi: 'Tôi bị đau đầu, tôi về được không ạ?'
          }
        },
        {
          before: '{来|らい}{週|しゅう} {友|とも}{達|だち}と スキーに {行|い}く',
          answer: 'んですが',
          after: '、ミラーさんも いっしょに {行|い}きませんか。',
          distractors: ['んですから', 'んですか', 'ですが'],
          meaning: {
            en: "I'm going skiing with friends next week. Would you like to come too, Mr. Miller?",
            vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller có muốn đi cùng không?'
          }
        }
      ],
      highlights: ['ん', 'です', 'が'],
      title: { en: 'Softening before a request (〜んですが)', vi: 'Mở đầu nhẹ nhàng (〜んですが)' },
      explanation: {
        en: '〜んですが explains your situation first, before a request, an invitation or asking permission. It attaches the same way as 〜んです. This が does not mean "but", it only softens the start. When the listener can guess the rest, it may be left unsaid.',
        vi: 'Dùng 〜んですが để nói hoàn cảnh của mình trước, rồi mới nhờ, mời hoặc xin phép. Cách ghép giống 〜んです. が ở đây không có nghĩa là "nhưng", chỉ để mở lời cho nhẹ nhàng. Khi người nghe tự đoán được phần sau thì có thể bỏ lửng.'
      },
      examples: [
        {
          ja: 'お{湯|ゆ}が {出|で}ないんですが……。',
          meaning: {
            en: 'The hot water is not coming out... (please have a look)',
            vi: 'Nước nóng không chảy ra ạ... (nhờ xem giúp)'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{頭|あたま}が {痛|いた}いんですが、{帰|かえ}っても いいですか。',
            meaning: {
              en: 'I have a headache. May I go home?',
              vi: 'Tôi bị đau đầu, tôi về được không ạ?'
            },

            dialogueGroup: 'qa-26-2-1'
          },
          {
            ja: 'ええ、いいですよ。お{大|だい}{事|じ}に。',
            meaning: { en: 'Sure. Take care.', vi: 'Vâng, được chứ. Giữ gìn sức khỏe nhé.' },

            dialogueGroup: 'qa-26-2-1'
          },
          {
            ja: '{来|らい}{週|しゅう} {友|とも}{達|だち}と スキーに {行|い}くんですが、ミラーさんも いっしょに {行|い}きませんか。',
            meaning: {
              en: 'I am going skiing with friends next week - would you like to join, Mr. Miller?',
              vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller đi cùng không?'
            },

            dialogueGroup: 'qa-26-2-2'
          },
          {
            ja: 'ええ、ぜひ。',
            meaning: { en: "Yes, I'd love to.", vi: 'Vâng, nhất định rồi.' },
            dialogueGroup: 'qa-26-2-2'
          }
        ]
      }
    },
    {
      pattern: 'V-て いただけませんか',
      flashcardSentences: [
        {
          ja: 'この {漢|かん}{字|じ}の {読|よ}み{方|かた}を {教|おし}えて いただけませんか。',
          meaning: {
            en: 'Could you tell me how to read this kanji? (very polite request)',
            vi: 'Anh có thể chỉ cho tôi cách đọc chữ kanji này được không? (nhờ rất lịch sự)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートを {見|み}て ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'もらいませんか', 'あげませんか'],
          meaning: {
            en: 'Could you please look at my report?',
            vi: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?'
          }
        },
        {
          before: 'いい {先|せん}{生|せい}を ',
          answer: '{紹|しょう}{介|かい}して',
          after: ' いただけませんか。',
          distractors: [
            '{紹|しょう}{介|かい}し',
            '{紹|しょう}{介|かい}する',
            '{紹|しょう}{介|かい}した'
          ],
          meaning: {
            en: 'Could you introduce me to a good teacher?',
            vi: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?'
          }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}の {手|て}{紙|がみ}を ',
          answer: '{直|なお}して',
          after: ' いただけませんか。',
          distractors: ['{直|なお}しって', '{直|なお}すて', '{直|なお}した'],
          meaning: {
            en: 'Could you correct my letter in Japanese?',
            vi: 'Anh/chị sửa giúp tôi lá thư tiếng Nhật được không ạ?'
          }
        }
      ],
      highlights: ['て', 'いただけません', 'か'],
      title: {
        en: 'Polite request (〜ていただけませんか)',
        vi: 'Nhờ vả lịch sự (〜ていただけませんか)'
      },
      explanation: {
        en: 'V-て いただけませんか is a polite request, literally "could I receive you doing V?". It asks rather than tells, so it is softer than 〜てください; use it with superiors, strangers, or for a big favor. It often follows 〜んですが. It must be いただけませんか (the potential form, lesson 27), not いただきませんか. To agree, say ええ、いいですよ. To refuse softly, say すみません and give the reason.',
        vi: 'V-て いただけませんか là lời nhờ lịch sự, nghĩa đen là "tôi có thể được anh/chị làm V cho không?". Đây là hỏi chứ không phải bảo, nên nhẹ hơn 〜てください. Dùng với người trên, người lạ, hoặc khi nhờ việc lớn. Thường đi sau 〜んですが. Phải nói いただけませんか (thể khả năng, học ở bài 27), không nói いただきませんか. Đồng ý thì nói ええ、いいですよ. Từ chối khéo thì nói すみません rồi nêu lý do.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'レポートを {見|み}て いただけませんか。',
            meaning: {
              en: 'Could you please look at my report?',
              vi: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?'
            },

            dialogueGroup: 'qa-26-3-1'
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: { en: 'Sure.', vi: 'Vâng, được chứ.' },
            dialogueGroup: 'qa-26-3-1'
          },
          {
            ja: 'いい {先|せん}{生|せい}を {紹|しょう}{介|かい}して いただけませんか。',
            meaning: {
              en: 'Could you introduce me to a good teacher?',
              vi: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?'
            },

            dialogueGroup: 'qa-26-3-2'
          },
          {
            ja: 'すみません、{今|いま} ちょっと {忙|いそが}しいんです。',
            meaning: {
              en: "Sorry, I'm a bit busy right now.",
              vi: 'Xin lỗi, bây giờ tôi hơi bận.'
            },

            dialogueGroup: 'qa-26-3-2'
          }
        ]
      }
    },
    {
      pattern: 'Question word ＋ V-たら いいですか',
      flashcardSentences: [
        {
          ja: 'どこで {切|きっ}{符|ぷ}を {買|か}ったら いいですか。',
          meaning: {
            en: 'Where should I buy a ticket? (asking for advice, the usual conversational way)',
            vi: 'Tôi nên mua vé ở đâu? (xin lời khuyên, cách nói thường dùng khi trò chuyện)'
          }
        },
        {
          ja: '{駅|えき}で {買|か}ったら いいですよ。',
          meaning: {
            en: 'You can buy it at the station. (answer to "Where should I buy a ticket?")',
            vi: 'Bạn mua ở nhà ga là được. (trả lời câu "Tôi nên mua vé ở đâu?")'
          }
        }
      ],

      clozes: [
        {
          before: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を {見|けん}{学|がく}したいんですが、',
          answer: 'どう',
          after: ' したら いいですか。',
          distractors: ['どこ', 'どうして', 'どの'],
          meaning: {
            en: 'I want to visit the Diet Building. What should I do?',
            vi: 'Tôi muốn tham quan tòa nhà quốc hội, tôi nên làm thế nào?'
          }
        },
        {
          before: 'どう ',
          answer: 'したら',
          after: ' いいですか。',
          distractors: ['しても', 'しては', 'して'],
          meaning: { en: 'What should I do?', vi: 'Tôi nên làm thế nào?' }
        },
        {
          before:
            '「どこで {切|きっ}{符|ぷ}を {買|か}ったら いいですか。」「あの {機|き}{械|かい}で ',
          answer: '{買|か}ったら',
          after: ' いいですよ。」',
          distractors: ['{買|か}いたら', '{買|か}いったら', '{買|か}ったり'],
          meaning: {
            en: 'Where should I buy a ticket? - You can buy one at that machine.',
            vi: 'Tôi nên mua vé ở đâu? - Bạn mua ở cái máy kia là được.'
          }
        }
      ],
      highlights: ['たら', 'いい', 'です', 'か'],
      title: {
        en: 'Asking for advice (question word + V-たら いいですか)',
        vi: 'Hỏi lời khuyên (từ để hỏi + V-たら いいですか)'
      },
      explanation: {
        en: 'Use a question word (どこ, いつ, {何|なに}, どう...) + V-たら いいですか when you do not know what to do and want the listener to advise or show you. V-たら is the form learned in lesson 25, so the question literally means "if I do what, will it be all right?".',
        vi: 'Dùng từ để hỏi (どこ, いつ, {何|なに}, どう...) + V-たら いいですか khi không biết phải làm thế nào và muốn người nghe khuyên hoặc chỉ cho mình. V-たら là thể đã học ở bài 25, nên nghĩa đen của câu hỏi là "làm gì thì được?".'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Advise with V-たら いいですよ. You can also simply give the information (あの {店|みせ}が {安|やす}いですよ).',
          vi: 'Khuyên thì dùng V-たら いいですよ. Cũng có thể chỉ cần cho biết thông tin (あの {店|みせ}が {安|やす}いですよ).'
        },
        examples: [
          {
            ja: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を {見|けん}{学|がく}したいんですが、どう したら いいですか。',
            meaning: {
              en: 'I want to tour the Diet Building - what should I do?',
              vi: 'Tôi muốn tham quan tòa nhà quốc hội, tôi phải làm thế nào?'
            },

            dialogueGroup: 'qa-26-4-1'
          },
          {
            ja: '{直|ちょく}{接|せつ} {行|い}ったら いいですよ。{平|へい}{日|じつ}は いつでも {見|けん}{学|がく}する ことが できます。',
            meaning: {
              en: 'You can just go there directly. On weekdays you can visit anytime.',
              vi: 'Anh/chị cứ đến thẳng đó là được. Ngày thường thì lúc nào cũng tham quan được.'
            },

            dialogueGroup: 'qa-26-4-1'
          }
        ]
      }
    },
    {
      pattern: 'N は',
      flashcardSentences: [
        {
          ja: '{魚|さかな}は あまり {食|た}べないんです。',
          meaning: { en: "I don't really eat fish.", vi: 'Cá thì tôi không ăn mấy.' }
        }
      ],
      clozes: [
        {
          before: '「よく カラオケに {行|い}きますか。」「いいえ。カラオケ',
          answer: 'は',
          after: ' {好|す}きじゃ ないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            en: "Do you often go to karaoke? - No. Karaoke, I don't like. (about what was just asked)",
            vi: 'Bạn có hay đi karaoke không? - Không. Karaoke thì tôi không thích. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '「お{酒|さけ}は {飲|の}みますか。」「いいえ、お{酒|さけ}',
          answer: 'は',
          after: ' {好|す}きじゃ ないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            en: "Do you drink? - No, alcohol, I don't like. (about what was just asked)",
            vi: 'Bạn có uống rượu không? - Không, rượu thì tôi không thích. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '「テニスは {上|じょう}{手|ず}ですか。」「いいえ、テニス',
          answer: 'は',
          after: ' {下|へ}{手|た}なんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            en: "Are you good at tennis? - No, tennis, I'm bad at. (about what was just asked)",
            vi: 'Bạn chơi tennis giỏi không? - Không, tennis thì tôi chơi dở. (nói về điều vừa được hỏi)'
          }
        }
      ],
      highlights: ['は'],
      title: {
        en: 'Making N the topic (N は 好き/嫌い/上手/下手)',
        vi: 'Đưa N lên làm chủ đề (N は 好き/嫌い/上手/下手)'
      },
      explanation: {
        en: 'Nouns with {好|す}きです, {嫌|きら}いです, {上|じょう}{手|ず}です, {下|へ}{手|た}です, あります normally take が. When that noun was already mentioned and you go on to talk about it, change が to は. を changes to は the same way (lesson 17).',
        vi: 'Danh từ đi với {好|す}きです, {嫌|きら}いです, {上|じょう}{手|ず}です, {下|へ}{手|た}です, あります thường dùng が. Khi danh từ đó vừa được nhắc tới và mình nói tiếp về nó thì đổi が thành は. を cũng đổi thành は như vậy (bài 17).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'よく カラオケに {行|い}きますか。',
            meaning: { en: 'Do you often go to karaoke?', vi: 'Anh/chị hay đi karaoke không?' },

            dialogueGroup: 'qa-26-5-1'
          },
          {
            ja: 'いいえ、あまり {行|い}きません。カラオケは {好|す}きじゃ ないんです。',
            meaning: {
              en: 'No, not often. I do not like karaoke.',
              vi: 'Không, tôi ít đi. Karaoke thì tôi không thích.'
            },

            dialogueGroup: 'qa-26-5-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson26-space',
      title: { en: 'An email about a space tour', vi: 'Email về buổi tham quan vũ trụ' },
      titleJa: '{宇|う}{宙|ちゅう}の {見|けん}{学|がく}の メール',
      lines: [
        { ja: 'ミラー{様|さま}', meaning: { en: 'Dear Mr. Miller,', vi: 'Kính gửi anh Miller,' } },
        {
          ja: 'メールを ありがとう ございました。{見|けん}{学|がく}に ついて {書|か}きます。ここには {宇|う}{宙|ちゅう}ステーションと {同|おな}じ {部|へ}{屋|や}が あります。',
          meaning: {
            en: 'Thank you for your email. I am writing about the tour. We have rooms here just like the ones on a space station.',
            vi: 'Cảm ơn anh đã gửi email. Tôi xin viết về buổi tham quan. Ở đây có những căn phòng giống hệt trên trạm vũ trụ.'
          }
        },
        {
          ja: '{平|へい}{日|じつ}は だれでも {直|ちょく}{接|せつ} {来|き}て、{見|けん}{学|がく}する ことが できます。',
          meaning: {
            en: 'On weekdays anyone can come directly and visit.',
            vi: 'Ngày thường thì ai cũng có thể đến thẳng đây tham quan.'
          }
        },
        {
          ja: '{土|ど}{曜|よう}{日|び}は {予|よ}{約|やく}して ください。{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}の {話|はなし}を {聞|き}く ことが できるんです。',
          meaning: {
            en: 'For Saturdays, please make a reservation. You can listen to a talk by an astronaut.',
            vi: 'Thứ bảy thì anh hãy đặt trước. Hôm đó có thể nghe nhà du hành vũ trụ nói chuyện.'
          }
        },
        {
          ja: '{宇|う}{宙|ちゅう}の {食|た}べ{物|もの}や トイレは、うちのと ずいぶん {違|ちが}います。',
          meaning: {
            en: 'The food and toilets in space are quite different from the ones at home.',
            vi: 'Những thứ như đồ ăn, nhà vệ sinh trong vũ trụ khác khá nhiều so với ở nhà.'
          }
        },
        {
          ja: '{宇|う}{宙|ちゅう}{船|せん}の {中|なか}に {入|はい}る ことも できます。{中|なか}は {暗|くら}いですが、{怖|こわ}くないですよ。',
          meaning: {
            en: 'You can also go inside a spaceship. It is dark inside, but not scary.',
            vi: 'Anh cũng có thể vào trong tàu vũ trụ. Bên trong tối nhưng không đáng sợ đâu.'
          }
        },
        {
          ja: '{時|じ}{間|かん}に {遅|おく}れたら、{宇|う}{宙|ちゅう}{船|せん}に {入|はい}る ことが できませんから、{気|き}を つけて ください。',
          meaning: {
            en: 'If you are late, you cannot go into the spaceship, so please be careful.',
            vi: 'Nếu đến muộn giờ thì không vào được tàu vũ trụ, nên anh lưu ý nhé.'
          }
        },
        {
          ja: 'わからない ことが あったら、いつでも {連|れん}{絡|らく}して ください。',
          meaning: {
            en: 'If there is anything you do not understand, please contact me anytime.',
            vi: 'Nếu có gì không rõ, anh cứ liên lạc bất cứ lúc nào.'
          }
        },
        {
          ja: '{宇|う}{宙|ちゅう}{見|けん}{学|がく}{事|じ}{務|む}{所|しょ} {山|やま}{田|だ}',
          meaning: { en: 'Yamada, Space Tour Office', vi: 'Yamada, văn phòng tham quan vũ trụ' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What should people who want to visit on a weekday do?',
            vi: 'Người muốn tham quan vào ngày thường thì phải làm thế nào?'
          },
          ja: '{平|へい}{日|じつ}に {見|けん}{学|がく}したい {人|ひと}は、どう したら いいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Reserve by phone', vi: 'Đặt trước qua điện thoại' },
              ja: '{電|でん}{話|わ}で {予|よ}{約|やく}します'
            },
            {
              id: 'b',
              label: { en: 'Write an email', vi: 'Viết email' },
              ja: 'メールを {書|か}きます'
            },
            {
              id: 'c',
              label: { en: 'Go directly', vi: 'Đến thẳng đó' },
              ja: '{直|ちょく}{接|せつ} {行|い}きます'
            },
            {
              id: 'd',
              label: { en: 'Wait until Saturday', vi: 'Đợi đến thứ bảy' },
              ja: '{土|ど}{曜|よう}{日|び}まで {待|ま}ちます'
            }
          ],
          correctId: 'c'
        },
        {
          id: 'q2',
          question: { en: 'What can you do on Saturdays?', vi: 'Thứ bảy có thể làm gì?' },
          ja: '{土|ど}{曜|よう}{日|び}は {何|なに}が できますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Listen to an astronaut', vi: 'Nghe nhà du hành vũ trụ nói chuyện' },
              ja: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}の {話|はなし}を {聞|き}く こと'
            },
            {
              id: 'b',
              label: { en: 'Make space food', vi: 'Làm đồ ăn vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}の {食|た}べ{物|もの}を {作|つく}る こと'
            },
            {
              id: 'c',
              label: { en: 'Go to space in a spaceship', vi: 'Đi tàu vũ trụ lên vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}{船|せん}で {宇|う}{宙|ちゅう}へ {行|い}く こと'
            },
            {
              id: 'd',
              label: { en: 'Drive a spaceship', vi: 'Lái tàu vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}{船|せん}を {運|うん}{転|てん}する こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What is it like inside the spaceship?',
            vi: 'Bên trong tàu vũ trụ thế nào?'
          },
          ja: '{宇|う}{宙|ちゅう}{船|せん}の {中|なか}は どうですか。',
          choices: [
            { id: 'a', label: { en: 'It is bright', vi: 'Sáng' }, ja: '{明|あか}るいです' },
            { id: 'b', label: { en: 'It is dark', vi: 'Tối' }, ja: '{暗|くら}いです' },
            { id: 'c', label: { en: 'It is hot', vi: 'Nóng' }, ja: '{暑|あつ}いです' },
            { id: 'd', label: { en: 'It is scary', vi: 'Đáng sợ' }, ja: '{怖|こわ}いです' }
          ],
          correctId: 'b'
        },
        {
          id: 'q4',
          question: {
            en: 'What can people who are late not do?',
            vi: 'Người đến muộn giờ thì không làm được gì?'
          },
          ja: '{時|じ}{間|かん}に {遅|おく}れた {人|ひと}は、{何|なに}が できませんか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Make a reservation', vi: 'Đặt trước' },
              ja: '{予|よ}{約|やく}する こと'
            },
            {
              id: 'b',
              label: { en: 'Use the toilet', vi: 'Vào nhà vệ sinh' },
              ja: 'トイレに {入|はい}る こと'
            },
            {
              id: 'c',
              label: { en: 'Contact the office', vi: 'Liên lạc với văn phòng' },
              ja: '{事|じ}{務|む}{所|しょ}に {連|れん}{絡|らく}する こと'
            },
            {
              id: 'd',
              label: { en: 'Go into the spaceship', vi: 'Vào tàu vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}{船|せん}に {入|はい}る こと'
            }
          ],
          correctId: 'd'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'How to put out trash', vi: 'Cách đổ rác' },
      intro: {
        en: 'In Japan household trash is sorted and collected on set days. Rules vary by area.',
        vi: 'Ở Nhật rác sinh hoạt được phân loại và thu gom theo ngày. Quy định khác nhau theo khu vực.'
      },
      introTerm: {
        ja: 'ごみの{出|だ}し{方|かた}'
      },
      layout: 'stacked-2col',
      rows: [
        {
          number: '{月|げつ}・{木|もく}',

          ja: '{燃|も}えるごみ',

          meaning: {
            en: 'Burnable trash (food scraps, paper, etc.)',
            vi: 'Rác cháy được (rác tươi, giấy vụn, v.v.)'
          }
        },
        {
          number: '{水|すい}',

          ja: '{燃|も}えないごみ',

          meaning: {
            en: 'Non-burnable trash (glass, ceramics, metal kitchenware)',
            vi: 'Rác không cháy (thủy tinh, đồ sứ, dụng cụ kim loại)'
          }
        },
        {
          number: '{第|だい}2・{第|だい}4{火|か}',

          ja: '{資|し}{源|げん}ごみ',

          meaning: {
            en: 'Recyclables (cans, bottles, PET bottles)',
            vi: 'Rác tái chế (lon, chai, chai nhựa PET)'
          }
        },
        {
          number: '{要|よう}{申|もう}{込|こ}',

          ja: '{粗|そ}{大|だい}ごみ',

          meaning: {
            en: 'Oversized trash (furniture, bicycles; register in advance)',
            vi: 'Rác cồng kềnh (đồ nội thất, xe đạp, phải đăng ký trước)'
          }
        }
      ]
    }
  ]
};
