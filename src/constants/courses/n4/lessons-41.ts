import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 41 (あげる/くれる/もらう, ～てあげる/もらう/くれる). */
export const n4Lesson41: Lesson = {
  id: 'lesson-41',
  number: 41,
  title: { vi: 'Thầy đã sửa giúp bài cho tôi' },
  focus: {
    vi: 'Diễn tả cho/nhận với あげる/くれる/もらう và ～てあげる/もらう/くれる, gồm kính ngữ ください và khiêm nhường いただき.'
  },
  vocab: [
    {
      word: 'いただきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhận (khiêm nhường của もらいます)' }
    },
    {
      word: 'くださいます',
      partOfSpeech: 'verb',
      meaning: { vi: 'cho (kính ngữ của くれます)' }
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: { vi: 'cho (người dưới, động vật, thực vật)' }
    },
    {
      word: '{上|あ}げます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tăng; cho (chiều ra)' }
    },
    {
      word: '{下|さ}げます',
      partOfSpeech: 'verb',
      meaning: { vi: 'hạ, giảm (giá, nhiệt độ)' }
    },
    {
      word: '{親|しん}{切|せつ}にします',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'đối xử tử tế' }
    },
    {
      word: 'かわいい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'dễ thương' }
    },
    {
      word: '{珍|めずら}しい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'hiếm' }
    },
    {
      word: 'お{祝|いわ}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'chúc mừng, quà mừng' }
    },
    {
      word: 'お{年|とし}{玉|だま}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiền mừng tuổi' }
    },
    {
      word: 'お{見|み}{舞|ま}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'thăm hỏi, quà thăm hỏi' }
    },
    {
      word: '{興|きょう}{味|み}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hứng thú (～があります: có quan tâm đến)' }
    },
    {
      word: '{情|じょう}{報|ほう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thông tin' }
    },
    {
      word: '{文|ぶん}{法|ぽう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngữ pháp' }
    },
    {
      word: '{発|はつ}{音|おん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'phát âm' }
    },
    {
      word: '{猿|さる}',
      partOfSpeech: 'noun',
      meaning: { vi: 'con khỉ' }
    },
    {
      word: 'えさ',
      partOfSpeech: 'noun',
      meaning: { vi: 'thức ăn (cho vật)' }
    },
    {
      word: 'おもちゃ',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồ chơi' }
    },
    {
      word: '{絵|え}{本|ほん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sách tranh' }
    },
    {
      word: '{絵|え}はがき',
      partOfSpeech: 'noun',
      meaning: { vi: 'bưu thiếp tranh, bưu thiếp ảnh' }
    },
    {
      word: 'ドライバー',
      partOfSpeech: 'noun',
      meaning: { vi: 'driver - tuốc-nơ-vít' }
    },
    {
      word: 'ハンカチ',
      partOfSpeech: 'noun',
      meaning: { vi: 'handkerchief - khăn tay' }
    },
    {
      word: '{靴|くつ}{下|した}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tất, vớ' }
    },
    {
      word: '{手|て}{袋|ぶくろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'găng tay' }
    },
    {
      word: '{幼|よう}{稚|ち}{園|えん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trường mầm non' }
    },
    {
      word: '{暖|だん}{房|ぼう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'máy sưởi, điều hòa chiều nóng' }
    },
    {
      word: '{冷|れい}{房|ぼう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'máy lạnh, điều hòa chiều lạnh' }
    },
    {
      word: '{温|おん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhiệt độ' }
    },
    {
      word: '{一|ひと}{言|こと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đôi lời' }
    },
    {
      word: '～ずつ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'từng ~' }
    },
    {
      word: '{二|ふた}{人|り}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cặp đôi, hai người' }
    },
    {
      word: 'お{宅|たく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà (kính ngữ của うち/いえ)' }
    },
    {
      word: '{昔|むかし}{話|ばなし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'truyện cổ tích' }
    },
    {
      word: '{助|たす}けます',
      partOfSpeech: 'verb',
      meaning: { vi: 'giúp, giúp đỡ' }
    },
    {
      word: 'いじめます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bắt nạt' }
    },
    {
      word: '{亀|かめ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'con rùa' }
    },
    {
      word: 'お{姫|ひめ}{様|さま}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nàng công chúa' }
    },
    {
      word: '{暮|く}らします',
      partOfSpeech: 'verb',
      meaning: { vi: 'sinh sống' }
    },
    {
      word: '{陸|りく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đất liền' }
    },
    {
      word: '{煙|けむり}',
      partOfSpeech: 'noun',
      meaning: { vi: 'khói' }
    },
    {
      word: '{真|ま}っ{白|しろ} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'trắng toát' }
    },
    {
      word: '{中|なか}{身|み}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nội dung bên trong' }
    }
  ],
  phrases: [
    {
      word: '{結|けっ}{婚|こん} おめでとう ございます。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chúc mừng đám cưới.' }
    },
    {
      word: 'どうぞ お{幸|しあわ}せに。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chúc hai người hạnh phúc.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson41-wedding',
      title: { vi: 'Chúc mừng đám cưới' },
      speakers: [
        { id: 'host', name: '司会', gender: 'female' },
        { id: 'guests', name: '皆', gender: 'male' },
        { id: 'watt', name: 'ワット', gender: 'male' },
        { id: 'izumi', name: 'イズミ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'host',
          ja: 'ワットさん、イズミさん、{結|けっ}{婚|こん} おめでとう ございます。では {乾|かん}{杯|ぱい}！',
          meaning: { vi: 'Anh Watt, chị Izumi, chúc mừng đám cưới. Nào nâng ly!' }
        },
        {
          speakerId: 'guests',
          ja: '{乾|かん}{杯|ぱい}！',
          meaning: { vi: 'Nào nâng ly!' }
        },
        {
          speakerId: 'host',
          ja: '{続|つづ}いて、ゲストの {方|かた}から {一|ひと}{言|こと} お{願|ねが}い します。',
          meaning: { vi: 'Tiếp theo xin mời các vị khách phát biểu đôi lời chúc mừng.' }
        },
        {
          speakerId: 'watt',
          ja: '{去|きょ}{年|ねん}の {夏|なつ}、ワット{先|せん}{生|せい}に {英|えい}{語|ご}を {教|おし}えて いただきました。{授|じゅ}{業|ぎょう}は とても {楽|たの}しく、{実|じつ}は イズミさんも {同|おな}じ クラス だったんです。',
          meaning: {
            vi: 'Hè năm ngoái tôi được thầy Watt dạy tiếng Anh. Giờ học rất vui. Mà chị Izumi cũng cùng lớp.'
          }
        },
        {
          speakerId: 'watt',
          ja: '{先|せん}{生|せい}は {整|せい}{理|り}の {本|ほん}も くださいました。{研|けん}{究|きゅう}{室|しつ}は いつも きれいですから、きっと お{宅|たく}も {素|す}{敵|てき} だと {思|おも}います。',
          meaning: {
            vi: 'Thầy còn tặng tôi cuốn sách về sắp xếp. Phòng nghiên cứu lúc nào cũng sạch sẽ, chắc nhà hai người cũng tuyệt lắm.'
          }
        },
        {
          speakerId: 'watt',
          ja: 'どうぞ お{幸|しあわ}せに。',
          meaning: { vi: 'Xin chúc hai người hạnh phúc.' }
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
          meaning: { vi: 'Tôi đã được thầy tặng một cuốn từ điển. (khiêm nhường)' }
        },
        {
          ja: '{先|せん}{生|せい}が {私|わたし}に {本|ほん}を くださいました。',
          meaning: { vi: 'Thầy giáo đã cho tôi một cuốn sách. (kính ngữ)' }
        },
        {
          ja: '{毎|まい}{朝|あさ} {犬|いぬ}に えさを やります。',
          meaning: { vi: 'Sáng nào tôi cũng cho chó ăn.' }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}が {私|わたし}に お{土|み}{産|やげ}を ',
          answer: 'くださいました',
          after: '。',
          distractors: ['いただきました', 'さしあげました', 'くれさいました'],
          meaning: { vi: 'Giám đốc đã cho tôi quà lưu niệm. (kính ngữ)' }
        },
        {
          before: '{私|わたし}は {先|せん}{生|せい}に {本|ほん}を ',
          answer: 'いただきました',
          after: '。',
          distractors: ['くださいました', 'さしあげました', 'やりました'],
          meaning: { vi: 'Tôi đã được thầy giáo tặng sách. (khiêm nhường)' }
        },
        {
          before: '{毎|まい}{朝|あさ} {犬|いぬ}に えさを ',
          answer: 'やります',
          after: '。',
          distractors: ['くれます', 'くださいます', 'いただきます'],
          meaning: { vi: 'Sáng nào tôi cũng cho chó ăn. (cho con vật)' }
        }
      ],
      highlights: ['を', 'あげ', 'くれ', 'もら'],
      title: { vi: 'Cho và nhận đồ vật' },
      explanation: {
        vi: 'あげる: tôi/bạn cho người khác. くれる: ai đó cho tôi/chúng ta. もらう: tôi nhận từ ai. Kính ngữ: くださいます. Khiêm nhường: いただきます.'
      },
      examples: [
        {
          ja: '{田|た}{中|なか}さんが {私|わたし}に {皿|さら}を くれました。',
          meaning: { vi: 'Anh Tanaka tặng tôi cái đĩa.' }
        },
        {
          ja: '{社|しゃ}{長|ちょう}が {私|わたし}に お{土|み}{産|やげ}を くださいました。',
          meaning: { vi: 'Giám đốc tặng tôi quà.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Dùng やります khi cho trẻ em, động vật, thực vật - trung tính hơn あげます.'
        },
        examples: [
          {
            ja: 'お{母|かあ}さん、サルに お{菓|か}{子|し}を あげても いい？',
            meaning: { vi: 'Mẹ ơi, con cho khỉ ăn kẹo được không?' },

            dialogueGroup: 'qa-41-1-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: '……だめよ。「サルに {食|た}べ{物|もの}を やらないで ください」と {書|か}いて あるでしょう。',
            meaning: { vi: '...Không được. Có ghi "Xin đừng cho khỉ ăn" kia kìa.' },

            dialogueGroup: 'qa-41-1-1',
            speaker: { name: '母', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: '～て あげます / ～て もらいます / ～て くれます',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が {傘|かさ}を {貸|か}して くれました。',
          meaning: { vi: 'Bạn tôi đã cho tôi mượn ô. (bạn là chủ ngữ, làm giúp tôi)' }
        },
        {
          ja: '{先|せん}{生|せい}に {作|さく}{文|ぶん}を {直|なお}して いただきました。',
          meaning: { vi: 'Tôi đã được thầy sửa bài văn cho. (khiêm nhường)' }
        },
        {
          ja: '{部|ぶ}{長|ちょう}が {駅|えき}まで {送|おく}って くださいました。',
          meaning: { vi: 'Trưởng phòng đã đưa tôi ra ga. (kính ngữ)' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {先|せん}{生|せい}に {作|さく}{文|ぶん}を {直|なお}して ',
          answer: 'いただきました',
          after: '。',
          distractors: ['くださいました', 'さしあげました', 'くれました'],
          meaning: { vi: 'Tôi được thầy giáo sửa giúp bài văn. (khiêm nhường)' }
        },
        {
          before: '{課|か}{長|ちょう}が {車|くるま}を {直|なお}して ',
          answer: 'くださいました',
          after: '。',
          distractors: ['いただきました', 'さしあげました', 'やりました'],
          meaning: { vi: 'Trưởng ban đã sửa xe giúp tôi. (kính ngữ)' }
        },
        {
          before: '{息|むす}{子|こ}に {紙|かみ}の {飛|ひ}{行|こう}{機|き}を {作|つく}って ',
          answer: 'やりました',
          after: '。',
          distractors: ['くださいました', 'いただきました', 'くれました'],
          meaning: { vi: 'Tôi đã làm máy bay giấy cho con trai. (cho người dưới)' }
        }
      ],
      highlights: ['て', 'あげ', 'もら', 'くれ'],
      title: { vi: 'Cho và nhận hành vi' },
      explanation: {
        vi: 'Thể て + あげる / もらう / くれる biến một hành động thành việc giúp, cùng hướng với động từ cho nhận đồ vật.\n- あげる: tôi làm giúp người khác.\n- もらう: tôi được người khác làm cho (người làm đi với に).\n- くれる: người khác làm cho tôi (người làm đi với が).\nVí dụ: {部|ぶ}{長|ちょう}が {報|ほう}{告|こく}{書|しょ}を {直|なお}して くれました = {部|ぶ}{長|ちょう}に {報|ほう}{告|こく}{書|しょ}を {直|なお}して もらいました (trưởng phòng đã sửa báo cáo giúp tôi).'
      },

      examples: [
        {
          ja: '{課|か}{長|ちょう}が {車|くるま}を {直|なお}して くれました。',
          meaning: { vi: 'Trưởng phòng sửa xe cho tôi.' }
        },
        {
          ja: '{妻|つま}が {茶|さ}{道|どう}を {教|おし}えて くれました。',
          meaning: { vi: 'Vợ tôi dạy trà đạo cho tôi.' }
        },
        {
          ja: '{息|むす}{子|こ}に {紙|かみ}の {飛|ひ}{行|こう}{機|き}を {作|つく}って あげました。',
          meaning: { vi: 'Tôi làm máy bay giấy cho con trai.' }
        }
      ]
    },
    {
      pattern: '～て ください / ～ていただけませんか',
      flashcardSentences: [
        {
          ja: 'すみません、{写|しゃ}{真|しん}を {撮|と}って いただけませんか。',
          meaning: {
            vi: 'Xin lỗi, anh có thể chụp giúp tôi một tấm ảnh được không? (nhờ rất lịch sự)'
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
          meaning: { vi: 'Xin lỗi, anh/chị chỉ giúp tôi cách dùng máy photocopy mới được không ạ?' }
        },
        {
          before: '{先|せん}{生|せい}、レポートを ',
          answer: '{見|み}て',
          after: ' くださいませんか。',
          distractors: ['{見|み}って', '{見|み}る', '{見|み}た'],
          meaning: { vi: 'Thưa thầy, thầy xem giúp em bài báo cáo được không ạ?' }
        },
        {
          before: '{駅|えき}までの {道|みち}を {教|おし}えて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'くださいましたか', 'もらいましたか'],
          meaning: { vi: 'Anh/chị chỉ giúp tôi đường đến ga được không ạ?' }
        }
      ],
      highlights: ['て', 'ください'],
      title: { vi: 'Nhờ vả kính ngữ (てください)' },
      explanation: {
        vi: '～て ください là lời nhờ hoặc chỉ dẫn thông thường. Khi nhờ người trên, nên dùng ～て いただけませんか cho lịch sự hơn.'
      },
      examples: [
        {
          ja: '{新|あたら}しい コピー{機|き}の {使|つか}い{方|かた}を {教|おし}えて ください。',
          meaning: { vi: 'Anh/chị chỉ cho tôi cách dùng máy photocopy mới được không?' }
        }
      ]
    },
    {
      pattern: 'N に V-て あげます (commemorative)',
      flashcardSentences: [
        {
          ja: '{誕|たん}{生|じょう}{日|び}の お{祝|いわ}いに {時|と}{計|けい}を もらいました。',
          meaning: { vi: 'Tôi được tặng đồng hồ nhân dịp sinh nhật.' }
        }
      ],
      clozes: [
        {
          before: '{田|た}{中|なか}さんが {結|けっ}{婚|こん}の お{祝|いわ}い',
          answer: 'に',
          after: ' この {皿|さら}を くださいました。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Anh Tanaka đã tặng tôi cái đĩa này làm quà mừng cưới.' }
        },
        {
          before: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}の お{土|み}{産|やげ}',
          answer: 'に',
          after: ' チョコレートを {買|か}いました。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Tôi đã mua sô-cô-la làm quà chuyến đi Hokkaido.' }
        },
        {
          before: '{父|ちち}の {誕|たん}{生|じょう}{日|び}の プレゼント',
          answer: 'に',
          after: ' ネクタイを あげました。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Tôi đã tặng bố cà vạt làm quà sinh nhật.' }
        }
      ],
      highlights: ['に', 'て', 'あげ'],
      title: { vi: 'Làm quà kỷ niệm (に...てあげる)' },
      explanation: {
        vi: 'N に nói việc làm giúp hay vật tặng đó là quà gì, nhân dịp gì (quà mừng, quà lưu niệm...).'
      },
      examples: [
        {
          ja: '{田|た}{中|なか}さんが {結|けっ}{婚|こん}の お{祝|いわ}いに この {皿|さら}を くださいました。',
          meaning: { vi: 'Anh Tanaka tặng tôi cái đĩa này làm quà cưới.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson41-urashima',
      title: { vi: 'Chàng trai và con rùa' },
      titleJa: '{亀|かめ}と {男|おとこ}の{子|こ}',

      lines: [
        {
          ja: 'むかし、{優|やさ}しい {男|おとこ}の{子|こ}が いました。{子|こ}どもたちに いじめられた {亀|かめ}を {助|たす}けて あげました。',
          meaning: { vi: 'Ngày xưa có chàng trai hiền lành. Anh giúp con rùa bị bọn trẻ bắt nạt.' }
        },
        {
          ja: '{亀|かめ}は お{礼|れい}に {男|おとこ}の{子|こ}を {海|うみ}の {宮|きゅう}{殿|でん}へ {連|つ}れて {行|い}き、お{姫|ひめ}{様|さま}に {会|あ}わせて くれました。',
          meaning: {
            vi: 'Con rùa đưa chàng tới cung điện dưới biển để cảm ơn và giới thiệu với nàng công chúa.'
          }
        },
        {
          ja: '{男|おとこ}の{子|こ}は {楽|たの}しく {暮|く}らしましたが、やがて {陸|りく}の ことを {思|おも}い{出|だ}し、{箱|はこ}の {中|なか}{身|み}を {開|あ}けて しまいました。',
          meaning: { vi: 'Chàng sống vui vẻ, nhưng rồi nhớ đất liền, mở hộp ra và...' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Chàng trai giúp con rùa thế nào?' },
          ja: '{男|おとこ}の{子|こ}は {亀|かめ}を どう しましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Cứu khỏi bị bắt nạt' },
              ja: 'いじめから {助|たす}けました'
            },
            {
              id: 'b',
              label: { vi: 'Bán ở cửa hàng' },
              ja: '{店|みせ}で {売|う}りました'
            },
            {
              id: 'c',
              label: { vi: 'Cân trọng lượng' },
              ja: '{重|おも}さを {測|はか}りました'
            },
            {
              id: 'd',
              label: { vi: 'Dạy ngữ pháp' },
              ja: '{文|ぶん}{法|ぽう}を {教|おし}えました'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Con rùa đáp lại thế nào?' },
          ja: '{亀|かめ}は お{礼|れい}に {何|なに}を しましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Đưa tới cung điện dưới biển' },
              ja: '{海|うみ}の {宮|きゅう}{殿|でん}へ {連|つ}れて {行|い}きました'
            },
            {
              id: 'b',
              label: { vi: 'Tặng tuốc-nơ-vít' },
              ja: 'ドライバーを くれました'
            },
            {
              id: 'c',
              label: { vi: 'Sửa xe cho anh' },
              ja: '{車|くるま}を {直|なお}しました'
            },
            {
              id: 'd',
              label: { vi: 'Gửi dự báo thời tiết' },
              ja: '{天|てん}{気|き}{予|よ}{報|ほう}を {送|おく}りました'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { vi: 'Thông tin bổ ích' },
      introTerm: {
        ja: '{便|べん}{利|り}{情|じょう}{報|ほう}'
      },
      layout: 'stacked',
      rows: [
        { ja: '{貸|かし}{衣|い}{装|しょう}', meaning: { vi: 'Trang phục cho thuê' } },
        { ja: '{民|みん}{宿|しゅく}', meaning: { vi: 'Nhà nghỉ gia đình' } },
        { ja: 'レンタルサービス', meaning: { vi: 'Dịch vụ cho thuê' } },
        { ja: '{便|べん}{利|り}{屋|や}', meaning: { vi: 'Dịch vụ giúp việc' } }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{浦|うら}{島|しま}{太|た}{郎|ろう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Urashima Taro (nhân vật truyện cổ tích)' }
        }
      ]
    }
  ]
};
