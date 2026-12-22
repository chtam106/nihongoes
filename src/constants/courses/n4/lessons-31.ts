import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 31 (volitional, 〜と思っています, つもり, 予定, まだ〜ていません). */
export const n4Lesson31: Lesson = {
  id: 'lesson-31',
  number: 31,
  title: {
    en: 'I plan to visit Tokyo next year',
    vi: 'Năm sau tôi định đi đến Tokyo'
  },
  focus: {
    en: 'Suggest casually with the volitional form, express ongoing plans with 〜と思っています and つもりです, state schedules with 予定です, and say something is not done yet with まだ〜ていません.',
    vi: 'Gợi ý thân mật bằng thể ý định, bày tỏ kế hoạch với 〜と思っています và つもりです, nói lịch với 予定です, và chưa làm xong với まだ〜ていません.'
  },
  vocab: [
    {
      word: '{続|つづ}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to continue', vi: 'tiếp tục' }
    },
    {
      word: '{見|み}つけます',
      partOfSpeech: 'verb',
      meaning: { en: 'to find', vi: 'tìm thấy' }
    },
    {
      word: '{取|と}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to take [休みを～: time off]', vi: 'xin [休みを～: nghỉ]' }
    },
    {
      word: '{受|う}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to take [試験を～: an exam]', vi: 'dự [試験を～: thi]' }
    },
    {
      word: '{申|もう}し{込|こ}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to apply, to sign up', vi: 'đăng ký' }
    },
    {
      word: '{休|きゅう}{憩|けい}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to take a break', vi: 'nghỉ giải lao' }
    },
    {
      word: '{連|れん}{休|きゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'consecutive holidays', vi: 'ngày nghỉ liên tục' }
    },
    {
      word: '{作|さく}{文|ぶん}',
      partOfSpeech: 'noun',
      meaning: { en: 'composition, essay', vi: 'bài tập làm văn' }
    },
    {
      word: '{発|はっ}{表|ぴょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'presentation (~を します: to present)',
        vi: 'phát biểu (~を します: trình bày)'
      }
    },
    {
      word: '{展|てん}{覧|らん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'exhibition', vi: 'triển lãm' }
    },
    {
      word: '{結|けっ}{婚|こん}{式|しき}',
      partOfSpeech: 'noun',
      meaning: { en: 'wedding ceremony', vi: 'lễ cưới' }
    },
    {
      word: 'お{葬|そう}{式|しき}',
      partOfSpeech: 'noun',
      meaning: { en: 'funeral', vi: 'đám tang' }
    },
    {
      word: '{式|しき}',
      partOfSpeech: 'noun',
      meaning: { en: 'ceremony', vi: 'lễ, nghi lễ' }
    },
    {
      word: '{本|ほん}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'head office, headquarters', vi: 'trụ sở chính, tổng công ty' }
    },
    {
      word: '{支|し}{店|てん}',
      partOfSpeech: 'noun',
      meaning: { en: 'branch office', vi: 'chi nhánh' }
    },
    {
      word: '{教|きょう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'church', vi: 'nhà thờ' }
    },
    {
      word: '{大|だい}{学|がく}{院|いん}',
      partOfSpeech: 'noun',
      meaning: { en: 'graduate school', vi: 'cao học' }
    },
    {
      word: '{動|どう}{物|ぶつ}{園|えん}',
      partOfSpeech: 'noun',
      meaning: { en: 'zoo', vi: 'sở thú' }
    },
    {
      word: '{温|おん}{泉|せん}',
      partOfSpeech: 'noun',
      meaning: { en: 'hot spring', vi: 'suối nước nóng' }
    },
    {
      word: '{帰|かえ}り',
      partOfSpeech: 'noun',
      meaning: { en: 'return trip, way home', vi: 'lúc về, đường về' }
    },
    {
      word: 'お{子|こ}さん',
      partOfSpeech: 'noun',
      meaning: { en: 'child (someone else)', vi: 'con (của người khác)' }
    },
    {
      word: '～{号|ごう}',
      partOfSpeech: 'suffix',
      meaning: { en: 'No. ~ (train/service number)', vi: 'số (hiệu) ~' }
    },
    {
      word: '～の{方|ほう}',
      reading: '～の ほう',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      meaning: { en: 'the ~ side, direction', vi: 'phía ~' }
    },
    {
      word: 'ずっと',
      partOfSpeech: 'adverb',
      meaning: { en: 'the whole time, continuously', vi: 'suốt, liên tục' }
    },
    {
      word: '{残|のこ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to remain, to stay behind', vi: 'ở lại, còn lại' }
    },
    {
      word: '{入|にゅう}{学|がく}{試|し}{験|けん}',
      partOfSpeech: 'noun',
      meaning: { en: 'entrance examination', vi: 'kỳ thi đầu vào' }
    },
    {
      word: '{月|つき}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'per month, in a month', vi: '(trong) một tháng' }
    },
    {
      word: '{村|むら}',
      partOfSpeech: 'noun',
      meaning: { en: 'village', vi: 'làng' }
    },
    {
      word: '{卒|そつ}{業|ぎょう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to graduate', vi: 'tốt nghiệp' }
    },
    {
      word: '{映|えい}{画|が}{館|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'movie theater', vi: 'rạp chiếu phim' }
    },
    {
      word: '{閉|と}じます',
      partOfSpeech: 'verb',
      meaning: { en: 'to close (eyes)', vi: 'nhắm (mắt)' }
    },
    {
      word: '{都|と}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'city, urban area', vi: 'thành phố' }
    },
    {
      word: '{自|じ}{由|ゆう}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'freely', vi: 'thoải mái, tự do' }
    }
  ],
  phrases: [
    {
      word: 'ちょっと {休|やす}まない？',
      partOfSpeech: 'expression',
      meaning: { en: 'Shall we rest a bit?', vi: 'Nghỉ một chút nhé?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson31-transfer',
      title: { en: 'I plan to learn cooking', vi: 'Tôi định học nấu ăn' },
      speakers: [
        { id: 'ogawa', name: '小川', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'ogawa',
          ja: '{来|らい}{月|げつ}から {独|どく}{身|しん}に なります。',
          meaning: {
            en: 'Starting next month I will be single (living alone).',
            vi: 'Từ tháng sau tôi sẽ thành độc thân.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'どうしてですか。',
          meaning: { en: 'Why is that?', vi: 'Sao?' }
        },
        {
          speakerId: 'ogawa',
          ja: '{実|じつ}は、{大|おお}{阪|さか}の {本|ほん}{社|しゃ}に {転|てん}{勤|きん}するんです。',
          meaning: {
            en: 'Actually, I am being transferred to the head office in Osaka.',
            vi: 'Thực ra tôi chuyển về trụ sở chính ở Osaka.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{本|ほん}{社|しゃ}ですか。おめでとう ございます。でも、なぜ {独|どく}{身|しん}に？',
          meaning: {
            en: 'The head office? Congratulations. But why living alone?',
            vi: 'Trụ sở chính à? Xin chúc mừng. Nhưng sao lại độc thân?'
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{妻|つま}と {子|こ}どもは {東|とう}{京|きょう}に {残|のこ}るからです。',
          meaning: {
            en: 'Because my wife and children will stay in Tokyo.',
            vi: 'Vì vợ và con tôi ở lại Tokyo.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{奥|おく}さんと お{子|こ}さんは {一|いっ}{緒|しょ}に {行|い}かないんですか。',
          meaning: {
            en: 'Your wife and children are not going with you?',
            vi: 'Vợ con anh không đi cùng à?'
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'はい。{息|むす}{子|こ}は {来|らい}{年|ねん} {大|だい}{学|がく}の {入|にゅう}{学|がく}{試|し}{験|けん}が あるから {東|とう}{京|きょう}に {残|のこ}りたいと {言|い}っています。{妻|つま}も {今|いま}の {会|かい}{社|しゃ}を {辞|や}めたく ないそうです。',
          meaning: {
            en: 'No. My son says he wants to stay in Tokyo because he has a university entrance exam next year. My wife also says she does not want to quit her current company.',
            vi: 'Vâng. Con trai muốn ở Tokyo vì sang năm thi đại học. Vợ cũng không muốn nghỉ công ty hiện tại.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{家|か}{族|ぞく}が {離|はな}れ{離|はな}れですね。',
          meaning: { en: 'Your family will live apart.', vi: 'Gia đình anh sống xa nhau nhỉ.' }
        },
        {
          speakerId: 'ogawa',
          ja: 'はい。でも 1か{月|つき}に 2、3{回|かい}、{週|しゅう}{末|まつ}に {帰|かえ}る つもりです。',
          meaning: {
            en: 'Yes. But I plan to go home two or three times a month on weekends.',
            vi: 'Vâng. Nhưng một tháng tôi định về 2, 3 lần cuối tuần.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{大|たい}{変|へん}ですね。',
          meaning: { en: 'That is tough.', vi: 'Vất vả quá nhỉ.' }
        },
        {
          speakerId: 'ogawa',
          ja: 'でも いい チャンスなので、{料|りょう}{理|り}を {習|なら}う つもりです。',
          meaning: {
            en: 'But it is a good chance, so I plan to learn cooking.',
            vi: 'Nhưng đây là cơ hội tốt nên tôi định học nấu ăn.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'それは いいですね。',
          meaning: { en: 'That is nice.', vi: 'Thế thì hay nhỉ.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-volitional',
      flashcardSentences: [
        {
          ja: 'もう {遅|おそ}いから、{帰|かえ}ろう。',
          meaning: {
            en: "It's late, so let's go home. (casual)",
            vi: 'Muộn rồi, mình về thôi. (nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: '「ちょっと {休|やす}まない？」「うん、',
          answer: '{休|やす}もう',
          after: '。」',
          distractors: ['{休|やす}みよう', '{休|やす}むよう', '{休|やす}ろう'],
          meaning: {
            en: "Shall we take a break? - Yeah, let's. (casual)",
            vi: 'Nghỉ một chút nhé? - Ừ, nghỉ thôi. (nói thân mật)'
          }
        },
        {
          before: '{重|おも}そうだね。',
          answer: '{手|て}{伝|つだ}おう',
          after: 'か。',
          distractors: ['{手|て}{伝|つだ}よう', '{手|て}{伝|つだ}いよう', '{手|て}{伝|つだ}うよう'],
          meaning: {
            en: 'That looks heavy. Shall I help? (casual)',
            vi: 'Trông nặng nhỉ. Để mình giúp nhé? (nói thân mật)'
          }
        },
        {
          before: 'あした {一|いっ}{緒|しょ}に {映|えい}{画|が}を ',
          answer: '{見|み}よう',
          after: '。',
          distractors: ['{見|み}ろう', '{見|み}おう', '{見|み}るよう'],
          meaning: {
            en: "Let's see a movie together tomorrow. (casual)",
            vi: 'Mai cùng đi xem phim đi. (nói thân mật)'
          }
        }
      ],
      highlights: ['よう', 'おう'],
      title: { en: 'Volitional form', vi: 'Thể ý định' },
      explanation: {
        en: 'Group I: change the vowel before ます to /o/ + う (かきます→かこう). Group II: add よう (たべます→たべよう). Group III: します→しよう, {来|き}ます→こよう.',
        vi: 'Nhóm I: đổi nguyên âm trước ます thành /o/ + う (かきます→かこう). Nhóm II: thêm よう (たべます→たべよう). Nhóm III: します→しよう, {来|き}ます→こよう.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'ちょっと {休|やす}まない？',
            meaning: { en: 'Shall we rest a bit?', vi: 'Nghỉ chút nhé?' },

            dialogueGroup: 'qa-31-1-1'
          },
          {
            ja: 'うん、{休|やす}もう。',
            meaning: { en: 'Yeah, let us rest.', vi: 'Ừ, nghỉ thôi.' },

            dialogueGroup: 'qa-31-1-1'
          },
          {
            ja: '{手|て}{伝|つだ}おうか。',
            meaning: { en: 'Shall I help?', vi: 'Tôi giúp nhé?' },

            dialogueGroup: 'qa-31-1-2'
          },
          {
            ja: 'うん、ありがとう。',
            meaning: { en: 'Yeah, thanks.', vi: 'Ừ, cảm ơn nhé.' },
            dialogueGroup: 'qa-31-1-2'
          }
        ]
      }
    },
    {
      pattern: 'V-volitional と {思|おも}っています',
      flashcardSentences: [
        {
          ja: '{来|らい}{年|ねん} {日|に}{本|ほん}へ {留|りゅう}{学|がく}しようと {思|おも}って います。',
          meaning: {
            en: "I'm thinking of studying in Japan next year.",
            vi: 'Tôi đang định sang Nhật du học vào năm sau.'
          }
        }
      ],

      clozes: [
        {
          before: '{週|しゅう}{末|まつ}は {海|うみ}へ ',
          answer: '{行|い}こう',
          after: 'と {思|おも}っています。',
          distractors: ['{行|い}きよう', '{行|い}くよう', '{行|い}こ'],
          meaning: {
            en: "I'm thinking of going to the sea this weekend.",
            vi: 'Cuối tuần tôi định đi biển.'
          }
        },
        {
          before: '{来|らい}{年|ねん} {大|だい}{学|がく}{院|いん}の {試|し}{験|けん}を ',
          answer: '{受|う}けよう',
          after: 'と {思|おも}っています。',
          distractors: ['{受|う}けろう', '{受|う}こう', '{受|う}けおう'],
          meaning: {
            en: "I'm thinking of taking the graduate school exam next year.",
            vi: 'Năm sau tôi định thi vào cao học.'
          }
        },
        {
          before: '{結|けっ}{婚|こん}{式|しき}は {教|きょう}{会|かい}で しようと ',
          answer: '{思|おも}っています',
          after: '。',
          distractors: ['{思|おも}います', '{思|おも}いましょう', '{思|おも}っていません'],
          meaning: {
            en: "I'm planning to have the wedding at a church. (a plan held for a while)",
            vi: 'Tôi định tổ chức lễ cưới ở nhà thờ. (ý định đã có từ trước)'
          }
        }
      ],
      highlights: ['と', '思'],
      title: { en: 'Ongoing intention (〜と思っています)', vi: 'Ý định đã có (〜と思っています)' },
      explanation: {
        en: 'Volitional + と{思|おも}っています expresses a plan formed earlier that continues now. Use と{思|おも}います for a decision just made.',
        vi: 'Thể ý định + と{思|おも}っています nói ý định đã có từ trước và vẫn đang giữ. と{思|おも}います dùng khi vừa mới quyết định.'
      },

      examples: [
        {
          ja: '{週|しゅう}{末|まつ}は {海|うみ}へ {行|い}こうと {思|おも}っています。',
          meaning: {
            en: 'I am planning to go to the sea this weekend.',
            vi: 'Cuối tuần tôi định đi biển.'
          }
        }
      ]
    },
    {
      pattern: 'V-dictionary / V-ない + つもりです',
      flashcardSentences: [
        {
          ja: '{今|こん}{夜|や}は お{酒|さけ}を {飲|の}まない つもりです。',
          meaning: {
            en: "I don't intend to drink tonight. (your own intention)",
            vi: 'Tối nay tôi định không uống rượu. (ý định của bản thân)'
          }
        },
        {
          ja: '{来|らい}{年|ねん} {車|くるま}を {買|か}う つもりです。',
          meaning: {
            en: 'I intend to buy a car next year. (my own intention)',
            vi: 'Năm sau tôi định mua ô tô. (ý định của bản thân)'
          }
        }
      ],
      clozes: [
        {
          before: '{国|くに}へ {帰|かえ}っても、{日|に}{本|ほん}{語|ご}の {勉|べん}{強|きょう}を ',
          answer: '{続|つづ}ける',
          after: ' つもりです。',
          distractors: ['{続|つづ}けます', '{続|つづ}けて', '{続|つづ}けよう'],
          meaning: {
            en: 'Even after I go home, I intend to keep studying Japanese.',
            vi: 'Dù về nước, tôi vẫn định tiếp tục học tiếng Nhật.'
          }
        },
        {
          before: 'もう たばこは ',
          answer: '{吸|す}わない',
          after: ' つもりです。',
          distractors: ['{吸|す}いない', '{吸|す}わなく', '{吸|す}わないで'],
          meaning: { en: 'I intend not to smoke anymore.', vi: 'Tôi định không hút thuốc nữa.' }
        },
        {
          before: '{連|れん}{休|きゅう}は どこへも {行|い}かない',
          answer: 'つもり',
          after: 'です。',
          distractors: ['ところ', 'こと', 'ため'],
          meaning: {
            en: 'I intend not to go anywhere during the long weekend. (my own intention)',
            vi: 'Kỳ nghỉ dài tôi định không đi đâu cả. (ý định của bản thân)'
          }
        }
      ],
      highlights: ['つもり'],
      title: { en: 'Firm intention (つもりです)', vi: 'Ý định chắc chắn (つもりです)' },
      explanation: {
        en: 'Dictionary form (or ない) + つもりです states a firm plan.',
        vi: 'Thể nguyên dạng (hoặc ない) + つもりです nói ý định rõ ràng.'
      },
      examples: [
        {
          ja: '{国|くに}へ {帰|かえ}っても、{日|に}{本|ほん}{語|ご}の {勉|べん}{強|きょう}を {続|つづ}ける つもりです。',
          meaning: {
            en: 'Even after returning home, I plan to continue studying Japanese.',
            vi: 'Về nước tôi vẫn định tiếp tục học tiếng Nhật.'
          }
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の + {予|よ}{定|てい}です',
      flashcardSentences: [
        {
          ja: '{来|らい}{月|げつ} {結|けっ}{婚|こん}する {予|よ}{定|てい}です。',
          meaning: {
            en: "I'm planning to get married next month. (something already scheduled)",
            vi: 'Tôi dự định kết hôn vào tháng sau. (việc đã lên lịch)'
          }
        },
        {
          ja: '8{月|がつ}は {旅|りょ}{行|こう}の {予|よ}{定|てい}です。',
          meaning: {
            en: "I'm scheduled to travel in August. (already planned)",
            vi: 'Tháng 8 tôi có lịch đi du lịch. (việc đã lên lịch)'
          }
        }
      ],

      clozes: [
        {
          before: '7{月|がつ}の {終|お}わりに ドイツへ {出|しゅっ}{張|ちょう}する ',
          answer: '{予|よ}{定|てい}',
          after: 'です。',
          distractors: ['つもり', 'こと', 'ため'],
          meaning: {
            en: "I'm scheduled to go on a business trip to Germany at the end of July. (a fixed schedule)",
            vi: 'Cuối tháng 7 tôi có lịch đi công tác ở Đức. (việc đã lên lịch)'
          }
        },
        {
          before: '{会|かい}{議|ぎ}は 3{時|じ}に {終|お}わる ',
          answer: '{予|よ}{定|てい}',
          after: 'です。',
          distractors: ['つもり', 'こと', 'もの'],
          meaning: {
            en: 'The meeting is scheduled to end at three.',
            vi: 'Cuộc họp dự kiến kết thúc lúc 3 giờ.'
          }
        },
        {
          before: '{来|らい}{週|しゅう}は {出|しゅっ}{張|ちょう}',
          answer: 'の',
          after: ' {予|よ}{定|てい}です。',
          distractors: ['な', 'に', 'する'],
          meaning: {
            en: 'I have a business trip scheduled next week.',
            vi: 'Tuần sau tôi có lịch đi công tác.'
          }
        }
      ],
      highlights: ['予', '定'],
      title: { en: 'Schedule (予定です)', vi: 'Kế hoạch (予定です)' },
      explanation: {
        en: 'Dictionary form or noun + の + {予|よ}{定|てい}です gives a schedule.',
        vi: 'Thể nguyên dạng hoặc danh từ + の + {予|よ}{定|てい}です nói lịch trình.'
      },

      examples: [
        {
          ja: '7{月|がつ}の {終|お}わりに ドイツへ {出|しゅっ}{張|ちょう}する {予|よ}{定|てい}です。',
          meaning: {
            en: 'I am scheduled to go on a business trip to Germany at the end of July.',
            vi: 'Cuối tháng 7 tôi dự định đi công tác Đức.'
          }
        }
      ]
    },
    {
      pattern: 'まだ V-て いません',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}は まだ して いません。',
          meaning: { en: "I haven't done my homework yet.", vi: 'Tôi vẫn chưa làm bài tập.' }
        }
      ],
      clozes: [
        {
          before: '「レポートは もう {書|か}きましたか。」「いいえ、まだ ',
          answer: '{書|か}いて いません',
          after: '。」',
          distractors: ['{書|か}きませんでした', '{書|か}きました', '{書|か}いて います'],
          meaning: {
            en: 'Have you written the report yet? - No, not yet.',
            vi: 'Bạn đã viết báo cáo chưa? - Chưa, tôi chưa viết.'
          }
        },
        {
          before: '「{銀|ぎん}{行|こう}は もう {開|あ}きましたか。」「いいえ、まだ ',
          answer: '{開|あ}いて いません',
          after: '。」',
          distractors: ['{開|あ}きませんでした', '{開|あ}けて いません', '{開|あ}きません'],
          meaning: {
            en: 'Has the bank opened yet? - No, not yet.',
            vi: 'Ngân hàng mở cửa chưa? - Chưa, vẫn chưa mở.'
          }
        },
        {
          before: '',
          answer: 'まだ',
          after: ' {展|てん}{覧|らん}{会|かい}の {申|もう}し{込|こ}みを して いません。',
          distractors: ['もう', 'また', 'ずっと'],
          meaning: {
            en: "I haven't applied for the exhibition yet.",
            vi: 'Tôi vẫn chưa đăng ký tham gia triển lãm.'
          }
        }
      ],
      highlights: ['まだ', 'て', 'い', 'ません'],
      title: { en: 'Not yet (まだ〜ていません)', vi: 'Chưa xong (まだ〜ていません)' },
      explanation: {
        en: 'まだ V-て いません: V has not happened yet, but is expected to. It is the "no" answer to もう V-ましたか. Do not use {書|か}きませんでした here: that means "I did not write it" at some past time, with no sense of "yet". Short answer: いいえ、まだです.',
        vi: 'まだ V-て いません: V chưa xảy ra, nhưng dự định sẽ làm. Đây là câu trả lời "chưa" cho câu hỏi もう V-ましたか. Không dùng {書|か}きませんでした ở đây: câu đó nghĩa là "đã không viết" vào một lúc trong quá khứ, không có ý "chưa". Trả lời ngắn: いいえ、まだです.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'レポートは もう {書|か}きましたか。',
            meaning: { en: 'Have you finished the report?', vi: 'Anh viết xong báo cáo chưa?' },

            dialogueGroup: 'qa-31-5-1'
          },
          {
            ja: 'いいえ、まだ {書|か}いて いません。',
            meaning: { en: 'No, I have not written it yet.', vi: 'Chưa, tôi chưa viết xong.' },

            dialogueGroup: 'qa-31-5-1'
          }
        ]
      }
    },
    {
      pattern: 'V-stem as noun',
      flashcardSentences: [
        {
          ja: '{夏|なつ}{休|やす}みの {終|お}わりに {旅|りょ}{行|こう}します。',
          meaning: {
            en: "I'll take a trip at the end of the summer holidays.",
            vi: 'Tôi sẽ đi du lịch vào cuối kỳ nghỉ hè.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: '{帰|かえ}り',
          after: 'の {新|しん}{幹|かん}{線|せん}は どこから {乗|の}りますか。',
          distractors: ['{帰|かえ}る', '{帰|かえ}って', '{帰|かえ}った'],
          meaning: {
            en: 'Where do you board the Shinkansen for the way back?',
            vi: 'Chuyến Shinkansen lúc về thì lên tàu ở đâu?'
          }
        },
        {
          before: '{子|こ}どもの とき、{遊|あそ}び',
          answer: 'の',
          after: ' {時|じ}{間|かん}が たくさん ありました。',
          distractors: ['な', 'が', 'を'],
          meaning: {
            en: 'When I was a child, I had a lot of time to play.',
            vi: 'Hồi nhỏ tôi có nhiều thời gian chơi.'
          }
        },
        {
          before: '',
          answer: '{休|やす}み',
          after: 'の {日|ひ}は {温|おん}{泉|せん}に {行|い}きます。',
          distractors: ['{休|やす}む', '{休|やす}んで', '{休|やす}んだ'],
          meaning: {
            en: 'On my days off I go to hot springs.',
            vi: 'Ngày nghỉ tôi đi đến suối nước nóng.'
          }
        }
      ],
      highlights: [],
      title: { en: 'Verb stem as noun', vi: 'Gốc ます làm danh từ' },
      explanation: {
        en: 'The ます-stem can function as a noun. For example: {帰|かえ}り, {休|やす}み, {遊|あそ}び, {答|こた}え, {申|もう}し{込|こ}み, {楽|たの}しみ.',
        vi: 'Gốc ます có thể làm danh từ. Ví dụ: {帰|かえ}り, {休|やす}み, {遊|あそ}び, {答|こた}え, {申|もう}し{込|こ}み, {楽|たの}しみ.'
      },

      examples: [
        {
          ja: '{帰|かえ}りの {新|しん}{幹|かん}{線|せん}は どこから {乗|の}りますか。',
          meaning: {
            en: 'Where do you board the return Shinkansen?',
            vi: 'Anh lên tàu Shinkansen chiều về từ đâu?'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson31-village',
      title: { en: 'A young man from the village', vi: 'Chàng trai ở làng quê' },
      titleJa: '{村|むら}の {青|せい}{年|ねん}',

      lines: [
        {
          ja: 'ケンさんは {今|こ}{年|とし}の {春|はる}、{大|だい}{学|がく}を {卒|そつ}{業|ぎょう}しました。',
          meaning: {
            en: 'Ken graduated from university this spring.',
            vi: 'Mùa xuân năm nay anh Ken đã tốt nghiệp đại học.'
          }
        },
        {
          ja: '{初|はじ}めは {都|と}{会|かい}の {会|かい}{社|しゃ}で {働|はたら}く つもりでした。',
          meaning: {
            en: 'At first he intended to work for a company in the city.',
            vi: 'Lúc đầu anh định làm việc cho một công ty ở thành phố.'
          }
        },
        {
          ja: 'でも、{今|いま}は ふるさとの {村|むら}へ {帰|かえ}ろうと {思|おも}っています。',
          meaning: {
            en: 'But now he is thinking of going back to his home village.',
            vi: 'Nhưng giờ anh đang định về làng quê.'
          }
        },
        {
          ja: '{村|むら}の {子|こ}どもたちに {英|えい}{語|ご}を {教|おし}える {予|よ}{定|てい}です。',
          meaning: {
            en: 'He plans to teach English to the village children.',
            vi: 'Anh dự định dạy tiếng Anh cho trẻ em trong làng.'
          }
        },
        {
          ja: 'でも、{両|りょう}{親|しん}には まだ {話|はな}して いません。',
          meaning: {
            en: 'But he has not told his parents yet.',
            vi: 'Nhưng anh vẫn chưa nói với bố mẹ.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What is Ken thinking of doing now?',
            vi: 'Bây giờ anh Ken đang định làm gì?'
          },
          ja: 'ケンさんは {今|いま} {何|なに}を しようと {思|おも}っていますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Go back to his village', vi: 'Về làng' },
              ja: '{村|むら}へ {帰|かえ}る'
            },
            {
              id: 'b',
              label: { en: 'Work for a city company', vi: 'Làm việc ở công ty thành phố' },
              ja: '{都|と}{会|かい}の {会|かい}{社|しゃ}で {働|はたら}く'
            },
            {
              id: 'c',
              label: { en: 'Go to graduate school', vi: 'Học lên cao học' },
              ja: '{大|だい}{学|がく}{院|いん}に {入|はい}る'
            },
            {
              id: 'd',
              label: { en: 'Go abroad', vi: 'Ra nước ngoài' },
              ja: '{外|がい}{国|こく}へ {行|い}く'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What has Ken not done yet?', vi: 'Anh Ken vẫn chưa làm việc gì?' },
          ja: 'ケンさんが まだ して いない ことは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Tell his parents', vi: 'Nói với bố mẹ' },
              ja: '{両|りょう}{親|しん}に {話|はな}す こと'
            },
            {
              id: 'b',
              label: { en: 'Graduate from university', vi: 'Tốt nghiệp đại học' },
              ja: '{大|だい}{学|がく}を {卒|そつ}{業|ぎょう}する こと'
            },
            {
              id: 'c',
              label: { en: 'Study English', vi: 'Học tiếng Anh' },
              ja: '{英|えい}{語|ご}を {勉|べん}{強|きょう}する こと'
            },
            {
              id: 'd',
              label: { en: 'Look for a job', vi: 'Tìm việc' },
              ja: '{仕|し}{事|ごと}を {探|さが}す こと'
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
      title: { en: 'Academic majors', vi: 'Chuyên ngành học' },
      introTerm: {
        ja: '{専|せん}{門|もん}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{医|い}{学|がく}',

          meaning: { en: 'medicine', vi: 'y học' }
        },
        {
          ja: '{経|けい}{済|ざい}{学|がく}',

          meaning: { en: 'economics', vi: 'kinh tế học' }
        },
        {
          ja: '{工|こう}{学|がく}',

          meaning: { en: 'engineering', vi: 'kỹ thuật' }
        },
        {
          ja: '{文|ぶん}{学|がく}',

          meaning: { en: 'literature', vi: 'văn học' }
        },
        {
          ja: '{心|しん}{理|り}{学|がく}',

          meaning: { en: 'psychology', vi: 'tâm lý học' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: 'バリ',
          partOfSpeech: 'noun',
          meaning: { en: 'Bali (Indonesia)', vi: 'Bali (Indonesia)' }
        },
        {
          word: 'ピカソ',
          partOfSpeech: 'noun',
          meaning: { en: 'Pablo Picasso (1881-1973)', vi: 'Pablo Picasso (1881-1973)' }
        },
        {
          word: 'のぞみ',
          partOfSpeech: 'noun',
          meaning: { en: 'Nozomi Shinkansen service', vi: 'Tàu Shinkansen Nozomi' }
        },
        {
          word: '{新|しん}{神|こう}{戸|べ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Shin-Kōbe Station (Hyogo)', vi: 'Ga Shin-Kōbe (Hyogo)' }
        }
      ]
    }
  ]
};
