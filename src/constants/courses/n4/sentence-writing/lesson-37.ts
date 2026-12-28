import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson37SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N1 は N2 に V-passive',
      items: [
        {
          prompt: {
            vi: 'Tôi được giáo viên khen.',
            en: 'I was praised by my teacher.'
          },
          ja: '{先|せん}{生|せい}に{褒|ほ}められました。'
        },
        {
          prompt: {
            vi: 'Tôi được anh Suzuki mời đến tiệc sinh nhật.',
            en: 'I was invited to a birthday party by Mr. Suzuki.'
          },
          ja: '{鈴|すず}{木|き}さんに{誕|たん}{生|じょう}{日|び}のパーティーに{招|しょう}{待|たい}されました。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 に N3 を V-passive',
      items: [
        {
          prompt: {
            vi: 'Tôi bị kẻ trộm lấy cắp túi.',
            en: 'I had my bag stolen by a thief.'
          },
          ja: '{泥|どろ}{棒|ぼう}にかばんをとられました。'
        },
        {
          prompt: {
            vi: 'Tôi bị ai đó dẫm vào chân.',
            en: 'I had my foot stepped on by someone.'
          },
          ja: 'だれかに{足|あし}を{踏|ふ}まれました。'
        }
      ]
    },
    {
      pattern: 'N が / は V-passive (event)',
      items: [
        {
          prompt: {
            vi: 'Năm sau một hội nghị quốc tế sẽ được tổ chức ở Tokyo.',
            en: 'Next year, an international conference will be held in Tokyo.'
          },
          ja: '{来|らい}{年|ねん}、{東|とう}{京|きょう}で{国|こく}{際|さい}{会|かい}{議|ぎ}が{行|おこな}われます。'
        },
        {
          prompt: {
            vi: 'Cuốn sách này được dịch sang tiếng gì?',
            en: 'What language was this book translated into?'
          },
          ja: 'この{本|ほん}は{何|なに}{語|ご}に{翻|ほん}{訳|やく}されましたか？'
        }
      ]
    },
    {
      pattern: 'N から / N で {作|つく}ります',

      items: [
        {
          prompt: {
            vi: 'Bia được làm từ lúa mạch. (dùng thể bị động)',
            en: 'Beer is made from barley. (passive)'
          },
          ja: 'ビールは{麦|むぎ}から{造|つく}られます。'
        },
        {
          prompt: {
            vi: 'Tôi đã làm con búp bê này bằng giấy.',
            en: 'I made this doll out of paper.'
          },
          ja: 'この{人|にん}{形|ぎょう}は{紙|かみ}で{作|つく}りました。'
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      items: [
        {
          prompt: {
            vi: 'Đây là gạo dùng làm nguyên liệu.',
            en: 'This is the rice used as the raw material.'
          },
          ja: 'これが{原|げん}{料|りょう}の{米|こめ}です。'
        },
        {
          prompt: {
            vi: 'Tôi đi dạo với chú chó cưng.',
            en: 'I take a walk with my pet dog.'
          },
          ja: 'ペットの{犬|いぬ}と{散|さん}{歩|ぽ}します。'
        }
      ]
    },
    {
      pattern: 'この / その / あの ＋ N (position)',
      items: [
        {
          prompt: {
            vi: 'Cái hộp đẹp quá. Trong đó có gì vậy?',
            en: 'What a pretty box. What is in it?'
          },
          ja: 'きれいな{箱|はこ}ですね。その{中|なか}に{何|なに}が{入|はい}っていますか？'
        },
        {
          prompt: {
            vi: 'Trong công viên có một cái cây to. Tôi luôn đọc sách ở dưới đó.',
            en: 'There is a big tree in the park. I always read under it.'
          },
          ja: '{公|こう}{園|えん}に{大|おお}きい{木|き}があります。いつもその{下|した}で{本|ほん}を{読|よ}みます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tốt quá rồi nhỉ. (mừng cho người kia vì việc đã xong tốt đẹp)',
        en: "That's great. (you are happy for someone because things turned out well)"
      },
      ja: 'よかったですね。'
    },
    {
      prompt: {
        vi: 'Có vào được trong đó không? (chỉ vào tòa nhà đằng kia)',
        en: 'Can we go in there? (pointing at a building over there)'
      },
      ja: 'あの{中|なか}に{入|はい}れますか？'
    },
    {
      prompt: {
        vi: 'Không có một con nào cả. (con chuột)',
        en: "There isn't a single one. (mice)"
      },
      ja: '{１匹|いっぴき}もいません。'
    }
  ]
};
