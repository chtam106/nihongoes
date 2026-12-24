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
    en: 'Say what someone has put or done and left that way with V-てあります, do things ahead of time with V-ておきます, say something is still going on with まだ, list examples with とか, and add も after a particle.',
    vi: 'Tả đồ vật đã được ai đó để sẵn, làm sẵn với V-てあります, làm trước để chuẩn bị với V-ておきます, nói việc vẫn đang tiếp diễn với まだ, kể vài ví dụ với とか, và thêm も sau trợ từ khác.'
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
      meaning: { en: 'to decorate', vi: 'trang trí, trưng bày' }
    },
    {
      word: '{並|なら}べます',
      partOfSpeech: 'verb',
      meaning: { en: 'to arrange, to line up', vi: 'bày ra, xếp (thành hàng)' }
    },
    {
      word: '{植|う}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to plant', vi: 'trồng' }
    },
    {
      word: '{戻|もど}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to put back, to return (something)', vi: 'để lại chỗ cũ, trả về chỗ cũ' }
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
      meaning: { en: 'notice, announcement', vi: 'bản thông báo, tin thông báo' }
    },
    {
      word: 'ガイドブック',
      partOfSpeech: 'noun',
      meaning: { en: 'guidebook', vi: 'guidebook - sách hướng dẫn du lịch' }
    },
    {
      word: 'カレンダー',
      partOfSpeech: 'noun',
      meaning: { en: 'calendar', vi: 'calendar - lịch (treo tường, để bàn)' }
    },
    {
      word: 'ポスター',
      partOfSpeech: 'noun',
      meaning: { en: 'poster', vi: 'poster, áp phích' }
    },
    {
      word: '{予|よ}{定|てい}{表|ひょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'schedule (chart)', vi: 'bảng kế hoạch, lịch làm việc' }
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
      meaning: { en: 'entrance (genkan)', vi: 'lối vào nhà, sảnh vào nhà' }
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
      meaning: { en: 'still (going on)', vi: 'vẫn, vẫn còn (đang tiếp diễn)' }
    },
    {
      word: 'リュック',
      partOfSpeech: 'noun',
      meaning: { en: 'backpack', vi: 'ba lô' }
    },
    {
      word: '{非|ひ}{常|じょう}{袋|ぶくろ}',
      partOfSpeech: 'noun',
      meaning: { en: 'emergency kit bag', vi: 'túi khẩn cấp (đựng đồ dùng khi có thiên tai)' }
    },
    {
      word: '{非|ひ}{常|じょう}{時|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'emergency, time of crisis', vi: 'trường hợp khẩn cấp, lúc khẩn cấp' }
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
        vi: 'như là ~ (kể vài ví dụ khi nói chuyện)'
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
      meaning: { en: 'happy, glad', vi: 'vui mừng (vì có chuyện tốt)' }
    },
    {
      word: '{嫌|いや} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'disagreeable, unpleasant', vi: 'khó chịu, không ưa, không muốn' }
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
      word: '{私|わたし}も {準|じゅん}{備|び}して おかないと。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I have to prepare one too. (おかないと is short for おかないと いけません)',
        vi: 'Tôi cũng phải chuẩn bị sẵn mới được. (おかないと là cách nói tắt của おかないと いけません)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson30-emergency-bag',
      title: { en: 'The backpacks in the hallway', vi: 'Mấy cái ba lô ở hành lang' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'suzuki', name: '鈴木', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{鈴|すず}{木|き}さん、{廊|ろう}{下|か}の {棚|たな}に リュックが たくさん {並|なら}べて ありますね。',
          meaning: {
            en: 'Mr. Suzuki, there are a lot of backpacks lined up on the shelf in the hallway.',
            vi: 'Anh Suzuki ơi, trên kệ ở hành lang có xếp nhiều ba lô nhỉ.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ああ、あれは {会|かい}{社|しゃ}の {非|ひ}{常|じょう}{袋|ぶくろ}ですよ。',
          meaning: {
            en: "Oh, those are the company's emergency bags.",
            vi: 'À, đó là túi khẩn cấp của công ty đấy.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{中|なか}に {何|なに}が {入|い}れて あるんですか。',
          meaning: { en: 'What has been put inside?', vi: 'Bên trong để sẵn những gì vậy?' }
        },
        {
          speakerId: 'suzuki',
          ja: '{非|ひ}{常|じょう}{時|じ}に {使|つか}う {物|もの}です。{水|みず}とか、{懐|かい}{中|ちゅう}{電|でん}{灯|とう}とか……。',
          meaning: {
            en: 'Things to use in an emergency. Water, flashlights, things like that...',
            vi: 'Đồ dùng lúc khẩn cấp. Như là nước, đèn pin...'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。{鈴|すず}{木|き}さんは うちにも {置|お}いて ありますか。',
          meaning: {
            en: 'I see. Do you keep one at home too, Mr. Suzuki?',
            vi: 'Thế à. Ở nhà anh Suzuki cũng có để sẵn chứ?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ええ。{玄|げん}{関|かん}の {隅|すみ}に {置|お}いて あります。ミラーさんは？',
          meaning: {
            en: 'Yes, in a corner of the entrance. How about you?',
            vi: 'Có, tôi để ở góc lối vào nhà. Còn anh Miller?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ、ありません。{私|わたし}も {準|じゅん}{備|び}して おかないと。{何|なに}を {入|い}れて おいたら いいですか。',
          meaning: {
            en: "No, I don't have one. I have to prepare one too. What should I put in it?",
            vi: 'Tôi không có. Tôi cũng phải chuẩn bị sẵn mới được. Nên để sẵn những gì trong đó?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{先|せん}{月|げつ}の お{知|し}らせに {書|か}いて ありますよ。まだ あそこの {壁|かべ}に はって あります。',
          meaning: {
            en: "It's written in last month's notice. It is still up on the wall over there.",
            vi: 'Trong bản thông báo tháng trước có ghi đấy. Nó vẫn còn dán trên tường đằng kia.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'じゃ、あとで {読|よ}んで おきます。',
          meaning: {
            en: 'Then I will read it later.',
            vi: 'Vậy lát nữa tôi sẽ đọc.'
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
        },
        {
          ja: '{写|しゃ}{真|しん}は {引|ひ}き{出|だ}しに しまって あります。',
          meaning: {
            en: 'The photos have been put away in the drawer. (say where the photos are; someone put them there)',
            vi: 'Ảnh thì được cất trong ngăn kéo. (nói về chỗ để ảnh, có người đã cất sẵn)'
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
      highlights: ['に', ['が', 'は'], 'て', 'あります'],
      title: {
        en: 'Done and left that way (V-てあります)',
        vi: 'Đã được làm sẵn, còn để nguyên đó (V-てあります)'
      },
      explanation: {
        en: 'V-て あります describes a state that remains now as the result of something a person did on purpose. The verb is a transitive one (a verb that takes を), but the thing takes が.\n- N1 (place) に N2 (thing) が V-て あります: say what is there.\n- N2 (thing) は N1 (place) に V-て あります: the thing is already the topic, so say where it is. Leave out N1 に when the place does not matter.\nCompare: {窓|まど}が {閉|し}まって います only says the window is closed. {窓|まど}が {閉|し}めて あります also says that someone closed it for a reason. To describe a state like this, an intransitive verb ({閉|し}まります) goes with V-て います and a transitive verb ({閉|し}めます) goes with V-て あります.',
        vi: 'V-て あります tả trạng thái còn lại bây giờ, là kết quả của việc ai đó đã cố ý làm. Động từ là ngoại động từ (động từ đi với を), nhưng đồ vật trong mẫu này đi với が.\n- N1 (nơi chốn) に N2 (đồ vật) が V-て あります: nói ở đó có gì.\n- N2 (đồ vật) は N1 (nơi chốn) に V-て あります: đồ vật đã là chủ đề, nói nó ở đâu. Không cần nói nơi chốn thì bỏ N1 に.\nSo sánh: {窓|まど}が {閉|し}まって います chỉ nói cửa sổ đang đóng. {窓|まど}が {閉|し}めて あります còn cho biết có người đã đóng nó vì một mục đích nào đó. Khi tả trạng thái như vậy, nội động từ ({閉|し}まります) đi với V-て います, ngoại động từ ({閉|し}めます) đi với V-て あります.'
      },
      examples: [
        {
          ja: '{机|つくえ}の {上|うえ}に メモが {置|お}いて あります。',
          meaning: {
            en: 'There is a memo on the desk.',
            vi: 'Trên bàn có để sẵn một mẩu ghi chú.'
          }
        },
        {
          ja: 'カレンダーに {今|こん}{月|げつ}の {予|よ}{定|てい}が {書|か}いて あります。',
          meaning: {
            en: "This month's plans are written on the calendar.",
            vi: 'Trên tờ lịch có ghi kế hoạch của tháng này.'
          }
        },
        {
          ja: '{今|こん}{月|げつ}の {予|よ}{定|てい}は カレンダーに {書|か}いて あります。',
          meaning: {
            en: "This month's plans are on the calendar.",
            vi: 'Kế hoạch của tháng này thì được ghi trên tờ lịch.'
          }
        },
        {
          ja: '{切|きっ}{符|ぷ}は もう {買|か}って あります。',
          meaning: {
            en: 'The tickets have already been bought.',
            vi: 'Vé thì đã mua sẵn rồi.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'セロテープは どこですか。',
            meaning: { en: 'Where is the tape?', vi: 'Băng dính ở đâu vậy?' },
            dialogueGroup: 'qa-30-1-1'
          },
          {
            ja: 'あの {引|ひ}き{出|だ}しに しまって ありますよ。',
            meaning: {
              en: "It's put away in that drawer.",
              vi: 'Được cất trong ngăn kéo kia đấy.'
            },
            dialogueGroup: 'qa-30-1-1'
          }
        ]
      }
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
          meaning: {
            en: "Please leave the window open. (it is open now, don't close it)",
            vi: 'Cứ để cửa sổ mở nhé. (cửa sổ đang mở, đừng đóng)'
          }
        }
      ],
      clozes: [
        {
          before: '{旅|りょ}{行|こう}の {前|まえ}に、{切|きっ}{符|ぷ}を {買|か}って ',
          answer: 'おきます',
          after: '。',
          distractors: ['あります', 'ください', 'います'],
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
      highlights: [
        ['て', 'で'],
        ['おき', 'おい']
      ],
      title: {
        en: 'Do ahead of time, leave as it is (V-ておきます)',
        vi: 'Làm sẵn, để nguyên (V-ておきます)'
      },
      explanation: {
        en: 'V-て おきます has three uses:\n- Do something that is needed before a certain time.\n- After using something, do what is needed for the next time, or do something as a temporary measure.\n- Leave something in the state it is in now, often その ままに して おきます.\nV-て おきます is about the action done beforehand ({切|きっ}{符|ぷ}を {買|か}って おきます). V-て あります is about the state after it is done ({切|きっ}{符|ぷ}は もう {買|か}って あります).\nIn conversation 〜て おきます becomes 〜ときます and 〜で おきます becomes 〜どきます: {置|お}いて おいて ください → {置|お}いといて ください, {読|よ}んで おきます → {読|よ}んどきます.',
        vi: 'V-て おきます có ba cách dùng:\n- Làm xong việc cần thiết trước một thời điểm nào đó.\n- Dùng xong thì làm sẵn việc cần thiết cho lần sau, hoặc xử lý tạm thời trước đã.\n- Để nguyên trạng thái đang có, hay gặp ở その ままに して おきます.\nV-て おきます nói về hành động làm trước ({切|きっ}{符|ぷ}を {買|か}って おきます). V-て あります nói về trạng thái sau khi đã làm xong ({切|きっ}{符|ぷ}は もう {買|か}って あります).\nKhi nói chuyện, 〜て おきます rút gọn thành 〜ときます, 〜で おきます thành 〜どきます: {置|お}いて おいて ください → {置|お}いといて ください, {読|よ}んで おきます → {読|よ}んどきます.'
      },
      examples: [
        {
          ja: '{旅|りょ}{行|こう}の {前|まえ}に、{切|きっ}{符|ぷ}を {買|か}って おきます。',
          meaning: {
            en: 'I will buy the tickets before the trip.',
            vi: 'Trước chuyến du lịch, tôi sẽ mua sẵn vé.'
          }
        },
        {
          ja: 'はさみを {使|つか}ったら、{元|もと}の {所|ところ}に {戻|もど}して おいて ください。',
          meaning: {
            en: 'After using the scissors, please put them back where they were.',
            vi: 'Dùng kéo xong thì hãy để lại chỗ cũ.'
          }
        },
        {
          ja: 'あした {会|かい}{議|ぎ}が ありますから、いすは この ままに して おいて ください。',
          meaning: {
            en: 'There is a meeting tomorrow, so please leave the chairs as they are.',
            vi: 'Ngày mai có cuộc họp nên ghế cứ để nguyên thế này nhé.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'To ask what to do beforehand, use V-て おいたら いいですか. Answer with V-て おいて ください.',
          vi: 'Muốn hỏi nên làm sẵn việc gì, dùng V-て おいたら いいですか. Trả lời bằng V-て おいて ください.'
        },
        examples: [
          {
            ja: '{次|つぎ}の {会|かい}{議|ぎ}までに {何|なに}を して おいたら いいですか。',
            meaning: {
              en: 'What should I do before the next meeting?',
              vi: 'Trước cuộc họp tới, tôi nên làm sẵn việc gì?'
            },
            dialogueGroup: 'qa-30-2-1'
          },
          {
            ja: 'この {資|し}{料|りょう}を {読|よ}んで おいて ください。',
            meaning: {
              en: 'Please read these materials beforehand.',
              vi: 'Hãy đọc trước tài liệu này.'
            },
            dialogueGroup: 'qa-30-2-1'
          }
        ]
      }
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
          before: '',
          answer: 'まだ',
          after: ' {使|つか}っていますから、その ままに して おいて ください。',
          distractors: ['もう', 'また', 'あとで'],
          meaning: {
            en: "I'm still using it, so please leave it as it is.",
            vi: 'Tôi vẫn còn đang dùng nên cứ để nguyên đấy nhé.'
          }
        },
        {
          before: 'もう 11{時|じ}ですが、{子|こ}{供|ども}は まだ ',
          answer: '{起|お}きています',
          after: '。',
          distractors: ['{起|お}きました', '{起|お}きていません', '{起|お}きませんでした'],
          meaning: {
            en: 'It is already eleven, but the kids are still up.',
            vi: 'Đã 11 giờ rồi mà bọn trẻ vẫn còn thức.'
          }
        }
      ],
      highlights: ['まだ'],
      title: { en: 'Still continuing (まだ)', vi: 'Vẫn còn (まだ)' },
      explanation: {
        en: 'まだ + an affirmative sentence (often V-て います) means "still": the action or state goes on. This is a different use from いいえ、まだです, which means "not yet". {起|お}きて います means "to be up, awake".',
        vi: 'まだ + câu khẳng định (thường là V-て います) nghĩa là "vẫn", "vẫn còn": việc hay trạng thái đó vẫn đang tiếp diễn. Cách dùng này khác với いいえ、まだです, nghĩa là "chưa". {起|お}きて います nghĩa là "đang thức".'
      },
      examples: [
        {
          ja: 'まだ {雨|あめ}が {降|ふ}っています。',
          meaning: { en: 'It is still raining.', vi: 'Trời vẫn còn mưa.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{道|どう}{具|ぐ}を {片|かた}づけましょうか。',
            meaning: {
              en: 'Shall I put the tools away?',
              vi: 'Tôi dọn dụng cụ nhé?'
            },
            dialogueGroup: 'qa-30-3-1'
          },
          {
            ja: 'まだ {使|つか}っていますから、その ままに して おいて ください。',
            meaning: {
              en: 'I am still using them, so please leave them as they are.',
              vi: 'Tôi vẫn còn đang dùng nên cứ để nguyên đấy nhé.'
            },
            dialogueGroup: 'qa-30-3-1'
          }
        ]
      }
    },
    {
      pattern: 'N とか、N とか',
      flashcardSentences: [
        {
          ja: '{休|やす}みの {日|ひ}は {掃|そう}{除|じ}とか {洗|せん}{濯|たく}とかを します。',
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
      highlights: ['とか'],
      title: { en: 'Listing examples (とか)', vi: 'Kể vài ví dụ (とか)' },
      explanation: {
        en: 'とか gives a few examples out of many, like や. It is more conversational than や, and it can also follow the last noun, where や cannot: テニスや {水|すい}{泳|えい}, but テニスとか {水|すい}{泳|えい}とか. が and を come after the last とか, and を is often dropped in conversation.',
        vi: 'とか kể vài ví dụ trong số nhiều thứ, giống や. とか hay dùng khi nói chuyện hơn, và đứng được cả sau danh từ cuối cùng, còn や thì không: テニスや {水|すい}{泳|えい}, nhưng テニスとか {水|すい}{泳|えい}とか. Trợ từ が, を đứng sau とか cuối cùng, を hay được bỏ khi nói chuyện.'
      },
      examples: [
        {
          ja: '{引|ひ}き{出|だ}しに はさみとか セロテープとかが {入|い}れて あります。',
          meaning: {
            en: 'Things like scissors and tape are kept in the drawer.',
            vi: 'Trong ngăn kéo có để sẵn những thứ như kéo, băng dính.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どんな スポーツを して いますか。',
            meaning: { en: 'What sports do you play?', vi: 'Bạn chơi môn thể thao nào?' },
            dialogueGroup: 'qa-30-4-1'
          },
          {
            ja: 'そうですね。テニスとか {水|すい}{泳|えい}とか……。',
            meaning: {
              en: "Let's see. Things like tennis and swimming...",
              vi: 'Để xem nào. Mấy môn như quần vợt, bơi lội...'
            },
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
        },
        {
          ja: '{京|きょう}{都|と}にも {友|とも}{達|だち}が います。',
          meaning: {
            en: 'I have friends in Kyoto too.',
            vi: 'Ở Kyoto tôi cũng có bạn bè.'
          }
        }
      ],
      clozes: [
        {
          before: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}は スーパー',
          answer: 'でも',
          after: ' {売|う}って います。',
          distractors: ['へも', 'では', 'とも'],
          meaning: {
            en: 'Supermarkets sell flashlights too.',
            vi: 'Đèn pin thì ở siêu thị cũng có bán.'
          }
        },
        {
          before: '{夏|なつ}{休|やす}みは どこ',
          answer: 'へも',
          after: ' {行|い}きません。',
          distractors: ['へ', 'かへ', 'でも'],
          meaning: {
            en: "I'm not going anywhere during the summer vacation.",
            vi: 'Nghỉ hè tôi không đi đâu cả.'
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
      highlights: [['に', 'で', 'へ', 'と'], 'も'],
      title: { en: 'も after another particle', vi: 'も đứng sau trợ từ khác' },
      explanation: {
        en: 'When も is added to a noun that already has a particle:\n- が and を are dropped: コーヒーを {飲|の}みます → コーヒーも {飲|の}みます.\n- に, で, と, から, まで stay, and も follows them: にも, でも, とも, からも, までも.\n- へ may stay or be dropped: どこへも or どこも.\nWith a question word and a negative verb the meaning is "not ... any": だれにも, どこへも.',
        vi: 'Khi thêm も vào danh từ đã có trợ từ:\n- が và を bị bỏ: コーヒーを {飲|の}みます → コーヒーも {飲|の}みます.\n- に, で, と, から, まで giữ nguyên, も đứng ngay sau: にも, でも, とも, からも, までも.\n- へ giữ hay bỏ đều được: どこへも hoặc どこも.\nĐi với từ để hỏi và động từ phủ định thì nghĩa là "không ... cả": だれにも, どこへも.'
      },
      examples: [
        {
          ja: 'ほかにも いろいろ あります。',
          meaning: {
            en: 'There are various other things too.',
            vi: 'Ngoài ra cũng còn nhiều thứ khác.'
          }
        },
        {
          ja: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}は スーパーでも {売|う}って います。',
          meaning: {
            en: 'Supermarkets sell flashlights too.',
            vi: 'Đèn pin thì ở siêu thị cũng có bán.'
          }
        },
        {
          ja: '{夏|なつ}{休|やす}みは どこへも {行|い}きません。',
          meaning: {
            en: 'I am not going anywhere during the summer vacation.',
            vi: 'Nghỉ hè tôi không đi đâu cả.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson30-emergency-kit',
      title: { en: 'My emergency kit', vi: 'Túi khẩn cấp của tôi' },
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
            vi: 'Vì vậy tôi đã chuẩn bị sẵn túi khẩn cấp.'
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
            vi: 'Túi được để ở góc lối vào nhà.'
          }
        },
        {
          ja: 'でも、{食|た}べ{物|もの}は まだ {台|だい}{所|どころ}に あります。あした {袋|ふくろ}に {入|い}れて おきます。',
          meaning: {
            en: 'But the food is still in the kitchen. I will put it in the bag tomorrow.',
            vi: 'Nhưng đồ ăn thì vẫn còn ở trong bếp. Ngày mai tôi sẽ cho sẵn vào túi.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Where is the emergency kit kept?',
            vi: 'Túi khẩn cấp được để ở đâu?'
          },
          ja: '{非|ひ}{常|じょう}{袋|ぶくろ}は どこに {置|お}いて ありますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'In a corner of the entrance', vi: 'Ở góc lối vào nhà' },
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
            en: 'What will the writer put in the bag tomorrow?',
            vi: 'Ngày mai người viết sẽ cho gì vào túi?'
          },
          ja: 'あした {袋|ふくろ}に {何|なに}を {入|い}れますか。',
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
    },
    {
      id: 'reading-lesson30-doll-dream',
      title: { en: 'The dolls in my dream', vi: 'Những con búp bê trong mơ' },
      titleJa: '{人|にん}{形|ぎょう}の {夢|ゆめ}',
      lines: [
        {
          ja: 'ある {晩|ばん}、{夢|ゆめ}を {見|み}ました。',
          meaning: { en: 'One night I had a dream.', vi: 'Một đêm nọ, tôi nằm mơ.' }
        },
        {
          ja: '{夢|ゆめ}の {中|なか}に {丸|まる}い {池|いけ}が ありました。{池|いけ}の {周|まわ}りに {人|にん}{形|ぎょう}が たくさん {並|なら}べて ありました。',
          meaning: {
            en: 'In the dream there was a round pond. Many dolls were lined up around the pond.',
            vi: 'Trong mơ có một cái ao tròn. Xung quanh ao có xếp rất nhiều búp bê.'
          }
        },
        {
          ja: '{人|にん}{形|ぎょう}は {私|わたし}に「いっしょに {遊|あそ}びましょう」と {言|い}いました。{私|わたし}は うれしかったです。',
          meaning: {
            en: 'The dolls said to me, "Let\'s play together." I was happy.',
            vi: 'Búp bê nói với tôi: "Cùng chơi nhé." Tôi rất vui.'
          }
        },
        {
          ja: 'でも、いちばん {大|おお}きい {人|にん}{形|ぎょう}が「{授|じゅ}{業|ぎょう}の {予|よ}{習|しゅう}は しましたか」と {聞|き}きました。',
          meaning: {
            en: 'But the biggest doll asked, "Have you prepared for your class?"',
            vi: 'Nhưng con búp bê to nhất lại hỏi: "Bạn đã chuẩn bị bài cho giờ học chưa?"'
          }
        },
        {
          ja: 'すると、{目|め}が {覚|さ}めました。{嫌|いや}な {夢|ゆめ}でした。{机|つくえ}の {上|うえ}に、きのうの {本|ほん}と ノートが まだ {置|お}いて ありました。',
          meaning: {
            en: "Then I woke up. It was an unpleasant dream. Yesterday's book and notebook were still lying on the desk.",
            vi: 'Thế là tôi tỉnh giấc. Thật là một giấc mơ khó chịu. Trên bàn, sách và vở hôm qua vẫn còn để đó.'
          }
        },
        {
          ja: '{今|こん}{晩|ばん}は、{寝|ね}る {前|まえ}に {予|よ}{習|しゅう}して おきます。',
          meaning: {
            en: 'Tonight I will prepare for class before going to bed.',
            vi: 'Tối nay, trước khi ngủ tôi sẽ chuẩn bị bài sẵn.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What was around the pond in the dream?',
            vi: 'Trong mơ, xung quanh ao có gì?'
          },
          ja: '{夢|ゆめ}の {中|なか}で、{池|いけ}の {周|まわ}りに {何|なに}が ありましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Books', vi: 'Sách' },
              ja: '{本|ほん}'
            },
            {
              id: 'b',
              label: { en: 'Dolls', vi: 'Búp bê' },
              ja: '{人|にん}{形|ぎょう}'
            },
            {
              id: 'c',
              label: { en: 'Trees', vi: 'Cây' },
              ja: '{木|き}'
            },
            {
              id: 'd',
              label: { en: 'Desks', vi: 'Bàn' },
              ja: '{机|つくえ}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: {
            en: 'What will the writer do before going to bed tonight?',
            vi: 'Tối nay trước khi ngủ, người viết sẽ làm gì?'
          },
          ja: '{今|こん}{晩|ばん} {寝|ね}る {前|まえ}に {何|なに}を しますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Play with the dolls', vi: 'Chơi với búp bê' },
              ja: '{人|にん}{形|ぎょう}と {遊|あそ}びます'
            },
            {
              id: 'b',
              label: { en: 'Tidy the desk', vi: 'Dọn bàn' },
              ja: '{机|つくえ}の {上|うえ}を {片|かた}づけます'
            },
            {
              id: 'c',
              label: { en: 'Prepare for class', vi: 'Chuẩn bị bài' },
              ja: '{授|じゅ}{業|ぎょう}の {予|よ}{習|しゅう}を します'
            },
            {
              id: 'd',
              label: { en: 'Buy a notebook', vi: 'Mua vở' },
              ja: 'ノートを {買|か}います'
            }
          ],
          correctId: 'c'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'Before an earthquake', vi: 'Chuẩn bị trước khi có động đất' },
      introTerm: { ja: '{非|ひ}{常|じょう}の {場|ば}{合|あい}' },
      intro: { en: 'in case of emergency', vi: 'trường hợp khẩn cấp' },
      layout: 'stacked',
      rows: [
        {
          ja: '{備|そな}えが {大|たい}{切|せつ}',
          meaning: { en: 'being prepared is important', vi: 'chuẩn bị trước là quan trọng' }
        },
        {
          ja: '{家|か}{具|ぐ}が {倒|たお}れないように して おく',
          meaning: {
            en: 'secure the furniture so that it does not fall over',
            vi: 'cố định đồ nội thất để không bị đổ'
          }
        },
        {
          ja: '{消|しょう}{火|か}{器|き}を {備|そな}える・{水|みず}を {貯|たくわ}えて おく',
          meaning: {
            en: 'have a fire extinguisher ready and store water',
            vi: 'để sẵn bình cứu hỏa và dự trữ nước'
          }
        },
        {
          ja: '{非|ひ}{常|じょう}{袋|ぶくろ}を {用|よう}{意|い}して おく',
          meaning: { en: 'prepare an emergency bag', vi: 'chuẩn bị sẵn túi khẩn cấp' }
        },
        {
          ja: '{地|ち}{域|いき}の {避|ひ}{難|なん}{場|ば}{所|しょ}を {確|かく}{認|にん}して おく',
          meaning: {
            en: 'check where the evacuation site in your area is',
            vi: 'xem trước nơi lánh nạn ở khu vực mình sống'
          }
        },
        {
          ja: '{家|か}{族|ぞく}、{知|ち}{人|じん}、{友|ゆう}{人|じん}と、もしもの {場|ば}{合|あい}の {連|れん}{絡|らく}{先|さき}を {決|き}めて おく',
          meaning: {
            en: 'decide on a contact point with family, acquaintances and friends in case something happens',
            vi: 'thống nhất trước với gia đình, người quen, bạn bè nơi liên lạc khi có chuyện'
          }
        }
      ]
    },
    {
      kind: 'list',
      title: { en: 'During and after an earthquake', vi: 'Khi có động đất và sau đó' },
      introTerm: { ja: '{万|まん}{一|いち} {地|じ}{震|しん}が {起|お}きた {場|ば}{合|あい}' },
      intro: { en: 'if an earthquake should happen', vi: 'nếu chẳng may động đất xảy ra' },
      layout: 'stacked',
      rows: [
        {
          ja: '{丈|じょう}{夫|ぶ}な テーブルの {下|した}に もぐる',
          meaning: { en: 'get under a sturdy table', vi: 'chui xuống gầm một cái bàn chắc chắn' }
        },
        {
          ja: '{落|お}ち{着|つ}いて {火|ひ}の {始|し}{末|まつ}',
          meaning: {
            en: 'stay calm and put out any flames (stove, heater)',
            vi: 'bình tĩnh tắt hết lửa (bếp, lò sưởi)'
          }
        },
        {
          ja: '{戸|と}を {開|あ}けて {出|で}{口|ぐち}の {確|かく}{保|ほ}',
          meaning: {
            en: 'open a door to keep a way out',
            vi: 'mở cửa để giữ lối thoát'
          }
        },
        {
          ja: '{慌|あわ}てて {外|そと}に {飛|と}び{出|だ}さない',
          meaning: {
            en: 'do not panic and rush outside',
            vi: 'không hoảng hốt chạy ra ngoài'
          }
        },
        {
          ja: '{地|じ}{震|しん}が {収|おさ}まったら、{正|ただ}しい {情|じょう}{報|ほう}を {聞|き}く',
          meaning: {
            en: 'when the shaking stops, listen for correct information',
            vi: 'khi hết động đất, nghe thông tin chính xác'
          }
        },
        {
          ja: '{山|やま}{崩|くず}れ、{崖|がけ}{崩|くず}れ、{津|つ}{波|なみ}に {注|ちゅう}{意|い}',
          meaning: {
            en: 'watch out for landslides, cliff collapses and tsunami',
            vi: 'chú ý núi lở, vách đá lở, sóng thần'
          }
        },
        {
          ja: '{避|ひ}{難|なん}する {場|ば}{合|あい}は、{車|くるま}を {使|つか}わず、{必|かなら}ず {歩|ある}いて',
          meaning: {
            en: 'when evacuating, always go on foot, not by car',
            vi: 'khi đi lánh nạn, không dùng ô tô mà phải đi bộ'
          }
        }
      ]
    },
    {
      kind: 'list',
      title: { en: 'When a typhoon comes', vi: 'Khi có bão' },
      introTerm: { ja: '{台|たい}{風|ふう}の {場|ば}{合|あい}' },
      intro: { en: 'in case of a typhoon', vi: 'trường hợp có bão' },
      layout: 'stacked',
      rows: [
        {
          ja: '{気|き}{象|しょう}{情|じょう}{報|ほう}を {聞|き}く',
          meaning: { en: 'listen to the weather information', vi: 'nghe thông tin thời tiết' }
        },
        {
          ja: '{家|いえ}の {周|まわ}りの {点|てん}{検|けん}',
          meaning: { en: 'check around the house', vi: 'kiểm tra xung quanh nhà' }
        },
        {
          ja: 'ラジオの {電|でん}{池|ち}の {備|そな}え',
          meaning: { en: 'have batteries ready for the radio', vi: 'chuẩn bị sẵn pin cho radio' }
        },
        {
          ja: '{水|みず}、{緊|きん}{急|きゅう}{食|しょく}{品|ひん}の {準|じゅん}{備|び}',
          meaning: {
            en: 'prepare water and emergency food',
            vi: 'chuẩn bị nước và thức ăn dùng khi khẩn cấp'
          }
        }
      ]
    }
  ]
};
