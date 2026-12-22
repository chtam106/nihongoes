import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson38SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-plain の は / が ～',
      items: [
        {
          prompt: {
            en: 'Traveling together with everyone is fun.',
            vi: 'Đi du lịch cùng mọi người thật vui.'
          },
          ja: 'みんなで {旅|りょ}{行|こう}する のは {楽|たの}しいです。'
        },
        {
          prompt: {
            en: 'Being in the hospital alone is hard.',
            vi: 'Nằm viện một mình thật vất vả.'
          },
          ja: '{一|ひと}{人|り}で {入|にゅう}{院|いん}する のは {大|たい}{変|へん}です。'
        },
        {
          prompt: {
            en: 'Going to bed early is good for your health.',
            vi: 'Đi ngủ sớm tốt cho sức khỏe.'
          },
          ja: '{早|はや}く {寝|ね}る のは {体|からだ}に いいです。'
        },
        {
          prompt: { en: 'Carrying heavy boxes is tiring.', vi: 'Khiêng thùng nặng thật mệt.' },
          ja: '{重|おも}い {箱|はこ}を {運|はこ}ぶ のは {疲|つか}れます。'
        },
        {
          prompt: { en: 'Turning on this machine is easy.', vi: 'Bật nguồn cái máy này rất dễ.' },
          ja: 'この {機|き}{械|かい}の {電|でん}{源|げん}を {入|い}れる のは {簡|かん}{単|たん}です。'
        }
      ]
    },
    {
      pattern: 'V-plain の が {好|す}き / {上|じょう}{手|ず} / {下|へ}{手|た}',

      items: [
        {
          prompt: { en: 'My older sister is good at cooking.', vi: 'Chị tôi nấu ăn giỏi.' },
          ja: '{姉|あね}は {料|りょう}{理|り}を {作|つく}る のが {上|じょう}{手|ず}です。'
        },
        {
          prompt: {
            en: 'I like walking along the coast in the morning.',
            vi: 'Tôi thích đi dạo dọc bờ biển vào buổi sáng.'
          },
          ja: '{朝|あさ} {海|かい}{岸|がん}を {歩|ある}く のが {好|す}きです。'
        },
        {
          prompt: { en: 'I am bad at keeping my room tidy.', vi: 'Tôi dọn dẹp phòng rất kém.' },
          ja: '{私|わたし}は {部|へ}{屋|や}を {片|かた}づける のが {下|へ}{手|た}です。'
        },
        {
          prompt: { en: 'I am still bad at writing kanji.', vi: 'Tôi viết chữ Hán vẫn còn kém.' },
          ja: '{漢|かん}{字|じ}を {書|か}く のが まだ {下|へ}{手|た}です。'
        },
        {
          prompt: { en: 'My mother likes growing flowers.', vi: 'Mẹ tôi thích trồng hoa.' },
          ja: '{母|はは}は {花|はな}を {育|そだ}てる のが {好|す}きです。'
        },
        {
          prompt: { en: 'My father is good at singing.', vi: 'Bố tôi hát hay.' },
          ja: '{父|ちち}は {歌|うた}を {歌|うた}う のが {上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'V-plain の に なれます / {忘|わす}れます',

      items: [
        {
          prompt: {
            en: 'I have already gotten used to getting up early.',
            vi: 'Tôi đã quen với việc dậy sớm rồi.'
          },
          ja: '{朝|あさ} {早|はや}く {起|お}きる のに もう {慣|な}れました。'
        },
        {
          prompt: { en: 'I forgot to turn off the air conditioner.', vi: 'Tôi quên tắt điều hòa.' },
          ja: 'エアコンの {電|でん}{源|げん}を {切|き}る のを {忘|わす}れました。'
        },
        {
          prompt: {
            en: 'Please do not forget to stamp your seal on the documents.',
            vi: 'Đừng quên đóng dấu vào giấy tờ nhé.'
          },
          ja: '{書|しょ}{類|るい}に {判|はん}{子|こ}を {押|お}す のを {忘|わす}れないで ください。'
        },
        {
          prompt: {
            en: 'I just cannot get used to riding packed trains.',
            vi: 'Tôi mãi không quen được với việc đi tàu chật kín người.'
          },
          ja: '{満|まん}{員|いん}{電|でん}{車|しゃ}に {乗|の}る のに なかなか {慣|な}れません。'
        },
        {
          prompt: {
            en: 'I completely forgot to hand in my homework.',
            vi: 'Tôi quên béng việc nộp bài tập.'
          },
          ja: '{宿|しゅく}{題|だい}を {出|だ}す のを すっかり {忘|わす}れて いました。'
        }
      ]
    },
    {
      pattern: '～{知|し}っていますか',

      items: [
        {
          prompt: {
            en: 'Do you know that Mr. Tanaka is getting married next month?',
            vi: 'Anh có biết anh Tanaka tháng sau cưới không?'
          },
          ja: '{田|た}{中|なか}さんが {来|らい}{月|げつ} {結|けっ}{婚|こん}する のを {知|し}っていますか。'
        },
        {
          prompt: {
            en: 'Do you know that a new shop opened in front of the station?',
            vi: 'Anh có biết trước ga mới mở một cửa hàng không?'
          },
          ja: '{駅|えき}{前|まえ}に {新|あたら}しい {店|みせ}が できた のを {知|し}っていますか。'
        },
        {
          prompt: {
            en: "Do you know that tomorrow's class is canceled?",
            vi: 'Anh có biết giờ học ngày mai được nghỉ không?'
          },
          ja: 'あしたの {授|じゅ}{業|ぎょう}が {休|やす}みな のを {知|し}っていますか。'
        },
        {
          prompt: {
            en: 'Do you know that Ms. Yamada is in the hospital?',
            vi: 'Anh có biết chị Yamada đang nằm viện không?'
          },
          ja: '{山|やま}{田|だ}さんが {入|にゅう}{院|いん}している のを {知|し}っていますか。'
        },
        {
          prompt: {
            en: 'Do you know that this village has only one elementary school?',
            vi: 'Anh có biết làng này chỉ có một trường tiểu học không?'
          },
          ja: 'この {村|むら}に {小|しょう}{学|がっ}{校|こう}が {一|ひと}つしか ない のを {知|し}っていますか。'
        },
        {
          prompt: {
            en: 'Do you know the manager is being transferred? ...No, I had no idea.',
            vi: 'Anh có biết trưởng phòng sắp chuyển công tác không? ...Không, tôi không biết.'
          },
          ja: '{部|ぶ}{長|ちょう}が {転|てん}{勤|きん}する のを {知|し}っていますか。……いいえ、{知|し}りませんでした。'
        }
      ]
    },
    {
      pattern: 'N / V-plain {時|じ}',

      items: [
        {
          prompt: {
            en: 'When I was in elementary school, I often swam in the river.',
            vi: 'Hồi tiểu học tôi hay bơi ở sông.'
          },
          ja: '{小|しょう}{学|がっ}{校|こう}の {時|とき}、よく {川|かわ}で {泳|およ}ぎました。'
        },
        {
          prompt: {
            en: 'In junior high, I was in the tennis club.',
            vi: 'Hồi cấp hai tôi ở câu lạc bộ quần vợt.'
          },
          ja: '{中|ちゅう}{学|がっ}{校|こう}の {時|とき}、テニス{部|ぶ}に {入|はい}って いました。'
        },
        {
          prompt: {
            en: 'When you leave before others, you say "Osaki ni shitsurei shimasu".',
            vi: 'Khi về trước người khác thì nói "Osaki ni shitsurei shimasu".'
          },
          ja: '{先|さき}に {帰|かえ}る {時|とき}は、「お{先|さき}に {失|しつ}{礼|れい}します」と {言|い}います。'
        },
        {
          prompt: {
            en: 'When I was a child, I often played in this park.',
            vi: 'Hồi nhỏ tôi hay chơi ở công viên này.'
          },
          ja: '{子|こ}どもの {時|とき}、この {公|こう}{園|えん}で よく {遊|あそ}びました。'
        },
        {
          prompt: {
            en: 'The twins look alike. When I first met them, I could not tell who was who.',
            vi: 'Cặp song sinh trông rất giống nhau. Lần đầu gặp, tôi không phân biệt được ai là ai.'
          },
          ja: '{双|ふた}{子|ご}は よく {似|に}ています。{初|はじ}めて {会|あ}った {時|とき}、どちらが どちらか わかりませんでした。'
        }
      ]
    },
    {
      pattern: '～のに',
      items: [
        {
          prompt: {
            en: 'The sisters look alike, but their personalities differ.',
            vi: 'Chị em giống nhau nhưng tính cách khác.'
          },
          ja: '{姉|しま}{妹|い}は {似|に}ている のに、{性|せい}{格|かく}が {違|ちが}います。'
        },
        {
          prompt: {
            en: 'She looks quiet, but she is actually strong-willed.',
            vi: 'Trông thì hiền lành vậy mà thật ra rất cứng cỏi.'
          },
          ja: '{見|み}た {目|め}は おとなしい のに、{実|じつ}は {気|き}が {強|つよ}いです。'
        },
        {
          prompt: {
            en: 'He promised, but he did not come.',
            vi: 'Đã hứa rồi vậy mà anh ấy không đến.'
          },
          ja: '{約|やく}{束|そく}した のに、{彼|かれ}は {来|き}ませんでした。'
        },
        {
          prompt: {
            en: 'They are twins, yet their personalities are completely different.',
            vi: 'Là sinh đôi vậy mà tính cách khác hẳn nhau.'
          },
          ja: '{双|ふた}{子|ご}なのに、{性|せい}{格|かく}が ぜんぜん {違|ちが}います。'
        },
        {
          prompt: {
            en: 'I explained it many times, but nobody is listening.',
            vi: 'Tôi đã giải thích bao nhiêu lần vậy mà chẳng ai nghe.'
          },
          ja: '{何|なん}{度|ど}も {説|せつ}{明|めい}した のに、だれも {聞|き}いて いません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'I like tidying up.',
        vi: 'Tôi thích dọn dẹp.'
      },
      ja: '{整|せい}{理|り}する のが {好|す}き なんです。'
    },
    {
      prompt: {
        en: 'Excuse me for leaving before you.',
        vi: 'Tôi xin phép về trước.'
      },
      ja: 'お{先|さき}に {失|しつ}{礼|れい}します。'
    }
  ]
};
