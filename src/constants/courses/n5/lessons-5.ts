import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 5 (going / coming / dates). */
export const n5Lesson5: Lesson = {
  id: 'lesson-5',
  number: 5,
  title: { vi: 'Bạn đi đâu?' },
  focus: { vi: 'Nói về đi/đến/về, phương tiện, người đi cùng và ngày tháng.' },
  vocab: [
    {
      word: '{行|い}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đi' }
    },
    {
      word: '{来|き}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đến, tới (nơi người nói đang ở)' }
    },
    {
      word: '{帰|かえ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'về (nhà, nước)' }
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trường học' }
    },
    {
      word: 'スーパー',
      partOfSpeech: 'noun',
      meaning: { vi: 'supermarket - siêu thị' }
    },
    {
      word: '{駅|えき}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ga, nhà ga' }
    },
    {
      word: '{飛|ひ}{行|こう}{機|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'máy bay' }
    },
    {
      word: '{船|ふね}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thuyền, tàu thủy' }
    },
    {
      word: '{電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu điện' }
    },
    {
      word: '{地|ち}{下|か}{鉄|てつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu điện ngầm' }
    },
    {
      word: '{新|しん}{幹|かん}{線|せん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu Shinkansen (tàu cao tốc Nhật)' }
    },
    {
      word: 'バス',
      partOfSpeech: 'noun',
      meaning: { vi: 'bus - xe buýt' }
    },
    {
      word: 'タクシー',
      partOfSpeech: 'noun',
      meaning: { vi: 'taxi - tắc-xi' }
    },
    {
      word: '{自|じ}{転|てん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'xe đạp' }
    },
    {
      word: '{歩|ある}いて',
      partOfSpeech: 'verb',
      meaning: { vi: 'đi bộ (nói cách đi, không thêm で)' }
    },
    {
      word: '{人|ひと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'người' }
    },
    {
      word: '{友|とも}{達|だち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bạn bè, người bạn' }
    },
    {
      word: '{彼|かれ}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'anh ấy; bạn trai (người yêu)' }
    },
    {
      word: '{彼|かの}{女|じょ}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'chị ấy; bạn gái (người yêu)' }
    },
    {
      word: '{家|か}{族|ぞく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'gia đình' }
    },
    {
      word: '{一|ひと}{人|り}で',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'một mình' }
    },
    {
      word: '{先|せん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tuần trước' }
    },
    {
      word: '{今|こん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tuần này' }
    },
    {
      word: '{来|らい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tuần sau' }
    },
    {
      word: '{先|せん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tháng trước' }
    },
    {
      word: '{今|こん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tháng này' }
    },
    {
      word: '{来|らい}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tháng sau' }
    },
    {
      word: '{去|きょ}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'năm ngoái' }
    },
    {
      word: '{今|こ}{年|とし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'năm nay' }
    },
    {
      word: '{来|らい}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sang năm' }
    },
    {
      word: '〜{年|ねん}',
      partOfSpeech: 'suffix',
      speech: 'ねん',
      meaning: { vi: 'năm ~, ~ năm' }
    },
    {
      word: '{何|なん}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mấy năm, năm bao nhiêu' }
    },
    {
      word: '〜{月|がつ}',
      partOfSpeech: 'suffix',
      speech: 'がつ',
      meaning: { vi: 'tháng ~' }
    },
    {
      word: '{何|なん}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tháng mấy' }
    },
    {
      word: '{一|つい}{日|たち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 1 (1 ngày thì đọc là いちにち)' }
    },
    {
      word: '{二|ふつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 2, 2 ngày' }
    },
    {
      word: '{三|みっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 3, 3 ngày' }
    },
    {
      word: '{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 4, 4 ngày' }
    },
    {
      word: '{五|いつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 5, 5 ngày' }
    },
    {
      word: '{六|むい}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 6, 6 ngày' }
    },
    {
      word: '{七|なの}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 7, 7 ngày' }
    },
    {
      word: '{八|よう}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 8, 8 ngày' }
    },
    {
      word: '{九|ここの}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 9, 9 ngày' }
    },
    {
      word: '{十|とお}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mồng 10, 10 ngày' }
    },
    {
      word: '{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày 14, 14 ngày' }
    },
    {
      word: '{二|は}{十|つ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày 20, 20 ngày' }
    },
    {
      word: '{二|に}{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày 24, 24 ngày' }
    },
    {
      word: '〜{日|にち}',
      partOfSpeech: 'suffix',
      speech: 'にち',
      meaning: { vi: 'ngày ~, ~ ngày' }
    },
    {
      word: '{何|なん}{日|にち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mấy, ngày bao nhiêu, mấy ngày' }
    },
    {
      word: 'いつ',
      partOfSpeech: 'adverb',
      meaning: { vi: 'bao giờ, khi nào' }
    },
    {
      word: '{誕|たん}{生|じょう}{日|び}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sinh nhật' }
    },
    {
      word: '〜{番|ばん}{線|せん}',
      partOfSpeech: 'suffix',
      speech: 'ばんせん',
      meaning: { vi: 'sân ga số ~' }
    },
    {
      word: '{次|つぎ}の',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'tiếp theo, kế tiếp (đứng trước danh từ)' }
    },
    {
      word: '{普|ふ}{通|つう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu thường (dừng ở tất cả các ga)' }
    },
    {
      word: '{急|きゅう}{行|こう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu tốc hành' }
    },
    {
      word: '{特|とっ}{急|きゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu tốc hành đặc biệt' }
    }
  ],
  phrases: [
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Ừ nhỉ. (đồng ý, đồng cảm)' }
    },
    {
      word: 'ありがとうございました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xin cảm ơn anh/chị rất nhiều. (khi việc đã xong, thường kèm どうも)' }
    },
    {
      word: 'どういたしまして。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Không có chi. (câu đầy đủ, lịch sự, đáp lời cảm ơn)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson5-weekend-plans',
      title: { vi: 'Kế hoạch cuối tuần' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'ケンさん、{日|にち}{曜|よう}{日|び}どこへ{行|い}きますか？',
          meaning: { vi: 'Ken, chủ nhật bạn đi đâu?' }
        },
        {
          speakerId: 'ken',
          ja: '{京|きょう}{都|と}へ{行|い}きます。{友|とも}{達|だち}と{行|い}きます。',
          meaning: { vi: 'Tôi đi Kyoto. Đi với bạn bè.' }
        },
        {
          speakerId: 'mai',
          ja: '{何|なん}で{行|い}きますか？',
          meaning: { vi: 'Đi bằng gì?' }
        },
        {
          speakerId: 'ken',
          ja: '{新|しん}{幹|かん}{線|せん}で{行|い}きます。',
          meaning: { vi: 'Đi bằng Shinkansen.' }
        },
        {
          speakerId: 'mai',
          ja: 'そうですか。',
          meaning: { vi: 'Thế à.' }
        },
        {
          speakerId: 'ken',
          ja: 'マイさんは？',
          meaning: { vi: 'Còn Mai?' }
        },
        {
          speakerId: 'mai',
          ja: '{私|わたし}はどこも{行|い}きません。{月|げつ}{曜|よう}{日|び}は{試|し}{験|けん}です。',
          meaning: { vi: 'Tôi không đi đâu cả. Thứ hai tôi có bài kiểm tra.' }
        },
        {
          speakerId: 'ken',
          ja: '{大|たい}{変|へん}ですね。',
          meaning: { vi: 'Vất vả quá nhỉ.' }
        }
      ]
    },
    {
      id: 'conv-lesson5-birthday',
      title: { vi: 'Hỏi sinh nhật' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'アレックスさん、{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: { vi: 'Alex, sinh nhật bạn khi nào?' }
        },
        {
          speakerId: 'alex',
          ja: '{9月|くがつ}{1日|ついたち}です。',
          meaning: { vi: 'Ngày mồng 1 tháng 9.' }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{来|らい}{週|しゅう}ですね。',
          meaning: { vi: 'Thế à. Tuần sau rồi nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: 'あ、そうですね。',
          meaning: { vi: 'À, ừ nhỉ.' }
        }
      ]
    },
    {
      id: 'conv-lesson5-at-the-station',
      title: { vi: 'Ở nhà ga' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'staff', name: '駅員', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{次|つぎ}の{電|でん}{車|しゃ}は{何|なん}{時|じ}ですか？',
          meaning: { vi: 'Xin lỗi. Chuyến tàu tiếp theo lúc mấy giờ ạ?' }
        },
        {
          speakerId: 'staff',
          ja: '{10|じゅう}{時|じ}です。「{特|とっ}{急|きゅう}」ですよ。',
          meaning: { vi: '10 giờ. Là tàu tốc hành đặc biệt đấy.' }
        },
        {
          speakerId: 'lin',
          ja: 'その{電|でん}{車|しゃ}は{京|きょう}{都|と}へ{行|い}きますか？',
          meaning: { vi: 'Tàu đó có đi Kyoto không ạ?' }
        },
        {
          speakerId: 'staff',
          ja: 'いいえ、{行|い}きません。{京|きょう}{都|と}は{3|さん}{番|ばん}{線|せん}の「{急|きゅう}{行|こう}」です。',
          meaning: { vi: 'Không, không đi. Đi Kyoto thì là tàu tốc hành ở sân ga số 3.' }
        },
        {
          speakerId: 'lin',
          ja: '{3|さん}{番|ばん}{線|せん}ですね。どうもありがとうございました。',
          meaning: { vi: 'Sân ga số 3 đúng không ạ? Cảm ơn anh nhiều.' }
        },
        {
          speakerId: 'staff',
          ja: 'どういたしまして。',
          meaning: { vi: 'Không có chi.' }
        }
      ]
    },
    {
      id: 'conv-lesson5-going-home',
      title: { vi: 'Về nước' },
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'リンさんはいつ{日|に}{本|ほん}へ{来|き}ましたか？',
          meaning: { vi: 'Lin đến Nhật khi nào?' }
        },
        {
          speakerId: 'lin',
          ja: '{去|きょ}{年|ねん}の{9月|くがつ}に{来|き}ました。',
          meaning: { vi: 'Tôi đến hồi tháng 9 năm ngoái.' }
        },
        {
          speakerId: 'ken',
          ja: '{今年|ことし}、{国|くに}へ{帰|かえ}りますか？',
          meaning: { vi: 'Năm nay bạn có về nước không?' }
        },
        {
          speakerId: 'lin',
          ja: 'いいえ、{帰|かえ}りません。{来|らい}{年|ねん}の{3|さん}{月|がつ}に{帰|かえ}ります。',
          meaning: { vi: 'Không, tôi không về. Tháng 3 sang năm tôi về.' }
        },
        {
          speakerId: 'ken',
          ja: '{家|か}{族|ぞく}と{帰|かえ}りますか？',
          meaning: { vi: 'Bạn về với gia đình à?' }
        },
        {
          speakerId: 'lin',
          ja: 'いいえ、{一|ひと}{人|り}で{帰|かえ}ります。',
          meaning: { vi: 'Không, tôi về một mình.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: 'あした{大|おお}{阪|さか}へ{行|い}きます。',
          meaning: { vi: 'Ngày mai tôi đi Osaka. (nhấn vào hướng đi)' }
        },
        {
          ja: 'スーパーへ{行|い}きます。',
          meaning: { vi: 'Tôi đi siêu thị. (trả lời câu "Chủ nhật bạn đi đâu?")' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこへ{行|い}きますか？',
          meaning: { vi: 'Chủ nhật bạn đi đâu?' }
        }
      ],

      clozes: [
        {
          before: '{京|きょう}{都|と}',
          answer: 'へ',
          after: '{行|い}きます。',
          distractors: ['で', 'と', 'を'],
          meaning: { vi: 'Tôi đi Kyoto.' }
        },
        {
          before: '{家|うち}',
          answer: 'へ',
          after: '{帰|かえ}ります。',
          distractors: ['で', 'と', 'を'],
          meaning: { vi: 'Tôi về nhà.' }
        },
        {
          before: '{日|に}{本|ほん}',
          answer: 'へ',
          after: '{来|き}ました。',
          distractors: ['で', 'と', 'を'],
          meaning: { vi: 'Tôi đã đến Nhật Bản.' }
        }
      ],
      title: { vi: 'Điểm đến với へ' },
      explanation: {
        vi: 'Với động từ di chuyển, へ chỉ hướng đi. Đọc là "e", không phải "he". Các động từ thường gặp: {行|い}きます (đi), {来|き}ます (đến), {帰|かえ}ります (về). Đi tới một nơi khác thì dùng {行|い}きます, đến nơi mình đang ở thì dùng {来|き}ます. {日|に}{本|ほん}へ {来|き}ました là câu của người đang ở Nhật. きました trong アメリカから きました (bài 1) là quá khứ của động từ này.'
      },

      examples: [
        { ja: '{京|きょう}{都|と}へ{行|い}きます。', meaning: { vi: 'Tôi đi Kyoto.' } },
        { ja: '{日|に}{本|ほん}へ{来|き}ました。', meaning: { vi: 'Tôi đã đến Nhật Bản.' } },
        { ja: '{家|うち}へ{帰|かえ}ります。', meaning: { vi: 'Tôi về nhà.' } }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi điểm đến bằng どこへ. Trả lời bằng địa điểm + へ + động từ di chuyển, hoặc phủ định hoàn toàn (xem mục sau).'
        },
        examples: [
          {
            ja: 'あしたどこへ{行|い}きますか？',
            meaning: { vi: 'Ngày mai bạn đi đâu?' },
            dialogueGroup: 'where-go',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{奈|な}{良|ら}へ{行|い}きます。',
            meaning: { vi: 'Tôi đi Nara.' },
            dialogueGroup: 'where-go',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}はどこへも{行|い}きませんでした。',
          meaning: { vi: 'Chủ nhật tôi đã không đi đâu cả. (nhấn vào hướng đi)' }
        }
      ],

      clozes: [
        {
          before: 'どこも',
          answer: '{行|い}きません',
          after: '。',
          distractors: ['{行|い}きます', '{行|い}きました', '{行|い}きますか'],
          meaning: { vi: 'Tôi không đi đâu cả.' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}どこへも',
          answer: '{行|い}きませんでした',
          after: '。',
          distractors: ['{行|い}きました', '{行|い}きます', '{行|い}きません'],
          meaning: { vi: 'Chủ nhật tôi đã không đi đâu cả.' }
        },
        {
          before: 'だれ',
          answer: 'も',
          after: '{来|き}ませんでした。',
          distractors: ['は', 'と', 'で'],
          meaning: { vi: 'Không có ai đến cả.' }
        }
      ],
      title: { vi: 'Phủ định toàn bộ (どこも)' },
      explanation: {
        vi: 'Muốn phủ định hoàn toàn thì thêm も sau từ để hỏi (どこも không đâu cả, なにも không gì cả, だれも không ai cả) và dùng động từ phủ định. へ sau どこ có thể lược: どこへも / どこも.'
      },
      examples: [
        { ja: 'どこも{行|い}きません。', meaning: { vi: 'Tôi không đi đâu cả.' } },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこへも{行|い}きませんでした。',
          meaning: { vi: 'Chủ nhật tôi đã không đi đâu cả.' }
        },
        {
          ja: '{何|なに}も{勉|べん}{強|きょう}しませんでした。',
          meaning: { vi: 'Tôi đã không học gì cả.' }
        },
        { ja: 'だれも{来|き}ませんでした。', meaning: { vi: 'Không có ai đến cả.' } }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{私|わたし}はバスで{会|かい}{社|しゃ}へ{行|い}きます。',
          meaning: { vi: 'Tôi đi làm bằng xe buýt.' }
        },
        {
          ja: '{飛|ひ}{行|こう}{機|き}で{行|い}きます。',
          meaning: { vi: 'Tôi đi bằng máy bay.' }
        },
        {
          ja: '{東|とう}{京|きょう}へ{何|なん}で{行|い}きますか？',
          meaning: { vi: 'Bạn đi Tokyo bằng gì?' }
        },
        {
          ja: '{駅|えき}まで{歩|ある}いて{行|い}きます。',
          meaning: { vi: 'Tôi đi bộ đến nhà ga.' }
        }
      ],

      clozes: [
        {
          before: '{電|でん}{車|しゃ}',
          answer: 'で',
          after: '{行|い}きます。',
          distractors: ['へ', 'と', 'に'],
          meaning: { vi: 'Tôi đi bằng tàu điện.' }
        },
        {
          before: 'タクシー',
          answer: 'で',
          after: '{来|き}ました。',
          distractors: ['へ', 'と', 'に'],
          meaning: { vi: 'Tôi đã đến bằng tắc-xi.' }
        },
        {
          before: '{自|じ}{転|てん}{車|しゃ}',
          answer: 'で',
          after: '{学|がっ}{校|こう}へ{行|い}きます。',
          distractors: ['へ', 'と', 'に'],
          meaning: { vi: 'Tôi đi học bằng xe đạp.' }
        }
      ],
      title: { vi: 'Phương tiện (で)' },
      explanation: {
        vi: 'で sau danh từ phương tiện chỉ cách thức. Đi bộ dùng {歩|ある}いて, không thêm で.'
      },

      examples: [
        { ja: '{電|でん}{車|しゃ}で{行|い}きます。', meaning: { vi: 'Tôi đi bằng tàu điện.' } },
        { ja: 'タクシーで{来|き}ました。', meaning: { vi: 'Tôi đã đến bằng tắc-xi.' } },
        {
          ja: '{駅|えき}から{歩|ある}いて{帰|かえ}りました。',
          meaning: { vi: 'Tôi đã đi bộ từ ga về nhà.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi phương tiện bằng {何|なん}で. Trả lời bằng phương tiện + で, hoặc {歩|ある}いて.'
        },

        examples: [
          {
            ja: '{何|なん}で{東|とう}{京|きょう}へ{行|い}きますか？',
            meaning: { vi: 'Bạn đi Tokyo bằng gì?' },
            dialogueGroup: 'how-go',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で{行|い}きます。',
            meaning: { vi: 'Tôi đi bằng Shinkansen.' },
            dialogueGroup: 'how-go',
            speaker: { name: 'マリア', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N と V',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}とデパートへ{行|い}きました。',
          meaning: { vi: 'Tôi đã đi cửa hàng bách hóa với bạn bè.' }
        },
        { ja: '{家|か}{族|ぞく}と{行|い}きます。', meaning: { vi: 'Tôi đi với gia đình.' } },
        { ja: 'だれと{行|い}きますか？', meaning: { vi: 'Bạn đi với ai?' } },
        { ja: '{一|ひと}{人|り}で{行|い}きます。', meaning: { vi: 'Tôi đi một mình.' } }
      ],
      clozes: [
        {
          before: '{家|か}{族|ぞく}',
          answer: 'と',
          after: '{日|に}{本|ほん}へ{来|き}ました。',
          distractors: ['を', 'へ', 'の'],
          meaning: { vi: 'Tôi đã đến Nhật Bản cùng gia đình.' }
        },
        {
          before: '{友|とも}{達|だち}',
          answer: 'と',
          after: '{京|きょう}{都|と}へ{行|い}きます。',
          distractors: ['で', 'へ', 'の'],
          meaning: { vi: 'Tôi đi Kyoto với bạn bè.' }
        },
        {
          before: 'だれ',
          answer: 'と',
          after: '{東|とう}{京|きょう}へ{行|い}きますか？',
          distractors: ['で', 'へ', 'の'],
          meaning: { vi: 'Bạn đi Tokyo với ai?' }
        }
      ],
      title: { vi: 'Người đi cùng với と' },
      explanation: {
        vi: 'と sau người (hoặc động vật) chỉ người cùng thực hiện hành động. Ở bài 4, と nối hai danh từ, nghĩa là "và", còn ở đây nghĩa là "với". Nếu làm một mình, dùng {一|ひと}{人|り}で - không dùng と.'
      },

      examples: [
        {
          ja: '{家|か}{族|ぞく}と{日|に}{本|ほん}へ{来|き}ました。',
          meaning: { vi: 'Tôi đã đến Nhật Bản cùng gia đình.' }
        },
        {
          ja: '{一|ひと}{人|り}で{東|とう}{京|きょう}へ{行|い}きます。',
          meaning: { vi: 'Tôi đi Tokyo một mình.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi ai đi cùng bằng だれと. Trả lời bằng người + と + động từ di chuyển.'
        },
        examples: [
          {
            ja: 'だれと{東|とう}{京|きょう}へ{行|い}きますか？',
            meaning: { vi: 'Bạn đi Tokyo với ai?' },
            dialogueGroup: 'who-with',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{山|やま}{田|だ}さんと{行|い}きます。',
            meaning: { vi: 'Tôi đi với anh/chị Yamada.' },
            dialogueGroup: 'who-with',
            speaker: { name: 'トム', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'いつ',
      flashcardSentences: [
        { ja: 'いつ{国|くに}へ{帰|かえ}りますか？', meaning: { vi: 'Khi nào bạn về nước?' } },
        {
          ja: '{5|ご}{月|がつ}{3日|みっか}です。',
          meaning: { vi: 'Ngày 3 tháng 5. (trả lời câu "Sinh nhật bạn là khi nào?")' }
        },
        {
          ja: '{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: { vi: 'Sinh nhật bạn là khi nào?' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'いつ',
          after: '{日|に}{本|ほん}へ{来|き}ましたか？',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: { vi: 'Bạn đến Nhật Bản khi nào?' }
        },
        {
          before: '{誕|たん}{生|じょう}{日|び}は',
          answer: 'いつ',
          after: 'ですか？',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: { vi: 'Sinh nhật của bạn là khi nào?' }
        },
        {
          before: '',
          answer: 'いつ',
          after: '{京|きょう}{都|と}へ{行|い}きますか？',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: { vi: 'Khi nào bạn đi Kyoto?' }
        }
      ],
      title: { vi: 'Hỏi khi nào (いつ)' },
      explanation: {
        vi: 'いつ hỏi thời điểm nói chung. Muốn hỏi cụ thể thì dùng {何|なん}{時|じ}, {何|なん}{曜|よう}{日|び}, {何|なん}{月|がつ}{何|なん}{日|にち}.\n- Không thêm に sau いつ và các từ tính theo lúc đang nói: {先|せん}{週|しゅう} (tuần trước), {来|らい}{週|しゅう} (tuần sau), {先|せん}{月|げつ} (tháng trước), {今|こ}{年|とし} (năm nay)...\n- Ghép hai mốc thời gian thì mốc lớn đứng trước, nối bằng の: {去|きょ}{年|ねん}の {4月|しがつ} (tháng 4 năm ngoái), {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び} (thứ sáu tuần sau).\n- Cách đọc đặc biệt: {4月|しがつ} しがつ, {7月|しちがつ} しちがつ, {9月|くがつ} くがつ, {4年|よねん} よねん.\n- Ngày 1 đến 10, ngày 14, 20 và 24 đọc như trong phần từ vựng, các ngày khác đọc số + にち: 17 じゅうしちにち, 19 じゅうくにち, 27 にじゅうしちにち, 29 にじゅうくにち.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Ngày cụ thể đứng trước động từ thì thêm に ({3|さん}{月|がつ}{25|にじゅうご}{日|にち}に {来|き}ました). Trước です thì không thêm に.'
        },

        examples: [
          {
            ja: 'いつ{日|に}{本|ほん}へ{来|き}ましたか？',
            meaning: { vi: 'Bạn đến Nhật bao giờ?' },

            dialogueGroup: 'qa-5-5-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: '{3|さん}{月|がつ}{25|にじゅうご}{日|にち}に{来|き}ました。',
            meaning: { vi: 'Tôi đến ngày 25 tháng 3.' },

            dialogueGroup: 'qa-5-5-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{誕|たん}{生|じょう}{日|び}はいつですか？',
            meaning: { vi: 'Sinh nhật bạn khi nào?' },

            dialogueGroup: 'qa-5-5-2',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: '{6|ろく}{月|がつ}{13|じゅうさん}{日|にち}です。',
            meaning: { vi: 'Ngày 13 tháng 6.' },

            dialogueGroup: 'qa-5-5-2',
            speaker: { name: 'アレックス', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: '～ よ',
      flashcardSentences: [
        {
          ja: 'このバスは{駅|えき}へ{行|い}きますよ。',
          meaning: { vi: 'Xe buýt này đi đến nhà ga đấy.' }
        }
      ],
      clozes: [
        {
          before: 'いいえ、{行|い}きません。{次|つぎ}の「{普|ふ}{通|つう}」です',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: {
            vi: 'Không, tàu này không đi. Chuyến tàu thường tiếp theo mới đi đấy. (cho biết điều người nghe chưa biết)'
          }
        },
        {
          before: 'あのバスは{駅|えき}へ{行|い}きます',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: { vi: 'Xe buýt kia có đi đến ga đấy. (cho biết điều người nghe chưa biết)' }
        },
        {
          before: 'あしたは{休|やす}みです',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: { vi: 'Ngày mai là ngày nghỉ đấy. (cho biết điều người nghe chưa biết)' }
        }
      ],
      title: { vi: 'Trợ từ cuối câu よ' },
      explanation: {
        vi: 'よ ở cuối câu nhấn mạnh thông tin người nghe có thể chưa biết, hoặc truyền đạt phán đoán / ý kiến của người nói.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この{電|でん}{車|しゃ}は{広|ひろ}{島|しま}へ{行|い}きますか？',
            meaning: { vi: 'Tàu điện này có chạy đến Hiroshima không?' },

            dialogueGroup: 'qa-5-6-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'いいえ、{行|い}きません。{次|つぎ}の「{特|とっ}{急|きゅう}」ですよ。',
            meaning: { vi: 'Không, không đi. Chuyến tàu tốc hành đặc biệt tiếp theo mới đi cơ.' },

            dialogueGroup: 'qa-5-6-1',
            speaker: { name: '駅員', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'そうですね',
      flashcardSentences: [
        {
          ja: 'あしたは{休|やす}みですね。……そうですね。',
          meaning: { vi: 'Ngày mai là ngày nghỉ nhỉ. ...Ừ nhỉ.' }
        }
      ],
      clozes: [
        {
          before: '「あしたは{日|にち}{曜|よう}{日|び}ですね。」「あ、',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: { vi: 'Ngày mai là chủ nhật nhỉ. - À, ừ nhỉ. (đồng ý với người nói)' }
        },
        {
          before: '「{今日|きょう}は{休|やす}みですね。」「',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: { vi: 'Hôm nay là ngày nghỉ nhỉ. - Ừ nhỉ. (đồng ý với người nói)' }
        },
        {
          before: '「{次|つぎ}の{電|でん}{車|しゃ}は{9時|くじ}ですね。」「はい、',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: {
            vi: 'Chuyến tàu tiếp theo lúc 9 giờ nhỉ. - Vâng, đúng thế nhỉ. (đồng ý với người nói)'
          }
        }
      ],
      title: { vi: 'そうですね (đồng ý)' },
      explanation: {
        vi: 'そうですね thể hiện đồng ý hoặc đồng cảm với điều đối phương nói. Khác với そうですか (Bài 2), vốn đánh dấu thông tin mới mà bạn chưa biết.'
      },
      examples: [
        {
          ja: 'あしたは{日|にち}{曜|よう}{日|び}ですね。',
          meaning: { vi: 'Ngày mai là chủ nhật nhỉ?' },
          dialogueGroup: 'sou-desu-ne',
          speaker: { name: 'マイ', gender: 'female' }
        },
        {
          ja: 'あ、そうですね。',
          meaning: { vi: 'À, ừ nhỉ.' },
          dialogueGroup: 'sou-desu-ne',
          speaker: { name: 'ケン', gender: 'male' }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { vi: 'Ngày nghỉ quốc gia' },
      intro: {
        vi: 'Các ngày nghỉ quốc gia của Nhật. Trong ngày tháng, {第|だい} + số nghĩa là "lần thứ mấy": {第|だい}2 là lần thứ 2. ～の{日|ひ} ở cuối tên nghĩa là "Ngày ...".'
      },
      introTerm: {
        ja: '{祝|しゅく}{祭|さい}{日|じつ}'
      },
      layout: 'stacked-2col',
      rows: [
        {
          number: '1{月|がつ}{1日|ついたち}',

          ja: '{元|がん}{日|じつ}',

          meaning: { vi: 'Ngày mồng 1 Tết Dương lịch' }
        },
        {
          number: '1{月|がつ}{第|だい}2{月|げつ}{曜|よう}{日|び} **',

          ja: '{成|せい}{人|じん}の{日|ひ}',

          meaning: { vi: 'Ngày Trưởng thành, Lễ thành nhân' }
        },
        {
          number: '2{月|がつ}11{日|にち}',

          ja: '{建|けん}{国|こく}{記|き}{念|ねん}の{日|ひ}',

          meaning: { vi: 'Ngày Quốc khánh (kỷ niệm kiến quốc)' }
        },
        {
          number: '2{月|がつ}23{日|にち}',

          ja: '{天|てん}{皇|のう}{誕|たん}{生|じょう}{日|び}',

          meaning: { vi: 'Sinh nhật Thiên hoàng' }
        },
        {
          number: '3{月|がつ}{20日|はつか} *',

          ja: '{春|しゅん}{分|ぶん}の{日|ひ}',

          meaning: { vi: 'Ngày Xuân phân' }
        },
        {
          number: '4{月|がつ}29{日|にち}',

          ja: '{昭|しょう}{和|わ}の{日|ひ}',

          meaning: { vi: 'Ngày Showa (nhìn lại thời Showa)' }
        },
        {
          number: '5{月|がつ}{3日|みっか}',

          ja: '{憲|けん}{法|ぽう}{記|き}{念|ねん}{日|び}',

          meaning: { vi: 'Ngày Kỷ niệm Hiến pháp' }
        },
        {
          number: '5{月|がつ}{4日|よっか}',

          ja: 'みどりの{日|ひ}',

          meaning: { vi: 'Ngày Cây xanh' }
        },
        {
          number: '5{月|がつ}{5日|いつか}',

          ja: '{子|こ}どもの{日|ひ}',

          meaning: { vi: 'Ngày Trẻ em' }
        },
        {
          number: '7{月|がつ}{第|だい}3{月|げつ}{曜|よう}{日|び} ***',

          ja: '{海|うみ}の{日|ひ}',

          meaning: { vi: 'Ngày Biển' }
        },
        {
          number: '8{月|がつ}11{日|にち}',

          ja: '{山|やま}の{日|ひ}',

          meaning: { vi: 'Ngày Núi' }
        },
        {
          number: '9{月|がつ}{第|だい}3{月|げつ}{曜|よう}{日|び} ***',

          ja: '{敬|けい}{老|ろう}の{日|ひ}',

          meaning: { vi: 'Ngày Kính lão' }
        },
        {
          number: '9{月|がつ}23{日|にち} *',

          ja: '{秋|しゅう}{分|ぶん}の{日|ひ}',

          meaning: { vi: 'Ngày Thu phân' }
        },
        {
          number: '10{月|がつ}{第|だい}2{月|げつ}{曜|よう}{日|び} **',

          ja: 'スポーツの{日|ひ}',

          meaning: { vi: 'Ngày Thể thao' }
        },
        {
          number: '11{月|がつ}{3日|みっか}',

          ja: '{文|ぶん}{化|か}の{日|ひ}',

          meaning: { vi: 'Ngày Văn hóa' }
        },
        {
          number: '11{月|がつ}23{日|にち}',

          ja: '{勤|きん}{労|ろう}{感|かん}{謝|しゃ}の{日|ひ}',

          meaning: { vi: 'Ngày Cảm tạ lao động' }
        }
      ],
      notes: [
        {
          vi: 'Dấu * là ngày đổi theo năm, dấu ** là ngày thứ hai lần thứ 2 trong tháng, dấu *** là ngày thứ hai lần thứ 3 trong tháng.'
        },
        {
          vi: 'Nếu ngày nghỉ quốc gia rơi vào chủ nhật thì được nghỉ bù vào ngày đầu tiên sau đó không phải ngày lễ (thường là thứ hai).'
        },
        {
          vi: 'Khoảng thời gian có nhiều ngày nghỉ từ 29/4 đến 5/5 gọi là ゴールデンウィーク (Tuần lễ vàng). Một số công ty cho nghỉ cả tuần.'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Địa danh' },
      includeInQuiz: false,
      items: [
        {
          word: '{甲|こう}{子|し}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Koshien (khu phố gần Osaka)' }
        },
        {
          word: '{大|おお}{阪|さか}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Lâu đài Osaka' }
        }
      ]
    }
  ]
};
