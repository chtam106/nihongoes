import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 33 (imperative/prohibitive, 〜という意味, 〜と言っていました, 〜と伝えて). */
export const n4Lesson33: Lesson<Bilingual> = {
  id: 'lesson-33',
  number: 33,
  title: {
    vi: 'Biển báo này nghĩa là gì?',
    en: 'What does this sign mean?'
  },
  focus: {
    vi: 'Ra lệnh và cấm đoán, đọc và giải thích biển báo, nhắn lại lời của người khác và nhờ người khác nhắn giúp.',
    en: 'Give orders and forbid things, read and explain signs, pass on what someone said, and ask someone to pass on a message.'
  },
  vocab: [
    {
      word: '{逃|に}げます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chạy trốn, chạy thoát',
        en: 'to run away, to escape'
      }
    },
    {
      word: '{騒|さわ}ぎます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm ồn, làm ầm ĩ',
        en: 'to make noise, to make a racket'
      }
    },
    {
      word: 'あきらめます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bỏ cuộc, từ bỏ',
        en: 'to give up'
      }
    },
    {
      word: '{投|な}げます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ném [ボールを～: ném bóng]',
        en: 'to throw [ボールを～: a ball]'
      }
    },
    {
      word: '{守|まも}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giữ (lời hứa), tuân thủ (quy tắc)',
        en: 'to keep (a promise), to follow (rules)'
      }
    },
    {
      word: '{始|はじ}まります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bắt đầu [式が～: buổi lễ bắt đầu]',
        en: 'to begin, to start [式が～: a ceremony]'
      }
    },
    {
      word: '{出|しゅっ}{席|せき}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dự, tham dự [会議に～: dự họp]',
        en: 'to attend [会議に～: a meeting]'
      }
    },
    {
      word: '{伝|つた}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhắn lại, truyền đạt',
        en: 'to pass on a message, to convey'
      }
    },
    {
      word: '{注|ちゅう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chú ý (trang trọng hơn 気をつけます) [車に～: chú ý xe cộ]',
        en: 'to watch out, to pay attention (more formal than 気をつけます) [車に～: for cars]'
      }
    },
    {
      word: '{外|はず}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'rời khỏi (chỗ ngồi) [席を～: rời chỗ]',
        en: 'to leave, to step away from (a seat) [席を～: your seat or desk]'
      }
    },
    {
      word: '{戻|もど}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trở lại, quay về [席に～: về chỗ ngồi]',
        en: 'to return, to go back [席に～: to your seat]'
      }
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có [電話が～: có điện thoại gọi đến]',
        en: 'there is, to have [電話が～: there is a phone call]'
      }
    },
    {
      word: 'リサイクルします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tái chế',
        en: 'to recycle'
      }
    },
    {
      word: 'だめ [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'không được, không ổn',
        en: 'no good, not allowed'
      }
    },
    {
      word: '{同|おな}じ',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'giống nhau, cùng một (同じ 本: cùng một cuốn sách)',
        en: 'the same (同じ 本: the same book)'
      }
    },
    {
      word: '{警|けい}{察|さつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cảnh sát, đồn cảnh sát',
        en: 'the police, police station'
      }
    },
    {
      word: '{席|せき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chỗ ngồi, ghế ngồi',
        en: 'seat'
      }
    },
    {
      word: 'マーク',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mark - ký hiệu, biểu tượng',
        en: 'mark, symbol'
      }
    },
    {
      word: 'ボール',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ball - quả bóng',
        en: 'ball'
      }
    },
    {
      word: '{締|し}め{切|き}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hạn chót, hạn cuối',
        en: 'deadline'
      }
    },
    {
      word: '{規|き}{則|そく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quy tắc',
        en: 'rule, regulation'
      }
    },
    {
      word: '{危|き}{険|けん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'nguy hiểm (hay ghi trên biển báo)',
        en: 'danger (often written on signs)'
      }
    },
    {
      word: '{使|し}{用|よう}{禁|きん}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cấm sử dụng',
        en: 'do not use, use prohibited'
      }
    },
    {
      word: '{立|たち}{入|いり}{禁|きん}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cấm vào',
        en: 'no entry, keep out'
      }
    },
    {
      word: '{徐|じょ}{行|こう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'đi chậm (biển báo cho xe cộ)',
        en: 'drive slowly (road sign for vehicles)'
      }
    },
    {
      word: '{入|いり}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lối vào',
        en: 'entrance'
      }
    },
    {
      word: '{出|で}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lối ra',
        en: 'exit'
      }
    },
    {
      word: '{非|ひ}{常|じょう}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cửa thoát hiểm',
        en: 'emergency exit'
      }
    },
    {
      word: '{無|む}{料|りょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'miễn phí',
        en: 'free of charge'
      }
    },
    {
      word: '{割|わり}{引|びき}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'giảm giá',
        en: 'discount'
      }
    },
    {
      word: '{飲|の}み{放|ほう}{題|だい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'uống thoải mái (trả một giá, uống bao nhiêu cũng được)',
        en: 'all-you-can-drink (one price, as many drinks as you like)'
      }
    },
    {
      word: '{使|し}{用|よう}{中|ちゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'đang có người dùng, đang sử dụng',
        en: 'in use, occupied'
      }
    },
    {
      word: '{募|ぼ}{集|しゅう}{中|ちゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'đang tuyển (người làm, học viên)',
        en: 'now recruiting (workers, students)'
      }
    },
    {
      word: '～{中|ちゅう}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đang ~ (使用中: đang sử dụng)',
        en: 'in the middle of ~, now ~ (使用中: in use)'
      }
    },
    {
      word: 'どういう～',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ gì, ~ như thế nào (どういう 意味: nghĩa là gì)',
        en: 'what ~, what kind of ~ (どういう 意味ですか: what does it mean?)'
      }
    },
    {
      word: 'いくら',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'dù ~ bao nhiêu đi nữa [いくら ～ても]',
        en: 'no matter how much ~ [いくら ～ても]'
      }
    },
    {
      word: 'もう',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'không ~ nữa (đi với phủ định: もう 走れない)',
        en: '(not) ~ any more (with a negative: もう 走れない)'
      }
    },
    {
      word: 'あと～',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'còn ~ nữa (あと １分: còn 1 phút nữa)',
        en: '~ left, ~ to go (あと １分: one minute left)'
      }
    },
    {
      word: '～ほど',
      partOfSpeech: 'particle',
      meaning: {
        vi: 'khoảng ~ (đứng sau số lượng, trang trọng hơn ぐらい)',
        en: 'about ~ (after a quantity, more formal than ぐらい)'
      }
    },
    {
      word: '{駐|ちゅう}{車|しゃ}{違|い}{反|はん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'đỗ xe sai quy định',
        en: 'illegal parking'
      }
    },
    {
      word: '{罰|ばっ}{金|きん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền phạt',
        en: 'fine (money you pay as a penalty)'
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
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xảy ra [地震が～: xảy ra động đất]',
        en: 'to happen, to occur [地震が～: an earthquake]'
      }
    },
    {
      word: '{助|たす}け{合|あ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giúp đỡ lẫn nhau',
        en: 'to help each other'
      }
    },
    {
      word: 'もともと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'vốn là, nguyên là',
        en: 'originally, from the start'
      }
    },
    {
      word: '{悲|かな}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'buồn, đau lòng',
        en: 'sad'
      }
    },
    {
      word: 'もっと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hơn nữa, thêm nữa (もっと 速く: nhanh hơn nữa)',
        en: 'more, even more (もっと 速く: faster)'
      }
    },
    {
      word: 'あいさつ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'lời chào, việc chào hỏi (～を します: chào)',
        en: 'greeting (～を します: to greet)'
      }
    },
    {
      word: '{相|あい}{手|て}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đối phương (người mình nói chuyện, thi đấu cùng)',
        en: 'the other person (someone you talk to or compete against)'
      }
    },
    {
      word: '{気|き}{持|も}ち',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cảm xúc, tâm trạng',
        en: 'feeling, mood'
      }
    }
  ],
  phrases: [
    {
      word: 'だめです。もう{走|はし}れません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Không được rồi. Tôi không chạy nổi nữa.',
        en: "It's no good. I can't run any more."
      }
    },
    {
      word: '{頑|がん}{張|ば}れ。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cố lên!',
        en: 'Hang in there! You can do it!'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson33-sign',
      title: {
        vi: 'Tấm biển bên hồ',
        en: 'The sign by the pond'
      },
      speakers: [
        {
          id: 'mai',
          name: 'マイ',
          gender: 'female'
        },
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'ユキさん、あそこに{何|なん}と{書|か}いてあるんですか？',
          meaning: {
            vi: 'Yuki ơi, ở đằng kia viết gì vậy?',
            en: 'Yuki, what does it say over there?'
          }
        },
        {
          speakerId: 'yuki',
          ja: '「{立|たち}{入|いり}{禁|きん}{止|し}」と{書|か}いてあります。',
          meaning: {
            vi: 'Ở đó viết là "立入禁止".',
            en: 'It says "立入禁止".'
          }
        },
        {
          speakerId: 'mai',
          ja: 'どういう{意|い}{味|み}ですか？',
          meaning: {
            vi: 'Nghĩa là gì vậy?',
            en: 'What does it mean?'
          }
        },
        {
          speakerId: 'yuki',
          ja: '{入|はい}るなという{意|い}{味|み}です。この{池|いけ}は{危|あぶ}ないですから。',
          meaning: {
            vi: 'Nghĩa là cấm vào. Tại hồ này nguy hiểm mà.',
            en: 'It means "keep out". This pond is dangerous, you see.'
          }
        },
        {
          speakerId: 'mai',
          ja: 'でも、{子|こ}どもが{池|いけ}の{近|ちか}くで{騒|さわ}いでいますよ。',
          meaning: {
            vi: 'Nhưng có đứa bé đang đùa nghịch ầm ĩ gần hồ kìa.',
            en: "But there's a child playing noisily near the pond."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'あ、お{母|かあ}さんが{来|き}ました。「{早|はや}く{戻|もど}りなさい」と{言|い}っていますね。',
          meaning: {
            vi: 'A, mẹ bé đến rồi. Chị ấy đang bảo "Quay lại đây mau" kìa.',
            en: 'Oh, the mother is here. She\'s saying, "Come back here right now."'
          }
        },
        {
          speakerId: 'mai',
          ja: 'よかった。あちらはサッカーの{試|し}{合|あい}ですね。',
          meaning: {
            vi: 'May quá. Đằng kia đang có trận bóng đá nhỉ.',
            en: "That's a relief. There's a soccer game over there, isn't there?"
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ。「{走|はし}れ！」「あきらめるな！」と{言|い}っていますよ。{私|わたし}たちも{見|み}に{行|い}きましょう。',
          meaning: {
            vi: 'Ừ. Mọi người đang hô "Chạy đi!", "Đừng bỏ cuộc!" kìa. Chúng mình cũng ra xem đi.',
            en: 'Yes. People are shouting "Run!" and "Don\'t give up!" Let\'s go and watch too.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson33-message',
      title: {
        vi: 'Nhờ nhắn lại',
        en: 'Leaving a message'
      },
      speakers: [
        {
          id: 'takahashi',
          name: '高橋',
          gender: 'male'
        },
        {
          id: 'hayashi',
          name: '林',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'takahashi',
          ja: 'もしもし、{高|たか}{橋|はし}です。{渡|わた}{辺|なべ}さんはいますか？',
          meaning: {
            vi: 'A lô, tôi là Takahashi. Chị Watanabe có ở đó không?',
            en: 'Hello, this is Takahashi. Is Ms. Watanabe there?'
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{今|いま}、{席|せき}を{外|はず}しています。{３０分|さんじゅっぷん}ほどで{戻|もど}ると{言|い}っていました。',
          meaning: {
            vi: 'Bây giờ chị ấy không có ở bàn làm việc. Chị ấy nói khoảng 30 phút nữa sẽ quay lại.',
            en: "She's away from her desk right now. She said she would be back in about 30 minutes."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'そうですか。すみませんが、{渡|わた}{辺|なべ}さんに{会|かい}{議|ぎ}は{３|さん}{時|じ}からだと{伝|つた}えていただけませんか？',
          meaning: {
            vi: 'Vậy à. Phiền chị nhắn giúp chị Watanabe là cuộc họp bắt đầu từ 3 giờ được không?',
            en: "I see. I'm sorry to trouble you, but could you please tell Ms. Watanabe that the meeting starts at three?"
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{３|さん}{時|じ}からですね。わかりました。{伝|つた}えておきます。',
          meaning: {
            vi: 'Từ 3 giờ đúng không? Vâng, tôi sẽ nhắn lại.',
            en: "At three, right? Certainly. I'll let her know."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'それから、{道|みち}が{込|こ}んでいますから、{私|わたし}は{１０分|じゅっぷん}ほど{遅|おく}れるかもしれません。それも{伝|つた}えていただけませんか？',
          meaning: {
            vi: 'Với lại, đường đang đông nên có thể tôi sẽ đến muộn khoảng 10 phút. Chị nhắn giúp cả chuyện đó nữa được không?',
            en: 'Also, the roads are crowded, so I might be about ten minutes late. Could you please tell her that too?'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'わかりました。{気|き}をつけてください。',
          meaning: {
            vi: 'Vâng, tôi hiểu rồi. Anh đi cẩn thận nhé.',
            en: 'Certainly. Please be careful on your way.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Imperative / Prohibitive',
      flashcardSentences: [
        {
          ja: '{危|あぶ}ない！{走|はし}るな。',
          meaning: {
            vi: 'Nguy hiểm! Đừng chạy! (ra lệnh gắt)',
            en: "Watch out! Don't run! (a sharp order)"
          }
        },
        {
          ja: '{頑|がん}{張|ば}れ！',
          meaning: {
            vi: 'Cố lên! (cổ vũ, nói thân mật)',
            en: 'Come on! You can do it! (cheering someone on, casual)'
          }
        }
      ],
      clozes: [
        {
          before: '{危|あぶ}ない！',
          answer: '{逃|に}げろ',
          after: '！',
          distractors: ['{逃|に}げれ', '{逃|に}げよう', '{逃|に}げるな'],
          meaning: {
            vi: 'Nguy hiểm! Chạy đi! (ra lệnh)',
            en: 'Danger! Run! (an order)'
          }
        },
        {
          before: 'エレベーターを',
          answer: '{使|つか}うな',
          after: '。',
          distractors: ['{使|つか}え', '{使|つか}わな', '{使|つか}いな'],
          meaning: {
            vi: 'Không được dùng thang máy.',
            en: "Don't use the elevator."
          }
        },
        {
          before: 'あした、うちへ',
          answer: '{来|こ}い',
          after: 'よ。',
          distractors: ['{来|き}ろ', '{来|く}るな', '{来|こ}よう'],
          meaning: {
            vi: 'Mai đến nhà tớ đi. (bạn bè nam nói với nhau)',
            en: 'Come over to my place tomorrow. (between male friends)'
          }
        }
      ],
      title: {
        vi: 'Ra lệnh và cấm đoán',
        en: 'Giving orders and forbidding'
      },
      explanation: {
        vi: 'Thể mệnh lệnh bắt người nghe làm gì đó, thể cấm chỉ thì không cho người nghe làm ("đừng ...", "cấm ..."). Hai thể này nghe rất gắt, gắt hơn cả V-ないで ください (bài 17) và V-ては いけません (bài 15). Phần lớn là nam giới dùng. Khi đứng ở cuối câu, chúng chỉ dùng trong những trường hợp sau:\n- Nam giới nói với người ít tuổi hơn, cấp dưới, hoặc bố nói với con.\n- Bạn bè nam thân thiết nói với nhau, thường thêm よ cho nhẹ bớt.\n- Lúc gấp, không kịp nói lịch sự: khi có động đất, hỏa hoạn, khi chỉ đạo công việc ở xưởng.\n- Khi hô khẩu lệnh trong giờ tập thể thao.\n- Cổ vũ thi đấu. Lúc này nữ giới cũng dùng.\n- Biển báo, khẩu hiệu.\nĐộng từ chỉ trạng thái như ある, できる, わかる không có thể mệnh lệnh.',
        en: 'The imperative form orders the listener to do something, and the prohibitive form forbids it ("don\'t ...", "no ..."). Both sound very harsh, harsher than V-ないで ください (Lesson 17) and V-ては いけません (Lesson 15). They are mostly used by men. At the end of a sentence, they are used only in these cases:\n- A man speaking to someone younger or lower in rank, or a father to his child.\n- Close male friends, often with よ added to soften it.\n- Emergencies, when there is no time to be polite: an earthquake, a fire, or directing work in a factory.\n- Calling out commands during sports training.\n- Cheering at a game. Women use them here too.\n- Signs and slogans.\nVerbs that show a state, such as ある, できる and わかる, have no imperative form.'
      },
      formTables: [
        {
          title: {
            vi: 'Nhóm I',
            en: 'Group 1'
          },
          summary: {
            vi: 'Mệnh lệnh: đổi âm trước ます từ hàng い sang hàng え. Cấm chỉ: thể nguyên dạng + な.',
            en: 'Imperative: change the sound before ます from the い row to the え row. Prohibitive: dictionary form + な.'
          },
          columns: [
            {
              vi: 'Mệnh lệnh',
              en: 'Imperative'
            },
            {
              vi: 'Cấm chỉ',
              en: 'Prohibitive'
            }
          ],
          rows: [
            {
              label: {
                vi: 'いいます',
                en: 'いいます'
              },
              polite: { ja: '{言|い}え' },
              plain: { ja: '{言|い}うな' }
            },
            {
              label: {
                vi: 'かきます',
                en: 'かきます'
              },
              polite: { ja: '{書|か}け' },
              plain: { ja: '{書|か}くな' }
            },
            {
              label: {
                vi: 'いそぎます',
                en: 'いそぎます'
              },
              polite: { ja: '{急|いそ}げ' },
              plain: { ja: '{急|いそ}ぐな' }
            },
            {
              label: {
                vi: 'だします',
                en: 'だします'
              },
              polite: { ja: '{出|だ}せ' },
              plain: { ja: '{出|だ}すな' }
            },
            {
              label: {
                vi: 'まちます',
                en: 'まちます'
              },
              polite: { ja: '{待|ま}て' },
              plain: { ja: '{待|ま}つな' }
            },
            {
              label: {
                vi: 'あそびます',
                en: 'あそびます'
              },
              polite: { ja: '{遊|あそ}べ' },
              plain: { ja: '{遊|あそ}ぶな' }
            },
            {
              label: {
                vi: 'のみます',
                en: 'のみます'
              },
              polite: { ja: '{飲|の}め' },
              plain: { ja: '{飲|の}むな' }
            },
            {
              label: {
                vi: 'すわります',
                en: 'すわります'
              },
              polite: { ja: '{座|すわ}れ' },
              plain: { ja: '{座|すわ}るな' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm II',
            en: 'Group 2'
          },
          summary: {
            vi: 'Mệnh lệnh: bỏ ます, thêm ろ. Cấm chỉ: thể nguyên dạng + な. Riêng くれます thành くれ.',
            en: 'Imperative: drop ます and add ろ. Prohibitive: dictionary form + な. One exception: くれます becomes くれ.'
          },
          columns: [
            {
              vi: 'Mệnh lệnh',
              en: 'Imperative'
            },
            {
              vi: 'Cấm chỉ',
              en: 'Prohibitive'
            }
          ],
          rows: [
            {
              label: {
                vi: 'にげます',
                en: 'にげます'
              },
              polite: { ja: '{逃|に}げろ' },
              plain: { ja: '{逃|に}げるな' }
            },
            {
              label: {
                vi: 'みます',
                en: 'みます'
              },
              polite: { ja: '{見|み}ろ' },
              plain: { ja: '{見|み}るな' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm III',
            en: 'Group 3'
          },
          summary: {
            vi: 'Mệnh lệnh: học thuộc. Cấm chỉ: thể nguyên dạng + な.',
            en: 'Imperative: learn these by heart. Prohibitive: dictionary form + な.'
          },
          columns: [
            {
              vi: 'Mệnh lệnh',
              en: 'Imperative'
            },
            {
              vi: 'Cấm chỉ',
              en: 'Prohibitive'
            }
          ],
          rows: [
            {
              label: {
                vi: 'します',
                en: 'します'
              },
              polite: { ja: 'しろ' },
              plain: { ja: 'するな' }
            },
            {
              label: {
                vi: 'きます',
                en: 'きます'
              },
              polite: { ja: '{来|こ}い' },
              plain: { ja: '{来|く}るな' }
            }
          ]
        }
      ],
      examples: [
        {
          ja: '{逃|に}げろ！',
          meaning: {
            vi: 'Chạy đi!',
            en: 'Run!'
          }
        },
        {
          ja: 'エレベーターを{使|つか}うな。',
          meaning: {
            vi: 'Không được dùng thang máy.',
            en: "Don't use the elevator."
          }
        },
        {
          ja: 'あした、うちへ{来|こ}いよ。',
          meaning: {
            vi: 'Mai đến nhà tớ đi. (bạn bè nam nói với nhau)',
            en: 'Come over to my place tomorrow. (between male friends)'
          }
        },
        {
          ja: '{止|と}まれ。',
          meaning: {
            vi: 'Dừng lại. (biển báo)',
            en: 'Stop. (sign)'
          }
        },
        {
          ja: '{入|はい}るな。',
          meaning: {
            vi: 'Cấm vào. (biển báo)',
            en: 'Do not enter. (sign)'
          }
        }
      ]
    },
    {
      pattern: 'V-ます なさい',
      flashcardSentences: [
        {
          ja: '{早|はや}く{起|お}きなさい。',
          meaning: {
            vi: 'Dậy mau đi con.',
            en: 'Get up now. (a parent to a child)'
          }
        }
      ],
      clozes: [
        {
          before: '{早|はや}く{勉|べん}{強|きょう}',
          answer: 'しなさい',
          after: '。',
          distractors: ['しろなさい', 'するなさい', 'してなさい'],
          meaning: {
            vi: 'Mau học bài đi con.',
            en: 'Hurry up and study. (a parent to a child)'
          }
        },
        {
          before: '{早|はや}く{寝|ね}',
          answer: 'なさい',
          after: '。',
          distractors: ['ろ', 'るな', 'るなさい'],
          meaning: {
            vi: 'Con đi ngủ sớm đi. (mẹ nói với con, nhẹ hơn thể mệnh lệnh)',
            en: 'Go to bed early. (a mother to her child, softer than the imperative form)'
          }
        },
        {
          before: '{野|や}{菜|さい}も',
          answer: '{食|た}べ',
          after: 'なさい。',
          distractors: ['{食|た}べる', '{食|た}べて', '{食|た}べろ'],
          meaning: {
            vi: 'Con ăn cả rau nữa đi.',
            en: 'Eat your vegetables too. (a parent to a child)'
          }
        }
      ],
      title: {
        vi: 'Mệnh lệnh nhẹ (〜なさい)',
        en: 'Soft command (〜なさい)'
      },
      explanation: {
        vi: 'Bỏ ます rồi thêm なさい. Bố mẹ dùng để bảo con, thầy cô dùng để bảo học sinh, và mẫu này cũng hay gặp trong đề bài. Nghe nhẹ hơn thể mệnh lệnh nên nữ giới thường dùng mẫu này hơn, nhưng vẫn không dùng với người trên.',
        en: 'Drop ます and add なさい. Parents use it with their children and teachers with their students, and it is also common in test instructions. It sounds softer than the imperative form, so women tend to use it instead, but it is still not used with people above you.'
      },
      examples: [
        {
          ja: '{勉|べん}{強|きょう}しなさい。',
          meaning: {
            vi: 'Con học bài đi.',
            en: 'Do your studying. (a parent to a child)'
          }
        },
        {
          ja: '{席|せき}に{戻|もど}りなさい。',
          meaning: {
            vi: 'Các em về chỗ đi. (cô giáo nói với học sinh)',
            en: 'Go back to your seats. (a teacher to students)'
          }
        }
      ]
    },
    {
      pattern: '～と {書|か}いて あります / ～と {読|よ}みます',
      flashcardSentences: [
        {
          ja: 'この{漢|かん}{字|じ}は「やま」と{読|よ}みます。',
          meaning: {
            vi: 'Chữ Hán này đọc là "やま".',
            en: 'This kanji is read "やま".'
          }
        },
        {
          ja: 'あそこに「{止|と}まれ」と{書|か}いてあります。',
          meaning: {
            vi: 'Ở đằng kia có ghi "Dừng lại".',
            en: 'It says "Stop" over there.'
          }
        }
      ],
      clozes: [
        {
          before: 'あそこに「{止|と}まれ」',
          answer: 'と',
          after: '{書|か}いてあります。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Ở đằng kia có ghi "Dừng lại".',
            en: 'It says "Stop" over there.'
          }
        },
        {
          before: 'あの{漢|かん}{字|じ}は',
          answer: '{何|なん}',
          after: 'と{読|よ}むんですか？',
          distractors: ['どう', 'どこ', 'だれ'],
          meaning: {
            vi: 'Chữ Hán kia đọc là gì vậy?',
            en: 'How do you read that kanji over there?'
          }
        },
        {
          before: '{入|いり}{口|ぐち}に「{禁|きん}{煙|えん}」と{書|か}いて',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'おきます', 'しまいます'],
          meaning: {
            vi: 'Ở lối vào có ghi "Cấm hút thuốc".',
            en: 'It says "No smoking" at the entrance.'
          }
        }
      ],
      title: {
        vi: 'Viết là gì, đọc là gì',
        en: 'What it says, how it is read'
      },
      explanation: {
        vi: 'Trợ từ と đứng sau nội dung được viết hoặc cách đọc, giống と trong ～と {言|い}います (bài 21).\n- Nơi chốn に ～と {書|か}いて あります: ở đâu có viết gì.\n- Chữ は ～と {読|よ}みます: chữ nào đọc là gì.\nỞ bài 30, N が {書|か}いて あります cho biết có N (tên, số...) được viết ở đó. Còn ～と {書|か}いて あります cho biết nguyên văn những gì được viết.',
        en: 'The particle と comes after what is written or how it is read, like the と in ～と {言|い}います (Lesson 21).\n- Place に ～と {書|か}いて あります: it says ... at a place.\n- Word は ～と {読|よ}みます: a word is read ...\nIn Lesson 30, N が {書|か}いて あります told you that N (a name, a number, ...) is written there. ～と {書|か}いて あります gives the exact words that are written.'
      },
      examples: [
        {
          ja: 'あそこに「{止|と}まれ」と{書|か}いてあります。',
          meaning: {
            vi: 'Ở đằng kia có ghi "Dừng lại".',
            en: 'It says "Stop" over there.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi thì đặt {何|なん} trước と: {何|なん}と {書|か}いて ありますか, {何|なん}と {読|よ}みますか.',
          en: 'To ask, put {何|なん} before と: {何|なん}と {書|か}いて ありますか, {何|なん}と {読|よ}みますか.'
        },
        examples: [
          {
            ja: 'あの{漢|かん}{字|じ}は{何|なん}と{読|よ}むんですか？',
            meaning: {
              vi: 'Chữ Hán kia đọc là gì vậy?',
              en: 'How do you read that kanji over there?'
            },
            dialogueGroup: 'qa-33-3-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '「いりぐち」と{読|よ}みます。',
            meaning: {
              vi: 'Đọc là "いりぐち".',
              en: 'It is read "いりぐち".'
            },
            dialogueGroup: 'qa-33-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'X は Y という {意|い}{味|み}です',
      flashcardSentences: [
        {
          ja: '「{禁|きん}{煙|えん}」はたばこを{吸|す}うなという{意|い}{味|み}です。',
          meaning: {
            vi: '"禁煙" nghĩa là cấm hút thuốc.',
            en: '"禁煙" means "no smoking".'
          }
        },
        {
          ja: 'この{漢|かん}{字|じ}はどういう{意|い}{味|み}ですか？',
          meaning: {
            vi: 'Chữ Hán này nghĩa là gì?',
            en: 'What does this kanji mean?'
          }
        }
      ],
      clozes: [
        {
          before: '「{立|たち}{入|いり}{禁|きん}{止|し}」は{入|はい}るな',
          answer: 'という',
          after: '{意|い}{味|み}です。',
          distractors: ['と', 'といって', 'の'],
          meaning: {
            vi: '"立入禁止" nghĩa là cấm vào.',
            en: '"立入禁止" means "do not enter".'
          }
        },
        {
          before: 'このマークは',
          answer: 'どういう',
          after: '{意|い}{味|み}ですか？',
          distractors: ['どう', 'どの', 'どうして'],
          meaning: {
            vi: 'Ký hiệu này nghĩa là gì?',
            en: 'What does this symbol mean?'
          }
        },
        {
          before: '「{使|し}{用|よう}{中|ちゅう}」は{今|いま}{使|つか}っているという',
          answer: '{意|い}{味|み}',
          after: 'です。',
          distractors: ['{名|な}{前|まえ}', 'もの', 'よう'],
          meaning: {
            vi: '"使用中" nghĩa là hiện đang có người dùng.',
            en: '"使用中" means that someone is using it now.'
          }
        }
      ],
      title: {
        vi: 'Giải thích nghĩa (〜という意味です)',
        en: 'Explaining a meaning (〜という意味です)'
      },
      explanation: {
        vi: 'Dùng để giải thích nghĩa của một từ, ký hiệu hay biển báo. Y là câu ở thể thường, thể mệnh lệnh hoặc thể cấm chỉ, không dùng です, ます. という vốn là と {言|い}います ở thể nguyên dạng (と {言|い}う), nhưng trong mẫu này viết bằng hiragana.',
        en: 'Used to explain what a word, symbol or sign means. Y is a sentence in the plain form, the imperative form or the prohibitive form, never with です or ます. という comes from the dictionary form of と {言|い}います (と {言|い}う), but in this pattern it is written in hiragana.'
      },
      examples: [
        {
          ja: '「{立|たち}{入|いり}{禁|きん}{止|し}」は{入|はい}るなという{意|い}{味|み}です。',
          meaning: {
            vi: '"立入禁止" nghĩa là cấm vào.',
            en: '"立入禁止" means "do not enter".'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi nghĩa thì dùng どういう {意|い}{味|み}ですか.',
          en: 'To ask what something means, use どういう {意|い}{味|み}ですか.'
        },
        examples: [
          {
            ja: 'このマークはどういう{意|い}{味|み}ですか？',
            meaning: {
              vi: 'Ký hiệu này nghĩa là gì?',
              en: 'What does this symbol mean?'
            },
            dialogueGroup: 'qa-33-4-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: 'リサイクルできるという{意|い}{味|み}です。',
            meaning: {
              vi: 'Nghĩa là tái chế được.',
              en: 'It means it can be recycled.'
            },
            dialogueGroup: 'qa-33-4-1',
            speaker: {
              name: '田中',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: '「～」/ Plain form + と {言|い}って いました',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんはあした{来|こ}られないと{言|い}っていました。',
          meaning: {
            vi: 'Anh Tanaka nói ngày mai không đến được. (nhắn lại lời anh ấy)',
            en: "Mr. Tanaka said he can't come tomorrow. (passing on what he said)"
          }
        }
      ],
      clozes: [
        {
          before: 'グプタさんは、{会|かい}{議|ぎ}は{３|さん}{時|じ}から',
          answer: 'だ',
          after: 'と{言|い}っていました。',
          distractors: ['な', 'です', 'の'],
          meaning: {
            vi: 'Anh Gupta nói cuộc họp bắt đầu từ 3 giờ.',
            en: 'Mr. Gupta said the meeting starts at three.'
          }
        },
        {
          before: '{田|た}{中|なか}さんはあしたの{会|かい}{議|ぎ}に{出|しゅっ}{席|せき}しないと',
          answer: '{言|い}っていました',
          after: '。',
          distractors: ['{言|い}いましょう', '{言|い}っていません', '{言|い}ってください'],
          meaning: {
            vi: 'Anh Tanaka nói sẽ không dự cuộc họp ngày mai. (nhắn lại lời anh ấy)',
            en: "Mr. Tanaka said he won't attend tomorrow's meeting. (passing on what he said)"
          }
        },
        {
          before: 'ミラーさんは{３０分|さんじゅっぷん}ほどで{戻|もど}る',
          answer: 'と',
          after: '{言|い}っていました。',
          distractors: ['を', 'に', 'が'],
          meaning: {
            vi: 'Anh Miller nói khoảng 30 phút nữa sẽ quay lại.',
            en: 'Mr. Miller said he would be back in about 30 minutes.'
          }
        }
      ],
      title: {
        vi: 'Nhắn lại lời người khác (〜と言っていました)',
        en: 'Passing on what someone said (〜と言っていました)'
      },
      explanation: {
        vi: 'Dùng để nhắn lại cho người nghe lời của người thứ ba. ～と {言|い}いました (bài 21) thì chỉ thuật lại ai đó đã nói gì. Trước と là:\n- Nguyên văn lời nói, đặt trong 「」.\n- Ý chính của lời nói, ở thể thường.',
        en: "Used to pass on a third person's words to the listener. ～と {言|い}いました (Lesson 21) only reports what someone said. Before と comes one of these:\n- The exact words, in 「」.\n- The main point of what was said, in the plain form."
      },
      examples: [
        {
          ja: '{田|た}{中|なか}さんは「あした{休|やす}みます」と{言|い}っていました。',
          meaning: {
            vi: 'Anh Tanaka nói: "Ngày mai tôi nghỉ."',
            en: 'Mr. Tanaka said, "I\'m taking tomorrow off."'
          }
        },
        {
          ja: '{田|た}{中|なか}さんはあした{休|やす}むと{言|い}っていました。',
          meaning: {
            vi: 'Anh Tanaka nói ngày mai anh ấy nghỉ.',
            en: "Mr. Tanaka said he's taking tomorrow off."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi thì dùng {何|なん}と {言|い}って いましたか.',
          en: 'To ask, use {何|なん}と {言|い}って いましたか.'
        },
        examples: [
          {
            ja: '{鈴|すず}{木|き}さんは{何|なん}と{言|い}っていましたか？',
            meaning: {
              vi: 'Anh Suzuki nói gì vậy?',
              en: 'What did Mr. Suzuki say?'
            },
            dialogueGroup: 'qa-33-5-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{会|かい}{議|ぎ}に{出|しゅっ}{席|せき}できないと{言|い}っていました。',
            meaning: {
              vi: 'Anh ấy nói là không dự họp được.',
              en: "He said he can't attend the meeting."
            },
            dialogueGroup: 'qa-33-5-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'グプタさんはいますか？',
            meaning: {
              vi: 'Anh Gupta có ở đây không?',
              en: 'Is Mr. Gupta here?'
            },
            dialogueGroup: 'qa-33-5-2',
            speaker: {
              name: '客',
              gender: 'male'
            }
          },
          {
            ja: '{今|いま}、{出|で}かけています。{３０分|さんじゅっぷん}ほどで{戻|もど}ると{言|い}っていました。',
            meaning: {
              vi: 'Anh ấy ra ngoài rồi. Anh ấy nói khoảng 30 phút nữa sẽ quay lại.',
              en: "He's out right now. He said he would be back in about 30 minutes."
            },
            dialogueGroup: 'qa-33-5-2',
            speaker: {
              name: '受付',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: '「～」/ Plain form + と {伝|つた}えて いただけませんか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんに{会|かい}{議|ぎ}は{３|さん}{時|じ}からだと{伝|つた}えていただけませんか？',
          meaning: {
            vi: 'Anh/Chị nhắn giúp anh Tanaka là cuộc họp từ 3 giờ được không ạ?',
            en: 'Could you please tell Mr. Tanaka that the meeting starts at three?'
          }
        }
      ],
      clozes: [
        {
          before: '{渡|わた}{辺|なべ}さん',
          answer: 'に',
          after: 'パーティーは{６|ろく}{時|じ}からだと{伝|つた}えていただけませんか？',
          distractors: ['を', 'が', 'で'],
          meaning: {
            vi: 'Anh/Chị nhắn giúp chị Watanabe là bữa tiệc bắt đầu từ 6 giờ được không ạ?',
            en: 'Could you please tell Ms. Watanabe that the party starts at six?'
          }
        },
        {
          before: '{部|ぶ}{長|ちょう}に{１０分|じゅっぷん}ほど{遅|おく}れると{伝|つた}えて',
          answer: 'いただけませんか',
          after: '？',
          distractors: ['いただきませんか', 'もらいませんか', 'くれましたか'],
          meaning: {
            vi: 'Anh/Chị nhắn giúp trưởng phòng là tôi sẽ đến muộn khoảng 10 phút được không ạ?',
            en: "Could you please tell the department manager that I'll be about ten minutes late?"
          }
        },
        {
          before:
            '「{課|か}{長|ちょう}に{電|でん}{話|わ}があったと{伝|つた}えていただけませんか？」「わかりました。{伝|つた}えて',
          answer: 'おきます',
          after: '。」',
          distractors: ['あります', 'しまいます', 'ください'],
          meaning: {
            vi: 'Anh/Chị nhắn giúp tổ trưởng là có điện thoại gọi đến được không ạ? - Vâng, tôi sẽ nhắn lại.',
            en: "Could you please tell the section chief that there was a phone call? - Certainly. I'll pass it on."
          }
        }
      ],
      title: {
        vi: 'Nhờ nhắn lại (〜と伝えていただけませんか)',
        en: 'Asking someone to pass on a message (〜と伝えていただけませんか)'
      },
      explanation: {
        vi: 'Dùng khi lịch sự nhờ người nghe nhắn lại cho người khác, ghép từ {伝|つた}えます và V-て いただけませんか (bài 26). Người nhận lời nhắn đi với に. Trước と là nguyên văn trong 「」 hoặc ý chính ở thể thường, giống ～と {言|い}って いました.',
        en: 'A polite way to ask the listener to pass on a message, made from {伝|つた}えます and V-て いただけませんか (Lesson 26). The person who gets the message takes に. Before と comes either the exact words in 「」 or the main point in the plain form, as with ～と {言|い}って いました.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Nhận lời thì nói わかりました. {伝|つた}えて おきます, hoặc nhắc lại nội dung để kiểm tra. Không giúp được thì nói すみません、ちょっと……',
          en: "To agree, say わかりました. {伝|つた}えて おきます, or repeat the message to check it. If you can't help, say すみません、ちょっと……"
        },
        examples: [
          {
            ja: 'すみませんが、{渡|わた}{辺|なべ}さんにあしたのパーティーは{６|ろく}{時|じ}からだと{伝|つた}えていただけませんか？',
            meaning: {
              vi: 'Phiền chị nhắn giúp chị Watanabe là bữa tiệc ngày mai bắt đầu từ 6 giờ được không?',
              en: "I'm sorry to trouble you, but could you please tell Ms. Watanabe that tomorrow's party starts at six?"
            },
            dialogueGroup: 'qa-33-6-1',
            speaker: {
              name: '高橋',
              gender: 'male'
            }
          },
          {
            ja: 'わかりました。{６|ろく}{時|じ}からですね。',
            meaning: {
              vi: 'Vâng. Từ 6 giờ đúng không?',
              en: 'Certainly. At six, right?'
            },
            dialogueGroup: 'qa-33-6-1',
            speaker: {
              name: '林',
              gender: 'female'
            }
          },
          {
            ja: 'ワンさんに「あとで{電|でん}{話|わ}をください」と{伝|つた}えていただけませんか？',
            meaning: {
              vi: 'Anh nhắn giúp anh Wang là "Lát nữa gọi điện cho tôi nhé" được không?',
              en: 'Could you please tell Mr. Wang, "Please call me later"?'
            },
            dialogueGroup: 'qa-33-6-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: 'はい。{伝|つた}えておきます。',
            meaning: {
              vi: 'Vâng, tôi sẽ nhắn lại.',
              en: "Yes, I'll pass it on."
            },
            dialogueGroup: 'qa-33-6-2',
            speaker: {
              name: '受付',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
