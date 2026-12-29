import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 28 (V-ながら, habitual 〜ています, 〜し〜し, それで, とき+particles). */
export const n4Lesson28: Lesson<Bilingual> = {
  id: 'lesson-28',
  number: 28,
  title: {
    vi: 'Vừa uống cà phê vừa đọc sách',
    en: 'Reading while drinking coffee'
  },
  focus: {
    vi: 'Dùng trợ từ sau とき, diễn tả hai hành động cùng lúc với V-ながら, thói quen với 〜ています, liệt kê đặc điểm/lý do với 〜し〜し, và nối kết quả với それで.',
    en: 'Use particles after とき, describe two actions at the same time with V-ながら, talk about habits with 〜ています, list qualities or reasons with 〜し〜し, and link to a result with それで.'
  },
  vocab: [
    {
      word: '{売|う}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bán được, bán chạy [パンがよく～: bánh mì bán chạy]',
        en: 'to sell, to be sold [パンがよく～: bread sells well]'
      }
    },
    {
      word: '{踊|おど}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhảy múa',
        en: 'to dance'
      }
    },
    {
      word: 'かみます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhai, cắn',
        en: 'to chew, to bite'
      }
    },
    {
      word: '{選|えら}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chọn, lựa chọn',
        en: 'to choose, to select'
      }
    },
    {
      word: '{通|かよ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'theo học, đi đều đặn đến một nơi [大学に～: đại học]',
        en: 'to attend, to go to a place regularly [大学に～: university]'
      }
    },
    {
      word: 'メモします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ghi chép, ghi lại (cho nhớ)',
        en: 'to take notes, to write down (so as not to forget)'
      }
    },
    {
      word: 'まじめ [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nghiêm túc, chăm chỉ',
        en: 'serious, hardworking'
      }
    },
    {
      word: '{熱|ねっ}{心|しん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nhiệt tình, hăng hái',
        en: 'enthusiastic, eager'
      }
    },
    {
      word: '{偉|えら}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đáng khen, đáng khâm phục (vì chăm chỉ, cố gắng)',
        en: 'admirable, praiseworthy (for working hard)'
      }
    },
    {
      word: 'ちょうどいい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'vừa vặn, vừa đúng',
        en: 'just right'
      }
    },
    {
      word: '{景|け}{色|しき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phong cảnh',
        en: 'scenery, view'
      }
    },
    {
      word: '{美|び}{容|よう}{院|いん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiệm làm tóc, salon tóc',
        en: 'hair salon'
      }
    },
    {
      word: '{台|だい}{所|どころ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà bếp (từ gốc Nhật)',
        en: 'kitchen (native Japanese word)'
      }
    },
    {
      word: '{経|けい}{験|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kinh nghiệm [～が あります: có ~] [～を します: trải qua, có thêm ~]',
        en: 'experience [～が あります: to have ~] [～を します: to go through, to gain ~]'
      }
    },
    {
      word: '{力|ちから}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sức, sức lực',
        en: 'strength, power'
      }
    },
    {
      word: '{人|にん}{気|き}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'được yêu thích [学生に ～が あります: được sinh viên yêu thích]',
        en: 'popularity [学生に ～が あります: to be popular with students]'
      }
    },
    {
      word: '{形|かたち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hình dạng',
        en: 'shape, form'
      }
    },
    {
      word: '{色|いろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu sắc',
        en: 'color'
      }
    },
    {
      word: '{味|あじ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vị, mùi vị',
        en: 'taste, flavor'
      }
    },
    {
      word: 'ガム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gum - kẹo cao su',
        en: 'chewing gum'
      }
    },
    {
      word: '{品|しな}{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hàng, món hàng (bày bán ở cửa hàng)',
        en: 'goods, item (for sale in a store)'
      }
    },
    {
      word: '{値|ね}{段|だん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giá tiền (của một món hàng)',
        en: 'price (of an item)'
      }
    },
    {
      word: '{給|きゅう}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền lương',
        en: 'salary'
      }
    },
    {
      word: 'ボーナス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bonus - tiền thưởng (công ty trả thêm cho nhân viên)',
        en: 'bonus (extra pay)'
      }
    },
    {
      word: 'ゲーム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trò chơi, game',
        en: 'game'
      }
    },
    {
      word: '{番|ばん}{組|ぐみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chương trình (để xem trên tivi, nghe trên radio)',
        en: 'program (on TV or the radio)'
      }
    },
    {
      word: 'ドラマ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'drama - phim truyền hình',
        en: 'TV drama'
      }
    },
    {
      word: '{歌|か}{手|しゅ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ca sĩ',
        en: 'singer'
      }
    },
    {
      word: '{小|しょう}{説|せつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiểu thuyết',
        en: 'novel'
      }
    },
    {
      word: '{小|しょう}{説|せつ}{家|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà văn, tiểu thuyết gia',
        en: 'novelist, writer'
      }
    },
    {
      word: '～{家|か}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'nhà ~ (người làm nghề, 小説家: nhà văn)',
        en: '-ist, -er (a person who does this as a profession, 小説家: novelist)'
      }
    },
    {
      word: '～{機|き}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'máy ~ (洗濯機: máy giặt)',
        en: '~ machine (洗濯機: washing machine)'
      }
    },
    {
      word: '{息|むす}{子|こ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con trai (của mình)',
        en: 'son (your own)'
      }
    },
    {
      word: '{息|むす}{子|こ}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con trai (của người khác)',
        en: "son (someone else's)"
      }
    },
    {
      word: '{娘|むすめ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con gái (của mình)',
        en: 'daughter (your own)'
      }
    },
    {
      word: '{娘|むすめ}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con gái (của người khác)',
        en: "daughter (someone else's)"
      }
    },
    {
      word: '{将|しょう}{来|らい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tương lai',
        en: 'future'
      }
    },
    {
      word: 'しばらく',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'một lúc, một thời gian (không nói rõ bao lâu)',
        en: 'for a while (without saying exactly how long)'
      }
    },
    {
      word: 'たいてい',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thường thì (gần như lần nào cũng vậy)',
        en: 'usually (almost every time)'
      }
    },
    {
      word: 'それに',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'hơn nữa, lại còn (thêm một ý cùng chiều, hay đi với ～し)',
        en: 'besides, on top of that (adds a similar point, often used with ～し)'
      }
    },
    {
      word: 'それで',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'vì thế, thế nên (câu sau kể kết quả)',
        en: "that's why, so (the next sentence gives the result)"
      }
    },
    {
      word: 'お{願|ねが}い',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lời nhờ, việc muốn nhờ',
        en: 'request, favor to ask'
      }
    },
    {
      word: '{会|かい}{話|わ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hội thoại, cuộc nói chuyện',
        en: 'conversation'
      }
    },
    {
      word: 'お{知|し}らせ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bản thông báo, tin thông báo',
        en: 'notice, announcement'
      }
    },
    {
      word: '{参|さん}{加|か}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tham gia [イベントに～: sự kiện]',
        en: 'to take part, to participate [イベントに～: in an event]'
      }
    },
    {
      word: '{日|ひ}にち',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày (diễn ra sự kiện)',
        en: 'date (of an event)'
      }
    },
    {
      word: '{土|ど}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ bảy (viết tắt của 土曜日 trên thông báo)',
        en: 'Sat. (short for 土曜日 on notices)'
      }
    },
    {
      word: '{体|たい}{育|いく}{館|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà thi đấu thể thao',
        en: 'gym, gymnasium'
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
      word: '{誘|さそ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mời, rủ',
        en: 'to invite, to ask someone along'
      }
    },
    {
      word: 'イベント',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'event - sự kiện',
        en: 'event'
      }
    },
    {
      word: '{実|じつ}は',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thực ra, chuyện là',
        en: 'actually, the thing is'
      }
    }
  ],
  phrases: [
    {
      word: 'ちょっとお{願|ねが}いがあるんですが。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi có chút việc muốn nhờ.',
        en: 'I have a small favor to ask.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson28-event',
      title: {
        vi: 'Nhờ hát ở sự kiện của thị trấn',
        en: 'Asked to sing at a town event'
      },
      summary: {
        vi: 'Chị Sato nhờ anh Miller lên hát ở nhà thi đấu vào tháng sau.',
        en: 'Ms. Sato asks Mr. Miller to sing at the gym next month.'
      },
      speakers: [
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'ミラーさん、ちょっとお{願|ねが}いがあるんですが。',
          meaning: {
            vi: 'Anh Miller ơi, tôi có chút việc muốn nhờ.',
            en: 'Mr. Miller, I have a small favor to ask.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{何|なん}ですか？',
          meaning: {
            vi: 'Vâng, việc gì vậy?',
            en: 'Yes, what is it?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{実|じつ}は、{来|らい}{月|げつ}、{体|たい}{育|いく}{館|かん}で{町|まち}のイベントがあるんです。そこで{歌|うた}を{歌|うた}っていただけませんか？',
          meaning: {
            vi: 'Chuyện là tháng sau có sự kiện của thị trấn ở nhà thi đấu. Anh hát ở đó giúp tôi được không?',
            en: "The thing is, there's a town event at the gym next month. Could you sing there?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'えっ、{私|わたし}が{歌|うた}うんですか？',
          meaning: {
            vi: 'Ơ, tôi hát ạ?',
            en: 'What? You want me to sing?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。ミラーさんは{歌|うた}も{上手|じょうず}だし、ピアノも{弾|ひ}けるし……。',
          meaning: {
            vi: 'Vâng. Anh vừa hát hay, vừa chơi được piano nữa...',
            en: 'Yes. You sing well, and you can play the piano too...'
          }
        },
        {
          speakerId: 'miller',
          ja: 'うーん、でも、{人|ひと}の{前|まえ}で{歌|うた}った{経|けい}{験|けん}がないんです。',
          meaning: {
            vi: 'Ừm, nhưng tôi chưa có kinh nghiệm hát trước mọi người.',
            en: 'Hmm, but I have no experience singing in front of people.'
          }
        },
        {
          speakerId: 'sato',
          ja: '{大|だい}{丈|じょう}{夫|ぶ}ですよ。{会|かい}{社|しゃ}の{人|ひと}もみんな{参|さん}{加|か}しますから。{暇|ひま}なときは、いっしょに{練|れん}{習|しゅう}しましょう。',
          meaning: {
            vi: 'Không sao đâu. Mọi người trong công ty cũng tham gia hết mà. Những lúc rảnh thì mình cùng tập nhé.',
            en: "It'll be fine. Everyone from the company is taking part too. Let's practice together when we're free."
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。じゃ、やります。{佐|さ}{藤|とう}さんは{何|なに}をするんですか？',
          meaning: {
            vi: 'Vậy à. Thế thì tôi làm. Còn chị Sato sẽ làm gì?',
            en: "I see. Then I'll do it. What are you going to do, Ms. Sato?"
          }
        },
        {
          speakerId: 'sato',
          ja: '{歌|うた}いながら{踊|おど}ります。{毎|まい}{晩|ばん}、{家|うち}で{練|れん}{習|しゅう}しているんです。',
          meaning: {
            vi: 'Tôi vừa hát vừa nhảy. Tối nào tôi cũng tập ở nhà đấy.',
            en: "I'm going to dance while singing. I practice at home every night."
          }
        },
        {
          speakerId: 'miller',
          ja: 'それで、いつも{眠|ねむ}いんですね。',
          meaning: {
            vi: 'Thảo nào lúc nào chị cũng buồn ngủ.',
            en: "So that's why you're always sleepy."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-とき ＋ particle',
      flashcardSentences: [
        {
          ja: '{寝|ね}るときは、{電|でん}{気|き}を{消|け}します。',
          meaning: {
            vi: 'Khi đi ngủ thì tôi tắt đèn.',
            en: 'When I go to bed, I turn off the light.'
          }
        }
      ],
      clozes: [
        {
          before: '{本|ほん}を{読|よ}むとき',
          answer: 'は',
          after: '、{眼鏡|めがね}をかけます。',
          distractors: ['が', 'を', 'で'],
          meaning: {
            vi: 'Khi đọc sách thì tôi đeo kính.',
            en: 'When I read books, I wear glasses.'
          }
        },
        {
          before: '{疲|つか}れたとき',
          answer: 'や',
          after: '{暇|ひま}なとき、よく{音|おん}{楽|がく}を{聞|き}きます。',
          distractors: ['の', 'も', 'が'],
          meaning: {
            vi: 'Những lúc mệt hay lúc rảnh, tôi hay nghe nhạc.',
            en: "When I'm tired or free, I often listen to music."
          }
        },
        {
          before: '{眠|ねむ}いときや',
          answer: '{疲|つか}れた',
          after: 'ときは、ガムをかみます。',
          distractors: ['{疲|つか}れて', '{疲|つか}れ', '{疲|つか}れました'],
          meaning: {
            vi: 'Những lúc buồn ngủ hay lúc mệt thì tôi nhai kẹo cao su.',
            en: "When I'm sleepy or tired, I chew gum."
          }
        }
      ],
      title: {
        vi: 'Trợ từ sau とき',
        en: 'Particles after とき'
      },
      explanation: {
        vi: 'とき (bài 23) là danh từ nên thêm trợ từ được như mọi danh từ. ときは lấy lúc đó làm chủ đề ("những lúc ... thì"). ときや kể ra vài thời điểm ("những lúc ... hay lúc ...").',
        en: 'とき (Lesson 23) is a noun, so it can take particles like any other noun. ときは makes that time the topic ("when ..., I ..."). ときや lists a few such times ("when ... or when ...").'
      },
      examples: [
        {
          ja: '{本|ほん}を{読|よ}むときは、{眼鏡|めがね}をかけます。',
          meaning: {
            vi: 'Khi đọc sách thì tôi đeo kính.',
            en: 'When I read books, I wear glasses.'
          }
        },
        {
          ja: '{疲|つか}れたときや{暇|ひま}なとき、よく{音|おん}{楽|がく}を{聞|き}きます。',
          meaning: {
            vi: 'Những lúc mệt hay lúc rảnh, tôi hay nghe nhạc.',
            en: "When I'm tired or free, I often listen to music."
          }
        },
        {
          ja: '{休|やす}みのときは、{美|び}{容|よう}{院|いん}へ{行|い}きます。',
          meaning: {
            vi: 'Những lúc được nghỉ thì tôi đi tiệm làm tóc.',
            en: 'When I have time off, I go to the hair salon.'
          }
        }
      ]
    },
    {
      pattern: 'V-ながら V',
      flashcardSentences: [
        {
          ja: '{歌|うた}を{歌|うた}いながら{料|りょう}{理|り}します。',
          meaning: {
            vi: 'Tôi vừa hát vừa nấu ăn.',
            en: 'I cook while singing.'
          }
        },
        {
          ja: 'ガムをかみながら{運|うん}{転|てん}します。',
          meaning: {
            vi: 'Tôi vừa nhai kẹo cao su vừa lái xe.',
            en: 'I drive while chewing gum.'
          }
        },
        {
          ja: '{運|うん}{転|てん}しながら{電|でん}{話|わ}をしますか？',
          meaning: {
            vi: 'Anh/Chị có vừa lái xe vừa gọi điện không?',
            en: 'Do you talk on the phone while driving?'
          }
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
          meaning: {
            vi: 'Hôm qua tôi vừa nghe nhạc vừa làm bài tập.',
            en: 'Yesterday I did my homework while listening to music.'
          }
        },
        {
          before: 'メモし',
          answer: 'ながら',
          after: '{先|せん}{生|せい}の{話|はなし}を{聞|き}きます。',
          distractors: ['て', 'たり', 'てから'],
          meaning: {
            vi: 'Tôi vừa ghi chép vừa nghe thầy giảng.',
            en: 'I listen to the teacher while taking notes.'
          }
        },
        {
          before: '{彼|かれ}は{大|だい}{学|がく}に',
          answer: '{通|かよ}い',
          after: 'ながら{働|はたら}いています。',
          distractors: ['{通|かよ}う', '{通|かよ}って', '{通|かよ}わ'],
          meaning: {
            vi: 'Anh ấy vừa đi học đại học vừa đi làm.',
            en: 'He works while going to college.'
          }
        }
      ],
      title: {
        vi: 'Vừa ... vừa ... (V-ながら)',
        en: 'Doing two things at once (V-ながら)'
      },
      explanation: {
        vi: 'Bỏ ます của V1 rồi thêm ながら ({見|み}ます → {見|み}ながら): cùng một người vừa làm V1 vừa làm V2. V2 đứng cuối câu là hành động chính, và cũng cho biết thì của câu. V-ながら còn dùng cho hai việc cùng kéo dài trong một thời gian dài ({働|はたら}きながら {大|だい}{学|がく}に {通|かよ}います).\nThể て (bài 16) kể xong việc này đến việc kia, ～たり (bài 19) kể vài việc làm ví dụ, còn ながら là hai việc cùng lúc. ながら ở đây chỉ nối hai hành động. Khi tả người hay vật "vừa rẻ vừa ngon" thì dùng ～し (điểm 4).',
        en: 'Drop the ます of V1 and add ながら ({見|み}ます → {見|み}ながら): one person does V2 while doing V1. V2, at the end of the sentence, is the main action, and it also shows the tense of the sentence. V-ながら is also used for two things that go on together over a long period ({働|はたら}きながら {大|だい}{学|がく}に {通|かよ}います).\nThe て form (Lesson 16) tells one action after another, ～たり (Lesson 19) gives a few actions as examples, and ながら is for two actions at the same time. ながら is like "while" in "I listen to music while I cook", and it only joins two actions.'
      },
      examples: [
        {
          ja: 'テレビを{見|み}ながら{晩|ばん}ごはんを{食|た}べます。',
          meaning: {
            vi: 'Tôi vừa xem tivi vừa ăn tối.',
            en: 'I eat dinner while watching TV.'
          }
        },
        {
          ja: 'メモしながら{先|せん}{生|せい}の{話|はなし}を{聞|き}きます。',
          meaning: {
            vi: 'Tôi vừa ghi chép vừa nghe thầy giảng.',
            en: 'I listen to the teacher while taking notes.'
          }
        },
        {
          ja: '{彼|かれ}は{大|だい}{学|がく}に{通|かよ}いながら{働|はたら}いています。',
          meaning: {
            vi: 'Anh ấy vừa đi học đại học vừa đi làm.',
            en: 'He works while going to college.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Nếu có thì nói はい、V-ながら します (はい、{見|み}ながら します). Nếu không làm hai việc cùng lúc thì nói いいえ rồi thêm V-る ときは 〜ません.',
          en: 'To say yes, use はい、V-ながら します (はい、{見|み}ながら します). If you do not do the two things together, say いいえ and add V-る ときは 〜ません.'
        },
        examples: [
          {
            ja: 'テレビを{見|み}ながら{宿|しゅく}{題|だい}をしますか？',
            meaning: {
              vi: 'Bạn có vừa xem tivi vừa làm bài tập không?',
              en: 'Do you do your homework while watching TV?'
            },

            dialogueGroup: 'qa-28-1-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ。{宿|しゅく}{題|だい}をするときは、テレビを{見|み}ません。',
            meaning: {
              vi: 'Không. Lúc làm bài tập thì tôi không xem tivi.',
              en: "No. When I do my homework, I don't watch TV."
            },

            dialogueGroup: 'qa-28-1-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-て います (habit)',
      flashcardSentences: [
        {
          ja: '{毎|まい}{晩|ばん}、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しています。',
          meaning: {
            vi: 'Tối nào tôi cũng học tiếng Nhật. (thói quen đang duy trì)',
            en: 'I study Japanese every night. (a habit you keep up)'
          }
        },
        {
          ja: '{休|やす}みの{日|ひ}はたいてい{本|ほん}を{読|よ}んでいます。',
          meaning: {
            vi: 'Ngày nghỉ tôi thường đọc sách.',
            en: 'On my days off, I usually read books.'
          }
        },
        {
          ja: '{休|やす}みの{日|ひ}はたいてい{何|なに}をしていますか？',
          meaning: {
            vi: 'Ngày nghỉ anh/chị thường làm gì?',
            en: 'What do you usually do on your days off?'
          }
        },
        {
          ja: '{学|がく}{生|せい}のとき、{毎|まい}{朝|あさ}{走|はし}っていました。',
          meaning: {
            vi: 'Hồi còn là sinh viên, sáng nào tôi cũng chạy bộ.',
            en: 'When I was a student, I used to run every morning.'
          }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{朝|あさ}ジョギングを',
          answer: 'しています',
          after: '。',
          distractors: ['していました', 'したいです', 'しましょう'],
          meaning: {
            vi: 'Sáng nào tôi cũng chạy bộ. (thói quen hiện nay)',
            en: 'I go jogging every morning. (a current habit)'
          }
        },
        {
          before:
            '{学|がく}{生|せい}のとき、{毎|まい}{日|にち}、{図|と}{書|しょ}{館|かん}で{勉|べん}{強|きょう}して',
          answer: 'いました',
          after: '。',
          distractors: ['います', 'いません', 'いましょう'],
          meaning: {
            vi: 'Hồi còn là sinh viên, ngày nào tôi cũng học ở thư viện.',
            en: 'When I was a student, I used to study at the library every day.'
          }
        },
        {
          before: '{休|やす}みの{日|ひ}はたいていピアノを',
          answer: '{弾|ひ}いて',
          after: 'います。',
          distractors: ['{弾|ひ}きて', '{弾|ひ}って', '{弾|ひ}んで'],
          meaning: {
            vi: 'Ngày nghỉ tôi thường chơi piano.',
            en: 'On my days off, I usually play the piano.'
          }
        }
      ],
      title: {
        vi: 'Thói quen (〜ています)',
        en: 'Habits (〜ています)'
      },
      explanation: {
        vi: 'Bài 14 dùng V-て います cho việc đang làm ngay lúc này, bài 15 cho trạng thái và nghề nghiệp. V-て います còn dùng cho việc lặp đi lặp lại thành thói quen. Nhìn từ chỉ thời gian để phân biệt: đi với {今|いま} là đang làm, đi với {毎|まい}{朝|あさ}, いつも, たいてい là thói quen. Nói {毎|まい}{朝|あさ} {走|はし}ります cũng đúng, còn V-て います nhấn mạnh thói quen đó đang được duy trì. Thói quen trong quá khứ dùng V-て いました.',
        en: 'Lesson 14 used V-て います for what is happening right now, and Lesson 15 for states and jobs. V-て います is also used for something you do again and again as a habit. The time word tells you which one it is: with {今|いま} the action is going on now, and with {毎|まい}{朝|あさ}, いつも or たいてい it is a habit. {毎|まい}{朝|あさ} {走|はし}ります is also correct, but V-て います stresses that you are keeping the habit up. For a habit in the past, use V-て いました.'
      },
      examples: [
        {
          ja: '{毎|まい}{朝|あさ}ジョギングをしています。',
          meaning: {
            vi: 'Sáng nào tôi cũng chạy bộ.',
            en: 'I go jogging every morning.'
          }
        },
        {
          ja: '{休|やす}みの{日|ひ}はたいていピアノを{弾|ひ}いています。',
          meaning: {
            vi: 'Ngày nghỉ tôi thường chơi piano.',
            en: 'On my days off, I usually play the piano.'
          }
        },
        {
          ja: '{学|がく}{生|せい}のとき、{毎|まい}{日|にち}、{図|と}{書|しょ}{館|かん}で{勉|べん}{強|きょう}していました。',
          meaning: {
            vi: 'Hồi còn là sinh viên, ngày nào tôi cũng học ở thư viện.',
            en: 'When I was a student, I used to study at the library every day.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{休|やす}みの{日|ひ}、{何|なに}をしていますか？',
            meaning: {
              vi: 'Ngày nghỉ anh thường làm gì?',
              en: 'What do you usually do on your days off?'
            },

            dialogueGroup: 'qa-28-2-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'たいていゲームをしています。',
            meaning: {
              vi: 'Tôi thường chơi game.',
              en: 'I usually play games.'
            },
            dialogueGroup: 'qa-28-2-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'plain し、plain し、～',
      flashcardSentences: [
        {
          ja: 'この{店|みせ}は{安|やす}いし、おいしいし、よく{来|き}ます。',
          meaning: {
            vi: 'Quán này vừa rẻ vừa ngon nên tôi hay đến.',
            en: 'This place is cheap, and the food is good too, so I often come here.'
          }
        },
        {
          ja: '{部屋|へや}も{広|ひろ}いし、{駅|えき}も{近|ちか}いし、とてもいいです。',
          meaning: {
            vi: 'Phòng rộng, ga lại gần, rất tốt. (trả lời câu "Căn hộ mới thế nào?")',
            en: 'The rooms are spacious, and the station is close too, so it\'s great. (answer to "How is your new apartment?")'
          }
        },
        {
          ja: '{新|あたら}しいアパートはどうですか？',
          meaning: {
            vi: 'Căn hộ mới thế nào?',
            en: 'How is your new apartment?'
          }
        }
      ],
      clozes: [
        {
          before: 'ワンさんは{親|しん}{切|せつ}',
          answer: 'だし',
          after: '、{英|えい}{語|ご}も{上手|じょうず}だし、それに{料|りょう}{理|り}もできます。',
          distractors: ['し', 'なし', 'くて'],
          meaning: {
            vi: 'Anh Wang tốt bụng, tiếng Anh giỏi, hơn nữa lại biết nấu ăn.',
            en: "Mr. Wang is kind, he's good at English, and on top of that he can cook."
          }
        },
        {
          before: 'この{店|みせ}は{品|しな}{物|もの}もいい',
          answer: 'し',
          after: '、{値|ね}{段|だん}も{安|やす}いし、よく{買|か}いに{来|き}ます。',
          distractors: ['だし', 'くし', 'くて'],
          meaning: {
            vi: 'Cửa hàng này hàng tốt, giá lại rẻ, nên tôi hay đến mua.',
            en: 'This store has good items, and the prices are low too, so I often come here to shop.'
          }
        },
        {
          before:
            '{富|ふ}{士|じ}{大|だい}{学|がく}は{有|ゆう}{名|めい}だし、{先|せん}{生|せい}も{熱|ねっ}{心|しん}だし、',
          answer: 'それに',
          after: '{寮|りょう}もあります。',
          distractors: ['それで', 'でも', 'たいてい'],
          meaning: {
            vi: 'Đại học Fuji nổi tiếng, giảng viên nhiệt tình, hơn nữa lại có ký túc xá.',
            en: 'Fuji University is famous, the teachers are enthusiastic, and on top of that it has a dorm.'
          }
        }
      ],
      title: {
        vi: 'Liệt kê đặc điểm/lý do (〜し〜し)',
        en: 'Listing qualities or reasons (〜し〜し)'
      },
      explanation: {
        vi: 'Dùng し để kể ra các đặc điểm của cùng một người, một vật, hoặc các lý do cho ý phía sau, thường từ hai trở lên. Các ý phải cùng chiều: cùng khen, cùng chê, hoặc cùng là lý do dẫn tới một kết quả. Nghĩa là "vừa ... vừa ..., lại còn ..." nên が và を thường đổi thành も. Có thể thêm それに trước ý cuối.\n- Động từ: thể thường (できるし).\n- Tính từ い: giữ nguyên ({安|やす}いし).\n- Tính từ な: thêm だ ({親|しん}{切|せつ}だし).\n- Danh từ: thêm だ ({休|やす}みだし).\nPhủ định và quá khứ giữ thể thường ({休|やす}みじゃ ないし, {休|やす}みだったし). Chỉ dùng một し cũng được, khi đó ngầm ý còn lý do khác. Khi nêu lý do, có thể bỏ lửng phần kết quả (……し), hoặc kết lý do cuối bằng から (～ですから, ～ますから).\n～くて, ～で (bài 16) chỉ nối các ý lại, còn し có ý "không chỉ vậy, còn nữa". から (bài 9) nêu một lý do, còn し kể nhiều lý do.',
        en: 'Use し to list qualities of one person or thing, or reasons for what comes next, usually two or more. The points must go in the same direction: all good, all bad, or all reasons for the same result. It means "... and ..., and what\'s more ...", so が and を often become も. You can add それに before the last point.\n- Verbs: plain form (できるし).\n- い-adjectives: no change ({安|やす}いし).\n- な-adjectives: add だ ({親|しん}{切|せつ}だし).\n- Nouns: add だ ({休|やす}みだし).\nNegatives and the past also use the plain form ({休|やす}みじゃ ないし, {休|やす}みだったし). You can use し just once, which hints that there are other reasons. When giving reasons, you can leave the result unsaid (……し), or end the last reason with から (～ですから, ～ますから).\n～くて and ～で (Lesson 16) just join points together, while し adds the idea of "and that\'s not all". から (Lesson 9) gives one reason, while し lists several.'
      },
      examples: [
        {
          ja: 'ワンさんは{親|しん}{切|せつ}だし、{英|えい}{語|ご}も{上手|じょうず}だし、それに{料|りょう}{理|り}もできます。',
          meaning: {
            vi: 'Anh Wang tốt bụng, tiếng Anh giỏi, hơn nữa lại biết nấu ăn.',
            en: "Mr. Wang is kind, he's good at English, and on top of that he can cook."
          }
        },
        {
          ja: 'この{店|みせ}は{品|しな}{物|もの}もいいし、{値|ね}{段|だん}も{安|やす}いし、よく{買|か}いに{来|き}ます。',
          meaning: {
            vi: 'Cửa hàng này hàng tốt, giá lại rẻ, nên tôi hay đến mua.',
            en: 'This store has good items, and the prices are low too, so I often come here to shop.'
          }
        },
        {
          ja: '{富|ふ}{士|じ}{大|だい}{学|がく}は{有|ゆう}{名|めい}だし、{先|せん}{生|せい}も{熱|ねっ}{心|しん}だし、それに{寮|りょう}もあります。',
          meaning: {
            vi: 'Đại học Fuji nổi tiếng, giảng viên nhiệt tình, hơn nữa lại có ký túc xá.',
            en: 'Fuji University is famous, the teachers are enthusiastic, and on top of that it has a dorm.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どうしてこの{美|び}{容|よう}{院|いん}へ{来|く}るんですか？',
            meaning: {
              vi: 'Sao bạn hay đến tiệm làm tóc này thế?',
              en: 'Why do you come to this hair salon?'
            },

            dialogueGroup: 'qa-28-3-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{近|ちか}いし、{上手|じょうず}だし……。',
            meaning: {
              vi: 'Vì gần, lại làm khéo nữa...',
              en: "It's close, and they're good at what they do..."
            },

            dialogueGroup: 'qa-28-3-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'どうして{日|に}{本|ほん}のドラマが{好|す}きなんですか？',
            meaning: {
              vi: 'Sao chị thích phim truyền hình Nhật thế?',
              en: 'Why do you like Japanese TV dramas?'
            },

            dialogueGroup: 'qa-28-3-2',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: '{歌|うた}もいいし、{話|はなし}もおもしろいですから。',
            meaning: {
              vi: 'Vì bài hát hay, chuyện phim lại thú vị.',
              en: 'Because the songs are good, and the stories are interesting too.'
            },

            dialogueGroup: 'qa-28-3-2',
            speaker: {
              name: 'キム',
              gender: 'female'
            }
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
            vi: 'Tàu điện bị trễ. Vì thế tôi không kịp cuộc họp. (nối sang kết quả, giọng kể chuyện)',
            en: "The train was late. That's why I didn't make it to the meeting. (links to the result, as if telling a story)"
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
            vi: 'Tôi muốn làm việc ở công ty Nhật. Vì thế ngày nào tôi cũng học tiếng Nhật.',
            en: "I want to work at a Japanese company. That's why I study Japanese every day."
          }
        },
        {
          before:
            '「このアパートは{駅|えき}から{近|ちか}いし、{家|や}{賃|ちん}も{安|やす}いし……。」「それで、{学|がく}{生|せい}が',
          answer: '{多|おお}いんですね',
          after: '。」',
          distractors: [
            '{多|おお}いなんですね',
            '{多|おお}くないんですね',
            '{多|おお}いだんですね'
          ],
          meaning: {
            vi: 'Căn hộ này gần ga, tiền thuê lại rẻ... - Thảo nào nhiều sinh viên ở thế.',
            en: "This apartment building is close to the station, and the rent is low too... - So that's why there are so many students."
          }
        },
        {
          before: 'この{店|みせ}の{野|や}{菜|さい}は{安|やす}いです。それで、いつもここで',
          answer: '{買|か}っています',
          after: '。',
          distractors: ['{買|か}ってください', '{買|か}いましょう', '{買|か}いませんか'],
          meaning: {
            vi: 'Rau ở cửa hàng này rẻ. Vì thế lúc nào tôi cũng mua ở đây.',
            en: "The vegetables at this store are cheap. That's why I always buy them here."
          }
        }
      ],
      title: {
        vi: 'Vì thế (それで)',
        en: "That's why (それで)"
      },
      explanation: {
        vi: 'それで nối hai câu: câu trước nêu nguyên nhân hay lý do, câu sau nêu kết quả, nghĩa là "vì thế, thế nên". Đừng nhầm với それに ("hơn nữa", thêm một ý) và それから ("sau đó" ở bài 6, "rồi còn" ở bài 17). Sau それで không nhờ, rủ hay ra lệnh. Khi đó dùng から hoặc ですから. ですから (bài 17) cũng nghĩa là "vì vậy" và cũng đứng đầu câu sau, nhưng sau ですから nhờ, rủ được. Ví dụ: {時|じ}{間|かん}が ありません。ですから、{急|いそ}いで ください (Không có thời gian. Vì vậy hãy nhanh lên). Khi nghe lý do rồi hiểu ra, nói それで ～んですね ("thảo nào ...").',
        en: 'それで links two sentences: the first gives a cause or reason, and the second gives the result. It means "that\'s why, so". Do not confuse it with それに ("besides", adding a point) or それから ("after that" in Lesson 6, "and also" in Lesson 17). A request, an invitation or a command cannot follow それで. Use から or ですから for those. ですから (Lesson 17) also means "so" and also starts the second sentence, but requests and invitations can follow it. Example: {時|じ}{間|かん}が ありません。ですから、{急|いそ}いで ください (There is no time. So please hurry). When you hear a reason and something suddenly makes sense, say それで ～んですね ("so that\'s why ...").'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}の{会|かい}{社|しゃ}で{働|はたら}きたいです。それで、{毎|まい}{日|にち}、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しています。',
          meaning: {
            vi: 'Tôi muốn làm việc ở công ty Nhật. Vì thế ngày nào tôi cũng học tiếng Nhật.',
            en: "I want to work at a Japanese company. That's why I study Japanese every day."
          }
        },
        {
          ja: 'このアパートは{駅|えき}から{近|ちか}いし、{家|や}{賃|ちん}も{安|やす}いし……。',
          meaning: {
            vi: 'Căn hộ này gần ga, tiền thuê lại rẻ...',
            en: 'This apartment building is close to the station, and the rent is low too...'
          },

          dialogueGroup: 'd-28-4-1',
          speaker: {
            name: 'タワポン',
            gender: 'male'
          }
        },
        {
          ja: 'それで、{学|がく}{生|せい}が{多|おお}いんですね。',
          meaning: {
            vi: 'Thảo nào nhiều sinh viên ở thế.',
            en: "So that's why there are so many students."
          },

          dialogueGroup: 'd-28-4-1',
          speaker: {
            name: '佐藤',
            gender: 'female'
          }
        }
      ]
    }
  ]
};
