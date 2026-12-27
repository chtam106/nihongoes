import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 41 (あげる/くれる/もらう, ～てあげる/もらう/くれる). */
export const n4Lesson41: Lesson<Bilingual> = {
  id: 'lesson-41',
  number: 41,
  title: {
    vi: 'Thầy đã sửa giúp bài cho tôi',
    en: 'My teacher corrected my composition for me'
  },
  focus: {
    vi: 'Diễn tả cho/nhận với あげる/くれる/もらう và ～てあげる/もらう/くれる, gồm kính ngữ ください và khiêm nhường いただき.',
    en: 'Talk about giving and receiving with あげる/くれる/もらう and ～てあげる/もらう/くれる, including the respectful ください and the humble いただき.'
  },
  vocab: [
    {
      word: 'いただきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhận (khiêm nhường của もらいます)',
        en: 'to receive (humble form of もらいます)'
      }
    },
    {
      word: 'くださいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho (kính ngữ của くれます)',
        en: 'to give (to me; respectful form of くれます)'
      }
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho (người dưới, động vật, thực vật)',
        en: 'to give (to someone younger or lower in rank, animals, plants)'
      }
    },
    {
      word: '{上|あ}げます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tăng; cho (chiều ra)',
        en: 'to raise; to give (to someone else)'
      }
    },
    {
      word: '{下|さ}げます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hạ, giảm (giá, nhiệt độ)',
        en: 'to lower, to reduce (a price, the temperature)'
      }
    },
    {
      word: '{親|しん}{切|せつ}にします',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'đối xử tử tế',
        en: 'to be kind (to someone)'
      }
    },
    {
      word: 'かわいい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'dễ thương',
        en: 'cute'
      }
    },
    {
      word: '{珍|めずら}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'hiếm',
        en: 'rare'
      }
    },
    {
      word: 'お{祝|いわ}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'chúc mừng, quà mừng',
        en: 'congratulations, congratulatory gift'
      }
    },
    {
      word: 'お{年|とし}{玉|だま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền mừng tuổi',
        en: "New Year's gift money"
      }
    },
    {
      word: 'お{見|み}{舞|ま}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'thăm hỏi, quà thăm hỏi',
        en: 'visit to a sick person, get-well gift'
      }
    },
    {
      word: '{興|きょう}{味|み}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hứng thú (～があります: có quan tâm đến)',
        en: 'interest (～があります: to be interested in)'
      }
    },
    {
      word: '{情|じょう}{報|ほう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thông tin',
        en: 'information'
      }
    },
    {
      word: '{文|ぶん}{法|ぽう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngữ pháp',
        en: 'grammar'
      }
    },
    {
      word: '{発|はつ}{音|おん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'phát âm',
        en: 'pronunciation'
      }
    },
    {
      word: '{猿|さる}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con khỉ',
        en: 'monkey'
      }
    },
    {
      word: 'えさ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thức ăn (cho vật)',
        en: 'food (for animals)'
      }
    },
    {
      word: 'おもちゃ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ chơi',
        en: 'toy'
      }
    },
    {
      word: '{絵|え}{本|ほん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sách tranh',
        en: 'picture book'
      }
    },
    {
      word: '{絵|え}はがき',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bưu thiếp tranh, bưu thiếp ảnh',
        en: 'picture postcard'
      }
    },
    {
      word: 'ドライバー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'driver - tua vít',
        en: 'screwdriver'
      }
    },
    {
      word: 'ハンカチ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'handkerchief - khăn tay',
        en: 'handkerchief'
      }
    },
    {
      word: '{靴|くつ}{下|した}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tất, vớ',
        en: 'socks'
      }
    },
    {
      word: '{手|て}{袋|ぶくろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'găng tay',
        en: 'gloves'
      }
    },
    {
      word: '{幼|よう}{稚|ち}{園|えん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường mầm non',
        en: 'kindergarten, preschool'
      }
    },
    {
      word: '{暖|だん}{房|ぼう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'máy sưởi, điều hòa chiều nóng',
        en: 'heater, heating'
      }
    },
    {
      word: '{冷|れい}{房|ぼう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'máy lạnh, điều hòa chiều lạnh',
        en: 'air conditioner, cooling'
      }
    },
    {
      word: '{温|おん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhiệt độ',
        en: 'temperature'
      }
    },
    {
      word: '{一|ひと}{言|こと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đôi lời',
        en: 'a few words'
      }
    },
    {
      word: '～ずつ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'từng ~',
        en: '~ each, ~ at a time'
      }
    },
    {
      word: '{二|ふた}{人|り}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cặp đôi, hai người',
        en: 'couple, two people'
      }
    },
    {
      word: 'お{宅|たく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà (kính ngữ của うち/いえ)',
        en: 'home (respectful form of うち/いえ)'
      }
    },
    {
      word: '{昔|むかし}{話|ばなし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'truyện cổ tích',
        en: 'folktale'
      }
    },
    {
      word: '{助|たす}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giúp, giúp đỡ',
        en: 'to help'
      }
    },
    {
      word: 'いじめます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bắt nạt',
        en: 'to bully, to pick on'
      }
    },
    {
      word: '{亀|かめ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con rùa',
        en: 'turtle'
      }
    },
    {
      word: 'お{姫|ひめ}{様|さま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nàng công chúa',
        en: 'princess'
      }
    },
    {
      word: '{暮|く}らします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sống (nói về cách sống: sống một mình, sống vui vẻ)',
        en: 'to live (about how you live: live alone, live happily)'
      }
    },
    {
      word: '{陸|りく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đất liền',
        en: 'land (not the sea)'
      }
    },
    {
      word: '{煙|けむり}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'khói',
        en: 'smoke'
      }
    },
    {
      word: '{真|ま}っ{白|しろ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'trắng toát',
        en: 'pure white'
      }
    },
    {
      word: '{中|なか}{身|み}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nội dung bên trong',
        en: 'contents, what is inside'
      }
    }
  ],
  phrases: [
    {
      word: '{結|けっ}{婚|こん} おめでとう ございます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chúc mừng đám cưới.',
        en: 'Congratulations on your marriage.'
      }
    },
    {
      word: 'どうぞ お{幸|しあわ}せに。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chúc hai người hạnh phúc.',
        en: 'I wish you both every happiness.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson41-wedding',
      title: {
        vi: 'Chúc mừng đám cưới',
        en: 'A wedding celebration'
      },
      speakers: [
        {
          id: 'host',
          name: '司会',
          gender: 'female'
        },
        {
          id: 'guests',
          name: '皆',
          gender: 'male'
        },
        {
          id: 'suzuki',
          name: '鈴木',
          gender: 'male'
        },
        {
          id: 'izumi',
          name: 'イズミ',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'host',
          ja: 'ワットさん、イズミさん、{結|けっ}{婚|こん} おめでとう ございます。では {乾|かん}{杯|ぱい}！',
          meaning: {
            vi: 'Anh Watt, chị Izumi, chúc mừng đám cưới. Nào nâng ly!',
            en: 'Mr. Watt, Izumi, congratulations on your marriage. Cheers!'
          }
        },
        {
          speakerId: 'guests',
          ja: '{乾|かん}{杯|ぱい}！',
          meaning: {
            vi: 'Nào nâng ly!',
            en: 'Cheers!'
          }
        },
        {
          speakerId: 'host',
          ja: '{続|つづ}いて、ゲストの {方|かた}から {一|ひと}{言|こと} お{願|ねが}い します。',
          meaning: {
            vi: 'Tiếp theo xin mời các vị khách phát biểu đôi lời chúc mừng.',
            en: 'Next, we would like to ask our guests to say a few words.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{去|きょ}{年|ねん}の {夏|なつ}、ワット{先|せん}{生|せい}に {英|えい}{語|ご}を {教|おし}えて いただきました。{授|じゅ}{業|ぎょう}は とても {楽|たの}しく、{実|じつ}は イズミさんも {同|おな}じ クラス だったんです。',
          meaning: {
            vi: 'Hè năm ngoái tôi được thầy Watt dạy tiếng Anh. Giờ học rất vui. Mà chị Izumi cũng cùng lớp.',
            en: 'Last summer, Professor Watt taught me English. The classes were a lot of fun, and actually, Izumi was in the same class.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{先|せん}{生|せい}は {整|せい}{理|り}の {本|ほん}も くださいました。{研|けん}{究|きゅう}{室|しつ}は いつも きれいですから、きっと お{宅|たく}も {素|す}{敵|てき} だと {思|おも}います。',
          meaning: {
            vi: 'Thầy còn tặng tôi cuốn sách về sắp xếp. Phòng nghiên cứu lúc nào cũng sạch sẽ, chắc nhà hai người cũng tuyệt lắm.',
            en: "He also gave me his book on organizing. His office is always clean, so I'm sure your home is wonderful too."
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'どうぞ お{幸|しあわ}せに。',
          meaning: {
            vi: 'Xin chúc hai người hạnh phúc.',
            en: 'I wish you both every happiness.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N を あげます / N を くれます / N を もらいます',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}に {辞|じ}{書|しょ}を いただきました。',
          meaning: {
            vi: 'Tôi đã được thầy tặng một cuốn từ điển. (khiêm nhường)',
            en: 'I received a dictionary from my teacher. (humble)'
          }
        },
        {
          ja: '{先|せん}{生|せい}が {私|わたし}に {本|ほん}を くださいました。',
          meaning: {
            vi: 'Thầy giáo đã cho tôi một cuốn sách. (kính ngữ)',
            en: 'My teacher gave me a book. (respectful)'
          }
        },
        {
          ja: '{毎|まい}{朝|あさ} {犬|いぬ}に えさを やります。',
          meaning: {
            vi: 'Sáng nào tôi cũng cho chó ăn.',
            en: 'I feed the dog every morning.'
          }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}が {私|わたし}に お{土|み}{産|やげ}を ',
          answer: 'くださいました',
          after: '。',
          distractors: ['いただきました', 'さしあげました', 'くれさいました'],
          meaning: {
            vi: 'Giám đốc đã cho tôi quà lưu niệm. (kính ngữ)',
            en: 'The company president gave me a souvenir. (respectful)'
          }
        },
        {
          before: '{私|わたし}は {先|せん}{生|せい}に {本|ほん}を ',
          answer: 'いただきました',
          after: '。',
          distractors: ['くださいました', 'さしあげました', 'やりました'],
          meaning: {
            vi: 'Tôi đã được thầy giáo tặng sách. (khiêm nhường)',
            en: 'I received a book from my teacher. (humble)'
          }
        },
        {
          before: '{毎|まい}{朝|あさ} {犬|いぬ}に えさを ',
          answer: 'やります',
          after: '。',
          distractors: ['くれます', 'くださいます', 'いただきます'],
          meaning: {
            vi: 'Sáng nào tôi cũng cho chó ăn. (cho con vật)',
            en: 'I feed the dog every morning. (giving to an animal)'
          }
        }
      ],
      title: {
        vi: 'Cho và nhận đồ vật',
        en: 'Giving and receiving things'
      },
      explanation: {
        vi: 'あげる: tôi/bạn cho người khác. くれる: ai đó cho tôi/chúng ta. もらう: tôi nhận từ ai. Kính ngữ: くださいます. Khiêm nhường: いただきます.',
        en: 'あげる: I or you give something to someone else. くれる: someone gives something to me or us. もらう: I receive something from someone. Respectful form of くれます: くださいます. Humble form of もらいます: いただきます.'
      },
      examples: [
        {
          ja: '{田|た}{中|なか}さんが {私|わたし}に {皿|さら}を くれました。',
          meaning: {
            vi: 'Anh Tanaka tặng tôi cái đĩa.',
            en: 'Mr. Tanaka gave me a plate.'
          }
        },
        {
          ja: '{社|しゃ}{長|ちょう}が {私|わたし}に お{土|み}{産|やげ}を くださいました。',
          meaning: {
            vi: 'Giám đốc tặng tôi quà.',
            en: 'The company president gave me a souvenir.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Dùng やります khi cho trẻ em, động vật, thực vật - trung tính hơn あげます.',
          en: 'Use やります when you give something to children, animals or plants. It is more neutral than あげます.'
        },
        examples: [
          {
            ja: 'お{母|かあ}さん、サルに お{菓|か}{子|し}を あげても いい？',
            meaning: {
              vi: 'Mẹ ơi, con cho khỉ ăn kẹo được không?',
              en: 'Mom, can I give the monkey some candy?'
            },

            dialogueGroup: 'qa-41-1-1',
            speaker: {
              name: '子ども',
              gender: 'male'
            }
          },
          {
            ja: '……だめよ。「サルに {食|た}べ{物|もの}を やらないで ください」と {書|か}いて あるでしょう。',
            meaning: {
              vi: '...Không được. Có ghi "Xin đừng cho khỉ ăn" kia kìa.',
              en: '...No, you can\'t. See, it says "Please do not feed the monkeys."'
            },

            dialogueGroup: 'qa-41-1-1',
            speaker: {
              name: '母',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: '～て あげます / ～て もらいます / ～て くれます',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が {傘|かさ}を {貸|か}して くれました。',
          meaning: {
            vi: 'Bạn tôi đã cho tôi mượn ô. (bạn là chủ ngữ, làm giúp tôi)',
            en: 'My friend lent me an umbrella. (the friend is the subject and does me a favor)'
          }
        },
        {
          ja: '{先|せん}{生|せい}に {作|さく}{文|ぶん}を {直|なお}して いただきました。',
          meaning: {
            vi: 'Tôi đã được thầy sửa bài văn cho. (khiêm nhường)',
            en: 'I had my composition corrected by my teacher. (humble)'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}が {駅|えき}まで {送|おく}って くださいました。',
          meaning: {
            vi: 'Trưởng phòng đã đưa tôi ra ga. (kính ngữ)',
            en: 'The department manager took me to the station. (respectful)'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {先|せん}{生|せい}に {作|さく}{文|ぶん}を {直|なお}して ',
          answer: 'いただきました',
          after: '。',
          distractors: ['くださいました', 'さしあげました', 'くれました'],
          meaning: {
            vi: 'Tôi được thầy giáo sửa giúp bài văn. (khiêm nhường)',
            en: 'I had my composition corrected by my teacher. (humble)'
          }
        },
        {
          before: '{課|か}{長|ちょう}が {車|くるま}を {直|なお}して ',
          answer: 'くださいました',
          after: '。',
          distractors: ['いただきました', 'さしあげました', 'やりました'],
          meaning: {
            vi: 'Trưởng ban đã sửa xe giúp tôi. (kính ngữ)',
            en: 'The section chief fixed my car for me. (respectful)'
          }
        },
        {
          before: '{息|むす}{子|こ}に {紙|かみ}の {飛|ひ}{行|こう}{機|き}を {作|つく}って ',
          answer: 'やりました',
          after: '。',
          distractors: ['くださいました', 'いただきました', 'くれました'],
          meaning: {
            vi: 'Tôi đã làm máy bay giấy cho con trai. (cho người dưới)',
            en: 'I made a paper airplane for my son. (for someone younger)'
          }
        }
      ],
      title: {
        vi: 'Cho và nhận hành vi',
        en: 'Giving and receiving favors'
      },
      explanation: {
        vi: 'Thể て + あげる / もらう / くれる biến một hành động thành việc giúp, cùng hướng với động từ cho nhận đồ vật.\n- あげる: tôi làm giúp người khác.\n- もらう: tôi được người khác làm cho (người làm đi với に).\n- くれる: người khác làm cho tôi (người làm đi với が).\nVí dụ: {部|ぶ}{長|ちょう}が {報|ほう}{告|こく}{書|しょ}を {直|なお}して くれました = {部|ぶ}{長|ちょう}に {報|ほう}{告|こく}{書|しょ}を {直|なお}して もらいました (trưởng phòng đã sửa báo cáo giúp tôi).',
        en: 'て form + あげる / もらう / くれる turns an action into a favor. The direction is the same as when you give and receive things.\n- あげる: I do something for someone else.\n- もらう: I have someone do something for me (the person who does it takes に).\n- くれる: someone does something for me (the person who does it takes が).\nFor example: {部|ぶ}{長|ちょう}が {報|ほう}{告|こく}{書|しょ}を {直|なお}して くれました = {部|ぶ}{長|ちょう}に {報|ほう}{告|こく}{書|しょ}を {直|なお}して もらいました (the department manager corrected my report for me).'
      },

      examples: [
        {
          ja: '{課|か}{長|ちょう}が {車|くるま}を {直|なお}して くれました。',
          meaning: {
            vi: 'Trưởng phòng sửa xe cho tôi.',
            en: 'The section chief fixed my car for me.'
          }
        },
        {
          ja: '{妻|つま}が {茶|さ}{道|どう}を {教|おし}えて くれました。',
          meaning: {
            vi: 'Vợ tôi dạy trà đạo cho tôi.',
            en: 'My wife taught me the tea ceremony.'
          }
        },
        {
          ja: '{息|むす}{子|こ}に {紙|かみ}の {飛|ひ}{行|こう}{機|き}を {作|つく}って あげました。',
          meaning: {
            vi: 'Tôi làm máy bay giấy cho con trai.',
            en: 'I made a paper airplane for my son.'
          }
        }
      ]
    },
    {
      pattern: '～て ください / ～ていただけませんか',
      flashcardSentences: [
        {
          ja: 'すみません、{写|しゃ}{真|しん}を {撮|と}って いただけませんか。',
          meaning: {
            vi: 'Xin lỗi, anh có thể chụp giúp tôi một tấm ảnh được không? (nhờ rất lịch sự)',
            en: 'Excuse me, could you please take a picture for me? (a very polite request)'
          }
        }
      ],
      clozes: [
        {
          before:
            'すみませんが、{新|あたら}しい コピー{機|き}の {使|つか}い{方|かた}を {教|おし}えて ',
          answer: 'くださいませんか',
          after: '。',
          distractors: ['くださいましたか', 'いただきませんか', 'さしあげませんか'],
          meaning: {
            vi: 'Xin lỗi, anh/chị chỉ giúp tôi cách dùng máy photocopy mới được không ạ?',
            en: 'Excuse me, could you please show me how to use the new copier?'
          }
        },
        {
          before: '{先|せん}{生|せい}、レポートを ',
          answer: '{見|み}て',
          after: ' くださいませんか。',
          distractors: ['{見|み}って', '{見|み}る', '{見|み}た'],
          meaning: {
            vi: 'Thưa thầy, thầy xem giúp em bài báo cáo được không ạ?',
            en: 'Professor, could you please take a look at my report?'
          }
        },
        {
          before: '{駅|えき}までの {道|みち}を {教|おし}えて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'くださいましたか', 'もらいましたか'],
          meaning: {
            vi: 'Anh/chị chỉ giúp tôi đường đến ga được không ạ?',
            en: 'Could you please tell me the way to the station?'
          }
        }
      ],
      title: {
        vi: 'Nhờ vả kính ngữ (てください)',
        en: 'Making polite requests (てください)'
      },
      explanation: {
        vi: '～て ください là lời nhờ hoặc chỉ dẫn thông thường. Khi nhờ người trên, nên dùng ～て いただけませんか cho lịch sự hơn.',
        en: '～て ください is an ordinary request or instruction. When you ask someone above you, use ～て いただけませんか, which is more polite.'
      },
      examples: [
        {
          ja: '{新|あたら}しい コピー{機|き}の {使|つか}い{方|かた}を {教|おし}えて ください。',
          meaning: {
            vi: 'Anh/chị chỉ cho tôi cách dùng máy photocopy mới được không?',
            en: 'Please show me how to use the new copier.'
          }
        }
      ]
    },
    {
      pattern: 'N に V-て あげます (commemorative)',
      flashcardSentences: [
        {
          ja: '{誕|たん}{生|じょう}{日|び}の お{祝|いわ}いに {時|と}{計|けい}を もらいました。',
          meaning: {
            vi: 'Tôi được tặng đồng hồ nhân dịp sinh nhật.',
            en: 'I got a watch as a birthday present.'
          }
        }
      ],
      clozes: [
        {
          before: '{田|た}{中|なか}さんが {結|けっ}{婚|こん}の お{祝|いわ}い',
          answer: 'に',
          after: ' この {皿|さら}を くださいました。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Anh Tanaka đã tặng tôi cái đĩa này làm quà mừng cưới.',
            en: 'Mr. Tanaka gave me this plate as a wedding present.'
          }
        },
        {
          before: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}の お{土|み}{産|やげ}',
          answer: 'に',
          after: ' チョコレートを {買|か}いました。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Tôi đã mua sô cô la làm quà chuyến đi Hokkaido.',
            en: 'I bought chocolate as a souvenir of my trip to Hokkaido.'
          }
        },
        {
          before: '{父|ちち}の {誕|たん}{生|じょう}{日|び}の プレゼント',
          answer: 'に',
          after: ' ネクタイを あげました。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Tôi đã tặng bố cà vạt làm quà sinh nhật.',
            en: 'I gave my father a tie as a birthday present.'
          }
        }
      ],
      title: {
        vi: 'Làm quà kỷ niệm (に...てあげる)',
        en: 'Giving something as a gift (に...てあげる)'
      },
      explanation: {
        vi: 'N に nói việc làm giúp hay vật tặng đó là quà gì, nhân dịp gì (quà mừng, quà lưu niệm...).',
        en: 'N に tells what kind of gift the thing or the favor is, or what occasion it is for (a congratulatory gift, a souvenir, ...).'
      },
      examples: [
        {
          ja: '{田|た}{中|なか}さんが {結|けっ}{婚|こん}の お{祝|いわ}いに この {皿|さら}を くださいました。',
          meaning: {
            vi: 'Anh Tanaka tặng tôi cái đĩa này làm quà cưới.',
            en: 'Mr. Tanaka gave me this plate as a wedding present.'
          }
        }
      ]
    }
  ]
};
