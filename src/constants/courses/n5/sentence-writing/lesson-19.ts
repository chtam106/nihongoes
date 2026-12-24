import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson19SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-た',
      items: [
        {
          prompt: {
            en: 'I climbed Mt. Fuji last year. (casual)',
            vi: 'Năm ngoái tôi đã leo núi Phú Sĩ. (nói thân mật)'
          },
          ja: '{去|きょ}{年|ねん} {富|ふ}{士|じ}{山|さん}に {登|のぼ}った。'
        },
        {
          prompt: {
            en: 'Yesterday I stayed at a hotel near the station. (casual)',
            vi: 'Hôm qua tôi ở khách sạn gần ga. (nói thân mật)'
          },
          ja: 'きのう {駅|えき}の {近|ちか}くの ホテルに {泊|と}まった。'
        },
        {
          prompt: {
            en: 'I cleaned my room yesterday. (casual)',
            vi: 'Hôm qua tôi đã dọn phòng. (nói thân mật)'
          },
          ja: 'きのう {部|へ}{屋|や}を {掃|そう}{除|じ}した。'
        },
        {
          prompt: {
            en: 'I did the laundry this morning. (casual)',
            vi: 'Sáng nay tôi đã giặt đồ. (nói thân mật)'
          },
          ja: '{今|け}{朝|さ} {洗|せん}{濯|たく}した。'
        },
        {
          prompt: {
            en: 'I played golf yesterday. (casual)',
            vi: 'Hôm qua tôi đã chơi gôn. (nói thân mật)'
          },
          ja: 'きのう ゴルフを した。'
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',

      items: [
        {
          prompt: {
            en: 'Have you ever climbed Mt. Fuji?',
            vi: 'Anh/chị đã từng leo núi Phú Sĩ chưa?'
          },
          ja: '{富|ふ}{士|じ}{山|さん}に {登|のぼ}った ことが ありますか。'
        },
        {
          prompt: {
            en: 'Have you ever been skiing? ...Yes, once.',
            vi: 'Anh đã từng trượt tuyết chưa? ...Rồi, một lần.'
          },
          ja: 'スキーを した ことが ありますか。……はい、{一|いち}{度|ど} あります。'
        },
        {
          prompt: {
            en: 'Have you ever stayed at a hotel in Kyoto?',
            vi: 'Anh/chị đã từng ở khách sạn ở Kyoto chưa?'
          },
          ja: '{京|きょう}{都|と}の ホテルに {泊|と}まった ことが ありますか。'
        },
        {
          prompt: { en: 'Have you ever watched sumo?', vi: 'Anh/chị đã từng xem vật Sumo chưa?' },
          ja: '{相|す}{撲|もう}を {見|み}た ことが ありますか。'
        },
        {
          prompt: {
            en: 'Have you ever done tea ceremony?',
            vi: 'Anh/chị đã từng làm trà đạo chưa?'
          },
          ja: 'お{茶|ちゃ}を した ことが ありますか。'
        },
        {
          prompt: {
            en: 'Have you ever ridden a horse? ...No, never.',
            vi: 'Anh đã từng cưỡi ngựa chưa? ...Chưa, chưa lần nào.'
          },
          ja: '{馬|うま}に {乗|の}った ことが ありますか。……いいえ、{一|いち}{度|ど}も ありません。'
        }
      ]
    },
    {
      pattern: 'V-たり、V-たり します',
      items: [
        {
          prompt: {
            en: 'On days off I do things like clean and do laundry.',
            vi: 'Ngày nghỉ thì tôi dọn nhà, giặt quần áo, v.v.'
          },
          ja: '{休|やす}みの {日|ひ}は {掃|そう}{除|じ}を したり、{洗|せん}{濯|たく}を したり します。'
        },
        {
          prompt: {
            en: 'On the weekend I do things like play golf and do tea ceremony.',
            vi: 'Cuối tuần tôi chơi gôn, làm trà đạo, v.v.'
          },
          ja: '{週|しゅう}{末|まつ}は ゴルフを したり、お{茶|ちゃ}を したり します。'
        },
        {
          prompt: {
            en: 'During summer vacation I did things like swim in the sea and climb mountains.',
            vi: 'Kỳ nghỉ hè tôi đã đi bơi ở biển, leo núi...'
          },
          ja: '{夏|なつ}{休|やす}みは {海|うみ}で {泳|およ}いだり、{山|やま}に {登|のぼ}ったり しました。'
        },
        {
          prompt: {
            en: 'Yesterday I did things like watch sumo and practice Japanese.',
            vi: 'Hôm qua tôi xem vật Sumo, luyện tiếng Nhật, v.v.'
          },
          ja: 'きのう {相|す}{撲|もう}を {見|み}たり、{日|に}{本|ほん}{語|ご}の {練|れん}{習|しゅう}を したり しました。'
        },
        {
          prompt: {
            en: 'On Sundays I do things like read books and listen to music.',
            vi: 'Chủ nhật tôi đọc sách, nghe nhạc...'
          },
          ja: '{日|にち}{曜|よう}{日|び}は {本|ほん}を {読|よ}んだり、{音|おん}{楽|がく}を {聞|き}いたり します。'
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に / N に なります',
      items: [
        {
          prompt: { en: 'I ate lunch and got sleepy.', vi: 'Ăn trưa xong tôi buồn ngủ.' },
          ja: '{昼|ひる}ごはんを {食|た}べて、{眠|ねむ}く なりました。'
        },
        {
          prompt: {
            en: 'I practiced every day and got stronger.',
            vi: 'Ngày nào cũng luyện tập nên tôi đã mạnh lên.'
          },
          ja: '{毎|まい}{日|にち} {練|れん}{習|しゅう}して、{強|つよ}く なりました。'
        },
        {
          prompt: { en: 'My eyesight has gotten worse.', vi: 'Mắt tôi kém đi rồi.' },
          ja: '{目|め}が {悪|わる}く なりました。'
        },
        {
          prompt: { en: 'It will soon become summer.', vi: 'Sắp đến mùa hè.' },
          ja: 'もうすぐ {夏|なつ}に なります。'
        },
        {
          prompt: {
            en: 'My condition is gradually getting better.',
            vi: 'Tôi khỏe dần lên rồi.'
          },
          ja: '{調|ちょう}{子|し}が だんだん よく なりました。'
        },
        {
          prompt: {
            en: 'I took the medicine and got better.',
            vi: 'Uống thuốc xong tôi đã khỏe lại.'
          },
          ja: '{薬|くすり}を {飲|の}んで、{元|げん}{気|き}に なりました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Cheers!', vi: 'Cạn ly! / Nâng ly!' },
      ja: '{乾|かん}{杯|ぱい}'
    },
    {
      prompt: {
        en: 'diet (go on a diet)',
        vi: 'việc ăn kiêng, chế độ giảm cân'
      },
      ja: 'ダイエット'
    },
    {
      prompt: { en: 'excessive, impossible', vi: 'không thể, quá sức' },
      ja: '{無|む}{理|り}です。'
    },
    {
      prompt: { en: "good for one's health", vi: 'tốt cho sức khỏe' },
      ja: '{体|からだ}に いい'
    },
    {
      prompt: { en: 'Yes, that is right. / I agree.', vi: 'Đúng vậy nhỉ. / Tôi cũng thấy thế.' },
      ja: 'そうですね。'
    }
  ]
};
