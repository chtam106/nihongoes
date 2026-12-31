import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson35SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ば',
      items: [
        {
          prompt: {
            vi: 'Nếu kéo cần gạt này thì máy sẽ dừng. (dùng thể ば)',
            en: 'If you pull this lever, the machine stops. (use the ば form)'
          },
          ja: 'このレバーを{引|ひ}けば、{機|き}{械|かい}が{止|と}まります。'
        },
        {
          prompt: {
            vi: 'Nếu không luyện tập thêm thì sẽ không giỏi lên được. (dùng thể ば)',
            en: "If you don't practice more, you won't get better. (use the ば form)"
          },
          ja: 'もっと{練|れん}{習|しゅう}しなければ、{上手|じょうず}になりません。'
        }
      ]
    },
    {
      pattern: '〜ば / 〜なら (reply)',
      items: [
        {
          prompt: {
            vi: 'Tôi không biết cách đọc chữ Hán này. ...Nếu không biết thì hãy tra từ điển nhé. (dùng thể ば)',
            en: "I don't know how to read this kanji. ...If you don't know it, look it up in the dictionary. (use the ば form)"
          },
          ja: 'この{漢|かん}{字|じ}の{読|よ}み{方|かた}がわかりません。……わからなければ、{辞|じ}{書|しょ}で{調|しら}べてください。'
        },
        {
          prompt: {
            vi: 'Hơi lạnh nhỉ. ...Nếu lạnh thì để tôi đóng cửa sổ nhé? (dùng thể ば)',
            en: "It's a bit cold, isn't it? ...If you're cold, shall I close the window? (use the ば form)"
          },
          ja: 'ちょっと{寒|さむ}いですね。……{寒|さむ}ければ、{窓|まど}を{閉|し}めましょうか？'
        }
      ]
    },
    {
      pattern: '〜ば / 〜と / 〜たら',
      items: [
        {
          prompt: {
            vi: 'Nếu cần thì hãy dùng thiết bị này.',
            en: 'If necessary, please use this equipment.'
          },
          ja: '{必|ひつ}{要|よう}なら、この{設|せつ}{備|び}を{使|つか}ってください。'
        },
        {
          prompt: {
            vi: 'Nếu đi Hokkaido thì hãy ăn cá ngon nhé.',
            en: 'If you go to Hokkaido, please eat some good fish.'
          },
          ja: '{北|ほっ}{海|かい}{道|どう}へ{行|い}ったら、おいしい{魚|さかな}を{食|た}べてください。'
        }
      ]
    },
    {
      pattern: 'N なら',
      items: [
        {
          prompt: {
            vi: 'Nếu là khu trượt tuyết thì Hokkaido hay đấy.',
            en: "If it's a ski resort you want, Hokkaido is good."
          },
          ja: 'スキー{場|じょう}なら、{北|ほっ}{海|かい}{道|どう}がいいですよ。'
        },
        {
          prompt: {
            vi: 'Nếu là lớp dạy máy tính thì lớp ở trước ga hay đấy.',
            en: "If it's a computer class you want, the one in front of the station is good."
          },
          ja: 'パソコン{教|きょう}{室|しつ}なら、{駅|えき}の{前|まえ}の{教|きょう}{室|しつ}がいいですよ。'
        }
      ]
    },
    {
      pattern: '〜は ありませんか',
      items: [
        {
          prompt: {
            vi: 'Gần đây có siêu thị nào rẻ không ạ? (hỏi lịch sự, dạng phủ định)',
            en: 'Is there a cheap supermarket around here? (polite, negative question)'
          },
          ja: 'この{近|きん}{所|じょ}に{安|やす}いスーパーはありませんか？'
        },
        {
          prompt: {
            vi: 'Còn câu hỏi nào khác không ạ? (hỏi lịch sự, dạng phủ định)',
            en: 'Are there any other questions? (polite, negative question)'
          },
          ja: 'ほかに{質|しつ}{問|もん}はありませんか？'
        }
      ]
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} ＋ V-ば いいですか',

      items: [
        {
          prompt: {
            vi: 'Tôi nên nhập furigana ở đâu? ...Anh/Chị nhập phía trên tên nhé.',
            en: 'Where should I enter the furigana? ...Please enter it above the name.'
          },
          ja: 'ふりがなはどこに{入|にゅう}{力|りょく}すればいいですか？……{名|な}{前|まえ}の{上|うえ}に{入|にゅう}{力|りょく}してください。'
        },
        {
          prompt: {
            vi: 'Rèm cửa không kéo lại được, tôi nên làm thế nào?',
            en: "The curtains won't close. What should I do?"
          },
          ja: 'カーテンが{閉|し}まらないんですが、どうすればいいですか？'
        }
      ]
    },
    {
      pattern: '〜ば 〜ほど',
      items: [
        {
          prompt: {
            vi: 'Tục ngữ càng biết nhiều càng thấy thú vị.',
            en: 'The more you know about proverbs, the more interesting they are.'
          },
          ja: 'ことわざは{知|し}れば{知|し}るほどおもしろいです。'
        },
        {
          prompt: {
            vi: 'Tôi đánh dấu tròn vào câu trả lời đúng. Càng học thì dấu tròn càng nhiều.',
            en: 'I mark the correct answers with circles. The more I study, the more circles there are.'
          },
          ja: '{正|ただ}しい{答|こた}えに{丸|まる}を{付|つ}けます。{勉|べん}{強|きょう}すればするほど、{丸|まる}が{多|おお}くなります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Chúng ta dừng ở đây nhé.',
        en: "Let's finish here."
      },
      ja: 'これで{終|お}わりましょう。'
    }
  ]
};
