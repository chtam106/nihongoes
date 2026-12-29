import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 31 (volitional, 〜と思っています, つもり, 予定, まだ〜ていません). */
export const n4Lesson31: Lesson<Bilingual> = {
  id: 'lesson-31',
  number: 31,
  title: {
    vi: 'Sang năm tôi định đi du học',
    en: "I'm thinking of studying abroad next year"
  },
  focus: {
    vi: 'Rủ bạn bè làm gì bằng thể ý định, nói ý định với 〜と思っています và つもりです, nói việc đã lên lịch với 予定です, việc vẫn chưa làm với まだ〜ていません, và dùng động từ bỏ ます làm danh từ.',
    en: 'Suggest things to friends with the volitional form, talk about intentions with 〜と思っています and つもりです, scheduled plans with 予定です, things not done yet with まだ〜ていません, and use verbs without ます as nouns.'
  },
  vocab: [
    {
      word: '{続|つづ}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tiếp tục',
        en: 'to continue'
      }
    },
    {
      word: '{見|み}つけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tìm thấy, tìm ra [仕事を～: việc làm]',
        en: 'to find [仕事を～: a job]'
      }
    },
    {
      word: '{取|と}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xin (nghỉ) [休みを～: xin nghỉ]',
        en: 'to take (time off) [休みを～: to take time off]'
      }
    },
    {
      word: '{受|う}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dự (thi) [試験を～: dự thi, đi thi]',
        en: 'to take (an exam) [試験を～: to take an exam]'
      }
    },
    {
      word: '{申|もう}し{込|こ}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đăng ký',
        en: 'to apply, to sign up'
      }
    },
    {
      word: '{休|きゅう}{憩|けい}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nghỉ giải lao',
        en: 'to take a break'
      }
    },
    {
      word: '{連|れん}{休|きゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kỳ nghỉ dài (mấy ngày nghỉ liền nhau)',
        en: 'long holiday (several days off in a row)'
      }
    },
    {
      word: '{作|さく}{文|ぶん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bài tập làm văn',
        en: 'composition, essay (for school)'
      }
    },
    {
      word: '{発|はっ}{表|ぴょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bài thuyết trình, việc công bố [～します: thuyết trình, công bố]',
        en: 'presentation, announcement [～します: to present, to announce]'
      }
    },
    {
      word: '{展|てん}{覧|らん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'triển lãm',
        en: 'exhibition'
      }
    },
    {
      word: '{結|けっ}{婚|こん}{式|しき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lễ cưới',
        en: 'wedding ceremony'
      }
    },
    {
      word: 'お{葬|そう}{式|しき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đám tang',
        en: 'funeral'
      }
    },
    {
      word: '{式|しき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lễ, nghi lễ',
        en: 'ceremony'
      }
    },
    {
      word: '{本|ほん}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trụ sở chính, tổng công ty',
        en: 'head office, headquarters'
      }
    },
    {
      word: '{支|し}{店|てん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chi nhánh',
        en: 'branch office'
      }
    },
    {
      word: '{教|きょう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà thờ',
        en: 'church'
      }
    },
    {
      word: '{大|だい}{学|がく}{院|いん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cao học',
        en: 'graduate school'
      }
    },
    {
      word: '{動|どう}{物|ぶつ}{園|えん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sở thú',
        en: 'zoo'
      }
    },
    {
      word: '{温|おん}{泉|せん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'suối nước nóng',
        en: 'hot spring'
      }
    },
    {
      word: '{帰|かえ}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lượt về, lúc về, đường về',
        en: 'the way back, return trip'
      }
    },
    {
      word: 'お{子|こ}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con (của người khác)',
        en: "child (someone else's)"
      }
    },
    {
      word: '～{号|ごう}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'số ~ (số hiệu chuyến tàu; のぞみ １２号: tàu Nozomi số 12)',
        en: 'No. ~ (train number; のぞみ １２号: Nozomi No. 12)'
      }
    },
    {
      word: '～の{方|ほう}',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'phía ~, hướng ~',
        en: 'toward ~, the direction of ~'
      }
    },
    {
      word: '{残|のこ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ở lại (không đi, không về); còn lại, còn thừa',
        en: 'to stay behind (not leave or go home); to remain, to be left over'
      }
    },
    {
      word: '{入|にゅう}{学|がく}{試|し}{験|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kỳ thi đầu vào',
        en: 'entrance exam'
      }
    },
    {
      word: '{月|つき}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'mỗi tháng (月に ２回: mỗi tháng hai lần)',
        en: 'per month, a month (月に ２回: twice a month)'
      }
    },
    {
      word: '{村|むら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'làng',
        en: 'village'
      }
    },
    {
      word: '{卒|そつ}{業|ぎょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tốt nghiệp',
        en: 'to graduate'
      }
    },
    {
      word: '{映|えい}{画|が}{館|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'rạp chiếu phim',
        en: 'movie theater'
      }
    },
    {
      word: '{閉|と}じます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhắm (mắt)',
        en: 'to close (your eyes)'
      }
    },
    {
      word: '{都|と}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thành phố lớn, đô thị',
        en: 'big city, urban area'
      }
    }
  ],
  phrases: [
    {
      word: 'ちょっと{休|やす}まない？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Nghỉ một chút không? (nói thân mật)',
        en: 'Shall we rest a bit? (casual)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson31-transfer',
      title: {
        vi: 'Chuyển công tác một mình',
        en: 'Transferring without the family'
      },
      summary: {
        vi: 'Anh Ogawa kể với thầy Yamada về việc sắp chuyển đến Osaka làm việc.',
        en: 'Mr. Ogawa tells Mr. Yamada about his upcoming job transfer to Osaka.'
      },
      speakers: [
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        },
        {
          id: 'ogawa',
          name: '小川',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: '{小|お}{川|がわ}さん、{連|れん}{休|きゅう}はどこか{行|い}きますか？',
          meaning: {
            vi: 'Anh Ogawa, kỳ nghỉ dài này anh có đi đâu không?',
            en: 'Mr. Ogawa, are you going anywhere over the long holiday?'
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'いいえ。{来|らい}{月|げつ}、{大|おお}{阪|さか}の{本|ほん}{社|しゃ}に{転|てん}{勤|きん}しますから、{連|れん}{休|きゅう}は{引|ひ}っ{越|こ}しの{準|じゅん}{備|び}をする{予|よ}{定|てい}です。',
          meaning: {
            vi: 'Không. Tháng sau tôi chuyển công tác về trụ sở chính ở Osaka, nên kỳ nghỉ này tôi sẽ chuẩn bị chuyển nhà.',
            en: "No. I'm being transferred to the head office in Osaka next month, so I plan to spend the holiday getting ready to move."
          }
        },
        {
          speakerId: 'yamada',
          ja: 'えっ、{転|てん}{勤|きん}するんですか？ご{家|か}{族|ぞく}もいっしょに{行|い}くんですか？',
          meaning: {
            vi: 'Ơ, anh chuyển công tác à? Gia đình anh có đi cùng không?',
            en: "Oh, you're being transferred? Is your family going with you?"
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'いいえ、{妻|つま}と{息|むす}{子|こ}は{東|とう}{京|きょう}に{残|のこ}ります。「いっしょに{行|い}こう」と{言|い}いましたが、{来|らい}{年|ねん}、{息|むす}{子|こ}が{大|だい}{学|がく}の{入|にゅう}{学|がく}{試|し}{験|けん}を{受|う}けるんです。',
          meaning: {
            vi: 'Không, vợ và con trai tôi ở lại Tokyo. Tôi có rủ "Cả nhà cùng đi nhé", nhưng sang năm con trai tôi thi đại học.',
            en: 'No, my wife and son are staying in Tokyo. I said, "Let\'s go together," but my son is taking his college entrance exams next year.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{大|おお}{阪|さか}のアパートはもう{決|き}めましたか？',
          meaning: {
            vi: 'Vậy à. Anh đã chọn được căn hộ ở Osaka chưa?',
            en: 'I see. Have you decided on an apartment in Osaka yet?'
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'いいえ、まだ{決|き}めていません。{今|こん}{度|ど}の{週|しゅう}{末|まつ}に{探|さが}しに{行|い}くつもりです。',
          meaning: {
            vi: 'Chưa, tôi vẫn chưa chọn. Cuối tuần tới tôi định đi tìm.',
            en: "No, I haven't decided yet. I intend to go looking for one this coming weekend."
          }
        },
        {
          speakerId: 'yamada',
          ja: '{大|たい}{変|へん}ですね。{東|とう}{京|きょう}へはときどき{帰|かえ}りますか？',
          meaning: {
            vi: 'Vất vả quá nhỉ. Thỉnh thoảng anh có về Tokyo không?',
            en: 'That sounds tough. Will you come back to Tokyo sometimes?'
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'ええ。{月|つき}に{２|に}{回|かい}、{帰|かえ}ろうと{思|おも}っています。',
          meaning: {
            vi: 'Có, tôi định mỗi tháng về hai lần.',
            en: "Yes, I'm thinking of coming back twice a month."
          }
        },
        {
          speakerId: 'yamada',
          ja: 'じゃ、{帰|かえ}りの{新|しん}{幹|かん}{線|せん}は{早|はや}く{予|よ}{約|やく}しておかないといけませんね。{週|しゅう}{末|まつ}は{人|ひと}が{多|おお}いですから。',
          meaning: {
            vi: 'Vậy thì anh phải đặt sớm vé Shinkansen lượt về đấy. Cuối tuần đông người lắm.',
            en: "Then you'll have to reserve your return Shinkansen early. There are a lot of people on weekends."
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'そうですね。ありがとうございます。',
          meaning: {
            vi: 'Đúng vậy nhỉ. Cảm ơn anh.',
            en: "That's true. Thank you."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-volitional',
      flashcardSentences: [
        {
          ja: 'もう{遅|おそ}いから、{帰|かえ}ろう。',
          meaning: {
            vi: 'Muộn rồi, mình về thôi. (nói thân mật)',
            en: "It's late, so let's go home. (casual)"
          }
        }
      ],
      clozes: [
        {
          before: '「ちょっと{休|やす}まない？」「うん、',
          answer: '{休|やす}もう',
          after: '。」',
          distractors: ['{休|やす}みよう', '{休|やす}むよう', '{休|やす}ろう'],
          meaning: {
            vi: 'Nghỉ một chút không? - Ừ, nghỉ thôi. (nói thân mật)',
            en: "Shall we rest a bit? - Yeah, let's rest. (casual)"
          }
        },
        {
          before: 'あした、いっしょに{映|えい}{画|が}を',
          answer: '{見|み}よう',
          after: '。',
          distractors: ['{見|み}ろう', '{見|み}おう', '{見|み}るよう'],
          meaning: {
            vi: 'Mai mình cùng đi xem phim nhé. (nói thân mật)',
            en: "Let's see a movie together tomorrow. (casual)"
          }
        },
        {
          before: 'この{店|みせ}、おいしいね。また',
          answer: 'こよう',
          after: '。',
          distractors: ['きよう', 'くよう', 'こられよう'],
          meaning: {
            vi: 'Quán này ngon nhỉ. Hôm nào mình lại đến nhé. (nói thân mật)',
            en: "The food here is good, isn't it? Let's come again. (casual)"
          }
        }
      ],
      title: {
        vi: 'Thể ý định',
        en: 'Volitional form'
      },
      explanation: {
        vi: 'Thể ý định là dạng thân mật của V-ましょう (bài 6), dùng để rủ bạn bè, người nhà cùng làm việc gì. Cách chia xem bảng bên dưới.\nThêm か ở cuối thì thành dạng thân mật của V-ましょうか, dùng để đề nghị làm giúp người nghe (bài 14) hoặc rủ cùng làm (bài 22). Câu hỏi thân mật thường không có か (bài 20), nhưng ở đây phải giữ か, vì bỏ か thì không còn là câu hỏi.',
        en: 'The volitional form is the casual form of V-ましょう (Lesson 6). Use it to suggest doing something together to friends or family. See the table below for how to make it.\nAdd か at the end and it becomes the casual form of V-ましょうか, used to offer to do something for the listener (Lesson 14) or to suggest doing something together (Lesson 22). Casual questions usually have no か (Lesson 20), but here you must keep it, because without か it is no longer a question.'
      },
      formTables: [
        {
          title: {
            vi: 'Nhóm I',
            en: 'Group 1'
          },
          summary: {
            vi: 'Đổi âm trước ます từ hàng い sang hàng お, bỏ ます rồi thêm う.',
            en: 'Change the sound before ます from the い row to the お row, drop ます and add う.'
          },
          rows: [
            {
              label: {
                vi: 'かいます (mua)',
                en: 'かいます (buy)'
              },
              polite: { ja: '{買|か}いましょう' },
              plain: { ja: '{買|か}おう' }
            },
            {
              label: {
                vi: 'かきます',
                en: 'かきます'
              },
              polite: { ja: '{書|か}きましょう' },
              plain: { ja: '{書|か}こう' }
            },
            {
              label: {
                vi: 'およぎます',
                en: 'およぎます'
              },
              polite: { ja: '{泳|およ}ぎましょう' },
              plain: { ja: '{泳|およ}ごう' }
            },
            {
              label: {
                vi: 'はなします',
                en: 'はなします'
              },
              polite: { ja: '{話|はな}しましょう' },
              plain: { ja: '{話|はな}そう' }
            },
            {
              label: {
                vi: 'まちます',
                en: 'まちます'
              },
              polite: { ja: '{待|ま}ちましょう' },
              plain: { ja: '{待|ま}とう' }
            },
            {
              label: {
                vi: 'あそびます',
                en: 'あそびます'
              },
              polite: { ja: '{遊|あそ}びましょう' },
              plain: { ja: '{遊|あそ}ぼう' }
            },
            {
              label: {
                vi: 'よみます',
                en: 'よみます'
              },
              polite: { ja: '{読|よ}みましょう' },
              plain: { ja: '{読|よ}もう' }
            },
            {
              label: {
                vi: 'かえります',
                en: 'かえります'
              },
              polite: { ja: '{帰|かえ}りましょう' },
              plain: { ja: '{帰|かえ}ろう' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm II',
            en: 'Group 2'
          },
          summary: {
            vi: 'Bỏ ます, thêm よう.',
            en: 'Drop ます and add よう.'
          },
          rows: [
            {
              label: {
                vi: 'たべます',
                en: 'たべます'
              },
              polite: { ja: '{食|た}べましょう' },
              plain: { ja: '{食|た}べよう' }
            },
            {
              label: {
                vi: 'みます',
                en: 'みます'
              },
              polite: { ja: '{見|み}ましょう' },
              plain: { ja: '{見|み}よう' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm III',
            en: 'Group 3'
          },
          summary: {
            vi: 'Học thuộc.',
            en: 'Learn these by heart.'
          },
          rows: [
            {
              label: {
                vi: 'きます',
                en: 'きます'
              },
              polite: { ja: '{来|き}ましょう' },
              plain: { ja: '{来|こ}よう' }
            },
            {
              label: {
                vi: 'します',
                en: 'します'
              },
              polite: { ja: 'しましょう' },
              plain: { ja: 'しよう' }
            }
          ]
        }
      ],
      examples: [
        {
          ja: 'もう{遅|おそ}いから、{帰|かえ}ろう。',
          meaning: {
            vi: 'Muộn rồi, mình về thôi.',
            en: "It's late, so let's go home."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'ちょっと{休|やす}まない？',
            meaning: {
              vi: 'Nghỉ một chút không?',
              en: 'Shall we rest a bit?'
            },
            dialogueGroup: 'qa-31-1-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'うん、{休|やす}もう。',
            meaning: {
              vi: 'Ừ, nghỉ thôi.',
              en: "Yeah, let's rest."
            },
            dialogueGroup: 'qa-31-1-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: '{荷|に}{物|もつ}、{多|おお}いね。{手|て}{伝|つだ}おうか？',
            meaning: {
              vi: 'Cậu nhiều đồ nhỉ. Để tớ giúp nhé?',
              en: "You've got a lot of bags. Want me to help?"
            },
            dialogueGroup: 'qa-31-1-2',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'うん、ありがとう。',
            meaning: {
              vi: 'Ừ, cảm ơn cậu.',
              en: 'Yeah, thanks.'
            },
            dialogueGroup: 'qa-31-1-2',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-volitional と {思|おも}っています',
      flashcardSentences: [
        {
          ja: '{来|らい}{年|ねん}、{日|に}{本|ほん}へ{留|りゅう}{学|がく}しようと{思|おも}っています。',
          meaning: {
            vi: 'Sang năm tôi định đi du học Nhật. (đang dự tính)',
            en: "I'm thinking of going to Japan to study next year."
          }
        }
      ],
      clozes: [
        {
          before: '{週|しゅう}{末|まつ}は{海|うみ}へ',
          answer: '{行|い}こう',
          after: 'と{思|おも}っています。',
          distractors: ['{行|い}きよう', '{行|い}くよう', '{行|い}こ'],
          meaning: {
            vi: 'Cuối tuần tôi định đi biển.',
            en: "I'm thinking of going to the beach this weekend."
          }
        },
        {
          before:
            '{来|らい}{年|ねん}、{大|だい}{学|がく}{院|いん}の{試|し}{験|けん}を{受|う}けよう',
          answer: 'と',
          after: '{思|おも}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Sang năm tôi định thi cao học.',
            en: "I'm thinking of taking the graduate school exam next year."
          }
        },
        {
          before: '{弟|おとうと}は{外|がい}{国|こく}で{働|はたら}こうと',
          answer: '{思|おも}っています',
          after: '。',
          distractors: ['{思|おも}います', '{思|おも}いましょう', '{思|おも}っていません'],
          meaning: {
            vi: 'Em trai tôi định làm việc ở nước ngoài.',
            en: 'My younger brother is thinking of working abroad.'
          }
        }
      ],
      title: {
        vi: 'Ý định đã có (〜と思っています)',
        en: 'An intention you already have (〜と思っています)'
      },
      explanation: {
        vi: 'Thể ý định + と {思|おも}っています nói ý định đã có từ trước và bây giờ vẫn giữ. と {思|おも}います cũng nói ý định, nhưng là điều vừa quyết định lúc nói.\nNói ý định của người khác thì chỉ dùng と {思|おも}っています.',
        en: "The volitional form + と {思|おも}っています is for an intention you have had for some time and still have now. と {思|おも}います also expresses an intention, but one you have just decided on as you speak.\nTo talk about someone else's intention, use only と {思|おも}っています."
      },
      examples: [
        {
          ja: '{週|しゅう}{末|まつ}は{海|うみ}へ{行|い}こうと{思|おも}っています。',
          meaning: {
            vi: 'Cuối tuần tôi định đi biển.',
            en: "I'm thinking of going to the beach this weekend."
          }
        },
        {
          ja: 'タワポンさんは{日|に}{本|ほん}で{働|はたら}こうと{思|おも}っています。',
          meaning: {
            vi: 'Anh Thawaphon định làm việc ở Nhật.',
            en: 'Thawaphon is thinking of working in Japan.'
          }
        },
        {
          ja: '{疲|つか}れましたから、もう{帰|かえ}ろうと{思|おも}います。',
          meaning: {
            vi: 'Mệt rồi nên tôi về đây. (vừa quyết định)',
            en: "I'm tired, so I think I'll go home now. (just decided)"
          }
        }
      ]
    },
    {
      pattern: 'V-dictionary / V-ない ＋ つもりです',
      flashcardSentences: [
        {
          ja: '{今|こん}{晩|ばん}はお{酒|さけ}を{飲|の}まないつもりです。',
          meaning: {
            vi: 'Tối nay tôi định không uống rượu. (đã quyết chắc)',
            en: "I don't intend to drink tonight. (you've made up your mind)"
          }
        },
        {
          ja: '{来|らい}{年|ねん}、{車|くるま}を{買|か}うつもりです。',
          meaning: {
            vi: 'Sang năm tôi định mua ô tô. (đã quyết chắc)',
            en: "I intend to buy a car next year. (you've made up your mind)"
          }
        }
      ],
      clozes: [
        {
          before: '{国|くに}へ{帰|かえ}っても、{日|に}{本|ほん}{語|ご}の{勉|べん}{強|きょう}を',
          answer: '{続|つづ}ける',
          after: 'つもりです。',
          distractors: ['{続|つづ}けます', '{続|つづ}けて', '{続|つづ}けよう'],
          meaning: {
            vi: 'Dù về nước, tôi vẫn định tiếp tục học tiếng Nhật.',
            en: 'Even after I go back to my home country, I intend to continue studying Japanese.'
          }
        },
        {
          before: '{今年|ことし}からたばこを',
          answer: '{吸|す}わない',
          after: 'つもりです。',
          distractors: ['{吸|す}いない', '{吸|す}わなく', '{吸|す}わないで'],
          meaning: {
            vi: 'Từ năm nay tôi định không hút thuốc nữa.',
            en: 'Starting this year, I intend not to smoke anymore.'
          }
        },
        {
          before: '{連|れん}{休|きゅう}はどこへも{行|い}かない',
          answer: 'つもり',
          after: 'です。',
          distractors: ['ところ', 'こと', 'とき'],
          meaning: {
            vi: 'Kỳ nghỉ dài này tôi định không đi đâu cả. (đã quyết chắc)',
            en: "I don't intend to go anywhere over the long holiday. (you've made up your mind)"
          }
        }
      ],
      title: {
        vi: 'Ý định chắc chắn (つもりです)',
        en: 'Firm intention (つもりです)'
      },
      explanation: {
        vi: '- Định làm: thể nguyên dạng + つもりです.\n- Định không làm: thể ない + つもりです.\nNghĩa gần giống V-ý định + と {思|おも}っています và nhiều khi dùng thay nhau được. Khác ở mức chắc chắn: と {思|おも}っています nghe như đang dự tính, còn つもりです nghe như đã quyết chắc. Không dùng つもりですか để hỏi người trên, vì nghe thiếu lịch sự.',
        en: '- To intend to do something: dictionary form + つもりです.\n- To intend not to do something: ない form + つもりです.\nThe meaning is close to the volitional form + と {思|おも}っています, and often either one works. The difference is how sure you are: と {思|おも}っています sounds like a plan you have in mind, while つもりです sounds like you have made up your mind. Do not use つもりですか to ask someone above you, because it sounds impolite.'
      },
      examples: [
        {
          ja: '{国|くに}へ{帰|かえ}っても、{日|に}{本|ほん}{語|ご}の{勉|べん}{強|きょう}を{続|つづ}けるつもりです。',
          meaning: {
            vi: 'Dù về nước, tôi vẫn định tiếp tục học tiếng Nhật.',
            en: 'Even after I go back to my home country, I intend to continue studying Japanese.'
          }
        },
        {
          ja: '{連|れん}{休|きゅう}はどこへも{行|い}かないつもりです。',
          meaning: {
            vi: 'Kỳ nghỉ dài này tôi định không đi đâu cả.',
            en: "I don't intend to go anywhere over the long holiday."
          }
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の ＋ {予|よ}{定|てい}です',
      flashcardSentences: [
        {
          ja: '{来|らい}{月|げつ}、{結|けっ}{婚|こん}する{予|よ}{定|てい}です。',
          meaning: {
            vi: 'Tôi dự định kết hôn vào tháng sau. (việc đã lên lịch)',
            en: "I'm getting married next month. (already scheduled)"
          }
        },
        {
          ja: '{８|はち}{月|がつ}は{旅|りょ}{行|こう}の{予|よ}{定|てい}です。',
          meaning: {
            vi: 'Tháng 8 tôi có kế hoạch đi du lịch. (việc đã lên lịch)',
            en: 'I have a trip planned for August. (already scheduled)'
          }
        }
      ],
      clozes: [
        {
          before: '{会|かい}{議|ぎ}は{３|さん}{時|じ}に{終|お}わる',
          answer: '{予|よ}{定|てい}',
          after: 'です。',
          distractors: ['つもり', 'こと', 'もの'],
          meaning: {
            vi: 'Cuộc họp dự kiến kết thúc lúc 3 giờ.',
            en: "The meeting is scheduled to end at 3 o'clock."
          }
        },
        {
          before: '{７月|しちがつ}の{終|お}わりにドイツへ',
          answer: '{出|しゅっ}{張|ちょう}する',
          after: '{予|よ}{定|てい}です。',
          distractors: [
            '{出|しゅっ}{張|ちょう}します',
            '{出|しゅっ}{張|ちょう}して',
            '{出|しゅっ}{張|ちょう}しよう'
          ],
          meaning: {
            vi: 'Cuối tháng 7 tôi có lịch đi công tác ở Đức.',
            en: "I'm scheduled to go on a business trip to Germany at the end of July."
          }
        },
        {
          before: '{来|らい}{週|しゅう}は{出|しゅっ}{張|ちょう}',
          answer: 'の',
          after: '{予|よ}{定|てい}です。',
          distractors: ['な', 'に', 'で'],
          meaning: {
            vi: 'Tuần sau tôi có lịch đi công tác.',
            en: 'I have a business trip scheduled for next week.'
          }
        }
      ],
      title: {
        vi: 'Kế hoạch (予定です)',
        en: 'Schedules and plans (予定です)'
      },
      explanation: {
        vi: '{予|よ}{定|てい}です nói việc đã lên lịch.\n- Động từ: thể nguyên dạng.\n- Danh từ: thêm の.\nつもりです chỉ nói ý định của người, còn {予|よ}{定|てい}です dùng được cả cho việc không phải ý định của riêng ai, như giờ họp kết thúc hay giờ tàu đến.',
        en: "{予|よ}{定|てい}です is for things that have been scheduled.\n- Verbs: dictionary form.\n- Nouns: add の.\nつもりです only expresses a person's intention, while {予|よ}{定|てい}です can also be used for things that are not anyone's own intention, such as when a meeting ends or a train arrives."
      },
      examples: [
        {
          ja: '{７月|しちがつ}の{終|お}わりにドイツへ{出|しゅっ}{張|ちょう}する{予|よ}{定|てい}です。',
          meaning: {
            vi: 'Cuối tháng 7 tôi có lịch đi công tác ở Đức.',
            en: "I'm scheduled to go on a business trip to Germany at the end of July."
          }
        },
        {
          ja: '{来|らい}{週|しゅう}は{出|しゅっ}{張|ちょう}の{予|よ}{定|てい}です。',
          meaning: {
            vi: 'Tuần sau tôi có lịch đi công tác.',
            en: 'I have a business trip scheduled for next week.'
          }
        },
        {
          ja: '{旅|りょ}{行|こう}は{１週|いっしゅう}{間|かん}の{予|よ}{定|てい}です。',
          meaning: {
            vi: 'Chuyến du lịch dự kiến kéo dài một tuần.',
            en: 'The trip is planned to last one week.'
          }
        },
        {
          ja: '{会|かい}{議|ぎ}は{３|さん}{時|じ}に{終|お}わる{予|よ}{定|てい}です。',
          meaning: {
            vi: 'Cuộc họp dự kiến kết thúc lúc 3 giờ.',
            en: "The meeting is scheduled to end at 3 o'clock."
          }
        }
      ]
    },
    {
      pattern: 'まだ V-て いません',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}はまだしていません。',
          meaning: {
            vi: 'Tôi vẫn chưa làm bài tập.',
            en: "I haven't done my homework yet."
          }
        }
      ],
      clozes: [
        {
          before: '「レポートはもう{書|か}きましたか？」「いいえ、まだ',
          answer: '{書|か}いていません',
          after: '。」',
          distractors: ['{書|か}きませんでした', '{書|か}きました', '{書|か}いています'],
          meaning: {
            vi: 'Anh/Chị đã viết báo cáo chưa? - Chưa, tôi vẫn chưa viết.',
            en: "Have you written the report yet? - No, I haven't written it yet."
          }
        },
        {
          before: '「{銀|ぎん}{行|こう}はもう{開|あ}きましたか？」「いいえ、まだ',
          answer: '{開|あ}いて',
          after: 'いません。」',
          distractors: ['{開|あ}き', '{開|あ}く', '{開|あ}いた'],
          meaning: {
            vi: 'Ngân hàng mở cửa chưa? - Chưa, vẫn chưa mở.',
            en: "Has the bank opened yet? - No, it hasn't opened yet."
          }
        },
        {
          before: '{旅|りょ}{行|こう}の{申|もう}し{込|こ}みは',
          answer: 'まだ',
          after: 'していません。',
          distractors: ['もう', 'また', 'ずっと'],
          meaning: {
            vi: 'Tôi vẫn chưa đăng ký đi du lịch.',
            en: "I haven't signed up for the trip yet."
          }
        }
      ],
      title: {
        vi: 'Chưa làm (まだ〜ていません)',
        en: 'Not done yet (まだ〜ていません)'
      },
      explanation: {
        vi: 'まだ + V-て いません: đến bây giờ việc đó vẫn chưa xảy ra hoặc chưa làm xong. まだ đi với câu khẳng định thì nghĩa là "vẫn còn" (bài 30), đi với phủ định thì nghĩa là "vẫn chưa".',
        en: 'まだ + V-て いません: something has not happened or has not been done up to now. With an affirmative sentence まだ means "still" (Lesson 30), and with a negative it means "not yet".'
      },
      examples: [
        {
          ja: '{宿|しゅく}{題|だい}はまだしていません。',
          meaning: {
            vi: 'Tôi vẫn chưa làm bài tập.',
            en: "I haven't done my homework yet."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời "chưa" cho câu hỏi もう V-ましたか (bài 7) bằng まだ V-て いません, hoặc nói ngắn là いいえ、まだです. Không trả lời bằng {書|か}きませんでした: câu đó nghĩa là "đã không viết", không có ý "chưa".',
          en: 'To answer "not yet" to もう V-ましたか (Lesson 7), use まだ V-て いません, or just say いいえ、まだです. Do not answer with {書|か}きませんでした: it means "I didn\'t write it", without the idea of "yet".'
        },
        examples: [
          {
            ja: 'レポートはもう{書|か}きましたか？',
            meaning: {
              vi: 'Anh đã viết báo cáo chưa?',
              en: 'Have you written the report yet?'
            },
            dialogueGroup: 'qa-31-5-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、まだ{書|か}いていません。',
            meaning: {
              vi: 'Chưa, tôi vẫn chưa viết.',
              en: "No, I haven't written it yet."
            },
            dialogueGroup: 'qa-31-5-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-stem as noun',
      flashcardSentences: [
        {
          ja: '{夏|なつ}{休|やす}みの{終|お}わりに{旅|りょ}{行|こう}します。',
          meaning: {
            vi: 'Tôi sẽ đi du lịch vào cuối kỳ nghỉ hè.',
            en: "I'll take a trip at the end of summer vacation."
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: '{帰|かえ}り',
          after: 'の{新|しん}{幹|かん}{線|せん}はどこから{乗|の}りますか？',
          distractors: ['{帰|かえ}る', '{帰|かえ}って', '{帰|かえ}った'],
          meaning: {
            vi: 'Lượt về thì lên Shinkansen ở đâu?',
            en: 'Where do we board the return Shinkansen?'
          }
        },
        {
          before: '{試|し}{験|けん}の',
          answer: '{答|こた}え',
          after: 'を{見|み}せてください。',
          distractors: ['{答|こた}える', '{答|こた}えて', '{答|こた}えた'],
          meaning: {
            vi: 'Cho tôi xem đáp án của bài kiểm tra.',
            en: 'Please show me the answers to the test.'
          }
        },
        {
          before: '{休|やす}み',
          answer: 'の',
          after: '{日|ひ}は{温|おん}{泉|せん}に{行|い}きます。',
          distractors: ['な', 'で', 'に'],
          meaning: {
            vi: 'Ngày nghỉ tôi đi suối nước nóng.',
            en: 'On my days off, I go to hot springs.'
          }
        }
      ],
      title: {
        vi: 'Bỏ ます thành danh từ',
        en: 'Dropping ます to make a noun'
      },
      explanation: {
        vi: 'Một số động từ bỏ ます thì thành danh từ: {行|い}きます → {行|い}き (lượt đi), {帰|かえ}ります → {帰|かえ}り (lượt về), {休|やす}みます → {休|やす}み (ngày nghỉ), {終|お}わります → {終|お}わり (phần cuối), {答|こた}えます → {答|こた}え (câu trả lời), {申|もう}し{込|こ}みます → {申|もう}し{込|こ}み (việc đăng ký), {遊|あそ}びます → {遊|あそ}び (trò chơi, việc đi chơi), {楽|たの}しみます (tận hưởng) → {楽|たの}しみ (niềm vui, điều mong chờ).\nDùng như danh từ thường, đứng trước danh từ khác thì thêm の. Không phải động từ nào cũng làm được vậy, nên hãy học từng từ.',
        en: 'Some verbs become nouns when you drop ます: {行|い}きます → {行|い}き (the way there), {帰|かえ}ります → {帰|かえ}り (the way back), {休|やす}みます → {休|やす}み (day off), {終|お}わります → {終|お}わり (end), {答|こた}えます → {答|こた}え (answer), {申|もう}し{込|こ}みます → {申|もう}し{込|こ}み (application, sign-up), {遊|あそ}びます → {遊|あそ}び (play, game), {楽|たの}しみます (to enjoy) → {楽|たの}しみ (pleasure, something to look forward to).\nUse them like ordinary nouns, and add の before another noun. Not every verb can do this, so learn them one by one.'
      },
      examples: [
        {
          ja: '{行|い}きはバスで、{帰|かえ}りは{新|しん}{幹|かん}{線|せん}です。',
          meaning: {
            vi: 'Lượt đi tôi đi xe buýt, lượt về đi Shinkansen.',
            en: "I'm going by bus and coming back by Shinkansen."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{帰|かえ}りの{新|しん}{幹|かん}{線|せん}はどこから{乗|の}りますか？',
            meaning: {
              vi: 'Lượt về anh lên Shinkansen ở đâu?',
              en: 'Where do you board the return Shinkansen?'
            },
            dialogueGroup: 'qa-31-6-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{京|きょう}{都|と}から{乗|の}ります。',
            meaning: {
              vi: 'Tôi lên tàu ở Kyoto.',
              en: 'I board it in Kyoto.'
            },
            dialogueGroup: 'qa-31-6-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
