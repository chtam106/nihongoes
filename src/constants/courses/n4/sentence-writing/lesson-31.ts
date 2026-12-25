import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson31SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-volitional',
      items: [
        {
          prompt: { vi: 'Hơi mệt rồi nhỉ. Nghỉ giải lao thôi.' },
          ja: 'ちょっと {疲|つか}れたね。{休|きゅう}{憩|けい}しよう。'
        },
        {
          prompt: { vi: 'Chủ nhật mình cùng đi triển lãm nhé.' },
          ja: '{日|にち}{曜|よう}{日|び}、いっしょに {展|てん}{覧|らん}{会|かい}へ {行|い}こうよ。'
        },
        {
          prompt: { vi: 'Muộn rồi, mình về thôi.' },
          ja: 'もう {遅|おそ}いから、そろそろ {帰|かえ}ろう。'
        },
        {
          prompt: { vi: 'Đói bụng rồi nhỉ. Ăn gì đi.' },
          ja: 'おなかが すいたね。{何|なに}か {食|た}べよう。'
        },
        {
          prompt: { vi: 'Trời đẹp nên mình đi bộ ra công viên nhé.' },
          ja: '{天|てん}{気|き}が いいから、{公|こう}{園|えん}まで {歩|ある}こう。'
        }
      ]
    },
    {
      pattern: 'V-volitional と {思|おも}っています',

      items: [
        {
          prompt: { vi: 'Tôi định thi vào cao học.' },
          ja: '{大|だい}{学|がく}{院|いん}の {入|にゅう}{学|がく}{試|し}{験|けん}を {受|う}けようと {思|おも}っています。'
        },
        {
          prompt: { vi: 'Nghỉ liền mạch tôi định đi suối nước nóng với các con.' },
          ja: '{連|れん}{休|きゅう}は お{子|こ}さんと {温|おん}{泉|せん}へ {行|い}こうと {思|おも}っています。'
        },
        {
          prompt: { vi: 'Có chuyện chuyển công tác, nhưng tôi định ở lại chi nhánh hiện tại.' },
          ja: '{転|てん}{勤|きん}の {話|はなし}が ありますが、{今|いま}の {支|し}{店|てん}に {残|のこ}ろうと {思|おも}っています。'
        },
        {
          prompt: { vi: 'Tôi định trình bày kế hoạch mới trong cuộc họp tháng sau.' },
          ja: '{来|らい}{月|げつ}の {会|かい}{議|ぎ}で {新|あたら}しい {計|けい}{画|かく}を {発|はっ}{表|ぴょう}しようと {思|おも}っています。'
        },
        {
          prompt: { vi: 'Cuối tuần tôi định đưa con đi sở thú.' },
          ja: '{週|しゅう}{末|まつ}は {子|こ}どもと {動|どう}{物|ぶつ}{園|えん}へ {行|い}こうと {思|おも}っています。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / V-ない + つもりです',
      items: [
        {
          prompt: { vi: 'Kỳ nghỉ hè tôi định về nước.' },
          ja: '{夏|なつ}{休|やす}みは {国|くに}へ {帰|かえ}る つもりです。'
        },
        {
          prompt: { vi: 'Nghĩ cho gia đình, tôi định không chuyển công tác.' },
          ja: '{家|か}{族|ぞく}の ことを {考|かんが}えて、{転|てん}{勤|きん}しない つもりです。'
        },
        {
          prompt: { vi: 'Từ năm nay tôi định không hút thuốc nữa.' },
          ja: '{今|こ}{年|とし}から たばこを {吸|す}わない つもりです。'
        },
        {
          prompt: { vi: 'Học xong cao học, tôi định tìm việc ở làng quê mình.' },
          ja: '{大|だい}{学|がく}{院|いん}を {卒|そつ}{業|ぎょう}したら、ふるさとの {村|むら}で {仕|し}{事|ごと}を {見|み}つける つもりです。'
        },
        {
          prompt: { vi: 'Tiếng Nhật thì từ giờ tôi định sẽ học mãi.' },
          ja: '{日|に}{本|ほん}{語|ご}は これからも ずっと {勉|べん}{強|きょう}する つもりです。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の + {予|よ}{定|てい}です',

      items: [
        {
          prompt: { vi: 'Đám cưới dự định vào tháng 6.' },
          ja: '{結|けっ}{婚|こん}{式|しき}は 6{月|がつ}の {予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Buổi thuyết trình dự kiến vào thứ sáu tuần sau.' },
          ja: '{発|はっ}{表|ぴょう}は {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}の {予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Tháng sau tôi dự định đi công tác ở chi nhánh Osaka.' },
          ja: '{来|らい}{月|げつ} {大|おお}{阪|さか}の {支|し}{店|てん}へ {出|しゅっ}{張|ちょう}する {予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Chiều về tôi dự định đi chuyến Nozomi số 12.' },
          ja: '{帰|かえ}りは のぞみ12{号|ごう}に {乗|の}る {予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Cuộc họp dự kiến kết thúc lúc 3 giờ.' },
          ja: '{会|かい}{議|ぎ}は 3{時|じ}に {終|お}わる {予|よ}{定|てい}です。'
        }
      ]
    },
    {
      pattern: 'まだ V-て いません',
      items: [
        {
          prompt: { vi: 'Tôi chưa viết bài văn.' },
          ja: '{作|さく}{文|ぶん}は まだ {書|か}いて いません。'
        },
        {
          prompt: { vi: 'Tôi vẫn chưa tìm được căn hộ mới.' },
          ja: '{新|あたら}しい アパートは まだ {見|み}つけて いません。'
        },
        {
          prompt: { vi: 'Tôi chưa đăng ký.' },
          ja: 'まだ {申|もう}し{込|こ}んで いません。'
        },
        {
          prompt: { vi: 'Tôi chưa xin nghỉ.' },
          ja: '{休|やす}みは まだ {取|と}って いません。'
        },
        {
          prompt: { vi: 'Tôi vẫn chưa ăn trưa.' },
          ja: '{昼|ひる}ご{飯|はん}は まだ {食|た}べて いません。'
        }
      ]
    },
    {
      pattern: 'V-stem as noun',
      items: [
        {
          prompt: { vi: 'Tôi ngủ một chút trên chuyến tàu về.' },
          ja: '{帰|かえ}りの {電|でん}{車|しゃ}で {少|すこ}し {寝|ね}ました。'
        },
        {
          prompt: { vi: 'Đăng ký hội thảo ở đâu ạ?' },
          ja: 'セミナーの {申|もう}し{込|こ}みは どこで しますか。'
        },
        {
          prompt: { vi: 'Lượt đi bằng xe buýt, lượt về bằng tàu điện.' },
          ja: '{行|い}きは バスで、{帰|かえ}りは {電|でん}{車|しゃ}です。'
        },
        {
          prompt: { vi: 'Ngày nghỉ anh thường làm gì?' },
          ja: '{休|やす}みの {日|ひ}は いつも {何|なに}を して いますか。'
        },
        {
          prompt: { vi: 'Chuyến Shinkansen chiều về lúc mấy giờ?' },
          ja: '{帰|かえ}りの {新|しん}{幹|かん}{線|せん}は {何|なん}{時|じ}ですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Nghỉ một chút nhé?' },
      ja: 'ちょっと {休|やす}まない？'
    }
  ]
};
