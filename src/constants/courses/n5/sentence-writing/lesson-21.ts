import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson21SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain form ＋ と{思|おも}います',

      items: [
        {
          prompt: {
            vi: 'Tôi nghĩ Nhật sẽ thắng.',
            en: 'I think Japan will win.'
          },
          ja: '{日|に}{本|ほん}が{勝|か}つと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi thấy truyện tranh này hữu ích.',
            en: 'I think this manga is useful.'
          },
          ja: 'このマンガは{役|やく}に{立|た}つと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi nghĩ cái đồng hồ này không chạy.',
            en: "I think this clock isn't running. (use 動きます)"
          },
          ja: 'この{時|と}{計|けい}は{動|うご}かないと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi nghĩ anh Tanaka sẽ đi du học vào năm sau.',
            en: 'I think Mr. Tanaka will study abroad next year.'
          },
          ja: '{田|た}{中|なか}さんは{来|らい}{年|ねん}、{留|りゅう}{学|がく}すると{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi thấy giao thông ở thị trấn này bất tiện.',
            en: 'I think transportation in this town is inconvenient.'
          },
          ja: 'この{町|まち}の{交|こう}{通|つう}は{不|ふ}{便|べん}だと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi thấy kiểu dáng mới tuyệt vời.',
            en: 'I think the new design is amazing.'
          },
          ja: '{新|あたら}しいデザインはすごいと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi nghĩ đó là sự thật.',
            en: 'I think that is the truth.'
          },
          ja: 'それは{本|ほん}{当|とう}だと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi nghĩ không đủ thời gian.',
            en: "I think there isn't enough time."
          },
          ja: '{時|じ}{間|かん}が{足|た}りないと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi thấy dạo này giá cả cao.',
            en: 'I think prices are high these days.'
          },
          ja: '{最|さい}{近|きん}、{物|ぶっ}{価|か}が{高|たか}いと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Xa ga nhưng tôi nghĩ không bất tiện đến thế.',
            en: "It's far from the station, but I think it's not that inconvenient."
          },
          ja: '{駅|えき}から{遠|とお}いですが、そんなに{不|ふ}{便|べん}じゃないと{思|おも}います。'
        }
      ]
    },
    {
      pattern: '「～」／Plain form ＋ と{言|い}います',

      items: [
        {
          prompt: {
            vi: 'Thủ tướng nói tuần sau sẽ đi Mỹ.',
            en: "The prime minister said he's going to the US next week."
          },
          ja: '{首|しゅ}{相|しょう}は{来|らい}{週|しゅう}、アメリカへ{行|い}くと{言|い}いました。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka nói sẽ nghỉ việc ở công ty.',
            en: "Mr. Tanaka said he's going to quit the company."
          },
          ja: '{田|た}{中|なか}さんは{会|かい}{社|しゃ}を{辞|や}めると{言|い}いました。'
        },
        {
          prompt: {
            vi: 'Alex nói: "Anh cẩn thận nhé."',
            en: 'Alex said, "Please be careful."'
          },
          ja: 'アレックスさんは「{気|き}をつけてください」と{言|い}いました。'
        },
        {
          prompt: {
            vi: 'Thầy giáo nói người kia là thiên tài.',
            en: 'The teacher said that person over there is a genius.'
          },
          ja: '{先|せん}{生|せい}はあの{人|ひと}は{天|てん}{才|さい}だと{言|い}いました。'
        },
        {
          prompt: {
            vi: 'Yuki nói sẽ làm thêm.',
            en: "Yuki said she's going to work part-time."
          },
          ja: 'ユキさんはアルバイトをすると{言|い}いました。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ でしょう',
      items: [
        {
          prompt: {
            vi: 'Thứ bảy bạn xem trận đấu đúng không?',
            en: "You're going to watch the match on Saturday, right?"
          },
          ja: '{土|ど}{曜|よう}{日|び}、{試|し}{合|あい}を{見|み}るでしょう？'
        },
        {
          prompt: {
            vi: 'Bạn thích truyện tranh đúng không?',
            en: 'You like manga, right?'
          },
          ja: 'マンガが{好|す}きでしょう？'
        },
        {
          prompt: {
            vi: 'Giờ cao điểm vất vả đúng không?',
            en: 'Rush hour is tough, right?'
          },
          ja: 'ラッシュは{大|たい}{変|へん}でしょう？'
        },
        {
          prompt: {
            vi: 'Ngày mai có lẽ tuyết sẽ rơi.',
            en: 'It will probably snow tomorrow.'
          },
          ja: 'あしたはたぶん{雪|ゆき}が{降|ふ}るでしょう。'
        },
        {
          prompt: {
            vi: 'Anh ấy chắc chắn sẽ đến.',
            en: 'He will surely come. (a guess)'
          },
          ja: '{彼|かれ}はきっと{来|く}るでしょう。'
        },
        {
          prompt: {
            vi: 'Món này ngon đúng không?',
            en: 'This dish is delicious, right?'
          },
          ja: 'この{料|りょう}{理|り}はおいしいでしょう？'
        }
      ]
    },
    {
      pattern: 'N1 で N2 が あります',
      items: [
        {
          prompt: {
            vi: 'Chủ nhật này có lễ hội ở công viên.',
            en: "There's a festival in the park this Sunday."
          },
          ja: '{日|にち}{曜|よう}{日|び}、{公|こう}{園|えん}でお{祭|まつ}りがあります。'
        },
        {
          prompt: {
            vi: 'Ở trường đại học có trận đấu.',
            en: "There's a match at the university."
          },
          ja: '{大|だい}{学|がく}で{試|し}{合|あい}があります。'
        },
        {
          prompt: {
            vi: 'Ngày mai ở trường có bài thi.',
            en: "There's an exam at school tomorrow."
          },
          ja: 'あした{学|がっ}{校|こう}で{試|し}{験|けん}があります。'
        },
        {
          prompt: {
            vi: 'Tuần sau có buổi hòa nhạc ở bảo tàng mỹ thuật.',
            en: "There's a concert at the art museum next week."
          },
          ja: '{来|らい}{週|しゅう}、{美|び}{術|じゅつ}{館|かん}でコンサートがあります。'
        },
        {
          prompt: {
            vi: 'Ở công ty có tiệc.',
            en: "There's a party at the company."
          },
          ja: '{会|かい}{社|しゃ}でパーティーがあります。'
        }
      ]
    },
    {
      pattern: 'N で (situation)',
      items: [
        {
          prompt: {
            vi: 'Tôi đã nêu ý kiến trong cuộc họp.',
            en: 'I gave my opinion at the meeting.'
          },
          ja: '{会|かい}{議|ぎ}で{意|い}{見|けん}を{言|い}いました。'
        },
        {
          prompt: {
            vi: 'Tôi đã chụp ảnh ở lễ hội.',
            en: 'I took photos at the festival.'
          },
          ja: 'お{祭|まつ}りで{写|しゃ}{真|しん}を{撮|と}りました。'
        },
        {
          prompt: {
            vi: 'Tôi đã gặp trưởng phòng ở bữa tiệc.',
            en: 'I met the department manager at the party.'
          },
          ja: 'パーティーで{部|ぶ}{長|ちょう}に{会|あ}いました。'
        },
        {
          prompt: {
            vi: 'Tôi đã hát ở bữa tiệc.',
            en: 'I sang a song at the party.'
          },
          ja: 'パーティーで{歌|うた}を{歌|うた}いました。'
        },
        {
          prompt: {
            vi: 'Không được dùng từ điển trong bài thi.',
            en: 'You must not use a dictionary in the exam.'
          },
          ja: '{試|し}{験|けん}で{辞|じ}{書|しょ}を{使|つか}ってはいけません。'
        }
      ]
    },
    {
      pattern: 'N でも V',
      items: [
        {
          prompt: {
            vi: 'Mình uống cà phê hay gì đó nhé?',
            en: 'Would you like to drink some coffee or something? (inviting)'
          },
          ja: 'コーヒーでも{飲|の}みませんか？'
        },
        {
          prompt: {
            vi: 'Mình ăn cà ri hay gì đó nhé?',
            en: 'Would you like to eat some curry or something? (inviting)'
          },
          ja: 'カレーでも{食|た}べませんか？'
        },
        {
          prompt: {
            vi: 'Mình đi dạo hay làm gì đó nhé?',
            en: 'Would you like to take a walk or something? (inviting)'
          },
          ja: '{散|さん}{歩|ぽ}でもしませんか？'
        },
        {
          prompt: {
            vi: 'Mình nghe nhạc hay làm gì đó nhé?',
            en: 'Would you like to listen to some music or something? (inviting)'
          },
          ja: '{音|おん}{楽|がく}でも{聞|き}きませんか？'
        },
        {
          prompt: {
            vi: 'Tôi muốn xem phim hay gì đó.',
            en: 'I want to see a movie or something.'
          },
          ja: '{映|えい}{画|が}でも{見|み}たいです。'
        }
      ]
    },
    {
      pattern: 'V-ないと',
      items: [
        {
          prompt: {
            vi: 'Tôi phải đi ngủ sớm...',
            en: 'I have to go to bed early... (use ～ないと)'
          },
          ja: '{早|はや}く{寝|ね}ないと……。'
        },
        {
          prompt: {
            vi: 'Tôi phải uống thuốc...',
            en: 'I have to take my medicine... (use ～ないと)'
          },
          ja: '{薬|くすり}を{飲|の}まないと……。'
        },
        {
          prompt: {
            vi: 'Tôi phải viết báo cáo...',
            en: 'I have to write a report... (use ～ないと)'
          },
          ja: 'レポートを{書|か}かないと……。'
        },
        {
          prompt: {
            vi: 'Tôi phải trả sách...',
            en: 'I have to return the book... (use ～ないと)'
          },
          ja: '{本|ほん}を{返|かえ}さないと……。'
        },
        {
          prompt: {
            vi: 'Tôi phải đi rồi...',
            en: 'I have to go now... (use ～ないと)'
          },
          ja: 'もう{行|い}かないと……。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Không còn cách nào khác.',
        en: "There's no other way. / It can't be helped."
      },
      ja: '{仕|し}{方|かた}がありません。'
    },
    {
      prompt: {
        vi: 'Lâu rồi không gặp nhỉ. (hơi trang trọng)',
        en: 'Long time no see. (a little formal)'
      },
      ja: 'しばらくですね。'
    },
    {
      prompt: {
        vi: 'Lâu lắm mới gặp nhỉ. (hay dùng nhất)',
        en: "It's been a long time. (the most common)"
      },
      ja: '{久|ひさ}しぶりですね。'
    },
    {
      prompt: {
        vi: 'Mình uống trà hay gì đó nhé?',
        en: 'Would you like to drink some tea or something? (inviting)'
      },
      ja: 'お{茶|ちゃ}でも{飲|の}みませんか？'
    },
    {
      prompt: {
        vi: 'Tôi phải xem mới được.',
        en: 'I have to watch it. (use ～ないと)'
      },
      ja: '{見|み}ないと。'
    },
    {
      prompt: {
        vi: 'Tôi phải về rồi...',
        en: 'I have to go home now... (use ～ないと)'
      },
      ja: 'もう{帰|かえ}らないと……。'
    },
    {
      prompt: {
        vi: 'tất nhiên',
        en: 'of course'
      },
      ja: 'もちろん'
    }
  ]
};
