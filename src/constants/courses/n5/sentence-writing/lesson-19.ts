import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson19SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-た',
      items: [
        {
          prompt: { vi: 'Năm ngoái tôi leo núi Phú Sĩ. (nói thân mật)' },
          ja: '{去|きょ}{年|ねん}、{富|ふ}{士|じ}{山|さん}に{登|のぼ}った。'
        },
        {
          prompt: { vi: 'Hôm qua tôi ở khách sạn gần ga. (nói thân mật)' },
          ja: 'きのう{駅|えき}の{近|ちか}くのホテルに{泊|と}まった。'
        },
        {
          prompt: { vi: 'Hôm qua tôi dọn phòng. (nói thân mật)' },
          ja: 'きのう{部|へ}{屋|や}を{掃|そう}{除|じ}した。'
        },
        {
          prompt: { vi: 'Sáng nay tôi giặt đồ. (nói thân mật)' },
          ja: '{今|け}{朝|さ}、{洗|せん}{濯|たく}した。'
        },
        {
          prompt: { vi: 'Hôm qua tôi chơi gôn. (nói thân mật)' },
          ja: 'きのうゴルフをした。'
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',

      items: [
        {
          prompt: { vi: 'Anh/chị đã từng leo núi Phú Sĩ chưa?' },
          ja: '{富|ふ}{士|じ}{山|さん}に{登|のぼ}ったことがありますか？'
        },
        {
          prompt: { vi: 'Anh đã từng trượt tuyết chưa? ...Rồi, một lần.' },
          ja: 'スキーをしたことがありますか？……はい、{一|いち}{度|ど}あります。'
        },
        {
          prompt: { vi: 'Anh/chị đã từng nghỉ lại khách sạn ở Kyoto chưa?' },
          ja: '{京|きょう}{都|と}のホテルに{泊|と}まったことがありますか？'
        },
        {
          prompt: { vi: 'Anh/chị đã từng xem vật Sumo chưa?' },
          ja: '{相|す}{撲|もう}を{見|み}たことがありますか？'
        },
        {
          prompt: { vi: 'Anh/chị đã từng làm trà đạo chưa?' },
          ja: 'お{茶|ちゃ}をしたことがありますか？'
        },
        {
          prompt: { vi: 'Anh đã từng cưỡi ngựa chưa? ...Chưa, chưa lần nào.' },
          ja: '{馬|うま}に{乗|の}ったことがありますか？……いいえ、{一|いち}{度|ど}もありません。'
        }
      ]
    },
    {
      pattern: 'V-たり、V-たり します',
      items: [
        {
          prompt: { vi: 'Ngày nghỉ thì tôi dọn dẹp, giặt giũ, v.v.' },
          ja: '{休|やす}みの{日|ひ}は{掃|そう}{除|じ}したり、{洗|せん}{濯|たく}したりします。'
        },
        {
          prompt: { vi: 'Cuối tuần tôi chơi gôn, làm trà đạo, v.v.' },
          ja: '{週|しゅう}{末|まつ}はゴルフをしたり、お{茶|ちゃ}をしたりします。'
        },
        {
          prompt: { vi: 'Tháng trước tôi bơi ở biển, leo núi, v.v.' },
          ja: '{先|せん}{月|げつ}、{海|うみ}で{泳|およ}いだり、{山|やま}に{登|のぼ}ったりしました。'
        },
        {
          prompt: { vi: 'Hôm qua tôi xem vật Sumo, học tiếng Nhật, v.v.' },
          ja: 'きのう{相|す}{撲|もう}を{見|み}たり、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}したりしました。'
        },
        {
          prompt: { vi: 'Chủ nhật tôi đọc sách, nghe nhạc, v.v.' },
          ja: '{日|にち}{曜|よう}{日|び}は{本|ほん}を{読|よ}んだり、{音|おん}{楽|がく}を{聞|き}いたりします。'
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に / N に なります',
      items: [
        {
          prompt: { vi: 'Tôi dần buồn ngủ rồi.' },
          ja: 'だんだん{眠|ねむ}くなりました。'
        },
        {
          prompt: { vi: 'Em trai tôi đã mạnh lên.' },
          ja: '{弟|おとうと}は{強|つよ}くなりました。'
        },
        {
          prompt: { vi: 'Anh Miller giỏi tiếng Nhật lên rồi.' },
          ja: 'ミラーさんは{日|に}{本|ほん}{語|ご}が{上|じょう}{手|ず}になりました。'
        },
        {
          prompt: { vi: 'Em gái tôi tháng sau tròn 18 tuổi.' },
          ja: '{妹|いもうと}は{来|らい}{月|げつ}、{18歳|じゅうはっさい}になります。'
        },
        {
          prompt: { vi: 'Trời lạnh dần rồi.' },
          ja: 'だんだん{寒|さむ}くなりました。'
        },
        {
          prompt: { vi: 'Tôi uống thuốc rồi khỏe lại.' },
          ja: '{薬|くすり}を{飲|の}んで、{元|げん}{気|き}になりました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Cạn ly! / Nâng ly!' },
      ja: '{乾|かん}{杯|ぱい}'
    },
    {
      prompt: { vi: 'Việc đó thì quá sức.' },
      ja: 'それは{無|む}{理|り}です。'
    },
    {
      prompt: { vi: 'Rau thì tốt cho sức khỏe.' },
      ja: '{野|や}{菜|さい}は{体|からだ}にいいです。'
    },
    {
      prompt: { vi: 'Đúng vậy nhỉ. / Tôi cũng thấy thế.' },
      ja: 'そうですね。'
    }
  ]
};
