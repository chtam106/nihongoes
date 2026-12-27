import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson38SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-plain の は / が ～',
      items: [
        {
          prompt: {
            vi: 'Đi du lịch cùng mọi người thật vui.',
            en: 'Traveling together with everyone is fun.'
          },
          ja: 'みんなで {旅|りょ}{行|こう}する のは {楽|たの}しいです。'
        },
        {
          prompt: {
            vi: 'Nằm viện một mình thật vất vả.',
            en: 'Being in the hospital alone is hard.'
          },
          ja: '{一|ひと}{人|り}で {入|にゅう}{院|いん}する のは {大|たい}{変|へん}です。'
        },
        {
          prompt: {
            vi: 'Đi ngủ sớm tốt cho sức khỏe.',
            en: 'Going to bed early is good for your health.'
          },
          ja: '{早|はや}く {寝|ね}る のは {体|からだ}に いいです。'
        },
        {
          prompt: {
            vi: 'Khiêng thùng nặng thật mệt.',
            en: 'Carrying heavy boxes is tiring.'
          },
          ja: '{重|おも}い {箱|はこ}を {運|はこ}ぶ のは {疲|つか}れます。'
        },
        {
          prompt: {
            vi: 'Bật nguồn cái máy này rất dễ.',
            en: 'Turning on this machine is easy. (use 電源)'
          },
          ja: 'この {機|き}{械|かい}の {電|でん}{源|げん}を {入|い}れる のは {簡|かん}{単|たん}です。'
        }
      ]
    },
    {
      pattern: 'V-plain の が {好|す}き / {上|じょう}{手|ず} / {下|へ}{手|た}',

      items: [
        {
          prompt: {
            vi: 'Chị tôi nấu ăn giỏi.',
            en: 'My older sister is good at cooking.'
          },
          ja: '{姉|あね}は {料|りょう}{理|り}を {作|つく}る のが {上|じょう}{手|ず}です。'
        },
        {
          prompt: {
            vi: 'Tôi thích đi dạo dọc bờ biển vào buổi sáng.',
            en: 'I like walking along the coast in the morning.'
          },
          ja: '{朝|あさ} {海|かい}{岸|がん}を {歩|ある}く のが {好|す}きです。'
        },
        {
          prompt: {
            vi: 'Tôi dọn dẹp phòng rất kém.',
            en: "I'm bad at tidying up my room."
          },
          ja: '{私|わたし}は {部|へ}{屋|や}を {片|かた}づける のが {下|へ}{手|た}です。'
        },
        {
          prompt: {
            vi: 'Tôi viết chữ Hán vẫn còn kém.',
            en: "I'm still bad at writing kanji."
          },
          ja: '{漢|かん}{字|じ}を {書|か}く のが まだ {下|へ}{手|た}です。'
        },
        {
          prompt: {
            vi: 'Mẹ tôi thích trồng hoa.',
            en: 'My mother likes growing flowers.'
          },
          ja: '{母|はは}は {花|はな}を {育|そだ}てる のが {好|す}きです。'
        },
        {
          prompt: {
            vi: 'Bố tôi hát hay.',
            en: 'My father is good at singing songs.'
          },
          ja: '{父|ちち}は {歌|うた}を {歌|うた}う のが {上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'V-plain の に なれます / {忘|わす}れます',

      items: [
        {
          prompt: {
            vi: 'Tôi đã quen với việc dậy sớm rồi.',
            en: "I've already gotten used to getting up early in the morning."
          },
          ja: '{朝|あさ} {早|はや}く {起|お}きる のに もう {慣|な}れました。'
        },
        {
          prompt: {
            vi: 'Tôi quên tắt điều hòa.',
            en: 'I forgot to turn off the air conditioner. (use 電源)'
          },
          ja: 'エアコンの {電|でん}{源|げん}を {切|き}る のを {忘|わす}れました。'
        },
        {
          prompt: {
            vi: 'Đừng quên đóng dấu vào giấy tờ nhé.',
            en: "Please don't forget to stamp your seal on the documents."
          },
          ja: '{書|しょ}{類|るい}に {判|はん}{子|こ}を {押|お}す のを {忘|わす}れないで ください。'
        },
        {
          prompt: {
            vi: 'Tôi mãi không quen được với việc đi tàu chật kín người.',
            en: "I just can't get used to riding packed trains."
          },
          ja: '{満|まん}{員|いん}{電|でん}{車|しゃ}に {乗|の}る のに なかなか {慣|な}れません。'
        },
        {
          prompt: {
            vi: 'Tôi quên béng việc nộp bài tập.',
            en: 'I completely forgot to hand in my homework.'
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
            vi: 'Anh có biết anh Tanaka tháng sau cưới không?',
            en: 'Do you know that Mr. Tanaka is getting married next month?'
          },
          ja: '{田|た}{中|なか}さんが {来|らい}{月|げつ} {結|けっ}{婚|こん}する のを {知|し}っていますか。'
        },
        {
          prompt: {
            vi: 'Anh có biết trước ga mới mở một cửa hàng không?',
            en: 'Do you know that a new store opened in front of the station?'
          },
          ja: '{駅|えき}{前|まえ}に {新|あたら}しい {店|みせ}が できた のを {知|し}っていますか。'
        },
        {
          prompt: {
            vi: 'Anh có biết giờ học ngày mai được nghỉ không?',
            en: 'Do you know that there is no class tomorrow? (use 休み)'
          },
          ja: 'あしたの {授|じゅ}{業|ぎょう}が {休|やす}みな のを {知|し}っていますか。'
        },
        {
          prompt: {
            vi: 'Anh có biết anh Yamada đang nằm viện không?',
            en: 'Do you know that Mr. Yamada is in the hospital?'
          },
          ja: '{山|やま}{田|だ}さんが {入|にゅう}{院|いん}している のを {知|し}っていますか。'
        },
        {
          prompt: {
            vi: 'Anh có biết làng này chỉ có một trường tiểu học không?',
            en: 'Do you know that this village has only one elementary school?'
          },
          ja: 'この {村|むら}に {小|しょう}{学|がっ}{校|こう}が {一|ひと}つしか ない のを {知|し}っていますか。'
        },
        {
          prompt: {
            vi: 'Anh có biết trưởng phòng sắp chuyển công tác không? ...Không, tôi không biết.',
            en: "Do you know that the department manager is being transferred? ...No, I didn't know."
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
            vi: 'Hồi tiểu học tôi hay bơi ở sông.',
            en: 'When I was in elementary school, I often swam in the river.'
          },
          ja: '{小|しょう}{学|がっ}{校|こう}の {時|とき}、よく {川|かわ}で {泳|およ}ぎました。'
        },
        {
          prompt: {
            vi: 'Hồi cấp hai tôi ở câu lạc bộ quần vợt.',
            en: 'When I was in junior high school, I was in the tennis club.'
          },
          ja: '{中|ちゅう}{学|がっ}{校|こう}の {時|とき}、テニス{部|ぶ}に {入|はい}って いました。'
        },
        {
          prompt: {
            vi: 'Khi về trước người khác thì nói "Osaki ni shitsurei shimasu".',
            en: 'When you go home before others, you say "Osaki ni shitsurei shimasu."'
          },
          ja: '{先|さき}に {帰|かえ}る {時|とき}は、「お{先|さき}に {失|しつ}{礼|れい}します」と {言|い}います。'
        },
        {
          prompt: {
            vi: 'Hồi nhỏ tôi hay chơi ở công viên này.',
            en: 'When I was a child, I often played in this park.'
          },
          ja: '{子|こ}どもの {時|とき}、この {公|こう}{園|えん}で よく {遊|あそ}びました。'
        },
        {
          prompt: {
            vi: 'Cặp song sinh trông rất giống nhau. Lần đầu gặp, tôi không phân biệt được ai là ai.',
            en: "The twins look very much alike. When I first met them, I couldn't tell which was which."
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
            vi: 'Chị em giống nhau nhưng tính cách khác.',
            en: 'Even though the sisters look alike, their personalities are different.'
          },
          ja: '{姉|しま}{妹|い}は {似|に}ている のに、{性|せい}{格|かく}が {違|ちが}います。'
        },
        {
          prompt: {
            vi: 'Trông thì hiền lành vậy mà thật ra rất cứng cỏi.',
            en: 'Even though she looks quiet, she is actually strong-willed.'
          },
          ja: '{見|み}た {目|め}は おとなしい のに、{実|じつ}は {気|き}が {強|つよ}いです。'
        },
        {
          prompt: {
            vi: 'Đã hứa rồi vậy mà anh ấy không đến.',
            en: "Even though he promised, he didn't come."
          },
          ja: '{約|やく}{束|そく}した のに、{彼|かれ}は {来|き}ませんでした。'
        },
        {
          prompt: {
            vi: 'Là sinh đôi vậy mà tính cách khác hẳn nhau.',
            en: 'Even though they are twins, their personalities are completely different.'
          },
          ja: '{双|ふた}{子|ご}なのに、{性|せい}{格|かく}が ぜんぜん {違|ちが}います。'
        },
        {
          prompt: {
            vi: 'Tôi đã giải thích bao nhiêu lần vậy mà chẳng ai nghe.',
            en: 'Even though I explained it many times, nobody is listening.'
          },
          ja: '{何|なん}{度|ど}も {説|せつ}{明|めい}した のに、だれも {聞|き}いて いません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi thích dọn dẹp.',
        en: 'I like organizing things. (explaining, use んです)'
      },
      ja: '{整|せい}{理|り}する のが {好|す}き なんです。'
    },
    {
      prompt: {
        vi: 'Tôi xin phép về trước.',
        en: 'Excuse me for leaving before you.'
      },
      ja: 'お{先|さき}に {失|しつ}{礼|れい}します。'
    }
  ]
};
