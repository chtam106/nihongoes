import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 26 (〜んです, 〜ていただけませんか, 〜たら いいですか). */
export const n4Lesson26: Lesson = {
  id: 'lesson-26',
  number: 26,
  title: 'Sao bạn đến muộn thế?',
  focus:
    'Giải thích lý do với 〜んです, nhờ vả lịch sự với 〜ていただけませんか, và hỏi lời khuyên với 〜たら いいですか.',
  vocab: [
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: 'khám (bệnh); xem giúp (xem báo cáo, máy móc có ổn không)'
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: 'tìm (đồ, người, nhà)'
    },
    {
      word: '{遅|おく}れます',
      partOfSpeech: 'verb',
      meaning: 'đến muộn, bị trễ (時間に～: trễ giờ)'
    },
    {
      word: '{間|ま}に{合|あ}います',
      partOfSpeech: 'verb',
      meaning: 'kịp giờ, đến kịp (会議に～: kịp cuộc họp)'
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: 'làm (thân mật hơn します)'
    },
    {
      word: '{拾|ひろ}います',
      partOfSpeech: 'verb',
      meaning: 'nhặt, lượm'
    },
    {
      word: '{連|れん}{絡|らく}します',
      partOfSpeech: 'verb',
      meaning: 'liên lạc'
    },
    {
      word: '{気|き}{分|ぶん}がいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: 'thấy dễ chịu trong người (cảm giác lúc này)'
    },
    {
      word: '{気|き}{分|ぶん}が{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: 'thấy khó chịu trong người, buồn nôn (cảm giác lúc này)'
    },
    {
      word: '{運|うん}{動|どう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: 'hội thao, ngày hội thể thao'
    },
    {
      word: '{盆|ぼん}{踊|おど}り',
      partOfSpeech: 'noun',
      meaning: 'điệu múa Bon (ở lễ hội mùa hè)'
    },
    {
      word: 'フリーマーケット',
      partOfSpeech: 'noun',
      meaning: 'flea market - chợ đồ cũ, chợ trời'
    },
    {
      word: '{場|ば}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: 'địa điểm, vị trí (店の 場所: vị trí của cửa hàng)'
    },
    {
      word: 'ボランティア',
      partOfSpeech: 'noun',
      meaning: 'volunteer - tình nguyện viên; việc tình nguyện (～を します: làm tình nguyện)'
    },
    {
      word: '{財|さい}{布|ふ}',
      partOfSpeech: 'noun',
      meaning: 'cái ví (đựng tiền)'
    },
    {
      word: 'ごみ',
      partOfSpeech: 'noun',
      meaning: 'rác'
    },
    {
      word: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}',
      partOfSpeech: 'noun',
      meaning: 'Tòa nhà Quốc hội'
    },
    {
      word: '{平|へい}{日|じつ}',
      partOfSpeech: 'noun',
      meaning: 'ngày thường (thứ hai đến thứ sáu)'
    },
    {
      word: '～{弁|べん}',
      partOfSpeech: 'suffix',
      meaning: 'giọng ~, tiếng địa phương ~ (大阪弁: giọng Osaka)'
    },
    {
      word: '{今|こん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: 'lần tới, sắp tới (今度の 日曜日: chủ nhật tới)'
    },
    {
      word: 'ずいぶん',
      partOfSpeech: 'adverb',
      meaning: 'khá là (hơn mình nghĩ, nói khi hơi bất ngờ)'
    },
    {
      word: '{直|ちょく}{接|せつ}',
      partOfSpeech: 'adverb',
      meaning: 'trực tiếp (không qua người hay nơi nào khác)'
    },
    {
      word: 'いつでも',
      partOfSpeech: 'adverb',
      meaning: 'bất cứ lúc nào, lúc nào cũng được (tùy chọn)'
    },
    {
      word: 'どこでも',
      partOfSpeech: 'adverb',
      meaning: 'ở đâu cũng được, bất cứ đâu'
    },
    {
      word: 'だれでも',
      partOfSpeech: 'pronoun',
      meaning: 'ai cũng được, bất cứ ai'
    },
    {
      word: '{何|なん}でも',
      partOfSpeech: 'pronoun',
      meaning: 'cái gì cũng được, bất cứ cái gì'
    },
    {
      word: 'こんな～',
      partOfSpeech: 'determiner',
      meaning: '~ như thế này (こんな 本: sách như thế này)'
    },
    {
      word: 'そんな～',
      partOfSpeech: 'determiner',
      meaning: '~ như thế đó (gần người nghe, hoặc điều vừa nói tới)'
    },
    {
      word: 'あんな～',
      partOfSpeech: 'determiner',
      meaning: '~ như thế kia (xa cả người nói và người nghe)'
    },
    {
      word: '{片|かた}づきます',
      partOfSpeech: 'verb',
      meaning: 'được dọn gọn, dọn xong (荷物が～: đồ đạc đã dọn xong)'
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: 'đổ (rác), đem rác ra chỗ thu gom (ごみを～: đổ rác)'
    },
    {
      word: '{燃|も}えるごみ',
      partOfSpeech: 'noun',
      meaning: 'rác cháy được'
    },
    {
      word: '{置|お}き{場|ば}',
      partOfSpeech: 'noun',
      meaning: 'chỗ để (đồ, rác)'
    },
    {
      word: '{横|よこ}',
      partOfSpeech: 'noun',
      meaning: 'bên hông, cạnh bên (phía trái hoặc phải của một vật)'
    },
    {
      word: '{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: 'cái chai, chai lọ'
    },
    {
      word: '{缶|かん}',
      partOfSpeech: 'noun',
      meaning: 'lon (nước, đồ hộp)'
    },
    {
      word: 'ガス',
      partOfSpeech: 'noun',
      meaning: 'khí ga'
    },
    {
      word: '～{会|がい}{社|しゃ}',
      partOfSpeech: 'suffix',
      meaning: 'công ty ~ (ガス会社: công ty khí ga)'
    },
    {
      word: '{宇|う}{宙|ちゅう}',
      partOfSpeech: 'noun',
      meaning: 'vũ trụ'
    },
    {
      word: '～{様|さま}',
      partOfSpeech: 'suffix',
      meaning: 'ông/bà/ngài ~ (trang trọng hơn ～さん, dùng với khách hàng, đầu thư, phong bì)'
    },
    {
      word: '{宇|う}{宙|ちゅう}{船|せん}',
      partOfSpeech: 'noun',
      meaning: 'tàu vũ trụ'
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaning: 'đáng sợ, sợ'
    },
    {
      word: '{宇|う}{宙|ちゅう}ステーション',
      partOfSpeech: 'noun',
      meaning: 'trạm vũ trụ'
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'khác, khác nhau (A は B と～: A khác B)'
    },
    {
      word: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}',
      partOfSpeech: 'noun',
      meaning: 'nhà du hành vũ trụ'
    }
  ],
  phrases: [
    {
      word: 'どうしたんですか？',
      partOfSpeech: 'expression',
      meaning: 'Anh/Chị sao vậy? (thấy người kia có vẻ khác thường, muốn nghe giải thích)'
    },
    {
      word: 'どうしたらいいですか？',
      partOfSpeech: 'expression',
      meaning: 'Tôi phải làm thế nào? (hỏi xin lời khuyên)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson26-wallet',
      title: 'Tôi không thấy ví đâu',
      speakers: [
        { id: 'yamamoto', name: '山本', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamamoto',
          ja: 'あのう、どうしたんですか？',
          meaning: 'Xin lỗi, anh có chuyện gì vậy ạ?'
        },
        {
          speakerId: 'miller',
          ja: '{財|さい}{布|ふ}がないんです。バスを{降|お}りたときは、ありました。',
          meaning: 'Tôi không thấy ví đâu. Lúc xuống xe buýt thì vẫn còn.'
        },
        {
          speakerId: 'yamamoto',
          ja: 'どんな{財|さい}{布|ふ}ですか？{中|なか}にお{金|かね}がありますか？',
          meaning: 'Ví như thế nào ạ? Trong ví có tiền không ạ?'
        },
        {
          speakerId: 'miller',
          ja: '{黒|くろ}い{財|さい}{布|ふ}です。お{金|かね}はあまりありませんが、カードがあるんです。どうしたらいいですか？',
          meaning:
            'Ví màu đen. Tiền thì không có nhiều, nhưng trong đó có thẻ. Tôi phải làm thế nào?'
        },
        {
          speakerId: 'yamamoto',
          ja: 'すぐ{銀|ぎん}{行|こう}に{連|れん}{絡|らく}したらいいですよ。',
          meaning: 'Anh nên liên lạc ngay với ngân hàng.'
        },
        {
          speakerId: 'miller',
          ja: 'はい。{財|さい}{布|ふ}はどこで{探|さが}したらいいですか？',
          meaning: 'Vâng. Còn ví thì tôi nên tìm ở đâu ạ?'
        },
        {
          speakerId: 'yamamoto',
          ja: 'ごみ{置|お}き{場|ば}の{横|よこ}に{事|じ}{務|む}{所|しょ}があります。{財|さい}{布|ふ}を{拾|ひろ}った{人|ひと}は、そこへ{持|も}って{行|い}きますから。',
          meaning: 'Bên cạnh chỗ để rác có văn phòng. Ai nhặt được ví cũng đem đến đó mà.'
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。この{場|ば}{所|しょ}は{初|はじ}めてなんですが、いっしょに{行|い}っていただけませんか？',
          meaning: 'Vậy ạ. Tôi mới đến đây lần đầu, chị đi cùng tôi được không ạ?'
        },
        {
          speakerId: 'yamamoto',
          ja: 'ええ、いいですよ。{私|わたし}はこのフリーマーケットのボランティアなんです。こちらへどうぞ。',
          meaning:
            'Vâng, được chứ. Tôi là tình nguyện viên của chợ đồ cũ này mà. Mời anh đi lối này.'
        }
      ]
    },
    {
      id: 'conv-lesson26-bon-odori',
      title: 'Sao anh đến muộn thế?',
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'ミラーさん、ずいぶん{遅|おく}れましたね。どうしたんですか？',
          meaning: 'Anh Miller đến khá muộn nhỉ. Có chuyện gì thế?'
        },
        {
          speakerId: 'miller',
          ja: 'すみません。バスが{来|こ}なかったんです。{盆|ぼん}{踊|おど}りは、もう{終|お}わりましたか？',
          meaning: 'Xin lỗi chị. Xe buýt không đến. Múa Bon xong rồi ạ?'
        },
        {
          speakerId: 'sato',
          ja: 'いいえ、これからですよ。{間|ま}に{合|あ}いましたね。',
          meaning: 'Chưa, bây giờ mới bắt đầu. Anh đến kịp rồi.'
        },
        {
          speakerId: 'miller',
          ja: 'よかったです。{盆|ぼん}{踊|おど}りは{初|はじ}めてなんですが、{教|おし}えていただけませんか？',
          meaning: 'May quá. Tôi múa Bon lần đầu, chị chỉ giúp tôi được không?'
        },
        {
          speakerId: 'sato',
          ja: 'すみません、{盆|ぼん}{踊|おど}りは{下|へ}{手|た}なんです。{鈴|すず}{木|き}さんは{上|じょう}{手|ず}ですから、{直|ちょく}{接|せつ}{聞|き}いたらいいですよ。',
          meaning:
            'Xin lỗi, múa Bon thì tôi kém lắm. Anh Suzuki múa giỏi nên anh hỏi trực tiếp anh ấy là được.'
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。{写|しゃ}{真|しん}はどこで{撮|と}ったらいいですか？',
          meaning: 'Vâng. Còn ảnh thì tôi nên chụp ở đâu ạ?'
        },
        {
          speakerId: 'sato',
          ja: 'どこでもいいですよ。でも、まず、{鈴|すず}{木|き}さんに{聞|き}きに{行|い}きましょう。{私|わたし}もいっしょにやりますから。',
          meaning:
            'Ở đâu cũng được. Nhưng trước hết mình đi hỏi anh Suzuki đã. Tôi cũng múa cùng mà.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      flashcardSentences: [
        {
          ja: 'どうしたんですか？',
          meaning: 'Bạn sao vậy? (hỏi tình huống, giọng quan tâm)'
        },
        {
          ja: '{熱|ねつ}があるんです。',
          meaning: 'Tôi bị sốt. (giải thích lý do, trả lời câu "Bạn sao vậy?")'
        },
        {
          ja: 'すてきな{時|と}{計|けい}ですね。どこで{買|か}ったんですか？',
          meaning: 'Đồng hồ đẹp quá. Bạn mua ở đâu thế? (thấy món đồ, muốn biết thêm)'
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は{暇|ひま}なんです。',
          meaning: 'Chủ nhật tôi rảnh mà. (giải thích)'
        }
      ],
      clozes: [
        {
          before: '{明日|あした}から{旅|りょ}{行|こう}に{行|い}く',
          answer: 'んです',
          after: '。',
          distractors: ['なんです', 'んですか', 'ます'],
          meaning: 'Từ mai tôi đi du lịch đấy. (giải thích)'
        },
        {
          before: '{今日|きょう}は{休|やす}み',
          answer: 'なんです',
          after: '。',
          distractors: ['んです', 'だんです', 'のんです'],
          meaning: 'Hôm nay tôi được nghỉ mà. (giải thích)'
        },
        {
          before: '「どうして{遅|おく}れたんですか？」「バスが',
          answer: '{来|こ}なかった',
          after: 'んです。」',
          distractors: ['{来|こ}なくて', '{来|こ}なかったです', '{来|き}ませんでした'],
          meaning: 'Sao bạn đến muộn vậy? - Vì xe buýt không đến.'
        }
      ],
      title: 'Thể giải thích (〜んです)',
      explanation:
        'Dùng thể thường + んです khi muốn giải thích: nêu lý do của điều người nghe đang hỏi hay đang thấy, hoặc nói thêm lý do cho điều mình vừa nói. Khi nói dùng んです, khi viết dùng のです.\n- Động từ: thể thường ({行|い}くんです, {行|い}ったんです).\n- Tính từ い: giữ nguyên ({痛|いた}いんです).\n- Tính từ な: giữ な ({暇|ひま}なんです).\n- Danh từ: thêm な ({休|やす}みなんです).\nChỉ だ (thể thường của です) mới đổi thành な. Phủ định và quá khứ giữ nguyên ({休|やす}みじゃ ないんです, {休|やす}みだったんです).\nChỉ kể một sự thật mà không giải thích gì thì không dùng: tự giới thiệu là {私|わたし}は ミラーです, không nói ミラーなんです.\nKhác với から (bài 9): から chỉ nêu lý do, còn 〜んです cho thấy mình đang giải thích tình hình cho người nghe hiểu, nên nghe mềm hơn. Trả lời どうして thì chọn một trong hai: {時|じ}{間|かん}が ありませんから hoặc {時|じ}{間|かん}が ないんです.',

      examples: [
        {
          ja: '{明日|あした}から{旅|りょ}{行|こう}に{行|い}くんです。',
          meaning: 'Từ mai tôi đi du lịch đấy. (giải thích kế hoạch)'
        },
        {
          ja: 'ちょっと{気|き}{分|ぶん}が{悪|わる}いんです。',
          meaning: 'Tôi thấy hơi khó chịu trong người.'
        },
        {
          ja: '{運|うん}{動|どう}{会|かい}に{行|い}きません。{用|よう}{事|じ}があるんです。',
          meaning: 'Tôi không đi hội thao. Tôi có việc bận mà. (nói thêm lý do)'
        },
        {
          ja: '{今日|きょう}は{休|やす}みなんです。',
          meaning: 'Hôm nay tôi được nghỉ mà.'
        }
      ],
      answers: {
        explanation:
          'Hỏi bằng 〜んですか khi muốn người nghe giải thích điều mình vừa thấy hay nghe. Câu hỏi thân mật 〜の？ ở bài 20 cùng nghĩa với mẫu này.\n- Hỏi cho chắc: {雨|あめ}が {降|ふ}って いるんですか. Còn 〜でしょう？ (bài 21) thì dùng khi mình đã nghĩ là đúng và chờ người nghe đồng ý.\n- Hỏi thêm: どこで {買|か}ったんですか.\n- Hỏi lý do: どうして {遅|おく}れたんですか. Sau どうして, 〜んですか nghe tự nhiên hơn 〜ますか, 〜ましたか (bài 9).\n- Hỏi chuyện gì xảy ra: どう したんですか.\nKhi nêu lý do thì trả lời bằng 〜んです. Khi chỉ cho biết thông tin thì trả lời bình thường ({駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました).\nKhông có gì cần giải thích mà vẫn hỏi 〜んですか thì dễ làm người nghe khó chịu.',

        examples: [
          {
            ja: 'どうして{遅|おく}れたんですか？',
            meaning: 'Sao anh đến muộn?',

            dialogueGroup: 'qa-26-1-1',
            speaker: { name: '課長', gender: 'male' }
          },
          {
            ja: 'バスが{来|こ}なかったんです。',
            meaning: 'Vì xe buýt không đến.',

            dialogueGroup: 'qa-26-1-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'すてきな{靴|くつ}ですね。どこで{買|か}ったんですか？',
            meaning: 'Đôi giày đẹp quá. Chị mua ở đâu thế?',

            dialogueGroup: 'qa-26-1-2',
            speaker: { name: 'キム', gender: 'female' }
          },
          {
            ja: '{駅|えき}の{前|まえ}の{店|みせ}で{買|か}いました。',
            meaning: 'Tôi mua ở cửa hàng trước nhà ga.',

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
          ja: '{切|きっ}{符|ぷ}の{買|か}い{方|かた}がわからないんですが、{教|おし}えてください。',
          meaning:
            'Tôi không biết cách mua vé, anh/chị chỉ cho tôi với. (nói hoàn cảnh trước khi nhờ)'
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}が{出|で}ない',
          answer: 'んですが',
          after: '……。',
          distractors: ['なんですが', 'だんですが', 'んですか'],
          meaning: 'Nước nóng không chảy ra ạ... (mở đầu để nhờ giúp)'
        },
        {
          before: '{頭|あたま}が',
          answer: '{痛|いた}い',
          after: 'んですが、{帰|かえ}ってもいいですか？',
          distractors: ['{痛|いた}いな', '{痛|いた}いだ', '{痛|いた}くて'],
          meaning: 'Tôi bị đau đầu, tôi về được không ạ?'
        },
        {
          before: 'あしたは{子|こ}どもの{誕|たん}{生|じょう}{日|び}',
          answer: 'なんですが',
          after: '、{早|はや}く{帰|かえ}ってもいいですか？',
          distractors: ['んですが', 'だんですが', 'なんですか'],
          meaning: 'Ngày mai là sinh nhật con tôi, tôi về sớm được không ạ?'
        }
      ],
      title: 'Mở đầu nhẹ nhàng (〜んですが)',
      explanation:
        'Dùng 〜んですが để nói hoàn cảnh của mình trước, rồi mới nhờ, mời, xin phép hoặc hỏi cách làm. Cách ghép giống 〜んです. が ở đây không có nghĩa là "nhưng" như ở bài 8, chỉ để mở lời cho nhẹ nhàng, giống が trong すみませんが (bài 14) và けど mở đầu câu nói thân mật (bài 20). Khi người nghe tự đoán được phần sau thì có thể bỏ lửng.',
      examples: [
        {
          ja: 'お{湯|ゆ}が{出|で}ないんですが……。',
          meaning: 'Nước nóng không chảy ra ạ... (nhờ xem giúp)'
        }
      ],
      answers: {
        examples: [
          {
            ja: '{頭|あたま}が{痛|いた}いんですが、{帰|かえ}ってもいいですか？',
            meaning: 'Tôi bị đau đầu, tôi về được không ạ?',

            dialogueGroup: 'qa-26-2-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、いいですよ。お{大|だい}{事|じ}に。',
            meaning: 'Vâng, được chứ. Giữ gìn sức khỏe nhé.',

            dialogueGroup: 'qa-26-2-1',
            speaker: { name: '課長', gender: 'male' }
          },
          {
            ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}とスキーに{行|い}くんですが、ミラーさんもいっしょに{行|い}きませんか？',
            meaning: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller đi cùng không?',

            dialogueGroup: 'qa-26-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、ぜひ。',
            meaning: 'Vâng, nhất định rồi.',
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
          ja: 'この{漢|かん}{字|じ}の{読|よ}み{方|かた}を{教|おし}えていただけませんか？',
          meaning: 'Anh có thể chỉ cho tôi cách đọc chữ kanji này được không? (nhờ rất lịch sự)'
        }
      ],
      clozes: [
        {
          before: 'レポートを{見|み}て',
          answer: 'いただけませんか',
          after: '？',
          distractors: ['いただきませんか', 'もらいませんか', 'あげませんか'],
          meaning: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?'
        },
        {
          before: 'いい{先|せん}{生|せい}を',
          answer: '{紹|しょう}{介|かい}して',
          after: 'いただけませんか？',
          distractors: [
            '{紹|しょう}{介|かい}し',
            '{紹|しょう}{介|かい}する',
            '{紹|しょう}{介|かい}した'
          ],
          meaning: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?'
        },
        {
          before: '{日|に}{本|ほん}{語|ご}の{手|て}{紙|がみ}を',
          answer: '{直|なお}して',
          after: 'いただけませんか？',
          distractors: ['{直|なお}しって', '{直|なお}すて', '{直|なお}した'],
          meaning: 'Anh/chị sửa giúp tôi lá thư tiếng Nhật được không ạ?'
        }
      ],
      title: 'Nhờ vả lịch sự (〜ていただけませんか)',
      explanation:
        'V-て いただけませんか là lời nhờ rất lịch sự, nghĩa đen là "tôi có thể được anh/chị làm V cho không?". いただきます ở đây là cách nói khiêm nhường của もらいます, nên người làm V là người nghe, giống V-て もらいます (bài 24). Có ませんか nhưng đây là lời nhờ, không phải lời rủ như V-ませんか (bài 6). Vì là hỏi chứ không phải bảo nên lịch sự hơn V-て ください (bài 14). Dùng với người trên, người lạ, hoặc khi nhờ việc lớn. Thường đi sau 〜んですが. Phải nói いただけませんか (thể khả năng, học ở bài 27), không nói いただきませんか.',
      examples: [],
      answers: {
        explanation:
          'Đồng ý thì nói ええ、いいですよ. Từ chối khéo thì nói すみません rồi nêu lý do bằng 〜んです.',
        examples: [
          {
            ja: 'レポートを{見|み}ていただけませんか？',
            meaning: 'Chị xem giúp tôi bản báo cáo được không ạ?',

            dialogueGroup: 'qa-26-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: 'Vâng, được chứ.',
            dialogueGroup: 'qa-26-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いい{先|せん}{生|せい}を{紹|しょう}{介|かい}していただけませんか？',
            meaning: 'Anh giới thiệu giúp tôi một giáo viên giỏi được không ạ?',

            dialogueGroup: 'qa-26-3-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: 'すみません、{今|いま}、ちょっと{忙|いそが}しいんです。',
            meaning: 'Xin lỗi, bây giờ tôi hơi bận.',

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
          ja: 'どこで{切|きっ}{符|ぷ}を{買|か}ったらいいですか？',
          meaning: 'Tôi nên mua vé ở đâu? (xin lời khuyên, cách nói thường dùng khi trò chuyện)'
        },
        {
          ja: '{駅|えき}で{買|か}ったらいいですよ。',
          meaning: 'Bạn mua ở nhà ga là được. (trả lời câu "Tôi nên mua vé ở đâu?")'
        }
      ],

      clozes: [
        {
          before: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、',
          answer: 'どう',
          after: 'したらいいですか？',
          distractors: ['どこ', 'どうして', 'どの'],
          meaning: 'Tôi muốn tham quan Tòa nhà Quốc hội, tôi phải làm thế nào?'
        },
        {
          before: 'どう',
          answer: 'したら',
          after: 'いいですか？',
          distractors: ['しても', 'しては', 'した'],
          meaning: 'Tôi phải làm thế nào?'
        },
        {
          before: '「どこで{切|きっ}{符|ぷ}を{買|か}ったらいいですか？」「あの{機|き}{械|かい}で',
          answer: '{買|か}ったら',
          after: 'いいですよ。」',
          distractors: ['{買|か}いたら', '{買|か}いったら', '{買|か}ったり'],
          meaning: 'Tôi nên mua vé ở đâu? - Bạn mua ở cái máy kia là được.'
        }
      ],
      title: 'Hỏi lời khuyên (từ để hỏi + V-たら いいですか)',
      explanation:
        'Dùng từ để hỏi (どこ, いつ, {何|なに}, どう...) + V-たら いいですか khi không biết phải làm thế nào và muốn người nghe khuyên hoặc chỉ cho mình. V-たら là thể đã học ở bài 25, nên nghĩa đen của câu hỏi là "làm gì thì được?".\nĐừng nhầm với V-ても いいですか (bài 15): V-ても いいですか là xin phép làm việc mình đã định, còn từ để hỏi + V-たら いいですか là hỏi xem nên làm thế nào.\nどうやって {行|い}きますか (bài 16) chỉ hỏi cách đi, còn どうやって {行|い}ったら いいですか là nhờ người nghe khuyên nên đi cách nào.',
      examples: [],
      answers: {
        explanation:
          'Khuyên thì dùng V-たら いいですよ. Cũng có thể chỉ cần cho biết thông tin (あの {店|みせ}が {安|やす}いですよ).',
        examples: [
          {
            ja: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、どうしたらいいですか？',
            meaning: 'Tôi muốn tham quan Tòa nhà Quốc hội, tôi phải làm thế nào?',

            dialogueGroup: 'qa-26-4-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{直|ちょく}{接|せつ}{行|い}ったらいいですよ。{平|へい}{日|じつ}はいつでも{見|けん}{学|がく}することができます。',
            meaning: 'Anh cứ đến thẳng đó là được. Ngày thường thì lúc nào cũng tham quan được.',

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
          ja: '{魚|さかな}はあまり{好|す}きじゃないんです。',
          meaning: 'Cá thì tôi không thích lắm.'
        }
      ],
      clozes: [
        {
          before: '「よくカラオケに{行|い}きますか？」「いいえ。カラオケ',
          answer: 'は',
          after: '{好|す}きじゃないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning:
            'Bạn có hay đi karaoke không? - Không. Karaoke thì tôi không thích. (nói về điều vừa được hỏi)'
        },
        {
          before: '「{財|さい}{布|ふ}にカードがありますか？」「いいえ、カード',
          answer: 'は',
          after: 'ありません。」',
          distractors: ['を', 'に', 'で'],
          meaning: 'Trong ví có thẻ không? - Không, thẻ thì không có. (nói về điều vừa được hỏi)'
        },
        {
          before: '{運|うん}{動|どう}{会|かい}は{嫌|きら}いですが、{盆|ぼん}{踊|おど}り',
          answer: 'は',
          after: '{好|す}きです。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Hội thao thì tôi ghét, nhưng múa Bon thì tôi thích. (so hai thứ)'
        }
      ],
      title: 'Đưa N lên làm chủ đề (が→は)',
      explanation:
        'Danh từ đi với {好|す}きです, {嫌|きら}いです, {上|じょう}{手|ず}です, {下|へ}{手|た}です, わかります, あります thường dùng が (bài 9). Khi nói tiếp về danh từ vừa được nhắc tới, hoặc khi so hai thứ với nhau, thì đưa danh từ đó lên làm chủ đề và đổi が thành は. Tiếng Việt thường dịch bằng "thì". Bài 17 và bài 24 đã đổi を thành は theo cùng cách này.',

      examples: [],
      answers: {
        examples: [
          {
            ja: 'よくカラオケに{行|い}きますか？',
            meaning: 'Bạn có hay đi karaoke không?',

            dialogueGroup: 'qa-26-5-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'いいえ、あまり{行|い}きません。カラオケは{好|す}きじゃないんです。',
            meaning: 'Không, tôi ít đi. Karaoke thì tôi không thích.',

            dialogueGroup: 'qa-26-5-1',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    }
  ]
};
