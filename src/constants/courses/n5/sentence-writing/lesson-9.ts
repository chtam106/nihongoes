import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson9SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern:
        'N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上|じょう}{手|ず}です / {下|へ}{手|た}です',

      items: [
        {
          prompt: {
            vi: 'Chồng chị Kimura thích bóng chày.',
            en: "Ms. Kimura's husband likes baseball."
          },
          ja: '{木|き}{村|むら}さんのご{主|しゅ}{人|じん}は{野|や}{球|きゅう}が{好|す}きです。'
        },
        {
          prompt: {
            vi: 'Vợ anh Yamada nấu ăn giỏi.',
            en: "Mr. Yamada's wife is good at cooking."
          },
          ja: '{山|やま}{田|だ}さんの{奥|おく}さんは{料|りょう}{理|り}が{上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'どんな N が {好|す}きですか',

      items: [
        {
          prompt: {
            vi: 'Bạn thích loại đồ uống nào? ...Tôi thích trà đen.',
            en: 'What kind of drinks do you like? ...I like black tea.'
          },
          ja: 'どんな{飲|の}み{物|もの}が{好|す}きですか？……{紅|こう}{茶|ちゃ}が{好|す}きです。'
        },
        {
          prompt: {
            vi: 'Anh hay nghe loại nhạc nào? ...Tôi hay nghe nhạc jazz. (đặt よく ngay trước 聞きます)',
            en: 'What kind of music do you often listen to? ...I often listen to jazz. (put よく right before 聞きます)'
          },
          ja: 'どんな{音|おん}{楽|がく}をよく{聞|き}きますか？……ジャズをよく{聞|き}きます。'
        }
      ]
    },
    {
      pattern: 'よく / だいたい / たくさん / {少|すこ}し / あまり / {全|ぜん}{然|ぜん}',

      items: [
        {
          prompt: {
            vi: 'Tôi có nhiều thời gian.',
            en: 'I have a lot of time.'
          },
          ja: '{時|じ}{間|かん}がたくさんあります。'
        },
        {
          prompt: {
            vi: 'Tôi hoàn toàn không biết chữ katakana. (dùng わかります, が)',
            en: "I don't understand katakana at all. (use わかります, が)"
          },
          ja: 'カタカナが{全|ぜん}{然|ぜん}わかりません。'
        }
      ]
    },
    {
      pattern: '～から、～',
      items: [
        {
          prompt: {
            vi: 'Tôi bận nên không đi.',
            en: 'I am busy, so I will not go.'
          },
          ja: '{忙|いそが}しいですから、{行|い}きません。'
        },
        {
          prompt: {
            vi: 'Tôi có hẹn nên về sớm.',
            en: 'I have an appointment, so I am going home early.'
          },
          ja: '{約|やく}{束|そく}がありますから、{早|はや}く{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'どうして',
      items: [
        {
          prompt: {
            vi: 'Sao anh học tiếng Nhật? ...Vì tôi thích bài hát Nhật.',
            en: 'Why do you study Japanese? ...Because I like Japanese songs.'
          },
          ja: 'どうして{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しますか？……{日|に}{本|ほん}の{歌|うた}が{好|す}きですから。'
        },
        {
          prompt: {
            vi: 'Anh có đi karaoke không? ...Không, tôi không đi. ...Sao vậy?',
            en: "Are you going to karaoke? ...No, I'm not. ...Why not?"
          },
          ja: 'カラオケへ{行|い}きますか？……いいえ、{行|い}きません。……どうしてですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cho tôi mượn với.',
        en: 'Please lend it to me.'
      },
      ja: '{貸|か}してください。'
    },
    {
      prompt: {
        vi: 'Được chứ. / Được ạ.',
        en: "Sure. / That's fine."
      },
      ja: 'いいですよ。'
    },
    {
      prompt: {
        vi: 'Tiếc quá, nhưng... / Rất tiếc là...',
        en: "That's too bad, but... / I'm sorry, but..."
      },
      ja: '{残|ざん}{念|ねん}ですが。'
    },
    {
      prompt: {
        vi: 'À. / Ôi. (kéo dài, viết hai chữ kana)',
        en: 'Oh. / Ah. (a long sound, write two kana)'
      },
      ja: 'ああ。'
    },
    {
      prompt: {
        vi: 'Anh/Chị đi cùng tôi nhé? (dùng いかが)',
        en: 'Would you like to join me? (use いかが)'
      },
      ja: 'いっしょにいかがですか？'
    },
    {
      prompt: {
        vi: 'À thì... (từ chối khéo một lời mời, dùng từ vốn nghĩa là "một chút")',
        en: 'Well... (a soft way to turn down an invitation, use the word that normally means "a little")'
      },
      ja: 'ちょっと……'
    },
    {
      prompt: {
        vi: 'Không được à?',
        en: "Is that not possible? / You can't?"
      },
      ja: 'だめですか？'
    },
    {
      prompt: {
        vi: 'Hẹn anh/chị lần sau vậy. (cách từ chối khéo)',
        en: 'Maybe next time. (a polite way to decline)'
      },
      ja: 'また{今|こん}{度|ど}お{願|ねが}いします。'
    }
  ]
};
