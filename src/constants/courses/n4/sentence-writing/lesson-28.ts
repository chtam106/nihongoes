import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson28SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-とき + particle',
      items: [
        {
          prompt: {
            vi: 'Khi học thì tôi không xem phim truyền hình.',
            en: "When I study, I don't watch TV dramas."
          },
          ja: '{勉|べん}{強|きょう}するときは、ドラマを{見|み}ません。'
        },
        {
          prompt: {
            vi: 'Những lúc mệt hay buồn ngủ thì tôi nhai kẹo cao su.',
            en: "When I'm tired or sleepy, I chew gum."
          },
          ja: '{疲|つか}れたときや{眠|ねむ}いときは、ガムをかみます。'
        }
      ]
    },
    {
      pattern: 'V-ながら V',
      items: [
        {
          prompt: {
            vi: 'Tôi vừa nghe thầy giảng vừa ghi chép.',
            en: 'I take notes while listening to the teacher.'
          },
          ja: '{先|せん}{生|せい}の{話|はなし}を{聞|き}きながらメモします。'
        },
        {
          prompt: {
            vi: 'Con trai anh vừa đi làm vừa theo học đại học à? Đáng khâm phục thật.',
            en: "Your son is going to college while working? That's admirable."
          },
          ja: '{息|むす}{子|こ}さんは{働|はたら}きながら{大|だい}{学|がく}に{通|かよ}っているんですか？{偉|えら}いですね。'
        }
      ]
    },
    {
      pattern: 'V-て います (habit)',
      items: [
        {
          prompt: {
            vi: 'Tôi đang theo học một lớp dạy nấu ăn.',
            en: "I'm attending a cooking class."
          },
          ja: '{料|りょう}{理|り}{教|きょう}{室|しつ}に{通|かよ}っています。'
        },
        {
          prompt: {
            vi: 'Tôi muốn thành nhà văn nên ngày nào cũng viết tiểu thuyết. (thói quen đang duy trì)',
            en: 'I want to become a novelist, so I write novels every day. (a habit you keep up)'
          },
          ja: '{小|しょう}{説|せつ}{家|か}になりたいですから、{毎|まい}{日|にち}、{小|しょう}{説|せつ}を{書|か}いています。'
        }
      ]
    },
    {
      pattern: 'plain し、plain し、～',
      items: [
        {
          prompt: {
            vi: 'Anh ấy nghiêm túc, nhiệt tình, hơn nữa lại có kinh nghiệm.',
            en: 'He is serious and enthusiastic, and on top of that he has experience too.'
          },
          ja: '{彼|かれ}はまじめだし、{熱|ねっ}{心|しん}だし、それに{経|けい}{験|けん}もあります。'
        },
        {
          prompt: {
            vi: 'Lương cao, lại có thưởng nên tôi muốn làm việc ở công ty này.',
            en: 'The salary is high and there is a bonus too, so I want to work at this company.'
          },
          ja: '{給|きゅう}{料|りょう}も{高|たか}いし、ボーナスもあるし、この{会|かい}{社|しゃ}で{働|はたら}きたいです。'
        }
      ]
    },
    {
      pattern: 'それで',
      items: [
        {
          prompt: {
            vi: 'Chương trình này thú vị. Vì thế nó được yêu thích.',
            en: "This program is interesting. That's why it's popular."
          },
          ja: 'この{番|ばん}{組|ぐみ}はおもしろいです。それで、{人|にん}{気|き}があります。'
        },
        {
          prompt: {
            vi: 'Tôi thấy thông báo sự kiện. Vì thế tôi đã rủ con gái đi.',
            en: "I saw the notice about the event. That's why I invited my daughter."
          },
          ja: 'イベントのお{知|し}らせを{見|み}ました。それで、{娘|むすめ}を{誘|さそ}いました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi có chút việc muốn nhờ.',
        en: 'I have a small favor to ask.'
      },
      ja: 'ちょっとお{願|ねが}いがあるんですが。'
    },

    {
      prompt: {
        vi: 'Ừm... (phân vân, thấy khó quyết)',
        en: 'Hmm... (unsure, finding it hard to decide)'
      },
      ja: 'うーん'
    }
  ]
};
