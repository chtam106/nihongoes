import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson36SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-dict ように',
      items: [
        {
          prompt: {
            vi: 'Tôi cố gắng tiết kiệm tiền hàng tháng.',
            en: 'I try to save money every month.'
          },
          ja: '{毎|まい}{月|つき} {貯|ちょ}{金|きん}する ように しています。'
        },
        {
          prompt: {
            vi: 'Tôi cố gắng tập kiếm đạo hàng tuần.',
            en: 'I try to do kendo every week.'
          },
          ja: '{毎|まい}{週|しゅう} {剣|けん}{道|どう}を する ように しています。'
        },
        {
          prompt: {
            vi: 'Tôi cố gắng đi bộ 30 phút mỗi sáng.',
            en: 'I try to walk for 30 minutes every morning.'
          },
          ja: '{毎|まい}{朝|あさ} {３０分|さんじゅっぷん} {歩|ある}く ように しています。'
        },
        {
          prompt: {
            vi: 'Tôi cho thức ăn vào tủ lạnh để không bị thiu.',
            en: "I put food in the refrigerator so that it doesn't go bad."
          },
          ja: '{食|た}べ{物|もの}が {腐|くさ}らない ように {冷|れい}{蔵|ぞう}{庫|こ}に {入|い}れます。'
        },
        {
          prompt: {
            vi: 'Tôi ra sớm để không mắc kẹt giờ cao điểm.',
            en: "I leave early so that I don't get caught in rush hour. (use ラッシュに入る)"
          },
          ja: 'ラッシュに {入|はい}らない ように {早|はや}く {出|で}ます。'
        },
        {
          prompt: {
            vi: 'Tôi nói tiếng Nhật trong mức có thể.',
            en: 'I try to speak Japanese as much as possible.'
          },
          ja: 'できるだけ {日|に}{本|ほん}{語|ご}を {話|はな}す ように しています。'
        },
        {
          prompt: {
            vi: 'Tôi đọc sách để nói được về vũ trụ.',
            en: 'I read books so that I can talk about space.'
          },
          ja: '{宇|う}{宙|ちゅう}の {話|はなし}が できる ように {本|ほん}を {読|よ}みます。'
        },
        {
          prompt: {
            vi: 'Tôi cố gắng đi cầu thang thay vì dùng thang máy.',
            en: 'I try to use the stairs instead of using the elevator.'
          },
          ja: 'エレベーターを {使|つか}わないで、{階|かい}{段|だん}を {使|つか}う ように しています。'
        }
      ]
    },
    {
      pattern: 'V-dict / ない ようになりました',
      items: [
        {
          prompt: {
            vi: 'Cuối cùng tôi đã bơi được.',
            en: 'I can finally swim. (use 水泳)'
          },
          ja: 'やっと {水|すい}{泳|えい}が できる ようになりました。'
        },
        {
          prompt: {
            vi: 'Dạo này tôi đã khá quen với công việc.',
            en: "These days I've gotten fairly used to my work. (use ようになりました)"
          },
          ja: 'このごろ {仕|し}{事|ごと}に かなり {慣|な}れる ようになりました。'
        },
        {
          prompt: {
            vi: 'Tôi đã chơi giỏi được bản nhạc đó.',
            en: 'I can play that song well now.'
          },
          ja: 'あの {曲|きょく}が {上|じょう}{手|ず}に {弾|ひ}ける ようになりました。'
        },
        {
          prompt: {
            vi: 'Tôi đã bắt đầu thử sức với những điều mới nhiều hơn trước.',
            en: "I've started taking on new challenges more than before. (use 新しいこと)"
          },
          ja: '{前|まえ}より {新|あたら}しい ことに チャレンジする ようになりました。'
        },
        {
          prompt: {
            vi: 'Gần đây nhiều người đã chuyển sang đọc sách trên điện thoại.',
            en: 'Recently many people have started reading books on their smartphones.'
          },
          ja: '{最|さい}{近|きん}は {多|おお}くの {人|ひと}が スマホで {本|ほん}を {読|よ}む ようになりました。'
        },
        {
          prompt: {
            vi: 'Cuối cùng tôi cũng đọc được báo tiếng Nhật.',
            en: 'I can finally read Japanese newspapers.'
          },
          ja: 'やっと {日|に}{本|ほん}{語|ご}の {新|しん}{聞|ぶん}が {読|よ}める ようになりました。'
        },
        {
          prompt: {
            vi: 'Con tôi đã chịu ăn rau rồi.',
            en: 'My child has started eating vegetables.'
          },
          ja: '{子|こ}どもが {野|や}{菜|さい}を {食|た}べる ようになりました。'
        }
      ]
    },
    {
      pattern: 'V-dict / ない ように (request)',
      items: [
        {
          prompt: {
            vi: 'Hãy cẩn thận để không gặp tai nạn.',
            en: "Please be careful so that you don't have an accident."
          },
          ja: '{事|じ}{故|こ}に あわない ように、{気|き}を つけて ください。'
        },
        {
          prompt: {
            vi: 'Hãy cố gắng đừng đến họp muộn.',
            en: 'Please try not to be late for the meeting.'
          },
          ja: '{会|かい}{議|ぎ}には {遅|おく}れない ように して ください。'
        },
        {
          prompt: {
            vi: 'Ngày mai hãy đến trước 8 giờ nhé.',
            en: "Please make sure to come by eight o'clock tomorrow."
          },
          ja: 'あしたは ８{時|じ}までに {来|く}る ように して ください。'
        },
        {
          prompt: {
            vi: 'Hãy nhớ đừng quên giấy tờ quan trọng.',
            en: 'Please make sure not to forget the important documents.'
          },
          ja: '{大|たい}{切|せつ}な {書|しょ}{類|るい}を {忘|わす}れない ように して ください。'
        },
        {
          prompt: {
            vi: 'Hãy nhớ uống thuốc trước khi ngủ.',
            en: 'Please make sure to take your medicine before you go to bed.'
          },
          ja: '{寝|ね}る {前|まえ}に {薬|くすり}を {飲|の}む ように して ください。'
        }
      ]
    },
    {
      pattern: 'na-adj / N + だから',
      items: [
        {
          prompt: {
            vi: 'Hôm nay rảnh nên đi xem phim đi.',
            en: "I'm free today, so let's go see a movie or something. (casual)"
          },
          ja: '{今日|きょう}は {暇|ひま}だから、{映|えい}{画|が}でも {見|み}に {行|い}こう。'
        },
        {
          prompt: {
            vi: 'Chỗ này yên tĩnh nên mình học ở đây nhé.',
            en: "It's quiet here, so let's study here."
          },
          ja: 'ここは {静|しず}かだから、ここで {勉|べん}{強|きょう}しましょう。'
        },
        {
          prompt: {
            vi: 'Tàu điện tiện nên ngày nào tôi cũng đi.',
            en: 'Trains are convenient, so I use them every day.'
          },
          ja: '{電|でん}{車|しゃ}は {便|べん}{利|り}だから、{毎|まい}{日|にち} {使|つか}っています。'
        },
        {
          prompt: {
            vi: 'Con sông này nguy hiểm, xin đừng bơi.',
            en: "This river is dangerous, so please don't swim in it."
          },
          ja: 'この {川|かわ}は {危|き}{険|けん}ですから、{泳|およ}がないで ください。'
        },
        {
          prompt: {
            vi: 'Bà tôi khỏe nên sáng nào cũng đi bơi.',
            en: 'My grandmother is healthy, so she goes to the pool to swim every morning.'
          },
          ja: '{祖|そ}{母|ぼ}は {元|げん}{気|き}だから、{毎|まい}{朝|あさ} プールへ {泳|およ}ぎに {行|い}きます。'
        },
        {
          prompt: {
            vi: 'Xa ga, bất tiện nên tôi muốn chuyển nhà.',
            en: "It's far from the station and inconvenient, so I want to move."
          },
          ja: '{駅|えき}から {遠|とお}くて {不|ふ}{便|べん}だから、{引|ひ}っ{越|こ}したいです。'
        },
        {
          prompt: {
            vi: 'Mai trời mưa nên nhớ mang ô.',
            en: "It'll be rainy tomorrow, so please take an umbrella with you. (use 雨だ)"
          },
          ja: 'あしたは {雨|あめ}だから、{傘|かさ}を {持|も}って {行|い}って ください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Quý khách hôm nay có làm điều gì đặc biệt không?',
        en: 'Are you doing anything special today? (respectful, to a guest)'
      },
      ja: 'お{客|きゃく}{様|さま}、{今日|きょう}は {特|とく}{別|べつ}な ことを していらっしゃいますか。'
    },
    {
      prompt: {
        vi: 'Tôi cố gắng vận động mỗi ngày.',
        en: 'I make an effort to exercise every day.'
      },
      ja: '{毎|まい}{日|にち} {運|うん}{動|どう}する ように しています。'
    }
  ]
};
