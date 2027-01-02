import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 30 (V-てあります, V-ておきます, まだ, とか, trợ từ+も). */
export const n4Lesson30: Lesson<Bilingual> = {
  id: 'lesson-30',
  number: 30,
  title: {
    vi: 'Tôi đã mua sẵn vé rồi',
    en: 'I already bought the tickets'
  },
  focus: {
    vi: 'Tả đồ vật đã được ai đó để sẵn, làm sẵn với V-てあります, nói việc làm sẵn từ trước với V-ておきます, việc vẫn đang tiếp diễn với まだ, kể vài ví dụ với とか, và thêm も sau trợ từ khác.',
    en: 'Describe things someone has put in place or prepared with V-てあります, talk about doing things ahead of time with V-ておきます, say something is still going on with まだ, give a few examples with とか, and add も after other particles.'
  },
  vocab: [
    {
      word: 'はります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dán (giấy, áp phích, ...)',
        en: 'to put up, to stick (paper, a poster, ...)'
      }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'treo (lên tường, lên giá, ...)',
        en: 'to hang (on a wall, a rack, ...)'
      }
    },
    {
      word: '{飾|かざ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trang trí, trưng bày',
        en: 'to decorate, to display'
      }
    },
    {
      word: '{並|なら}べます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bày ra, xếp (thành hàng)',
        en: 'to arrange, to line up'
      }
    },
    {
      word: '{植|う}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trồng (đặt cây, hoa xuống đất)',
        en: 'to plant (put a tree or flowers in the ground)'
      }
    },
    {
      word: '{戻|もど}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'để lại chỗ cũ, trả về chỗ cũ',
        en: 'to put back, to return (to its place)'
      }
    },
    {
      word: 'まとめます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gom lại, thu xếp [荷物を〜: thu xếp hành lý]',
        en: 'to gather together, to pack up [荷物を〜: to pack your bags]'
      }
    },
    {
      word: 'しまいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cất vào (tủ, ngăn kéo, ...) [引き出しに〜: cất vào ngăn kéo]',
        en: 'to put away (in a closet, a drawer, ...) [引き出しに〜: to put in a drawer]'
      }
    },
    {
      word: '{決|き}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'quyết định',
        en: 'to decide'
      }
    },
    {
      word: '{予|よ}{習|しゅう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chuẩn bị bài (trước giờ học)',
        en: 'to prepare for a lesson (before class)'
      }
    },
    {
      word: '{復|ふく}{習|しゅう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ôn tập',
        en: 'to review (what you have learned)'
      }
    },
    {
      word: 'そのままにします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'để nguyên như thế',
        en: 'to leave as it is'
      }
    },
    {
      word: '{授|じゅ}{業|ぎょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giờ học, tiết học',
        en: 'class, lesson'
      }
    },
    {
      word: '{講|こう}{義|ぎ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bài giảng, giờ giảng (ở đại học)',
        en: 'lecture (at a university)'
      }
    },
    {
      word: 'ミーティング',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'meeting - cuộc họp (nhóm nhỏ, trao đổi công việc)',
        en: 'meeting (a small group talking about work)'
      }
    },
    {
      word: '{予|よ}{定|てい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dự định, lịch (việc đã định làm)',
        en: 'plans, schedule'
      }
    },
    {
      word: 'ガイドブック',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'guidebook - sách hướng dẫn du lịch',
        en: 'guidebook (for travel)'
      }
    },
    {
      word: 'カレンダー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'calendar - lịch (treo tường, để bàn)',
        en: 'calendar (on a wall or a desk)'
      }
    },
    {
      word: 'ポスター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'poster - áp phích',
        en: 'poster'
      }
    },
    {
      word: '{予|よ}{定|てい}{表|ひょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bảng kế hoạch, bảng ghi lịch làm việc',
        en: 'schedule (a chart of plans)'
      }
    },
    {
      word: 'ごみ{箱|ばこ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thùng rác',
        en: 'trash can'
      }
    },
    {
      word: '{人|にん}{形|ぎょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'búp bê',
        en: 'doll'
      }
    },
    {
      word: '{花|か}{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bình hoa, lọ hoa',
        en: 'vase'
      }
    },
    {
      word: '{鏡|かがみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gương',
        en: 'mirror'
      }
    },
    {
      word: '{引|ひ}き{出|だ}し',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngăn kéo',
        en: 'drawer'
      }
    },
    {
      word: '{玄|げん}{関|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lối vào nhà, sảnh vào nhà',
        en: 'entrance, entryway (of a house)'
      }
    },
    {
      word: '{廊|ろう}{下|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hành lang',
        en: 'hallway, corridor'
      }
    },
    {
      word: '{池|いけ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ao, hồ nhỏ',
        en: 'pond'
      }
    },
    {
      word: '{元|もと}の{所|ところ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chỗ cũ, vị trí ban đầu',
        en: 'original place, where it was before'
      }
    },
    {
      word: '{周|まわ}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'xung quanh',
        en: 'surroundings, around'
      }
    },
    {
      word: '{真|ま}ん{中|なか}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chính giữa',
        en: 'the very middle, center'
      }
    },
    {
      word: '{隅|すみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'góc (phòng, bàn, ...)',
        en: 'corner (of a room, a desk, ...)'
      }
    },
    {
      word: 'まだ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'vẫn, vẫn còn (đang tiếp diễn)',
        en: 'still (going on)'
      }
    },
    {
      word: 'リュック',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ba lô',
        en: 'backpack'
      }
    },
    {
      word: '{非|ひ}{常|じょう}{袋|ぶくろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'túi đồ khẩn cấp (để dùng khi có thiên tai)',
        en: 'emergency bag (for use in a natural disaster)'
      }
    },
    {
      word: '{非|ひ}{常|じょう}{時|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường hợp khẩn cấp, lúc khẩn cấp',
        en: 'emergency, time of emergency'
      }
    },
    {
      word: '{生|せい}{活|かつ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sống, sinh hoạt (hằng ngày)',
        en: 'to live, to go about daily life'
      }
    },
    {
      word: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đèn pin',
        en: 'flashlight'
      }
    },
    {
      word: '〜とか',
      partOfSpeech: 'particle',
      meaning: {
        vi: 'như là ~ (kể vài ví dụ khi nói chuyện)',
        en: 'things like ~ (giving a few examples in conversation)'
      }
    },
    {
      word: '{丸|まる}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tròn',
        en: 'round'
      }
    },
    {
      word: 'ある〜',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ nọ, một ~ nào đó',
        en: 'a certain ~'
      }
    },
    {
      word: '{夢|ゆめ}を{見|み}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mơ, nằm mơ',
        en: 'to dream, to have a dream'
      }
    },
    {
      word: 'うれしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'vui mừng (vì có chuyện tốt)',
        en: 'happy, glad (because something good happened)'
      }
    },
    {
      word: '{嫌|いや} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'khó chịu, không muốn (trước một việc cụ thể)',
        en: 'unpleasant; not wanting (a particular thing)'
      }
    },
    {
      word: 'すると',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'thế là, ngay sau đó (việc sau xảy ra liền)',
        en: 'and then, just then (the next thing happens right away)'
      }
    },
    {
      word: '{目|め}が{覚|さ}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tỉnh giấc (mở mắt ra, chưa chắc đã dậy)',
        en: 'to wake up (open your eyes, not necessarily get out of bed)'
      }
    }
  ],
  phrases: [
    {
      word: '{私|わたし}も{準|じゅん}{備|び}しておかないと。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi cũng phải chuẩn bị sẵn mới được. (cách nói tắt)',
        en: 'I have to get things ready too. (shortened expression)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson30-emergency-bag',
      title: {
        vi: 'Mấy cái ba lô ở hành lang',
        en: 'The backpacks in the hallway'
      },
      summary: {
        vi: 'Anh Miller hỏi anh Suzuki về những túi đồ khẩn cấp của công ty.',
        en: "Mr. Miller asks Mr. Suzuki about the company's emergency bags."
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'suzuki',
          name: '鈴木',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{鈴|すず}{木|き}さん、{廊|ろう}{下|か}の{棚|たな}にリュックがたくさん{並|なら}べてありますね。',
          meaning: {
            vi: 'Anh Suzuki ơi, trên kệ ở hành lang có xếp nhiều ba lô nhỉ.',
            en: 'Mr. Suzuki, there are a lot of backpacks lined up on the shelf in the hallway.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ああ、あれは{会|かい}{社|しゃ}の{非|ひ}{常|じょう}{袋|ぶくろ}ですよ。',
          meaning: {
            vi: 'À, đó là túi đồ khẩn cấp của công ty đấy.',
            en: "Oh, those are the company's emergency bags."
          }
        },
        {
          speakerId: 'miller',
          ja: '{中|なか}に{何|なに}が{入|い}れてあるんですか？',
          meaning: {
            vi: 'Bên trong đựng những gì vậy?',
            en: "What's inside them?"
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{非|ひ}{常|じょう}{時|じ}に{使|つか}う{物|もの}です。{水|みず}とか、{懐|かい}{中|ちゅう}{電|でん}{灯|とう}とか……。',
          meaning: {
            vi: 'Đồ dùng lúc khẩn cấp. Như là nước, đèn pin...',
            en: 'Things to use in an emergency. Things like water, flashlights...'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。{鈴|すず}{木|き}さんの{家|うち}にも{置|お}いてありますか？',
          meaning: {
            vi: 'Vậy à. Ở nhà anh Suzuki cũng có túi như vậy không?',
            en: 'I see. Do you keep one at home too, Mr. Suzuki?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ええ。{玄|げん}{関|かん}の{隅|すみ}に{置|お}いてあります。ミラーさんは？',
          meaning: {
            vi: 'Có, tôi để ở góc ngay lối vào nhà. Còn anh Miller?',
            en: "Yes. It's in a corner of the entrance. How about you, Mr. Miller?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ、{家|うち}にはありません。{私|わたし}も{準|じゅん}{備|び}しておかないと。ほかに{何|なに}を{入|い}れておいたらいいですか？',
          meaning: {
            vi: 'Nhà tôi thì không có. Tôi cũng phải chuẩn bị sẵn mới được. Ngoài mấy thứ đó ra, tôi nên bỏ thêm gì vào túi nữa?',
            en: "No, I don't have one at home. I have to get one ready too. What else should I put in it?"
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{先|せん}{月|げつ}のお{知|し}らせに{書|か}いてありますよ。まだあそこの{壁|かべ}にはってあります。',
          meaning: {
            vi: 'Trong bản thông báo tháng trước có ghi đấy. Nó vẫn còn dán trên tường đằng kia.',
            en: "It's written in last month's notice. The notice is still up on the wall over there."
          }
        },
        {
          speakerId: 'miller',
          ja: 'じゃ、あとで{読|よ}んでおきます。',
          meaning: {
            vi: 'Vậy lát nữa tôi sẽ đọc.',
            en: "Then I'll read it later."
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
          ja: '{壁|かべ}にカレンダーが{掛|か}けてあります。',
          meaning: {
            vi: 'Trên tường có treo một tờ lịch. (có người đã treo sẵn)',
            en: 'There is a calendar hanging on the wall. (someone hung it there)'
          }
        },
        {
          ja: '{写|しゃ}{真|しん}は{引|ひ}き{出|だ}しにしまってあります。',
          meaning: {
            vi: 'Ảnh được cất trong ngăn kéo. (nói về chỗ để ảnh, có người đã cất sẵn)',
            en: 'The photos have been put away in the drawer. (says where the photos are; someone put them there)'
          }
        }
      ],
      clozes: [
        {
          before: '{机|つくえ}の{上|うえ}にメモが{置|お}いて',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'おきます', 'しまいます'],
          meaning: {
            vi: 'Trên bàn có để một mẩu giấy ghi chú.',
            en: 'A note has been left on the desk.'
          }
        },
        {
          before: 'カレンダーに{今|こん}{月|げつ}の{予|よ}{定|てい}が',
          answer: '{書|か}いて',
          after: 'あります。',
          distractors: ['{書|か}いた', '{書|か}けて', '{書|か}きて'],
          meaning: {
            vi: 'Trên tờ lịch có ghi kế hoạch của tháng này.',
            en: "This month's plans are written on the calendar."
          }
        },
        {
          before: 'カレンダーは{壁|かべ}',
          answer: 'に',
          after: '{掛|か}けてあります。',
          distractors: ['を', 'で', 'が'],
          meaning: {
            vi: 'Tờ lịch được treo trên tường.',
            en: 'The calendar is hung on the wall.'
          }
        }
      ],
      title: {
        vi: 'Đã được làm sẵn',
        en: 'Done and left that way'
      },
      explanation: {
        vi: 'Dùng để tả tình trạng bây giờ của một thứ, do có người đã cố ý làm từ trước, giống "đã ... sẵn". Có hai cách xếp câu:\n- Nói ở chỗ đó có gì: N1 (nơi chốn) に N2 (đồ vật) が V-て あります.\n- Nói về đồ vật đang được nhắc đến: N2 は N1 に V-て あります. Không cần nói nơi chốn thì bỏ N1 に.\nLưu ý:\n- Động từ trong mẫu là ngoại động từ (đi với を), nhưng ở mẫu này đồ vật đi với が.\n- So với [V-て います](n4-29: V-ています (resulting state)): {窓|まど}が {閉|し}まって います chỉ nói cửa sổ đang đóng, {窓|まど}が {閉|し}めて あります còn cho biết có người đã đóng nó vì một mục đích nào đó. Khi tả tình trạng của đồ vật (đồ vật đi với が), nội động từ dùng dạng V-て います, còn ngoại động từ dùng dạng V-て あります.\n- しまって あります là động từ しまいます (cất vào) ghép với あります, không phải [V-て しまいます](n4-29: V-て しまいました / しまいます).',
        en: 'Use this to describe the present state of something that someone deliberately left that way earlier, like "has been ..." in "A note has been left on the desk". There are two ways to build the sentence:\n- To say what there is in a place: N1 (place) に N2 (thing) が V-て あります.\n- To talk about a thing that is already being discussed: N2 は N1 に V-て あります. If you do not need to say the place, leave out N1 に.\nNote:\n- The verb in this pattern is a transitive verb (one that takes を), but here the thing takes が.\n- Compare with [V-て います](n4-29: V-ています (resulting state)): {窓|まど}が {閉|し}まって います only says that the window is closed. {窓|まど}が {閉|し}めて あります also tells you that someone closed it for some purpose. To describe the state of a thing (with the thing taking が), intransitive verbs use V-て います, and transitive verbs use V-て あります.\n- しまって あります is the verb しまいます (to put away) plus あります, not [V-て しまいます](n4-29: V-て しまいました / しまいます).'
      },
      examples: [
        {
          ja: '{机|つくえ}の{上|うえ}にメモが{置|お}いてあります。',
          meaning: {
            vi: 'Trên bàn có để một mẩu giấy ghi chú.',
            en: 'A note has been left on the desk.'
          }
        },
        {
          ja: 'カレンダーに{今|こん}{月|げつ}の{予|よ}{定|てい}が{書|か}いてあります。',
          meaning: {
            vi: 'Trên tờ lịch có ghi kế hoạch của tháng này.',
            en: "This month's plans are written on the calendar."
          }
        },
        {
          ja: '{今|こん}{月|げつ}の{予|よ}{定|てい}はカレンダーに{書|か}いてあります。',
          meaning: {
            vi: 'Kế hoạch của tháng này có ghi trên tờ lịch.',
            en: "As for this month's plans, they are written on the calendar."
          }
        },
        {
          ja: '{切|きっ}{符|ぷ}はもう{買|か}ってあります。',
          meaning: {
            vi: 'Vé đã mua sẵn rồi.',
            en: 'The tickets have already been bought.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'セロテープはどこですか？',
            meaning: {
              vi: 'Băng dính ở đâu vậy?',
              en: 'Where is the tape?'
            },
            dialogueGroup: 'qa-30-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'あの{引|ひ}き{出|だ}しにしまってありますよ。',
            meaning: {
              vi: 'Cất trong ngăn kéo kia đấy.',
              en: "It's been put away in that drawer over there."
            },
            dialogueGroup: 'qa-30-1-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-て おきます',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}の{前|まえ}に、{資|し}{料|りょう}をコピーしておきます。',
          meaning: {
            vi: 'Tôi sẽ photocopy sẵn tài liệu trước cuộc họp.',
            en: "I'll copy the materials before the meeting."
          }
        },
        {
          ja: '{窓|まど}を{開|あ}けておいてください。',
          meaning: {
            vi: 'Cứ để cửa sổ mở nhé. (cửa sổ đang mở, đừng đóng)',
            en: "Please leave the window open. (it is open now, so don't close it)"
          }
        }
      ],
      clozes: [
        {
          before: '{旅|りょ}{行|こう}の{前|まえ}に、{切|きっ}{符|ぷ}を{買|か}って',
          answer: 'おきます',
          after: '。',
          distractors: ['あります', 'ください', 'います'],
          meaning: {
            vi: 'Trước chuyến du lịch, tôi sẽ mua sẵn vé.',
            en: "I'll buy the tickets before the trip."
          }
        },
        {
          before: 'はさみを{使|つか}ったら、{元|もと}の{所|ところ}に',
          answer: '{戻|もど}して',
          after: 'おいてください。',
          distractors: ['{戻|もど}って', '{戻|もど}しって', '{戻|もど}した'],
          meaning: {
            vi: 'Dùng kéo xong thì hãy để lại chỗ cũ.',
            en: "When you've finished using the scissors, please put them back where they were."
          }
        },
        {
          before: 'あした{会|かい}{議|ぎ}がありますから、いすはこのまま',
          answer: 'に',
          after: 'しておいてください。',
          distractors: ['を', 'が', 'で'],
          meaning: {
            vi: 'Ngày mai có cuộc họp nên ghế cứ để nguyên thế này nhé.',
            en: "There's a meeting tomorrow, so please leave the chairs like this."
          }
        }
      ],
      title: {
        vi: 'Làm sẵn, để nguyên',
        en: 'Doing ahead of time, leaving as it is'
      },
      explanation: {
        vi: 'Dùng khi cố ý làm trước một việc, hoặc cố ý để yên một thứ, vì nghĩ đến việc sắp tới, giống "làm sẵn". Có ba cách dùng:\n- Làm xong việc cần thiết trước một thời điểm nào đó.\n- Dùng xong một thứ thì dọn, cất lại để lần sau dùng tiếp. Cũng dùng khi tạm xử lý một việc trước đã.\n- Để nguyên tình trạng đang có. Hay gặp ở この ままに して おきます, その ままに して おきます (để nguyên như vậy). {窓|まど}を {開|あ}けて おきます cũng có thể nghĩa là "cứ để cửa sổ mở".\nLưu ý:\n- So ba mẫu: {窓|まど}が {閉|し}まって います (cửa sổ đang đóng, không nói ai đóng), {窓|まど}が {閉|し}めて あります (có người đã đóng sẵn), {窓|まど}を {閉|し}めて おきます (đóng trước để chuẩn bị).\n- [V-て しまいます](n4-29: V-て しまいました / しまいます) nhấn mạnh làm cho xong hết, V-て おきます nhấn mạnh làm trước để chuẩn bị.\n- Khi nói chuyện, 〜て おきます rút gọn thành 〜ときます, 〜で おきます thành 〜どきます. Ví dụ: {置|お}いて おいて ください → {置|お}いといて ください, {読|よ}んで おきます → {読|よ}んどきます.',
        en: 'Use this when you do something in advance on purpose, or leave something as it is on purpose, with what comes next in mind, like "do ... ahead of time". It has three uses:\n- To finish something necessary before a certain time.\n- After using something, to tidy it up or put it away so it is ready for next time. It is also used for dealing with something for the time being.\n- To leave something in its present state. It is often seen in この ままに して おきます and その ままに して おきます (leave it as it is). {窓|まど}を {開|あ}けて おきます can also mean "leave the window open".\nNote:\n- Compare the three: {窓|まど}が {閉|し}まって います (the window is closed, with no mention of who closed it), {窓|まど}が {閉|し}めて あります (someone has closed it already), {窓|まど}を {閉|し}めて おきます (I close it in advance, to be ready).\n- [V-て しまいます](n4-29: V-て しまいました / しまいます) stresses getting something completely finished, while V-て おきます stresses doing it ahead of time to be ready.\n- In conversation, 〜て おきます is shortened to 〜ときます, and 〜で おきます to 〜どきます. For example: {置|お}いて おいて ください → {置|お}いといて ください, {読|よ}んで おきます → {読|よ}んどきます.'
      },
      examples: [
        {
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、{切|きっ}{符|ぷ}を{買|か}っておきます。',
          meaning: {
            vi: 'Trước chuyến du lịch, tôi sẽ mua sẵn vé.',
            en: "I'll buy the tickets before the trip."
          }
        },
        {
          ja: 'はさみを{使|つか}ったら、{元|もと}の{所|ところ}に{戻|もど}しておいてください。',
          meaning: {
            vi: 'Dùng kéo xong thì hãy để lại chỗ cũ.',
            en: "When you've finished using the scissors, please put them back where they were."
          }
        },
        {
          ja: 'あした{会|かい}{議|ぎ}がありますから、いすはこのままにしておいてください。',
          meaning: {
            vi: 'Ngày mai có cuộc họp nên ghế cứ để nguyên thế này nhé.',
            en: "There's a meeting tomorrow, so please leave the chairs like this."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Muốn hỏi nên làm gì để chuẩn bị, dùng V-て おいたら いいですか (dựa trên mẫu [V-たら いいですか](n4-26: Question word ＋ V-たら いいですか)). Trả lời bằng V-て おいて ください.',
          en: 'To ask what you should do to prepare, use V-て おいたら いいですか (based on [V-たら いいですか](n4-26: Question word ＋ V-たら いいですか)). Answer with V-て おいて ください.'
        },
        examples: [
          {
            ja: '{次|つぎ}の{会|かい}{議|ぎ}までに{何|なに}をしておいたらいいですか？',
            meaning: {
              vi: 'Trước cuộc họp tới, tôi nên chuẩn bị những gì?',
              en: 'What should I do to prepare before the next meeting?'
            },
            dialogueGroup: 'qa-30-2-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: 'この{資|し}{料|りょう}を{読|よ}んでおいてください。',
            meaning: {
              vi: 'Chị đọc trước tài liệu này nhé.',
              en: 'Please read these materials beforehand.'
            },
            dialogueGroup: 'qa-30-2-1',
            speaker: {
              name: '課長',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'まだ ＋ affirmative',
      flashcardSentences: [
        {
          ja: '{子|こ}どもはまだ{寝|ね}ています。',
          meaning: {
            vi: 'Con tôi vẫn đang ngủ.',
            en: 'My child is still sleeping.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'まだ',
          after: '{雨|あめ}が{降|ふ}っています。',
          distractors: ['もう', 'また', 'まで'],
          meaning: {
            vi: 'Trời vẫn còn mưa.',
            en: "It's still raining."
          }
        },
        {
          before: 'まだ',
          answer: '{使|つか}って',
          after: 'いますから、そのままにしておいてください。',
          distractors: ['{使|つか}いて', '{使|つか}った', '{使|つか}いって'],
          meaning: {
            vi: 'Tôi vẫn đang dùng nên cứ để nguyên đấy nhé.',
            en: "I'm still using them, so please leave them as they are."
          }
        },
        {
          before: 'もう{１１|じゅういち}{時|じ}ですが、{子|こ}どもはまだ',
          answer: '{起|お}きています',
          after: '。',
          distractors: ['{起|お}きました', '{起|お}きていません', '{起|お}きませんでした'],
          meaning: {
            vi: 'Đã 11 giờ rồi mà con tôi vẫn còn thức.',
            en: "It's already 11 o'clock, but my child is still awake."
          }
        }
      ],
      title: {
        vi: 'Vẫn còn',
        en: 'Still'
      },
      explanation: {
        vi: 'Dùng khi một việc hay trạng thái vẫn đang tiếp diễn, giống "vẫn còn". まだ đi với câu khẳng định, thường có V-て います hoặc V-て あります.\nLưu ý:\n- Đừng nhầm với câu đáp [いいえ、まだです](n5-7: もう V ました): câu đó nghĩa là "chưa".\n- {起|お}きて います nghĩa là "đang thức", nên まだ {起|お}きて います là "vẫn còn thức".',
        en: 'Use this when an action or state is still going on, like "still". まだ goes with an affirmative sentence, usually with V-て います or V-て あります.\nNote:\n- Do not confuse it with the reply [いいえ、まだです](n5-7: もう V ました), which means "not yet".\n- {起|お}きて います means "to be awake", so まだ {起|お}きて います means "still awake".'
      },
      examples: [
        {
          ja: 'まだ{雨|あめ}が{降|ふ}っています。',
          meaning: {
            vi: 'Trời vẫn còn mưa.',
            en: "It's still raining."
          }
        },
        {
          ja: 'ポスターはまだ{壁|かべ}にはってあります。',
          meaning: {
            vi: 'Tấm áp phích vẫn còn dán trên tường.',
            en: 'The poster is still up on the wall.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{道|どう}{具|ぐ}を{片|かた}づけましょうか？',
            meaning: {
              vi: 'Để tôi cất dụng cụ nhé?',
              en: 'Shall I put the tools away?'
            },
            dialogueGroup: 'qa-30-3-1',
            speaker: {
              name: '高橋',
              gender: 'male'
            }
          },
          {
            ja: 'まだ{使|つか}っていますから、そのままにしておいてください。',
            meaning: {
              vi: 'Tôi vẫn đang dùng nên cứ để nguyên đấy nhé.',
              en: "I'm still using them, so please leave them as they are."
            },
            dialogueGroup: 'qa-30-3-1',
            speaker: {
              name: '渡辺',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N とか、N とか',
      flashcardSentences: [
        {
          ja: '{休|やす}みの{日|ひ}は{掃|そう}{除|じ}とか{洗|せん}{濯|たく}とかをします。',
          meaning: {
            vi: 'Ngày nghỉ tôi dọn dẹp, giặt giũ các thứ. (kể vài ví dụ khi nói chuyện)',
            en: 'On my days off, I do things like cleaning and laundry. (giving a few examples in conversation)'
          }
        }
      ],
      clozes: [
        {
          before: '「どんなスポーツをしていますか？」「テニスとかサッカー',
          answer: 'とか',
          after: 'をしています。」',
          distractors: ['や', 'と', 'も'],
          meaning: {
            vi: 'Anh/Chị chơi môn thể thao nào? - Tôi chơi mấy môn như quần vợt, bóng đá.',
            en: 'What sports do you play? - I play things like tennis and soccer.'
          }
        },
        {
          before: '「どんな{料|りょう}{理|り}が{作|つく}れますか？」「カレー',
          answer: 'とか',
          after: 'てんぷらとか……。」',
          distractors: ['など', 'も', 'は'],
          meaning: {
            vi: 'Anh/Chị nấu được món gì? - Mấy món như cà ri, tempura...',
            en: 'What dishes can you make? - Things like curry and tempura...'
          }
        },
        {
          before: '{朝|あさ}はパンとか{果物|くだもの}とか',
          answer: 'を',
          after: '{食|た}べます。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Buổi sáng tôi ăn bánh mì, trái cây các thứ.',
            en: 'In the morning, I eat things like bread and fruit.'
          }
        }
      ],
      title: {
        vi: 'Kể vài ví dụ',
        en: 'Giving a few examples'
      },
      explanation: {
        vi: 'とか kể vài ví dụ trong số nhiều thứ, giống [trợ từ や](n5-10: N1 や N2 [など]). とか hay dùng khi nói chuyện hơn, và đứng được cả sau danh từ cuối cùng, còn や thì không: テニスや サッカー, nhưng テニスとか サッカーとか. Trợ từ が, を đứng sau とか cuối cùng, を hay được bỏ khi nói chuyện.',
        en: 'とか gives a few examples out of many, like [the particle や](n5-10: N1 や N2 [など]). とか is more common in conversation, and unlike や it can also come after the last noun: テニスや サッカー, but テニスとか サッカーとか. The particles が and を come after the last とか, and を is often dropped in conversation.'
      },
      examples: [
        {
          ja: '{引|ひ}き{出|だ}しに、はさみとかセロテープとかが{入|い}れてあります。',
          meaning: {
            vi: 'Trong ngăn kéo có để mấy thứ như kéo, băng dính.',
            en: 'Things like scissors and tape are kept in the drawer.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どんなスポーツをしていますか？',
            meaning: {
              vi: 'Anh chơi môn thể thao nào?',
              en: 'What sports do you play?'
            },
            dialogueGroup: 'qa-30-4-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'そうですね。テニスとかサッカーとか……。',
            meaning: {
              vi: 'Để xem nào. Mấy môn như quần vợt, bóng đá...',
              en: 'Let me see. Things like tennis and soccer...'
            },
            dialogueGroup: 'qa-30-4-1',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Particle ＋ も',
      flashcardSentences: [
        {
          ja: 'きのうはだれとも{話|はな}しませんでした。',
          meaning: {
            vi: 'Hôm qua tôi không nói chuyện với ai cả.',
            en: "I didn't talk to anyone yesterday."
          }
        },
        {
          ja: '{京|きょう}{都|と}にも{友|とも}{達|だち}がいます。',
          meaning: {
            vi: 'Ở Kyoto tôi cũng có bạn bè.',
            en: 'I have friends in Kyoto too.'
          }
        }
      ],
      clozes: [
        {
          before: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}はスーパー',
          answer: 'でも',
          after: '{売|う}っています。',
          distractors: ['へも', 'では', 'とも'],
          meaning: {
            vi: 'Đèn pin thì ở siêu thị cũng có bán.',
            en: 'They sell flashlights at supermarkets too.'
          }
        },
        {
          before: '{夏|なつ}{休|やす}みはどこ',
          answer: 'へも',
          after: '{行|い}きません。',
          distractors: ['へ', 'かへ', 'でも'],
          meaning: {
            vi: 'Nghỉ hè tôi không đi đâu cả.',
            en: "I'm not going anywhere during summer vacation."
          }
        },
        {
          before: 'このことはだれ',
          answer: 'にも',
          after: '{言|い}わないでください。',
          distractors: ['も', 'がも', 'でも'],
          meaning: {
            vi: 'Chuyện này xin đừng nói với ai cả.',
            en: "Please don't tell anyone about this."
          }
        }
      ],
      explanation: {
        vi: 'Dùng để nói "cũng" cho danh từ đang đi với một trợ từ khác. Bạn đã học [trợ từ も](n5-1: N も) dùng thay cho は. Với trợ từ khác thì thêm も như sau:\n- が và を bị bỏ, chỉ còn も (コーヒーを → コーヒーも).\n- に, で, と, から, まで giữ nguyên, も đứng ngay sau: にも, でも, とも, からも, までも. Nghĩa của trợ từ vẫn giữ, chỉ thêm "cũng".\n- へ giữ hay bỏ đều được: どこへも hoặc どこも.\nLưu ý:\n- Đi với từ để hỏi và động từ phủ định thì nghĩa là ["không ... cả"](n5-5: どこ [へ] も {行|い}きません): だれにも {会|あ}いません, どこへも {行|い}きません.\n- でも ở đây là で + も, khác với [N でも](n5-21: N でも V) nghĩa là "N hay gì đó".',
        en: 'Use this to say "too, also" for a noun that already has another particle. You have learned [the particle も](n5-1: N も) used in place of は. With other particles, add も like this:\n- が and を are dropped, leaving only も (コーヒーを → コーヒーも).\n- に, で, と, から and まで stay, and も comes right after them: にも, でも, とも, からも, までも. The particle keeps its meaning, and も only adds "too".\n- へ can stay or be dropped: どこへも or どこも.\nNote:\n- With a question word and a negative verb, it means ["not ... anyone" or "not ... anywhere"](n5-5: どこ [へ] も {行|い}きません): だれにも {会|あ}いません, どこへも {行|い}きません.\n- This でも is で + も, which is different from [N でも](n5-21: N でも V), meaning "N or something".'
      },
      examples: [
        {
          ja: 'ほかにもいろいろあります。',
          meaning: {
            vi: 'Ngoài ra còn nhiều thứ khác nữa.',
            en: 'There are many other things too.'
          }
        },
        {
          ja: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}はスーパーでも{売|う}っています。',
          meaning: {
            vi: 'Đèn pin thì ở siêu thị cũng có bán.',
            en: 'They sell flashlights at supermarkets too.'
          }
        },
        {
          ja: '{夏|なつ}{休|やす}みはどこへも{行|い}きません。',
          meaning: {
            vi: 'Nghỉ hè tôi không đi đâu cả.',
            en: "I'm not going anywhere during summer vacation."
          }
        }
      ]
    }
  ]
};
