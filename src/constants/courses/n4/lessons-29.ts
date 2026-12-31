import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 29 (V-ています state, V-てしまいました, それ/その/そう). */
export const n4Lesson29: Lesson<Bilingual> = {
  id: 'lesson-29',
  number: 29,
  title: {
    vi: 'Tôi để quên ô trên tàu mất rồi',
    en: 'I left my umbrella on the train'
  },
  focus: {
    vi: 'Tả trạng thái kết quả với V-ています, việc đã xong hẳn hoặc đáng tiếc với V-てしまいました, nơi đến với に, nhắc lại điều vừa nói với それ/その/そう, báo tìm thấy với ありました, và どこかで/どこかに.',
    en: 'Describe resulting states with V-ています, things completely finished or regretted with V-てしまいました, destinations with に, refer back to what was just said with それ/その/そう, say you found something with ありました, and use どこかで/どこかに.'
  },
  vocab: [
    {
      word: '{開|あ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mở ra [ドアが〜: cửa mở ra]',
        en: 'to open [ドアが〜: a door opens]'
      }
    },
    {
      word: '{閉|し}まります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đóng lại [ドアが〜: cửa đóng lại]',
        en: 'to close, to shut [ドアが〜: a door closes]'
      }
    },
    {
      word: 'つきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sáng lên [電気が〜: đèn sáng lên]',
        en: 'to come on [電気が〜: a light comes on]'
      }
    },
    {
      word: '{消|き}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tắt đi [電気が〜: đèn tắt]',
        en: 'to go off, to go out [電気が〜: a light goes off]'
      }
    },
    {
      word: '{壊|こわ}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hỏng (đồ vật nói chung) [いすが〜: ghế hỏng]',
        en: 'to break, to stop working (things in general) [いすが〜: a chair breaks]'
      }
    },
    {
      word: '{割|わ}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vỡ [コップが〜: cốc vỡ]',
        en: 'to break into pieces, to crack [コップが〜: a glass breaks]'
      }
    },
    {
      word: '{折|お}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gãy [木が〜: cây gãy]',
        en: 'to snap, to break in two [木が〜: a tree snaps]'
      }
    },
    {
      word: '{破|やぶ}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'rách [紙が〜: giấy rách]',
        en: 'to tear, to rip [紙が〜: paper tears]'
      }
    },
    {
      word: '{汚|よご}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'bẩn [服が〜: quần áo bẩn]',
        en: 'to get dirty [服が〜: clothes get dirty]'
      }
    },
    {
      word: '{付|つ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có gắn, dính [ポケットが〜: có túi]',
        en: 'to be attached, to stick [ポケットが〜: to have a pocket]'
      }
    },
    {
      word: '{外|はず}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bung, tuột ra [ボタンが〜: cúc áo bung ra]',
        en: 'to come off, to come undone [ボタンが〜: a button comes off]'
      }
    },
    {
      word: '{止|と}まります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dừng lại, đỗ [車が〜: xe dừng lại]',
        en: 'to stop, to park [車が〜: a car stops]'
      }
    },
    {
      word: 'まちがえます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhầm, làm sai [道を〜: nhầm đường]',
        en: 'to make a mistake, to get wrong [道を〜: to take the wrong road]'
      }
    },
    {
      word: '{落|お}とします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm rơi, đánh rơi',
        en: 'to drop, to lose (by dropping)'
      }
    },
    {
      word: '{掛|か}かります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được khóa [鍵が〜: cửa đã khóa]',
        en: 'to be locked [鍵が〜: a door is locked]'
      }
    },
    {
      word: 'ふきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lau, chùi',
        en: 'to wipe'
      }
    },
    {
      word: '{取|と}り{替|か}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thay (bỏ cái cũ, lắp cái mới) [電池を〜: thay pin]',
        en: 'to replace (take out the old one, put in a new one) [電池を〜: to change the batteries]'
      }
    },
    {
      word: '{片|かた}づけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dọn gọn, cất gọn (đồ đạc) [部屋を〜: dọn phòng]',
        en: 'to tidy up, to put away (things) [部屋を〜: to tidy a room]'
      }
    },
    {
      word: 'お{皿|さら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái đĩa (đựng thức ăn)',
        en: 'plate, dish (for food)'
      }
    },
    {
      word: 'お{茶|ちゃ}{碗|わん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bát ăn cơm, chén',
        en: 'rice bowl'
      }
    },
    {
      word: 'コップ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cốc, ly',
        en: 'glass, cup (for drinking)'
      }
    },
    {
      word: 'ガラス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kính, thủy tinh (chất liệu)',
        en: 'glass (the material)'
      }
    },
    {
      word: '{袋|ふくろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'túi, bao (giấy, ni lông, ...)',
        en: 'bag (paper, plastic, ...)'
      }
    },
    {
      word: '{書|しょ}{類|るい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giấy tờ (hồ sơ, hợp đồng, ...)',
        en: 'documents, papers (forms, contracts, ...)'
      }
    },
    {
      word: '{枝|えだ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cành cây',
        en: 'branch, twig'
      }
    },
    {
      word: '{駅|えき}{員|いん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhân viên nhà ga',
        en: 'station attendant'
      }
    },
    {
      word: 'ホーム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'platform - sân ga (chỗ đứng đợi tàu)',
        en: 'platform (where you wait for a train)'
      }
    },
    {
      word: '{交|こう}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bốt cảnh sát, đồn cảnh sát nhỏ (trong khu phố, gần ga, ...)',
        en: 'police box, small police station (in a neighborhood, near a station, ...)'
      }
    },
    {
      word: '{返|へん}{事|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lời hồi đáp, trả lời (thư, lời mời, ...) (〜を します: trả lời)',
        en: 'reply, answer (to a letter, an invitation, ...) (〜を します: to reply)'
      }
    },
    {
      word: '{今|いま}の{電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: '(chuyến) tàu điện vừa chạy',
        en: 'the train that just left'
      }
    },
    {
      word: '{忘|わす}れ{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ bỏ quên',
        en: 'something left behind, lost item'
      }
    },
    {
      word: 'このくらい',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'cỡ chừng này, khoảng chừng này',
        en: 'about this size, about this much'
      }
    },
    {
      word: '〜{側|がわ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'phía ~, mặt ~ (một bên của vật: 右側 bên phải)',
        en: '~ side (one side of something: 右側 the right side)'
      }
    },
    {
      word: '〜{辺|へん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'quanh ~, khu vực ~ (この辺: quanh đây)',
        en: 'around ~, the area of ~ (この辺: around here)'
      }
    },
    {
      word: '{網|あみ}{棚|だな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giá để hành lý (trên tàu, xe)',
        en: 'luggage rack (on a train or bus)'
      }
    },
    {
      word: '{確|たし}か',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nếu tôi nhớ không nhầm (nói theo trí nhớ)',
        en: 'if I remember correctly (speaking from memory)'
      }
    },
    {
      word: '{地|じ}{震|しん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'động đất',
        en: 'earthquake'
      }
    },
    {
      word: '{壁|かべ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tường',
        en: 'wall'
      }
    },
    {
      word: '{針|はり}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kim đồng hồ',
        en: 'hand (of a clock)'
      }
    },
    {
      word: '{指|さ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chỉ vào, trỏ',
        en: 'to point to'
      }
    },
    {
      word: '{駅|えき}{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'trước ga',
        en: 'in front of the station'
      }
    },
    {
      word: '{倒|たお}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổ xuống, ngã',
        en: 'to fall over, to collapse'
      }
    },
    {
      word: '{西|にし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phía tây, hướng tây',
        en: 'west'
      }
    },
    {
      word: '〜の{方|ほう}',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'phía ~, về hướng ~ (西の方: phía tây)',
        en: 'toward ~, the direction of ~ (西の方: toward the west)'
      }
    },
    {
      word: '{燃|も}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bốc cháy, cháy',
        en: 'to burn, to be on fire'
      }
    },
    {
      word: 'レポーター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'reporter - phóng viên',
        en: 'reporter'
      }
    }
  ],
  phrases: [
    {
      word: 'お{先|さき}にどうぞ。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Mời anh/chị cứ về trước. (cũng dùng khi mời đi trước, làm trước)',
        en: 'Please, go ahead and leave first. (also used to let someone go first or do something first)'
      }
    },
    {
      word: '{覚|おぼ}えていません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi không nhớ.',
        en: "I don't remember."
      }
    },
    {
      word: 'ああ、よかった。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Ôi, may quá.',
        en: 'Oh, thank goodness.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson29-lost-bag',
      title: {
        vi: 'Tôi để quên túi ở đâu đó mất rồi',
        en: 'I left my bag somewhere'
      },
      summary: {
        vi: 'Chị Lee tả chiếc túi cho nhân viên nhà ga và nhờ anh ấy tìm giúp.',
        en: 'Ms. Lee describes her bag to a station attendant and asks him to help find it.'
      },
      speakers: [
        {
          id: 'lee',
          name: 'リー',
          gender: 'female'
        },
        {
          id: 'staff',
          name: '駅員',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lee',
          ja: 'あのう、すみません。どこかに{袋|ふくろ}を{忘|わす}れてしまったんですが……。',
          meaning: {
            vi: 'Xin lỗi anh. Tôi để quên cái túi ở đâu đó mất rồi...',
            en: "Um, excuse me. I've left my bag somewhere..."
          }
        },
        {
          speakerId: 'staff',
          ja: 'それは{大|たい}{変|へん}ですね。どんな{袋|ふくろ}ですか？',
          meaning: {
            vi: 'Thế thì gay quá nhỉ. Cái túi như thế nào ạ?',
            en: "Oh no, that's terrible. What kind of bag is it?"
          }
        },
        {
          speakerId: 'lee',
          ja: '{白|しろ}くて、このくらいの{袋|ふくろ}です。{中|なか}に{書|しょ}{類|るい}とお{皿|さら}が{入|はい}っています。',
          meaning: {
            vi: 'Cái túi màu trắng, cỡ chừng này. Trong túi có giấy tờ và đĩa.',
            en: "It's a white bag, about this size. There are documents and a plate inside."
          }
        },
        {
          speakerId: 'staff',
          ja: '{今|いま}の{電|でん}{車|しゃ}に{乗|の}るとき、{持|も}っていましたか？',
          meaning: {
            vi: 'Lúc lên chuyến tàu vừa rồi, chị có cầm nó không?',
            en: 'Did you have it with you when you got on the train that just left?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'はい。あ、{確|たし}か、{網|あみ}{棚|だな}に{置|お}きました。',
          meaning: {
            vi: 'Có. À, nếu tôi nhớ không nhầm thì tôi để lên giá hành lý.',
            en: 'Yes. Oh, if I remember correctly, I put it on the luggage rack.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'じゃ、{電|でん}{話|わ}で{聞|き}きますから、ちょっと{待|ま}ってください。',
          meaning: {
            vi: 'Vậy tôi gọi điện hỏi, chị đợi một chút nhé.',
            en: "Then I'll call and ask, so please wait a moment."
          }
        },
        {
          speakerId: 'lee',
          ja: 'はい、お{願|ねが}いします。',
          meaning: {
            vi: 'Vâng, nhờ anh ạ.',
            en: 'Yes, please.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'ありましたよ。その{袋|ふくろ}は{今|いま}、{横|よこ}{浜|はま}{駅|えき}にあります。でも、お{皿|さら}が{割|わ}れています。',
          meaning: {
            vi: 'Tìm thấy rồi đấy. Cái túi đó hiện ở ga Yokohama. Nhưng cái đĩa bị vỡ rồi.',
            en: 'They found it. The bag is at Yokohama Station now. But the plate is broken.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'えっ。{書|しょ}{類|るい}は{汚|よご}れていませんか？',
          meaning: {
            vi: 'Ôi. Giấy tờ có bị bẩn không ạ?',
            en: "Oh no. The documents aren't dirty, are they?"
          }
        },
        {
          speakerId: 'staff',
          ja: 'ええ、{書|しょ}{類|るい}は{大|だい}{丈|じょう}{夫|ぶ}ですよ。',
          meaning: {
            vi: 'Không, giấy tờ thì không sao đâu.',
            en: 'No, the documents are fine.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ああ、よかった。',
          meaning: {
            vi: 'Ôi, may quá.',
            en: 'Oh, thank goodness.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{横|よこ}{浜|はま}{駅|えき}の{事|じ}{務|む}{所|しょ}は{８|はち}{時|じ}に{閉|し}まりますから、すぐ{横|よこ}{浜|はま}に{行|い}ってください。',
          meaning: {
            vi: 'Văn phòng ga Yokohama đóng cửa lúc 8 giờ nên chị đến Yokohama ngay nhé.',
            en: 'The office at Yokohama Station closes at eight, so please go to Yokohama right away.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'はい、そうします。ありがとうございました。',
          meaning: {
            vi: 'Vâng, tôi sẽ làm vậy. Cảm ơn anh.',
            en: "Yes, I'll do that. Thank you very much."
          }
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
          meaning: {
            vi: 'Cửa đang mở. (tả trạng thái, không nói ai mở)',
            en: 'The door is open. (describes the state, not who opened it)'
          }
        }
      ],
      clozes: [
        {
          before: '{窓|まど}が',
          answer: '{割|わ}れて',
          after: 'います。',
          distractors: ['{割|わ}って', '{割|わ}れる', '{割|わ}れって'],
          meaning: {
            vi: 'Cửa sổ bị vỡ.',
            en: 'The window is broken.'
          }
        },
        {
          before: '{電|でん}{気|き}が',
          answer: 'ついています',
          after: '。',
          distractors: ['つきます', 'つけています', 'ついていません'],
          meaning: {
            vi: 'Đèn đang sáng.',
            en: 'The light is on.'
          }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}のドア',
          answer: 'が',
          after: '{閉|し}まっています。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Cửa phòng họp đang đóng.',
            en: 'The meeting room door is closed.'
          }
        }
      ],
      explanation: {
        vi: 'Dùng để tả tình trạng hiện có của đồ vật: một thay đổi đã xảy ra từ trước và kết quả vẫn còn đến bây giờ. Câu không nói ai đã làm.\nCách ghép: đồ vật + が + nội động từ ở thể て + います. Nội động từ nói sự vật tự thay đổi, không có tân ngữ: {窓|まど}が {開|あ}きます. Ngoại động từ nói ai đó làm việc gì: {窓|まど}を {開|あ}けます.\n- Nội động từ hay dùng: {開|あ}きます (mở ra), {閉|し}まります (đóng lại), つきます (đèn sáng lên), {消|き}えます (đèn tắt), {壊|こわ}れます (hỏng), {割|わ}れます (vỡ).\nLưu ý:\n- {窓|まど}を {開|あ}けて います là ai đó đang mở cửa sổ, như [V-て います](n5-14: V-て います) chỉ việc đang làm. {窓|まど}が {開|あ}いて います là cửa sổ đang mở, cùng loại với [{結|けっ}{婚|こん}して います](n5-15: V-ています (state)).\n- Tả điều đang thấy trước mắt thì dùng [が](n5-14: N が V). Đồ vật là thứ đang được nói đến thì dùng は.',
        en: 'Use this to describe the present state of a thing: a change happened earlier and its result is still there now. The sentence does not say who did it.\nHow to make it: thing + が + intransitive verb in the て form + います. An intransitive verb says that something changes by itself, with no object: {窓|まど}が {開|あ}きます. A transitive verb says that someone does something: {窓|まど}を {開|あ}けます.\n- Common intransitive verbs: {開|あ}きます (to open), {閉|し}まります (to close), つきます (a light comes on), {消|き}えます (a light goes off), {壊|こわ}れます (to break, stop working), {割|わ}れます (to break into pieces, crack).\nNote:\n- {窓|まど}を {開|あ}けて います means someone is opening the window, like [V-て います](n5-14: V-て います) for an action in progress. {窓|まど}が {開|あ}いて います means the window is open, the same type as [{結|けっ}{婚|こん}して います](n5-15: V-ています (state)).\n- To describe what you see in front of you, use [が](n5-14: N が V). When the thing is what you are already talking about, use は.'
      },
      examples: [
        {
          ja: '{窓|まど}が{割|わ}れています。',
          meaning: {
            vi: 'Cửa sổ bị vỡ.',
            en: 'The window is broken.'
          }
        },
        {
          ja: '{電|でん}{気|き}がついています。',
          meaning: {
            vi: 'Đèn đang sáng.',
            en: 'The light is on.'
          }
        },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}のドアが{閉|し}まっています。',
          meaning: {
            vi: 'Cửa phòng họp đang đóng.',
            en: 'The meeting room door is closed.'
          }
        },
        {
          ja: 'このいすは{壊|こわ}れています。',
          meaning: {
            vi: 'Cái ghế này bị hỏng.',
            en: 'This chair is broken.'
          }
        }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}に{傘|かさ}を{忘|わす}れてしまいました。',
          meaning: {
            vi: 'Tôi để quên ô trên tàu điện mất rồi.',
            en: 'Oh no, I left my umbrella on the train.'
          }
        },
        {
          ja: 'レポートはもう{書|か}いてしまいました。',
          meaning: {
            vi: 'Tôi đã viết xong bản báo cáo rồi.',
            en: "I've already finished writing the report."
          }
        },
        {
          ja: 'あしたまでにこの{本|ほん}を{読|よ}んでしまいます。',
          meaning: {
            vi: 'Chậm nhất là ngày mai tôi sẽ đọc xong cuốn sách này.',
            en: "I'll finish reading this book by tomorrow."
          }
        }
      ],
      clozes: [
        {
          before: 'パスポートを{無|な}くして',
          answer: 'しまいました',
          after: '。',
          distractors: ['しまいます', 'しまいません', 'しまいましょう'],
          meaning: {
            vi: 'Tôi lỡ làm mất hộ chiếu rồi.',
            en: "I've lost my passport, unfortunately."
          }
        },
        {
          before: '{漢|かん}{字|じ}の{宿|しゅく}{題|だい}はもう',
          answer: 'やって',
          after: 'しまいました。',
          distractors: ['やりて', 'やった', 'やる'],
          meaning: {
            vi: 'Bài tập chữ Hán thì tôi đã làm xong hết rồi.',
            en: "I've already finished all my kanji homework."
          }
        },
        {
          before: '{昼|ひる}ごはんまでにレポートを{書|か}いて',
          answer: 'しまいます',
          after: '。',
          distractors: ['しまいました', 'います', 'あります'],
          meaning: {
            vi: 'Trước bữa trưa, tôi sẽ viết xong báo cáo.',
            en: "I'll finish writing the report by lunch."
          }
        }
      ],
      title: {
        vi: 'Xong hẳn, hoặc tiếc nuối',
        en: 'Completely done, or regret'
      },
      explanation: {
        vi: 'V-て しまいます có hai nghĩa:\n- Làm xong hẳn, làm hết. V-て しまいました là đã xong hẳn, V-て しまいます là sẽ làm xong hẳn, hay đi với [までに](n5-17: N までに V). [もう V ました](n5-7: もう V ました) chỉ nói đã làm rồi, còn mẫu này nhấn mạnh là xong hết, không còn gì.\n- Tiếc nuối, hoặc lỡ xảy ra ngoài ý muốn, giống "mất rồi", "lỡ". Nghĩa này thường dùng V-て しまいました.\nNghĩa nào thì nhìn vào việc được nói tới: làm bài tập là xong, đánh rơi ví là tiếc.\nKhi giải thích chuyện vừa xảy ra thì dùng V-て しまったんです ([んです](n4-26: Plain form ＋ んです)).',
        en: 'V-て しまいます has two meanings:\n- To finish something completely. V-て しまいました means it is completely done, and V-て しまいます means you will get it completely done, often with [までに](n5-17: N までに V). [もう V ました](n5-7: もう V ました) only says that you have already done it, while this pattern stresses that it is all finished, with nothing left.\n- Regret, or something that happened by accident, like "Oh no, I ..." or "I accidentally ..." in English. This meaning usually takes V-て しまいました.\nThe action itself tells you which meaning it is: doing homework is something you finish, and dropping your wallet is something you regret.\nTo explain what has just happened, use V-て しまったんです ([んです](n4-26: Plain form ＋ んです)).'
      },
      examples: [
        {
          ja: '{昼|ひる}ごはんまでにレポートを{書|か}いてしまいます。',
          meaning: {
            vi: 'Trước bữa trưa, tôi sẽ viết xong báo cáo.',
            en: "I'll finish writing the report by lunch."
          }
        },
        {
          ja: '{持|も}って{来|き}たワインはみんなで{飲|の}んでしまいました。',
          meaning: {
            vi: 'Chỗ rượu vang mang đến, mọi người uống hết rồi.',
            en: 'We all finished off the wine that had been brought.'
          }
        },
        {
          ja: '{漢|かん}{字|じ}の{宿|しゅく}{題|だい}はもうやってしまいました。',
          meaning: {
            vi: 'Bài tập chữ Hán thì tôi đã làm xong hết rồi.',
            en: "I've already finished all my kanji homework."
          }
        },
        {
          ja: '{電|でん}{車|しゃ}に{傘|かさ}を{忘|わす}れてしまいました。',
          meaning: {
            vi: 'Tôi để quên ô trên tàu điện mất rồi.',
            en: 'Oh no, I left my umbrella on the train.'
          }
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{忘|わす}れ{物|もの}を{取|と}りに{事|じ}{務|む}{所|しょ}に{行|い}きます。',
          meaning: {
            vi: 'Tôi đến văn phòng để lấy đồ bỏ quên.',
            en: "I'm going to the office to pick up something I left behind."
          }
        }
      ],
      clozes: [
        {
          before: 'すぐ{交|こう}{番|ばん}',
          answer: 'に',
          after: '{行|い}かないと。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Phải đến bốt cảnh sát ngay thôi.',
            en: 'I have to go to the police box right away.'
          }
        },
        {
          before: 'あした{友|とも}{達|だち}がうちに',
          answer: '{来|き}ます',
          after: '。',
          distractors: ['{行|い}きます', '{帰|かえ}ります', '{来|き}ました'],
          meaning: {
            vi: 'Ngày mai bạn tôi đến nhà tôi.',
            en: 'A friend is coming to my place tomorrow.'
          }
        },
        {
          before: '{今|こん}{晩|ばん}は{早|はや}く{家|うち}に',
          answer: '{帰|かえ}ります',
          after: '。',
          distractors: ['{行|い}きます', '{来|き}ます', '{入|はい}ります'],
          meaning: {
            vi: 'Tối nay tôi về nhà sớm.',
            en: "I'm going home early tonight."
          }
        }
      ],
      title: {
        vi: 'Đích đến với に',
        en: 'Destinations with に'
      },
      explanation: {
        vi: 'Với {行|い}きます, {来|き}ます, {帰|かえ}ります, có thể dùng に thay cho [trợ từ へ](n5-5: N へ {行|い}きます / {来|き}ます / {帰|かえ}ります) để chỉ nơi đến. Hai cách nói này có nghĩa gần giống nhau. Đừng nhầm với [に chỉ mục đích](n5-13: Place へ V / N に {行|い}きます) ({買|か}い{物|もの}に {行|い}きます: đi mua sắm).',
        en: 'With {行|い}きます, {来|き}ます and {帰|かえ}ります, you can use に instead of [the particle へ](n5-5: N へ {行|い}きます / {来|き}ます / {帰|かえ}ります) to mark the destination. The two mean almost the same. Do not confuse it with [the に of purpose](n5-13: Place へ V / N に {行|い}きます) ({買|か}い{物|もの}に {行|い}きます: to go shopping).'
      },
      examples: [
        {
          ja: '{来|らい}{月|げつ}、{国|くに}に{帰|かえ}ります。',
          meaning: {
            vi: 'Tháng sau tôi về nước.',
            en: "I'm going back to my home country next month."
          }
        },
        {
          ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}が{日|に}{本|ほん}に{来|き}ます。',
          meaning: {
            vi: 'Tuần sau bạn tôi đến Nhật.',
            en: 'A friend of mine is coming to Japan next week.'
          }
        },
        {
          ja: '{財|さい}{布|ふ}を{落|お}としてしまったんです。',
          meaning: {
            vi: 'Tôi đánh rơi ví mất rồi.',
            en: "I've lost my wallet."
          },

          dialogueGroup: 'qa-3-29',
          speaker: {
            name: 'トム',
            gender: 'male'
          }
        },
        {
          ja: 'すぐ{交|こう}{番|ばん}に{行|い}かないと。',
          meaning: {
            vi: 'Phải đến bốt cảnh sát ngay thôi.',
            en: 'You have to go to the police box right away.'
          },

          dialogueGroup: 'qa-3-29',
          speaker: {
            name: 'ユキ',
            gender: 'female'
          }
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      flashcardSentences: [
        {
          ja: 'それは{大|たい}{変|へん}ですね。',
          meaning: {
            vi: 'Thế thì gay quá nhỉ. (đáp lại câu "Tôi đánh rơi ví rồi.")',
            en: 'Oh no, that\'s terrible. (in reply to "I\'ve lost my wallet.")'
          }
        },
        {
          ja: 'その{映|えい}{画|が}は{私|わたし}も{見|み}ました。',
          meaning: {
            vi: 'Phim đó tôi cũng xem rồi. (đáp lại câu "Hôm qua tôi xem phim Nhật.")',
            en: 'I saw that movie too. (in reply to "I saw a Japanese movie yesterday.")'
          }
        },
        {
          ja: 'はい、そうします。',
          meaning: {
            vi: 'Vâng, tôi sẽ làm vậy. (đáp lại câu "Anh/Chị về sớm nghỉ đi.")',
            en: 'Yes, I\'ll do that. (in reply to "You should go home early and rest.")'
          }
        }
      ],
      clozes: [
        {
          before: '「{財|さい}{布|ふ}を{落|お}としてしまったんです。」「',
          answer: 'それ',
          after: 'は{大|たい}{変|へん}ですね。」',
          distractors: ['その', 'そう', 'あれ'],
          meaning: {
            vi: 'Tôi đánh rơi ví mất rồi. - Thế thì gay quá nhỉ.',
            en: "I've lost my wallet. - Oh no, that's terrible."
          }
        },
        {
          before: '「{駅|えき}{員|いん}に{言|い}ってください。」「はい、',
          answer: 'そう',
          after: 'します。」',
          distractors: ['それ', 'その', 'ああ'],
          meaning: {
            vi: 'Anh/Chị nói với nhân viên nhà ga đi. - Vâng, tôi sẽ làm vậy.',
            en: "Please tell the station attendant. - Yes, I'll do that."
          }
        },
        {
          before: '「{駅|えき}の{前|まえ}に{新|あたら}しいパン{屋|や}ができましたよ。」「ああ、',
          answer: 'その',
          after: '{店|みせ}へはもう{行|い}きました。」',
          distractors: ['それ', 'そう', 'この'],
          meaning: {
            vi: 'Trước ga mới mở một tiệm bánh mì đấy. - À, tiệm đó tôi đến rồi.',
            en: "A new bakery has opened in front of the station. - Oh, I've already been to that place."
          }
        }
      ],
      title: {
        vi: 'Nhắc lại điều vừa nói',
        en: 'Referring to what was just said'
      },
      explanation: {
        vi: 'Bạn đã biết [それ](n5-2: これ / それ / あれ は N です) và [その](n5-2: この / その / あの N) dùng để chỉ vật ở gần người nghe. Ở đây chúng chỉ điều vừa được nói tới, không cần nhìn thấy.\n- それ: cả điều người kia vừa nói (それは {大|たい}{変|へん}ですね).\n- その + danh từ: người, vật vừa được nhắc tới.\n- そう: thay cho việc vừa được nói tới. そう します là "tôi sẽ làm vậy", dùng để nhận lời khuyên, lời đề nghị.\nTrong văn viết, その chỉ điều đã nói ở câu trước.',
        en: 'You know that [それ](n5-2: これ / それ / あれ は N です) and [その](n5-2: この / その / あの N) point to things near the listener. Here they point to what was just mentioned, and you do not need to see it.\n- それ: everything the other person just said (それは {大|たい}{変|へん}ですね).\n- その + noun: the person or thing just mentioned.\n- そう: stands for the action just mentioned. そう します means "I\'ll do that", and it is used to accept advice or a suggestion.\nIn writing, その refers to something in the sentence before.'
      },
      examples: [
        {
          ja: '{先|せん}{週|しゅう}、{友|とも}{達|だち}に{会|あ}いました。その{友|とも}{達|だち}は{来|らい}{月|げつ}、イギリスへ{行|い}きます。',
          meaning: {
            vi: 'Tuần trước tôi gặp một người bạn. Người bạn đó tháng sau sẽ đi Anh.',
            en: 'Last week I met a friend. That friend is going to the UK next month.'
          }
        },
        {
          ja: 'パスポートを{無|な}くしてしまったんです。',
          meaning: {
            vi: 'Tôi làm mất hộ chiếu rồi.',
            en: "I've lost my passport."
          },

          dialogueGroup: 'qa-1-29',
          speaker: {
            name: 'マリア',
            gender: 'female'
          }
        },
        {
          ja: 'それは{大|たい}{変|へん}ですね。',
          meaning: {
            vi: 'Thế thì gay quá nhỉ.',
            en: "Oh no, that's terrible."
          },

          dialogueGroup: 'qa-1-29',
          speaker: {
            name: '山田',
            gender: 'male'
          }
        },
        {
          ja: '{熱|ねつ}がありますね。{早|はや}く{帰|かえ}って、{休|やす}んでください。',
          meaning: {
            vi: 'Anh bị sốt rồi. Anh về sớm nghỉ đi.',
            en: 'You have a fever. Please go home early and rest.'
          },

          dialogueGroup: 'qa-0-29',
          speaker: {
            name: '佐藤',
            gender: 'female'
          }
        },
        {
          ja: 'ええ、そうします。',
          meaning: {
            vi: 'Vâng, tôi sẽ làm vậy.',
            en: "Yes, I'll do that."
          },
          dialogueGroup: 'qa-0-29',
          speaker: {
            name: 'ミラー',
            gender: 'male'
          }
        },
        {
          ja: '{駅|えき}の{前|まえ}に{新|あたら}しいパン{屋|や}ができましたよ。',
          meaning: {
            vi: 'Trước ga mới mở một tiệm bánh mì đấy.',
            en: 'A new bakery has opened in front of the station.'
          },

          dialogueGroup: 'qa-2-29',
          speaker: {
            name: '林',
            gender: 'female'
          }
        },
        {
          ja: 'ああ、その{店|みせ}へはもう{行|い}きました。',
          meaning: {
            vi: 'À, tiệm đó tôi đến rồi.',
            en: "Oh, I've already been to that place."
          },

          dialogueGroup: 'qa-2-29',
          speaker: {
            name: '小川',
            gender: 'male'
          }
        }
      ]
    },
    {
      pattern: 'ありました',
      flashcardSentences: [
        {
          ja: 'あ、{眼鏡|めがね}、ありました。',
          meaning: {
            vi: 'À, kính đây rồi.',
            en: 'Oh, here are my glasses.'
          }
        },
        {
          ja: '{猫|ねこ}、いましたよ。',
          meaning: {
            vi: 'Tìm thấy con mèo rồi đấy.',
            en: 'I found the cat.'
          }
        }
      ],
      clozes: [
        {
          before: 'かばん、',
          answer: 'ありました',
          after: 'よ。',
          distractors: ['いました', 'ありません', 'あります'],
          meaning: {
            vi: 'Tìm thấy cái cặp rồi đấy.',
            en: 'I found the bag.'
          }
        },
        {
          before: '「{財|さい}{布|ふ}はありましたか？」「いいえ、',
          answer: 'ありませんでした',
          after: '。」',
          distractors: ['ありました', 'いませんでした', 'あります'],
          meaning: {
            vi: 'Có tìm thấy ví không? - Không, tôi không tìm thấy.',
            en: "Did you find your wallet? - No, I didn't find it."
          }
        },
        {
          before: '「ミラーさんは？」「あ、あそこに',
          answer: 'いました',
          after: '。」',
          distractors: ['ありました', 'いましょう', 'いません'],
          meaning: {
            vi: 'Anh Miller đâu rồi? - À, thấy rồi, anh ấy ở đằng kia.',
            en: "Where's Mr. Miller? - Oh, there he is, over there."
          }
        }
      ],
      title: {
        vi: 'Tìm thấy rồi',
        en: 'Found it'
      },
      explanation: {
        vi: 'Ngoài nghĩa "đã có" (きのう {会|かい}{議|ぎ}が ありました: hôm qua có cuộc họp), ありました còn dùng khi vừa tìm thấy thứ đang tìm. Khác với [あります](n5-10: N が あります / います) chỉ nói là có. Tìm thấy người hay con vật thì dùng いました.',
        en: 'Besides "there was" (きのう {会|かい}{議|ぎ}が ありました: there was a meeting yesterday), ありました is also used when you have just found what you were looking for. It is different from [あります](n5-10: N が あります / います), which only says that something is there. When you find a person or an animal, use いました.'
      },
      examples: [
        {
          ja: 'かばん、ありましたよ。',
          meaning: {
            vi: 'Tìm thấy cái cặp rồi đấy.',
            en: 'I found the bag.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi "tìm thấy chưa" là ありましたか. Không tìm thấy thì nói いいえ、ありませんでした.',
          en: 'To ask "Did you find it?", say ありましたか. If you did not find it, say いいえ、ありませんでした.'
        },
        examples: [
          {
            ja: '{鍵|かぎ}はありましたか？',
            meaning: {
              vi: 'Tìm thấy chìa khóa chưa?',
              en: 'Did you find the key?'
            },

            dialogueGroup: 'qa-4-29',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、ポケットの{中|なか}にありました。',
            meaning: {
              vi: 'Rồi, nó ở trong túi áo.',
              en: 'Yes, it was in my pocket.'
            },

            dialogueGroup: 'qa-4-29',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'どこかで / どこかに',
      flashcardSentences: [
        {
          ja: 'どこかで{会|あ}ったことがありますね。',
          meaning: {
            vi: 'Chúng ta từng gặp nhau ở đâu đó rồi nhỉ.',
            en: "We've met somewhere before, haven't we?"
          }
        },
        {
          ja: '{鍵|かぎ}をどこかに{置|お}いてしまいました。',
          meaning: {
            vi: 'Tôi để chìa khóa ở đâu đó mất rồi.',
            en: "I've left my key somewhere."
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どこかで',
          after: '{財|さい}{布|ふ}を{落|お}としてしまいました。',
          distractors: ['どこか', 'どこでも', 'どこで'],
          meaning: {
            vi: 'Tôi đánh rơi ví ở đâu đó mất rồi.',
            en: "I've dropped my wallet somewhere."
          }
        },
        {
          before: '',
          answer: 'どこかに',
          after: '{電|でん}{話|わ}がありますか？',
          distractors: ['どこかで', 'どこにも', 'どこでも'],
          meaning: {
            vi: 'Có chỗ nào có điện thoại không?',
            en: 'Is there a phone somewhere?'
          }
        },
        {
          before: 'どこか',
          answer: 'で',
          after: '{休|やす}みましょう。',
          distractors: ['に', 'を', 'が'],
          meaning: {
            vi: 'Chúng ta nghỉ ở đâu đó đi.',
            en: "Let's take a rest somewhere."
          }
        }
      ],
      title: {
        vi: 'Ở đâu đó',
        en: 'Somewhere'
      },
      explanation: {
        vi: 'Bạn đã biết là sau [どこか và {何|なに}か](n5-13: どこか / {何|なに}か) có thể bỏ へ và を. で và に thì tùy nghĩa:\n- どこかで: nơi một việc xảy ra (đánh rơi, gặp, nghỉ). Phải giữ で.\n- どこかに đi với động từ đi lại ({行|い}きます, {来|き}ます, {帰|かえ}ります): に chỉ nơi đến, bỏ được, như bỏ へ (どこかに {行|い}きます → どこか {行|い}きます).\n- どこかに đi với động từ khác (あります, {置|お}きます, {忘|わす}れます, ...): に chỉ nơi có vật, nơi để vật. Phải giữ に.\nCách nhận nhanh: に nào thay được bằng へ thì bỏ được.',
        en: 'You know that へ and を can be left out after [どこか and {何|なに}か](n5-13: どこか / {何|なに}か). With で and に, it depends on the meaning:\n- どこかで: the place where something happens (dropping something, meeting, resting). で must stay.\n- どこかに with a verb of going ({行|い}きます, {来|き}ます, {帰|かえ}ります): に marks the destination and can be left out, like へ (どこかに {行|い}きます → どこか {行|い}きます).\n- どこかに with other verbs (あります, {置|お}きます, {忘|わす}れます, ...): に marks where something is or where it is put. に must stay.\nA quick check: a に that can be replaced with へ can be left out.'
      },
      examples: [
        {
          ja: 'どこかで{財|さい}{布|ふ}を{落|お}としてしまいました。',
          meaning: {
            vi: 'Tôi đánh rơi ví ở đâu đó mất rồi.',
            en: "I've dropped my wallet somewhere."
          }
        },
        {
          ja: '{鍵|かぎ}をどこかに{置|お}いてしまいました。',
          meaning: {
            vi: 'Tôi để chìa khóa ở đâu đó mất rồi.',
            en: "I've left my key somewhere."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どこかに{電|でん}{話|わ}がありますか？',
            meaning: {
              vi: 'Có chỗ nào có điện thoại không?',
              en: 'Is there a phone somewhere?'
            },

            dialogueGroup: 'qa-5-29',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、{駅|えき}の{中|なか}にありますよ。',
            meaning: {
              vi: 'Có, trong ga có đấy.',
              en: "Yes, there's one inside the station."
            },

            dialogueGroup: 'qa-5-29',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          }
        ]
      }
    }
  ]
};
