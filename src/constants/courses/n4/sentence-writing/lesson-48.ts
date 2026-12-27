import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson48SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-させる',
      items: [
        {
          prompt: {
            vi: 'Bố mẹ bắt học sinh tiểu học đi học thêm.',
            en: 'Parents make elementary school students go to cram school.'
          },
          ja: '{親|おや}は {小|しょう}{学|がく}{生|せい}を {塾|じゅく}へ {行|い}かせます。'
        },
        {
          prompt: {
            vi: 'Tôi cho bọn trẻ tự do chơi trong công viên.',
            en: "I'll let the children play freely in the park."
          },
          ja: '{子|こ}どもたちを {公|こう}{園|えん}で {自|じ}{由|ゆう}に {遊|あそ}ばせます。'
        },
        {
          prompt: {
            vi: 'Thầy giáo bắt học sinh luyện viết thư pháp.',
            en: 'The teacher makes the students practice calligraphy.'
          },
          ja: '{先|せん}{生|せい}は {生|せい}{徒|と}に {習|しゅう}{字|じ}を {練|れん}{習|しゅう}させます。'
        },
        {
          prompt: {
            vi: 'Mẹ bắt bọn trẻ ăn rau mỗi ngày.',
            en: 'My mother makes the children eat vegetables every day.'
          },
          ja: '{母|はは}は {子|こ}どもに {毎|まい}{日|にち} {野|や}{菜|さい}を {食|た}べさせます。'
        },
        {
          prompt: {
            vi: 'Tôi bảo con trai khiêng đồ nặng.',
            en: 'I had my son carry the heavy luggage.'
          },
          ja: '{息|むす}{子|こ}に {重|おも}い {荷|に}{物|もつ}を {運|はこ}ばせました。'
        }
      ]
    },
    {
      pattern: 'N を / N に (causee)',
      items: [
        {
          prompt: {
            vi: 'Thầy giáo bảo học sinh mang tập tài liệu lên phòng giáo viên.',
            en: "The teacher had a student deliver the file to the teachers' room."
          },
          ja: '{先|せん}{生|せい}は {生|せい}{徒|と}に ファイルを {職|しょく}{員|いん}{室|しつ}へ {届|とど}けさせました。'
        },
        {
          prompt: {
            vi: 'Bố mẹ bắt con làm bài tập trước bữa tối.',
            en: 'The parents make their child do homework before dinner.'
          },
          ja: '{親|おや}は {子|こ}どもに {夕|ゆう}{食|しょく}の {前|まえ}に {宿|しゅく}{題|だい}を させます。'
        },
        {
          prompt: {
            vi: 'Mẹ bảo chị gái trông em trai.',
            en: 'The mother has her daughter take care of her little brother.'
          },
          ja: '{母|はは}は {娘|むすめ}に {弟|おとうと}の {世|せ}{話|わ}を させます。'
        },
        {
          prompt: {
            vi: 'Trưởng phòng bắt nhân viên làm việc đến khuya mỗi tối.',
            en: 'The department manager makes the employees work until late every night.'
          },
          ja: '{部|ぶ}{長|ちょう}は {社|しゃ}{員|いん}を {毎|まい}{晩|ばん} {遅|おそ}くまで {働|はたら}かせます。'
        },
        {
          prompt: {
            vi: 'Thầy giáo cho học sinh viết bài văn.',
            en: 'The teacher had the students write an essay.'
          },
          ja: '{先|せん}{生|せい}は {生|せい}{徒|と}に {作|さく}{文|ぶん}を {書|か}かせました。'
        },
        {
          prompt: {
            vi: 'Nhiều bố mẹ cho con đi học thêm.',
            en: 'Many parents have their children attend cram school.'
          },
          ja: '{多|おお}くの {親|おや}が {子|こ}どもを {塾|じゅく}へ {通|かよ}わせています。'
        }
      ]
    },
    {
      pattern: 'V-させて いただけませんか',
      items: [
        {
          prompt: {
            vi: 'Mẹ tôi nằm viện, cho phép tôi nghỉ ba ngày được không ạ?',
            en: 'My mother is in the hospital, so could you let me take three days off?'
          },
          ja: '{母|はは}が {入|にゅう}{院|いん}したので、{３日|みっか}{間|かん} {休|やす}ませて いただけませんか。'
        },
        {
          prompt: {
            vi: 'Cho tôi ghi âm cuộc họp này được không?',
            en: 'Could you let me record this meeting?'
          },
          ja: 'この {会|かい}{議|ぎ}を {録|ろく}{音|おん}させて いただけませんか。'
        },
        {
          prompt: {
            vi: 'Việc đó để tôi làm được không ạ?',
            en: 'Could you let me do that job?'
          },
          ja: 'その {仕|し}{事|ごと}、{私|わたし}に やらせて いただけませんか。'
        },
        {
          prompt: {
            vi: 'Xin lỗi, cho tôi dùng nhờ điện thoại được không ạ?',
            en: 'Excuse me, could you let me use the phone?'
          },
          ja: 'すみませんが、{電|でん}{話|わ}を {使|つか}わせて いただけませんか。'
        },
        {
          prompt: {
            vi: 'Cho tôi đỗ xe ở đây được không ạ?',
            en: 'Could you let me park my car here?'
          },
          ja: 'ここに {車|くるま}を {止|と}めさせて いただけませんか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh chị có bận không ạ?',
        en: 'Are you busy? (polite, to someone above you)'
      },
      ja: 'お{忙|いそが}しいですか。'
    },
    {
      prompt: {
        vi: 'Không sao.',
        en: "That's fine. I don't mind."
      },
      ja: 'かまいません。'
    },
    {
      prompt: {
        vi: 'Điều đó hay quá nhỉ!',
        en: "That's a good thing, isn't it!"
      },
      ja: 'いい ことですね。'
    }
  ]
};
