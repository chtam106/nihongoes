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
            vi: 'Khi qua đường, con chú ý xe cộ nhé. (bố mẹ nói với con, dùng 注意します, 〜なさい)',
            en: 'When you cross the road, watch out for cars. (a parent to a child)'
          },
          ja: '{道|みち}を{渡|わた}るときは、{車|くるま}に{注|ちゅう}{意|い}しなさい。'
        },
        {
          prompt: {
            vi: 'Giờ học sắp bắt đầu rồi đấy. Các em mau về chỗ đi. (giáo viên nói với học sinh, dùng 〜なさい)',
            en: 'Class is about to start. Hurry back to your seats. (a teacher to students)'
          },
          ja: 'もうすぐ{授|じゅ}{業|ぎょう}が{始|はじ}まりますよ。{早|はや}く{席|せき}に{戻|もど}りなさい。'
        }
      ]
    },
    {
      pattern: '〜と {書|か}いて あります / 〜と {読|よ}みます',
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
            vi: 'Ký hiệu này nghĩa là gì? (dùng どういう)',
            en: 'What does this symbol mean? (use マーク)'
          },
          ja: 'このマークはどういう{意|い}{味|み}ですか？'
        }
      ]
    },
    {
      pattern: '「〜」/ Plain form ＋ と {言|い}って いました',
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
            vi: 'Thầy giáo nói hạn chót nộp báo cáo là thứ sáu.',
            en: 'The teacher said that the deadline for the report is Friday.'
          },
          ja: '{先|せん}{生|せい}は、レポートの{締|し}め{切|き}りは{金|きん}{曜|よう}{日|び}だと{言|い}っていました。'
        }
      ]
    },
    {
      pattern: '「〜」/ Plain form ＋ と {伝|つた}えて いただけませんか',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị nhắn giúp trưởng phòng là tôi sẽ đến muộn khoảng 10 phút được không ạ?',
            en: "Could you please tell the department manager that I'll be about ten minutes late?"
          },
          ja: '{部|ぶ}{長|ちょう}に{１０分|じゅっぷん}ほど{遅|おく}れると{伝|つた}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Anh/Chị nhắn giúp anh Wang là "Lát nữa gọi điện cho tôi nhé" được không ạ?',
            en: 'Could you please tell Mr. Wang, "Please call me later"?'
          },
          ja: 'ワンさんに「あとで{電|でん}{話|わ}をください」と{伝|つた}えていただけませんか？'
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
