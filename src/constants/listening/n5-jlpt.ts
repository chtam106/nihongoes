import type { Bilingual } from '@/i18n/bilingual.ts';
import type { ListeningExercise, ListeningSpeaker } from '@/types/listening.ts';
import { spokenDrill, talkDrill } from './jlpt-drill.ts';

/** Everyday voices of the short talks. */
const SPEAKERS: ListeningSpeaker[] = [
  {
    id: 'f',
    name: '{女|おんな}の {人|ひと}',
    gender: 'female',
    voice: 16
  },
  {
    id: 'm',
    name: '{男|おとこ}の {人|ひと}',
    gender: 'male',
    voice: 52
  },
  {
    id: 'f2',
    name: '{女|おんな}の {人|ひと}',
    gender: 'female',
    voice: 14
  },
  {
    id: 'm2',
    name: '{男|おとこ}の {人|ひと}',
    gender: 'male',
    voice: 13
  }
];

/** The four listening question types of the real N5 paper (もんだい1-4), one exercise each. */
export const N5_LISTENING_JLPT: ListeningExercise<Bilingual>[] = [
  talkDrill(
    'taskListening',
    {
      id: 'jlpt-task',
      title: {
        vi: 'Chọn việc cần làm',
        en: 'Choose what to do'
      },
      intro: {
        vi: 'Nghe câu hỏi trước rồi nghe hội thoại, tìm việc người nói sẽ làm.',
        en: 'You hear the question first, then a talk. Work out what the person does next.'
      },
      instruction: [
        'もんだい{一|いち}では、はじめに しつもんを {聞|き}いて ください。それから {話|はなし}を {聞|き}いて、{一|いち}から {四|よん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        {
          vi: 'Ở phần 1, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4.',
          en: 'In part 1, first listen to the question. Then listen to the talk and choose the best answer from 1 to 4.'
        }
      ],
      speakers: SPEAKERS
    },
    [
      {
        scene: [
          '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Người đàn ông và người phụ nữ đang nói chuyện.',
            en: 'A man and a woman are talking.'
          }
        ],
        question: [
          '{女|おんな}の {人|ひと}は これから {何|なに}を {買|か}いますか。',
          {
            vi: 'Bây giờ người phụ nữ sẽ mua gì?',
            en: 'What is the woman going to buy?'
          }
        ],
        talk: [
          [
            'f2',
            'スーパーへ {行|い}きます。{何|なに}か いりますか。',
            {
              vi: 'Em đi siêu thị đây. Anh có cần gì không?',
              en: 'I am going to the supermarket. Do you need anything?'
            }
          ],
          [
            'm',
            'じゃあ、ぎゅうにゅうを お{願|ねが}いします。',
            {
              vi: 'Vậy mua giúp anh sữa bò.',
              en: 'Then milk, please.'
            }
          ],
          [
            'f2',
            'たまごは ありますか。',
            {
              vi: 'Trứng còn không?',
              en: 'Do we have eggs?'
            }
          ],
          [
            'm',
            'たまごは まだ ありますよ。',
            {
              vi: 'Trứng thì vẫn còn.',
              en: 'We still have eggs.'
            }
          ]
        ],
        choices: ['ぎゅうにゅう', 'たまご', 'ぎゅうにゅうと たまご', 'パン'],
        answer: 0
      },
      {
        scene: [
          '{学|がっ}{校|こう}で {女|おんな}の {学|がく}{生|せい}と {先|せん}{生|せい}が {話|はな}して います。',
          {
            vi: 'Ở trường, học sinh nữ và giáo viên đang nói chuyện.',
            en: 'A student and a teacher are talking at school.'
          }
        ],
        question: [
          '{学|がく}{生|せい}は あした {何|なに}を もって {来|き}ますか。',
          {
            vi: 'Ngày mai học sinh mang gì đến?',
            en: 'What will the student bring tomorrow?'
          }
        ],
        talk: [
          [
            'f2',
            '{先|せん}{生|せい}、あしたは プールですね。タオルは、いりますか。',
            {
              vi: 'Thầy ơi, mai học bơi nhỉ. Có cần khăn tắm không ạ?',
              en: 'Tomorrow is the pool, right? Do I need a towel?'
            }
          ],
          [
            'm',
            'タオルは {学|がっ}{校|こう}に ありますから、だいじょうぶです。ぼうしを もって {来|き}て ください。',
            {
              vi: 'Khăn thì trường có nên không cần đâu. Em mang mũ bơi đến nhé.',
              en: 'There are towels at school, so that is fine. Please bring a swimming cap.'
            }
          ],
          [
            'f2',
            '{飲|の}み{物|もの}も もって {来|き}ますか。',
            {
              vi: 'Em có mang cả đồ uống không ạ?',
              en: 'Do I bring a drink too?'
            }
          ],
          [
            'm',
            'いいえ、{水|みず}は {学|がっ}{校|こう}で {飲|の}む ことが できますよ。',
            {
              vi: 'Không cần, nước thì em uống ở trường được mà.',
              en: 'No, you can drink water at school.'
            }
          ]
        ],
        choices: ['タオル', '{飲|の}み{物|もの}', 'ぼうし', 'タオルと ぼうし'],
        answer: 2
      },
      {
        scene: [
          '{学|がっ}{校|こう}で {先|せん}{生|せい}が {話|はな}して います。',
          {
            vi: 'Ở trường, giáo viên đang nói.',
            en: 'A teacher is talking at school.'
          }
        ],
        question: [
          '{学|がく}{生|せい}は あした {何|なん}{時|じ}に {学|がっ}{校|こう}へ {来|き}ますか。',
          {
            vi: 'Ngày mai học sinh đến trường lúc mấy giờ?',
            en: 'What time will the students come to school tomorrow?'
          }
        ],
        talk: [
          [
            'f2',
            'みなさん、あしたは テストですね。テストは {九|く}{時|じ}{半|はん}に はじまります。',
            {
              vi: 'Các em, ngày mai kiểm tra rồi nhỉ. Bài kiểm tra bắt đầu lúc 9 giờ rưỡi.',
              en: 'Everyone, tomorrow is the test. The test starts at half past nine.'
            }
          ],
          [
            'f2',
            'いつもは {八|はち}{時|じ}{半|はん}に {来|き}ますが、あしたは {九|く}{時|じ}に {来|き}て ください。',
            {
              vi: 'Mọi khi các em đến lúc 8 giờ rưỡi, nhưng ngày mai hãy đến lúc 9 giờ.',
              en: 'You usually come at half past eight, but tomorrow please come at nine.'
            }
          ],
          [
            'f2',
            'テストは {十|じゅう}{時|じ}{半|はん}に おわります。',
            {
              vi: 'Bài kiểm tra kết thúc lúc 10 giờ rưỡi.',
              en: 'The test finishes at half past ten.'
            }
          ]
        ],
        choices: [
          '{八|はち}{時|じ}{半|はん}',
          '{九|く}{時|じ}',
          '{九|く}{時|じ}{半|はん}',
          '{十|じゅう}{時|じ}{半|はん}'
        ],
        choicePictures: [
          {
            kind: 'clock',
            hour: 8,
            minute: 30
          },
          {
            kind: 'clock',
            hour: 9,
            minute: 0
          },
          {
            kind: 'clock',
            hour: 9,
            minute: 30
          },
          {
            kind: 'clock',
            hour: 10,
            minute: 30
          }
        ],
        answer: 1
      },
      {
        scene: [
          'きょうしつで {女|おんな}の {学|がく}{生|せい}と {男|おとこ}の {学|がく}{生|せい}が {話|はな}して います。',
          {
            vi: 'Trong lớp, một học sinh nữ và một học sinh nam đang nói chuyện.',
            en: 'Two students, a girl and a boy, are talking in the classroom.'
          }
        ],
        question: [
          'しゅくだいは {何|なん}ページですか。',
          {
            vi: 'Bài tập về nhà ở trang mấy?',
            en: 'Which page is the homework?'
          }
        ],
        talk: [
          [
            'm2',
            'きょうの しゅくだいは {十|じゅう}{二|に}ページと {十|じゅう}{三|さん}ページですね。',
            {
              vi: 'Bài tập hôm nay là trang 12 và trang 13 nhỉ?',
              en: "Today's homework is pages twelve and thirteen, right?"
            }
          ],
          [
            'f',
            'いいえ、{十|じゅう}{二|に}ページは きょう クラスで しましたよ。',
            {
              vi: 'Không, trang 12 hôm nay mình làm trên lớp rồi mà.',
              en: 'No, we did page twelve in class today.'
            }
          ],
          [
            'm2',
            'あ、そうですね。じゃあ、{十|じゅう}{三|さん}ページだけですか。',
            {
              vi: 'À, đúng rồi. Vậy chỉ trang 13 thôi à?',
              en: 'Oh, that is right. So just page thirteen?'
            }
          ],
          [
            'f',
            'ええ。{十|じゅう}{四|よん}ページは あした クラスで します。',
            {
              vi: 'Ừ. Trang 14 thì mai làm trên lớp.',
              en: 'Yes. We do page fourteen in class tomorrow.'
            }
          ]
        ],
        choices: [
          '{十|じゅう}{二|に}ページ',
          '{十|じゅう}{三|さん}ページ',
          '{十|じゅう}{二|に}ページと {十|じゅう}{三|さん}ページ',
          '{十|じゅう}{四|よん}ページ'
        ],
        answer: 1
      },
      {
        scene: [
          'としょかんで {男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Ở thư viện, người đàn ông và người phụ nữ đang nói chuyện.',
            en: 'A man and a woman are talking at the library.'
          }
        ],
        question: [
          '{男|おとこ}の {人|ひと}は {何|なん}{日|にち}までに {本|ほん}を かえしますか。',
          {
            vi: 'Người đàn ông phải trả sách trước ngày mấy?',
            en: 'By what date will the man return the book?'
          }
        ],
        talk: [
          [
            'm2',
            'この {本|ほん}を かりたいです。{何|なん}{日|にち}までですか。',
            {
              vi: 'Tôi muốn mượn cuốn sách này. Mượn được đến ngày mấy?',
              en: 'I would like to borrow this book. Until what date?'
            }
          ],
          [
            'f',
            '{二|に}{週|しゅう}{間|かん}ですから、{十|じゅう}{八|はち}{日|にち}までです。',
            {
              vi: 'Mượn được hai tuần nên là đến ngày 18.',
              en: 'It is two weeks, so until the 18th.'
            }
          ],
          [
            'm2',
            'うーん、{十|じゅう}{八|はち}{日|にち}から りょこうに {行|い}きます。',
            {
              vi: 'Ừm, từ ngày 18 tôi đi du lịch.',
              en: 'Hmm, I leave on a trip on the 18th.'
            }
          ],
          [
            'f',
            'じゃあ、{十|じゅう}{七|しち}{日|にち}までに お{願|ねが}いします。{十|じゅう}{六|ろく}{日|にち}は {休|やす}みですから、{気|き}を つけて ください。',
            {
              vi: 'Vậy anh trả trước hết ngày 17 nhé. Ngày 16 thư viện nghỉ nên anh lưu ý.',
              en: 'Then by the 17th, please. We are closed on the 16th, so please be careful.'
            }
          ]
        ],
        choices: [
          '{十|じゅう}{四|よっ}{日|か}',
          '{十|じゅう}{六|ろく}{日|にち}',
          '{十|じゅう}{七|しち}{日|にち}',
          '{十|じゅう}{八|はち}{日|にち}'
        ],
        answer: 2
      },
      {
        scene: [
          'うちで {女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Ở nhà, người phụ nữ và người đàn ông đang nói chuyện.',
            en: 'A woman and a man are talking at home.'
          }
        ],
        question: [
          '{男|おとこ}の {人|ひと}は はじめに {何|なに}を しますか。',
          {
            vi: 'Người đàn ông làm gì trước tiên?',
            en: 'What does the man do first?'
          }
        ],
        talk: [
          [
            'f',
            'もうすぐ {友|とも}だちが {来|き}ますね。へやを そうじして ください。',
            {
              vi: 'Bạn bè sắp đến rồi. Anh dọn phòng đi nhé.',
              en: 'Our friends will be here soon. Please clean the room.'
            }
          ],
          [
            'm',
            'はい。{飲|の}み{物|もの}も {買|か}いに {行|い}きましょうか。',
            {
              vi: 'Ừ. Anh đi mua cả đồ uống nhé?',
              en: 'All right. Shall I go and buy drinks too?'
            }
          ],
          [
            'f',
            'ええ、そうじの あとで お{願|ねが}いします。あ、まって。その まえに、まどを あけて ください。',
            {
              vi: 'Vâng, dọn xong thì anh đi giúp em. À khoan. Trước đó anh mở cửa sổ đã.',
              en: 'Yes, after the cleaning, please. Oh, wait. Before that, open the window.'
            }
          ],
          [
            'm',
            'わかりました。まどですね。',
            {
              vi: 'Được rồi. Cửa sổ nhỉ.',
              en: 'All right. The window.'
            }
          ],
          [
            'f',
            'わたしは りょうりを {作|つく}ります。',
            {
              vi: 'Còn em thì nấu ăn.',
              en: 'I will do the cooking.'
            }
          ]
        ],
        choices: [
          'へやを そうじします。',
          '{飲|の}み{物|もの}を {買|か}います。',
          'まどを あけます。',
          'りょうりを {作|つく}ります。'
        ],
        answer: 2
      },
      {
        scene: [
          'バスのりばで {女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Ở bến xe buýt, người phụ nữ và người đàn ông đang nói chuyện.',
            en: 'A woman and a man are talking at a bus stop.'
          }
        ],
        question: [
          '{女|おんな}の {人|ひと}は {何|なん}ばんの バスに {乗|の}りますか。',
          {
            vi: 'Người phụ nữ lên xe buýt số mấy?',
            en: 'Which bus does the woman take?'
          }
        ],
        talk: [
          [
            'f2',
            'すみません、この {六|ろく}ばんの バスは みどり{大|だい}{学|がく}へ {行|い}きますか。',
            {
              vi: 'Xin lỗi, xe buýt số 6 này có đi Đại học Midori không ạ?',
              en: 'Excuse me, does this number 6 bus go to Midori University?'
            }
          ],
          [
            'm2',
            'いいえ、{六|ろく}ばんは {駅|えき}へ {行|い}きます。{大|だい}{学|がく}は {三|さん}ばんですよ。……あ、すみません、{三|さん}ばんは くうこうでした。{大|だい}{学|がく}は {九|きゅう}ばんです。',
            {
              vi: 'Không, số 6 đi nhà ga. Đại học thì số 3. ... À, xin lỗi, số 3 đi sân bay. Đại học là số 9.',
              en: 'No, number 6 goes to the station. The university is number 3. ... Oh, sorry, number 3 was the airport. The university is number 9.'
            }
          ],
          [
            'f2',
            '{九|きゅう}ばんですね。',
            {
              vi: 'Số 9 phải không ạ?',
              en: 'Number 9, right.'
            }
          ],
          [
            'm2',
            'ええ。{七|なな}ばんも {大|だい}{学|がく}の {近|ちか}くへ {行|い}きますが、バスを おりてから {大|だい}{学|がく}まで {十|じゅう}{五|ご}{分|ふん} {歩|ある}きますよ。',
            {
              vi: 'Vâng. Số 7 cũng đi đến gần trường đại học, nhưng xuống xe rồi phải đi bộ 15 phút nữa mới tới trường đấy.',
              en: 'Yes. Number 7 also goes near the university, but after you get off you walk fifteen minutes to the university.'
            }
          ],
          [
            'f2',
            'そうですか。じゃあ、{九|きゅう}ばんを {待|ま}ちます。ありがとうございました。',
            {
              vi: 'Vậy à. Thế thì tôi đợi xe số 9. Cảm ơn anh.',
              en: 'I see. Then I will wait for number 9. Thank you very much.'
            }
          ]
        ],
        choices: ['{三|さん}ばん', '{六|ろく}ばん', '{七|なな}ばん', '{九|きゅう}ばん'],
        choicePictures: [
          {
            kind: 'bus',
            number: 3
          },
          {
            kind: 'bus',
            number: 6
          },
          {
            kind: 'bus',
            number: 7
          },
          {
            kind: 'bus',
            number: 9
          }
        ],
        answer: 3
      },
      {
        scene: [
          '{会|かい}{社|しゃ}で {男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Ở công ty, người đàn ông và người phụ nữ đang nói chuyện.',
            en: 'A man and a woman are talking at the office.'
          }
        ],
        question: [
          '{女|おんな}の {人|ひと}は コピーを {何|なん}まい しますか。',
          {
            vi: 'Người phụ nữ photocopy mấy tờ?',
            en: 'How many copies does the woman make?'
          }
        ],
        talk: [
          [
            'm',
            '{山|やま}{田|だ}さん、この {紙|かみ}を コピーして ください。あしたの かいぎは {八|はち}{人|にん}です。',
            {
              vi: 'Cô Yamada photocopy giúp tôi tờ giấy này nhé. Cuộc họp ngày mai có 8 người.',
              en: "Ms. Yamada, please copy this sheet. Tomorrow's meeting has eight people."
            }
          ],
          [
            'f',
            'はい。{十|じゅう}まい コピーしましょうか。',
            {
              vi: 'Vâng. Tôi photocopy 10 tờ nhé?',
              en: 'Yes. Shall I make ten copies?'
            }
          ],
          [
            'm',
            'いいえ、{八|はち}まいで いいです。あ、{田|た}{中|なか}さんと {小|お}{川|がわ}さんは あした {休|やす}みですから、{六|ろく}まいですね。',
            {
              vi: 'Không, 8 tờ là được. À, anh Tanaka và anh Ogawa ngày mai nghỉ, nên là 6 tờ nhỉ.',
              en: 'No, eight is fine. Oh, Mr. Tanaka and Mr. Ogawa are off tomorrow, so six copies.'
            }
          ],
          [
            'f',
            'わかりました。あのう、わたしも かいぎに {行|い}きますが、わたしのも いりますか。',
            {
              vi: 'Tôi hiểu rồi. À, tôi cũng đi họp, có cần cả bản của tôi không ạ?',
              en: 'All right. Um, I am going to the meeting too. Do I need one for myself as well?'
            }
          ],
          [
            'm',
            'ああ、そうでしたね。{山|やま}{田|だ}さんのも お{願|ねが}いします。',
            {
              vi: 'À, đúng rồi nhỉ. Cô làm cả bản của mình nữa nhé.',
              en: 'Oh, that is right. Please make one for yourself too.'
            }
          ],
          [
            'f',
            'はい、わかりました。',
            {
              vi: 'Vâng, tôi hiểu rồi.',
              en: 'Yes, understood.'
            }
          ]
        ],
        choices: ['{六|ろく}まい', '{七|なな}まい', '{八|はち}まい', '{十|じゅう}まい'],
        answer: 1
      }
    ]
  ),
  talkDrill(
    'pointListening',
    {
      id: 'jlpt-point',
      title: {
        vi: 'Nghe bắt ý chính',
        en: 'Listen for the key point'
      },
      intro: {
        vi: 'Sau câu hỏi có 10 giây để đọc lựa chọn, rồi nghe hội thoại để bắt đúng ý được hỏi.',
        en: 'After the question you have ten seconds to read the choices, then listen for that one point.'
      },
      instruction: [
        'もんだい{二|に}では、はじめに しつもんを {聞|き}いて ください。それから {話|はなし}を {聞|き}いて、{一|いち}から {四|よん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        {
          vi: 'Ở phần 2, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4.',
          en: 'In part 2, first listen to the question. Then listen to the talk and choose the best answer from 1 to 4.'
        }
      ],
      speakers: SPEAKERS
    },
    [
      {
        scene: [
          '{女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Người phụ nữ và người đàn ông đang nói chuyện.',
            en: 'A woman and a man are talking.'
          }
        ],
        question: [
          '{男|おとこ}の {人|ひと}は {何|なん}で {会|かい}{社|しゃ}へ {行|い}きますか。',
          {
            vi: 'Người đàn ông đi làm bằng gì?',
            en: 'How does the man go to work?'
          }
        ],
        talk: [
          [
            'f',
            '{毎|まい}{朝|あさ} バスで {会|かい}{社|しゃ}へ {行|い}きますか。',
            {
              vi: 'Sáng nào anh cũng đi làm bằng xe buýt à?',
              en: 'Do you go to work by bus every morning?'
            }
          ],
          [
            'm2',
            'いいえ、まえは バスでしたが、{今|いま}は じてんしゃです。',
            {
              vi: 'Không, trước đây là xe buýt, còn bây giờ tôi đi xe đạp.',
              en: 'No, it used to be the bus, but now it is by bicycle.'
            }
          ],
          [
            'f',
            'へえ、いいですね。',
            {
              vi: 'Ồ, hay nhỉ.',
              en: 'Oh, that is nice.'
            }
          ]
        ],
        choices: ['{電|でん}{車|しゃ}', 'バス', 'じてんしゃ', '{車|くるま}'],
        answer: 2
      },
      {
        scene: [
          '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Người đàn ông và người phụ nữ đang nói chuyện.',
            en: 'A man and a woman are talking.'
          }
        ],
        question: [
          '{女|おんな}の {人|ひと}は どうして {新|あたら}しい アパートが {好|す}きですか。',
          {
            vi: 'Vì sao người phụ nữ thích căn hộ mới?',
            en: 'Why does the woman like her new apartment?'
          }
        ],
        talk: [
          [
            'm',
            '{新|あたら}しい アパートは どうですか。{駅|えき}から {近|ちか}いですか。',
            {
              vi: 'Căn hộ mới thế nào? Có gần ga không?',
              en: 'How is your new apartment? Is it near the station?'
            }
          ],
          [
            'f',
            'いいえ、ちょっと {遠|とお}いです。{歩|ある}いて {二|に}{十|じゅっ}{分|ぷん} かかります。',
            {
              vi: 'Không, hơi xa. Đi bộ mất 20 phút.',
              en: 'No, it is a bit far. It takes twenty minutes on foot.'
            }
          ],
          [
            'm',
            'そうですか。じゃあ、{安|やす}いですか。',
            {
              vi: 'Vậy à. Thế có rẻ không?',
              en: 'I see. So is it cheap?'
            }
          ],
          [
            'f',
            'いいえ、{安|やす}く ないです。へやも {小|ちい}さいです。でも、とても しずかですから、{好|す}きです。',
            {
              vi: 'Không, không rẻ đâu. Phòng cũng nhỏ. Nhưng rất yên tĩnh nên tôi thích.',
              en: 'No, it is not cheap, and the room is small. But it is very quiet, so I like it.'
            }
          ]
        ],
        choices: [
          '{駅|えき}から {近|ちか}いから',
          '{安|やす}いから',
          'へやが {大|おお}きいから',
          'しずかだから'
        ],
        answer: 3
      },
      {
        scene: [
          '{女|おんな}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Người phụ nữ đang nói.',
            en: 'A woman is talking.'
          }
        ],
        question: [
          '{女|おんな}の {人|ひと}は きのうの よる {何|なに}を {食|た}べましたか。',
          {
            vi: 'Tối qua người phụ nữ ăn gì?',
            en: 'What did the woman eat last night?'
          }
        ],
        talk: [
          [
            'f2',
            'きのうの よるは、{友|とも}だちと すしを {食|た}べに {行|い}きました。',
            {
              vi: 'Tối qua tôi đi ăn sushi với một người bạn.',
              en: 'Last night I went out with a friend to eat sushi.'
            }
          ],
          [
            'f2',
            'でも、{店|みせ}は {休|やす}みでした。',
            {
              vi: 'Nhưng quán lại nghỉ.',
              en: 'But the restaurant was closed.'
            }
          ],
          [
            'f2',
            'となりの ラーメンやは {人|ひと}が とても {多|おお}かったです。',
            {
              vi: 'Quán ramen bên cạnh thì đông khách quá.',
              en: 'The ramen shop next door was very crowded.'
            }
          ],
          [
            'f2',
            'それで、うちへ {帰|かえ}って、カレーを {作|つく}って {食|た}べました。おいしかったですよ。',
            {
              vi: 'Thế là chúng tôi về nhà nấu cà ri ăn. Ngon lắm.',
              en: 'So we went home, made curry and ate it. It was good!'
            }
          ]
        ],
        choices: ['すし', 'ラーメン', 'カレー', '{何|なに}も {食|た}べませんでした。'],
        answer: 2
      },
      {
        scene: [
          '{女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Người phụ nữ và người đàn ông đang nói chuyện.',
            en: 'A woman and a man are talking.'
          }
        ],
        question: [
          '{男|おとこ}の {人|ひと}の しごとの {休|やす}みは いつですか。',
          {
            vi: 'Người đàn ông được nghỉ làm khi nào?',
            en: 'When does the man have his days off work?'
          }
        ],
        talk: [
          [
            'f',
            '{土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}は {休|やす}みですか。',
            {
              vi: 'Thứ bảy và chủ nhật anh được nghỉ à?',
              en: 'Are you off on Saturdays and Sundays?'
            }
          ],
          [
            'm2',
            'いいえ、わたしは レストランで はたらいて いますから、{土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}は いちばん いそがしいです。',
            {
              vi: 'Không, tôi làm ở nhà hàng nên thứ bảy và chủ nhật là bận nhất.',
              en: 'No, I work at a restaurant, so Saturdays and Sundays are the busiest.'
            }
          ],
          [
            'f',
            'じゃあ、{休|やす}みは いつですか。{月|げつ}{曜|よう}{日|び}ですか。',
            {
              vi: 'Vậy anh nghỉ khi nào? Thứ hai à?',
              en: 'Then when are you off? Monday?'
            }
          ],
          [
            'm2',
            '{月|げつ}{曜|よう}{日|び}は はたらきます。{火|か}{曜|よう}{日|び}と {水|すい}{曜|よう}{日|び}が {休|やす}みです。',
            {
              vi: 'Thứ hai tôi đi làm. Tôi nghỉ thứ ba và thứ tư.',
              en: 'I work on Mondays. I am off on Tuesdays and Wednesdays.'
            }
          ]
        ],
        choices: [
          '{土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}',
          '{月|げつ}{曜|よう}{日|び}',
          '{火|か}{曜|よう}{日|び}と {水|すい}{曜|よう}{日|び}',
          '{月|げつ}{曜|よう}{日|び}と {火|か}{曜|よう}{日|び}'
        ],
        answer: 2
      },
      {
        scene: [
          '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が しゃしんを {見|み}て います。',
          {
            vi: 'Người đàn ông và người phụ nữ đang xem ảnh.',
            en: 'A man and a woman are looking at a photo.'
          }
        ],
        question: [
          '{女|おんな}の {人|ひと}の おにいさんは どの {人|ひと}ですか。',
          {
            vi: 'Anh trai của người phụ nữ là người nào?',
            en: "Which person is the woman's older brother?"
          }
        ],
        talk: [
          [
            'm',
            'これ、かぞくの しゃしんですか。この めがねの {人|ひと}は おにいさんですか。',
            {
              vi: 'Đây là ảnh gia đình à? Người đeo kính này là anh trai cô à?',
              en: 'Is this a photo of your family? Is this person with glasses your older brother?'
            }
          ],
          [
            'f2',
            'いいえ、それは おとうとです。',
            {
              vi: 'Không, đó là em trai tôi.',
              en: 'No, that is my younger brother.'
            }
          ],
          [
            'm',
            'えっ、おとうとさん？{背|せ}が {高|たか}いですね。',
            {
              vi: 'Ồ, em trai à? Cao nhỉ.',
              en: 'Oh, your younger brother? He is tall.'
            }
          ],
          [
            'f2',
            'ええ。あには こちらの、ぼうしの {人|ひと}です。となりで すわって いるのは {父|ちち}です。',
            {
              vi: 'Vâng. Anh trai tôi là người đội mũ ở bên này. Người ngồi bên cạnh là bố tôi.',
              en: 'Yes. My older brother is this one, with the hat. The one sitting next to him is my father.'
            }
          ]
        ],
        choices: [
          'めがねの {人|ひと}',
          'ぼうしの {人|ひと}',
          '{背|せ}が {高|たか}い {人|ひと}',
          'すわって いる {人|ひと}'
        ],
        answer: 1
      },
      {
        scene: [
          '{店|みせ}で {女|おんな}の {人|ひと}と {店|みせ}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Trong cửa hàng, người phụ nữ và nhân viên đang nói chuyện.',
            en: 'A woman and a shop assistant are talking in a shop.'
          }
        ],
        question: [
          '{女|おんな}の {人|ひと}は どの かばんを {買|か}いますか。',
          {
            vi: 'Người phụ nữ mua chiếc túi nào?',
            en: 'Which bag does the woman buy?'
          }
        ],
        talk: [
          [
            'f',
            'すみません、その {赤|あか}い かばんを {見|み}せて ください。',
            {
              vi: 'Xin lỗi, cho tôi xem cái túi màu đỏ kia.',
              en: 'Excuse me, please show me that red bag.'
            }
          ],
          [
            'm2',
            'はい、どうぞ。{大|おお}きいのと {小|ちい}さいのが あります。',
            {
              vi: 'Vâng, mời chị. Có cái lớn và cái nhỏ ạ.',
              en: 'Here you are. There is a large one and a small one.'
            }
          ],
          [
            'f',
            '{大|おお}きいのが いいですね。でも、{赤|あか}は ちょっと……。{黒|くろ}いのは ありますか。',
            {
              vi: 'Tôi thích cái lớn. Nhưng màu đỏ thì hơi... Có màu đen không?',
              en: 'I like the large one. But red is a bit... Do you have it in black?'
            }
          ],
          [
            'm2',
            '{黒|くろ}いのは {小|ちい}さいのだけです。',
            {
              vi: 'Màu đen thì chỉ còn cái nhỏ thôi ạ.',
              en: 'In black we only have the small one.'
            }
          ],
          [
            'f',
            'うーん、{小|ちい}さいのは つかいませんから、じゃあ、{赤|あか}いのを ください。',
            {
              vi: 'Ừm, cái nhỏ thì tôi không dùng, vậy cho tôi cái màu đỏ.',
              en: 'Hmm, I would not use a small one, so I will take the red one.'
            }
          ]
        ],
        choices: [
          '{赤|あか}くて {大|おお}きい かばん',
          '{赤|あか}くて {小|ちい}さい かばん',
          '{黒|くろ}くて {大|おお}きい かばん',
          '{黒|くろ}くて {小|ちい}さい かばん'
        ],
        answer: 0
      },
      {
        scene: [
          '{女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          {
            vi: 'Người phụ nữ và người đàn ông đang nói chuyện.',
            en: 'A woman and a man are talking.'
          }
        ],
        question: [
          '{男|おとこ}の {人|ひと}は どんな スポーツを しますか。',
          {
            vi: 'Người đàn ông chơi môn thể thao nào?',
            en: 'What sport does the man play?'
          }
        ],
        talk: [
          [
            'f',
            'スポーツが {好|す}きですか。',
            {
              vi: 'Anh có thích thể thao không?',
              en: 'Do you like sports?'
            }
          ],
          [
            'm2',
            'ええ、{好|す}きです。テレビで サッカーと やきゅうを よく {見|み}ます。',
            {
              vi: 'Có, tôi thích. Tôi hay xem bóng đá và bóng chày trên tivi.',
              en: 'Yes, I do. I often watch soccer and baseball on TV.'
            }
          ],
          [
            'f',
            'じゃあ、サッカーを しますか。',
            {
              vi: 'Vậy anh có chơi bóng đá không?',
              en: 'So do you play soccer?'
            }
          ],
          [
            'm2',
            'いいえ、サッカーは {見|み}ますが、しません。でも、{日|にち}{曜|よう}{日|び}は いつも {友|とも}だちと テニスを します。',
            {
              vi: 'Không, bóng đá thì tôi chỉ xem chứ không chơi. Nhưng chủ nhật nào tôi cũng chơi quần vợt với bạn bè.',
              en: 'No, I watch soccer, but I do not play it. But on Sundays I always play tennis with friends.'
            }
          ],
          [
            'f',
            'いいですね。わたしは {日|にち}{曜|よう}{日|び}に プールで およぎます。',
            {
              vi: 'Hay nhỉ. Còn tôi thì chủ nhật đi bơi ở bể bơi.',
              en: 'That is nice. On Sundays I swim at the pool.'
            }
          ],
          [
            'm2',
            'プールですか。それも いいですね。',
            {
              vi: 'Bể bơi à. Thế cũng hay nhỉ.',
              en: 'The pool? That is nice too.'
            }
          ]
        ],
        choices: [
          'やきゅうを します。',
          'テニスを します。',
          'サッカーを します。',
          'およぎます。'
        ],
        answer: 1
      }
    ]
  ),
  spokenDrill(
    'utteranceListening',
    {
      id: 'jlpt-utterance',
      title: {
        vi: 'Chọn câu nên nói',
        en: 'Choose what to say'
      },
      intro: {
        vi: 'Đọc tình huống rồi chọn câu nên nói. Ba lựa chọn chỉ được đọc, không in.',
        en: 'Read the situation and pick what to say. The three choices are only spoken.'
      },
      instruction: [
        'もんだい{三|さん}では、ばめんの せつめいを {読|よ}みながら しつもんを {聞|き}いて ください。{一|いち}から {三|さん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        {
          vi: 'Ở phần 3, hãy vừa đọc phần mô tả tình huống vừa nghe câu hỏi. Chọn một đáp án đúng nhất từ 1 đến 3.',
          en: 'In part 3, listen to the question while reading the situation. Choose the best answer from 1 to 3.'
        }
      ],
      speakers: SPEAKERS
    },
    [
      {
        situation: [
          '{友|とも}だちに プレゼントを もらいました。',
          {
            vi: 'Bạn được một người bạn tặng quà.',
            en: 'A friend gave you a present.'
          }
        ],
        replyBy: 'f',
        choices: [
          [
            'どういたしまして。',
            {
              vi: 'Không có gì.',
              en: 'You are welcome.'
            }
          ],
          [
            'ありがとうございます。',
            {
              vi: 'Cảm ơn bạn.',
              en: 'Thank you.'
            }
          ],
          [
            'ごめんなさい。',
            {
              vi: 'Xin lỗi bạn.',
              en: 'I am sorry.'
            }
          ]
        ],
        answer: 1
      },
      {
        situation: [
          '{友|とも}だちの うちに {入|はい}ります。',
          {
            vi: 'Bạn bước vào nhà một người bạn.',
            en: "You are going into a friend's home."
          }
        ],
        replyBy: 'm',
        choices: [
          [
            'いらっしゃいませ。',
            {
              vi: 'Xin mời quý khách.',
              en: 'Welcome. (a shop to a customer)'
            }
          ],
          [
            'おじゃまします。',
            {
              vi: 'Tôi xin phép vào nhà.',
              en: 'Excuse me for disturbing you.'
            }
          ],
          [
            'おまたせしました。',
            {
              vi: 'Xin lỗi đã để bạn đợi.',
              en: 'Sorry to keep you waiting.'
            }
          ]
        ],
        answer: 1
      },
      {
        situation: [
          '{電|でん}{車|しゃ}で、おばあさんが {立|た}って います。',
          {
            vi: 'Trên tàu điện, có một bà cụ đang đứng.',
            en: 'An old woman is standing on the train.'
          }
        ],
        replyBy: 'f2',
        choices: [
          [
            'どうぞ、すわって ください。',
            {
              vi: 'Mời bà ngồi ạ.',
              en: 'Please, have a seat.'
            }
          ],
          [
            'すわっても いいですか。',
            {
              vi: 'Tôi ngồi được không ạ?',
              en: 'May I sit down?'
            }
          ],
          [
            'すわらないで ください。',
            {
              vi: 'Xin đừng ngồi ạ.',
              en: 'Please do not sit down.'
            }
          ]
        ],
        answer: 0
      },
      {
        situation: [
          '{道|みち}が わかりません。{駅|えき}へ {行|い}きたいです。',
          {
            vi: 'Bạn không biết đường. Bạn muốn đến nhà ga.',
            en: 'You are lost. You want to go to the station.'
          }
        ],
        replyBy: 'm2',
        choices: [
          [
            '{駅|えき}は {何|なん}{時|じ}ですか。',
            {
              vi: 'Nhà ga là mấy giờ ạ?',
              en: 'What time is the station?'
            }
          ],
          [
            '{駅|えき}へ {行|い}きましたか。',
            {
              vi: 'Anh đã đến nhà ga chưa?',
              en: 'Did you go to the station?'
            }
          ],
          [
            'すみません、{駅|えき}は どこですか。',
            {
              vi: 'Xin lỗi, nhà ga ở đâu ạ?',
              en: 'Excuse me, where is the station?'
            }
          ]
        ],
        answer: 2
      },
      {
        situation: [
          '{先|せん}{生|せい}の {話|はなし}が よく わかりませんでした。',
          {
            vi: 'Bạn không hiểu rõ điều giáo viên vừa nói.',
            en: 'You did not quite understand what the teacher said.'
          }
        ],
        replyBy: 'f',
        choices: [
          [
            'もう いちど {言|い}いましょうか。',
            {
              vi: 'Em nói lại một lần nữa nhé?',
              en: 'Shall I say it once more?'
            }
          ],
          [
            'もう いちど お{願|ねが}いします。',
            {
              vi: 'Xin cô nói lại một lần nữa ạ.',
              en: 'Once more, please.'
            }
          ],
          [
            'もう いちど {聞|き}いて ください。',
            {
              vi: 'Xin cô nghe lại một lần nữa.',
              en: 'Please listen once more.'
            }
          ]
        ],
        answer: 1
      },
      {
        situation: [
          'しごとが おわりました。{先|さき}に うちへ {帰|かえ}ります。',
          {
            vi: 'Bạn đã xong việc và về nhà trước mọi người.',
            en: 'Your work is done. You are going home before the others.'
          }
        ],
        replyBy: 'm',
        choices: [
          [
            'お{先|さき}に しつれいします。',
            {
              vi: 'Tôi xin phép về trước ạ.',
              en: 'Excuse me for leaving before you.'
            }
          ],
          [
            'いって らっしゃい。',
            {
              vi: 'Anh đi nhé.',
              en: 'Have a good day. (to someone leaving)'
            }
          ],
          [
            'おだいじに。',
            {
              vi: 'Chúc mau khỏe.',
              en: 'Get well soon.'
            }
          ]
        ],
        answer: 0
      }
    ]
  ),
  spokenDrill(
    'quickResponse',
    {
      id: 'jlpt-response',
      title: {
        vi: 'Đáp lại nhanh',
        en: 'Quick response'
      },
      intro: {
        vi: 'Nghe một câu ngắn rồi chọn câu đáp lại phù hợp. Không có gì in trên đề.',
        en: 'You hear one short remark and pick the reply that fits. Nothing is printed.'
      },
      instruction: [
        'もんだい{四|よん}は、えなどが ありません。{文|ぶん}を {聞|き}いて、{一|いち}から {三|さん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        {
          vi: 'Phần 4 không có tranh. Hãy nghe câu nói và chọn một đáp án đúng nhất từ 1 đến 3.',
          en: 'Part 4 has no pictures. Listen to the sentence and choose the best answer from 1 to 3.'
        }
      ],
      speakers: SPEAKERS
    },
    [
      {
        remark: [
          'm',
          'おなまえは {何|なん}ですか。',
          {
            vi: 'Tên cô là gì?',
            en: 'What is your name?'
          }
        ],
        replyBy: 'f',
        choices: [
          [
            '{学|がく}{生|せい}です。',
            {
              vi: 'Tôi là sinh viên.',
              en: 'I am a student.'
            }
          ],
          [
            '{二|に}{十|じゅっ}さいです。',
            {
              vi: 'Tôi 20 tuổi.',
              en: 'I am twenty years old.'
            }
          ],
          [
            'マリアです。',
            {
              vi: 'Tôi là Maria.',
              en: 'I am Maria.'
            }
          ]
        ],
        answer: 2
      },
      {
        remark: [
          'f',
          'だれと えいがを {見|み}ましたか。',
          {
            vi: 'Anh đã xem phim với ai?',
            en: 'Who did you watch the movie with?'
          }
        ],
        replyBy: 'm',
        choices: [
          [
            'えいがかんで {見|み}ました。',
            {
              vi: 'Tôi xem ở rạp.',
              en: 'I watched it at the cinema.'
            }
          ],
          [
            'いもうとと {見|み}ました。',
            {
              vi: 'Tôi xem với em gái.',
              en: 'I watched it with my younger sister.'
            }
          ],
          [
            'きのう {見|み}ました。',
            {
              vi: 'Tôi xem hôm qua.',
              en: 'I watched it yesterday.'
            }
          ]
        ],
        answer: 1
      },
      {
        remark: [
          'f2',
          'ちょっと あついですね。まどを あけましょうか。',
          {
            vi: 'Hơi nóng nhỉ. Để tôi mở cửa sổ nhé?',
            en: 'It is a bit hot. Shall I open the window?'
          }
        ],
        replyBy: 'm2',
        choices: [
          [
            'ええ、お{願|ねが}いします。',
            {
              vi: 'Vâng, nhờ chị.',
              en: 'Yes, please.'
            }
          ],
          [
            'いいえ、まどじゃ ありません。',
            {
              vi: 'Không, không phải cửa sổ.',
              en: 'No, it is not a window.'
            }
          ],
          [
            'はい、あつく ないです。',
            {
              vi: 'Vâng, không nóng.',
              en: 'Yes, it is not hot.'
            }
          ]
        ],
        answer: 0
      },
      {
        remark: [
          'f2',
          'この かさは あなたのですか。',
          {
            vi: 'Cái ô này là của anh à?',
            en: 'Is this umbrella yours?'
          }
        ],
        replyBy: 'm2',
        choices: [
          [
            'はい、かさです。',
            {
              vi: 'Vâng, đó là cái ô.',
              en: 'Yes, it is an umbrella.'
            }
          ],
          [
            'いいえ、{雨|あめ}じゃ ありません。',
            {
              vi: 'Không, không phải mưa.',
              en: 'No, it is not rain.'
            }
          ],
          [
            'いいえ、{田|た}{中|なか}さんのです。',
            {
              vi: 'Không, của anh Tanaka.',
              en: "No, it is Mr. Tanaka's."
            }
          ]
        ],
        answer: 2
      },
      {
        remark: [
          'm',
          'ここで しゃしんを とっても いいですか。',
          {
            vi: 'Tôi chụp ảnh ở đây được không ạ?',
            en: 'May I take photos here?'
          }
        ],
        replyBy: 'f',
        choices: [
          [
            'はい、とりました。',
            {
              vi: 'Vâng, tôi chụp rồi.',
              en: 'Yes, I took some.'
            }
          ],
          [
            'すみません、ここでは ちょっと……。',
            {
              vi: 'Xin lỗi, ở đây thì hơi...',
              en: 'Sorry, not here, I am afraid...'
            }
          ],
          [
            'いいえ、いい しゃしんです。',
            {
              vi: 'Không, ảnh đẹp đấy.',
              en: 'No, it is a good photo.'
            }
          ]
        ],
        answer: 1
      },
      {
        remark: [
          'f',
          'お{国|くに}は どちらですか。',
          {
            vi: 'Anh là người nước nào?',
            en: 'Which country are you from?'
          }
        ],
        replyBy: 'm2',
        choices: [
          [
            'あちらです。',
            {
              vi: 'Ở đằng kia ạ.',
              en: 'It is over there.'
            }
          ],
          [
            '{来|らい}{月|げつ} {帰|かえ}ります。',
            {
              vi: 'Tháng sau tôi về.',
              en: 'I go home next month.'
            }
          ],
          [
            'ベトナムです。',
            {
              vi: 'Việt Nam ạ.',
              en: 'Vietnam.'
            }
          ]
        ],
        answer: 2
      },
      {
        remark: [
          'f',
          '{日|に}{本|ほん}{語|ご}の テストは むずかしかったですか。',
          {
            vi: 'Bài kiểm tra tiếng Nhật có khó không?',
            en: 'Was the Japanese test difficult?'
          }
        ],
        replyBy: 'm',
        choices: [
          [
            'いいえ、かんたんでした。',
            {
              vi: 'Không, dễ thôi.',
              en: 'No, it was easy.'
            }
          ],
          [
            'いいえ、{日|に}{本|ほん}{語|ご}じゃ ありません。',
            {
              vi: 'Không, không phải tiếng Nhật.',
              en: 'No, it is not Japanese.'
            }
          ],
          [
            'はい、テストを します。',
            {
              vi: 'Vâng, tôi sẽ làm bài kiểm tra.',
              en: 'Yes, I will take a test.'
            }
          ]
        ],
        answer: 0
      }
    ]
  )
];
