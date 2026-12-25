import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 28 (V-ながら, habitual 〜ています, 〜し〜し, それで, とき+particles). */
export const n4Lesson28: Lesson = {
  id: 'lesson-28',
  number: 28,
  title: { vi: 'Vừa uống cà phê vừa đọc sách' },
  focus: {
    vi: 'Diễn tả hành động đồng thời với V-ながら, thói quen với 〜ています, liệt kê đặc điểm/lý do với 〜し〜し, nối kết quả với それで, và dùng trợ từ sau とき.'
  },
  vocab: [
    {
      word: '{売|う}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bán chạy [パンが～: bánh mì, v.v.]' }
    },
    {
      word: '{踊|おど}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhảy múa' }
    },
    {
      word: 'かみます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhai, cắn' }
    },
    {
      word: '{選|えら}びます',
      partOfSpeech: 'verb',
      meaning: { vi: 'lựa, lựa chọn' }
    },
    {
      word: '{通|かよ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'theo học, đi đều đặn đến một nơi [大学に～: đại học]' }
    },
    {
      word: 'メモします',
      partOfSpeech: 'verb',
      meaning: { vi: 'ghi chép, ghi lại (cho nhớ)' }
    },
    {
      word: 'まじめ [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nghiêm túc, chăm chỉ' }
    },
    {
      word: '{熱|ねっ}{心|しん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nhiệt tình, hăng hái' }
    },
    {
      word: '{偉|えら}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'giỏi giang, đáng khâm phục' }
    },
    {
      word: 'ちょうどいい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'vừa vặn, vừa đúng' }
    },
    {
      word: '{景|け}{色|しき}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phong cảnh' }
    },
    {
      word: '{美|び}{容|よう}{院|いん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiệm làm tóc, salon tóc' }
    },
    {
      word: '{台|だい}{所|どころ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà bếp' }
    },
    {
      word: '{経|けい}{験|けん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'kinh nghiệm [～が あります: có ~] [～を します: trải qua, có thêm ~]' }
    },
    {
      word: '{力|ちから}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sức, sức lực' }
    },
    {
      word: '{人|にん}{気|き}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'được yêu thích [学生に～があります: được sinh viên yêu thích]' }
    },
    {
      word: '{形|かたち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hình dạng' }
    },
    {
      word: '{色|いろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu sắc' }
    },
    {
      word: '{味|あじ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vị, mùi vị' }
    },
    {
      word: 'ガム',
      partOfSpeech: 'noun',
      meaning: { vi: 'gum - kẹo cao su' }
    },
    {
      word: '{品|しな}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hàng hóa' }
    },
    {
      word: '{値|ね}{段|だん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giá, giá tiền' }
    },
    {
      word: '{給|きゅう}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiền lương' }
    },
    {
      word: 'ボーナス',
      partOfSpeech: 'noun',
      meaning: { vi: 'bonus - tiền thưởng' }
    },
    {
      word: 'ゲーム',
      partOfSpeech: 'noun',
      meaning: { vi: 'trò chơi, game' }
    },
    {
      word: '{番|ばん}{組|ぐみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chương trình truyền hình, phát thanh' }
    },
    {
      word: 'ドラマ',
      partOfSpeech: 'noun',
      meaning: { vi: 'drama - phim truyền hình' }
    },
    {
      word: '{歌|か}{手|しゅ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ca sĩ' }
    },
    {
      word: '{小|しょう}{説|せつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiểu thuyết' }
    },
    {
      word: '{小|しょう}{説|せつ}{家|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà văn, tiểu thuyết gia' }
    },
    {
      word: '～{家|か}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'nhà ~ (người làm nghề, 小説家: nhà văn)' }
    },
    {
      word: '～{機|き}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'máy ~ (洗濯機: máy giặt)' }
    },
    {
      word: '{息|むす}{子|こ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'con trai (của mình)' }
    },
    {
      word: '{息|むす}{子|こ}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'con trai (của người khác)' }
    },
    {
      word: '{娘|むすめ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'con gái (của mình)' }
    },
    {
      word: '{娘|むすめ}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'con gái (của người khác)' }
    },
    {
      word: '{自|じ}{分|ぶん}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'bản thân, mình' }
    },
    {
      word: '{将|しょう}{来|らい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tương lai' }
    },
    {
      word: 'しばらく',
      partOfSpeech: 'adverb',
      meaning: { vi: 'một lúc, một thời gian' }
    },
    {
      word: 'たいてい',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thường thì, thông thường' }
    },
    {
      word: 'それに',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'hơn nữa, thêm nữa' }
    },
    {
      word: 'それで',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'vì thế, thế nên' }
    },
    {
      word: 'お{願|ねが}い',
      partOfSpeech: 'noun',
      meaning: { vi: 'lời nhờ, việc muốn nhờ' }
    },
    {
      word: '{会|かい}{話|わ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hội thoại, nói chuyện' }
    },
    {
      word: 'お{知|し}らせ',
      partOfSpeech: 'noun',
      meaning: { vi: 'thông báo' }
    },
    {
      word: '{参|さん}{加|か}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tham gia' }
    },
    {
      word: '{日|ひ}にち',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày (diễn ra sự kiện)' }
    },
    {
      word: '{土|ど}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ bảy (viết tắt của 土曜日 trên thông báo)' }
    },
    {
      word: '{体|たい}{育|いく}{館|かん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà thi đấu thể thao' }
    },
    {
      word: '{無|む}{料|りょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'miễn phí' }
    },
    {
      word: '{誘|さそ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'mời, rủ' }
    },
    {
      word: 'イベント',
      partOfSpeech: 'noun',
      meaning: { vi: 'event - sự kiện' }
    },
    {
      word: '{実|じつ}は',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thực ra, chuyện là' }
    }
  ],
  phrases: [
    {
      word: 'ちょっと お{願|ねが}いが あるんですが。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi có chút việc muốn nhờ.' }
    },
    {
      word: 'うーん',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Ừm... (phân vân, thấy khó quyết)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson28-event',
      title: { vi: 'Nhờ hát ở sự kiện của thị trấn' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'ミラーさん、ちょっと お{願|ねが}いが あるんですが。',
          meaning: { vi: 'Anh Miller ơi, tôi có chút việc muốn nhờ.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{何|なん}ですか。',
          meaning: { vi: 'Vâng, việc gì vậy?' }
        },
        {
          speakerId: 'sato',
          ja: '{実|じつ}は、{来|らい}{月|げつ} {体|たい}{育|いく}{館|かん}で {町|まち}の イベントが あるんです。そこで {歌|うた}を {歌|うた}って いただけませんか。',
          meaning: {
            vi: 'Chuyện là tháng sau có sự kiện của thị trấn ở nhà thi đấu. Anh hát ở đó giúp tôi được không?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'えっ、{私|わたし}が {歌|うた}うんですか。',
          meaning: { vi: 'Ơ, tôi hát ạ?' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。ミラーさんは {歌|うた}も {上|じょう}{手|ず}だし、ピアノも {弾|ひ}けるし……。',
          meaning: { vi: 'Vâng. Anh vừa hát hay, vừa chơi được piano nữa...' }
        },
        {
          speakerId: 'miller',
          ja: 'うーん、でも、{人|ひと}の {前|まえ}で {歌|うた}った {経|けい}{験|けん}が ないんです。',
          meaning: { vi: 'Ừm, nhưng tôi chưa có kinh nghiệm hát trước mọi người.' }
        },
        {
          speakerId: 'sato',
          ja: '{大|だい}{丈|じょう}{夫|ぶ}ですよ。{会|かい}{社|しゃ}の {人|ひと}も みんな {参|さん}{加|か}しますから。',
          meaning: { vi: 'Không sao đâu. Mọi người trong công ty cũng tham gia hết mà.' }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。じゃ、やります。{佐|さ}{藤|とう}さんは {何|なに}を するんですか。',
          meaning: { vi: 'Vậy à. Thế thì tôi làm. Còn chị Sato sẽ làm gì?' }
        },
        {
          speakerId: 'sato',
          ja: '{歌|うた}いながら {踊|おど}ります。{毎|まい}{晩|ばん} {家|うち}で {練|れん}{習|しゅう}して いるんです。',
          meaning: { vi: 'Tôi vừa hát vừa nhảy. Tối nào tôi cũng tập ở nhà đấy.' }
        },
        {
          speakerId: 'miller',
          ja: 'それで いつも {眠|ねむ}いんですね。',
          meaning: { vi: 'Thảo nào lúc nào chị cũng buồn ngủ.' }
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
          meaning: { vi: 'Tôi vừa hát vừa nấu ăn.' }
        },
        {
          ja: 'いいえ。{運|うん}{転|てん}する ときは、{電|でん}{話|わ}を しません。',
          meaning: { vi: 'Không. Khi lái xe thì tôi không gọi điện.' }
        },
        {
          ja: '{運|うん}{転|てん}しながら {電|でん}{話|わ}を しますか。',
          meaning: { vi: 'Bạn có vừa lái xe vừa gọi điện không?' }
        }
      ],
      clozes: [
        {
          before: 'テレビを ',
          answer: '{見|み}',
          after: 'ながら {晩|ばん}ごはんを {食|た}べます。',
          distractors: ['{見|み}る', '{見|み}て', '{見|み}た'],
          meaning: { vi: 'Tôi vừa xem tivi vừa ăn tối.' }
        },
        {
          before: 'メモし',
          answer: 'ながら',
          after: ' {先|せん}{生|せい}の {話|はなし}を {聞|き}きます。',
          distractors: ['て', 'たり', 'てから'],
          meaning: { vi: 'Tôi vừa ghi chép vừa nghe thầy giáo nói.' }
        },
        {
          before: '{彼|かれ}は {大|だい}{学|がく}に ',
          answer: '{通|かよ}い',
          after: 'ながら {働|はたら}いています。',
          distractors: ['{通|かよ}う', '{通|かよ}って', '{通|かよ}わ'],
          meaning: { vi: 'Anh ấy vừa đi học đại học vừa đi làm.' }
        }
      ],
      title: { vi: 'Vừa ... vừa ... (V-ながら)' },
      explanation: {
        vi: 'Bỏ ます của V1 rồi thêm ながら ({見|み}ます → {見|み}ながら): cùng một người vừa làm V1 vừa làm V2. V2 đứng cuối câu là hành động chính, và cũng cho biết thì của câu. V-ながら còn dùng cho hai việc cùng kéo dài trong một thời gian dài ({働|はたら}きながら {大|だい}{学|がく}に {通|かよ}います).'
      },
      examples: [
        {
          ja: 'テレビを {見|み}ながら {晩|ばん}ごはんを {食|た}べます。',
          meaning: { vi: 'Tôi vừa xem tivi vừa ăn tối.' }
        },
        {
          ja: 'メモしながら {先|せん}{生|せい}の {話|はなし}を {聞|き}きます。',
          meaning: { vi: 'Tôi vừa ghi chép vừa nghe thầy giảng.' }
        },
        {
          ja: '{彼|かれ}は {大|だい}{学|がく}に {通|かよ}いながら {働|はたら}いています。',
          meaning: { vi: 'Anh ấy vừa đi học đại học vừa đi làm.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Nếu có thì nói はい、V-ながら します (はい、{見|み}ながら します). Nếu không làm hai việc cùng lúc thì nói いいえ rồi thêm V-る ときは 〜ません.'
        },
        examples: [
          {
            ja: 'テレビを {見|み}ながら {宿|しゅく}{題|だい}を しますか。',
            meaning: { vi: 'Bạn có vừa xem tivi vừa làm bài tập không?' },

            dialogueGroup: 'qa-28-1-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'いいえ。{宿|しゅく}{題|だい}を する ときは、テレビを {見|み}ません。',
            meaning: { vi: 'Không. Lúc làm bài tập thì tôi không xem tivi.' },

            dialogueGroup: 'qa-28-1-1',
            speaker: { name: 'マイ', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'V-て います (habit)',
      flashcardSentences: [
        {
          ja: '{毎|まい}{晩|ばん} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}して います。',
          meaning: { vi: 'Tối nào tôi cũng học tiếng Nhật. (thói quen đang duy trì)' }
        },
        {
          ja: 'たいてい {本|ほん}を {読|よ}んで います。',
          meaning: { vi: 'Tôi thường đọc sách. (trả lời câu "Ngày nghỉ bạn thường làm gì?")' }
        },
        {
          ja: '{休|やす}みの {日|ひ}は たいてい {何|なに}を して いますか。',
          meaning: { vi: 'Ngày nghỉ bạn thường làm gì?' }
        },
        {
          ja: '{学|がく}{生|せい}の とき、{毎|まい}{朝|あさ} {走|はし}って いました。',
          meaning: { vi: 'Hồi còn là sinh viên, sáng nào tôi cũng chạy bộ.' }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{朝|あさ} ジョギングを ',
          answer: 'しています',
          after: '。',
          distractors: ['していました', 'してあります', 'しましょう'],
          meaning: { vi: 'Sáng nào tôi cũng chạy bộ. (thói quen hiện nay)' }
        },
        {
          before:
            '{学|がく}{生|せい}の とき、{毎|まい}{日|にち} {図|と}{書|しょ}{館|かん}で {勉|べん}{強|きょう}して ',
          answer: 'いました',
          after: '。',
          distractors: ['います', 'あります', 'いましょう'],
          meaning: { vi: 'Hồi là sinh viên, ngày nào tôi cũng học ở thư viện.' }
        },
        {
          before: '{休|やす}みの {日|ひ}は たいてい ピアノを ',
          answer: '{弾|ひ}いています',
          after: '。',
          distractors: ['{弾|ひ}きています', '{弾|ひ}いてあります', '{弾|ひ}いていました'],
          meaning: { vi: 'Ngày nghỉ tôi thường chơi piano. (thói quen hiện nay)' }
        }
      ],
      title: { vi: 'Thói quen (〜ています)' },
      explanation: {
        vi: 'V-て います còn dùng cho việc lặp đi lặp lại thành thói quen, hay đi với {毎|まい}{朝|あさ}, いつも, たいてい. Nói {毎|まい}{朝|あさ} {走|はし}ります cũng đúng, còn V-て います nhấn mạnh thói quen đó đang được duy trì. Thói quen trong quá khứ dùng V-て いました.'
      },
      examples: [
        {
          ja: '{毎|まい}{朝|あさ} ジョギングを しています。',
          meaning: { vi: 'Sáng nào tôi cũng chạy bộ.' }
        },
        {
          ja: '{休|やす}みの {日|ひ}は たいてい ピアノを {弾|ひ}いています。',
          meaning: { vi: 'Ngày nghỉ tôi thường chơi piano.' }
        },
        {
          ja: '{学|がく}{生|せい}の とき、{毎|まい}{日|にち} {図|と}{書|しょ}{館|かん}で {勉|べん}{強|きょう}して いました。',
          meaning: { vi: 'Hồi còn là sinh viên, ngày nào tôi cũng học ở thư viện.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{休|やす}みの {日|ひ}、{何|なに}を していますか。',
            meaning: { vi: 'Ngày nghỉ anh/chị thường làm gì?' },

            dialogueGroup: 'qa-28-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'たいてい ゲームを しています。',
            meaning: { vi: 'Thông thường thì tôi chơi game.' },
            dialogueGroup: 'qa-28-2-1',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'plain し、plain し、～',
      flashcardSentences: [
        {
          ja: 'この {店|みせ}は {安|やす}いし、おいしいし、よく {来|き}ます。',
          meaning: { vi: 'Quán này vừa rẻ vừa ngon nên tôi hay đến.' }
        },
        {
          ja: '{部|へ}{屋|や}も {広|ひろ}いし、{駅|えき}も {近|ちか}いし、とても いいです。',
          meaning: { vi: 'Phòng rộng, ga lại gần, rất tốt. (trả lời câu "Căn hộ mới thế nào?")' }
        },
        { ja: '{新|あたら}しい アパートは どうですか。', meaning: { vi: 'Căn hộ mới thế nào?' } }
      ],
      clozes: [
        {
          before: 'ワンさんは {親|しん}{切|せつ}',
          answer: 'だし',
          after:
            '、{英|えい}{語|ご}も {上|じょう}{手|ず}だし、それに {料|りょう}{理|り}も できます。',
          distractors: ['し', 'なし', 'くて'],
          meaning: { vi: 'Anh Wang vừa tốt bụng, vừa giỏi tiếng Anh, lại còn biết nấu ăn.' }
        },
        {
          before: 'この {店|みせ}は {品|しな}{物|もの}も いい',
          answer: 'し',
          after: '、{値|ね}{段|だん}も {安|やす}いし、よく {買|か}いに {来|き}ます。',
          distractors: ['だし', 'くし', 'から'],
          meaning: { vi: 'Cửa hàng này hàng tốt mà giá cũng rẻ, nên tôi hay đến mua.' }
        },
        {
          before: '「どうして この {美|び}{容|よう}{院|いん}へ {来|く}るんですか。」「{近|ちか}い',
          answer: 'し',
          after: '、{上|じょう}{手|ず}だし……。」',
          distractors: ['だし', 'くて', 'なし'],
          meaning: { vi: 'Sao bạn hay đến tiệm làm tóc này? - Vì gần, lại làm khéo nữa...' }
        }
      ],
      title: { vi: 'Liệt kê đặc điểm/lý do (〜し〜し)' },
      explanation: {
        vi: 'Dùng し để kể ra các đặc điểm của cùng một người, một vật, hoặc các lý do cho ý phía sau, thường từ hai trở lên. Nghĩa là "vừa ... vừa ..., lại còn ..." nên が và を thường đổi thành も. Có thể thêm それに trước ý cuối.\n- Động từ: thể thường (できるし).\n- Tính từ い: giữ nguyên ({安|やす}いし).\n- Tính từ な: thêm だ ({親|しん}{切|せつ}だし).\n- Danh từ: thêm だ ({休|やす}みだし).\nPhủ định và quá khứ giữ thể thường ({休|やす}みじゃ ないし, {休|やす}みだったし). Chỉ dùng một し cũng được, khi đó ngầm ý còn lý do khác. Khi nêu lý do, có thể bỏ lửng phần kết quả (……し), hoặc kết lý do cuối bằng から.'
      },
      examples: [
        {
          ja: 'ワンさんは {親|しん}{切|せつ}だし、{英|えい}{語|ご}も {上|じょう}{手|ず}だし、それに {料|りょう}{理|り}も できます。',
          meaning: { vi: 'Anh Wang tốt bụng, tiếng Anh giỏi, hơn nữa lại biết nấu ăn.' }
        },
        {
          ja: 'この {店|みせ}は {品|しな}{物|もの}も いいし、{値|ね}{段|だん}も {安|やす}いし、よく {買|か}いに {来|き}ます。',
          meaning: { vi: 'Cửa hàng này hàng tốt, giá lại rẻ, nên tôi hay đến mua.' }
        },
        {
          ja: '{富|ふ}{士|じ}{大|だい}{学|がく}は {有|ゆう}{名|めい}だし、{先|せん}{生|せい}も {熱|ねっ}{心|しん}だし、それに {寮|りょう}も あります。',
          meaning: {
            vi: 'Đại học Fuji nổi tiếng, giảng viên nhiệt tình, hơn nữa lại có ký túc xá.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どうして この {美|び}{容|よう}{院|いん}へ {来|く}るんですか。',
            meaning: { vi: 'Sao bạn hay đến tiệm làm tóc này thế?' },

            dialogueGroup: 'qa-28-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{近|ちか}いし、{上|じょう}{手|ず}だし……。',
            meaning: { vi: 'Vì gần, lại làm khéo nữa...' },

            dialogueGroup: 'qa-28-3-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'どうして {日|に}{本|ほん}の ドラマが {好|す}きなんですか。',
            meaning: { vi: 'Sao bạn thích phim truyền hình Nhật thế?' },

            dialogueGroup: 'qa-28-3-2',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: '{歌|うた}も いいし、{話|はなし}も おもしろいですから。',
            meaning: { vi: 'Vì bài hát hay, chuyện phim lại thú vị.' },

            dialogueGroup: 'qa-28-3-2',
            speaker: { name: 'キム', gender: 'female' }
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
            vi: 'Căn hộ này gần ga, tiền thuê lại rẻ... - Vì thế nên nhiều sinh viên ở nhỉ.'
          }
        },
        {
          before: 'ワンさんは {親|しん}{切|せつ}だし、{英|えい}{語|ご}も {上|じょう}{手|ず}です。',
          answer: 'それに',
          after: ' {料|りょう}{理|り}も できます。',
          distractors: ['それで', 'たいてい', 'でも'],
          meaning: { vi: 'Anh Wang tốt bụng, giỏi tiếng Anh. Hơn nữa còn biết nấu ăn.' }
        }
      ],
      title: { vi: 'Vì thế (それで)' },
      explanation: {
        vi: 'それで nối hai câu: câu trước nêu nguyên nhân hay lý do, câu sau nêu kết quả, nghĩa là "vì thế, thế nên". Đừng nhầm với それに ("hơn nữa", thêm một ý) và それから ("sau đó", kể việc tiếp theo). Câu sau không dùng để nhờ, rủ hay ra lệnh. Khi đó dùng から: {時|じ}{間|かん}が ありませんから、{急|いそ}いで ください (không có thời gian nên hãy nhanh lên). Khi nghe lý do rồi hiểu ra, nói それで ～んですね ("thảo nào ...").'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}の {会|かい}{社|しゃ}で {働|はたら}きたいです。それで {毎|まい}{日|にち} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}して います。',
          meaning: {
            vi: 'Tôi muốn làm việc ở công ty Nhật. Vì thế ngày nào tôi cũng học tiếng Nhật.'
          }
        },
        {
          ja: 'この アパートは {駅|えき}から {近|ちか}いし、{家|や}{賃|ちん}も {安|やす}いし……。',
          meaning: { vi: 'Căn hộ này gần ga, tiền thuê lại rẻ...' },

          dialogueGroup: 'd-28-4-1',
          speaker: { name: 'タワポン', gender: 'male' }
        },
        {
          ja: 'それで {学|がく}{生|せい}が {多|おお}いんですね。',
          meaning: { vi: 'Thế nên nhiều sinh viên ở nhỉ.' },

          dialogueGroup: 'd-28-4-1',
          speaker: { name: '佐藤', gender: 'female' }
        }
      ]
    },
    {
      pattern: 'V-とき + particle',
      flashcardSentences: [
        {
          ja: '{寝|ね}る ときは、{電|でん}{気|き}を {消|け}します。',
          meaning: { vi: 'Khi đi ngủ thì tôi tắt đèn.' }
        }
      ],
      clozes: [
        {
          before: '{本|ほん}を {読|よ}む とき',
          answer: 'は',
          after: '、{眼|め}{鏡|がね}を かけます。',
          distractors: ['が', 'を', 'で'],
          meaning: { vi: 'Khi đọc sách thì tôi đeo kính.' }
        },
        {
          before: '{疲|つか}れた とき',
          answer: 'や',
          after: ' {暇|ひま}な とき、よく {音|おん}{楽|がく}を {聞|き}きます。',
          distractors: ['の', 'も', 'が'],
          meaning: { vi: 'Những lúc mệt hay lúc rảnh, tôi thường nghe nhạc.' }
        },
        {
          before: '{時|じ}{間|かん}',
          answer: 'の',
          after: ' ある とき、{美|び}{容|よう}{院|いん}へ {行|い}きます。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Lúc có thời gian, tôi đi tiệm làm tóc.' }
        }
      ],
      title: { vi: 'Trợ từ sau とき' },
      explanation: {
        vi: 'とき là danh từ nên thêm trợ từ được như mọi danh từ. ときは lấy lúc đó làm chủ đề ("những lúc ... thì"). ときや kể ra vài thời điểm ("những lúc ... hay lúc ..."). Trong mệnh đề đứng trước とき, が có thể đổi thành の ({時|じ}{間|かん}が ある → {時|じ}{間|かん}の ある とき).'
      },
      examples: [
        {
          ja: '{本|ほん}を {読|よ}む ときは、{眼|め}{鏡|がね}を かけます。',
          meaning: { vi: 'Khi đọc sách thì tôi đeo kính.' }
        },
        {
          ja: '{疲|つか}れた ときや {暇|ひま}な とき、よく {音|おん}{楽|がく}を {聞|き}きます。',
          meaning: { vi: 'Những lúc mệt hay lúc rảnh, tôi hay nghe nhạc.' }
        },
        {
          ja: '{時|じ}{間|かん}の ある とき、{美|び}{容|よう}{院|いん}へ {行|い}きます。',
          meaning: { vi: 'Lúc có thời gian, tôi đi tiệm làm tóc.' }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { vi: 'Thuê nhà' },
      introTerm: {
        ja: '{家|うち}を{借|か}りる'
      },
      layout: 'stacked',
      rows: [
        {
          number: '①',
          ja: '{中|ちゅう}{央|おう}{線|せん}',

          meaning: { vi: 'tuyến tàu (tuyến Chūō)' }
        },
        {
          number: '②',
          ja: '{西|にし}{荻|おぎ}{窪|くぼ}{駅|えき}',

          meaning: { vi: 'ga gần nhất (Nishi-Ogikubo)' }
        },
        {
          number: '③',
          ja: '{徒|と}{歩|ほ}5{分|ふん}',

          meaning: { vi: 'đi bộ 5 phút' }
        },
        {
          number: '④',
          ja: 'マンション',
          meaning: { vi: 'chung cư bê tông (アパート là nhà gỗ 1-2 tầng, 一戸建て là nhà riêng)' }
        },
        {
          number: '⑤',
          ja: '{築|ちく}3{年|ねん}',

          meaning: { vi: 'xây 3 năm trước' }
        },
        {
          number: '⑥',
          ja: '{家|や}{賃|ちん}',

          meaning: { vi: 'tiền thuê nhà' }
        },
        {
          number: '⑦',
          ja: '{敷|しき}{金|きん}',

          meaning: { vi: 'tiền đặt cọc (trả lại một phần khi chuyển đi)' }
        },
        {
          number: '⑧',
          ja: '{礼|れい}{金|きん}',

          meaning: { vi: 'tiền lễ ( không hoàn lại, tặng chủ nhà)' }
        },
        {
          number: '⑨',
          ja: '{管|かん}{理|り}{費|ひ}',

          meaning: { vi: 'phí quản lý' }
        },
        {
          number: '⑩',
          ja: '{南|みなみ}{向|む}き',

          meaning: { vi: 'hướng nam' }
        },
        {
          number: '⑪',
          ja: '10{階|かい}{建|だ}ての8{階|かい}',

          meaning: { vi: 'tầng 8 tòa nhà 10 tầng' }
        },
        {
          number: '⑫',
          ja: '2LDK',
          meaning: { vi: '2 phòng ngủ + phòng khách/ăn/bếp' }
        },
        {
          number: '⑬',
          ja: '6{畳|じょう}',

          meaning: { vi: '6 chiếu (1 畳 ≈ 1,62 m²)' }
        },
        {
          number: '⑭',
          ja: '{不|ふ}{動|どう}{産|さん}',

          meaning: { vi: 'đại lý bất động sản' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Thuật ngữ sơ đồ nhà' },
      includeInQuiz: false,
      items: [
        {
          word: '{玄|げん}{関|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa vào (genkan)' }
        },
        {
          word: '{浴|よく}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng tắm' }
        },
        {
          word: '{和|わ}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng kiểu Nhật' }
        },
        {
          word: '{洋|よう}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng kiểu Tây' }
        },
        {
          word: '{押|お}し{入|い}れ',
          partOfSpeech: 'noun',
          meaning: { vi: 'tủ đựng đồ (phòng tatami)' }
        }
      ]
    }
  ]
};
