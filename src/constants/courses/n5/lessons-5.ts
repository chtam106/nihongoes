import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 5 (going / coming / dates). */
export const n5Lesson5: Lesson = {
  id: 'lesson-5',
  number: 5,
  title: 'Bạn đi đâu?',
  focus: 'Nói mình đi đâu, đi bằng gì, đi với ai và vào ngày nào.',
  vocab: [
    {
      word: '{行|い}きます',
      partOfSpeech: 'verb',
      meaning: 'đi'
    },
    {
      word: '{来|き}ます',
      partOfSpeech: 'verb',
      meaning: 'đến, tới (nơi người nói đang ở)'
    },
    {
      word: '{帰|かえ}ります',
      partOfSpeech: 'verb',
      meaning: 'về (nhà, nước, ...)'
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: 'trường học'
    },
    {
      word: 'スーパー',
      partOfSpeech: 'noun',
      meaning: 'supermarket - siêu thị'
    },
    {
      word: '{駅|えき}',
      partOfSpeech: 'noun',
      meaning: 'ga, nhà ga'
    },
    {
      word: '{飛|ひ}{行|こう}{機|き}',
      partOfSpeech: 'noun',
      meaning: 'máy bay'
    },
    {
      word: '{船|ふね}',
      partOfSpeech: 'noun',
      meaning: 'thuyền, tàu thủy'
    },
    {
      word: '{電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: 'tàu điện'
    },
    {
      word: '{地|ち}{下|か}{鉄|てつ}',
      partOfSpeech: 'noun',
      meaning: 'tàu điện ngầm'
    },
    {
      word: '{新|しん}{幹|かん}{線|せん}',
      partOfSpeech: 'noun',
      meaning: 'tàu Shinkansen (tàu cao tốc Nhật)'
    },
    {
      word: 'バス',
      partOfSpeech: 'noun',
      meaning: 'bus - xe buýt'
    },
    {
      word: 'タクシー',
      partOfSpeech: 'noun',
      meaning: 'taxi'
    },
    {
      word: '{自|じ}{転|てん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: 'xe đạp'
    },
    {
      word: '{歩|ある}いて',
      partOfSpeech: 'verb',
      meaning: 'đi bộ (nói cách đi, không thêm で)'
    },
    {
      word: '{人|ひと}',
      partOfSpeech: 'noun',
      meaning: 'người'
    },
    {
      word: '{友|とも}{達|だち}',
      partOfSpeech: 'noun',
      meaning: 'bạn bè, người bạn'
    },
    {
      word: '{彼|かれ}',
      partOfSpeech: 'pronoun',
      meaning: 'anh ấy; bạn trai (người yêu)'
    },
    {
      word: '{彼|かの}{女|じょ}',
      partOfSpeech: 'pronoun',
      meaning: 'chị ấy; bạn gái (người yêu)'
    },
    {
      word: '{家|か}{族|ぞく}',
      partOfSpeech: 'noun',
      meaning: 'gia đình'
    },
    {
      word: '{一|ひと}{人|り}で',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'adverb',
      meaning: 'một mình'
    },
    {
      word: '{先|せん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: 'tuần trước'
    },
    {
      word: '{今|こん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: 'tuần này'
    },
    {
      word: '{来|らい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: 'tuần sau'
    },
    {
      word: '{先|せん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: 'tháng trước'
    },
    {
      word: '{今|こん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: 'tháng này'
    },
    {
      word: '{来|らい}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: 'tháng sau'
    },
    {
      word: '{去|きょ}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: 'năm ngoái'
    },
    {
      word: '{今|こ}{年|とし}',
      partOfSpeech: 'noun',
      meaning: 'năm nay'
    },
    {
      word: '{来|らい}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: 'sang năm'
    },
    {
      word: '〜{年|ねん}',
      partOfSpeech: 'suffix',
      speech: 'ねん',
      meaning: 'năm ~, ~ năm'
    },
    {
      word: '{何|なん}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: 'mấy năm, năm bao nhiêu'
    },
    {
      word: '〜{月|がつ}',
      partOfSpeech: 'suffix',
      speech: 'がつ',
      meaning: 'tháng ~'
    },
    {
      word: '{何|なん}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: 'tháng mấy'
    },
    {
      word: '{一|つい}{日|たち}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 1 (1 ngày thì đọc là いちにち)'
    },
    {
      word: '{二|ふつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 2, 2 ngày'
    },
    {
      word: '{三|みっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 3, 3 ngày'
    },
    {
      word: '{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 4, 4 ngày'
    },
    {
      word: '{五|いつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 5, 5 ngày'
    },
    {
      word: '{六|むい}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 6, 6 ngày'
    },
    {
      word: '{七|なの}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 7, 7 ngày'
    },
    {
      word: '{八|よう}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 8, 8 ngày'
    },
    {
      word: '{九|ここの}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 9, 9 ngày'
    },
    {
      word: '{十|とお}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày mồng 10, 10 ngày'
    },
    {
      word: '{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày 14, 14 ngày'
    },
    {
      word: '{二|は}{十|つ}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày 20, 20 ngày'
    },
    {
      word: '{二|に}{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: 'ngày 24, 24 ngày'
    },
    {
      word: '〜{日|にち}',
      partOfSpeech: 'suffix',
      speech: 'にち',
      meaning: 'ngày ~, ~ ngày'
    },
    {
      word: '{何|なん}{日|にち}',
      partOfSpeech: 'noun',
      meaning: 'ngày mấy, ngày bao nhiêu, mấy ngày'
    },
    {
      word: 'いつ',
      partOfSpeech: 'adverb',
      meaning: 'bao giờ, khi nào'
    },
    {
      word: '{誕|たん}{生|じょう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'sinh nhật'
    },
    {
      word: '〜{番|ばん}{線|せん}',
      partOfSpeech: 'suffix',
      speech: 'ばんせん',
      meaning: 'sân ga số ~'
    },
    {
      word: '{次|つぎ}の',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adjective',
      meaning: 'tiếp theo, kế tiếp (đứng trước danh từ)'
    },
    {
      word: '{普|ふ}{通|つう}',
      partOfSpeech: 'noun',
      meaning: 'tàu thường (dừng ở tất cả các ga)'
    },
    {
      word: '{急|きゅう}{行|こう}',
      partOfSpeech: 'noun',
      meaning: 'tàu tốc hành (chỉ dừng ở một số ga)'
    },
    {
      word: '{特|とっ}{急|きゅう}',
      partOfSpeech: 'noun',
      meaning: 'tàu tốc hành đặc biệt (nhanh hơn, dừng ít ga hơn tàu tốc hành)'
    }
  ],
  phrases: [
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: 'Ừ nhỉ. (đồng ý, đồng cảm)'
    },
    {
      word: 'ありがとうございました。',
      partOfSpeech: 'expression',
      meaning: 'Xin cảm ơn anh/chị. (khi việc đã xong, thường kèm どうも)'
    },
    {
      word: 'どういたしまして。',
      partOfSpeech: 'expression',
      meaning: 'Không có chi. (lịch sự, đáp lời cảm ơn)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson5-weekend-plans',
      title: 'Kế hoạch cuối tuần',
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'ケンさん、{日|にち}{曜|よう}{日|び}どこへ{行|い}きますか？',
          meaning: 'Ken, chủ nhật bạn đi đâu?'
        },
        {
          speakerId: 'ken',
          ja: '{広|ひろ}{島|しま}へ{行|い}きます。{友|とも}{達|だち}と{行|い}きます。',
          meaning: 'Tôi đi Hiroshima. Đi với bạn bè.'
        },
        {
          speakerId: 'mai',
          ja: '{何|なん}で{行|い}きますか？',
          meaning: 'Đi bằng gì?'
        },
        {
          speakerId: 'ken',
          ja: '{新|しん}{幹|かん}{線|せん}で{行|い}きます。',
          meaning: 'Đi bằng tàu Shinkansen.'
        },
        {
          speakerId: 'mai',
          ja: 'そうですか。',
          meaning: 'Vậy à.'
        },
        {
          speakerId: 'ken',
          ja: 'マイさんは？',
          meaning: 'Còn Mai?'
        },
        {
          speakerId: 'mai',
          ja: '{私|わたし}はどこも{行|い}きません。{月|げつ}{曜|よう}{日|び}は{試|し}{験|けん}です。',
          meaning: 'Tôi không đi đâu cả. Thứ hai tôi có bài kiểm tra.'
        },
        {
          speakerId: 'ken',
          ja: '{大|たい}{変|へん}ですね。',
          meaning: 'Vất vả quá nhỉ.'
        }
      ]
    },
    {
      id: 'conv-lesson5-birthday',
      title: 'Hỏi sinh nhật',
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'アレックスさん、{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: 'Anh Alex, sinh nhật anh là khi nào?'
        },
        {
          speakerId: 'alex',
          ja: '{９月|くがつ}{１日|ついたち}です。',
          meaning: 'Ngày mồng 1 tháng 9.'
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{来|らい}{週|しゅう}ですね。',
          meaning: 'Vậy à. Tuần sau rồi nhỉ.'
        },
        {
          speakerId: 'alex',
          ja: 'あ、そうですね。ユキさんの{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: 'À, ừ nhỉ. Còn sinh nhật chị là khi nào?'
        },
        {
          speakerId: 'yuki',
          ja: '{来|らい}{月|げつ}の{２０日|はつか}です。',
          meaning: 'Ngày 20 tháng sau.'
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。',
          meaning: 'Vậy à.'
        }
      ]
    },
    {
      id: 'conv-lesson5-at-the-station',
      title: 'Ở nhà ga',
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'staff', name: '駅員', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{次|つぎ}の{電|でん}{車|しゃ}は{何|なん}{時|じ}ですか？',
          meaning: 'Xin lỗi, cho hỏi chuyến tàu tiếp theo lúc mấy giờ ạ?'
        },
        {
          speakerId: 'staff',
          ja: '{１０|じゅう}{時|じ}です。「{特|とっ}{急|きゅう}」ですよ。',
          meaning: '10 giờ. Là tàu tốc hành đặc biệt đấy ạ.'
        },
        {
          speakerId: 'lin',
          ja: 'その{電|でん}{車|しゃ}は{京|きょう}{都|と}へ{行|い}きますか？',
          meaning: 'Tàu đó có đi Kyoto không ạ?'
        },
        {
          speakerId: 'staff',
          ja: 'いいえ、{行|い}きません。{京|きょう}{都|と}は{３|さん}{番|ばん}{線|せん}の「{急|きゅう}{行|こう}」です。',
          meaning:
            'Dạ không, tàu đó không đi. Muốn đi Kyoto thì chị đi tàu tốc hành ở sân ga số 3 ạ.'
        },
        {
          speakerId: 'lin',
          ja: '{３|さん}{番|ばん}{線|せん}ですね。どうもありがとうございました。',
          meaning: 'Sân ga số 3, đúng không ạ? Cảm ơn anh rất nhiều.'
        },
        {
          speakerId: 'staff',
          ja: 'どういたしまして。',
          meaning: 'Không có chi ạ.'
        }
      ]
    },
    {
      id: 'conv-lesson5-going-home',
      title: 'Về nước',
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'リンさんはいつ{日|に}{本|ほん}へ{来|き}ましたか？',
          meaning: 'Lin, bạn đến Nhật khi nào?'
        },
        {
          speakerId: 'lin',
          ja: '{去|きょ}{年|ねん}の{９月|くがつ}に{来|き}ました。',
          meaning: 'Tôi đến hồi tháng 9 năm ngoái.'
        },
        {
          speakerId: 'ken',
          ja: '{今年|ことし}、{国|くに}へ{帰|かえ}りますか？',
          meaning: 'Năm nay bạn có về nước không?'
        },
        {
          speakerId: 'lin',
          ja: 'いいえ、{帰|かえ}りません。{来|らい}{年|ねん}の{３|さん}{月|がつ}に{帰|かえ}ります。',
          meaning: 'Không, tôi không về. Tháng 3 sang năm tôi mới về.'
        },
        {
          speakerId: 'ken',
          ja: 'だれと{帰|かえ}りますか？',
          meaning: 'Bạn về cùng ai?'
        },
        {
          speakerId: 'lin',
          ja: '{一|ひと}{人|り}で{帰|かえ}ります。',
          meaning: 'Tôi về một mình.'
        },
        {
          speakerId: 'ken',
          ja: 'そうですか。',
          meaning: 'Vậy à.'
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
          meaning: 'Ngày mai tôi đi Osaka.'
        },
        {
          ja: 'スーパーへ{行|い}きます。',
          meaning: 'Tôi đi siêu thị. (trả lời câu "Chủ nhật bạn đi đâu?")'
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこへ{行|い}きますか？',
          meaning: 'Chủ nhật bạn đi đâu?'
        }
      ],

      clozes: [
        {
          before: '{京|きょう}{都|と}',
          answer: 'へ',
          after: '{行|い}きます。',
          distractors: ['で', 'と', 'を'],
          meaning: 'Tôi đi Kyoto.'
        },
        {
          before: '{家|うち}へ',
          answer: '{帰|かえ}ります',
          after: '。',
          distractors: ['{行|い}きます', '{来|き}ます', '{休|やす}みます'],
          meaning: 'Tôi về nhà.'
        },
        {
          before: '{日|に}{本|ほん}へ',
          answer: '{来|き}ました',
          after: '。',
          distractors: ['{行|い}きました', '{帰|かえ}りました', '{来|き}ます'],
          meaning: 'Tôi đã đến Nhật Bản. (nói khi đang ở Nhật)'
        }
      ],
      title: 'Điểm đến (へ)',
      explanation:
        'Với động từ di chuyển, へ chỉ hướng đi. Đọc là "e", không phải "he". Các động từ thường gặp: {行|い}きます (đi), {来|き}ます (đến), {帰|かえ}ります (về). Đi tới một nơi khác thì dùng {行|い}きます, đến nơi mình đang ở thì dùng {来|き}ます. {日|に}{本|ほん}へ {来|き}ました là câu của người đang ở Nhật. きました trong アメリカから きました (bài 1) là quá khứ của {来|き}ます.',

      examples: [
        { ja: '{京|きょう}{都|と}へ{行|い}きます。', meaning: 'Tôi đi Kyoto.' },
        { ja: '{日|に}{本|ほん}へ{来|き}ました。', meaning: 'Tôi đã đến Nhật Bản.' },
        { ja: '{家|うち}へ{帰|かえ}ります。', meaning: 'Tôi về nhà.' }
      ],
      answers: {
        explanation:
          'Hỏi điểm đến bằng どこへ. Trả lời bằng địa điểm + へ + động từ di chuyển, hoặc phủ định hoàn toàn (xem mục sau).',
        examples: [
          {
            ja: 'あしたどこへ{行|い}きますか？',
            meaning: 'Ngày mai anh đi đâu?',
            dialogueGroup: 'where-go',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{奈|な}{良|ら}へ{行|い}きます。',
            meaning: 'Tôi đi Nara.',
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
          meaning: 'Hôm chủ nhật tôi không đi đâu cả.'
        }
      ],

      clozes: [
        {
          before: 'どこも',
          answer: '{行|い}きません',
          after: '。',
          distractors: ['{行|い}きます', '{行|い}きました', '{行|い}きますか'],
          meaning: 'Tôi không đi đâu cả.'
        },
        {
          before: '{日|にち}{曜|よう}{日|び}どこへも',
          answer: '{行|い}きませんでした',
          after: '。',
          distractors: ['{行|い}きました', '{行|い}きます', '{行|い}きません'],
          meaning: 'Hôm chủ nhật tôi không đi đâu cả.'
        },
        {
          before: 'だれ',
          answer: 'も',
          after: '{来|き}ませんでした。',
          distractors: ['は', 'と', 'で'],
          meaning: 'Không có ai đến cả.'
        }
      ],
      title: 'Phủ định toàn bộ (どこも)',
      explanation:
        'Muốn phủ định hoàn toàn thì thêm も sau từ để hỏi (どこも không nơi nào cả, なにも không gì cả, だれも không ai cả) và dùng động từ phủ định. Có thể bỏ へ sau どこ: どこへも / どこも.',
      examples: [
        { ja: 'どこも{行|い}きません。', meaning: 'Tôi không đi đâu cả.' },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこへも{行|い}きませんでした。',
          meaning: 'Hôm chủ nhật tôi không đi đâu cả.'
        },
        {
          ja: '{何|なに}も{勉|べん}{強|きょう}しませんでした。',
          meaning: 'Tôi không học gì cả.'
        },
        { ja: 'だれも{来|き}ませんでした。', meaning: 'Không có ai đến cả.' }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{私|わたし}はバスで{会|かい}{社|しゃ}へ{行|い}きます。',
          meaning: 'Tôi đi làm bằng xe buýt.'
        },
        {
          ja: '{飛|ひ}{行|こう}{機|き}で{行|い}きます。',
          meaning: 'Tôi đi bằng máy bay.'
        },
        {
          ja: '{東|とう}{京|きょう}へ{何|なん}で{行|い}きますか？',
          meaning: 'Bạn đi Tokyo bằng gì?'
        },
        {
          ja: '{駅|えき}まで{歩|ある}いて{行|い}きます。',
          meaning: 'Tôi đi bộ đến nhà ga.'
        }
      ],

      clozes: [
        {
          before: '{電|でん}{車|しゃ}',
          answer: 'で',
          after: '{行|い}きます。',
          distractors: ['へ', 'と', 'に'],
          meaning: 'Tôi đi bằng tàu điện.'
        },
        {
          before: '{駅|えき}から',
          answer: '{歩|ある}いて',
          after: '{帰|かえ}りました。',
          distractors: ['{歩|ある}いてで', '{電|でん}{車|しゃ}で', '{一|ひと}{人|り}で'],
          meaning: 'Tôi đã đi bộ từ ga về nhà.'
        },
        {
          before: '',
          answer: '{何|なん}で',
          after: '{東|とう}{京|きょう}へ{行|い}きますか？',
          distractors: ['だれと', 'いつ', 'どこへ'],
          meaning: 'Bạn đi Tokyo bằng gì?'
        }
      ],
      title: 'Phương tiện (で)',
      explanation:
        'で đứng sau phương tiện đi lại, nghĩa là "bằng". Đi bộ dùng {歩|ある}いて, không thêm で.',

      examples: [
        { ja: '{電|でん}{車|しゃ}で{行|い}きます。', meaning: 'Tôi đi bằng tàu điện.' },
        { ja: 'タクシーで{来|き}ました。', meaning: 'Tôi đến đây bằng taxi.' },
        {
          ja: '{駅|えき}から{歩|ある}いて{帰|かえ}りました。',
          meaning: 'Tôi đã đi bộ từ ga về nhà.'
        }
      ],
      answers: {
        explanation:
          'Hỏi phương tiện bằng {何|なん}で. Trả lời bằng phương tiện + で, hoặc {歩|ある}いて.',

        examples: [
          {
            ja: '{何|なん}で{東|とう}{京|きょう}へ{行|い}きますか？',
            meaning: 'Chị đi Tokyo bằng gì?',
            dialogueGroup: 'how-go',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で{行|い}きます。',
            meaning: 'Tôi đi bằng tàu Shinkansen.',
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
          meaning: 'Tôi đã đi cửa hàng bách hóa với bạn bè.'
        },
        { ja: '{家|か}{族|ぞく}と{行|い}きます。', meaning: 'Tôi đi với gia đình.' },
        { ja: 'だれと{行|い}きますか？', meaning: 'Bạn đi với ai?' },
        { ja: '{一|ひと}{人|り}で{行|い}きます。', meaning: 'Tôi đi một mình.' }
      ],
      clozes: [
        {
          before: '{家|か}{族|ぞく}',
          answer: 'と',
          after: '{日|に}{本|ほん}へ{来|き}ました。',
          distractors: ['を', 'へ', 'の'],
          meaning: 'Tôi đã đến Nhật Bản cùng gia đình.'
        },
        {
          before: '',
          answer: '{一|ひと}{人|り}で',
          after: '{東|とう}{京|きょう}へ{行|い}きます。',
          distractors: ['{一|ひと}{人|り}と', '{一|ひと}{人|り}へ', '{一|ひと}{人|り}の'],
          meaning: 'Tôi đi Tokyo một mình.'
        },
        {
          before: '',
          answer: 'だれと',
          after: '{東|とう}{京|きょう}へ{行|い}きますか？',
          distractors: ['だれの', 'だれへ', 'だれも'],
          meaning: 'Bạn đi Tokyo với ai?'
        }
      ],
      title: 'Người đi cùng (と)',
      explanation:
        'と sau người (hoặc động vật) chỉ người cùng thực hiện hành động. Ở bài 4, と nối hai danh từ, nghĩa là "và", còn ở đây nghĩa là "với". Nếu làm một mình, dùng {一|ひと}{人|り}で - không dùng と.',

      examples: [
        {
          ja: '{家|か}{族|ぞく}と{日|に}{本|ほん}へ{来|き}ました。',
          meaning: 'Tôi đã đến Nhật Bản cùng gia đình.'
        },
        {
          ja: '{一|ひと}{人|り}で{東|とう}{京|きょう}へ{行|い}きます。',
          meaning: 'Tôi đi Tokyo một mình.'
        }
      ],
      answers: {
        explanation: 'Hỏi ai đi cùng bằng だれと. Trả lời bằng người + と + động từ di chuyển.',
        examples: [
          {
            ja: 'だれと{東|とう}{京|きょう}へ{行|い}きますか？',
            meaning: 'Bạn đi Tokyo với ai?',
            dialogueGroup: 'who-with',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'ケンさんと{行|い}きます。',
            meaning: 'Tôi đi với Ken.',
            dialogueGroup: 'who-with',
            speaker: { name: 'トム', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'いつ',
      flashcardSentences: [
        { ja: 'いつ{国|くに}へ{帰|かえ}りますか？', meaning: 'Khi nào bạn về nước?' },
        {
          ja: '{５|ご}{月|がつ}{３日|みっか}です。',
          meaning: 'Ngày 3 tháng 5. (trả lời câu "Sinh nhật bạn là khi nào?")'
        },
        {
          ja: '{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: 'Sinh nhật bạn là khi nào?'
        }
      ],
      clozes: [
        {
          before: '{去|きょ}{年|ねん}',
          answer: 'の',
          after: '{４月|しがつ}に{日|に}{本|ほん}へ{来|き}ました。',
          distractors: ['に', 'へ', 'と'],
          meaning: 'Tôi đến Nhật hồi tháng 4 năm ngoái.'
        },
        {
          before: '{誕|たん}{生|じょう}{日|び}は',
          answer: 'いつ',
          after: 'ですか？',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: 'Sinh nhật bạn là khi nào?'
        },
        {
          before: '{３|さん}{月|がつ}{２５|にじゅうご}{日|にち}',
          answer: 'に',
          after: '{日|に}{本|ほん}へ{来|き}ました。',
          distractors: ['の', 'へ', 'と'],
          meaning: 'Tôi đến Nhật ngày 25 tháng 3.'
        }
      ],
      title: 'Hỏi khi nào (いつ)',
      explanation:
        'いつ hỏi thời điểm nói chung. Muốn hỏi cụ thể thì dùng {何|なん}{時|じ}, {何|なん}{曜|よう}{日|び}, {何|なん}{月|がつ}{何|なん}{日|にち}.\n- Không thêm に sau いつ và các từ tính theo lúc đang nói: {先|せん}{週|しゅう} (tuần trước), {来|らい}{週|しゅう} (tuần sau), {先|せん}{月|げつ} (tháng trước), {今|こ}{年|とし} (năm nay)...\n- Ghép hai mốc thời gian thì mốc lớn đứng trước, nối bằng の: {去|きょ}{年|ねん}の {４月|しがつ} (tháng 4 năm ngoái), {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び} (thứ sáu tuần sau).\n- Cách đọc đặc biệt: {４月|しがつ} しがつ, {７月|しちがつ} しちがつ, {９月|くがつ} くがつ, {４年|よねん} よねん.\n- Ngày 1 đến 10, ngày 14, 20 và 24 đọc như trong phần từ vựng, các ngày khác đọc số + にち: １７ じゅうしちにち, １９ じゅうくにち, ２７ にじゅうしちにち, ２９ にじゅうくにち.',

      examples: [],
      answers: {
        explanation:
          'Ngày cụ thể đứng trước động từ thì thêm に ({３|さん}{月|がつ}{２５|にじゅうご}{日|にち}に {来|き}ました). Trước です thì không thêm に.',

        examples: [
          {
            ja: 'いつ{日|に}{本|ほん}へ{来|き}ましたか？',
            meaning: 'Chị đến Nhật khi nào?',

            dialogueGroup: 'qa-5-5-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: '{３|さん}{月|がつ}{２５|にじゅうご}{日|にち}に{来|き}ました。',
            meaning: 'Tôi đến ngày 25 tháng 3.',

            dialogueGroup: 'qa-5-5-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{誕|たん}{生|じょう}{日|び}はいつですか？',
            meaning: 'Sinh nhật anh là khi nào?',

            dialogueGroup: 'qa-5-5-2',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: '{６|ろく}{月|がつ}{１３|じゅうさん}{日|にち}です。',
            meaning: 'Ngày 13 tháng 6.',

            dialogueGroup: 'qa-5-5-2',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: '～ よ',
      flashcardSentences: [
        {
          ja: 'このバスは{駅|えき}へ{行|い}きますよ。',
          meaning: 'Xe buýt này đi đến nhà ga đấy.'
        }
      ],
      clozes: [
        {
          before: 'いいえ、{行|い}きません。{次|つぎ}の「{普|ふ}{通|つう}」です',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning:
            'Không, tàu này không đi. Chuyến tàu thường tiếp theo mới đi đấy. (cho biết điều người nghe chưa biết)'
        },
        {
          before: 'あのバスは{駅|えき}へ{行|い}きます',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: 'Xe buýt kia đi đến nhà ga đấy. (cho biết điều người nghe chưa biết)'
        },
        {
          before: 'あしたは{休|やす}みです',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: 'Ngày mai được nghỉ đấy. (cho biết điều người nghe chưa biết)'
        }
      ],
      title: 'Trợ từ cuối câu よ',
      explanation:
        'よ ở cuối câu nhấn mạnh điều người nghe có thể chưa biết, hoặc nêu ý kiến của người nói.',
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この{電|でん}{車|しゃ}は{広|ひろ}{島|しま}へ{行|い}きますか？',
            meaning: 'Tàu này có đi Hiroshima không ạ?',

            dialogueGroup: 'qa-5-6-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'いいえ、{行|い}きません。{次|つぎ}の「{特|とっ}{急|きゅう}」ですよ。',
            meaning:
              'Dạ không, tàu này không đi. Chuyến tàu tốc hành đặc biệt tiếp theo mới đi đấy ạ.',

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
          meaning: 'Ngày mai được nghỉ nhỉ. ...Ừ nhỉ.'
        }
      ],
      clozes: [
        {
          before: '「あしたは{日|にち}{曜|よう}{日|び}ですね。」「あ、',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: 'Ngày mai là chủ nhật nhỉ. - À, ừ nhỉ. (đồng ý với người nói)'
        },
        {
          before: '「{今日|きょう}は{休|やす}みですね。」「',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: 'Hôm nay được nghỉ nhỉ. - Ừ nhỉ. (đồng ý với người nói)'
        },
        {
          before: '「{次|つぎ}の{電|でん}{車|しゃ}は{９時|くじ}ですね。」「',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: 'Chuyến tàu tiếp theo lúc 9 giờ nhỉ. - Ừ nhỉ. (đồng ý với người nói)'
        }
      ],
      title: 'そうですね (đồng ý)',
      explanation:
        'そうですね thể hiện đồng ý hoặc đồng cảm với điều đối phương nói. Còn そうですか (bài 2) dùng khi vừa nghe điều mình chưa biết.',
      examples: [
        {
          ja: 'あしたは{日|にち}{曜|よう}{日|び}ですね。',
          meaning: 'Ngày mai là chủ nhật nhỉ.',
          dialogueGroup: 'sou-desu-ne',
          speaker: { name: 'マイ', gender: 'female' }
        },
        {
          ja: 'あ、そうですね。',
          meaning: 'À, ừ nhỉ.',
          dialogueGroup: 'sou-desu-ne',
          speaker: { name: 'ケン', gender: 'male' }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: 'Ngày nghỉ quốc gia',
      intro:
        'Các ngày nghỉ quốc gia của Nhật. Trong ngày tháng, {第|だい} + số nghĩa là "lần thứ mấy": {第|だい}２ là lần thứ 2. ～の{日|ひ} ở cuối tên nghĩa là "Ngày ...".',
      introTerm: {
        ja: '{祝|しゅく}{祭|さい}{日|じつ}'
      },
      layout: 'stacked-2col',
      rows: [
        {
          number: '１{月|がつ}{１日|ついたち}',

          ja: '{元|がん}{日|じつ}',

          meaning: 'Ngày mồng 1 Tết Dương lịch'
        },
        {
          number: '１{月|がつ}{第|だい}２{月|げつ}{曜|よう}{日|び} **',

          ja: '{成|せい}{人|じん}の{日|ひ}',

          meaning: 'Ngày Trưởng thành, Lễ thành nhân'
        },
        {
          number: '２{月|がつ}１１{日|にち}',

          ja: '{建|けん}{国|こく}{記|き}{念|ねん}の{日|ひ}',

          meaning: 'Ngày Quốc khánh (kỷ niệm kiến quốc)'
        },
        {
          number: '２{月|がつ}２３{日|にち}',

          ja: '{天|てん}{皇|のう}{誕|たん}{生|じょう}{日|び}',

          meaning: 'Sinh nhật Thiên hoàng'
        },
        {
          number: '３{月|がつ}{２０日|はつか} *',

          ja: '{春|しゅん}{分|ぶん}の{日|ひ}',

          meaning: 'Ngày Xuân phân'
        },
        {
          number: '{４月|しがつ}２９{日|にち}',

          ja: '{昭|しょう}{和|わ}の{日|ひ}',

          meaning: 'Ngày Showa (nhìn lại thời Showa)'
        },
        {
          number: '５{月|がつ}{３日|みっか}',

          ja: '{憲|けん}{法|ぽう}{記|き}{念|ねん}{日|び}',

          meaning: 'Ngày Kỷ niệm Hiến pháp'
        },
        {
          number: '５{月|がつ}{４日|よっか}',

          ja: 'みどりの{日|ひ}',

          meaning: 'Ngày Cây xanh'
        },
        {
          number: '５{月|がつ}{５日|いつか}',

          ja: '{子|こ}どもの{日|ひ}',

          meaning: 'Ngày Trẻ em'
        },
        {
          number: '{７月|しちがつ}{第|だい}３{月|げつ}{曜|よう}{日|び} ***',

          ja: '{海|うみ}の{日|ひ}',

          meaning: 'Ngày Biển'
        },
        {
          number: '８{月|がつ}１１{日|にち}',

          ja: '{山|やま}の{日|ひ}',

          meaning: 'Ngày Núi'
        },
        {
          number: '{９月|くがつ}{第|だい}３{月|げつ}{曜|よう}{日|び} ***',

          ja: '{敬|けい}{老|ろう}の{日|ひ}',

          meaning: 'Ngày Kính lão'
        },
        {
          number: '{９月|くがつ}２３{日|にち} *',

          ja: '{秋|しゅう}{分|ぶん}の{日|ひ}',

          meaning: 'Ngày Thu phân'
        },
        {
          number: '１０{月|がつ}{第|だい}２{月|げつ}{曜|よう}{日|び} **',

          ja: 'スポーツの{日|ひ}',

          meaning: 'Ngày Thể thao'
        },
        {
          number: '１１{月|がつ}{３日|みっか}',

          ja: '{文|ぶん}{化|か}の{日|ひ}',

          meaning: 'Ngày Văn hóa'
        },
        {
          number: '１１{月|がつ}２３{日|にち}',

          ja: '{勤|きん}{労|ろう}{感|かん}{謝|しゃ}の{日|ひ}',

          meaning: 'Ngày Cảm tạ lao động'
        }
      ],
      notes: [
        'Dấu * là ngày đổi theo năm, dấu ** là ngày thứ hai lần thứ 2 trong tháng, dấu *** là ngày thứ hai lần thứ 3 trong tháng.',
        'Nếu ngày nghỉ quốc gia rơi vào chủ nhật thì được nghỉ bù vào ngày đầu tiên sau đó không phải ngày lễ (thường là thứ hai).',
        'Khoảng thời gian có nhiều ngày nghỉ từ 29/4 đến 5/5 gọi là ゴールデンウィーク (Tuần lễ vàng). Một số công ty cho nghỉ cả tuần.'
      ]
    },
    {
      kind: 'vocab',
      title: 'Địa danh',
      includeInQuiz: false,
      items: [
        {
          word: '{甲|こう}{子|し}{園|えん}',
          partOfSpeech: 'noun',
          meaning: 'Koshien (khu phố gần Osaka)'
        },
        {
          word: '{大|おお}{阪|さか}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: 'Lâu đài Osaka'
        }
      ]
    }
  ]
};
