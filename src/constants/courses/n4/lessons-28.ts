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
      meaning: {
        en: 'to attend, to go regularly [大学に～: university]',
        vi: 'theo học, đi đều đặn đến một nơi [大学に～: đại học]'
      }
    },
    {
      word: 'メモします',
      partOfSpeech: 'verb',
      meaning: { en: 'to take notes, to memo', vi: 'ghi chép, ghi lại (cho nhớ)' }
    },
    {
      word: 'まじめ [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'serious, earnest', vi: 'nghiêm túc, chăm chỉ' }
    },
    {
      word: '{熱|ねっ}{心|しん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'enthusiastic', vi: 'nhiệt tình, hăng hái' }
    },
    {
      word: '{偉|えら}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'great, admirable', vi: 'giỏi giang, đáng khâm phục' }
    },
    {
      word: 'ちょうどいい',
      partOfSpeech: 'adjective',
      meaning: { en: 'just right, perfect fit', vi: 'vừa vặn, vừa đúng' }
    },
    {
      word: '{景|け}{色|しき}',
      partOfSpeech: 'noun',
      meaning: { en: 'scenery, view', vi: 'phong cảnh' }
    },
    {
      word: '{美|び}{容|よう}{院|いん}',
      partOfSpeech: 'noun',
      meaning: { en: 'hair salon, beauty salon', vi: 'tiệm làm tóc, salon tóc' }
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
        en: 'experience [～が あります: to have ~] [～を します: to gain ~]',
        vi: 'kinh nghiệm [～が あります: có ~] [～を します: trải qua, có thêm ~]'
      }
    },
    {
      word: '{力|ちから}',
      partOfSpeech: 'noun',
      meaning: { en: 'strength, power', vi: 'sức, sức lực' }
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
      meaning: { en: 'price', vi: 'giá, giá tiền' }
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
      meaning: {
        en: '~ professional (writer, artist, etc.)',
        vi: 'nhà ~ (người làm nghề, 小説家: nhà văn)'
      }
    },
    {
      word: '～{機|き}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ machine (洗濯機: washing machine)', vi: 'máy ~ (洗濯機: máy giặt)' }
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
      word: 'お{願|ねが}い',
      partOfSpeech: 'noun',
      meaning: { en: 'request, favor to ask', vi: 'lời nhờ, việc muốn nhờ' }
    },
    {
      word: '{会|かい}{話|わ}',
      partOfSpeech: 'noun',
      meaning: { en: 'conversation', vi: 'hội thoại, nói chuyện' }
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
      meaning: { en: 'date (of an event)', vi: 'ngày (diễn ra sự kiện)' }
    },
    {
      word: '{土|ど}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'Sat. (short for 土曜日 on notices)',
        vi: 'thứ bảy (viết tắt của 土曜日 trên thông báo)'
      }
    },
    {
      word: '{体|たい}{育|いく}{館|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'gymnasium', vi: 'nhà thi đấu thể thao' }
    },
    {
      word: '{無|む}{料|りょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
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
      meaning: { en: 'actually, to tell the truth', vi: 'thực ra, chuyện là' }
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
      id: 'conv-lesson28-event',
      title: { en: 'A favor about the town event', vi: 'Nhờ hát ở sự kiện của thị trấn' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'ミラーさん、ちょっと お{願|ねが}いが あるんですが。',
          meaning: {
            en: 'Mr. Miller, I have a small favor to ask.',
            vi: 'Anh Miller ơi, tôi có chút việc muốn nhờ.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{何|なん}ですか。',
          meaning: { en: 'Yes, what is it?', vi: 'Vâng, việc gì vậy?' }
        },
        {
          speakerId: 'sato',
          ja: '{実|じつ}は、{来|らい}{月|げつ} {体|たい}{育|いく}{館|かん}で {町|まち}の イベントが あるんです。そこで {歌|うた}を {歌|うた}って いただけませんか。',
          meaning: {
            en: 'Actually, there is a town event at the gym next month. Could you sing there?',
            vi: 'Chuyện là tháng sau có sự kiện của thị trấn ở nhà thi đấu. Anh hát ở đó giúp tôi được không?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'えっ、{私|わたし}が {歌|うた}うんですか。',
          meaning: { en: 'What, me, sing?', vi: 'Ơ, tôi hát ạ?' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。ミラーさんは {歌|うた}も {上|じょう}{手|ず}だし、ピアノも {弾|ひ}けるし……。',
          meaning: {
            en: 'Yes. You sing well, and you can play the piano too...',
            vi: 'Vâng. Anh vừa hát hay, vừa chơi được piano nữa...'
          }
        },
        {
          speakerId: 'miller',
          ja: 'うーん、でも、{人|ひと}の {前|まえ}で {歌|うた}った {経|けい}{験|けん}が ないんです。',
          meaning: {
            en: 'Hmm, but I have no experience singing in front of people.',
            vi: 'Ừm, nhưng tôi chưa có kinh nghiệm hát trước mọi người.'
          }
        },
        {
          speakerId: 'sato',
          ja: '{大|だい}{丈|じょう}{夫|ぶ}ですよ。{会|かい}{社|しゃ}の {人|ひと}も みんな {参|さん}{加|か}しますから。',
          meaning: {
            en: 'It will be all right. Everyone from the company is taking part too.',
            vi: 'Không sao đâu. Mọi người trong công ty cũng tham gia hết mà.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。じゃ、やります。{佐|さ}{藤|とう}さんは {何|なに}を するんですか。',
          meaning: {
            en: 'I see. Then I will do it. What are you going to do, Ms. Sato?',
            vi: 'Vậy à. Thế thì tôi làm. Còn chị Sato sẽ làm gì?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{歌|うた}いながら {踊|おど}ります。{毎|まい}{晩|ばん} うちで {練|れん}{習|しゅう}して いるんです。',
          meaning: {
            en: 'I will dance while singing. I practice at home every night.',
            vi: 'Tôi vừa hát vừa nhảy. Tối nào tôi cũng tập ở nhà đấy.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'それで いつも {眠|ねむ}いんですね。',
          meaning: {
            en: 'So that is why you are always sleepy.',
            vi: 'Thảo nào lúc nào chị cũng buồn ngủ.'
          }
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
        en: 'Take off ます from V1 and add ながら ({見|み}ます → {見|み}ながら): one person does V1 and V2 at the same time. V2, at the end of the sentence, is the main action, and it also shows the tense. V-ながら is used for two things going on over a long period too ({働|はたら}きながら {大|だい}{学|がく}に {通|かよ}います).',
        vi: 'Bỏ ます của V1 rồi thêm ながら ({見|み}ます → {見|み}ながら): cùng một người vừa làm V1 vừa làm V2. V2 đứng cuối câu là hành động chính, và cũng cho biết thì của câu. V-ながら còn dùng cho hai việc cùng kéo dài trong một thời gian dài ({働|はたら}きながら {大|だい}{学|がく}に {通|かよ}います).'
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
          en: 'To agree, say はい、V-ながら します (はい、{見|み}ながら します). If you do not do the two things together, say いいえ and add V-る ときは 〜ません.',
          vi: 'Nếu có thì nói はい、V-ながら します (はい、{見|み}ながら します). Nếu không làm hai việc cùng lúc thì nói いいえ rồi thêm V-る ときは 〜ません.'
        },
        examples: [
          {
            ja: 'テレビを {見|み}ながら {宿|しゅく}{題|だい}を しますか。',
            meaning: {
              en: 'Do you do your homework while watching TV?',
              vi: 'Bạn có vừa xem tivi vừa làm bài tập không?'
            },

            dialogueGroup: 'qa-28-1-1'
          },
          {
            ja: 'いいえ。{宿|しゅく}{題|だい}を する ときは、テレビを {見|み}ません。',
            meaning: {
              en: "No. When I do homework, I don't watch TV.",
              vi: 'Không. Lúc làm bài tập thì tôi không xem tivi.'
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
          before: '{休|やす}みの {日|ひ}は たいてい ピアノを ',
          answer: '{弾|ひ}いています',
          after: '。',
          distractors: ['{弾|ひ}きています', '{弾|ひ}いてあります', '{弾|ひ}いていました'],
          meaning: {
            en: 'On my days off I usually play the piano. (a current habit)',
            vi: 'Ngày nghỉ tôi thường chơi piano. (thói quen hiện nay)'
          }
        }
      ],
      highlights: ['て', ['います', 'いました']],
      title: { en: 'Habitual actions (〜ています)', vi: 'Thói quen (〜ています)' },
      explanation: {
        en: 'V-て います is also used for something you do again and again as a habit, often with {毎|まい}{朝|あさ}, いつも, たいてい. {毎|まい}{朝|あさ} {走|はし}ります is also correct, V-て います just stresses that the habit is going on these days. For a habit in the past use V-て いました.',
        vi: 'V-て います còn dùng cho việc lặp đi lặp lại thành thói quen, hay đi với {毎|まい}{朝|あさ}, いつも, たいてい. Nói {毎|まい}{朝|あさ} {走|はし}ります cũng đúng, còn V-て います nhấn mạnh thói quen đó đang được duy trì. Thói quen trong quá khứ dùng V-て いました.'
      },
      examples: [
        {
          ja: '{毎|まい}{朝|あさ} ジョギングを しています。',
          meaning: { en: 'I go jogging every morning.', vi: 'Sáng nào tôi cũng chạy bộ.' }
        },
        {
          ja: '{休|やす}みの {日|ひ}は たいてい ピアノを {弾|ひ}いています。',
          meaning: {
            en: 'On days off I usually play the piano.',
            vi: 'Ngày nghỉ tôi thường chơi piano.'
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
            ja: 'たいてい ゲームを しています。',
            meaning: { en: 'Usually I play games.', vi: 'Thông thường thì tôi chơi game.' },
            dialogueGroup: 'qa-28-2-1'
          }
        ]
      }
    },
    {
      pattern: 'plain し、plain し、～',
      flashcardSentences: [
        {
          ja: 'この {店|みせ}は {安|やす}いし、おいしいし、よく {来|き}ます。',
          meaning: {
            en: 'This place is cheap and tasty, so I often come here.',
            vi: 'Quán này vừa rẻ vừa ngon nên tôi hay đến.'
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
          distractors: ['し', 'なし', 'くて'],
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
            vi: 'Sao bạn hay đến tiệm làm tóc này? - Vì gần, lại làm khéo nữa...'
          }
        }
      ],
      highlights: ['し'],
      title: {
        en: 'Listing qualities or reasons (〜し〜し)',
        vi: 'Liệt kê đặc điểm/lý do (〜し〜し)'
      },
      explanation: {
        en: 'Use し to list points about the same thing, or reasons for what comes next, usually two or more. It means "and also, and what is more", so も often replaces が and を. それに can go before the last point.\n- Verbs: plain form (できるし).\n- い-adjectives: unchanged ({安|やす}いし).\n- な-adjectives: add だ ({親|しん}{切|せつ}だし).\n- Nouns: add だ ({休|やす}みだし).\nNegative and past forms stay plain ({休|やす}みじゃ ないし, {休|やす}みだったし). One し alone is also possible, it hints that there are other reasons. When giving reasons, the result may be left unsaid (……し), or the last reason may end with から.',
        vi: 'Dùng し để kể ra các đặc điểm của cùng một người, một vật, hoặc các lý do cho ý phía sau, thường từ hai trở lên. Nghĩa là "vừa ... vừa ..., lại còn ..." nên が và を thường đổi thành も. Có thể thêm それに trước ý cuối.\n- Động từ: thể thường (できるし).\n- Tính từ い: giữ nguyên ({安|やす}いし).\n- Tính từ な: thêm だ ({親|しん}{切|せつ}だし).\n- Danh từ: thêm だ ({休|やす}みだし).\nPhủ định và quá khứ giữ thể thường ({休|やす}みじゃ ないし, {休|やす}みだったし). Chỉ dùng một し cũng được, khi đó ngầm ý còn lý do khác. Khi nêu lý do, có thể bỏ lửng phần kết quả (……し), hoặc kết lý do cuối bằng から.'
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
          ja: '{富|ふ}{士|じ}{大|だい}{学|がく}は {有|ゆう}{名|めい}だし、{先|せん}{生|せい}も {熱|ねっ}{心|しん}だし、それに {寮|りょう}も あります。',
          meaning: {
            en: 'Fuji University is famous, has enthusiastic teachers, and on top of that has a dorm.',
            vi: 'Đại học Fuji nổi tiếng, giảng viên nhiệt tình, hơn nữa lại có ký túc xá.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どうして この {美|び}{容|よう}{院|いん}へ {来|く}るんですか。',
            meaning: {
              en: 'Why do you come to this hair salon?',
              vi: 'Sao bạn hay đến tiệm làm tóc này thế?'
            },

            dialogueGroup: 'qa-28-3-1'
          },
          {
            ja: '{近|ちか}いし、{上|じょう}{手|ず}だし……。',
            meaning: {
              en: "It's close, and they're good at it...",
              vi: 'Vì gần, lại làm khéo nữa...'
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
            ja: '{歌|うた}も いいし、{話|はなし}も おもしろいですから。',
            meaning: {
              en: 'Because the songs are good and the stories are interesting.',
              vi: 'Vì bài hát hay, chuyện phim lại thú vị.'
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
          distractors: ['それに', 'たいてい', 'でも'],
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
          distractors: ['それで', 'たいてい', 'でも'],
          meaning: {
            en: 'Mr. Wang is kind and good at English. On top of that, he can cook.',
            vi: 'Anh Wang tốt bụng, giỏi tiếng Anh. Hơn nữa còn biết nấu ăn.'
          }
        }
      ],
      highlights: ['それで'],
      title: { en: 'Therefore (それで)', vi: 'Vì thế (それで)' },
      explanation: {
        en: 'それで joins two sentences: the first gives the cause or reason, the second the result, like "so, that is why". Do not mix it up with それに ("moreover", adds one more point) and それから ("and then", tells what comes next). The second sentence cannot be a request, an invitation or an order. For that use から: {時|じ}{間|かん}が ありませんから、{急|いそ}いで ください (there is no time, so please hurry). When you hear a reason and understand, say それで ～んですね.',
        vi: 'それで nối hai câu: câu trước nêu nguyên nhân hay lý do, câu sau nêu kết quả, nghĩa là "vì thế, thế nên". Đừng nhầm với それに ("hơn nữa", thêm một ý) và それから ("sau đó", kể việc tiếp theo). Câu sau không dùng để nhờ, rủ hay ra lệnh. Khi đó dùng から: {時|じ}{間|かん}が ありませんから、{急|いそ}いで ください (không có thời gian nên hãy nhanh lên). Khi nghe lý do rồi hiểu ra, nói それで ～んですね ("thảo nào ...").'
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
          ja: 'それで {学|がく}{生|せい}が {多|おお}いんですね。',
          meaning: {
            en: 'So that is why there are so many students.',
            vi: 'Thế nên nhiều sinh viên ở nhỉ.'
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
            en: 'When I have time, I go to the hair salon.',
            vi: 'Lúc có thời gian, tôi đi tiệm làm tóc.'
          }
        }
      ],
      highlights: ['とき'],
      title: { en: 'Particles after とき', vi: 'Trợ từ sau とき' },
      explanation: {
        en: 'とき is a noun, so particles can follow it, as with any noun. ときは makes that time the topic ("when ..., as for that time"). ときや lists several times ("times such as ... and ..."). Inside a clause before とき, が may change to の ({時|じ}{間|かん}が ある → {時|じ}{間|かん}の ある とき).',
        vi: 'とき là danh từ nên thêm trợ từ được như mọi danh từ. ときは lấy lúc đó làm chủ đề ("những lúc ... thì"). ときや kể ra vài thời điểm ("những lúc ... hay lúc ..."). Trong mệnh đề đứng trước とき, が có thể đổi thành の ({時|じ}{間|かん}が ある → {時|じ}{間|かん}の ある とき).'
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
            en: 'When I have time, I go to the hair salon.',
            vi: 'Lúc có thời gian, tôi đi tiệm làm tóc.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson28-notice',
      title: {
        en: 'Notice: Japanese through dance',
        vi: 'Thông báo: cùng nhau vừa nhảy vừa học tiếng Nhật nhé'
      },
      titleJa: '{踊|おど}りながら {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しませんか',
      lines: [
        { ja: 'お{知|し}らせ', meaning: { en: 'Notice', vi: 'Thông báo' } },
        {
          ja: '{日|ひ}にち：10{月|がつ}15{日|にち}（{土|ど}） {場|ば}{所|しょ}：{町|まち}の {体|たい}{育|いく}{館|かん} {無|む}{料|りょう}',
          meaning: {
            en: 'Date: October 15 (Sat.). Place: the town gym. Free of charge.',
            vi: 'Ngày: 15 tháng 10 (thứ bảy). Địa điểm: nhà thi đấu của thị trấn. Miễn phí.'
          }
        },
        {
          ja: '{先|せん}{生|せい}は {歌|か}{手|しゅ}の {山|やま}{本|もと}さんです。{教|おし}え{方|かた}も {上|じょう}{手|ず}だし、{話|はなし}も おもしろいし、{学|がく}{生|せい}に {人|にん}{気|き}が あります。',
          meaning: {
            en: 'The teacher is the singer Ms. Yamamoto. She teaches well and her talks are interesting, so she is popular with students.',
            vi: 'Giáo viên là ca sĩ Yamamoto. Cô vừa dạy giỏi, nói chuyện lại vui nên được sinh viên yêu thích.'
          }
        },
        {
          ja: '{日|に}{本|ほん}の {歌|うた}を {聞|き}きながら、いっしょに {踊|おど}ります。',
          meaning: {
            en: 'We dance together while listening to Japanese songs.',
            vi: 'Mọi người vừa nghe bài hát Nhật Bản vừa cùng nhau nhảy.'
          }
        },
        {
          ja: '{踊|おど}ってから、お{茶|ちゃ}を {飲|の}みながら、{日|に}{本|ほん}{語|ご}の {会|かい}{話|わ}を {練|れん}{習|しゅう}します。',
          meaning: {
            en: 'After dancing, we practice Japanese conversation while drinking tea.',
            vi: 'Nhảy xong, mọi người vừa uống trà vừa luyện hội thoại tiếng Nhật.'
          }
        },
        {
          ja: '{去|きょ}{年|ねん}は {小|ちい}さい {部|へ}{屋|や}で しましたが、80{人|にん} {来|き}ました。それで {今|こ}{年|とし}は {体|たい}{育|いく}{館|かん}で します。',
          meaning: {
            en: 'Last year we held it in a small room, but 80 people came. So this year we will hold it in the gym.',
            vi: 'Năm ngoái tổ chức ở phòng nhỏ mà có đến 80 người tới. Vì thế năm nay tổ chức ở nhà thi đấu.'
          }
        },
        {
          ja: '{経|けい}{験|けん}が ない {人|ひと}も {参|さん}{加|か}できます。{友|とも}{達|だち}を {誘|さそ}って {来|き}て ください。',
          meaning: {
            en: 'People with no experience can also take part. Please invite your friends and come.',
            vi: 'Người chưa có kinh nghiệm cũng tham gia được. Hãy rủ bạn bè cùng đến nhé.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How much is this event?', vi: 'Sự kiện này giá bao nhiêu?' },
          ja: 'この イベントは いくらですか。',
          choices: [
            { id: 'a', label: { en: 'It is 80 yen', vi: '80 yên' }, ja: '80{円|えん}です' },
            {
              id: 'b',
              label: { en: 'It is 1,000 yen', vi: '1.000 yên' },
              ja: '1,000{円|えん}です'
            },
            { id: 'c', label: { en: 'It is free', vi: 'Miễn phí' }, ja: '{無|む}{料|りょう}です' },
            {
              id: 'd',
              label: { en: 'Only the price of the tea', vi: 'Chỉ tiền trà' },
              ja: 'お{茶|ちゃ}の {値|ね}{段|だん}だけです'
            }
          ],
          correctId: 'c'
        },
        {
          id: 'q2',
          question: {
            en: 'Why is Ms. Yamamoto popular?',
            vi: 'Vì sao cô Yamamoto được yêu thích?'
          },
          ja: 'どうして {山|やま}{本|もと}さんは {人|にん}{気|き}が あるんですか。',
          choices: [
            {
              id: 'a',
              label: {
                en: 'Because she teaches well and her talks are interesting',
                vi: 'Vì cô dạy giỏi, nói chuyện lại vui'
              },
              ja: '{教|おし}え{方|かた}も {上|じょう}{手|ず}だし、{話|はなし}も おもしろいですから'
            },
            {
              id: 'b',
              label: { en: 'Because she is young and pretty', vi: 'Vì cô trẻ, lại đẹp' },
              ja: '{若|わか}いし、きれいですから'
            },
            {
              id: 'c',
              label: { en: 'Because the tea is good', vi: 'Vì trà ngon' },
              ja: 'お{茶|ちゃ}が おいしいですから'
            },
            {
              id: 'd',
              label: { en: 'Because she also writes novels', vi: 'Vì cô còn viết tiểu thuyết' },
              ja: '{小|しょう}{説|せつ}も {書|か}いて いますから'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What do they do after dancing?', vi: 'Nhảy xong thì làm gì?' },
          ja: '{踊|おど}ってから、{何|なに}を しますか。',
          choices: [
            { id: 'a', label: { en: 'Sing songs', vi: 'Hát' }, ja: '{歌|うた}を {歌|うた}います' },
            {
              id: 'b',
              label: { en: 'Go home right away', vi: 'Về nhà ngay' },
              ja: 'すぐ うちへ {帰|かえ}ります'
            },
            {
              id: 'c',
              label: { en: 'Clean the gym', vi: 'Dọn nhà thi đấu' },
              ja: '{体|たい}{育|いく}{館|かん}を {掃|そう}{除|じ}します'
            },
            {
              id: 'd',
              label: { en: 'Practice conversation', vi: 'Luyện hội thoại' },
              ja: '{会|かい}{話|わ}を {練|れん}{習|しゅう}します'
            }
          ],
          correctId: 'd'
        },
        {
          id: 'q4',
          question: {
            en: 'Why is it held in the gym this year?',
            vi: 'Vì sao năm nay tổ chức ở nhà thi đấu?'
          },
          ja: 'どうして {今|こ}{年|とし}は {体|たい}{育|いく}{館|かん}で するんですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Because a singer is coming', vi: 'Vì có ca sĩ đến' },
              ja: '{歌|か}{手|しゅ}が {来|き}ますから'
            },
            {
              id: 'b',
              label: {
                en: 'Because there were many people last year',
                vi: 'Vì năm ngoái đông người'
              },
              ja: '{去|きょ}{年|ねん} {人|ひと}が {多|おお}かったですから'
            },
            {
              id: 'c',
              label: { en: 'Because the gym is free', vi: 'Vì nhà thi đấu miễn phí' },
              ja: '{体|たい}{育|いく}{館|かん}は {無|む}{料|りょう}ですから'
            },
            {
              id: 'd',
              label: { en: 'Because the small room is hot', vi: 'Vì phòng nhỏ nóng' },
              ja: '{小|ちい}さい {部|へ}{屋|や}は {暑|あつ}いですから'
            }
          ],
          correctId: 'b'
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
