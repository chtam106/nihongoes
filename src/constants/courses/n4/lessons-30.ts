import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 30 (V-てあります, V-ておきます, まだ, とか, trợ từ+も). */
export const n4Lesson30: Lesson = {
  id: 'lesson-30',
  number: 30,
  title: {
    en: 'I already bought the tickets',
    vi: 'Tôi đã mua sẵn vé rồi'
  },
  focus: {
    en: 'Describe intentional placement with V-てあります, prepare in advance with V-ておきます, keep something ongoing with まだ, list examples with とか, and emphasize with particle + も.',
    vi: 'Mô tả đặt có chủ ý với V-てあります, chuẩn bị trước với V-ておきます, vẫn còn với まだ, liệt kê ví dụ với とか, và nhấn mạnh với trợ từ + も.'
  },
  vocab: [
    {
      word: 'はります',
      partOfSpeech: 'verb',
      meaning: { en: 'to paste, to stick', vi: 'dán (giấy, áp phích)' }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to hang', vi: 'treo (lên tường, giá)' }
    },
    {
      word: '{飾|かざ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to decorate', vi: 'trang trí' }
    },
    {
      word: '{並|なら}べます',
      partOfSpeech: 'verb',
      meaning: { en: 'to arrange, to line up', vi: 'sắp xếp' }
    },
    {
      word: '{植|う}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to plant', vi: 'trồng' }
    },
    {
      word: '{戻|もど}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to put back, to return (something)', vi: 'trả về chỗ cũ, đặt lại chỗ cũ' }
    },
    {
      word: 'まとめます',
      partOfSpeech: 'verb',
      meaning: { en: 'to pack up (luggage), to put together', vi: 'thu dọn (hành lý), gom lại' }
    },
    {
      word: 'しまいます',
      partOfSpeech: 'verb',
      meaning: { en: 'to put away, to store', vi: 'cất đi' }
    },
    {
      word: '{決|き}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to decide', vi: 'quyết định' }
    },
    {
      word: '{予|よ}{習|しゅう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to prepare for a lesson', vi: 'chuẩn bị bài (trước giờ học)' }
    },
    {
      word: '{復|ふく}{習|しゅう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to review', vi: 'ôn tập' }
    },
    {
      word: 'そのままに します',
      partOfSpeech: 'verb',
      meaning: { en: 'to leave as it is', vi: 'để nguyên như thế' }
    },
    {
      word: '{授|じゅ}{業|ぎょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'class, lesson', vi: 'giờ học, tiết học' }
    },
    {
      word: '{講|こう}{義|ぎ}',
      partOfSpeech: 'noun',
      meaning: { en: 'lecture', vi: 'bài giảng' }
    },
    {
      word: 'ミーティング',
      partOfSpeech: 'noun',
      meaning: { en: 'meeting', vi: 'meeting - cuộc họp' }
    },
    {
      word: '{予|よ}{定|てい}',
      partOfSpeech: 'noun',
      meaning: { en: 'plan, schedule', vi: 'dự định, kế hoạch' }
    },
    {
      word: 'お{知|し}らせ',
      partOfSpeech: 'noun',
      meaning: { en: 'notice, announcement', vi: 'thông báo' }
    },
    {
      word: 'ガイドブック',
      partOfSpeech: 'noun',
      meaning: { en: 'guidebook', vi: 'guidebook - sách hướng dẫn du lịch' }
    },
    {
      word: 'カレンダー',
      partOfSpeech: 'noun',
      meaning: { en: 'calendar', vi: 'calendar - lịch' }
    },
    {
      word: 'ポスター',
      partOfSpeech: 'noun',
      meaning: { en: 'poster', vi: 'poster, áp phích' }
    },
    {
      word: '{予|よ}{定|てい}{表|ひょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'schedule chart', vi: 'lịch làm việc' }
    },
    {
      word: 'ごみ{箱|ばこ}',
      partOfSpeech: 'noun',
      meaning: { en: 'trash can', vi: 'thùng rác' }
    },
    {
      word: '{人|にん}{形|ぎょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'doll', vi: 'búp bê' }
    },
    {
      word: '{花|か}{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: { en: 'vase', vi: 'bình hoa, lọ hoa' }
    },
    {
      word: '{鏡|かがみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'mirror', vi: 'gương' }
    },
    {
      word: '{引|ひ}き{出|だ}し',
      partOfSpeech: 'noun',
      meaning: { en: 'drawer', vi: 'ngăn kéo' }
    },
    {
      word: '{玄|げん}{関|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'entrance (genkan)', vi: 'lối vào nhà, sảnh' }
    },
    {
      word: '{廊|ろう}{下|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'hallway, corridor', vi: 'hành lang' }
    },
    {
      word: '{壁|かべ}',
      partOfSpeech: 'noun',
      meaning: { en: 'wall', vi: 'tường' }
    },
    {
      word: '{池|いけ}',
      partOfSpeech: 'noun',
      meaning: { en: 'pond', vi: 'ao, hồ' }
    },
    {
      word: '{元|もと}の {所|ところ}',
      partOfSpeech: 'noun',
      meaning: { en: 'original place', vi: 'chỗ cũ, vị trí ban đầu' }
    },
    {
      word: '{周|まわ}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { en: 'surroundings, around', vi: 'xung quanh' }
    },
    {
      word: '{真|ま}ん{中|なか}',
      partOfSpeech: 'noun',
      meaning: { en: 'center, middle', vi: 'chính giữa' }
    },
    {
      word: '{隅|すみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'corner', vi: 'góc (phòng)' }
    },
    {
      word: 'まだ',
      partOfSpeech: 'adverb',
      meaning: { en: 'still', vi: 'vẫn còn' }
    },
    {
      word: 'リュック',
      partOfSpeech: 'noun',
      meaning: { en: 'backpack', vi: 'ba lô' }
    },
    {
      word: '{非|ひ}{常|じょう}{袋|ぶくろ}',
      partOfSpeech: 'noun',
      meaning: { en: 'emergency kit bag', vi: 'túi khẩn cấp' }
    },
    {
      word: '{非|ひ}{常|じょう}{時|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'emergency, time of crisis', vi: 'trường hợp khẩn cấp' }
    },
    {
      word: '{生|せい}{活|かつ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to live, to get by', vi: 'sinh hoạt, sống' }
    },
    {
      word: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}',
      partOfSpeech: 'noun',
      meaning: { en: 'flashlight', vi: 'đèn pin' }
    },
    {
      word: '～とか',
      partOfSpeech: 'particle',
      meaning: {
        en: 'such as ~, and so on (colloquial listing)',
        vi: 'như ~, v.v. (liệt kê khẩu ngữ)'
      }
    },
    {
      word: '{丸|まる}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'round, circular', vi: 'tròn' }
    },
    {
      word: 'ある～',
      partOfSpeech: 'determiner',
      meaning: { en: 'a certain ~', vi: '~ nọ, một ~ nào đó' }
    },
    {
      word: '{夢|ゆめ}を {見|み}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to dream', vi: 'mơ, nằm mơ' }
    },
    {
      word: 'うれしい',
      partOfSpeech: 'adjective',
      meaning: { en: 'happy, glad', vi: 'vui, mừng' }
    },
    {
      word: '{嫌|いや} [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'disagreeable, unpleasant', vi: 'ghét, không thích' }
    },
    {
      word: 'すると',
      partOfSpeech: 'conjunction',
      meaning: { en: 'then, and then', vi: 'khi đó, thế là' }
    },
    {
      word: '{目|め}が {覚|さ}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to wake up', vi: 'thức giấc, tỉnh giấc' }
    }
  ],
  phrases: [
    {
      word: 'それで {私|わたし}も {揃|そろ}えなきゃ。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'In that case I have to prepare one too.',
        vi: 'Thế thì tôi cũng phải chuẩn bị sẵn thôi.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson30-emergency-bag',
      title: { en: 'I need an emergency bag too', vi: 'Tôi cũng cần túi khẩn cấp' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'suzuki', name: '鈴木', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'こんにちは。',
          meaning: { en: 'Hello.', vi: 'Chào anh.' }
        },
        {
          speakerId: 'suzuki',
          ja: 'あ、いらっしゃい。どうぞ お{入|はい}りください。',
          meaning: { en: 'Oh, welcome. Please come in.', vi: 'Anh đến đấy à. Mời anh vào nhà.' }
        },
        {
          speakerId: 'miller',
          ja: '{大|おお}きな リュックですね。{山|やま}へ {行|い}くんですか。',
          meaning: {
            en: 'That is a big backpack. Are you going to the mountains?',
            vi: 'Ba lô to nhỉ. Anh đi lên núi à?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'いいえ。これは {非|ひ}{常|じょう}{袋|ぶくろ}です。',
          meaning: { en: 'No. This is an emergency bag.', vi: 'Không. Đây là túi khẩn cấp.' }
        },
        {
          speakerId: 'miller',
          ja: '{非|ひ}{常|じょう}{袋|ぶくろ}？{何|なん}ですか。',
          meaning: { en: 'Emergency bag? What is it?', vi: 'Túi khẩn cấp? Là gì?' }
        },
        {
          speakerId: 'suzuki',
          ja: '{非|ひ}{常|じょう}{時|じ}に {使|つか}う ものを {入|い}れた {袋|ふくろ}です。{停|てい}{電|でん}や ガスが {止|と}まって も、3{日|か}くらい {生|せい}{活|かつ}できる ものが {入|はい}っています。',
          meaning: {
            en: 'It is a bag with things for emergencies. Even if the power or gas goes out, it has enough to get by for about three days.',
            vi: 'Túi đựng đồ dùng khẩn cấp. Mất điện hoặc ga vẫn sống được khoảng 3 ngày.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{水|みず}と {食|た}べ{物|もの}ですか。',
          meaning: { en: 'Water and food?', vi: 'Nước và thức ăn à?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'はい。ほかにも いろいろ あります。{懐|かい}{中|ちゅう}{電|でん}{灯|とう}とか ラジオとか……。',
          meaning: {
            en: 'Yes. There are various other things too, like a flashlight and a radio...',
            vi: 'Vâng. Còn nhiều thứ khác. Như đèn pin, đài...'
          }
        },
        {
          speakerId: 'miller',
          ja: 'それで わたしも そろえなきゃ。',
          meaning: {
            en: 'In that case I have to prepare one too.',
            vi: 'Thế thì tôi cũng phải chuẩn bị sẵn thôi.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'スーパーでも {売|う}っていますよ。',
          meaning: { en: 'They sell them at supermarkets too.', vi: 'Siêu thị cũng bán đấy.' }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。じゃ、{買|か}って おきます。',
          meaning: {
            en: 'I see. Then I will buy one in advance.',
            vi: 'Thế à. Vậy tôi sẽ mua sẵn.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 に N2 が V-て あります',
      flashcardSentences: [
        {
          ja: '{壁|かべ}に カレンダーが {掛|か}けて あります。',
          meaning: {
            en: 'A calendar is hung on the wall. (someone hung it there on purpose)',
            vi: 'Trên tường có treo một tờ lịch. (có người đã cố ý treo sẵn)'
          }
        }
      ],
      clozes: [
        {
          before: '{机|つくえ}の {上|うえ}に メモが {置|お}いて ',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'おきます', 'しまいます'],
          meaning: {
            en: 'There is a memo left on the desk.',
            vi: 'Trên bàn có để sẵn mẩu ghi chú.'
          }
        },
        {
          before: 'カレンダーに {今|こん}{月|げつ}の {予|よ}{定|てい}が ',
          answer: '{書|か}いて',
          after: ' あります。',
          distractors: ['{書|か}かれて', '{書|か}けて', '{書|か}きて'],
          meaning: {
            en: "This month's plans are written on the calendar.",
            vi: 'Kế hoạch tháng này được ghi sẵn trên tờ lịch.'
          }
        },
        {
          before: 'カレンダーは {壁|かべ}',
          answer: 'に',
          after: ' {掛|か}けて あります。',
          distractors: ['を', 'で', 'が'],
          meaning: { en: 'The calendar is hung on the wall.', vi: 'Tờ lịch được treo trên tường.' }
        }
      ],
      highlights: ['に', 'が', 'て', 'あり'],
      title: { en: 'Intentional placement (V-てあります)', vi: 'Đặt có chủ ý (V-てあります)' },
      explanation: {
        en: 'V-て あります with a transitive verb shows a state that someone left on purpose. Compare {窓|まど}が {閉|し}まって います (just a state, intransitive verb) with {窓|まど}が {閉|し}めて あります (someone closed it).',
        vi: 'V-て あります dùng với ngoại động từ, cho biết ai đó đã cố ý làm và để nguyên trạng thái đó. So sánh {窓|まど}が {閉|し}まって います (chỉ trạng thái, nội động từ) với {窓|まど}が {閉|し}めて あります (có người đã đóng).'
      },

      examples: [
        {
          ja: '{机|つくえ}の {上|うえ}に メモが {置|お}いて あります。',
          meaning: { en: 'A memo has been placed on the desk.', vi: 'Trên bàn có đặt memo.' }
        },
        {
          ja: 'カレンダーに {今|こん}{月|げつ}の {予|よ}{定|てい}が {書|か}いて あります。',
          meaning: {
            en: 'This month schedule is written on the calendar.',
            vi: 'Lịch tháng này viết trên lịch treo tường.'
          }
        }
      ]
    },
    {
      pattern: 'V-て おきます',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}の {前|まえ}に、{資|し}{料|りょう}を コピーして おきます。',
          meaning: {
            en: "I'll copy the materials before the meeting.",
            vi: 'Tôi sẽ photo sẵn tài liệu trước cuộc họp.'
          }
        },
        {
          ja: '{窓|まど}を {開|あ}けて おいて ください。',
          meaning: { en: 'Please leave the window open.', vi: 'Cứ để cửa sổ mở nhé.' }
        }
      ],
      clozes: [
        {
          before: '{旅|りょ}{行|こう}の {前|まえ}に、{切|きっ}{符|ぷ}を {買|か}って ',
          answer: 'おきます',
          after: '。',
          distractors: ['あります', 'しまいます', 'います'],
          meaning: {
            en: 'Before the trip, I buy the tickets in advance.',
            vi: 'Trước chuyến du lịch, tôi mua sẵn vé.'
          }
        },
        {
          before: 'はさみを {使|つか}ったら、{元|もと}の {所|ところ}に ',
          answer: '{戻|もど}して',
          after: ' おいて ください。',
          distractors: ['{戻|もど}って', '{戻|もど}しって', '{戻|もど}した'],
          meaning: {
            en: 'After using the scissors, please put them back where they were.',
            vi: 'Dùng kéo xong thì hãy để lại chỗ cũ.'
          }
        },
        {
          before: '{授|じゅ}{業|ぎょう}の {前|まえ}に ',
          answer: '{予|よ}{習|しゅう}して',
          after: ' おきます。',
          distractors: ['{予|よ}{習|しゅう}し', '{予|よ}{習|しゅう}する', '{予|よ}{習|しゅう}した'],
          meaning: {
            en: 'I prepare for the lesson before class.',
            vi: 'Trước giờ học, tôi chuẩn bị bài sẵn.'
          }
        }
      ],
      highlights: ['て', 'お'],
      title: { en: 'Prepare in advance (V-ておきます)', vi: 'Chuẩn bị trước (V-ておきます)' },
      explanation: {
        en: 'V-ておきます means doing something in advance or keeping a state ready. Colloquially contracts to 〜とく/〜どく.',
        vi: 'V-ておきます: làm sẵn trước để chuẩn bị, hoặc để nguyên như thế. Khi nói chuyện thường rút gọn thành 〜とく/〜どく.'
      },
      examples: [
        {
          ja: '{旅|りょ}{行|こう}の {前|まえ}に、{切|きっ}{符|ぷ}を {買|か}って おきます。',
          meaning: {
            en: 'Before the trip I will buy tickets in advance.',
            vi: 'Trước chuyến đi tôi mua vé trước.'
          }
        },
        {
          ja: 'はさみを {使|つか}ったら、{元|もと}の {所|ところ}に {戻|もど}して おいて ください。',
          meaning: {
            en: 'After using the scissors, please put them back where they belong.',
            vi: 'Dùng kéo xong hãy để lại chỗ cũ.'
          }
        }
      ]
    },
    {
      pattern: 'まだ + affirmative',
      flashcardSentences: [
        {
          ja: '{子|こ}{供|ども}は まだ {寝|ね}て います。',
          meaning: { en: 'The kids are still asleep.', vi: 'Bọn trẻ vẫn còn đang ngủ.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'まだ',
          after: ' {雨|あめ}が {降|ふ}っています。',
          distractors: ['もう', 'また', 'まで'],
          meaning: { en: 'It is still raining.', vi: 'Trời vẫn còn đang mưa.' }
        },
        {
          before: 'まだ {使|つか}っていますから、その ままに して ',
          answer: 'おいて',
          after: ' ください。',
          distractors: ['あって', 'しまって', 'いて'],
          meaning: {
            en: "I'm still using it, so please leave it as it is.",
            vi: 'Tôi vẫn còn đang dùng nên cứ để nguyên đấy nhé.'
          }
        },
        {
          before: '「もう {晩|ばん}ごはんを {食|た}べましたか。」「いいえ、まだ ',
          answer: '{食|た}べていません',
          after: '。」',
          distractors: ['{食|た}べませんでした', '{食|た}べました', '{食|た}べています'],
          meaning: {
            en: 'Have you had dinner yet? - No, not yet.',
            vi: 'Bạn đã ăn tối chưa? - Chưa, tôi chưa ăn.'
          }
        }
      ],
      highlights: ['まだ'],
      title: { en: 'Still continuing (まだ)', vi: 'Vẫn còn (まだ)' },
      explanation: {
        en: 'まだ before an affirmative verb or 〜ています means the action or state is still continuing.',
        vi: 'まだ + câu khẳng định (thường là 〜ています): vẫn còn, việc đó vẫn đang tiếp diễn.'
      },
      examples: [
        {
          ja: 'まだ {雨|あめ}が {降|ふ}っています。',
          meaning: { en: 'It is still raining.', vi: 'Trời vẫn còn mưa.' }
        },
        {
          ja: 'まだ {使|つか}っていますから、その ままに して おいて ください。',
          meaning: {
            en: 'I am still using them, so please leave them as they are.',
            vi: 'Tôi vẫn dùng nên cứ để nguyên.'
          }
        }
      ]
    },
    {
      pattern: 'N とか、N とか',
      flashcardSentences: [
        {
          ja: '{休|やす}みの {日|ひ}は {掃|そう}{除|じ}とか {洗|せん}{濯|たく}とか します。',
          meaning: {
            en: 'On my days off I do things like cleaning and laundry. (list noun examples, conversational)',
            vi: 'Ngày nghỉ tôi làm những việc như dọn dẹp, giặt giũ. (liệt kê ví dụ bằng danh từ, kiểu nói chuyện)'
          }
        }
      ],
      clozes: [
        {
          before: '「どんな スポーツを して いますか。」「テニス',
          answer: 'とか',
          after: ' {水|すい}{泳|えい}とか……。」',
          distractors: ['など', 'も', 'は'],
          meaning: {
            en: 'What sports do you do? - Things like tennis and swimming...',
            vi: 'Bạn chơi môn thể thao nào? - Như tennis, bơi lội...'
          }
        },
        {
          before: '「どんな {料|りょう}{理|り}が {作|つく}れますか。」「カレー',
          answer: 'とか',
          after: ' てんぷらとか……。」',
          distractors: ['など', 'も', 'は'],
          meaning: {
            en: 'What dishes can you make? - Things like curry and tempura...',
            vi: 'Bạn nấu được món gì? - Như cà ri, tempura...'
          }
        },
        {
          before: 'ビール',
          answer: 'とか',
          after: ' ワインとか、いろいろ あります。',
          distractors: ['など', 'も', 'は'],
          meaning: {
            en: 'There are all sorts of things, like beer and wine.',
            vi: 'Có nhiều thứ như bia, rượu vang...'
          }
        }
      ],
      highlights: ['と', 'か'],
      title: { en: 'Listing examples (とか)', vi: 'Liệt kê ví dụ (とか)' },
      explanation: {
        en: 'とか lists examples like や but is more colloquial and can follow the last item.',
        vi: 'とか liệt kê ví dụ như や nhưng khẩu ngữ hơn và có thể đứng sau mục cuối.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'どんな スポーツを して いますか。',
            meaning: { en: 'What sports do you play?', vi: 'Anh/chị chơi môn gì?' },
            dialogueGroup: 'qa-30-4-1'
          },
          {
            ja: 'テニスとか {水|すい}{泳|えい}とか……。',
            meaning: { en: 'Things like tennis and swimming...', vi: 'Ten-nít, bơi lội, v.v...' },

            dialogueGroup: 'qa-30-4-1'
          }
        ]
      }
    },
    {
      pattern: 'Trợ từ + も',
      flashcardSentences: [
        {
          ja: 'きのうは だれとも {話|はな}しませんでした。',
          meaning: {
            en: "I didn't talk to anyone yesterday.",
            vi: 'Hôm qua tôi không nói chuyện với ai cả.'
          }
        }
      ],
      clozes: [
        {
          before: 'ほか',
          answer: 'にも',
          after: ' {質|しつ}{問|もん}が ありますか。',
          distractors: ['でも', 'には', 'も'],
          meaning: { en: 'Are there any other questions?', vi: 'Còn câu hỏi nào khác nữa không?' }
        },
        {
          before: '{連|れん}{休|きゅう}は どこ',
          answer: 'へも',
          after: ' {行|い}きません。',
          distractors: ['へ', 'かへ', 'でも'],
          meaning: {
            en: "I'm not going anywhere during the long weekend.",
            vi: 'Kỳ nghỉ dài này tôi không đi đâu cả.'
          }
        },
        {
          before: 'この ことは だれ',
          answer: 'にも',
          after: ' {言|い}わないで ください。',
          distractors: ['も', 'がも', 'でも'],
          meaning: {
            en: "Please don't tell anyone about this.",
            vi: 'Chuyện này xin đừng nói với ai cả.'
          }
        }
      ],
      highlights: ['も'],
      title: { en: 'Particle + も emphasis', vi: 'Trợ từ + も nhấn mạnh' },
      explanation: {
        en: 'When も combines with a noun that already has a particle, が and を drop but others stay. For example: ほかにも, どこ [へ] も {行|い}きません.',
        vi: 'Khi thêm も vào danh từ đã có trợ từ: が và を bị bỏ, trợ từ khác giữ lại và も đứng sau. Ví dụ: ほかにも, どこ [へ] も {行|い}きません.'
      },

      examples: [
        {
          ja: 'ほかにも {質|しつ}{問|もん}が ありますか。',
          meaning: { en: 'Are there any other questions?', vi: 'Còn câu hỏi nào khác nữa không?' }
        },
        {
          ja: '{連|れん}{休|きゅう}は どこへも {行|い}きません。',
          meaning: {
            en: 'I am not going anywhere over the long weekend.',
            vi: 'Kỳ nghỉ dài tôi không đi đâu cả.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson30-dream',
      title: { en: 'My emergency kit', vi: 'Túi đồ khẩn cấp của tôi' },
      titleJa: '{非|ひ}{常|じょう}{袋|ぶくろ}',

      lines: [
        {
          ja: '{日|に}{本|ほん}は {地|じ}{震|しん}が {多|おお}いです。',
          meaning: { en: 'Japan has a lot of earthquakes.', vi: 'Nhật Bản có nhiều động đất.' }
        },
        {
          ja: 'それで、{私|わたし}は {非|ひ}{常|じょう}{袋|ぶくろ}を {準|じゅん}{備|び}して おきました。',
          meaning: {
            en: 'So I have prepared an emergency kit.',
            vi: 'Vì vậy tôi đã chuẩn bị sẵn túi đồ khẩn cấp.'
          }
        },
        {
          ja: '{中|なか}には {水|みず}とか {懐|かい}{中|ちゅう}{電|でん}{灯|とう}とか {薬|くすり}とかが {入|い}れて あります。',
          meaning: {
            en: 'Inside I have put things like water, a flashlight and medicine.',
            vi: 'Bên trong có để sẵn những thứ như nước, đèn pin, thuốc.'
          }
        },
        {
          ja: '{袋|ふくろ}は {玄|げん}{関|かん}の {隅|すみ}に {置|お}いて あります。',
          meaning: {
            en: 'The bag is kept in a corner of the entrance.',
            vi: 'Túi được để ở góc lối vào.'
          }
        },
        {
          ja: 'でも、{食|た}べ{物|もの}は まだ {入|い}れて いません。あした {買|か}いに {行|い}きます。',
          meaning: {
            en: 'But I have not put any food in yet. I will go buy some tomorrow.',
            vi: 'Nhưng đồ ăn thì tôi chưa cho vào. Ngày mai tôi sẽ đi mua.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Where is the emergency kit kept?',
            vi: 'Túi đồ khẩn cấp được để ở đâu?'
          },
          ja: '{非|ひ}{常|じょう}{袋|ぶくろ}は どこに {置|お}いて ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'In a corner of the entrance', vi: 'Ở góc lối vào' },
              ja: '{玄|げん}{関|かん}の {隅|すみ}'
            },
            {
              id: 'b',
              label: { en: 'In the kitchen', vi: 'Trong bếp' },
              ja: '{台|だい}{所|どころ}'
            },
            {
              id: 'c',
              label: { en: 'On the desk', vi: 'Trên bàn' },
              ja: '{机|つくえ}の {上|うえ}'
            },
            {
              id: 'd',
              label: { en: 'In the car', vi: 'Trong xe ô tô' },
              ja: '{車|くるま}の {中|なか}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What has the writer not put in yet?',
            vi: 'Thứ gì người viết vẫn chưa cho vào?'
          },
          ja: 'まだ {入|い}れて いない {物|もの}は {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Food', vi: 'Đồ ăn' },
              ja: '{食|た}べ{物|もの}'
            },
            {
              id: 'b',
              label: { en: 'Water', vi: 'Nước' },
              ja: '{水|みず}'
            },
            {
              id: 'c',
              label: { en: 'A flashlight', vi: 'Đèn pin' },
              ja: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}'
            },
            {
              id: 'd',
              label: { en: 'Medicine', vi: 'Thuốc' },
              ja: '{薬|くすり}'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'steps',
      title: { en: 'In case of emergency', vi: 'Trường hợp khẩn cấp' },
      intro: {
        en: 'Basic preparation before an earthquake or other disaster.',
        vi: 'Chuẩn bị cơ bản trước động đất hoặc thiên tai.'
      },
      steps: [
        {
          text: {
            en: 'Secure furniture so it will not fall over.',
            vi: 'Cố định đồ nội thất để không bị đổ.'
          }
        },
        {
          text: {
            en: 'Keep fire extinguishers and store water.',
            vi: 'Chuẩn bị bình cứu hỏa và dự trữ nước.'
          }
        },
        {
          text: {
            en: 'Prepare an emergency bag.',
            vi: 'Chuẩn bị túi khẩn cấp.'
          }
        }
      ]
    }
  ]
};
