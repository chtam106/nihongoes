import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 28 (V-ながら, habitual 〜ています, 〜し〜し, それで, とき+particles). */
export const n4Lesson28: Lesson = {
  id: 'lesson-28',
  number: 28,
  title: { vi: 'Vừa uống cà phê vừa đọc sách' },
  focus: {
    vi: 'Dùng trợ từ sau とき, diễn tả hai hành động cùng lúc với V-ながら, thói quen với 〜ています, liệt kê đặc điểm/lý do với 〜し〜し, và nối kết quả với それで.'
  },
  vocab: [
    {
      word: '{売|う}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bán được, bán chạy [パンがよく～: bánh mì bán chạy]' }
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
      meaning: { vi: 'đáng khen, đáng khâm phục (vì chăm chỉ, cố gắng)' }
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
      meaning: { vi: 'nhà bếp (từ gốc Nhật)' }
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
      meaning: { vi: 'hàng, món hàng (bày bán ở cửa hàng)' }
    },
    {
      word: '{値|ね}{段|だん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giá tiền (của một món hàng)' }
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
      meaning: { vi: 'chương trình (để xem trên tivi, nghe trên radio)' }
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
      word: '{将|しょう}{来|らい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tương lai' }
    },
    {
      word: 'しばらく',
      partOfSpeech: 'adverb',
      meaning: { vi: 'một lúc, một thời gian (không nói rõ bao lâu)' }
    },
    {
      word: 'たいてい',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thường thì (gần như lần nào cũng vậy)' }
    },
    {
      word: 'それに',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'hơn nữa, lại còn (thêm một ý cùng chiều, hay đi với ～し)' }
    },
    {
      word: 'それで',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'vì thế, thế nên (câu sau kể kết quả)' }
    },
    {
      word: 'お{願|ねが}い',
      partOfSpeech: 'noun',
      meaning: { vi: 'lời nhờ, việc muốn nhờ' }
    },
    {
      word: '{会|かい}{話|わ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hội thoại, cuộc nói chuyện' }
    },
    {
      word: 'お{知|し}らせ',
      partOfSpeech: 'noun',
      meaning: { vi: 'bản thông báo, tin thông báo' }
    },
    {
      word: '{参|さん}{加|か}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tham gia [イベントに～: sự kiện]' }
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
      word: 'ちょっとお{願|ねが}いがあるんですが。',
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
          ja: 'ミラーさん、ちょっとお{願|ねが}いがあるんですが。',
          meaning: { vi: 'Anh Miller ơi, tôi có chút việc muốn nhờ.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{何|なん}ですか？',
          meaning: { vi: 'Vâng, việc gì vậy?' }
        },
        {
          speakerId: 'sato',
          ja: '{実|じつ}は、{来|らい}{月|げつ}、{体|たい}{育|いく}{館|かん}で{町|まち}のイベントがあるんです。そこで{歌|うた}を{歌|うた}っていただけませんか？',
          meaning: {
            vi: 'Chuyện là tháng sau có sự kiện của thị trấn ở nhà thi đấu. Anh hát ở đó giúp tôi được không?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'えっ、{私|わたし}が{歌|うた}うんですか？',
          meaning: { vi: 'Ơ, tôi hát ạ?' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。ミラーさんは{歌|うた}も{上|じょう}{手|ず}だし、ピアノも{弾|ひ}けるし……。',
          meaning: { vi: 'Vâng. Anh vừa hát hay, vừa chơi được piano nữa...' }
        },
        {
          speakerId: 'miller',
          ja: 'うーん、でも、{人|ひと}の{前|まえ}で{歌|うた}った{経|けい}{験|けん}がないんです。',
          meaning: { vi: 'Ừm, nhưng tôi chưa có kinh nghiệm hát trước mọi người.' }
        },
        {
          speakerId: 'sato',
          ja: '{大|だい}{丈|じょう}{夫|ぶ}ですよ。{会|かい}{社|しゃ}の{人|ひと}もみんな{参|さん}{加|か}しますから。{暇|ひま}なときは、いっしょに{練|れん}{習|しゅう}しましょう。',
          meaning: {
            vi: 'Không sao đâu. Mọi người trong công ty cũng tham gia hết mà. Những lúc rảnh thì mình cùng tập nhé.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。じゃ、やります。{佐|さ}{藤|とう}さんは{何|なに}をするんですか？',
          meaning: { vi: 'Vậy à. Thế thì tôi làm. Còn chị Sato sẽ làm gì?' }
        },
        {
          speakerId: 'sato',
          ja: '{歌|うた}いながら{踊|おど}ります。{毎|まい}{晩|ばん}、{家|うち}で{練|れん}{習|しゅう}しているんです。',
          meaning: { vi: 'Tôi vừa hát vừa nhảy. Tối nào tôi cũng tập ở nhà đấy.' }
        },
        {
          speakerId: 'miller',
          ja: 'それで、いつも{眠|ねむ}いんですね。',
          meaning: { vi: 'Thảo nào lúc nào chị cũng buồn ngủ.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-とき + particle',
      flashcardSentences: [
        {
          ja: '{寝|ね}るときは、{電|でん}{気|き}を{消|け}します。',
          meaning: { vi: 'Khi đi ngủ thì tôi tắt đèn.' }
        }
      ],
      clozes: [
        {
          before: '{本|ほん}を{読|よ}むとき',
          answer: 'は',
          after: '、{眼|め}{鏡|がね}をかけます。',
          distractors: ['が', 'を', 'で'],
          meaning: { vi: 'Khi đọc sách thì tôi đeo kính.' }
        },
        {
          before: '{疲|つか}れたとき',
          answer: 'や',
          after: '{暇|ひま}なとき、よく{音|おん}{楽|がく}を{聞|き}きます。',
          distractors: ['の', 'も', 'が'],
          meaning: { vi: 'Những lúc mệt hay lúc rảnh, tôi hay nghe nhạc.' }
        },
        {
          before: '{眠|ねむ}いときや',
          answer: '{疲|つか}れた',
          after: 'ときは、ガムをかみます。',
          distractors: ['{疲|つか}れて', '{疲|つか}れ', '{疲|つか}れました'],
          meaning: { vi: 'Những lúc buồn ngủ hay lúc mệt thì tôi nhai kẹo cao su.' }
        }
      ],
      title: { vi: 'Trợ từ sau とき' },
      explanation: {
        vi: 'とき (bài 23) là danh từ nên thêm trợ từ được như mọi danh từ. ときは lấy lúc đó làm chủ đề ("những lúc ... thì"). ときや kể ra vài thời điểm ("những lúc ... hay lúc ...").'
      },
      examples: [
        {
          ja: '{本|ほん}を{読|よ}むときは、{眼|め}{鏡|がね}をかけます。',
          meaning: { vi: 'Khi đọc sách thì tôi đeo kính.' }
        },
        {
          ja: '{疲|つか}れたときや{暇|ひま}なとき、よく{音|おん}{楽|がく}を{聞|き}きます。',
          meaning: { vi: 'Những lúc mệt hay lúc rảnh, tôi hay nghe nhạc.' }
        },
        {
          ja: '{休|やす}みのときは、{美|び}{容|よう}{院|いん}へ{行|い}きます。',
          meaning: { vi: 'Những lúc được nghỉ thì tôi đi tiệm làm tóc.' }
        }
      ]
    },
    {
      pattern: 'V-ながら V',
      flashcardSentences: [
        {
          ja: '{歌|うた}を{歌|うた}いながら{料|りょう}{理|り}します。',
          meaning: { vi: 'Tôi vừa hát vừa nấu ăn.' }
        },
        {
          ja: 'ガムをかみながら{運|うん}{転|てん}します。',
          meaning: { vi: 'Tôi vừa nhai kẹo cao su vừa lái xe.' }
        },
        {
          ja: '{運|うん}{転|てん}しながら{電|でん}{話|わ}をしますか？',
          meaning: { vi: 'Bạn có vừa lái xe vừa gọi điện không?' }
        }
      ],
      clozes: [
        {
          before: 'きのう{音|おん}{楽|がく}を{聞|き}きながら',
          answer: '{宿|しゅく}{題|だい}をしました',
          after: '。',
          distractors: [
            '{宿|しゅく}{題|だい}をします',
            '{宿|しゅく}{題|だい}をしています',
            '{宿|しゅく}{題|だい}をしましょう'
          ],
          meaning: { vi: 'Hôm qua tôi vừa nghe nhạc vừa làm bài tập.' }
        },
        {
          before: 'メモし',
          answer: 'ながら',
          after: '{先|せん}{生|せい}の{話|はなし}を{聞|き}きます。',
          distractors: ['て', 'たり', 'てから'],
          meaning: { vi: 'Tôi vừa ghi chép vừa nghe thầy giảng.' }
        },
        {
          before: '{彼|かれ}は{大|だい}{学|がく}に',
          answer: '{通|かよ}い',
          after: 'ながら{働|はたら}いています。',
          distractors: ['{通|かよ}う', '{通|かよ}って', '{通|かよ}わ'],
          meaning: { vi: 'Anh ấy vừa đi học đại học vừa đi làm.' }
        }
      ],
      title: { vi: 'Vừa ... vừa ... (V-ながら)' },
      explanation: {
        vi: 'Bỏ ます của V1 rồi thêm ながら ({見|み}ます → {見|み}ながら): cùng một người vừa làm V1 vừa làm V2. V2 đứng cuối câu là hành động chính, và cũng cho biết thì của câu. V-ながら còn dùng cho hai việc cùng kéo dài trong một thời gian dài ({働|はたら}きながら {大|だい}{学|がく}に {通|かよ}います).\nThể て (bài 16) kể xong việc này đến việc kia, ～たり (bài 19) kể vài việc làm ví dụ, còn ながら là hai việc cùng lúc. ながら ở đây chỉ nối hai hành động. Khi tả người hay vật "vừa rẻ vừa ngon" thì dùng ～し (điểm 4).'
      },
      examples: [
        {
          ja: 'テレビを{見|み}ながら{晩|ばん}ごはんを{食|た}べます。',
          meaning: { vi: 'Tôi vừa xem tivi vừa ăn tối.' }
        },
        {
          ja: 'メモしながら{先|せん}{生|せい}の{話|はなし}を{聞|き}きます。',
          meaning: { vi: 'Tôi vừa ghi chép vừa nghe thầy giảng.' }
        },
        {
          ja: '{彼|かれ}は{大|だい}{学|がく}に{通|かよ}いながら{働|はたら}いています。',
          meaning: { vi: 'Anh ấy vừa đi học đại học vừa đi làm.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Nếu có thì nói はい、V-ながら します (はい、{見|み}ながら します). Nếu không làm hai việc cùng lúc thì nói いいえ rồi thêm V-る ときは 〜ません.'
        },
        examples: [
          {
            ja: 'テレビを{見|み}ながら{宿|しゅく}{題|だい}をしますか？',
            meaning: { vi: 'Bạn có vừa xem tivi vừa làm bài tập không?' },

            dialogueGroup: 'qa-28-1-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'いいえ。{宿|しゅく}{題|だい}をするときは、テレビを{見|み}ません。',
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
          ja: '{毎|まい}{晩|ばん}、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しています。',
          meaning: { vi: 'Tối nào tôi cũng học tiếng Nhật. (thói quen đang duy trì)' }
        },
        {
          ja: '{休|やす}みの{日|ひ}はたいてい{本|ほん}を{読|よ}んでいます。',
          meaning: { vi: 'Ngày nghỉ tôi thường đọc sách.' }
        },
        {
          ja: '{休|やす}みの{日|ひ}はたいてい{何|なに}をしていますか？',
          meaning: { vi: 'Ngày nghỉ bạn thường làm gì?' }
        },
        {
          ja: '{学|がく}{生|せい}のとき、{毎|まい}{朝|あさ}{走|はし}っていました。',
          meaning: { vi: 'Hồi còn là sinh viên, sáng nào tôi cũng chạy bộ.' }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{朝|あさ}ジョギングを',
          answer: 'しています',
          after: '。',
          distractors: ['していました', 'したいです', 'しましょう'],
          meaning: { vi: 'Sáng nào tôi cũng chạy bộ. (thói quen hiện nay)' }
        },
        {
          before:
            '{学|がく}{生|せい}のとき、{毎|まい}{日|にち}、{図|と}{書|しょ}{館|かん}で{勉|べん}{強|きょう}して',
          answer: 'いました',
          after: '。',
          distractors: ['います', 'いません', 'いましょう'],
          meaning: { vi: 'Hồi còn là sinh viên, ngày nào tôi cũng học ở thư viện.' }
        },
        {
          before: '{休|やす}みの{日|ひ}はたいていピアノを',
          answer: '{弾|ひ}いて',
          after: 'います。',
          distractors: ['{弾|ひ}きて', '{弾|ひ}って', '{弾|ひ}んで'],
          meaning: { vi: 'Ngày nghỉ tôi thường chơi piano.' }
        }
      ],
      title: { vi: 'Thói quen (〜ています)' },
      explanation: {
        vi: 'Bài 14 dùng V-て います cho việc đang làm ngay lúc này, bài 15 cho trạng thái và nghề nghiệp. V-て います còn dùng cho việc lặp đi lặp lại thành thói quen. Nhìn từ chỉ thời gian để phân biệt: đi với {今|いま} là đang làm, đi với {毎|まい}{朝|あさ}, いつも, たいてい là thói quen. Nói {毎|まい}{朝|あさ} {走|はし}ります cũng đúng, còn V-て います nhấn mạnh thói quen đó đang được duy trì. Thói quen trong quá khứ dùng V-て いました.'
      },
      examples: [
        {
          ja: '{毎|まい}{朝|あさ}ジョギングをしています。',
          meaning: { vi: 'Sáng nào tôi cũng chạy bộ.' }
        },
        {
          ja: '{休|やす}みの{日|ひ}はたいていピアノを{弾|ひ}いています。',
          meaning: { vi: 'Ngày nghỉ tôi thường chơi piano.' }
        },
        {
          ja: '{学|がく}{生|せい}のとき、{毎|まい}{日|にち}、{図|と}{書|しょ}{館|かん}で{勉|べん}{強|きょう}していました。',
          meaning: { vi: 'Hồi còn là sinh viên, ngày nào tôi cũng học ở thư viện.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{休|やす}みの{日|ひ}、{何|なに}をしていますか？',
            meaning: { vi: 'Ngày nghỉ anh thường làm gì?' },

            dialogueGroup: 'qa-28-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'たいていゲームをしています。',
            meaning: { vi: 'Tôi thường chơi game.' },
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
          ja: 'この{店|みせ}は{安|やす}いし、おいしいし、よく{来|き}ます。',
          meaning: { vi: 'Quán này vừa rẻ vừa ngon nên tôi hay đến.' }
        },
        {
          ja: '{部|へ}{屋|や}も{広|ひろ}いし、{駅|えき}も{近|ちか}いし、とてもいいです。',
          meaning: { vi: 'Phòng rộng, ga lại gần, rất tốt. (trả lời câu "Căn hộ mới thế nào?")' }
        },
        { ja: '{新|あたら}しいアパートはどうですか？', meaning: { vi: 'Căn hộ mới thế nào?' } }
      ],
      clozes: [
        {
          before: 'ワンさんは{親|しん}{切|せつ}',
          answer: 'だし',
          after: '、{英|えい}{語|ご}も{上|じょう}{手|ず}だし、それに{料|りょう}{理|り}もできます。',
          distractors: ['し', 'なし', 'くて'],
          meaning: { vi: 'Anh Wang tốt bụng, tiếng Anh giỏi, hơn nữa lại biết nấu ăn.' }
        },
        {
          before: 'この{店|みせ}は{品|しな}{物|もの}もいい',
          answer: 'し',
          after: '、{値|ね}{段|だん}も{安|やす}いし、よく{買|か}いに{来|き}ます。',
          distractors: ['だし', 'くし', 'くて'],
          meaning: { vi: 'Cửa hàng này hàng tốt, giá lại rẻ, nên tôi hay đến mua.' }
        },
        {
          before:
            '{富|ふ}{士|じ}{大|だい}{学|がく}は{有|ゆう}{名|めい}だし、{先|せん}{生|せい}も{熱|ねっ}{心|しん}だし、',
          answer: 'それに',
          after: '{寮|りょう}もあります。',
          distractors: ['それで', 'でも', 'たいてい'],
          meaning: {
            vi: 'Đại học Fuji nổi tiếng, giảng viên nhiệt tình, hơn nữa lại có ký túc xá.'
          }
        }
      ],
      title: { vi: 'Liệt kê đặc điểm/lý do (〜し〜し)' },
      explanation: {
        vi: 'Dùng し để kể ra các đặc điểm của cùng một người, một vật, hoặc các lý do cho ý phía sau, thường từ hai trở lên. Các ý phải cùng chiều: cùng khen hoặc cùng chê. Nghĩa là "vừa ... vừa ..., lại còn ..." nên が và を thường đổi thành も. Có thể thêm それに trước ý cuối.\n- Động từ: thể thường (できるし).\n- Tính từ い: giữ nguyên ({安|やす}いし).\n- Tính từ な: thêm だ ({親|しん}{切|せつ}だし).\n- Danh từ: thêm だ ({休|やす}みだし).\nPhủ định và quá khứ giữ thể thường ({休|やす}みじゃ ないし, {休|やす}みだったし). Chỉ dùng một し cũng được, khi đó ngầm ý còn lý do khác. Khi nêu lý do, có thể bỏ lửng phần kết quả (……し), hoặc kết lý do cuối bằng から (～ですから, ～ますから).\n～くて, ～で (bài 16) chỉ nối các ý lại, còn し có ý "không chỉ vậy, còn nữa". から (bài 9) nêu một lý do, còn し kể nhiều lý do.'
      },
      examples: [
        {
          ja: 'ワンさんは{親|しん}{切|せつ}だし、{英|えい}{語|ご}も{上|じょう}{手|ず}だし、それに{料|りょう}{理|り}もできます。',
          meaning: { vi: 'Anh Wang tốt bụng, tiếng Anh giỏi, hơn nữa lại biết nấu ăn.' }
        },
        {
          ja: 'この{店|みせ}は{品|しな}{物|もの}もいいし、{値|ね}{段|だん}も{安|やす}いし、よく{買|か}いに{来|き}ます。',
          meaning: { vi: 'Cửa hàng này hàng tốt, giá lại rẻ, nên tôi hay đến mua.' }
        },
        {
          ja: '{富|ふ}{士|じ}{大|だい}{学|がく}は{有|ゆう}{名|めい}だし、{先|せん}{生|せい}も{熱|ねっ}{心|しん}だし、それに{寮|りょう}もあります。',
          meaning: {
            vi: 'Đại học Fuji nổi tiếng, giảng viên nhiệt tình, hơn nữa lại có ký túc xá.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どうしてこの{美|び}{容|よう}{院|いん}へ{来|く}るんですか？',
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
            ja: 'どうして{日|に}{本|ほん}のドラマが{好|す}きなんですか？',
            meaning: { vi: 'Sao chị thích phim truyền hình Nhật thế?' },

            dialogueGroup: 'qa-28-3-2',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: '{歌|うた}もいいし、{話|はなし}もおもしろいですから。',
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
          ja: '{電|でん}{車|しゃ}が{遅|おく}れました。それで、{会|かい}{議|ぎ}に{間|ま}に{合|あ}いませんでした。',
          meaning: {
            vi: 'Tàu điện bị trễ. Vì thế tôi không kịp cuộc họp. (nối sang kết quả, giọng kể chuyện)'
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}の{会|かい}{社|しゃ}で{働|はたら}きたいです。',
          answer: 'それで',
          after: '、{毎|まい}{日|にち}、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しています。',
          distractors: ['それに', 'たいてい', 'でも'],
          meaning: {
            vi: 'Tôi muốn làm việc ở công ty Nhật. Vì thế ngày nào tôi cũng học tiếng Nhật.'
          }
        },
        {
          before:
            '「このアパートは{駅|えき}から{近|ちか}いし、{家|や}{賃|ちん}も{安|やす}いし……。」「',
          answer: 'それで',
          after: '、{学|がく}{生|せい}が{多|おお}いんですね。」',
          distractors: ['それに', 'それから', 'でも'],
          meaning: {
            vi: 'Căn hộ này gần ga, tiền thuê lại rẻ... - Thảo nào nhiều sinh viên ở thế.'
          }
        },
        {
          before: '{体|からだ}が{弱|よわ}いです。それで、{毎|まい}{朝|あさ}ジョギングを',
          answer: 'しています',
          after: '。',
          distractors: ['してください', 'しましょう', 'しませんか'],
          meaning: { vi: 'Sức khỏe tôi yếu. Vì thế sáng nào tôi cũng chạy bộ.' }
        }
      ],
      title: { vi: 'Vì thế (それで)' },
      explanation: {
        vi: 'それで nối hai câu: câu trước nêu nguyên nhân hay lý do, câu sau nêu kết quả, nghĩa là "vì thế, thế nên". Đừng nhầm với それに ("hơn nữa", thêm một ý) và それから ("sau đó" ở bài 6, "rồi còn" ở bài 17). Sau それで không nhờ, rủ hay ra lệnh. Khi đó dùng から hoặc ですから. ですから (bài 17) cũng nghĩa là "vì vậy" và cũng đứng đầu câu sau, nhưng sau ですから nhờ, rủ được. Ví dụ: {時|じ}{間|かん}が ありません。ですから、{急|いそ}いで ください (Không có thời gian. Vì vậy hãy nhanh lên). Khi nghe lý do rồi hiểu ra, nói それで ～んですね ("thảo nào ...").'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}の{会|かい}{社|しゃ}で{働|はたら}きたいです。それで、{毎|まい}{日|にち}、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しています。',
          meaning: {
            vi: 'Tôi muốn làm việc ở công ty Nhật. Vì thế ngày nào tôi cũng học tiếng Nhật.'
          }
        },
        {
          ja: 'このアパートは{駅|えき}から{近|ちか}いし、{家|や}{賃|ちん}も{安|やす}いし……。',
          meaning: { vi: 'Căn hộ này gần ga, tiền thuê lại rẻ...' },

          dialogueGroup: 'd-28-4-1',
          speaker: { name: 'タワポン', gender: 'male' }
        },
        {
          ja: 'それで、{学|がく}{生|せい}が{多|おお}いんですね。',
          meaning: { vi: 'Thảo nào nhiều sinh viên ở thế.' },

          dialogueGroup: 'd-28-4-1',
          speaker: { name: '佐藤', gender: 'female' }
        }
      ]
    }
  ]
};
