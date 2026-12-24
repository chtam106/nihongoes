import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 26 (〜んです, 〜ていただけませんか, 〜たら いいですか). */
export const n4Lesson26: Lesson = {
  id: 'lesson-26',
  number: 26,
  title: { vi: 'Sao bạn đến muộn thế?' },
  focus: {
    vi: 'Giải thích lý do với 〜んです, nhờ vả lịch sự với 〜ていただけませんか, và hỏi lời khuyên với 〜たら いいですか.'
  },
  vocab: [
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'khám (bệnh), kiểm tra' }
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tìm, tìm kiếm' }
    },
    {
      word: '{遅|おく}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đến muộn, bị trễ [時間に～: trễ giờ]' }
    },
    {
      word: '{間|ま}に{合|あ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'kịp giờ, đến kịp [会議に～: kịp cuộc họp]' }
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm (thân mật hơn します)' }
    },
    {
      word: '{拾|ひろ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhặt, lượm' }
    },
    {
      word: '{連|れん}{絡|らく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'liên lạc' }
    },
    {
      word: '{気|き}{分|ぶん}がいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'thấy khỏe, thấy dễ chịu' }
    },
    {
      word: '{気|き}{分|ぶん}が{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'khó chịu trong người, thấy không khỏe' }
    },
    {
      word: '{運|うん}{動|どう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hội thao, ngày hội thể thao' }
    },
    {
      word: '{盆|ぼん}{踊|おど}り',
      partOfSpeech: 'noun',
      meaning: { vi: 'điệu múa Bon (ở lễ hội mùa hè)' }
    },
    {
      word: 'フリーマーケット',
      partOfSpeech: 'noun',
      meaning: { vi: 'flea market - chợ đồ cũ, chợ trời' }
    },
    {
      word: '{場|ば}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'địa điểm, chỗ' }
    },
    {
      word: 'ボランティア',
      partOfSpeech: 'noun',
      meaning: { vi: 'volunteer - tình nguyện viên' }
    },
    {
      word: '{財|さい}{布|ふ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái ví (đựng tiền)' }
    },
    {
      word: 'ごみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'rác' }
    },
    {
      word: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'Tòa nhà Quốc hội' }
    },
    {
      word: '{平|へい}{日|じつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày thường (thứ hai đến thứ sáu)' }
    },
    {
      word: '～{弁|べん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'giọng ~, tiếng địa phương ~ (大阪弁: giọng Osaka)' }
    },
    {
      word: '{今|こん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lần tới, sắp tới; lần này (mới đây)' }
    },
    {
      word: 'ずいぶん',
      partOfSpeech: 'adverb',
      meaning: { vi: 'khá là, rất (hơn mình nghĩ)' }
    },
    {
      word: '{直|ちょく}{接|せつ}',
      partOfSpeech: 'adverb',
      meaning: { vi: 'trực tiếp, thẳng (không qua ai, không ghé đâu)' }
    },
    {
      word: 'いつでも',
      partOfSpeech: 'adverb',
      meaning: { vi: 'lúc nào cũng được, bất cứ lúc nào' }
    },
    {
      word: 'どこでも',
      partOfSpeech: 'adverb',
      meaning: { vi: 'ở đâu cũng được, bất cứ đâu' }
    },
    {
      word: 'だれでも',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'ai cũng được, bất cứ ai' }
    },
    {
      word: '{何|なん}でも',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái gì cũng được, bất cứ cái gì' }
    },
    {
      word: 'こんな～',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ như thế này (こんな 本: sách như thế này)' }
    },
    {
      word: 'そんな～',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ như thế đó (gần người nghe)' }
    },
    {
      word: 'あんな～',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ như thế kia (xa cả người nói và người nghe)' }
    },
    {
      word: '{片|かた}づきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'được dọn gọn, dọn xong [荷物が～: đồ đạc]' }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổ, đem ra chỗ để [ごみを～: rác]' }
    },
    {
      word: '{燃|も}えるごみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'rác cháy được' }
    },
    {
      word: '{置|お}き{場|ば}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chỗ để (đồ, rác)' }
    },
    {
      word: '{横|よこ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bên cạnh, bên hông (của tòa nhà, đồ vật)' }
    },
    {
      word: '{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái chai, chai lọ' }
    },
    {
      word: '{缶|かん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lon (nước, đồ hộp)' }
    },
    {
      word: 'ガス',
      partOfSpeech: 'noun',
      meaning: { vi: 'khí ga' }
    },
    {
      word: '～{会|がい}{社|しゃ}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'công ty ~ (ガス会社: công ty khí ga)' }
    },
    {
      word: '{宇|う}{宙|ちゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vũ trụ' }
    },
    {
      word: '～{様|さま}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'ông/bà/ngài ~ (kính ngữ)' }
    },
    {
      word: '{宇|う}{宙|ちゅう}{船|せん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu vũ trụ' }
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'đáng sợ, sợ' }
    },
    {
      word: '{宇|う}{宙|ちゅう}ステーション',
      partOfSpeech: 'noun',
      meaning: { vi: 'trạm vũ trụ' }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'khác, khác nhau' }
    },
    {
      word: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà du hành vũ trụ' }
    }
  ],
  phrases: [
    {
      word: 'どう したんですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Có chuyện gì vậy?' }
    },
    {
      word: 'どう したら いいですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi phải làm thế nào?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson26-wallet',
      title: { vi: 'Tôi không thấy ví đâu' },
      speakers: [
        { id: 'yamamoto', name: '山本', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamamoto',
          ja: 'あのう、どう したんですか。',
          meaning: { vi: 'Xin lỗi, anh có chuyện gì vậy ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{財|さい}{布|ふ}が ないんです。フリーマーケットで {買|か}い{物|もの}して いる とき、あったんですが……。',
          meaning: { vi: 'Tôi không thấy ví đâu. Lúc mua đồ ở chợ đồ cũ thì vẫn còn...' }
        },
        {
          speakerId: 'yamamoto',
          ja: 'どんな {財|さい}{布|ふ}ですか。',
          meaning: { vi: 'Ví như thế nào ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{黒|くろ}い {財|さい}{布|ふ}です。{中|なか}に カードも あるんです。どう したら いいですか。',
          meaning: { vi: 'Ví màu đen. Trong đó còn có cả thẻ nữa. Tôi phải làm thế nào?' }
        },
        {
          speakerId: 'yamamoto',
          ja: 'すぐ {銀|ぎん}{行|こう}に {連|れん}{絡|らく}したら いいですよ。',
          meaning: { vi: 'Anh nên liên lạc ngay với ngân hàng.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{財|さい}{布|ふ}は どこで {探|さが}したら いいですか。',
          meaning: { vi: 'Vâng. Còn ví thì tôi nên tìm ở đâu ạ?' }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ごみ{置|お}き{場|ば}の {横|よこ}に {事|じ}{務|む}{所|しょ}が あります。{財|さい}{布|ふ}を {拾|ひろ}った {人|ひと}は、そこへ {持|も}って {行|い}きますから。',
          meaning: { vi: 'Bên cạnh chỗ để rác có văn phòng. Ai nhặt được ví cũng đem đến đó mà.' }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。この {場|ば}{所|しょ}は {初|はじ}めてなんですが、いっしょに {行|い}って いただけませんか。',
          meaning: { vi: 'Vậy ạ. Tôi mới đến đây lần đầu, chị đi cùng tôi được không ạ?' }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ええ、いいですよ。{私|わたし}は ボランティアなんです。こちらへ どうぞ。',
          meaning: { vi: 'Vâng, được chứ. Tôi là tình nguyện viên mà. Mời anh đi lối này.' }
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
          meaning: { vi: 'Bạn sao vậy? (hỏi tình huống, giọng quan tâm)' }
        },
        {
          ja: 'かぜを {引|ひ}いたんです。',
          meaning: { vi: 'Tôi bị cảm. (giải thích lý do, trả lời câu "Bạn sao vậy?")' }
        },
        {
          ja: 'すてきな {時|と}{計|けい}ですね。どこで {買|か}ったんですか。',
          meaning: { vi: 'Đồng hồ đẹp quá. Bạn mua ở đâu thế? (thấy món đồ, muốn biết thêm)' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は {暇|ひま}なんです。',
          meaning: { vi: 'Chủ nhật tôi rảnh mà. (giải thích)' }
        }
      ],
      clozes: [
        {
          before: '{明日|あした}から {旅|りょ}{行|こう}に {行|い}く',
          answer: 'んです',
          after: '。',
          distractors: ['なんです', 'んですか', 'ます'],
          meaning: { vi: 'Từ mai tôi đi du lịch đấy. (giải thích)' }
        },
        {
          before: '{今日|きょう}は {休|やす}み',
          answer: 'なん',
          after: 'です。',
          distractors: ['ん', 'だん', 'の'],
          meaning: { vi: 'Hôm nay là ngày nghỉ mà. (giải thích)' }
        },
        {
          before: '「どうして {遅|おく}れたんですか。」「バスが ',
          answer: '{来|こ}なかった',
          after: 'んです。」',
          distractors: ['{来|こ}ない', '{来|こ}なかったです', '{来|き}ませんでした'],
          meaning: { vi: 'Sao bạn đến muộn vậy? - Vì xe buýt không đến.' }
        }
      ],
      highlights: ['ん', 'です'],
      title: { vi: 'Thể giải thích (〜んです)' },
      explanation: {
        vi: 'Dùng thể thường + んです khi muốn giải thích: nêu lý do, hoặc nói rõ thêm về điều vừa nhắc tới. Khi nói dùng んです, khi viết dùng のです. Chỉ kể một sự thật mà không giải thích gì thì không dùng: tự giới thiệu là {私|わたし}は ミラーです, không nói ミラーなんです.\n- Động từ: thể thường ({行|い}くんです, {行|い}ったんです).\n- Tính từ い: giữ nguyên ({痛|いた}いんです).\n- Tính từ な: giữ な ({暇|ひま}なんです).\n- Danh từ: thêm な ({休|やす}みなんです).\nChỉ だ (thể thường của です) mới đổi thành な. Phủ định và quá khứ giữ nguyên ({休|やす}みじゃ ないんです, {休|やす}みだったんです).'
      },

      examples: [
        {
          ja: '{明日|あした}から {旅|りょ}{行|こう}に {行|い}くんです。',
          meaning: { vi: 'Từ ngày mai tôi đi du lịch. (giải thích kế hoạch)' }
        },
        {
          ja: 'ちょっと {気|き}{分|ぶん}が {悪|わる}いんです。',
          meaning: { vi: 'Tôi thấy hơi khó chịu trong người.' }
        },
        {
          ja: 'カラオケは {好|す}きじゃ ないんです。',
          meaning: { vi: 'Tôi không thích karaoke. (giải thích vì sao không đi)' }
        },
        {
          ja: '{今日|きょう}は {休|やす}みなんです。',
          meaning: { vi: 'Hôm nay tôi được nghỉ mà.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi bằng 〜んですか khi muốn người nghe giải thích điều mình vừa thấy hay nghe: hỏi cho chắc ({雨|あめ}が {降|ふ}って いるんですか), hỏi thêm (どこで {買|か}ったんですか), hỏi lý do (どうして {遅|おく}れたんですか), hay hỏi chuyện gì xảy ra (どう したんですか). Không có gì cần giải thích mà vẫn hỏi 〜んですか thì dễ làm người nghe khó chịu. Khi nêu lý do thì trả lời bằng 〜んです. Khi chỉ cho biết thông tin thì trả lời bình thường ({駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました).'
        },

        examples: [
          {
            ja: 'どうして {遅|おく}れたんですか。',
            meaning: { vi: 'Sao anh/chị đến muộn?' },

            dialogueGroup: 'qa-26-1-1',
            speaker: { name: '課長', gender: 'male' }
          },
          {
            ja: 'バスが {来|こ}なかったんです。',
            meaning: { vi: 'Vì xe buýt không đến.' },

            dialogueGroup: 'qa-26-1-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'すてきな {靴|くつ}ですね。どこで {買|か}ったんですか。',
            meaning: { vi: 'Đôi giày đẹp quá. Anh/chị mua ở đâu thế?' },

            dialogueGroup: 'qa-26-1-2',
            speaker: { name: 'キム', gender: 'female' }
          },
          {
            ja: '{駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました。',
            meaning: { vi: 'Tôi mua ở cửa hàng trước nhà ga.' },

            dialogueGroup: 'qa-26-1-2',
            speaker: { name: 'ユキ', gender: 'female' }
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
          meaning: { vi: 'Nước nóng không chảy ra ạ... (mở đầu để nhờ giúp)' }
        },
        {
          before: '{頭|あたま}が ',
          answer: '{痛|いた}い',
          after: 'んですが、{帰|かえ}っても いいですか。',
          distractors: ['{痛|いた}いな', '{痛|いた}かった', '{痛|いた}くて'],
          meaning: { vi: 'Tôi bị đau đầu, tôi về được không ạ?' }
        },
        {
          before: '{来|らい}{週|しゅう} {友|とも}{達|だち}と スキーに {行|い}く',
          answer: 'んですが',
          after: '、ミラーさんも いっしょに {行|い}きませんか。',
          distractors: ['んですから', 'んですか', 'ですが'],
          meaning: {
            vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller có muốn đi cùng không?'
          }
        }
      ],
      highlights: ['ん', 'です', 'が'],
      title: { vi: 'Mở đầu nhẹ nhàng (〜んですが)' },
      explanation: {
        vi: 'Dùng 〜んですが để nói hoàn cảnh của mình trước, rồi mới nhờ, mời hoặc xin phép. Cách ghép giống 〜んです. が ở đây không có nghĩa là "nhưng", chỉ để mở lời cho nhẹ nhàng. Khi người nghe tự đoán được phần sau thì có thể bỏ lửng.'
      },
      examples: [
        {
          ja: 'お{湯|ゆ}が {出|で}ないんですが……。',
          meaning: { vi: 'Nước nóng không chảy ra ạ... (nhờ xem giúp)' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{頭|あたま}が {痛|いた}いんですが、{帰|かえ}っても いいですか。',
            meaning: { vi: 'Tôi bị đau đầu, tôi về được không ạ?' },

            dialogueGroup: 'qa-26-2-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'ええ、いいですよ。お{大|だい}{事|じ}に。',
            meaning: { vi: 'Vâng, được chứ. Giữ gìn sức khỏe nhé.' },

            dialogueGroup: 'qa-26-2-1',
            speaker: { name: '課長', gender: 'male' }
          },
          {
            ja: '{来|らい}{週|しゅう} {友|とも}{達|だち}と スキーに {行|い}くんですが、ミラーさんも いっしょに {行|い}きませんか。',
            meaning: { vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller đi cùng không?' },

            dialogueGroup: 'qa-26-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、ぜひ。',
            meaning: { vi: 'Vâng, nhất định rồi.' },
            dialogueGroup: 'qa-26-2-2',
            speaker: { name: 'ミラー', gender: 'male' }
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
          meaning: { vi: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?' }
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
          meaning: { vi: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?' }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}の {手|て}{紙|がみ}を ',
          answer: '{直|なお}して',
          after: ' いただけませんか。',
          distractors: ['{直|なお}しって', '{直|なお}すて', '{直|なお}した'],
          meaning: { vi: 'Anh/chị sửa giúp tôi lá thư tiếng Nhật được không ạ?' }
        }
      ],
      highlights: ['て', 'いただけません', 'か'],
      title: { vi: 'Nhờ vả lịch sự (〜ていただけませんか)' },
      explanation: {
        vi: 'V-て いただけませんか là lời nhờ lịch sự, nghĩa đen là "tôi có thể được anh/chị làm V cho không?". Đây là hỏi chứ không phải bảo, nên nhẹ hơn 〜てください. Dùng với người trên, người lạ, hoặc khi nhờ việc lớn. Thường đi sau 〜んですが. Phải nói いただけませんか (thể khả năng, học ở bài 27), không nói いただきませんか. Đồng ý thì nói ええ、いいですよ. Từ chối khéo thì nói すみません rồi nêu lý do.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'レポートを {見|み}て いただけませんか。',
            meaning: { vi: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?' },

            dialogueGroup: 'qa-26-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: { vi: 'Vâng, được chứ.' },
            dialogueGroup: 'qa-26-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いい {先|せん}{生|せい}を {紹|しょう}{介|かい}して いただけませんか。',
            meaning: { vi: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?' },

            dialogueGroup: 'qa-26-3-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: 'すみません、{今|いま} ちょっと {忙|いそが}しいんです。',
            meaning: { vi: 'Xin lỗi, bây giờ tôi hơi bận.' },

            dialogueGroup: 'qa-26-3-2',
            speaker: { name: '鈴木', gender: 'male' }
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
            vi: 'Tôi nên mua vé ở đâu? (xin lời khuyên, cách nói thường dùng khi trò chuyện)'
          }
        },
        {
          ja: '{駅|えき}で {買|か}ったら いいですよ。',
          meaning: { vi: 'Bạn mua ở nhà ga là được. (trả lời câu "Tôi nên mua vé ở đâu?")' }
        }
      ],

      clozes: [
        {
          before: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を {見|けん}{学|がく}したいんですが、',
          answer: 'どう',
          after: ' したら いいですか。',
          distractors: ['どこ', 'どうして', 'どの'],
          meaning: { vi: 'Tôi muốn tham quan tòa nhà quốc hội, tôi nên làm thế nào?' }
        },
        {
          before: 'どう ',
          answer: 'したら',
          after: ' いいですか。',
          distractors: ['しても', 'しては', 'して'],
          meaning: { vi: 'Tôi nên làm thế nào?' }
        },
        {
          before:
            '「どこで {切|きっ}{符|ぷ}を {買|か}ったら いいですか。」「あの {機|き}{械|かい}で ',
          answer: '{買|か}ったら',
          after: ' いいですよ。」',
          distractors: ['{買|か}いたら', '{買|か}いったら', '{買|か}ったり'],
          meaning: { vi: 'Tôi nên mua vé ở đâu? - Bạn mua ở cái máy kia là được.' }
        }
      ],
      highlights: ['たら', 'いい', 'です', 'か'],
      title: { vi: 'Hỏi lời khuyên (từ để hỏi + V-たら いいですか)' },
      explanation: {
        vi: 'Dùng từ để hỏi (どこ, いつ, {何|なに}, どう...) + V-たら いいですか khi không biết phải làm thế nào và muốn người nghe khuyên hoặc chỉ cho mình. V-たら là thể đã học ở bài 25, nên nghĩa đen của câu hỏi là "làm gì thì được?".'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Khuyên thì dùng V-たら いいですよ. Cũng có thể chỉ cần cho biết thông tin (あの {店|みせ}が {安|やす}いですよ).'
        },
        examples: [
          {
            ja: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を {見|けん}{学|がく}したいんですが、どう したら いいですか。',
            meaning: { vi: 'Tôi muốn tham quan tòa nhà quốc hội, tôi phải làm thế nào?' },

            dialogueGroup: 'qa-26-4-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{直|ちょく}{接|せつ} {行|い}ったら いいですよ。{平|へい}{日|じつ}は いつでも {見|けん}{学|がく}する ことが できます。',
            meaning: {
              vi: 'Anh/chị cứ đến thẳng đó là được. Ngày thường thì lúc nào cũng tham quan được.'
            },

            dialogueGroup: 'qa-26-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N は',
      flashcardSentences: [
        {
          ja: '{魚|さかな}は あまり {食|た}べないんです。',
          meaning: { vi: 'Cá thì tôi không ăn mấy.' }
        }
      ],
      clozes: [
        {
          before: '「よく カラオケに {行|い}きますか。」「いいえ。カラオケ',
          answer: 'は',
          after: ' {好|す}きじゃ ないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            vi: 'Bạn có hay đi karaoke không? - Không. Karaoke thì tôi không thích. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '「お{酒|さけ}は {飲|の}みますか。」「いいえ、お{酒|さけ}',
          answer: 'は',
          after: ' {好|す}きじゃ ないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            vi: 'Bạn có uống rượu không? - Không, rượu thì tôi không thích. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '「テニスは {上|じょう}{手|ず}ですか。」「いいえ、テニス',
          answer: 'は',
          after: ' {下|へ}{手|た}なんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            vi: 'Bạn chơi tennis giỏi không? - Không, tennis thì tôi chơi dở. (nói về điều vừa được hỏi)'
          }
        }
      ],
      highlights: ['は'],
      title: { vi: 'Đưa N lên làm chủ đề (N は 好き/嫌い/上手/下手)' },
      explanation: {
        vi: 'Danh từ đi với {好|す}きです, {嫌|きら}いです, {上|じょう}{手|ず}です, {下|へ}{手|た}です, あります thường dùng が. Khi danh từ đó vừa được nhắc tới và mình nói tiếp về nó thì đổi が thành は. を cũng đổi thành は như vậy (bài 17).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'よく カラオケに {行|い}きますか。',
            meaning: { vi: 'Anh/chị hay đi karaoke không?' },

            dialogueGroup: 'qa-26-5-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'いいえ、あまり {行|い}きません。カラオケは {好|す}きじゃ ないんです。',
            meaning: { vi: 'Không, tôi ít đi. Karaoke thì tôi không thích.' },

            dialogueGroup: 'qa-26-5-1',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson26-space',
      title: { vi: 'Email về buổi tham quan vũ trụ' },
      titleJa: '{宇|う}{宙|ちゅう}の {見|けん}{学|がく}の メール',
      lines: [
        { ja: 'ミラー{様|さま}', meaning: { vi: 'Kính gửi anh Miller,' } },
        {
          ja: 'メールを ありがとう ございました。{見|けん}{学|がく}に ついて {書|か}きます。ここには {宇|う}{宙|ちゅう}ステーションと {同|おな}じ {部|へ}{屋|や}が あります。',
          meaning: {
            vi: 'Cảm ơn anh đã gửi email. Tôi xin viết về buổi tham quan. Ở đây có những căn phòng giống hệt trên trạm vũ trụ.'
          }
        },
        {
          ja: '{平|へい}{日|じつ}は だれでも {直|ちょく}{接|せつ} {来|き}て、{見|けん}{学|がく}する ことが できます。',
          meaning: { vi: 'Ngày thường thì ai cũng có thể đến thẳng đây tham quan.' }
        },
        {
          ja: '{土|ど}{曜|よう}{日|び}は {予|よ}{約|やく}して ください。{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}の {話|はなし}を {聞|き}く ことが できるんです。',
          meaning: {
            vi: 'Thứ bảy thì anh hãy đặt trước. Hôm đó có thể nghe nhà du hành vũ trụ nói chuyện.'
          }
        },
        {
          ja: '{宇|う}{宙|ちゅう}の {食|た}べ{物|もの}や トイレは、うちのと ずいぶん {違|ちが}います。',
          meaning: {
            vi: 'Những thứ như đồ ăn, nhà vệ sinh trong vũ trụ khác khá nhiều so với ở nhà.'
          }
        },
        {
          ja: '{宇|う}{宙|ちゅう}{船|せん}の {中|なか}に {入|はい}る ことも できます。{中|なか}は {暗|くら}いですが、{怖|こわ}くないですよ。',
          meaning: {
            vi: 'Anh cũng có thể vào trong tàu vũ trụ. Bên trong tối nhưng không đáng sợ đâu.'
          }
        },
        {
          ja: '{時|じ}{間|かん}に {遅|おく}れたら、{宇|う}{宙|ちゅう}{船|せん}に {入|はい}る ことが できませんから、{気|き}を つけて ください。',
          meaning: { vi: 'Nếu đến muộn giờ thì không vào được tàu vũ trụ, nên anh lưu ý nhé.' }
        },
        {
          ja: 'わからない ことが あったら、いつでも {連|れん}{絡|らく}して ください。',
          meaning: { vi: 'Nếu có gì không rõ, anh cứ liên lạc bất cứ lúc nào.' }
        },
        {
          ja: '{宇|う}{宙|ちゅう}{見|けん}{学|がく}{事|じ}{務|む}{所|しょ} {山|やま}{田|だ}',
          meaning: { vi: 'Yamada, văn phòng tham quan vũ trụ' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người muốn tham quan vào ngày thường thì phải làm thế nào?' },
          ja: '{平|へい}{日|じつ}に {見|けん}{学|がく}したい {人|ひと}は、どう したら いいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Đặt trước qua điện thoại' },
              ja: '{電|でん}{話|わ}で {予|よ}{約|やく}します'
            },
            {
              id: 'b',
              label: { vi: 'Viết email' },
              ja: 'メールを {書|か}きます'
            },
            {
              id: 'c',
              label: { vi: 'Đến thẳng đó' },
              ja: '{直|ちょく}{接|せつ} {行|い}きます'
            },
            {
              id: 'd',
              label: { vi: 'Đợi đến thứ bảy' },
              ja: '{土|ど}{曜|よう}{日|び}まで {待|ま}ちます'
            }
          ],
          correctId: 'c'
        },
        {
          id: 'q2',
          question: { vi: 'Thứ bảy có thể làm gì?' },
          ja: '{土|ど}{曜|よう}{日|び}は {何|なに}が できますか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Nghe nhà du hành vũ trụ nói chuyện' },
              ja: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}の {話|はなし}を {聞|き}く こと'
            },
            {
              id: 'b',
              label: { vi: 'Làm đồ ăn vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}の {食|た}べ{物|もの}を {作|つく}る こと'
            },
            {
              id: 'c',
              label: { vi: 'Đi tàu vũ trụ lên vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}{船|せん}で {宇|う}{宙|ちゅう}へ {行|い}く こと'
            },
            {
              id: 'd',
              label: { vi: 'Lái tàu vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}{船|せん}を {運|うん}{転|てん}する こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Bên trong tàu vũ trụ thế nào?' },
          ja: '{宇|う}{宙|ちゅう}{船|せん}の {中|なか}は どうですか。',
          choices: [
            { id: 'a', label: { vi: 'Sáng' }, ja: '{明|あか}るいです' },
            { id: 'b', label: { vi: 'Tối' }, ja: '{暗|くら}いです' },
            { id: 'c', label: { vi: 'Nóng' }, ja: '{暑|あつ}いです' },
            { id: 'd', label: { vi: 'Đáng sợ' }, ja: '{怖|こわ}いです' }
          ],
          correctId: 'b'
        },
        {
          id: 'q4',
          question: { vi: 'Người đến muộn giờ thì không làm được gì?' },
          ja: '{時|じ}{間|かん}に {遅|おく}れた {人|ひと}は、{何|なに}が できませんか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Đặt trước' },
              ja: '{予|よ}{約|やく}する こと'
            },
            {
              id: 'b',
              label: { vi: 'Vào nhà vệ sinh' },
              ja: 'トイレに {入|はい}る こと'
            },
            {
              id: 'c',
              label: { vi: 'Liên lạc với văn phòng' },
              ja: '{事|じ}{務|む}{所|しょ}に {連|れん}{絡|らく}する こと'
            },
            {
              id: 'd',
              label: { vi: 'Vào tàu vũ trụ' },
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
      title: { vi: 'Cách đổ rác' },
      intro: {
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

          meaning: { vi: 'Rác cháy được (rác tươi, giấy vụn, v.v.)' }
        },
        {
          number: '{水|すい}',

          ja: '{燃|も}えないごみ',

          meaning: { vi: 'Rác không cháy (thủy tinh, đồ sứ, dụng cụ kim loại)' }
        },
        {
          number: '{第|だい}2・{第|だい}4{火|か}',

          ja: '{資|し}{源|げん}ごみ',

          meaning: { vi: 'Rác tái chế (lon, chai, chai nhựa PET)' }
        },
        {
          number: '{要|よう}{申|もう}{込|こ}',

          ja: '{粗|そ}{大|だい}ごみ',

          meaning: { vi: 'Rác cồng kềnh (đồ nội thất, xe đạp, phải đăng ký trước)' }
        }
      ]
    }
  ]
};
