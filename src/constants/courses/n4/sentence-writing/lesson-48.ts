import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson48SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-させる',
      items: [
        {
          prompt: {
            vi: 'Tôi cho bọn trẻ tự do chơi trong công viên.',
            en: "I'll let the children play freely in the park."
          },
          ja: '{子|こ}どもたちを {公|こう}{園|えん}で {自|じ}{由|ゆう}に {遊|あそ}ばせます。'
        },
        {
          prompt: {
            vi: 'Mẹ bắt bọn trẻ ăn rau mỗi ngày.',
            en: 'My mother makes the children eat vegetables every day.'
          },
          ja: '{母|はは}は {子|こ}どもに {毎|まい}{日|にち} {野|や}{菜|さい}を {食|た}べさせます。'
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
            vi: 'Trưởng phòng bắt nhân viên làm việc đến khuya mỗi tối.',
            en: 'The department manager makes the employees work until late every night.'
          },
          ja: '{部|ぶ}{長|ちょう}は {社|しゃ}{員|いん}を {毎|まい}{晩|ばん} {遅|おそ}くまで {働|はたら}かせます。'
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
