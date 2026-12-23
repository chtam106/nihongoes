import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 28 (V-ながら, habitual 〜ています, 〜し〜し, それで, とき+particles). */
export const n4Lesson28: Lesson = {
  id: 'lesson-28',
  number: 28,
  title: {
    en: 'Reading while drinking coffee',
    vi: 'Vừa uống cà phê vừa đọc sách'
  },
  focus: {
    en: 'Describe simultaneous actions with V-ながら, habitual routines with 〜ています, list qualities or reasons with 〜し〜し, connect results with それで, and use particles after とき.',
    vi: 'Diễn tả hành động đồng thời với V-ながら, thói quen với 〜ています, liệt kê đặc điểm/lý do với 〜し〜し, nối kết quả với それで, và dùng trợ từ sau とき.'
  },
  vocab: [
    {
      word: '{売|う}れます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to sell well [パンが～: bread, etc.]',
        vi: 'bán chạy [パンが～: bánh mì, v.v.]'
      }
    },
    {
      word: '{踊|おど}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to dance', vi: 'nhảy múa' }
    },
    {
      word: 'かみます',
      partOfSpeech: 'verb',
      meaning: { en: 'to chew, to bite', vi: 'nhai, cắn' }
    },
    {
      word: '{選|えら}びます',
      partOfSpeech: 'verb',
      meaning: { en: 'to choose, to select', vi: 'lựa, lựa chọn' }
    },
    {
      word: '{通|かよ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to attend [大学に～: university]', vi: 'đi học [大学に～: đại học]' }
    },
    {
      word: 'メモします',
      partOfSpeech: 'verb',
      meaning: { en: 'to take notes, to memo', vi: 'ghi chép, ghi memo' }
    },
    {
      word: 'まじめ [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'serious, earnest', vi: 'nghiêm túc, ngoan' }
    },
    {
      word: '{熱|ねっ}{心|しん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'enthusiastic', vi: 'nhiệt tình' }
    },
    {
      word: '{偉|えら}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'great, admirable', vi: 'siêu, giỏi, đáng khâm phục' }
    },
    {
      word: 'ちょうどいい',
      partOfSpeech: 'adjective',
      meaning: { en: 'just right, perfect fit', vi: 'vừa vặn' }
    },
    {
      word: '{景|け}{色|しき}',
      partOfSpeech: 'noun',
      meaning: { en: 'scenery, view', vi: 'phong cảnh' }
    },
    {
      word: '{美|び}{容|よう}{院|いん}',
      partOfSpeech: 'noun',
      meaning: { en: 'beauty salon', vi: 'hiệu làm đẹp' }
    },
    {
      word: '{台|だい}{所|どころ}',
      partOfSpeech: 'noun',
      meaning: { en: 'kitchen', vi: 'nhà bếp' }
    },
    {
      word: '{経|けい}{験|けん}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'experience (~があります: have ~; ~をします: gain ~)',
        vi: 'kinh nghiệm (~が あります hoặc ~を します: có kinh nghiệm ~)'
      }
    },
    {
      word: '{力|ちから}',
      partOfSpeech: 'noun',
      meaning: { en: 'strength, power', vi: 'sức mạnh' }
    },
    {
      word: '{人|にん}{気|き}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'popularity [学生に～があります: popular with students]',
        vi: 'được yêu thích [学生に～があります: được sinh viên yêu thích]'
      }
    },
    {
      word: '{形|かたち}',
      partOfSpeech: 'noun',
      meaning: { en: 'shape, form', vi: 'hình dạng' }
    },
    {
      word: '{色|いろ}',
      partOfSpeech: 'noun',
      meaning: { en: 'color', vi: 'màu sắc' }
    },
    {
      word: '{味|あじ}',
      partOfSpeech: 'noun',
      meaning: { en: 'taste, flavor', vi: 'vị, mùi vị' }
    },
    {
      word: 'ガム',
      partOfSpeech: 'noun',
      meaning: { en: 'chewing gum', vi: 'gum - kẹo cao su' }
    },
    {
      word: '{品|しな}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'goods, merchandise', vi: 'hàng hóa' }
    },
    {
      word: '{値|ね}{段|だん}',
      partOfSpeech: 'noun',
      meaning: { en: 'price', vi: 'giá cả' }
    },
    {
      word: '{給|きゅう}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'salary', vi: 'tiền lương' }
    },
    {
      word: 'ボーナス',
      partOfSpeech: 'noun',
      meaning: { en: 'bonus', vi: 'bonus - tiền thưởng' }
    },
    {
      word: 'ゲーム',
      partOfSpeech: 'noun',
      meaning: { en: 'game', vi: 'trò chơi, game' }
    },
    {
      word: '{番|ばん}{組|ぐみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'TV/radio program', vi: 'chương trình truyền hình, phát thanh' }
    },
    {
      word: 'ドラマ',
      partOfSpeech: 'noun',
      meaning: { en: 'TV drama', vi: 'drama - phim truyền hình' }
    },
    {
      word: '{歌|か}{手|しゅ}',
      partOfSpeech: 'noun',
      meaning: { en: 'singer', vi: 'ca sĩ' }
    },
    {
      word: '{小|しょう}{説|せつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'novel', vi: 'tiểu thuyết' }
    },
    {
      word: '{小|しょう}{説|せつ}{家|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'novelist', vi: 'nhà văn, tiểu thuyết gia' }
    },
    {
      word: '～{家|か}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ professional (writer, artist, etc.)', vi: 'nhà ~ (nghề nghiệp)' }
    },
    {
      word: '～{機|き}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ machine', vi: 'máy ~' }
    },
    {
      word: '{息|むす}{子|こ}',
      partOfSpeech: 'noun',
      meaning: { en: "son (one's own)", vi: 'con trai (của mình)' }
    },
    {
      word: '{息|むす}{子|こ}さん',
      partOfSpeech: 'noun',
      meaning: { en: "son (someone else's)", vi: 'con trai (của người khác)' }
    },
    {
      word: '{娘|むすめ}',
      partOfSpeech: 'noun',
      meaning: { en: "daughter (one's own)", vi: 'con gái (của mình)' }
    },
    {
      word: '{娘|むすめ}さん',
      partOfSpeech: 'noun',
      meaning: { en: "daughter (someone else's)", vi: 'con gái (của người khác)' }
    },
    {
      word: '{自|じ}{分|ぶん}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'oneself', vi: 'bản thân, mình' }
    },
    {
      word: '{将|しょう}{来|らい}',
      partOfSpeech: 'noun',
      meaning: { en: 'future', vi: 'tương lai' }
    },
    {
      word: 'しばらく',
      partOfSpeech: 'adverb',
      meaning: { en: 'for a while', vi: 'một lúc, một thời gian' }
    },
    {
      word: 'たいてい',
      partOfSpeech: 'adverb',
      meaning: { en: 'usually, generally', vi: 'thường thì, thông thường' }
    },
    {
      word: 'それに',
      partOfSpeech: 'conjunction',
      meaning: { en: 'moreover, besides', vi: 'hơn nữa, thêm nữa' }
    },
    {
      word: 'それで',
      partOfSpeech: 'conjunction',
      meaning: { en: 'therefore, so', vi: 'vì thế, thế nên' }
    },
    {
      word: 'お{知|し}らせ',
      partOfSpeech: 'noun',
      meaning: { en: 'notice, announcement', vi: 'thông báo' }
    },
    {
      word: '{参|さん}{加|か}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to participate, to take part', vi: 'tham gia' }
    },
    {
      word: '{日|ひ}にち',
      partOfSpeech: 'noun',
      meaning: { en: 'date, day (of an event)', vi: 'ngày, thời gian (sự kiện)' }
    },
    {
      word: '{土|ど}',
      partOfSpeech: 'noun',
      meaning: { en: 'Saturday (written day marker)', vi: 'thứ bảy (ký hiệu ngày)' }
    },
    {
      word: '{体|たい}{育|いく}{館|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'gymnasium', vi: 'nhà thi đấu thể thao' }
    },
    {
      word: '{無|む}{料|りょう}',
      partOfSpeech: 'adjective',
      meaning: { en: 'free of charge', vi: 'miễn phí' }
    },
    {
      word: '{誘|さそ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to invite, to ask someone along', vi: 'mời, rủ' }
    },
    {
      word: 'イベント',
      partOfSpeech: 'noun',
      meaning: { en: 'event', vi: 'event - sự kiện' }
    },
    {
      word: '{実|じつ}は',
      partOfSpeech: 'adverb',
      meaning: { en: 'Actually, to tell the truth', vi: 'Thực ra' }
    }
  ],
  phrases: [
    {
      word: 'ちょっと お{願|ねが}いが あるんですが。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I have a small favor to ask.',
        vi: 'Tôi có chút việc muốn nhờ.'
      }
    },
    {
      word: 'うーん',
      partOfSpeech: 'interjection',
      meaning: { en: 'Hmm, well...', vi: 'Ừm...' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson28-homestay',
      title: {
        en: 'Could you teach me English?',
        vi: 'Anh dạy tiếng Anh giúp em được không?'
      },
      speakers: [
        { id: 'ogawa', name: '小川', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'ogawa',
          ja: 'ミラーさん、ちょっと お{願|ねが}いが あるんですが。',
          meaning: {
            en: 'Mr. Miller, I have a small favor to ask.',
            vi: 'Anh Miller, em có chút việc muốn nhờ.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{何|なん}ですか。',
          meaning: { en: 'Sure, what is it?', vi: 'Vâng, việc gì?' }
        },
        {
          speakerId: 'ogawa',
          ja: '{実|じつ}は、8{月|がつ}に オーストラリアへ ホームステイに {行|い}くんです。',
          meaning: {
            en: 'Actually, I am going on a homestay to Australia in August.',
            vi: 'Thực ra, tháng 8 em đi homestay ở Úc.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。',
          meaning: { en: 'That sounds great.', vi: 'Hay quá.' }
        },
        {
          speakerId: 'ogawa',
          ja: '{今|いま}、{友|とも}{達|だち}と {英|えい}{語|ご}を {勉|べん}{強|きょう}しているんですが、あまり {上|じょう}{達|たつ}しません。',
          meaning: {
            en: 'I am studying English with a friend now, but I am not improving much.',
            vi: 'Bây giờ em đang học tiếng Anh với một người bạn, nhưng không tiến bộ lắm.'
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{先|せん}{生|せい}が いないし、{英|えい}{語|ご}を {話|はな}す {機|き}{会|かい}も {少|すく}ないんです。',
          meaning: {
            en: 'There is no teacher, and I also have few chances to speak English.',
            vi: 'Không có thầy, lại ít cơ hội nói tiếng Anh.'
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'ミラーさん、{英|えい}{語|ご}の {先|せん}{生|せい}に なって いただけませんか。',
          meaning: {
            en: 'Mr. Miller, could you be my English teacher?',
            vi: 'Anh Miller, anh làm thầy tiếng Anh giúp em được không?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'うーん、{仕|し}{事|ごと}が ちょっと {忙|いそが}しいんですが……。',
          meaning: {
            en: 'Hmm, work is a little busy, though...',
            vi: 'Ừm, công việc hơi bận...'
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{時|じ}{間|かん}の ある とき、お{茶|ちゃ}を {飲|の}みながら {勉|べん}{強|きょう}しませんか。',
          meaning: {
            en: 'When you have time, shall we study while drinking tea?',
            vi: 'Lúc rảnh, mình vừa uống trà vừa học nhé?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。{出|しゅっ}{張|ちょう}が {多|おお}いし、{日|に}{本|ほん}{語|ご}の {試|し}{験|けん}も {近|ちか}いんです。',
          meaning: {
            en: 'I am sorry. I have many business trips, and a Japanese exam is coming up too.',
            vi: 'Xin lỗi. Anh đi công tác nhiều, lại sắp thi tiếng Nhật nữa.'
          }
        },
        {
          speakerId: 'ogawa',
          ja: 'そうですか。',
          meaning: { en: 'I see.', vi: 'Vậy à.' }
        },
        {
          speakerId: 'miller',
          ja: '{申|もう}し{訳|わけ}ありません。',
          meaning: { en: 'I am very sorry.', vi: 'Em thành thật xin lỗi.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ながら V',
      flashcardSentences: [
        {
          ja: '{歌|うた}を {歌|うた}いながら {料|りょう}{理|り}します。',
          meaning: { en: 'I cook while singing.', vi: 'Tôi vừa hát vừa nấu ăn.' }
        },
        {
          ja: 'いいえ。{運|うん}{転|てん}する ときは、{電|でん}{話|わ}を しません。',
          meaning: {
            en: "No. When I drive, I don't make phone calls.",
            vi: 'Không. Khi lái xe thì tôi không gọi điện.'
          }
        },
        {
          ja: '{運|うん}{転|てん}しながら {電|でん}{話|わ}を しますか。',
          meaning: {
            en: 'Do you talk on the phone while driving?',
            vi: 'Bạn có vừa lái xe vừa gọi điện không?'
          }
        }
      ],
      clozes: [
        {
          before: 'テレビを ',
          answer: '{見|み}',
          after: 'ながら {晩|ばん}ごはんを {食|た}べます。',
          distractors: ['{見|み}る', '{見|み}て', '{見|み}た'],
          meaning: { en: 'I eat dinner while watching TV.', vi: 'Tôi vừa xem tivi vừa ăn tối.' }
        },
        {
          before: 'メモし',
          answer: 'ながら',
          after: ' {先|せん}{生|せい}の {話|はなし}を {聞|き}きます。',
          distractors: ['て', 'たり', 'てから'],
          meaning: {
            en: 'I listen to the teacher while taking notes.',
            vi: 'Tôi vừa ghi chép vừa nghe thầy giáo nói.'
          }
        },
        {
          before: '{彼|かれ}は {大|だい}{学|がく}に ',
          answer: '{通|かよ}い',
          after: 'ながら {働|はたら}いています。',
          distractors: ['{通|かよ}う', '{通|かよ}って', '{通|かよ}わ'],
          meaning: {
            en: 'He works while attending university.',
            vi: 'Anh ấy vừa đi học đại học vừa đi làm.'
          }
        }
      ],
      highlights: ['ながら'],
      title: { en: 'Doing two things at once (V-ながら)', vi: 'Vừa ... vừa ... (V-ながら)' },
      explanation: {
        en: 'Attach ながら to the ます-stem of V1 to show the same person does V2 while doing V1. V2 is the main action. It can also describe two ongoing states over a longer period.',
        vi: 'Gắn ながら vào gốc ます của V1 để cùng một người vừa làm V1 vừa làm V2. V2 là hành động chính. Cũng dùng cho hai việc làm song song trong một thời gian dài.'
      },
      examples: [
        {
          ja: 'テレビを {見|み}ながら {晩|ばん}ごはんを {食|た}べます。',
          meaning: { en: 'I eat dinner while watching TV.', vi: 'Tôi vừa xem tivi vừa ăn tối.' }
        },
        {
          ja: 'メモしながら {先|せん}{生|せい}の {話|はなし}を {聞|き}きます。',
          meaning: {
            en: 'I listen to the teacher while taking notes.',
            vi: 'Tôi vừa ghi chép vừa nghe thầy giảng.'
          }
        },
        {
          ja: '{彼|かれ}は {大|だい}{学|がく}に {通|かよ}いながら {働|はたら}いています。',
          meaning: {
            en: 'He works while attending university.',
            vi: 'Anh ấy vừa đi học đại học vừa đi làm.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'When asked whether you do two things at once, you can deny with とき.',
          vi: 'Khi được hỏi có vừa làm hai việc cùng lúc không, có thể trả lời không bằng 〜ときは 〜ません.'
        },
        examples: [
          {
            ja: 'テレビを {見|み}ながら {宿|しゅく}{題|だい}を しますか。',
            meaning: {
              en: 'Do you do your homework while watching TV?',
              vi: 'Bạn vừa xem tivi vừa làm bài tập à?'
            },

            dialogueGroup: 'qa-28-1-1'
          },
          {
            ja: '……いいえ。{宿|しゅく}{題|だい}を する ときは、テレビを {見|み}ません。',
            meaning: {
              en: "...No. When I do homework, I don't watch TV.",
              vi: '...Không. Lúc làm bài tập thì tôi không xem tivi.'
            },

            dialogueGroup: 'qa-28-1-1'
          }
        ]
      }
    },
    {
      pattern: 'V-て います (habit)',
      flashcardSentences: [
        {
          ja: '{毎|まい}{晩|ばん} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}して います。',
          meaning: {
            en: 'I study Japanese every night. (an ongoing habit)',
            vi: 'Tối nào tôi cũng học tiếng Nhật. (thói quen đang duy trì)'
          }
        },
        {
          ja: 'たいてい {本|ほん}を {読|よ}んで います。',
          meaning: {
            en: 'I usually read books. (answer to "What do you do on your days off?")',
            vi: 'Tôi thường đọc sách. (trả lời câu "Ngày nghỉ bạn thường làm gì?")'
          }
        },
        {
          ja: '{休|やす}みの {日|ひ}は たいてい {何|なに}を して いますか。',
          meaning: { en: 'What do you do on your days off?', vi: 'Ngày nghỉ bạn thường làm gì?' }
        },
        {
          ja: '{学|がく}{生|せい}の とき、{毎|まい}{朝|あさ} {走|はし}って いました。',
          meaning: {
            en: 'When I was a student, I used to run every morning.',
            vi: 'Hồi còn là sinh viên, sáng nào tôi cũng chạy bộ.'
          }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{朝|あさ} ジョギングを ',
          answer: 'しています',
          after: '。',
          distractors: ['していました', 'してあります', 'しましょう'],
          meaning: {
            en: 'I go jogging every morning. (a current habit)',
            vi: 'Sáng nào tôi cũng chạy bộ. (thói quen hiện nay)'
          }
        },
        {
          before:
            '{学|がく}{生|せい}の とき、{毎|まい}{日|にち} {図|と}{書|しょ}{館|かん}で {勉|べん}{強|きょう}して ',
          answer: 'いました',
          after: '。',
          distractors: ['います', 'あります', 'いましょう'],
          meaning: {
            en: 'When I was a student, I studied at the library every day.',
            vi: 'Hồi là sinh viên, ngày nào tôi cũng học ở thư viện.'
          }
        },
        {
          before: '{休|やす}みの {日|ひ}は たいてい {絵|え}を ',
          answer: '{描|か}いています',
          after: '。',
          distractors: ['{描|か}きています', '{描|か}いてあります', '{描|か}いていました'],
          meaning: {
            en: 'On my days off I usually paint. (a current habit)',
            vi: 'Ngày nghỉ tôi thường vẽ tranh. (thói quen hiện nay)'
          }
        }
      ],
      highlights: ['て', 'い', 'ます'],
      title: { en: 'Habitual actions (〜ています)', vi: 'Thói quen (〜ています)' },
      explanation: {
        en: 'V-て います can describe a repeated habitual action. For a past habit use 〜ていました.',
        vi: 'V-て います diễn tả hành động lặp lại thành thói quen. Thói quen quá khứ dùng 〜ていました.'
      },
      examples: [
        {
          ja: '{毎|まい}{朝|あさ} ジョギングを しています。',
          meaning: { en: 'I go jogging every morning.', vi: 'Tôi chạy bộ hàng sáng.' }
        },
        {
          ja: '{休|やす}みの {日|ひ}は たいてい {絵|え}を {描|か}いています。',
          meaning: {
            en: 'On days off I usually paint pictures.',
            vi: 'Ngày nghỉ thường thì tôi vẽ tranh.'
          }
        },
        {
          ja: '{学|がく}{生|せい}の とき、{毎|まい}{日|にち} {図|と}{書|しょ}{館|かん}で {勉|べん}{強|きょう}して いました。',
          meaning: {
            en: 'When I was a student, I studied at the library every day.',
            vi: 'Hồi còn là sinh viên, ngày nào tôi cũng học ở thư viện.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{休|やす}みの {日|ひ}、{何|なに}を していますか。',
            meaning: {
              en: 'What do you do on your days off?',
              vi: 'Ngày nghỉ anh/chị thường làm gì?'
            },

            dialogueGroup: 'qa-28-2-1'
          },
          {
            ja: '……たいてい ゲームを しています。',
            meaning: { en: '...Usually I play games.', vi: '...Thông thường thì tôi chơi game.' },
            dialogueGroup: 'qa-28-2-1'
          }
        ]
      }
    },
    {
      pattern: 'plain し、plain し、～',
      flashcardSentences: [
        {
          ja: 'この {店|みせ}は {安|やす}いし、おいしいし、いつも {込|こ}んで います。',
          meaning: {
            en: "This place is cheap and tasty, so it's always crowded.",
            vi: 'Quán này vừa rẻ vừa ngon nên lúc nào cũng đông.'
          }
        },
        {
          ja: '{部|へ}{屋|や}も {広|ひろ}いし、{駅|えき}も {近|ちか}いし、とても いいです。',
          meaning: {
            en: 'The rooms are spacious, the station is close, it\'s great. (answer to "How is your new apartment?")',
            vi: 'Phòng rộng, ga lại gần, rất tốt. (trả lời câu "Căn hộ mới thế nào?")'
          }
        },
        {
          ja: '{新|あたら}しい アパートは どうですか。',
          meaning: { en: 'How is your new apartment?', vi: 'Căn hộ mới thế nào?' }
        }
      ],
      clozes: [
        {
          before: 'ワンさんは {親|しん}{切|せつ}',
          answer: 'だし',
          after:
            '、{英|えい}{語|ご}も {上|じょう}{手|ず}だし、それに {料|りょう}{理|り}も できます。',
          distractors: ['し', 'なし', 'で'],
          meaning: {
            en: 'Mr. Wang is kind, good at English, and he can cook too.',
            vi: 'Anh Wang vừa tốt bụng, vừa giỏi tiếng Anh, lại còn biết nấu ăn.'
          }
        },
        {
          before: 'この {店|みせ}は {品|しな}{物|もの}も いい',
          answer: 'し',
          after: '、{値|ね}{段|だん}も {安|やす}いし、よく {買|か}いに {来|き}ます。',
          distractors: ['だし', 'くし', 'から'],
          meaning: {
            en: 'This shop has good goods and low prices, so I often come here.',
            vi: 'Cửa hàng này hàng tốt mà giá cũng rẻ, nên tôi hay đến mua.'
          }
        },
        {
          before: '「どうして この {美|び}{容|よう}{院|いん}へ {来|く}るんですか。」「{近|ちか}い',
          answer: 'し',
          after: '、{上|じょう}{手|ず}だし……。」',
          distractors: ['だし', 'くて', 'なし'],
          meaning: {
            en: 'Why do you come to this salon? - It is close, and they are skilled...',
            vi: 'Sao bạn hay đến tiệm làm đẹp này? - Vì gần, lại làm khéo nữa...'
          }
        }
      ],
      highlights: ['し'],
      title: {
        en: 'Listing qualities or reasons (〜し〜し)',
        vi: 'Liệt kê đặc điểm/lý do (〜し〜し)'
      },
      explanation: {
        en: 'Plain-form し lists two or more similar points about one subject (attributes) or gives multiple reasons for what follows. With が/を the particle is often dropped and も appears. それに adds emphasis. The conclusion may be omitted or end with から.',
        vi: 'Thể thường + し liệt kê nhiều đặc điểm của cùng một chủ thể, hoặc nhiều lý do cho ý phía sau. Lúc này が/を thường đổi thành も. それに dùng để thêm một ý nữa. Có thể bỏ lửng phần kết luận, hoặc kết bằng から.'
      },
      examples: [
        {
          ja: 'ワンさんは {親|しん}{切|せつ}だし、{英|えい}{語|ご}も {上|じょう}{手|ず}だし、それに {料|りょう}{理|り}も できます。',
          meaning: {
            en: 'Mr. Wang is kind, good at English, and on top of that he can cook.',
            vi: 'Anh Wang tốt bụng, tiếng Anh giỏi, hơn nữa lại biết nấu ăn.'
          }
        },
        {
          ja: 'この {店|みせ}は {品|しな}{物|もの}も いいし、{値|ね}{段|だん}も {安|やす}いし、よく {買|か}いに {来|き}ます。',
          meaning: {
            en: 'This shop has good goods and low prices, so I often come to shop here.',
            vi: 'Cửa hàng này hàng tốt, giá lại rẻ, nên tôi hay đến mua.'
          }
        },
        {
          ja: '{富|ふ}{士|じ}{大|だい}{学|がく}は {有|ゆう}{名|めい}だし、{先|せん}{生|せい}も {偉|えら}いし、それに {寮|りょう}も あります。',
          meaning: {
            en: 'Fuji University is famous, has great teachers, and furthermore has a dorm.',
            vi: 'Đại học Fuji nổi tiếng, có nhiều giảng viên giỏi, thêm nữa lại có ký túc xá.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どうして この {美|び}{容|よう}{院|いん}へ {来|く}るんですか。',
            meaning: {
              en: 'Why do you come to this hair salon?',
              vi: 'Sao bạn hay đến hiệu làm đẹp này thế?'
            },

            dialogueGroup: 'qa-28-3-1'
          },
          {
            ja: '……{近|ちか}いし、{上|じょう}{手|ず}だし……。',
            meaning: {
              en: "...It's close, and they're good at it...",
              vi: '...Vì gần, lại làm khéo nữa...'
            },

            dialogueGroup: 'qa-28-3-1'
          },
          {
            ja: 'どうして {日|に}{本|ほん}の ドラマが {好|す}きなんですか。',
            meaning: {
              en: 'Why do you like Japanese TV dramas?',
              vi: 'Sao bạn thích phim truyền hình Nhật thế?'
            },

            dialogueGroup: 'qa-28-3-2'
          },
          {
            ja: '……{歌|うた}も いいし、{話|はなし}も おもしろいですから。',
            meaning: {
              en: '...Because the songs are good and the stories are interesting.',
              vi: '...Vì bài hát hay, chuyện phim lại thú vị.'
            },

            dialogueGroup: 'qa-28-3-2'
          }
        ]
      }
    },
    {
      pattern: 'それで',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}が {遅|おく}れました。それで {会|かい}{議|ぎ}に {間|ま}に{合|あ}いませんでした。',
          meaning: {
            en: "The train was late. That's why I didn't make it to the meeting. (link to the result, in a narrative tone)",
            vi: 'Tàu điện bị trễ. Vì thế tôi không kịp cuộc họp. (nối sang kết quả, giọng kể chuyện)'
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}の {会|かい}{社|しゃ}で {働|はたら}きたいです。',
          answer: 'それで',
          after: ' {毎|まい}{日|にち} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}して います。',
          distractors: ['それに', 'それから', 'でも'],
          meaning: {
            en: 'I want to work at a Japanese company. That is why I study Japanese every day.',
            vi: 'Tôi muốn làm việc ở công ty Nhật. Vì thế ngày nào tôi cũng học tiếng Nhật.'
          }
        },
        {
          before:
            '「この アパートは {駅|えき}から {近|ちか}いし、{家|や}{賃|ちん}も {安|やす}いし……。」「',
          answer: 'それで',
          after: ' {学|がく}{生|せい}が {多|おお}いんですね。」',
          distractors: ['それに', 'それから', 'でも'],
          meaning: {
            en: 'This apartment is close to the station and the rent is low... - So that is why there are many students.',
            vi: 'Căn hộ này gần ga, tiền thuê lại rẻ... - Vì thế nên nhiều sinh viên ở nhỉ.'
          }
        },
        {
          before: 'ワンさんは {親|しん}{切|せつ}だし、{英|えい}{語|ご}も {上|じょう}{手|ず}です。',
          answer: 'それに',
          after: ' {料|りょう}{理|り}も できます。',
          distractors: ['それで', 'それから', 'でも'],
          meaning: {
            en: 'Mr. Wang is kind and good at English. On top of that, he can cook.',
            vi: 'Anh Wang tốt bụng, giỏi tiếng Anh. Hơn nữa còn biết nấu ăn.'
          }
        }
      ],
      highlights: ['それで'],
      title: { en: 'Therefore (それで)', vi: 'Vì thế (それで)' },
      explanation: {
        en: 'それで joins two sentences: the first gives a cause or reason, the second the result that follows from it, like "so, that is why".',
        vi: 'それで nối hai câu: câu trước nêu nguyên nhân hay lý do, câu sau nêu kết quả, nghĩa là "vì thế, thế nên".'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}の {会|かい}{社|しゃ}で {働|はたら}きたいです。それで {毎|まい}{日|にち} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}して います。',
          meaning: {
            en: 'I want to work at a Japanese company. That is why I study Japanese every day.',
            vi: 'Tôi muốn làm việc ở công ty Nhật. Vì thế ngày nào tôi cũng học tiếng Nhật.'
          }
        },
        {
          ja: 'この アパートは {駅|えき}から {近|ちか}いし、{家|や}{賃|ちん}も {安|やす}いし……。',
          meaning: {
            en: 'This apartment is close to the station, and the rent is cheap...',
            vi: 'Căn hộ này gần ga, tiền thuê lại rẻ...'
          },

          dialogueGroup: 'd-28-4-1'
        },
        {
          ja: '……それで {学|がく}{生|せい}が {多|おお}いんですね。',
          meaning: {
            en: '...So that is why there are so many students.',
            vi: '...Thế nên nhiều sinh viên ở nhỉ.'
          },

          dialogueGroup: 'd-28-4-1'
        }
      ]
    },
    {
      pattern: 'V-とき + particle',
      flashcardSentences: [
        {
          ja: '{寝|ね}る ときは、{電|でん}{気|き}を {消|け}します。',
          meaning: {
            en: 'When I go to bed, I turn off the light.',
            vi: 'Khi đi ngủ thì tôi tắt đèn.'
          }
        }
      ],
      clozes: [
        {
          before: '{本|ほん}を {読|よ}む とき',
          answer: 'は',
          after: '、{眼|め}{鏡|がね}を かけます。',
          distractors: ['が', 'を', 'で'],
          meaning: { en: 'When I read, I wear glasses.', vi: 'Khi đọc sách thì tôi đeo kính.' }
        },
        {
          before: '{疲|つか}れた とき',
          answer: 'や',
          after: ' {暇|ひま}な とき、よく {音|おん}{楽|がく}を {聞|き}きます。',
          distractors: ['の', 'も', 'が'],
          meaning: {
            en: "When I'm tired or free, I often listen to music.",
            vi: 'Những lúc mệt hay lúc rảnh, tôi thường nghe nhạc.'
          }
        },
        {
          before: '{時|じ}{間|かん}',
          answer: 'の',
          after: ' ある とき、{美|び}{容|よう}{院|いん}へ {行|い}きます。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            en: 'When I have time, I go to the beauty salon.',
            vi: 'Lúc có thời gian, tôi đi tiệm làm đẹp.'
          }
        }
      ],
      highlights: ['とき'],
      title: { en: 'Particles after とき', vi: 'Trợ từ sau とき' },
      explanation: {
        en: 'とき is a noun, so particles can follow it. や lists several times.',
        vi: 'とき là danh từ nên có thể thêm trợ từ. Dùng や để liệt kê nhiều thời điểm.'
      },
      examples: [
        {
          ja: '{本|ほん}を {読|よ}む ときは、{眼|め}{鏡|がね}を かけます。',
          meaning: {
            en: 'When I read books, I put on my glasses.',
            vi: 'Khi đọc sách thì tôi đeo kính.'
          }
        },
        {
          ja: '{疲|つか}れた ときや {暇|ひま}な とき、よく {音|おん}{楽|がく}を {聞|き}きます。',
          meaning: {
            en: "When I'm tired or free, I often listen to music.",
            vi: 'Những lúc mệt hay lúc rảnh, tôi hay nghe nhạc.'
          }
        },
        {
          ja: '{時|じ}{間|かん}の ある とき、{美|び}{容|よう}{院|いん}へ {行|い}きます。',
          meaning: {
            en: 'When I have time, I go to the beauty salon.',
            vi: 'Lúc rảnh, tôi đi hiệu làm đẹp.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson28-event',
      title: { en: 'Community event notice', vi: 'Thông báo sự kiện cộng đồng' },
      titleJa: '{地|ち}{域|いき}の イベント',

      lines: [
        {
          ja: '{体|たい}{育|いく}{館|かん}の {入|いり}{口|ぐち}に お{知|し}らせが ありました。',
          meaning: {
            en: 'There was a notice at the gym entrance.',
            vi: 'Ở cửa nhà thi đấu có thông báo.'
          }
        },
        {
          ja: '{日|ひ}にちは 10{月|がつ}15{日|にち}（{土|ど}）です。イベントは {無|む}{料|りょう}です。',
          meaning: {
            en: 'The date is October 15 (Sat). The event is free.',
            vi: 'Ngày 15 tháng 10 (thứ bảy). Sự kiện miễn phí.'
          }
        },
        {
          ja: '{私|わたし}は {友|とも}{達|だち}を {誘|さそ}って {参|さん}{加|か}しました。たいてい {家|うち}で ゲームを していますが、{今日|きょう}は {外|そと}で {踊|おど}りました。',
          meaning: {
            en: 'I invited a friend and took part. I usually play games at home, but today we danced outside.',
            vi: 'Tôi rủ bạn bè tham gia. Thường ở nhà chơi game, nhưng hôm nay ra ngoài múa.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where was the notice posted?', vi: 'Thông báo dán ở đâu?' },
          ja: 'お{知|し}らせは どこに ありましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'At the gym entrance', vi: 'Cửa nhà thi đấu' },
              ja: '{体|たい}{育|いく}{館|かん}の {入|いり}{口|ぐち}'
            },
            {
              id: 'b',
              label: { en: 'At the beauty salon', vi: 'Hiệu làm đẹp' },
              ja: '{美|び}{容|よう}{院|いん}'
            },
            {
              id: 'c',
              label: { en: 'In the kitchen', vi: 'Nhà bếp' },
              ja: '{台|だい}{所|どころ}'
            },
            {
              id: 'd',
              label: { en: 'At a real estate office', vi: 'Công ty bất động sản' },
              ja: '{不|ふ}{動|どう}{産|さん}{屋|や}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How much does the event cost?', vi: 'Sự kiện có mất phí không?' },
          ja: 'イベントは いくらですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Free', vi: 'Miễn phí' },
              ja: '{無|む}{料|りょう}です'
            },
            {
              id: 'b',
              label: { en: '1,000 yen', vi: '1.000 yên' },
              ja: '1000{円|えん}です'
            },
            { id: 'c', label: { en: 'Salary bonus', vi: 'Tiền thưởng' }, ja: 'ボーナスです' },
            {
              id: 'd',
              label: { en: "Two months' rent", vi: 'Tiền thuê hai tháng' },
              ja: '{家|や}{賃|ちん}の 2か{月|げつ}です'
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
      title: { en: 'Renting an apartment', vi: 'Thuê nhà' },
      introTerm: {
        ja: 'うちを{借|か}りる'
      },
      layout: 'stacked',
      rows: [
        {
          number: '①',
          ja: '{中|ちゅう}{央|おう}{線|せん}',

          meaning: { en: 'train line (Chūō Line)', vi: 'tuyến tàu (tuyến Chūō)' }
        },
        {
          number: '②',
          ja: '{西|にし}{荻|おぎ}{窪|くぼ}{駅|えき}',

          meaning: { en: 'nearest station (Nishi-Ogikubo)', vi: 'ga gần nhất (Nishi-Ogikubo)' }
        },
        {
          number: '③',
          ja: '{徒|と}{歩|ほ}5{分|ふん}',

          meaning: { en: '5 minutes on foot', vi: 'đi bộ 5 phút' }
        },
        {
          number: '④',
          ja: 'マンション',
          meaning: {
            en: 'concrete apartment building (アパート = wooden low-rise; 一戸建て = detached house)',
            vi: 'chung cư bê tông (アパート là nhà gỗ 1-2 tầng, 一戸建て là nhà riêng)'
          }
        },
        {
          number: '⑤',
          ja: '{築|ちく}3{年|ねん}',

          meaning: { en: 'built 3 years ago', vi: 'xây 3 năm trước' }
        },
        {
          number: '⑥',
          ja: '{家|や}{賃|ちん}',

          meaning: { en: 'rent', vi: 'tiền thuê nhà' }
        },
        {
          number: '⑦',
          ja: '{敷|しき}{金|きん}',

          meaning: {
            en: 'security deposit (partially refunded when moving out)',
            vi: 'tiền đặt cọc (trả lại một phần khi chuyển đi)'
          }
        },
        {
          number: '⑧',
          ja: '{礼|れい}{金|きん}',

          meaning: {
            en: 'key money (non-refundable gift to landlord)',
            vi: 'tiền lễ ( không hoàn lại, tặng chủ nhà)'
          }
        },
        {
          number: '⑨',
          ja: '{管|かん}{理|り}{費|ひ}',

          meaning: { en: 'management fee', vi: 'phí quản lý' }
        },
        {
          number: '⑩',
          ja: '{南|みなみ}{向|む}き',

          meaning: { en: 'south-facing', vi: 'hướng nam' }
        },
        {
          number: '⑪',
          ja: '10{階|かい}{建|だ}ての8{階|かい}',

          meaning: { en: '8th floor of a 10-story building', vi: 'tầng 8 tòa nhà 10 tầng' }
        },
        {
          number: '⑫',
          ja: '2LDK',
          meaning: {
            en: '2 bedrooms + living/dining/kitchen',
            vi: '2 phòng ngủ + phòng khách/ăn/bếp'
          }
        },
        {
          number: '⑬',
          ja: '6{畳|じょう}',

          meaning: {
            en: '6 tatami mats (~1.62 m² each)',
            vi: '6 chiếu (1 畳 ≈ 1,62 m²)'
          }
        },
        {
          number: '⑭',
          ja: '{不|ふ}{動|どう}{産|さん}',

          meaning: { en: 'real estate agency', vi: 'đại lý bất động sản' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Floor plan terms', vi: 'Thuật ngữ sơ đồ nhà' },
      includeInQuiz: false,
      items: [
        {
          word: '{玄|げん}{関|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'entrance (genkan)', vi: 'cửa vào (genkan)' }
        },
        {
          word: '{浴|よく}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { en: 'bathroom (bath room)', vi: 'phòng tắm' }
        },
        {
          word: '{和|わ}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Japanese-style room', vi: 'phòng kiểu Nhật' }
        },
        {
          word: '{洋|よう}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Western-style room', vi: 'phòng kiểu Tây' }
        },
        {
          word: '{押|おし}{入|いれ}',
          partOfSpeech: 'noun',
          meaning: { en: 'closet (tatami room storage)', vi: 'tủ đựng đồ (phòng tatami)' }
        }
      ]
    }
  ]
};
