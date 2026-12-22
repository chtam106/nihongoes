import type { ReferenceArticle } from '@/constants/courses/n5/reference/types.ts';

export const n5ReferenceColumns: ReferenceArticle[] = [
  {
    id: 'column-1',
    title: { en: 'Grammar note 1: Topic and subject', vi: 'Chuyên đề 1: Chủ đề và chủ ngữ' },
    intro: {
      en: 'Most Japanese sentences have a topic (marked by は) and sometimes a distinct subject (marked by が).',
      vi: 'Hầu hết câu tiếng Nhật có chủ đề (trợ từ は) và đôi khi có chủ ngữ riêng (trợ từ が).'
    },
    paragraphs: [],
    subsections: [
      {
        title: { en: 'What is a topic?', vi: 'Chủ đề là gì?' },
        paragraphs: [
          {
            en: 'The topic appears at the start of the sentence and shows what the sentence is about. It is marked by は. A sentence with a topic splits into two parts: before は is the topic; after は is the comment.',
            vi: 'Chủ đề thường đứng đầu câu, cho biết câu nói về cái gì, và được đánh dấu bằng trợ từ は. Câu có chủ đề chia làm hai phần: trước は là chủ đề, sau は là phần giải thích.'
          }
        ],
        examples: [
          {
            ja: '{東|とう}{京|きょう}は {日|に}{本|ほん}の {首|しゅ}{都|と}です。',
            meaning: { en: 'Tokyo is the capital of Japan.', vi: 'Tokyo là thủ đô của Nhật Bản.' }
          },
          {
            ja: 'この {部屋|へや}は {静|しず}かです。',
            meaning: { en: 'This room is quiet.', vi: 'Căn phòng này yên tĩnh.' }
          },
          {
            ja: 'わたしは {先|せん}{週|しゅう} ディズニーランドへ {行|い}きました。',
            meaning: {
              en: 'Last week I went to Disneyland.',
              vi: 'Tuần trước tôi đã đi đến Disneyland.'
            }
          }
        ]
      },
      {
        title: { en: 'What is a subject?', vi: 'Chủ ngữ là gì?' },
        paragraphs: [
          {
            en: 'The subject is the element tied to the predicate (verb, adjective, or noun + です). When it is not also the topic, it is marked by が - for the doer of an action, what exists, natural phenomena, states, or feelings.',
            vi: 'Chủ ngữ là thành phần gắn với vị ngữ (động từ, tính từ hoặc danh từ + です). Khi không trùng với chủ đề, chủ ngữ được đánh dấu bằng が - người/vật thực hiện hành động, sự tồn tại, hiện tượng tự nhiên, trạng thái hoặc cảm xúc.'
          }
        ],
        examples: [
          {
            ja: '{太|た}{郎|ろう}が ビールを {飲|の}みました。',
            meaning: { en: 'Taro drank beer.', vi: 'Taro đã uống bia.' }
          },
          {
            ja: '{机|つくえ}の {上|うえ}に {本|ほん}が あります。',
            meaning: { en: 'There is a book on the desk.', vi: 'Trên bàn có quyển sách.' }
          },
          {
            ja: 'きのう {雨|あめ}が {降|ふ}りました。',
            meaning: { en: 'It rained yesterday.', vi: 'Hôm qua trời mưa.' }
          }
        ]
      },
      {
        title: { en: 'How topic and subject relate', vi: 'Mối quan hệ giữa chủ đề và chủ ngữ' },
        paragraphs: [
          {
            en: 'Topic and subject are different ideas but often coincide. In (7)-(8) the topic is also the subject. In (9) the topic (わたし) and the subject of 怖い (犬) differ. In (10) the topic is この本 while Tanaka (が) is the subject. Particle combinations like には and からは also appear with topics.',
            vi: 'Chủ đề và chủ ngữ là hai khái niệm khác nhau nhưng thường trùng nhau. Ở (7)-(8) chủ đề cũng là chủ ngữ. Ở (9) chủ đề (わたし) khác chủ ngữ của 怖い (犬). Ở (10) chủ đề là この本 còn Tanaka (が) là chủ ngữ. Các trợ từ kết hợp như には, からは cũng xuất hiện với chủ đề.'
          }
        ],
        examples: [
          {
            ja: '{田|た}{中|なか}さんは {有|ゆう}{名|めい}です。',
            meaning: { en: 'Mr. Tanaka is famous.', vi: 'Anh Tanaka nổi tiếng.' }
          },
          {
            ja: '{佐|さ}{藤|とう}さんは {学|がく}{生|せい}です。',
            meaning: { en: 'Ms. Sato is a student.', vi: 'Chị Sato là sinh viên.' }
          },
          {
            ja: 'わたしは {犬|いぬ}が {怖|こわ}いです。',
            meaning: { en: 'I am afraid of dogs.', vi: 'Tôi sợ chó.' }
          },
          {
            ja: 'この {本|ほん}は {田|た}{中|なか}さんが {書|か}きました。',
            meaning: {
              en: 'This book was written by Mr. Tanaka.',
              vi: 'Quyển sách này do anh Tanaka viết.'
            }
          },
          {
            ja: '{田|た}{中|なか}さんには わたしが {連|れん}{絡|らく}します。',
            meaning: { en: 'I will contact Mr. Tanaka.', vi: 'Tôi sẽ liên lạc với anh Tanaka.' }
          }
        ]
      },
      {
        title: {
          en: 'Sentences with and without a topic',
          vi: 'Câu có chủ đề và câu không có chủ đề'
        },
        paragraphs: [
          {
            en: 'With a topic, は usually marks the subject; without a topic, が marks the subject. Topic-less sentences report what you perceive, or open a story objectively.',
            vi: 'Câu có chủ đề thì は thường biểu thị chủ ngữ, còn câu không có chủ đề thì が biểu thị chủ ngữ. Câu không chủ đề dùng khi nói lại cảm nhận trực tiếp hoặc mở đầu câu chuyện một cách khách quan.'
          }
        ],
        examples: [
          {
            ja: 'あっ、{雨|あめ}が {降|ふ}っています。',
            meaning: { en: 'Oh, it is raining.', vi: 'Ối, trời đang mưa.' }
          },
          {
            ja: 'きのう {太|た}{郎|ろう}が {来|き}ました。',
            meaning: { en: 'Taro came yesterday.', vi: 'Hôm qua Taro đã đến.' }
          },
          {
            ja: '{来|らい}{週|しゅう} パーティーがあります。',
            meaning: { en: 'There is a party next week.', vi: 'Tuần sau có tiệc.' }
          }
        ]
      }
    ]
  },
  {
    id: 'column-2',
    title: { en: 'Grammar note 2: Clauses', vi: 'Chuyên đề 2: Mệnh đề' },
    paragraphs: [
      {
        en: 'A clause is a sentence form used as part of another sentence. The embedded part is a subordinate clause; the remainder is the main clause. Subordinate clauses usually come first and clarify the main clause (e.g. a condition). The subject of a subordinate clause is usually marked by が, not は (except in ～が / ～けど clauses).',
        vi: 'Mệnh đề là hình thức của một câu khi trở thành một phần nằm trong câu khác. Phần nhúng gọi là mệnh đề phụ, phần còn lại là mệnh đề chính. Mệnh đề phụ thường đứng trước và làm rõ mệnh đề chính (ví dụ điều kiện). Chủ ngữ của mệnh đề phụ thường được biểu thị bằng が, không phải は (trừ mệnh đề ～が / ～けど).'
      }
    ],
    examples: [
      {
        ja: '{田|た}{中|なか}さんが ここへ {来|き}た とき、{山|やま}{田|だ}さんは いませんでした。',
        meaning: {
          en: 'When Mr. Tanaka came here, Ms. Yamada was not here.',
          vi: 'Khi anh Tanaka đến đây thì chị Yamada không có mặt.'
        }
      },
      {
        ja: 'あした {雨|あめ}が {降|ふ}ったら、わたしは {出|で}かけません。',
        meaning: {
          en: 'If it rains tomorrow, I will not go out.',
          vi: 'Nếu ngày mai trời mưa thì tôi sẽ không đi ra ngoài.'
        }
      }
    ]
  }
];
