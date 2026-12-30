import type { Bilingual } from '@/i18n/bilingual.ts';
import type { ReferenceArticle } from '@/constants/courses/n5/reference/types.ts';

export const n5ReferenceColumns: ReferenceArticle<Bilingual>[] = [
  {
    id: 'column-1',
    title: {
      vi: 'Chuyên đề 1: Chủ đề và chủ ngữ',
      en: 'Grammar note 1: Topic and subject'
    },
    intro: {
      vi: 'Hầu hết câu tiếng Nhật có chủ đề (trợ từ は) và đôi khi có chủ ngữ riêng (trợ từ が).',
      en: 'Most Japanese sentences have a topic (marked by は) and sometimes a distinct subject (marked by が).'
    },
    paragraphs: [],
    subsections: [
      {
        title: {
          vi: 'Chủ đề là gì?',
          en: 'What is a topic?'
        },
        paragraphs: [
          {
            vi: 'Chủ đề thường đứng đầu câu, cho biết câu nói về cái gì, và được đánh dấu bằng trợ từ は. Câu có chủ đề chia làm hai phần: trước は là chủ đề, sau は là phần giải thích.',
            en: 'The topic appears at the start of the sentence and shows what the sentence is about. It is marked by は. A sentence with a topic splits into two parts: before は is the topic; after は is the comment.'
          }
        ],
        examples: [
          {
            ja: '{東|とう}{京|きょう}は {日|に}{本|ほん}の {首|しゅ}{都|と}です。',
            meaning: {
              vi: 'Tokyo là thủ đô của Nhật Bản.',
              en: 'Tokyo is the capital of Japan.'
            }
          },
          {
            ja: 'この {部屋|へや}は {静|しず}かです。',
            meaning: {
              vi: 'Căn phòng này yên tĩnh.',
              en: 'This room is quiet.'
            }
          },
          {
            ja: 'わたしは {先|せん}{週|しゅう} ディズニーランドへ {行|い}きました。',
            meaning: {
              vi: 'Tuần trước tôi đi Disneyland.',
              en: 'I went to Disneyland last week.'
            }
          }
        ]
      },
      {
        title: {
          vi: 'Chủ ngữ là gì?',
          en: 'What is a subject?'
        },
        paragraphs: [
          {
            vi: 'Chủ ngữ là thành phần gắn với vị ngữ (động từ, tính từ hoặc danh từ + です). Khi không trùng với chủ đề, chủ ngữ được đánh dấu bằng が - người/vật thực hiện hành động, sự tồn tại, hiện tượng tự nhiên, trạng thái hoặc cảm xúc.',
            en: 'The subject is the element tied to the predicate (verb, adjective, or noun + です). When it is not also the topic, it is marked by が - for the doer of an action, what exists, natural phenomena, states, or feelings.'
          }
        ],
        examples: [
          {
            ja: '{太|た}{郎|ろう}が ビールを {飲|の}みました。',
            meaning: {
              vi: 'Taro đã uống bia.',
              en: 'Taro drank beer.'
            }
          },
          {
            ja: '{机|つくえ}の {上|うえ}に {本|ほん}が あります。',
            meaning: {
              vi: 'Trên bàn có quyển sách.',
              en: 'There is a book on the desk.'
            }
          },
          {
            ja: 'きのう {雨|あめ}が {降|ふ}りました。',
            meaning: {
              vi: 'Hôm qua trời mưa.',
              en: 'It rained yesterday.'
            }
          }
        ]
      },
      {
        title: {
          vi: 'Mối quan hệ giữa chủ đề và chủ ngữ',
          en: 'How topic and subject relate'
        },
        paragraphs: [
          {
            vi: 'Chủ đề và chủ ngữ là hai khái niệm khác nhau nhưng thường trùng nhau. Ở hai câu đầu dưới đây, chủ đề cũng là chủ ngữ. Ở câu thứ ba, chủ đề là わたし còn chủ ngữ của 怖い là 犬. Ở câu thứ tư, chủ đề là この本 còn chủ ngữ là 田中さん (đi với が). Chủ đề cũng có thể đi với các trợ từ kết hợp như からは hay には (xem câu cuối).',
            en: 'Topic and subject are different ideas but often coincide. In the first two sentences below, the topic is also the subject. In the third, the topic is わたし while the subject of 怖い is 犬. In the fourth, the topic is この本 while the subject is 田中さん (marked with が). A topic can also take combined particles like からは or には (see the last sentence).'
          }
        ],
        examples: [
          {
            ja: '{田|た}{中|なか}さんは {有|ゆう}{名|めい}です。',
            meaning: {
              vi: 'Anh Tanaka nổi tiếng.',
              en: 'Mr. Tanaka is famous.'
            }
          },
          {
            ja: '{佐|さ}{藤|とう}さんは {学|がく}{生|せい}です。',
            meaning: {
              vi: 'Chị Sato là sinh viên.',
              en: 'Ms. Sato is a student.'
            }
          },
          {
            ja: 'わたしは {犬|いぬ}が {怖|こわ}いです。',
            meaning: {
              vi: 'Tôi sợ chó.',
              en: 'I am afraid of dogs.'
            }
          },
          {
            ja: 'この {本|ほん}は {田|た}{中|なか}さんが {書|か}きました。',
            meaning: {
              vi: 'Quyển sách này do anh Tanaka viết.',
              en: 'This book was written by Mr. Tanaka.'
            }
          },
          {
            ja: '{田|た}{中|なか}さんには わたしが {連|れん}{絡|らく}します。',
            meaning: {
              vi: 'Tôi sẽ liên lạc với anh Tanaka.',
              en: 'I will contact Mr. Tanaka.'
            }
          }
        ]
      },
      {
        title: {
          vi: 'Câu có chủ đề và câu không có chủ đề',
          en: 'Sentences with and without a topic'
        },
        paragraphs: [
          {
            vi: 'Câu có chủ đề thì は thường biểu thị chủ ngữ, còn câu không có chủ đề thì が biểu thị chủ ngữ. Câu không chủ đề dùng khi nói lại cảm nhận trực tiếp hoặc mở đầu câu chuyện một cách khách quan.',
            en: 'With a topic, は usually marks the subject; without a topic, が marks the subject. Topic-less sentences report what you perceive, or open a story objectively.'
          }
        ],
        examples: [
          {
            ja: 'あっ、{雨|あめ}が {降|ふ}っています。',
            meaning: {
              vi: 'Ối, trời đang mưa.',
              en: 'Oh, it is raining.'
            }
          },
          {
            ja: 'きのう {太|た}{郎|ろう}が {来|き}ました。',
            meaning: {
              vi: 'Hôm qua Taro đến.',
              en: 'Taro came yesterday.'
            }
          },
          {
            ja: '{来|らい}{週|しゅう} パーティーがあります。',
            meaning: {
              vi: 'Tuần sau có tiệc.',
              en: 'There is a party next week.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'column-2',
    title: {
      vi: 'Chuyên đề 2: Mệnh đề',
      en: 'Grammar note 2: Clauses'
    },
    paragraphs: [
      {
        vi: 'Mệnh đề là hình thức của một câu khi trở thành một phần nằm trong câu khác. Phần nhúng gọi là mệnh đề phụ, phần còn lại là mệnh đề chính. Mệnh đề phụ thường đứng trước và làm rõ mệnh đề chính (ví dụ điều kiện). Chủ ngữ của mệnh đề phụ thường được biểu thị bằng が, không phải は (trừ mệnh đề ～が / ～けど).',
        en: 'A clause is a sentence form used as part of another sentence. The embedded part is a subordinate clause; the remainder is the main clause. Subordinate clauses usually come first and clarify the main clause (e.g. a condition). The subject of a subordinate clause is usually marked by が, not は (except in ～が / ～けど clauses).'
      }
    ],
    examples: [
      {
        ja: '{田|た}{中|なか}さんが ここへ {来|き}た とき、{山|やま}{田|だ}さんは いませんでした。',
        meaning: {
          vi: 'Khi anh Tanaka đến đây thì chị Yamada không có mặt.',
          en: 'When Mr. Tanaka came here, Ms. Yamada was not here.'
        }
      },
      {
        ja: 'あした {雨|あめ}が {降|ふ}ったら、わたしは {出|で}かけません。',
        meaning: {
          vi: 'Nếu ngày mai trời mưa thì tôi sẽ không đi ra ngoài.',
          en: 'If it rains tomorrow, I will not go out.'
        }
      }
    ]
  }
];
