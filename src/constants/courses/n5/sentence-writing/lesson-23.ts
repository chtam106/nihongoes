import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson23SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain form ＋ とき',

      items: [
        {
          prompt: {
            vi: 'Khi chạm vào máy, hãy cẩn thận.',
            en: 'Please be careful when you touch the machine.'
          },
          ja: '{機|き}{械|かい}に{触|さわ}るとき、{気|き}をつけてください。'
        },
        {
          prompt: {
            vi: 'Lúc rảnh, tôi đọc sách.',
            en: "When I'm free, I read books."
          },
          ja: '{暇|ひま}なとき、{本|ほん}を{読|よ}みます。'
        },
        {
          prompt: {
            vi: 'Khi về nước, tôi mua quà mang về. (mua lúc chưa về đến nơi)',
            en: 'When I go back to my country, I buy souvenirs. (bought before getting there)'
          },
          ja: '{国|くに}へ{帰|かえ}るとき、お{土|み}{産|やげ}を{買|か}います。'
        },
        {
          prompt: {
            vi: 'Khi không biết đường, tôi xem bản đồ.',
            en: "When I don't know the way, I look at a map."
          },
          ja: '{道|みち}がわからないとき、{地|ち}{図|ず}を{見|み}ます。'
        },
        {
          prompt: {
            vi: 'Hồi còn là sinh viên, tôi đã đi Nhật.',
            en: 'When I was a student, I went to Japan.'
          },
          ja: '{学|がく}{生|せい}のとき、{日|に}{本|ほん}へ{行|い}きました。'
        },
        {
          prompt: {
            vi: 'Lúc cô đơn, tôi nghe nhạc.',
            en: "When I'm lonely, I listen to music."
          },
          ja: '{寂|さび}しいとき、{音|おん}{楽|がく}を{聞|き}きます。'
        },
        {
          prompt: {
            vi: 'Khi về đến nhà, tôi nói "Tadaima".',
            en: 'When I get home, I say "Tadaima".'
          },
          ja: '{家|うち}へ{帰|かえ}ったとき、「ただいま」と{言|い}います。'
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ と',
      items: [
        {
          prompt: {
            vi: 'Vặn núm bên phải thì tiếng to lên.',
            en: 'When you turn the knob on the right, the sound gets louder.'
          },
          ja: '{右|みぎ}のつまみを{回|まわ}すと、{音|おと}が{大|おお}きくなります。'
        },
        {
          prompt: {
            vi: 'Bấm nút này thì tiền thừa sẽ ra.',
            en: 'When you press this button, your change comes out.'
          },
          ja: 'このボタンを{押|お}すと、お{釣|つ}りが{出|で}ます。'
        },
        {
          prompt: {
            vi: 'Cứ đến mùa hè là trời nóng lên.',
            en: 'When summer comes, it gets hot.'
          },
          ja: '{夏|なつ}になると、{暑|あつ}くなります。'
        },
        {
          prompt: {
            vi: 'Qua cầu là có bãi đỗ xe.',
            en: 'When you cross the bridge, there is a parking lot.'
          },
          ja: '{橋|はし}を{渡|わた}ると、{駐|ちゅう}{車|しゃ}{場|じょう}があります。'
        },
        {
          prompt: {
            vi: 'Rẽ phải là thấy nhà ga.',
            en: 'When you turn right, there is a station.'
          },
          ja: '{右|みぎ}へ{曲|ま}がると、{駅|えき}があります。'
        },
        {
          prompt: {
            vi: 'Bật đèn lên thì sẽ sáng.',
            en: 'When you turn on the light, it gets bright.'
          },
          ja: '{電|でん}{気|き}をつけると、{明|あか}るくなります。'
        }
      ]
    },
    {
      pattern: 'N が Adj／V',
      items: [
        {
          prompt: {
            vi: 'Máy không chạy. (nói điều mình đang thấy)',
            en: "The machine isn't working. (saying what you see; use 動きます)"
          },
          ja: '{機|き}{械|かい}が{動|うご}きません。'
        },
        {
          prompt: {
            vi: 'Đèn giao thông đã chuyển sang đỏ.',
            en: 'The traffic light turned red.'
          },
          ja: '{信|しん}{号|ごう}が{赤|あか}になりました。'
        },
        {
          prompt: {
            vi: 'Nước nóng không ra. (nói điều mình đang thấy)',
            en: "The hot water isn't coming out. (saying what you see)"
          },
          ja: 'お{湯|ゆ}が{出|で}ません。'
        },
        {
          prompt: {
            vi: 'Tiếng ti vi nhỏ nhỉ.',
            en: "The sound on the TV is low, isn't it? (use 小さい)"
          },
          ja: 'テレビの{音|おと}が{小|ちい}さいですね。'
        },
        {
          prompt: {
            vi: 'Đường tối nên anh cẩn thận nhé.',
            en: 'The road is dark, so please be careful.'
          },
          ja: '{道|みち}が{暗|くら}いですから、{気|き}をつけてください。'
        }
      ]
    },
    {
      pattern: 'N を V (movement)',
      items: [
        {
          prompt: {
            vi: 'Tôi đi bộ trên con đường này.',
            en: 'I walk along this road.'
          },
          ja: 'この{道|みち}を{歩|ある}きます。'
        },
        {
          prompt: {
            vi: 'Tôi qua cầu rồi đi dạo trong công viên.',
            en: 'I cross the bridge and take a walk in the park.'
          },
          ja: '{橋|はし}を{渡|わた}って、{公|こう}{園|えん}を{散|さん}{歩|ぽ}します。'
        },
        {
          prompt: {
            vi: 'Hãy rẽ phải ở góc đường thứ hai.',
            en: 'Please turn right at the second corner.'
          },
          ja: '{二|ふた}つ{目|め}の{角|かど}を{右|みぎ}へ{曲|ま}がってください。'
        },
        {
          prompt: {
            vi: 'Anh đi qua cây cầu này nhé.',
            en: 'Please cross this bridge.'
          },
          ja: 'この{橋|はし}を{渡|わた}ってください。'
        },
        {
          prompt: {
            vi: 'Sáng nào tôi cũng đi dạo trong công viên.',
            en: 'I take a walk in the park every morning.'
          },
          ja: '{毎|まい}{朝|あさ}、{公|こう}{園|えん}を{散|さん}{歩|ぽ}します。'
        }
      ]
    }
  ],
  phrases: []
};
