import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson33SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Imperative / Prohibitive',
      items: [
        {
          prompt: {
            vi: 'Động đất! Chạy mau!',
            en: 'Earthquake! Run away, quick!'
          },
          ja: '{地|じ}{震|しん}だ！{早|はや}く{逃|に}げろ！'
        },
        {
          prompt: {
            vi: 'Đừng làm ồn trong thư viện! (bố mắng con)',
            en: "Don't make noise in the library! (a father scolding his child)"
          },
          ja: '{図|と}{書|しょ}{館|かん}で{騒|さわ}ぐな！'
        },
        {
          prompt: {
            vi: 'Cố lên! Chạy nhanh nữa lên!',
            en: 'You can do it! Run faster!'
          },
          ja: '{頑|がん}{張|ば}れ！もっと{速|はや}く{走|はし}れ！'
        },
        {
          prompt: {
            vi: 'Nguy hiểm! Dừng lại!',
            en: 'Watch out! Stop!'
          },
          ja: '{危|あぶ}ない！{止|と}まれ！'
        },
        {
          prompt: {
            vi: 'Đừng bỏ cuộc! Cố lên nữa đi!',
            en: "Don't give up! Try harder!"
          },
          ja: 'あきらめるな！もっと{頑|がん}{張|ば}れ！'
        }
      ]
    },
    {
      pattern: 'V-ます なさい',
      items: [
        {
          prompt: {
            vi: 'Khi qua đường, con chú ý xe cộ nhé.',
            en: 'When you cross the road, watch out for cars. (a parent to a child)'
          },
          ja: '{道|みち}を{渡|わた}るときは、{車|くるま}に{注|ちゅう}{意|い}しなさい。'
        },
        {
          prompt: {
            vi: 'Giờ học sắp bắt đầu rồi. Các em mau về chỗ đi.',
            en: 'Class is about to start. Hurry back to your seats. (a teacher to students)'
          },
          ja: 'もうすぐ{授|じゅ}{業|ぎょう}が{始|はじ}まりますよ。{早|はや}く{席|せき}に{戻|もど}りなさい。'
        },
        {
          prompt: {
            vi: '10 giờ rồi đấy. Con mau đi ngủ đi.',
            en: "It's already ten o'clock. Hurry up and go to bed. (a parent to a child)"
          },
          ja: 'もう{１０|じゅう}{時|じ}ですよ。{早|はや}く{寝|ね}なさい。'
        },
        {
          prompt: {
            vi: 'Trước khi đi chơi, con làm bài tập đi.',
            en: 'Do your homework before you go out to play. (a parent to a child)'
          },
          ja: '{遊|あそ}びに{行|い}く{前|まえ}に、{宿|しゅく}{題|だい}をしなさい。'
        },
        {
          prompt: {
            vi: 'Con chào thầy đi.',
            en: 'Greet your teacher. (a parent to a child)'
          },
          ja: '{先|せん}{生|せい}にあいさつをしなさい。'
        }
      ]
    },
    {
      pattern: '～と {書|か}いて あります / ～と {読|よ}みます',
      items: [
        {
          prompt: {
            vi: 'Ở lối vào có ghi "立入禁止".',
            en: 'It says "立入禁止" at the entrance.'
          },
          ja: '{入|いり}{口|ぐち}に「{立|たち}{入|いり}{禁|きん}{止|し}」と{書|か}いてあります。'
        },
        {
          prompt: {
            vi: 'Chữ "出口" đọc là "でぐち".',
            en: '"出口" is read "でぐち".'
          },
          ja: '「{出|で}{口|ぐち}」は「でぐち」と{読|よ}みます。'
        },
        {
          prompt: {
            vi: 'Ở cái máy này có ghi "使用禁止".',
            en: 'It says "使用禁止" on this machine.'
          },
          ja: 'この{機|き}{械|かい}に「{使|し}{用|よう}{禁|きん}{止|し}」と{書|か}いてあります。'
        },
        {
          prompt: {
            vi: 'Ở đằng kia có ghi "非常口".',
            en: 'It says "非常口" over there.'
          },
          ja: 'あそこに「{非|ひ}{常|じょう}{口|ぐち}」と{書|か}いてあります。'
        },
        {
          prompt: {
            vi: 'Chữ Hán này đọc là gì?',
            en: 'How do you read this kanji?'
          },
          ja: 'この{漢|かん}{字|じ}は{何|なん}と{読|よ}みますか？'
        }
      ]
    },
    {
      pattern: 'X は Y という {意|い}{味|み}です',
      items: [
        {
          prompt: {
            vi: '"無料" nghĩa là không cần trả tiền.',
            en: '"無料" means that you don\'t have to pay any money.'
          },
          ja: '「{無|む}{料|りょう}」はお{金|かね}を{払|はら}わなくてもいいという{意|い}{味|み}です。'
        },
        {
          prompt: {
            vi: 'Ký hiệu này nghĩa là gì?',
            en: 'What does this symbol mean? (use マーク)'
          },
          ja: 'このマークはどういう{意|い}{味|み}ですか？'
        },
        {
          prompt: {
            vi: '"使用中" nghĩa là bây giờ đang sử dụng.',
            en: '"使用中" means that it is being used now.'
          },
          ja: '「{使|し}{用|よう}{中|ちゅう}」は{今|いま}{使|つか}っているという{意|い}{味|み}です。'
        },
        {
          prompt: {
            vi: 'Ký hiệu này nghĩa là tái chế được.',
            en: 'This symbol means that it can be recycled. (use マーク)'
          },
          ja: 'このマークはリサイクルできるという{意|い}{味|み}です。'
        },
        {
          prompt: {
            vi: '"飲み放題" nghĩa là uống bao nhiêu cũng được.',
            en: '"飲み放題" means that you can drink as much as you like.'
          },
          ja: '「{飲|の}み{放|ほう}{題|だい}」はいくら{飲|の}んでもいいという{意|い}{味|み}です。'
        }
      ]
    },
    {
      pattern: '「～」/ Plain form + と {言|い}って いました',
      items: [
        {
          prompt: {
            vi: 'Cảnh sát nói là không được đỗ xe ở đây.',
            en: 'The police said that you must not park here.'
          },
          ja: '{警|けい}{察|さつ}は、ここに{車|くるま}を{止|と}めてはいけないと{言|い}っていました。'
        },
        {
          prompt: {
            vi: 'Anh Miller nói là buổi lễ bắt đầu lúc 10 giờ.',
            en: 'Mr. Miller said that the ceremony starts at ten.'
          },
          ja: 'ミラーさんは、{式|しき}は{１０|じゅう}{時|じ}に{始|はじ}まると{言|い}っていました。'
        },
        {
          prompt: {
            vi: 'Thầy giáo nói hạn chót nộp báo cáo là thứ sáu.',
            en: 'The teacher said that the deadline for the report is Friday.'
          },
          ja: '{先|せん}{生|せい}は、レポートの{締|し}め{切|き}りは{金|きん}{曜|よう}{日|び}だと{言|い}っていました。'
        },
        {
          prompt: {
            vi: 'Chị Sato nói là không dự được cuộc họp ngày mai.',
            en: "Ms. Sato said that she can't attend tomorrow's meeting."
          },
          ja: '{佐|さ}{藤|とう}さんはあしたの{会|かい}{議|ぎ}に{出|しゅっ}{席|せき}できないと{言|い}っていました。'
        },
        {
          prompt: {
            vi: 'Anh Suzuki nói khoảng 30 phút nữa sẽ quay lại.',
            en: 'Mr. Suzuki said that he would be back in about 30 minutes.'
          },
          ja: '{鈴|すず}{木|き}さんは{３０分|さんじゅっぷん}ほどで{戻|もど}ると{言|い}っていました。'
        }
      ]
    },
    {
      pattern: '「～」/ Plain form + と {伝|つた}えて いただけませんか',
      items: [
        {
          prompt: {
            vi: 'Anh nhắn giúp anh Tanaka là cuộc họp từ 3 giờ được không ạ?',
            en: "Could you please tell Mr. Tanaka that the meeting is from three o'clock?"
          },
          ja: '{田|た}{中|なか}さんに{会|かい}{議|ぎ}は{３|さん}{時|じ}からだと{伝|つた}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Chị nhắn giúp trưởng phòng là tôi sẽ đến muộn khoảng 10 phút được không ạ?',
            en: "Could you please tell the department manager that I'll be about ten minutes late?"
          },
          ja: '{部|ぶ}{長|ちょう}に{１０分|じゅっぷん}ほど{遅|おく}れると{伝|つた}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Anh nhắn giúp chị Watanabe hạn chót là ngày kia được không ạ?',
            en: 'Could you please tell Ms. Watanabe that the deadline is the day after tomorrow?'
          },
          ja: '{渡|わた}{辺|なべ}さんに{締|し}め{切|き}りはあさってだと{伝|つた}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Chị nhắn giúp anh Wang là "Lát nữa gọi điện cho tôi nhé" được không ạ?',
            en: 'Could you please tell Mr. Wang, "Please call me later"?'
          },
          ja: 'ワンさんに「あとで{電|でん}{話|わ}をください」と{伝|つた}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Anh nhắn giúp chị Maria là buổi lễ ngày mai bắt đầu lúc 10 giờ được không ạ?',
            en: "Could you please tell Maria that tomorrow's ceremony starts at ten?"
          },
          ja: 'マリアさんにあしたの{式|しき}は{１０|じゅう}{時|じ}に{始|はじ}まると{伝|つた}えていただけませんか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Không được rồi. Tôi không chạy nổi nữa.',
        en: "It's no good. I can't run any more."
      },
      ja: 'だめです。もう{走|はし}れません。'
    },
    {
      prompt: {
        vi: 'Cố lên!',
        en: 'Hang in there! You can do it!'
      },
      ja: '{頑|がん}{張|ば}れ！'
    }
  ]
};
