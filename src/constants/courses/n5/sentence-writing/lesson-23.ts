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
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ と',
      items: [
        {
          prompt: {
            vi: 'Bấm nút này thì tiền thừa sẽ ra.',
            en: 'When you press this button, your change comes out.'
          },
          ja: 'このボタンを{押|お}すと、お{釣|つ}りが{出|で}ます。'
        },
        {
          prompt: {
            vi: 'Qua cầu là có bãi đỗ xe.',
            en: 'When you cross the bridge, there is a parking lot.'
          },
          ja: '{橋|はし}を{渡|わた}ると、{駐|ちゅう}{車|しゃ}{場|じょう}があります。'
        }
      ]
    },
    {
      pattern: 'N が Adj／V',
      items: [
        {
          prompt: {
            vi: 'Nước nóng không ra. (nói điều mình đang thấy)',
            en: "The hot water isn't coming out. (saying what you see)"
          },
          ja: 'お{湯|ゆ}が{出|で}ません。'
        },
        {
          prompt: {
            vi: 'Tiếng tivi nhỏ nhỉ. (nói điều mình đang nghe thấy)',
            en: "The sound on the TV is low, isn't it? (use 小さい)"
          },
          ja: 'テレビの{音|おと}が{小|ちい}さいですね。'
        }
      ]
    },
    {
      pattern: 'N を V (movement)',
      items: [
        {
          prompt: {
            vi: 'Hãy rẽ phải ở góc đường thứ hai.',
            en: 'Please turn right at the second corner.'
          },
          ja: '{二|ふた}つ{目|め}の{角|かど}を{右|みぎ}へ{曲|ま}がってください。'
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
