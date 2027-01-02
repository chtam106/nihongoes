import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 41 (いただきます/くださいます/やります, 〜て いただきます/くださいます/やります, 〜て くださいませんか, N に). */
export const n4Lesson41: Lesson<Bilingual> = {
  id: 'lesson-41',
  number: 41,
  title: {
    vi: 'Thầy đã sửa giúp bài cho tôi',
    en: 'My teacher corrected my composition for me'
  },
  focus: {
    vi: 'Nói về cho và nhận với người trên, người dưới bằng いただきます, くださいます, やります, nhờ vả với 〜て くださいませんか, và nói "để làm quà" với N に.',
    en: 'Talk about giving to and receiving from people above or below you with いただきます, くださいます, やります, make requests with 〜て くださいませんか, and say "as a gift" with N に.'
  },
  vocab: [
    {
      word: 'いただきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhận (khiêm nhường ngữ của もらいます)',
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
        vi: 'tăng, nâng (nhiệt độ, giá, ...)',
        en: 'to raise (the temperature, a price, ...)'
      }
    },
    {
      word: '{下|さ}げます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hạ, giảm (nhiệt độ, giá, ...)',
        en: 'to lower, to reduce (the temperature, a price, ...)'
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
      word: 'お{祝|いわ}い',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lời chúc mừng, quà mừng (〜を します: chúc mừng)',
        en: 'congratulations, congratulatory gift (〜を します: to congratulate)'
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
        vi: 'việc thăm người ốm, quà thăm người ốm',
        en: 'visit to a sick person, get-well gift'
      }
    },
    {
      word: '{興|きょう}{味|み}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự hứng thú, sự quan tâm (コンピューターに 〜が あります: có hứng thú với máy tính)',
        en: 'interest (コンピューターに 〜が あります: to be interested in computers)'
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
        vi: 'thức ăn cho vật nuôi, mồi',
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
      word: '{祖|そ}{父|ふ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ông (của tôi, không dùng để nói về ông của người khác)',
        en: "grandfather (my own, not for someone else's grandfather)"
      }
    },
    {
      word: '{祖|そ}{母|ぼ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bà (của tôi, không dùng để nói về bà của người khác)',
        en: "grandmother (my own, not for someone else's grandmother)"
      }
    },
    {
      word: '{孫|まご}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cháu nội, cháu ngoại (của tôi, không dùng để nói về cháu của người khác)',
        en: "grandchild (my own, not for someone else's grandchild)"
      }
    },
    {
      word: 'お{孫|まご}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cháu nội, cháu ngoại (của người khác)',
        en: "(someone else's) grandchild"
      }
    },
    {
      word: 'おじ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chú, cậu, bác trai, ... (của tôi, không dùng để nói về chú, bác của người khác)',
        en: "uncle (my own, not for someone else's uncle)"
      }
    },
    {
      word: 'おじさん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chú, cậu, bác trai, ... (của người khác)',
        en: "(someone else's) uncle"
      }
    },
    {
      word: 'おば',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cô, dì, bác gái, ... (của tôi, không dùng để nói về cô, dì của người khác)',
        en: "aunt (my own, not for someone else's aunt)"
      }
    },
    {
      word: 'おばさん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cô, dì, bác gái, ... (của người khác)',
        en: "(someone else's) aunt"
      }
    },
    {
      word: '{管|かん}{理|り}{人|にん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người quản lý (tòa nhà, chung cư, ...; gọi lịch sự: 管理人さん)',
        en: 'building manager, caretaker (polite: 管理人さん)'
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
      word: '〜ずつ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'từng ~',
        en: '~ each, ~ at a time'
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
        vi: 'cứu, giúp (người, con vật đang gặp nguy hiểm hoặc khó khăn)',
        en: 'to help, to rescue (a person or animal in trouble)'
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
        vi: 'sống (nói về cách sống: sống một mình, sống vui vẻ, ...)',
        en: 'to live (about how you live: live alone, live happily, ...)'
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
        vi: 'thứ ở bên trong, nội dung bên trong',
        en: 'contents, what is inside'
      }
    }
  ],
  phrases: [
    {
      word: 'ご{結|けっ}{婚|こん}おめでとうございます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chúc mừng đám cưới.',
        en: 'Congratulations on your marriage.'
      }
    },
    {
      word: 'どうぞお{幸|しあわ}せに。',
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
      summary: {
        vi: 'Trong tiệc cưới của anh Watt và chị Izumi, anh Suzuki lên phát biểu.',
        en: "Mr. Suzuki gives a speech at Mr. Watt and Izumi's wedding party."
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
        }
      ],
      lines: [
        {
          speakerId: 'host',
          ja: 'ワットさん、イズミさん、ご{結|けっ}{婚|こん}おめでとうございます。では、{乾|かん}{杯|ぱい}！',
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
          ja: '{次|つぎ}に、{鈴|すず}{木|き}さん、{一|ひと}{言|こと}お{願|ねが}いします。',
          meaning: {
            vi: 'Tiếp theo, xin mời anh Suzuki phát biểu đôi lời.',
            en: 'Next, Mr. Suzuki, would you please say a few words?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{去|きょ}{年|ねん}の{夏|なつ}、ワット{先|せん}{生|せい}に{英|えい}{語|ご}を{教|おし}えていただきました。{授|じゅ}{業|ぎょう}はとても{楽|たの}しかったです。{実|じつ}は、イズミさんも{同|おな}じクラスだったんです。',
          meaning: {
            vi: 'Hè năm ngoái tôi được thầy Watt dạy tiếng Anh. Giờ học rất vui. Mà chị Izumi cũng học cùng lớp với tôi đấy.',
            en: 'Last summer, Professor Watt taught me English. The classes were a lot of fun. Actually, Izumi was in the same class.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{先|せん}{生|せい}が{書|か}いた{整|せい}{理|り}の{本|ほん}もくださいました。{先|せん}{生|せい}の{研|けん}{究|きゅう}{室|しつ}はいつもきれいですから、きっとお{宅|たく}もきれいだと{思|おも}います。',
          meaning: {
            vi: 'Thầy còn tặng tôi cuốn sách thầy viết về cách sắp xếp đồ đạc. Phòng nghiên cứu của thầy lúc nào cũng gọn gàng, sạch sẽ nên tôi nghĩ chắc nhà hai người cũng vậy.',
            en: "He also gave me the book he wrote on organizing. His office is always clean, so I'm sure your home is too."
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'どうぞお{幸|しあわ}せに。',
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
      pattern: 'N を いただきます / N を くださいます / N を やります',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}に{辞|じ}{書|しょ}をいただきました。',
          meaning: {
            vi: 'Tôi đã được thầy tặng một cuốn từ điển. (khiêm nhường)',
            en: 'I received a dictionary from my teacher. (humble)'
          }
        },
        {
          ja: '{先|せん}{生|せい}が{私|わたし}に{本|ほん}をくださいました。',
          meaning: {
            vi: 'Thầy giáo đã cho tôi một cuốn sách. (kính ngữ)',
            en: 'My teacher gave me a book. (respectful)'
          }
        },
        {
          ja: '{毎|まい}{朝|あさ}、{犬|いぬ}にえさをやります。',
          meaning: {
            vi: 'Sáng nào tôi cũng cho chó ăn.',
            en: 'I feed the dog every morning.'
          }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}が{私|わたし}にお{土産|みやげ}を',
          answer: 'くださいました',
          after: '。',
          distractors: ['いただきました', 'さしあげました', 'やりました'],
          meaning: {
            vi: 'Giám đốc tặng tôi quà. (kính ngữ)',
            en: 'The company president gave me a souvenir. (respectful)'
          }
        },
        {
          before: '{私|わたし}は{先|せん}{生|せい}に{本|ほん}を',
          answer: 'いただきました',
          after: '。',
          distractors: ['くださいました', 'くれました', 'くださいます'],
          meaning: {
            vi: 'Tôi đã được thầy giáo tặng sách. (khiêm nhường)',
            en: 'I received a book from my teacher. (humble)'
          }
        },
        {
          before: '{毎|まい}{朝|あさ}、{犬|いぬ}にえさを',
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
        vi: 'Cho và nhận với người trên, người dưới',
        en: 'Giving and receiving with people above or below you'
      },
      explanation: {
        vi: 'Dùng khi cho hoặc nhận đồ mà bên kia là người trên (cấp trên, thầy cô, ...) hoặc người dưới. Động từ đổi so với [もらいます](n5-7: N1 に / から N2 を もらいます), [くれます](n5-24: N1 が N2 を くれます), [あげます](n5-7: N1 に N2 を あげます). Trong các mẫu dưới, N1 là người, N2 là món đồ:\n- Tôi nhận từ người trên: N1 に N2 を いただきます (thay cho もらいます).\n- Người trên cho tôi: N1 が {私|わたし}に N2 を くださいます (thay cho くれます). {私|わたし}に thường được lược đi.\n- Tôi cho người dưới (con, cháu, ...), con vật, cây cối: N1 に N2 を やります. Nay nhiều người dùng あげます thay やります, nhất là khi cho người, vì nghe lịch sự hơn.\nLưu ý:\n- Người nhận là người nhà tôi thì cũng dùng いただきます, くださいます.\n- Người cho là bạn bè, người dưới, hoặc ông bà, bố mẹ mình thì vẫn dùng もらいます, くれます.\n- Tôi tặng người trên thì dùng さしあげます (biếu).',
        en: 'Use these when you give or receive things and the other person is above you (a boss, a teacher, ...) or below you. These verbs replace [もらいます](n5-7: N1 に / から N2 を もらいます), [くれます](n5-24: N1 が N2 を くれます) and [あげます](n5-7: N1 に N2 を あげます). In the patterns below, N1 is a person and N2 is the thing:\n- I receive from someone above me: N1 に N2 を いただきます (instead of もらいます).\n- Someone above me gives me something: N1 が {私|わたし}に N2 を くださいます (instead of くれます). {私|わたし}に is usually left out.\n- I give to someone below me (my child, my grandchild, ...), an animal or a plant: N1 に N2 を やります. Many people now use あげます instead of やります, especially for people, because it sounds more polite.\nNote:\n- When the person who receives is in your family, you also use いただきます and くださいます.\n- When the giver is a friend, someone below you, or your own grandparents or parents, keep もらいます and くれます.\n- To give something to someone above you, use さしあげます (a humble "give").'
      },
      examples: [
        {
          ja: '{私|わたし}は{社|しゃ}{長|ちょう}にお{土産|みやげ}をいただきました。',
          meaning: {
            vi: 'Tôi được giám đốc tặng quà.',
            en: 'I received a souvenir from the company president.'
          }
        },
        {
          ja: '{社|しゃ}{長|ちょう}が{私|わたし}にお{土産|みやげ}をくださいました。',
          meaning: {
            vi: 'Giám đốc tặng tôi quà.',
            en: 'The company president gave me a souvenir.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}が{娘|むすめ}にお{土産|みやげ}をくださいました。',
          meaning: {
            vi: 'Trưởng phòng tặng quà cho con gái tôi.',
            en: 'The department manager gave my daughter a souvenir.'
          }
        },
        {
          ja: '{私|わたし}は{犬|いぬ}にえさをやりました。',
          meaning: {
            vi: 'Tôi đã cho chó ăn.',
            en: 'I fed the dog.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'お{母|かあ}さん、{猿|さる}にお{菓|か}{子|し}をやってもいい？',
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
            ja: 'だめよ。あそこに「{猿|さる}にえさをやらないでください」と{書|か}いてあるでしょう？',
            meaning: {
              vi: 'Không được đâu. Đằng kia có ghi "Xin đừng cho khỉ ăn" mà.',
              en: 'No, you can\'t. See, it says over there, "Please do not feed the monkeys."'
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
      pattern: '〜て いただきます / 〜て くださいます / 〜て やります',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}に{作|さく}{文|ぶん}を{直|なお}していただきました。',
          meaning: {
            vi: 'Tôi đã được thầy sửa bài văn cho. (khiêm nhường)',
            en: 'I had my composition corrected by my teacher. (humble)'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}が{駅|えき}まで{送|おく}ってくださいました。',
          meaning: {
            vi: 'Trưởng phòng đã đưa tôi ra ga. (kính ngữ)',
            en: 'The department manager took me to the station. (respectful)'
          }
        },
        {
          ja: '{犬|いぬ}を{散|さん}{歩|ぽ}に{連|つ}れて{行|い}ってやりました。',
          meaning: {
            vi: 'Tôi đã dắt chó đi dạo.',
            en: 'I took the dog for a walk.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{先|せん}{生|せい}に{作|さく}{文|ぶん}を{直|なお}して',
          answer: 'いただきました',
          after: '。',
          distractors: ['くださいました', 'くれました', 'くださいます'],
          meaning: {
            vi: 'Tôi được thầy giáo sửa giúp bài văn. (khiêm nhường)',
            en: 'I had my composition corrected by my teacher. (humble)'
          }
        },
        {
          before: '{課|か}{長|ちょう}が{私|わたし}の{車|くるま}を{直|なお}して',
          answer: 'くださいました',
          after: '。',
          distractors: ['いただきました', 'さしあげました', 'やりました'],
          meaning: {
            vi: 'Tổ trưởng đã sửa xe giúp tôi. (kính ngữ)',
            en: 'The section chief fixed my car for me. (respectful)'
          }
        },
        {
          before:
            '{私|わたし}は{息|むす}{子|こ}に{紙|かみ}の{飛|ひ}{行|こう}{機|き}を{作|つく}って',
          answer: 'やりました',
          after: '。',
          distractors: ['くださいました', 'くれました', 'くださいます'],
          meaning: {
            vi: 'Tôi đã làm máy bay giấy cho con trai. (cho người dưới)',
            en: 'I made a paper airplane for my son. (for someone younger)'
          }
        }
      ],
      title: {
        vi: 'Làm giúp với người trên, dưới',
        en: 'Favors with people above or below you'
      },
      explanation: {
        vi: 'いただきます, くださいます, やります cũng đứng sau thể て để nói việc làm giúp, thay cho [V-て もらいます](n5-24: V-て もらいます), [V-て くれます](n5-24: V-て くれます), [V-て あげます](n5-24: V-て あげます):\n- V-て いただきます: tôi được người trên làm giúp. Người làm đi với に.\n- V-て くださいます: người trên làm giúp tôi. Người làm đi với が.\n- V-て やります: tôi làm giúp người dưới hoặc con vật. Với người thì nay hay dùng V-て あげます.\nCùng một việc nói được hai cách. Ví dụ: {部|ぶ}{長|ちょう}が レポートを {直|なお}して くださいました = {部|ぶ}{長|ちょう}に レポートを {直|なお}して いただきました (trưởng phòng đã sửa báo cáo giúp tôi).',
        en: 'いただきます, くださいます and やります also follow the て form to talk about favors, instead of [V-て もらいます](n5-24: V-て もらいます), [V-て くれます](n5-24: V-て くれます) and [V-て あげます](n5-24: V-て あげます):\n- V-て いただきます: I receive a favor from someone above me (they do something for me). The person who does it takes に.\n- V-て くださいます: someone above me does something for me. The person who does it takes が.\n- V-て やります: I do something for someone below me or for an animal. For people, V-て あげます is common now.\nYou can say the same thing in two ways. For example: {部|ぶ}{長|ちょう}が レポートを {直|なお}して くださいました = {部|ぶ}{長|ちょう}に レポートを {直|なお}して いただきました (the department manager corrected my report for me).'
      },
      examples: [
        {
          ja: '{私|わたし}は{部|ぶ}{長|ちょう}に{手|て}{紙|がみ}のまちがいを{直|なお}していただきました。',
          meaning: {
            vi: 'Tôi được trưởng phòng sửa giúp chỗ sai trong thư.',
            en: 'The department manager corrected the mistakes in my letter for me.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}の{奥|おく}さんがお{茶|ちゃ}を{教|おし}えてくださいました。',
          meaning: {
            vi: 'Vợ của trưởng phòng đã dạy trà đạo cho tôi.',
            en: "The department manager's wife taught me the tea ceremony."
          }
        },
        {
          ja: '{息|むす}{子|こ}に{紙|かみ}の{飛|ひ}{行|こう}{機|き}を{作|つく}ってやりました。',
          meaning: {
            vi: 'Tôi đã làm máy bay giấy cho con trai.',
            en: 'I made a paper airplane for my son.'
          }
        }
      ]
    },
    {
      pattern: '〜て くださいませんか',
      flashcardSentences: [
        {
          ja: 'もう{少|すこ}し{大|おお}きい{声|こえ}で{話|はな}してくださいませんか？',
          meaning: {
            vi: 'Anh/Chị nói to hơn một chút được không ạ? (lịch sự hơn てください)',
            en: 'Could you speak a little louder, please? (more polite than てください)'
          }
        },
        {
          ja: 'すみません、{写|しゃ}{真|しん}を{撮|と}っていただけませんか？',
          meaning: {
            vi: 'Xin lỗi, anh có thể chụp giúp tôi một tấm ảnh được không? (nhờ rất lịch sự)',
            en: 'Excuse me, could you please take a picture for me? (a very polite request)'
          }
        }
      ],
      clozes: [
        {
          before: 'すみませんが、{新|あたら}しいコピー{機|き}の{使|つか}い{方|かた}を{教|おし}えて',
          answer: 'くださいませんか',
          after: '？',
          distractors: ['いただきませんか', 'あげませんか', 'やりませんか'],
          meaning: {
            vi: 'Xin lỗi, anh/chị chỉ giúp tôi cách dùng máy photocopy mới được không ạ?',
            en: 'Excuse me, could you please show me how to use the new copier?'
          }
        },
        {
          before: '{先|せん}{生|せい}、レポートを',
          answer: '{見|み}て',
          after: 'くださいませんか？',
          distractors: ['{見|み}って', '{見|み}る', '{見|み}た'],
          meaning: {
            vi: 'Thưa thầy, thầy xem giúp em bài báo cáo được không ạ?',
            en: 'Professor, could you please take a look at my report?'
          }
        },
        {
          before: '{荷|に}{物|もつ}が{重|おも}いんですが、ちょっと{手|て}{伝|つだ}って',
          answer: 'くださいませんか',
          after: '？',
          distractors: ['ください', 'くださいましたか', 'くれましたか'],
          meaning: {
            vi: 'Hành lý nặng quá, anh/chị giúp tôi một chút được không ạ?',
            en: 'My luggage is heavy. Could you help me a little, please?'
          }
        }
      ],
      title: {
        vi: 'Nhờ lịch sự',
        en: 'Asking politely'
      },
      explanation: {
        vi: 'Dùng để nhờ người nghe làm giúp. Mức lịch sự tăng dần: [〜て ください](n5-14: V-て ください), 〜て くださいませんか, [〜て いただけませんか](n4-26: V-て いただけませんか).\nTrước lời nhờ hay nói lý do bằng [〜んですが](n4-26: Plain form ＋ んですが).',
        en: 'Use it to ask the listener to do something for you. From less to more polite: [〜て ください](n5-14: V-て ください), 〜て くださいませんか, [〜て いただけませんか](n4-26: V-て いただけませんか).\nThe reason often comes before the request, with [〜んですが](n4-26: Plain form ＋ んですが).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Đồng ý thì đáp ええ、いいですよ. Từ chối thì đáp すみません、ちょっと…….',
          en: 'To agree, answer ええ、いいですよ. To refuse, answer すみません、ちょっと…….'
        },
        examples: [
          {
            ja: '{新|あたら}しいコピー{機|き}の{使|つか}い{方|かた}がよくわからないんですが、ちょっと{教|おし}えてくださいませんか？',
            meaning: {
              vi: 'Tôi không rõ cách dùng máy photocopy mới, anh chỉ giúp tôi một chút được không ạ?',
              en: "I'm not sure how to use the new copier. Could you show me, please?"
            },
            dialogueGroup: 'qa-41-3-1',
            speaker: {
              name: '女の人',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: {
              vi: 'Vâng, được chứ.',
              en: 'Sure, no problem.'
            },
            dialogueGroup: 'qa-41-3-1',
            speaker: {
              name: '男の人',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N に V',
      flashcardSentences: [
        {
          ja: '{誕|たん}{生|じょう}{日|び}のお{祝|いわ}いに{時計|とけい}をもらいました。',
          meaning: {
            vi: 'Tôi được tặng đồng hồ làm quà sinh nhật.',
            en: 'I got a watch as a birthday present.'
          }
        }
      ],
      clozes: [
        {
          before: '{田|た}{中|なか}さんが{結|けっ}{婚|こん}のお{祝|いわ}い',
          answer: 'に',
          after: 'この{皿|さら}をくださいました。',
          distractors: ['へ', 'を', 'が'],
          meaning: {
            vi: 'Anh Tanaka tặng tôi cái đĩa này làm quà cưới.',
            en: 'Mr. Tanaka gave me this plate as a wedding present.'
          }
        },
        {
          before: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}のお{土産|みやげ}',
          answer: 'に',
          after: '{人|にん}{形|ぎょう}を{買|か}いました。',
          distractors: ['へ', 'を', 'が'],
          meaning: {
            vi: 'Tôi mua búp bê làm quà trong chuyến du lịch Hokkaido.',
            en: 'I bought a doll as a souvenir of my trip to Hokkaido.'
          }
        },
        {
          before: '{父|ちち}の{誕|たん}{生|じょう}{日|び}のプレゼント',
          answer: 'に',
          after: 'ネクタイをあげました。',
          distractors: ['へ', 'が', 'を'],
          meaning: {
            vi: 'Tôi đã tặng bố cà vạt làm quà sinh nhật.',
            en: 'I gave my father a tie as a birthday present.'
          }
        }
      ],
      title: {
        vi: 'Để làm quà, kỷ niệm',
        en: 'As a gift, as a memento'
      },
      explanation: {
        vi: 'に ở đây nghĩa là "để làm ~", nói món đồ hay việc làm đó dùng làm gì: làm quà cưới ({結|けっ}{婚|こん}の お{祝|いわ}いに), làm quà đi xa về (お{土産|みやげ}に), làm kỷ niệm ({記|き}{念|ねん}に), ...\nKhác に chỉ thời gian: {誕|たん}{生|じょう}{日|び}に là "vào ngày sinh nhật", {誕|たん}{生|じょう}{日|び}の プレゼントに là "để làm quà sinh nhật".',
        en: 'Here に means "as ~". It says what the thing or the action is for: as a wedding present ({結|けっ}{婚|こん}の お{祝|いわ}いに), as a souvenir (お{土産|みやげ}に), as a memento ({記|き}{念|ねん}に), ...\nThis is not the に for time: {誕|たん}{生|じょう}{日|び}に is "on someone\'s birthday", {誕|たん}{生|じょう}{日|び}の プレゼントに is "as a birthday present".'
      },
      examples: [
        {
          ja: '{田|た}{中|なか}さんが{結|けっ}{婚|こん}のお{祝|いわ}いにこの{皿|さら}をくださいました。',
          meaning: {
            vi: 'Anh Tanaka tặng tôi cái đĩa này làm quà cưới.',
            en: 'Mr. Tanaka gave me this plate as a wedding present.'
          }
        },
        {
          ja: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}のお{土産|みやげ}に{人|にん}{形|ぎょう}を{買|か}いました。',
          meaning: {
            vi: 'Tôi mua búp bê làm quà trong chuyến du lịch Hokkaido.',
            en: 'I bought a doll as a souvenir of my trip to Hokkaido.'
          }
        }
      ]
    }
  ]
};
