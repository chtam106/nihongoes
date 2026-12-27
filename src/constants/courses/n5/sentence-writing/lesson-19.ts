import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson19SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-た',
      items: [
        {
          prompt: {
            vi: 'Năm ngoái tôi leo núi Phú Sĩ. (nói thân mật)',
            en: 'I climbed Mount Fuji last year. (casual)'
          },
          ja: '{去|きょ}{年|ねん}、{富|ふ}{士|じ}{山|さん}に{登|のぼ}った。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi ở khách sạn gần ga. (nói thân mật)',
            en: 'I stayed at a hotel near the station yesterday. (casual)'
          },
          ja: 'きのう{駅|えき}の{近|ちか}くのホテルに{泊|と}まった。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi dọn phòng. (nói thân mật)',
            en: 'I cleaned my room yesterday. (casual)'
          },
          ja: 'きのう{部|へ}{屋|や}を{掃|そう}{除|じ}した。'
        },
        {
          prompt: {
            vi: 'Sáng nay tôi giặt đồ. (nói thân mật)',
            en: 'I did the laundry this morning. (casual)'
          },
          ja: '{今|け}{朝|さ}、{洗|せん}{濯|たく}した。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi chơi gôn. (nói thân mật)',
            en: 'I played golf yesterday. (casual)'
          },
          ja: 'きのうゴルフをした。'
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',

      items: [
        {
          prompt: {
            vi: 'Anh/chị đã từng leo núi Phú Sĩ chưa?',
            en: 'Have you ever climbed Mount Fuji?'
          },
          ja: '{富|ふ}{士|じ}{山|さん}に{登|のぼ}ったことがありますか？'
        },
        {
          prompt: {
            vi: 'Anh đã từng trượt tuyết chưa? ...Rồi, một lần.',
            en: 'Have you ever skied? ...Yes, once.'
          },
          ja: 'スキーをしたことがありますか？……はい、{一|いち}{度|ど}あります。'
        },
        {
          prompt: {
            vi: 'Anh/chị đã từng nghỉ lại khách sạn ở Kyoto chưa?',
            en: 'Have you ever stayed at a hotel in Kyoto?'
          },
          ja: '{京|きょう}{都|と}のホテルに{泊|と}まったことがありますか？'
        },
        {
          prompt: {
            vi: 'Anh/chị đã từng xem vật Sumo chưa?',
            en: 'Have you ever watched sumo?'
          },
          ja: '{相|す}{撲|もう}を{見|み}たことがありますか？'
        },
        {
          prompt: {
            vi: 'Anh/chị đã từng thử trà đạo chưa?',
            en: 'Have you ever done the tea ceremony?'
          },
          ja: 'お{茶|ちゃ}をしたことがありますか？'
        },
        {
          prompt: {
            vi: 'Anh đã từng cưỡi ngựa chưa? ...Chưa, chưa lần nào.',
            en: 'Have you ever ridden a horse? ...No, never.'
          },
          ja: '{馬|うま}に{乗|の}ったことがありますか？……いいえ、{一|いち}{度|ど}もありません。'
        }
      ]
    },
    {
      pattern: 'V-たり、V-たり します',
      items: [
        {
          prompt: {
            vi: 'Ngày nghỉ tôi dọn dẹp, giặt giũ, v.v.',
            en: 'On my days off I do things like cleaning and laundry.'
          },
          ja: '{休|やす}みの{日|ひ}は{掃|そう}{除|じ}したり、{洗|せん}{濯|たく}したりします。'
        },
        {
          prompt: {
            vi: 'Cuối tuần tôi chơi gôn, làm trà đạo, v.v.',
            en: 'On weekends I do things like playing golf and doing the tea ceremony.'
          },
          ja: '{週|しゅう}{末|まつ}はゴルフをしたり、お{茶|ちゃ}をしたりします。'
        },
        {
          prompt: {
            vi: 'Tháng trước tôi bơi ở biển, leo núi, v.v.',
            en: 'Last month I did things like swimming in the sea and climbing mountains.'
          },
          ja: '{先|せん}{月|げつ}、{海|うみ}で{泳|およ}いだり、{山|やま}に{登|のぼ}ったりしました。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi xem vật Sumo, học tiếng Nhật, v.v.',
            en: 'Yesterday I did things like watching sumo and studying Japanese.'
          },
          ja: 'きのう{相|す}{撲|もう}を{見|み}たり、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}したりしました。'
        },
        {
          prompt: {
            vi: 'Chủ nhật tôi đọc sách, nghe nhạc, v.v.',
            en: 'On Sundays I do things like reading books and listening to music.'
          },
          ja: '{日|にち}{曜|よう}{日|び}は{本|ほん}を{読|よ}んだり、{音|おん}{楽|がく}を{聞|き}いたりします。'
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に / N に なります',
      items: [
        {
          prompt: {
            vi: 'Tôi thấy buồn ngủ dần rồi.',
            en: 'I gradually got sleepy.'
          },
          ja: 'だんだん{眠|ねむ}くなりました。'
        },
        {
          prompt: {
            vi: 'Em trai tôi đã mạnh lên.',
            en: 'My younger brother has gotten stronger.'
          },
          ja: '{弟|おとうと}は{強|つよ}くなりました。'
        },
        {
          prompt: {
            vi: 'Anh Miller giỏi tiếng Nhật lên rồi.',
            en: 'Mr. Miller has gotten good at Japanese.'
          },
          ja: 'ミラーさんは{日|に}{本|ほん}{語|ご}が{上|じょう}{手|ず}になりました。'
        },
        {
          prompt: {
            vi: 'Em gái tôi tháng sau tròn 18 tuổi.',
            en: 'My younger sister will turn 18 next month.'
          },
          ja: '{妹|いもうと}は{来|らい}{月|げつ}、{１８歳|じゅうはっさい}になります。'
        },
        {
          prompt: {
            vi: 'Trời lạnh dần rồi.',
            en: 'It has gradually gotten cold.'
          },
          ja: 'だんだん{寒|さむ}くなりました。'
        },
        {
          prompt: {
            vi: 'Tôi uống thuốc rồi khỏe lại.',
            en: 'I took medicine and got well.'
          },
          ja: '{薬|くすり}を{飲|の}んで、{元|げん}{気|き}になりました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cạn ly! / Nâng ly!',
        en: 'Cheers!'
      },
      ja: '{乾|かん}{杯|ぱい}'
    },
    {
      prompt: {
        vi: 'Việc đó thì quá sức.',
        en: "That's too much. (it can't be done)"
      },
      ja: 'それは{無|む}{理|り}です。'
    },
    {
      prompt: {
        vi: 'Rau tốt cho sức khỏe.',
        en: 'Vegetables are good for your health.'
      },
      ja: '{野|や}{菜|さい}は{体|からだ}にいいです。'
    },
    {
      prompt: {
        vi: 'Đúng vậy nhỉ. / Tôi cũng thấy thế.',
        en: "That's true. / I agree."
      },
      ja: 'そうですね。'
    }
  ]
};
