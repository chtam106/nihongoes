import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 29 (V-ています state, V-てしまいました, それ/その/そう). */
export const n4Lesson29: Lesson = {
  id: 'lesson-29',
  number: 29,
  title: 'Tôi để quên ô trên tàu mất rồi',
  focus:
    'Tả trạng thái kết quả với V-ています, việc đã xong hẳn hoặc đáng tiếc với V-てしまいました, nơi đến với に, nhắc lại điều vừa nói với それ/その/そう, báo tìm thấy với ありました, và どこかで/どこかに.',
  vocab: [
    {
      word: '{開|あ}きます',
      partOfSpeech: 'verb',
      meaning: 'mở ra [ドアが～: cửa mở ra]'
    },
    {
      word: '{閉|し}まります',
      partOfSpeech: 'verb',
      meaning: 'đóng lại [ドアが～: cửa đóng lại]'
    },
    {
      word: 'つきます',
      partOfSpeech: 'verb',
      meaning: 'sáng lên [電気が～: đèn sáng lên]'
    },
    {
      word: '{消|き}えます',
      partOfSpeech: 'verb',
      meaning: 'tắt đi [電気が～: đèn tắt]'
    },
    {
      word: '{壊|こわ}れます',
      partOfSpeech: 'verb',
      meaning: 'hỏng (đồ vật nói chung) [いすが～: ghế hỏng]'
    },
    {
      word: '{割|わ}れます',
      partOfSpeech: 'verb',
      meaning: 'vỡ [コップが～: cốc vỡ]'
    },
    {
      word: '{折|お}れます',
      partOfSpeech: 'verb',
      meaning: 'gãy [木が～: cây gãy]'
    },
    {
      word: '{破|やぶ}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'rách [紙が～: giấy rách]'
    },
    {
      word: '{汚|よご}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'bẩn [服が～: quần áo bẩn]'
    },
    {
      word: '{付|つ}きます',
      partOfSpeech: 'verb',
      meaning: 'có gắn, dính [ポケットが～: có túi]'
    },
    {
      word: '{外|はず}れます',
      partOfSpeech: 'verb',
      meaning: 'bung, tuột ra [ボタンが～: cúc áo bung ra]'
    },
    {
      word: '{止|と}まります',
      partOfSpeech: 'verb',
      meaning: 'dừng lại, đỗ [車が～: xe dừng lại]'
    },
    {
      word: 'まちがえます',
      partOfSpeech: 'verb',
      meaning: 'nhầm, làm sai [道を～: nhầm đường]'
    },
    {
      word: '{落|お}とします',
      partOfSpeech: 'verb',
      meaning: 'làm rơi, đánh rơi'
    },
    {
      word: '{掛|か}かります',
      partOfSpeech: 'verb',
      meaning: 'được khóa [鍵が～: cửa đã khóa]'
    },
    {
      word: 'ふきます',
      partOfSpeech: 'verb',
      meaning: 'lau, chùi'
    },
    {
      word: '{取|と}り{替|か}えます',
      partOfSpeech: 'verb',
      meaning: 'thay (bỏ cái cũ, lắp cái mới) [電池を～: thay pin]'
    },
    {
      word: '{片|かた}づけます',
      partOfSpeech: 'verb',
      meaning: 'dọn gọn, cất gọn (đồ đạc) [部屋を～: dọn phòng]'
    },
    {
      word: 'お{皿|さら}',
      partOfSpeech: 'noun',
      meaning: 'cái đĩa (đựng thức ăn)'
    },
    {
      word: 'お{茶|ちゃ}{碗|わん}',
      partOfSpeech: 'noun',
      meaning: 'bát ăn cơm, chén'
    },
    {
      word: 'コップ',
      partOfSpeech: 'noun',
      meaning: 'cốc, ly'
    },
    {
      word: 'ガラス',
      partOfSpeech: 'noun',
      meaning: 'kính, thủy tinh (chất liệu)'
    },
    {
      word: '{袋|ふくろ}',
      partOfSpeech: 'noun',
      meaning: 'túi, bao (giấy, ni lông)'
    },
    {
      word: '{書|しょ}{類|るい}',
      partOfSpeech: 'noun',
      meaning: 'giấy tờ (hồ sơ, hợp đồng, ...)'
    },
    {
      word: '{枝|えだ}',
      partOfSpeech: 'noun',
      meaning: 'cành cây'
    },
    {
      word: '{駅|えき}{員|いん}',
      partOfSpeech: 'noun',
      meaning: 'nhân viên nhà ga'
    },
    {
      word: 'ホーム',
      partOfSpeech: 'noun',
      meaning: 'platform - sân ga (chỗ đứng đợi tàu)'
    },
    {
      word: '{交|こう}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: 'đồn cảnh sát, bốt cảnh sát'
    },
    {
      word: 'スピーチ',
      partOfSpeech: 'noun',
      meaning: 'speech - bài phát biểu (～を します: phát biểu)'
    },
    {
      word: '{返|へん}{事|じ}',
      partOfSpeech: 'noun',
      meaning: 'lời hồi đáp, trả lời (thư, lời mời) (～を します: trả lời)'
    },
    {
      word: '{今|いま}の{電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: '(chuyến) tàu điện vừa chạy'
    },
    {
      word: '{忘|わす}れ{物|もの}',
      partOfSpeech: 'noun',
      meaning: 'đồ bỏ quên'
    },
    {
      word: 'このくらい',
      partOfSpeech: 'adverb',
      meaning: 'cỡ chừng này, khoảng chừng này'
    },
    {
      word: '～{側|がわ}',
      partOfSpeech: 'suffix',
      meaning: 'phía ~, mặt ~ (một bên của vật: 右側 bên phải)'
    },
    {
      word: 'ポケット',
      partOfSpeech: 'noun',
      meaning: 'pocket - túi (trên quần áo, cặp)'
    },
    {
      word: '～{辺|へん}',
      partOfSpeech: 'suffix',
      meaning: 'quanh ~, khu vực ~ (この辺: quanh đây)'
    },
    {
      word: '{網|あみ}{棚|だな}',
      partOfSpeech: 'noun',
      meaning: 'giá để hành lý (trên tàu, xe)'
    },
    {
      word: '{確|たし}か',
      partOfSpeech: 'adverb',
      meaning: 'nếu tôi nhớ không nhầm (nói theo trí nhớ)'
    },
    {
      word: '{地|じ}{震|しん}',
      partOfSpeech: 'noun',
      meaning: 'động đất'
    },
    {
      word: '{壁|かべ}',
      partOfSpeech: 'noun',
      meaning: 'tường'
    },
    {
      word: '{針|はり}',
      partOfSpeech: 'noun',
      meaning: 'kim đồng hồ'
    },
    {
      word: '{指|さ}します',
      partOfSpeech: 'verb',
      meaning: 'chỉ vào, trỏ'
    },
    {
      word: '{駅|えき}{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'trước ga'
    },
    {
      word: '{倒|たお}れます',
      partOfSpeech: 'verb',
      meaning: 'đổ xuống, ngã'
    },
    {
      word: '{西|にし}',
      partOfSpeech: 'noun',
      meaning: 'phía tây, hướng tây'
    },
    {
      word: '～の{方|ほう}',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: 'phía ~, về hướng ~ (西の方: phía tây)'
    },
    {
      word: '{燃|も}えます',
      partOfSpeech: 'verb',
      meaning: 'bốc cháy, cháy'
    },
    {
      word: 'レポーター',
      partOfSpeech: 'noun',
      meaning: 'reporter - phóng viên'
    }
  ],
  phrases: [
    {
      word: 'お{先|さき}にどうぞ。',
      partOfSpeech: 'expression',
      meaning: 'Mời anh/chị cứ về trước. (cũng dùng khi mời đi trước, làm trước)'
    },
    {
      word: '{覚|おぼ}えていません。',
      partOfSpeech: 'expression',
      meaning: 'Tôi không nhớ.'
    },
    { word: 'ああ、よかった。', partOfSpeech: 'expression', meaning: 'Ôi, may quá.' }
  ],
  conversation: [
    {
      id: 'conv-lesson29-lost-bag',
      title: 'Tôi để quên túi ở đâu đó mất rồi',
      speakers: [
        { id: 'lee', name: 'リー', gender: 'female' },
        { id: 'staff', name: '駅員', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lee',
          ja: 'あのう、すみません。どこかに{袋|ふくろ}を{忘|わす}れてしまったんですが……。',
          meaning: 'Xin lỗi anh. Tôi để quên cái túi ở đâu đó mất rồi...'
        },
        {
          speakerId: 'staff',
          ja: 'それは{大|たい}{変|へん}ですね。どんな{袋|ふくろ}ですか？',
          meaning: 'Thế thì gay quá nhỉ. Cái túi như thế nào ạ?'
        },
        {
          speakerId: 'lee',
          ja: '{白|しろ}くて、このくらいの{袋|ふくろ}です。{中|なか}に{書|しょ}{類|るい}とお{皿|さら}が{入|はい}っています。',
          meaning: 'Cái túi màu trắng, cỡ chừng này. Trong túi có giấy tờ và đĩa.'
        },
        {
          speakerId: 'staff',
          ja: '{今|いま}の{電|でん}{車|しゃ}に{乗|の}るとき、{持|も}っていましたか？',
          meaning: 'Lúc lên chuyến tàu vừa rồi, chị có cầm nó không?'
        },
        {
          speakerId: 'lee',
          ja: 'はい。あ、{確|たし}か、{網|あみ}{棚|だな}に{置|お}きました。',
          meaning: 'Có. À, nếu tôi nhớ không nhầm thì tôi để lên giá hành lý.'
        },
        {
          speakerId: 'staff',
          ja: 'じゃ、{電|でん}{話|わ}で{聞|き}きますから、ちょっと{待|ま}ってください。',
          meaning: 'Vậy tôi gọi điện hỏi, chị đợi một chút nhé.'
        },
        {
          speakerId: 'staff',
          ja: 'ありましたよ。その{袋|ふくろ}は{今|いま}、{横|よこ}{浜|はま}{駅|えき}にあります。でも、お{皿|さら}が{割|わ}れています。',
          meaning: 'Tìm thấy rồi đấy. Cái túi đó hiện ở ga Yokohama. Nhưng cái đĩa bị vỡ rồi.'
        },
        {
          speakerId: 'lee',
          ja: 'えっ。{書|しょ}{類|るい}は{汚|よご}れていませんか？',
          meaning: 'Ôi. Giấy tờ có bị bẩn không ạ?'
        },
        {
          speakerId: 'staff',
          ja: 'ええ、{書|しょ}{類|るい}は{大|だい}{丈|じょう}{夫|ぶ}ですよ。',
          meaning: 'Không, giấy tờ thì không sao đâu.'
        },
        {
          speakerId: 'lee',
          ja: 'ああ、よかった。',
          meaning: 'Ôi, may quá.'
        },
        {
          speakerId: 'staff',
          ja: '{横|よこ}{浜|はま}{駅|えき}の{事|じ}{務|む}{所|しょ}は{8|はち}{時|じ}に{閉|し}まりますから、すぐ{横|よこ}{浜|はま}に{行|い}ってください。',
          meaning: 'Văn phòng ga Yokohama đóng cửa lúc 8 giờ nên chị đến Yokohama ngay nhé.'
        },
        {
          speakerId: 'lee',
          ja: 'はい、そうします。ありがとうございました。',
          meaning: 'Vâng, tôi sẽ làm vậy. Cảm ơn anh.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ています (resulting state)',
      flashcardSentences: [
        {
          ja: 'ドアが{開|あ}いています。',
          meaning: 'Cửa đang mở. (tả trạng thái, không nói ai mở)'
        }
      ],
      clozes: [
        {
          before: '{窓|まど}が',
          answer: '{割|わ}れて',
          after: 'います。',
          distractors: ['{割|わ}って', '{割|わ}れる', '{割|わ}れって'],
          meaning: 'Cửa sổ bị vỡ.'
        },
        {
          before: '{電|でん}{気|き}が',
          answer: 'ついています',
          after: '。',
          distractors: ['つきます', 'つけています', 'ついていません'],
          meaning: 'Đèn đang sáng.'
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}のドア',
          answer: 'が',
          after: '{閉|し}まっています。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Cửa phòng họp đang đóng.'
        }
      ],
      title: 'Trạng thái kết quả (V-ています)',
      explanation:
        'Nội động từ là động từ không có tân ngữ. Ở bài này, đó là các động từ nói sự vật thay đổi mà không nói ai làm: {窓|まど}が {開|あ}きます (cửa sổ mở ra). Ngoại động từ nói ai đó làm việc gì: {窓|まど}を {開|あ}けます (mở cửa sổ, bài 14). Nội động từ chỉ sự thay đổi + V-て います tả trạng thái còn lại sau sự thay đổi đó. {窓|まど}が {割|わ}れました là cửa sổ đã vỡ, {窓|まど}が {割|わ}れて います là bây giờ cửa sổ vẫn đang ở tình trạng vỡ.\n- Dùng が khi tả điều đang thấy trước mắt (bài 14), dùng は khi sự vật đã là chủ đề.\n- {窓|まど}を {開|あ}けて います là ai đó đang mở cửa sổ (bài 14). {窓|まど}が {開|あ}いて います là cửa sổ đang ở trạng thái mở, cùng loại với {結|けっ}{婚|こん}して います ở bài 15.\n- Hay dùng: {開|あ}きます, {閉|し}まります, つきます, {消|き}えます, {壊|こわ}れます, {割|わ}れます.',
      examples: [
        { ja: '{窓|まど}が{割|わ}れています。', meaning: 'Cửa sổ bị vỡ.' },
        { ja: '{電|でん}{気|き}がついています。', meaning: 'Đèn đang sáng.' },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}のドアが{閉|し}まっています。',
          meaning: 'Cửa phòng họp đang đóng.'
        },
        { ja: 'このいすは{壊|こわ}れています。', meaning: 'Cái ghế này bị hỏng.' }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}に{傘|かさ}を{忘|わす}れてしまいました。',
          meaning: 'Tôi để quên ô trên tàu điện mất rồi.'
        },
        {
          ja: 'レポートはもう{書|か}いてしまいました。',
          meaning: 'Tôi đã viết xong bản báo cáo rồi.'
        },
        {
          ja: 'あしたまでにこの{本|ほん}を{読|よ}んでしまいます。',
          meaning: 'Chậm nhất là ngày mai tôi sẽ đọc xong cuốn sách này.'
        }
      ],
      clozes: [
        {
          before: 'パスポートを{無|な}くして',
          answer: 'しまいました',
          after: '。',
          distractors: ['しまいます', 'しまいません', 'しまいましょう'],
          meaning: 'Tôi lỡ làm mất hộ chiếu rồi.'
        },
        {
          before: '{漢|かん}{字|じ}の{宿|しゅく}{題|だい}はもう',
          answer: 'やって',
          after: 'しまいました。',
          distractors: ['やりて', 'やった', 'やる'],
          meaning: 'Bài tập chữ Hán thì tôi đã làm xong hết rồi.'
        },
        {
          before: '{昼|ひる}ごはんまでにレポートを{書|か}いて',
          answer: 'しまいます',
          after: '。',
          distractors: ['しまいました', 'います', 'あります'],
          meaning: 'Trước bữa trưa, tôi sẽ viết xong báo cáo.'
        }
      ],
      title: 'Hoàn thành hoặc tiếc nuối (V-てしまいました)',
      explanation:
        'V-て しまいます có hai nghĩa:\n- Làm xong hẳn, làm hết. V-て しまいました là đã xong hẳn, V-て しまいます là sẽ làm xong hẳn, hay đi với までに (bài 17). もう V ました (bài 7) chỉ nói đã làm rồi, còn mẫu này nhấn mạnh là xong hết, không còn gì.\n- Tiếc nuối, hoặc lỡ xảy ra ngoài ý muốn, giống "mất rồi", "lỡ". Nghĩa này thường dùng V-て しまいました.\nNghĩa nào thì nhìn vào việc được nói tới: làm bài tập là xong, đánh rơi ví là tiếc.\nKhi giải thích chuyện vừa xảy ra thì dùng V-て しまったんです (んです: bài 26).',
      examples: [
        {
          ja: '{昼|ひる}ごはんまでにレポートを{書|か}いてしまいます。',
          meaning: 'Trước bữa trưa, tôi sẽ viết xong báo cáo.'
        },
        {
          ja: '{持|も}って{来|き}たワインはみんなで{飲|の}んでしまいました。',
          meaning: 'Chỗ rượu vang mang đến, mọi người uống hết rồi.'
        },
        {
          ja: '{漢|かん}{字|じ}の{宿|しゅく}{題|だい}はもうやってしまいました。',
          meaning: 'Bài tập chữ Hán thì tôi đã làm xong hết rồi.'
        },
        {
          ja: '{電|でん}{車|しゃ}に{傘|かさ}を{忘|わす}れてしまいました。',
          meaning: 'Tôi để quên ô trên tàu điện mất rồi.'
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{忘|わす}れ{物|もの}を{取|と}りに{事|じ}{務|む}{所|しょ}に{行|い}きます。',
          meaning: 'Tôi đến văn phòng để lấy đồ bỏ quên.'
        }
      ],
      clozes: [
        {
          before: 'すぐ{交|こう}{番|ばん}',
          answer: 'に',
          after: '{行|い}かないと。',
          distractors: ['で', 'を', 'が'],
          meaning: 'Phải đến đồn cảnh sát ngay thôi.'
        },
        {
          before: 'あした{友|とも}{達|だち}がうちに',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['{行|い}きます', '{帰|かえ}ります', '{来|き}ました'],
          meaning: 'Ngày mai bạn tôi đến nhà tôi.'
        },
        {
          before: '{今|こん}{晩|ばん}は{早|はや}く{家|うち}',
          answer: 'に',
          after: '{帰|かえ}ります。',
          distractors: ['で', 'を', 'が'],
          meaning: 'Tối nay tôi về nhà sớm.'
        }
      ],
      title: 'Đích đến với に',
      explanation:
        'Với {行|い}きます, {来|き}ます, {帰|かえ}ります, có thể dùng に thay cho へ để chỉ nơi đến. Hai cách nghĩa gần như nhau (へ: bài 5). Đừng nhầm với に chỉ mục đích ở bài 13 ({買|か}い{物|もの}に {行|い}きます: đi mua sắm).',
      examples: [
        {
          ja: '{来|らい}{月|げつ}、{国|くに}に{帰|かえ}ります。',
          meaning: 'Tháng sau tôi về nước.'
        },
        {
          ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}が{日|に}{本|ほん}に{来|き}ます。',
          meaning: 'Tuần sau bạn tôi đến Nhật.'
        },
        {
          ja: '{財|さい}{布|ふ}を{落|お}としてしまったんです。',
          meaning: 'Tôi đánh rơi ví mất rồi.',

          dialogueGroup: 'qa-3-29',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: 'すぐ{交|こう}{番|ばん}に{行|い}かないと。',
          meaning: 'Phải đến đồn cảnh sát ngay thôi.',

          dialogueGroup: 'qa-3-29',
          speaker: { name: 'ユキ', gender: 'female' }
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      flashcardSentences: [
        {
          ja: 'それは{大|たい}{変|へん}ですね。',
          meaning: 'Thế thì gay quá nhỉ. (đáp lại câu "Tôi đánh rơi ví rồi.")'
        }
      ],
      clozes: [
        {
          before: '「{財|さい}{布|ふ}を{落|お}としてしまったんです。」「',
          answer: 'それ',
          after: 'は{大|たい}{変|へん}ですね。」',
          distractors: ['その', 'そう', 'あれ'],
          meaning: 'Tôi đánh rơi ví mất rồi. - Thế thì gay quá nhỉ.'
        },
        {
          before: '「{駅|えき}{員|いん}に{言|い}ってください。」「はい、',
          answer: 'そう',
          after: 'します。」',
          distractors: ['それ', 'その', 'ああ'],
          meaning: 'Anh nói với nhân viên nhà ga đi. - Vâng, tôi sẽ làm vậy.'
        },
        {
          before: '「{駅|えき}の{前|まえ}に{新|あたら}しいパン{屋|や}ができましたよ。」「ああ、',
          answer: 'その',
          after: '{店|みせ}へはもう{行|い}きました。」',
          distractors: ['それ', 'そう', 'この'],
          meaning: 'Trước ga mới mở một tiệm bánh mì đấy. - À, tiệm đó tôi đến rồi.'
        }
      ],
      title: 'Nhắc lại điều vừa nói (それ/その/そう)',
      explanation:
        'Ở bài 2, それ và その chỉ vật ở gần người nghe. Ở đây chúng chỉ điều vừa được nói tới, không cần nhìn thấy.\n- それ: cả điều người kia vừa nói (それは {大|たい}{変|へん}ですね).\n- その + danh từ: người, vật vừa được nhắc tới.\n- そう: thay cho việc vừa được nói tới. そう します là "tôi sẽ làm vậy", dùng để nhận lời khuyên, lời đề nghị.\nTrong văn viết, その chỉ điều đã nói ở câu trước.',
      examples: [
        {
          ja: '{先|せん}{週|しゅう}、{友|とも}{達|だち}に{会|あ}いました。その{友|とも}{達|だち}は{来|らい}{月|げつ}、イギリスへ{行|い}きます。',
          meaning: 'Tuần trước tôi gặp một người bạn. Người bạn đó tháng sau sẽ đi Anh.'
        },
        {
          ja: 'パスポートを{無|な}くしてしまったんです。',
          meaning: 'Tôi làm mất hộ chiếu rồi.',

          dialogueGroup: 'qa-1-29',
          speaker: { name: 'マリア', gender: 'female' }
        },
        {
          ja: 'それは{大|たい}{変|へん}ですね。',
          meaning: 'Thế thì gay quá nhỉ.',

          dialogueGroup: 'qa-1-29',
          speaker: { name: '山田', gender: 'male' }
        },
        {
          ja: '{熱|ねつ}がありますね。{早|はや}く{帰|かえ}って、{休|やす}んでください。',
          meaning: 'Anh bị sốt rồi. Anh về sớm nghỉ đi.',

          dialogueGroup: 'qa-0-29',
          speaker: { name: '佐藤', gender: 'female' }
        },
        {
          ja: 'ええ、そうします。',
          meaning: 'Vâng, tôi sẽ làm vậy.',
          dialogueGroup: 'qa-0-29',
          speaker: { name: 'ミラー', gender: 'male' }
        },
        {
          ja: '{駅|えき}の{前|まえ}に{新|あたら}しいパン{屋|や}ができましたよ。',
          meaning: 'Trước ga mới mở một tiệm bánh mì đấy.',

          dialogueGroup: 'qa-2-29',
          speaker: { name: '林', gender: 'female' }
        },
        {
          ja: 'ああ、その{店|みせ}へはもう{行|い}きました。',
          meaning: 'À, tiệm đó tôi đến rồi.',

          dialogueGroup: 'qa-2-29',
          speaker: { name: '小川', gender: 'male' }
        }
      ]
    },
    {
      pattern: 'ありました',
      flashcardSentences: [
        { ja: 'あ、{眼|め}{鏡|がね}、ありました。', meaning: 'À, kính đây rồi.' }
      ],
      clozes: [
        {
          before: 'かばん、',
          answer: 'ありました',
          after: 'よ。',
          distractors: ['いました', 'ありません', 'あります'],
          meaning: 'Tìm thấy cái cặp rồi đấy.'
        },
        {
          before: '「{財|さい}{布|ふ}はありましたか？」「はい、{交|こう}{番|ばん}に',
          answer: 'ありました',
          after: '。」',
          distractors: ['いました', 'ありません', 'ありませんでした'],
          meaning: 'Tìm thấy ví chưa? - Rồi, nó ở đồn cảnh sát.'
        },
        {
          before: '「ミラーさんは？」「あ、あそこに',
          answer: 'いました',
          after: '。」',
          distractors: ['ありました', 'いましょう', 'いません'],
          meaning: 'Anh Miller đâu rồi? - À, thấy rồi, anh ấy ở đằng kia.'
        }
      ],
      title: 'Tìm thấy (ありました)',
      explanation:
        'ありました dùng khi vừa tìm thấy thứ đang tìm, không phải "đã có" trong quá khứ. Khác với あります (bài 10) chỉ nói là có. Tìm thấy người hay con vật thì dùng いました.',
      examples: [{ ja: 'かばん、ありましたよ。', meaning: 'Tìm thấy cái cặp rồi đấy.' }],
      answers: {
        explanation:
          'Hỏi "tìm thấy chưa" là ありましたか. Không tìm thấy thì nói いいえ、ありませんでした.',
        examples: [
          {
            ja: '{鍵|かぎ}はありましたか？',
            meaning: 'Tìm thấy chìa khóa chưa?',

            dialogueGroup: 'qa-4-29',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、ポケットの{中|なか}にありました。',
            meaning: 'Rồi, nó ở trong túi áo.',

            dialogueGroup: 'qa-4-29',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'どこかで / どこかに',
      flashcardSentences: [
        {
          ja: 'どこかで{会|あ}ったことがありますね。',
          meaning: 'Chúng ta từng gặp nhau ở đâu đó rồi nhỉ.'
        },
        {
          ja: '{鍵|かぎ}をどこかに{置|お}いてしまいました。',
          meaning: 'Tôi để chìa khóa ở đâu đó mất rồi.'
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どこかで',
          after: '{財|さい}{布|ふ}を{落|お}としてしまいました。',
          distractors: ['どこか', 'どこでも', 'どこで'],
          meaning: 'Tôi đánh rơi ví ở đâu đó mất rồi.'
        },
        {
          before: '',
          answer: 'どこかに',
          after: '{電|でん}{話|わ}がありますか？',
          distractors: ['どこかで', 'どこにも', 'どこでも'],
          meaning: 'Có chỗ nào có điện thoại không?'
        },
        {
          before: 'どこか',
          answer: 'で',
          after: '{休|やす}みましょう。',
          distractors: ['に', 'を', 'が'],
          meaning: 'Chúng ta nghỉ ở đâu đó đi.'
        }
      ],
      title: 'Ở đâu đó (どこかで/に)',
      explanation:
        'Ở bài 13, sau どこか và {何|なに}か có thể bỏ へ và を. Nhưng で và に thì phải giữ:\n- どこかで: nơi một việc xảy ra (đánh rơi, gặp, nghỉ).\n- どこかに: nơi có vật gì, hoặc nơi để, bỏ quên vật gì.',
      examples: [
        {
          ja: 'どこかで{財|さい}{布|ふ}を{落|お}としてしまいました。',
          meaning: 'Tôi đánh rơi ví ở đâu đó mất rồi.'
        },
        {
          ja: '{鍵|かぎ}をどこかに{置|お}いてしまいました。',
          meaning: 'Tôi để chìa khóa ở đâu đó mất rồi.'
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どこかに{電|でん}{話|わ}がありますか？',
            meaning: 'Có chỗ nào có điện thoại không?',

            dialogueGroup: 'qa-5-29',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'ええ、{駅|えき}の{中|なか}にありますよ。',
            meaning: 'Có, trong ga có đấy.',

            dialogueGroup: 'qa-5-29',
            speaker: { name: 'ユキ', gender: 'female' }
          }
        ]
      }
    }
  ]
};
