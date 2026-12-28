import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson15SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ても いいですか / V-ても いいです',
      items: [
        {
          prompt: {
            vi: 'Tôi xem catalog này được không?',
            en: 'May I look at this catalog?'
          },
          ja: 'このカタログを{見|み}てもいいですか？'
        },
        {
          prompt: {
            vi: 'Tôi chụp ảnh ở đây được không?',
            en: 'May I take photos here?'
          },
          ja: 'ここで{写|しゃ}{真|しん}を{撮|と}ってもいいですか？'
        }
      ]
    },
    {
      pattern: 'V-ては いけません',
      items: [
        {
          prompt: {
            vi: 'Không được đỗ xe ở đây.',
            en: 'You must not park here. (use 車)'
          },
          ja: 'ここに{車|くるま}を{止|と}めてはいけません。'
        },
        {
          prompt: {
            vi: 'Không được hút thuốc ở đây.',
            en: 'You must not smoke here.'
          },
          ja: 'ここでたばこを{吸|す}ってはいけません。'
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị có biết số điện thoại của anh Yamada không? ...Không, tôi không biết.',
            en: "Do you know Mr. Yamada's phone number? ...No, I don't."
          },
          ja: '{山|やま}{田|だ}さんの{電|でん}{話|わ}{番|ばん}{号|ごう}を{知|し}っていますか？……いいえ、{知|し}りません。'
        },
        {
          prompt: {
            vi: 'Chị Kimura đã có gia đình chưa? ...Rồi, chị ấy đã có gia đình.',
            en: 'Is Ms. Kimura married? ...Yes, she is married.'
          },
          ja: '{木|き}{村|むら}さんは{結|けっ}{婚|こん}していますか？……はい、{結|けっ}{婚|こん}しています。'
        }
      ]
    },
    {
      pattern: 'V-ています (occupation)',
      items: [
        {
          prompt: {
            vi: 'Chị gái tôi bán quần áo ở cửa hàng bách hóa.',
            en: 'My older sister sells clothes at a department store.'
          },
          ja: '{姉|あね}はデパートで{服|ふく}を{売|う}っています。'
        },
        {
          prompt: {
            vi: 'Chị Lin nghiên cứu kinh tế ở trường đại học.',
            en: 'Ms. Lin does research in economics at a university.'
          },
          ja: 'リンさんは{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}しています。'
        }
      ]
    },
    {
      pattern: 'N に V',
      items: [
        {
          prompt: {
            vi: 'Trời lạnh nên mình vào quán cà phê này đi.',
            en: "It's cold, so let's go into this café."
          },
          ja: '{寒|さむ}いですから、この{喫|きっ}{茶|さ}{店|てん}に{入|はい}りましょう。'
        },
        {
          prompt: {
            vi: 'Tôi ngồi ghế này được không?',
            en: 'May I sit on this chair?'
          },
          ja: 'この{椅|い}{子|す}に{座|すわ}ってもいいですか？'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      items: [
        {
          prompt: {
            vi: 'Tôi để tài liệu lên bàn.',
            en: 'I put the materials on the desk.'
          },
          ja: '{机|つくえ}の{上|うえ}に{資|し}{料|りょう}を{置|お}きます。'
        },
        {
          prompt: {
            vi: 'Anh/Chị viết địa chỉ vào đây nhé.',
            en: 'Please write your address here.'
          },
          ja: 'ここに{住|じゅう}{所|しょ}を{書|か}いてください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Gia đình anh/chị có khỏe không ạ?',
        en: 'How is your family? (polite)'
      },
      ja: 'ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？'
    }
  ]
};
