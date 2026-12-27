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
            vi: 'Những lúc rảnh thì tôi đọc tiểu thuyết.',
            en: "When I'm free, I read novels."
          },
          ja: '{暇|ひま}なときは、{小|しょう}{説|せつ}を{読|よ}みます。'
        },
        {
          prompt: {
            vi: 'Những lúc mệt hay buồn ngủ thì tôi nhai kẹo cao su.',
            en: "When I'm tired or sleepy, I chew gum."
          },
          ja: '{疲|つか}れたときや{眠|ねむ}いときは、ガムをかみます。'
        },
        {
          prompt: {
            vi: 'Khi chọn hàng thì tôi xem cả giá.',
            en: 'When I choose items, I look at the price too.'
          },
          ja: '{品|しな}{物|もの}を{選|えら}ぶときは、{値|ね}{段|だん}も{見|み}ます。'
        },
        {
          prompt: {
            vi: 'Khi có sự kiện thì tôi rủ bạn bè.',
            en: 'When there is an event, I invite my friends.'
          },
          ja: 'イベントがあるときは、{友|とも}{達|だち}を{誘|さそ}います。'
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
            vi: 'Tôi vừa xem phim truyền hình vừa nhai kẹo cao su.',
            en: 'I chew gum while watching a TV drama.'
          },
          ja: 'ドラマを{見|み}ながらガムをかみます。'
        },
        {
          prompt: {
            vi: 'Con trai anh vừa đi làm vừa theo học đại học à? Đáng khâm phục thật.',
            en: "Your son is going to college while working? That's admirable."
          },
          ja: '{息|むす}{子|こ}さんは{働|はたら}きながら{大|だい}{学|がく}に{通|かよ}っているんですか？{偉|えら}いですね。'
        },
        {
          prompt: {
            vi: 'Tôi vừa hát bài này vừa nhảy múa.',
            en: 'I dance while singing this song.'
          },
          ja: 'この{歌|うた}を{歌|うた}いながら{踊|おど}ります。'
        },
        {
          prompt: {
            vi: 'Tôi vừa xem giá vừa chọn hàng.',
            en: 'I choose items while looking at the prices.'
          },
          ja: '{値|ね}{段|だん}を{見|み}ながら{品|しな}{物|もの}を{選|えら}びます。'
        }
      ]
    },
    {
      pattern: 'V-て います (habit)',
      items: [
        {
          prompt: {
            vi: 'Ngày nghỉ thì tôi thường chơi game. (thói quen đang duy trì)',
            en: 'On my days off, I usually play games. (a habit you keep up)'
          },
          ja: '{休|やす}みの{日|ひ}はたいていゲームをしています。'
        },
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
        },
        {
          prompt: {
            vi: 'Con gái tôi tối nào cũng viết nhật ký. (thói quen đang duy trì)',
            en: 'My daughter writes in her diary every night. (a habit she keeps up)'
          },
          ja: '{娘|むすめ}は{毎|まい}{晩|ばん}、{日|にっ}{記|き}を{書|か}いています。'
        },
        {
          prompt: {
            vi: 'Tôi luôn tham gia các sự kiện của thị trấn. (thói quen đang duy trì)',
            en: "I always take part in the town's events. (a habit you keep up)"
          },
          ja: 'いつも{町|まち}のイベントに{参|さん}{加|か}しています。'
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
            vi: 'Đôi giày này nhẹ, cỡ vừa vặn, hơn nữa giá lại rẻ.',
            en: 'These shoes are light, the size is just right, and on top of that the price is low too.'
          },
          ja: 'この{靴|くつ}は{軽|かる}いし、サイズもちょうどいいし、それに{値|ね}{段|だん}も{安|やす}いです。'
        },
        {
          prompt: {
            vi: 'Bánh mì tiệm này vừa ngon vừa rẻ nên bán chạy.',
            en: "This store's bread is tasty and cheap, so it sells well."
          },
          ja: 'この{店|みせ}のパンはおいしいし、{安|やす}いし、よく{売|う}れます。'
        },
        {
          prompt: {
            vi: 'Ca sĩ này vừa hát hay vừa nghiêm túc nên được sinh viên yêu thích.',
            en: "This singer sings well and is serious too, so they're popular with students."
          },
          ja: 'この{歌|か}{手|しゅ}は{歌|うた}も{上|じょう}{手|ず}だし、まじめだし、{学|がく}{生|せい}に{人|にん}{気|き}があります。'
        },
        {
          prompt: {
            vi: 'Lương cao, lại có thưởng nên tôi muốn làm việc ở công ty này.',
            en: 'The salary is high and there is a bonus too, so I want to work at this company.'
          },
          ja: '{給|きゅう}{料|りょう}も{高|たか}いし、ボーナスもあるし、この{会|かい}{社|しゃ}で{働|はたら}きたいです。'
        },
        {
          prompt: {
            vi: 'Nhà thi đấu gần, lại miễn phí, chị đi cùng tôi không?',
            en: "The gym is close, and it's free of charge, so would you like to go with me?"
          },
          ja: '{体|たい}{育|いく}{館|かん}は{近|ちか}いし、{無|む}{料|りょう}だし、いっしょに{行|い}きませんか？'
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
        },
        {
          prompt: {
            vi: 'Con trai tôi bận công việc. Vì thế một thời gian tới không đến được.',
            en: "My son is busy with work. That's why he can't come for a while."
          },
          ja: '{息|むす}{子|こ}は{仕|し}{事|ごと}が{忙|いそが}しいです。それで、しばらく{来|こ}られません。'
        },
        {
          prompt: {
            vi: 'Tôi đã bơi ở bể bơi mỗi ngày. Vì thế tôi khỏe lên rồi. (nói về sức lực)',
            en: "I swam in the pool every day. That's why I've become stronger. (talking about physical strength)"
          },
          ja: '{毎|まい}{日|にち}プールで{泳|およ}ぎました。それで、{力|ちから}が{強|つよ}くなりました。'
        },
        {
          prompt: {
            vi: 'Cái máy giặt này giá rẻ. Vì thế tôi đã mua.',
            en: "The price of this washing machine is low. That's why I bought it."
          },
          ja: 'この{洗|せん}{濯|たく}{機|き}は{値|ね}{段|だん}が{安|やす}いです。それで、{買|か}いました。'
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
