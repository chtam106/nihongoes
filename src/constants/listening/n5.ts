import type { ListeningExercise } from '@/types/listening.ts';
import { N5_LISTENING_DAILY } from './n5-daily.ts';
import { N5_LISTENING_JLPT } from './n5-jlpt.ts';
import { N5_LISTENING_PART_2 } from './n5-part-2.ts';
import { N5_LISTENING_PART_3 } from './n5-part-3.ts';

/**
 * N5 listening exercises, written by hand: N5 words and grammar, N5 kanji with furigana like the
 * real paper's reading texts, and every character in one fixed voice.
 */
export const N5_LISTENING: ListeningExercise[] = [
  {
    id: 'phone-call',
    kind: 'phone',
    title: { vi: 'Gọi điện thoại' },
    intro: { vi: 'Yamashita gọi điện cho Tanaka để hỏi về bữa tiệc takoyaki hôm Chủ nhật.' },
    speakers: [
      { id: 'tanaka', name: '{田|た}{中|なか}', gender: 'female', voice: 107 },
      { id: 'yamashita', name: '{山|やま}{下|した}', gender: 'male', voice: 11 }
    ],
    lines: [
      {
        speakerId: 'tanaka',
        ja: 'はい、{田|た}{中|なか}です。',
        translation: { vi: 'Vâng, Tanaka nghe đây.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'もしもし、{山|やま}{下|した}です。{今|いま}、いいですか。',
        translation: { vi: 'A lô, tôi là Yamashita đây. Bây giờ nói chuyện được không?' }
      },
      {
        speakerId: 'tanaka',
        ja: 'ええ、どうぞ。',
        translation: { vi: 'Ừ, được chứ.' }
      },
      {
        speakerId: 'yamashita',
        ja: '{日|にち}{曜|よう}{日|び}の たこやきパーティーは、{何|なん}{時|じ}からですか。',
        translation: { vi: 'Tiệc takoyaki hôm Chủ nhật bắt đầu từ mấy giờ?' }
      },
      {
        speakerId: 'tanaka',
        ja: '{四|よ}{時|じ}からです。でも、{山|やま}{下|した}さんは すこし はやく {来|く}る ことが できますか。',
        translation: { vi: 'Từ 4 giờ. Nhưng cậu đến sớm một chút được không?' }
      },
      {
        speakerId: 'yamashita',
        ja: 'ええ、できますよ。どうしてですか。',
        translation: { vi: 'Được chứ. Sao thế?' }
      },
      {
        speakerId: 'tanaka',
        ja: 'ひとりで りょうりを {作|つく}りますから、ちょっと たいへんです。',
        translation: { vi: 'Tôi nấu nướng một mình nên hơi vất vả.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'じゃあ、{三|さん}{時|じ}に {行|い}って、てつだいますね。',
        translation: { vi: 'Vậy 3 giờ tôi đến phụ nhé.' }
      },
      {
        speakerId: 'tanaka',
        ja: 'わあ、ありがとうございます！',
        translation: { vi: 'Ôi, cảm ơn cậu!' }
      },
      {
        speakerId: 'yamashita',
        ja: '{駅|えき}から うちまで、どう {行|い}きますか。',
        translation: { vi: 'Từ nhà ga đến nhà cậu đi thế nào?' }
      },
      {
        speakerId: 'tanaka',
        ja: 'みどりの バスに のって、{三|みっ}つ{目|め}で おりて ください。{前|まえ}に {白|しろ}い マンションが あります。',
        translation: {
          vi: 'Cậu lên xe buýt màu xanh lá rồi xuống ở bến thứ ba. Ngay phía trước có một tòa chung cư màu trắng.'
        }
      },
      {
        speakerId: 'yamashita',
        ja: '{白|しろ}い マンションですね。{何|なん}{階|がい}ですか。',
        translation: { vi: 'Chung cư màu trắng nhỉ. Tầng mấy?' }
      },
      {
        speakerId: 'tanaka',
        ja: '{二|に}{階|かい}です。',
        translation: { vi: 'Tầng 2.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'パーティーには だれが {来|き}ますか。',
        translation: { vi: 'Tiệc có những ai đến?' }
      },
      {
        speakerId: 'tanaka',
        ja: '{会|かい}{社|しゃ}の {友|とも}だちが ふたりと、わたしの いもうとが {来|き}ます。',
        translation: { vi: 'Hai người bạn ở công ty và em gái tôi.' }
      },
      {
        speakerId: 'tanaka',
        ja: 'いもうとは たこが きらいですから、いもうとの たこやきには チーズを {入|い}れます。',
        translation: { vi: 'Em gái tôi ghét bạch tuộc nên takoyaki của nó tôi sẽ cho phô mai vào.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'チーズも おいしいですよね。じゃあ、ぼくは アイスクリームを {買|か}って {行|い}きます。',
        translation: { vi: 'Phô mai cũng ngon mà. Vậy tôi mua kem mang đến nhé.' }
      },
      {
        speakerId: 'tanaka',
        ja: 'いいですね！みんな {大|だい}{好|す}きですよ。',
        translation: { vi: 'Hay quá! Ai cũng thích kem lắm.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'じゃあ、{日|にち}{曜|よう}{日|び}に。',
        translation: { vi: 'Vậy hẹn Chủ nhật nhé.' }
      },
      {
        speakerId: 'tanaka',
        ja: 'はい。{待|ま}って いますね。',
        translation: { vi: 'Ừ. Tôi đợi cậu nhé.' }
      }
    ],
    questions: [
      {
        id: 'phone-call-1',
        prompt:
          '{山|やま}{下|した}さんは {何|なん}{時|じ}に {田|た}{中|なか}さんの うちへ {行|い}きますか。',
        choices: ['{二|に}{時|じ}', '{三|さん}{時|じ}', '{四|よ}{時|じ}', '{五|ご}{時|じ}'],
        answer: 1
      },
      {
        id: 'phone-call-2',
        prompt: '{山|やま}{下|した}さんは どうして はやく {行|い}きますか。',
        choices: [
          'ほかの {友|とも}だちに {会|あ}いたいから',
          '{五|ご}{時|じ}に {帰|かえ}るから',
          'りょうりを てつだうから',
          'バスが すくないから'
        ],
        answer: 2
      },
      {
        id: 'phone-call-3',
        prompt: '{田|た}{中|なか}さんの うちは どこですか。',
        choices: [
          '{駅|えき}の {前|まえ}の マンション',
          '{白|しろ}い マンションの {二|に}{階|かい}',
          '{白|しろ}い マンションの {三|さん}{階|がい}',
          '{会|かい}{社|しゃ}の となり'
        ],
        answer: 1
      },
      {
        id: 'phone-call-4',
        prompt: 'いもうとさんは {何|なに}が きらいですか。',
        choices: ['たこ', 'チーズ', 'アイスクリーム', 'とりにく'],
        answer: 0
      },
      {
        id: 'phone-call-5',
        prompt: '{山|やま}{下|した}さんは {何|なに}を {買|か}って {行|い}きますか。',
        choices: ['チーズ', 'たこ', '{飲|の}み{物|もの}', 'アイスクリーム'],
        answer: 3
      }
    ]
  },
  {
    id: 'store-announcement',
    kind: 'announcement',
    title: { vi: 'Thông báo ở cửa hàng bách hóa' },
    intro: { vi: 'Thông báo trên loa của cửa hàng bách hóa Sakura vào một ngày thứ Bảy.' },
    speakers: [{ id: 'announcer', name: 'アナウンス', gender: 'female', voice: 10 }],
    lines: [
      {
        speakerId: 'announcer',
        ja: 'みなさま、こんにちは。さくらデパートへ ようこそ。',
        translation: {
          vi: 'Xin chào quý khách. Chào mừng quý khách đến với cửa hàng bách hóa Sakura.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'きょうは {土|ど}{曜|よう}{日|び}ですから、いろいろな ものが {安|やす}いです。',
        translation: { vi: 'Hôm nay là thứ Bảy nên nhiều món hàng đang giảm giá.' }
      },
      {
        speakerId: 'announcer',
        ja: '{一|いっ}{階|かい}の くつは、きょう ぜんぶ {千|せん}{円|えん}です。',
        translation: { vi: 'Hôm nay toàn bộ giày ở tầng 1 đồng giá 1.000 yên.' }
      },
      {
        speakerId: 'announcer',
        ja: '{二|に}{階|かい}では {女|おんな}の {人|ひと}の ふくを うって います。あたたかい セーターが {安|やす}いですよ。',
        translation: { vi: 'Tầng 2 bán quần áo nữ. Áo len ấm đang có giá rẻ.' }
      },
      {
        speakerId: 'announcer',
        ja: '{三|さん}{階|がい}は {子|こ}どもの ふくと おもちゃです。',
        translation: { vi: 'Tầng 3 là quần áo trẻ em và đồ chơi.' }
      },
      {
        speakerId: 'announcer',
        ja: '{午|ご}{後|ご} {二|に}{時|じ}から、{三|さん}{階|がい}で {子|こ}どもの ための ピアノの コンサートが あります。',
        translation: { vi: 'Từ 2 giờ chiều, ở tầng 3 có buổi hòa nhạc piano dành cho trẻ em.' }
      },
      {
        speakerId: 'announcer',
        ja: '{四|よん}{階|かい}は レストランです。{午|ご}{前|ぜん} {十|じゅう}{一|いち}{時|じ}から {夜|よる} {九|く}{時|じ}まで あいて います。',
        translation: { vi: 'Tầng 4 là khu nhà hàng, mở cửa từ 11 giờ sáng đến 9 giờ tối.' }
      },
      {
        speakerId: 'announcer',
        ja: 'きょうは {四|よん}{階|かい}の きっさてんの コーヒーが {百|ひゃく}{円|えん}です。',
        translation: { vi: 'Hôm nay cà phê ở quán cà phê tầng 4 chỉ 100 yên.' }
      },
      {
        speakerId: 'announcer',
        ja: '{五|ご}{階|かい}は ほんやです。',
        translation: { vi: 'Tầng 5 là hiệu sách.' }
      },
      {
        speakerId: 'announcer',
        ja: 'それから、おしらせです。あおい かさを {一|いっ}{階|かい}の トイレの {前|まえ}で {見|み}つけました。',
        translation: {
          vi: 'Sau đây là một thông báo. Chúng tôi tìm thấy một chiếc ô màu xanh trước nhà vệ sinh tầng 1.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'かさを なくした かたは、{一|いっ}{階|かい}の うけつけへ {来|き}て ください。',
        translation: { vi: 'Quý khách nào bị mất ô, xin mời đến quầy lễ tân ở tầng 1.' }
      },
      {
        speakerId: 'announcer',
        ja: 'デパートは {夜|よる} {八|はち}{時|じ}までです。',
        translation: { vi: 'Cửa hàng bách hóa mở cửa đến 8 giờ tối.' }
      },
      {
        speakerId: 'announcer',
        ja: 'どうぞ ゆっくり かいものを たのしんで ください。',
        translation: { vi: 'Chúc quý khách mua sắm vui vẻ.' }
      }
    ],
    questions: [
      {
        id: 'store-announcement-1',
        prompt: 'きょう、{一|いっ}{階|かい}の くつは いくらですか。',
        choices: [
          '{百|ひゃく}{円|えん}',
          '{千|せん}{円|えん}',
          '{二|に}{千|せん}{円|えん}',
          '{八|はっ}{千|せん}{円|えん}'
        ],
        answer: 1
      },
      {
        id: 'store-announcement-2',
        prompt: 'ピアノの コンサートは {何|なん}{階|がい}で ありますか。',
        choices: [
          '{二|に}{階|かい}',
          '{三|さん}{階|がい}',
          '{四|よん}{階|かい}',
          '{五|ご}{階|かい}'
        ],
        answer: 1
      },
      {
        id: 'store-announcement-3',
        prompt: 'きょう {百|ひゃく}{円|えん}の ものは {何|なん}ですか。',
        choices: ['コーヒー', 'セーター', 'ほん', 'おもちゃ'],
        answer: 0
      },
      {
        id: 'store-announcement-4',
        prompt: 'かさを なくした {人|ひと}は どこへ {行|い}きますか。',
        choices: [
          '{一|いっ}{階|かい}の トイレ',
          '{一|いっ}{階|かい}の うけつけ',
          '{四|よん}{階|かい}の きっさてん',
          '{五|ご}{階|かい}の ほんや'
        ],
        answer: 1
      },
      {
        id: 'store-announcement-5',
        prompt: 'レストランは {何|なん}{時|じ}まで あいて いますか。',
        choices: [
          '{夜|よる} {八|はち}{時|じ}',
          '{夜|よる} {九|く}{時|じ}',
          '{夜|よる} {十|じゅう}{時|じ}',
          '{午|ご}{前|ぜん} {十|じゅう}{一|いち}{時|じ}'
        ],
        answer: 1
      }
    ]
  },
  ...N5_LISTENING_PART_2,
  ...N5_LISTENING_PART_3,
  ...N5_LISTENING_DAILY,
  ...N5_LISTENING_JLPT
];
