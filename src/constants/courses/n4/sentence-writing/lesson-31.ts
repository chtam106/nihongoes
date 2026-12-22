import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson31SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-volitional',
      items: [
        {
          prompt: {
            en: 'I am a bit tired. Let us take a break.',
            vi: 'Hơi mệt rồi nhỉ. Nghỉ giải lao thôi.'
          },
          ja: 'ちょっと {疲|つか}れたね。{休|きゅう}{憩|けい}しよう。'
        },
        {
          prompt: {
            en: 'Let us go to the exhibition together on Sunday.',
            vi: 'Chủ nhật mình cùng đi triển lãm nhé.'
          },
          ja: '{日|にち}{曜|よう}{日|び}、いっしょに {展|てん}{覧|らん}{会|かい}へ {行|い}こうよ。'
        },
        {
          prompt: {
            en: 'It is late already, so let us head home soon.',
            vi: 'Muộn rồi, mình về thôi.'
          },
          ja: 'もう {遅|おそ}いから、そろそろ {帰|かえ}ろう。'
        },
        {
          prompt: { en: 'I am hungry. Let us eat something.', vi: 'Đói bụng rồi nhỉ. Ăn gì đi.' },
          ja: 'おなかが すいたね。{何|なに}か {食|た}べよう。'
        },
        {
          prompt: {
            en: 'The weather is nice, so let us walk to the park.',
            vi: 'Trời đẹp nên mình đi bộ ra công viên nhé.'
          },
          ja: '{天|てん}{気|き}が いいから、{公|こう}{園|えん}まで {歩|ある}こう。'
        }
      ]
    },
    {
      pattern: 'V-volitional と {思|おも}っています',

      items: [
        {
          prompt: {
            en: 'I am planning to take the graduate-school entrance exam.',
            vi: 'Tôi định thi vào cao học.'
          },
          ja: '{大|だい}{学|がく}{院|いん}の {入|にゅう}{学|がく}{試|し}{験|けん}を {受|う}けようと {思|おも}っています。'
        },
        {
          prompt: {
            en: 'I am planning to go to a hot spring with the children over the long holiday.',
            vi: 'Nghỉ liền mạch tôi định đi suối nước nóng với các con.'
          },
          ja: '{連|れん}{休|きゅう}は お{子|こ}さんと {温|おん}{泉|せん}へ {行|い}こうと {思|おも}っています。'
        },
        {
          prompt: {
            en: 'There is talk of a transfer, but I am planning to stay at my current branch.',
            vi: 'Có chuyện chuyển công tác, nhưng tôi định ở lại chi nhánh hiện tại.'
          },
          ja: '{転|てん}{勤|きん}の {話|はなし}が ありますが、{今|いま}の {支|し}{店|てん}に {残|のこ}ろうと {思|おも}っています。'
        },
        {
          prompt: {
            en: "I am planning to present a new plan at next month's meeting.",
            vi: 'Tôi định trình bày kế hoạch mới trong cuộc họp tháng sau.'
          },
          ja: '{来|らい}{月|げつ}の {会|かい}{議|ぎ}で {新|あたら}しい {計|けい}{画|かく}を {発|はっ}{表|ぴょう}しようと {思|おも}っています。'
        },
        {
          prompt: {
            en: 'I am planning to go to the zoo with my kids this weekend.',
            vi: 'Cuối tuần tôi định đưa con đi sở thú.'
          },
          ja: '{週|しゅう}{末|まつ}は {子|こ}どもと {動|どう}{物|ぶつ}{園|えん}へ {行|い}こうと {思|おも}っています。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / V-ない + つもりです',
      items: [
        {
          prompt: {
            en: 'I intend to go back to my home country for the summer holidays.',
            vi: 'Kỳ nghỉ hè tôi định về nước.'
          },
          ja: '{夏|なつ}{休|やす}みは {国|くに}へ {帰|かえ}る つもりです。'
        },
        {
          prompt: {
            en: 'Thinking of my family, I intend not to take a transfer.',
            vi: 'Nghĩ cho gia đình, tôi định không chuyển công tác.'
          },
          ja: '{家|か}{族|ぞく}の ことを {考|かんが}えて、{転|てん}{勤|きん}しない つもりです。'
        },
        {
          prompt: {
            en: 'I intend to stop smoking starting this year.',
            vi: 'Từ năm nay tôi định không hút thuốc nữa.'
          },
          ja: '{今|こ}{年|とし}から たばこを {吸|す}わない つもりです。'
        },
        {
          prompt: {
            en: 'After finishing graduate school, I intend to find a job in my home village.',
            vi: 'Học xong cao học, tôi định tìm việc ở làng quê mình.'
          },
          ja: '{大|だい}{学|がく}{院|いん}を {卒|そつ}{業|ぎょう}したら、ふるさとの {村|むら}で {仕|し}{事|ごと}を {見|み}つける つもりです。'
        },
        {
          prompt: {
            en: 'I intend to keep studying Japanese from now on.',
            vi: 'Tiếng Nhật thì từ giờ tôi định sẽ học mãi.'
          },
          ja: '{日|に}{本|ほん}{語|ご}は これからも ずっと {勉|べん}{強|きょう}する つもりです。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の + {予|よ}{定|てい}です',

      items: [
        {
          prompt: { en: 'The wedding is planned for June.', vi: 'Đám cưới dự định vào tháng 6.' },
          ja: '{結|けっ}{婚|こん}{式|しき}は 6{月|がつ}の {予|よ}{定|てい}です。'
        },
        {
          prompt: {
            en: 'The presentation is scheduled for next Friday.',
            vi: 'Buổi thuyết trình dự kiến vào thứ Sáu tuần sau.'
          },
          ja: '{発|はっ}{表|ぴょう}は {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}の {予|よ}{定|てい}です。'
        },
        {
          prompt: {
            en: 'I am scheduled to go on a business trip to the Osaka branch next month.',
            vi: 'Tháng sau tôi dự định đi công tác ở chi nhánh Osaka.'
          },
          ja: '{来|らい}{月|げつ} {大|おお}{阪|さか}の {支|し}{店|てん}へ {出|しゅっ}{張|ちょう}する {予|よ}{定|てい}です。'
        },
        {
          prompt: {
            en: 'On the way back I am scheduled to take the Nozomi 12.',
            vi: 'Chiều về tôi dự định đi chuyến Nozomi số 12.'
          },
          ja: '{帰|かえ}りは のぞみ12{号|ごう}に {乗|の}る {予|よ}{定|てい}です。'
        },
        {
          prompt: {
            en: 'The meeting is scheduled to end at three.',
            vi: 'Cuộc họp dự kiến kết thúc lúc 3 giờ.'
          },
          ja: '{会|かい}{議|ぎ}は 3{時|じ}に {終|お}わる {予|よ}{定|てい}です。'
        }
      ]
    },
    {
      pattern: 'まだ V-て いません',
      items: [
        {
          prompt: {
            en: 'I have not written the essay yet.',
            vi: 'Tôi chưa viết bài văn.'
          },
          ja: '{作|さく}{文|ぶん}は まだ {書|か}いて いません。'
        },
        {
          prompt: {
            en: 'I have not found a new apartment yet.',
            vi: 'Tôi vẫn chưa tìm được căn hộ mới.'
          },
          ja: '{新|あたら}しい アパートは まだ {見|み}つけて いません。'
        },
        {
          prompt: {
            en: 'I have not applied yet.',
            vi: 'Tôi chưa đăng ký.'
          },
          ja: 'まだ {申|もう}し{込|こ}んで いません。'
        },
        {
          prompt: {
            en: 'I have not taken time off yet.',
            vi: 'Tôi chưa xin nghỉ.'
          },
          ja: '{休|やす}みは まだ {取|と}って いません。'
        },
        {
          prompt: { en: 'I have not had lunch yet.', vi: 'Tôi vẫn chưa ăn trưa.' },
          ja: '{昼|ひる}ご{飯|はん}は まだ {食|た}べて いません。'
        }
      ]
    },
    {
      pattern: 'V-stem as noun',
      items: [
        {
          prompt: {
            en: 'I slept a little on the train home.',
            vi: 'Tôi ngủ một chút trên chuyến tàu về.'
          },
          ja: '{帰|かえ}りの {電|でん}{車|しゃ}で {少|すこ}し {寝|ね}ました。'
        },
        {
          prompt: { en: 'Where do I sign up for the seminar?', vi: 'Đăng ký hội thảo ở đâu ạ?' },
          ja: 'セミナーの {申|もう}し{込|こ}みは どこで しますか。'
        },
        {
          prompt: {
            en: 'We go there by bus and come back by train.',
            vi: 'Lượt đi bằng xe buýt, lượt về bằng tàu điện.'
          },
          ja: '{行|い}きは バスで、{帰|かえ}りは {電|でん}{車|しゃ}です。'
        },
        {
          prompt: {
            en: 'What do you usually do on your days off?',
            vi: 'Ngày nghỉ anh thường làm gì?'
          },
          ja: '{休|やす}みの {日|ひ}は いつも {何|なに}を して いますか。'
        },
        {
          prompt: {
            en: 'What time is the shinkansen on the way back?',
            vi: 'Chuyến Shinkansen chiều về lúc mấy giờ?'
          },
          ja: '{帰|かえ}りの {新|しん}{幹|かん}{線|せん}は {何|なん}{時|じ}ですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'Shall we rest a bit?',
        vi: 'Nghỉ một chút nhé?'
      },
      ja: 'ちょっと {休|やす}まない？'
    }
  ]
};
