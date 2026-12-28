import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson29SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ています (resulting state)',
      items: [
        {
          prompt: {
            vi: 'Cửa đang mở đấy. Tôi đóng lại nhé?',
            en: 'The door is open. Shall I close it?'
          },
          ja: 'ドアが{開|あ}いていますよ。{閉|し}めましょうか？'
        },
        {
          prompt: {
            vi: 'Cái ghế này bị hỏng nên anh/chị đừng ngồi nhé.',
            en: "This chair is broken, so please don't sit on it."
          },
          ja: 'このいすは{壊|こわ}れていますから、{座|すわ}らないでください。'
        }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      items: [
        {
          prompt: {
            vi: 'Cái đĩa quý vỡ mất rồi.',
            en: 'Oh no, my precious plate broke. (with regret)'
          },
          ja: '{大|たい}{切|せつ}なお{皿|さら}が{割|わ}れてしまいました。'
        },
        {
          prompt: {
            vi: 'Chậm nhất là thứ bảy tôi sẽ dọn xong phòng.',
            en: "I'll finish tidying my room by Saturday."
          },
          ja: '{土|ど}{曜|よう}{日|び}までに{部|へ}{屋|や}を{片|かた}づけてしまいます。'
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',
      items: [
        {
          prompt: {
            vi: 'Nếu mất ví thì hãy đến đồn cảnh sát ngay.',
            en: 'If you lose your wallet, please go to the police box right away.'
          },
          ja: '{財|さい}{布|ふ}を{無|な}くしたら、すぐ{交|こう}{番|ばん}に{行|い}ってください。'
        },
        {
          prompt: {
            vi: 'Tuần sau bạn tôi đến Nhật.',
            en: 'A friend of mine is coming to Japan next week.'
          },
          ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}が{日|に}{本|ほん}に{来|き}ます。'
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      items: [
        {
          prompt: {
            vi: 'Thế thì gay quá nhỉ. (đáp lại câu "Tôi đánh rơi ví rồi.")',
            en: 'Oh no, that\'s terrible. (in reply to "I\'ve lost my wallet.")'
          },
          ja: 'それは{大|たい}{変|へん}ですね。'
        },
        {
          prompt: {
            vi: 'Quyển sách đó có khó không? (hỏi tiếp khi nghe câu "Hôm qua tôi mua một quyển sách.")',
            en: 'Is that book difficult? (asked after hearing "I bought a book yesterday.")'
          },
          ja: 'その{本|ほん}は{難|むずか}しいですか？'
        }
      ]
    },
    {
      pattern: 'ありました',
      items: [
        {
          prompt: {
            vi: 'Ôi, may quá. Tìm thấy ở đồn cảnh sát rồi.',
            en: 'Oh, thank goodness. I found it at the police box.'
          },
          ja: 'ああ、よかった。{交|こう}{番|ばん}にありました。'
        },
        {
          prompt: {
            vi: 'Anh/Chị tìm thấy kính ở đâu thế?',
            en: 'Where did you find your glasses?'
          },
          ja: '{眼|め}{鏡|がね}はどこにありましたか？'
        }
      ]
    },
    {
      pattern: 'どこかで / どこかに',
      items: [
        {
          prompt: {
            vi: 'Tôi đánh rơi ví ở đâu đó mất rồi.',
            en: "I've dropped my wallet somewhere. (with regret)"
          },
          ja: 'どこかで{財|さい}{布|ふ}を{落|お}としてしまいました。'
        },
        {
          prompt: {
            vi: 'Có chỗ nào có đồn cảnh sát không? (dùng どこか)',
            en: 'Is there a police box somewhere? (use どこか)'
          },
          ja: 'どこかに{交|こう}{番|ばん}がありますか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Mời anh/chị cứ về trước. (cũng dùng khi mời đi trước, làm trước)',
        en: 'Please, go ahead and leave first. (also used to let someone go first or do something first)'
      },
      ja: 'お{先|さき}にどうぞ。'
    },
    {
      prompt: {
        vi: 'Tôi không nhớ.',
        en: "I don't remember."
      },
      ja: '{覚|おぼ}えていません。'
    },
    {
      prompt: {
        vi: 'Ôi, may quá.',
        en: 'Oh, thank goodness.'
      },
      ja: 'ああ、よかった。'
    }
  ]
};
