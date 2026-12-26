import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson33SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Imperative / Prohibitive',
      items: [
        { prompt: 'Động đất! Chạy mau!', ja: '{地|じ}{震|しん}だ！{早|はや}く{逃|に}げろ！' },
        {
          prompt: 'Đừng làm ồn trong thư viện! (bố mắng con)',
          ja: '{図|と}{書|しょ}{館|かん}で{騒|さわ}ぐな！'
        },
        {
          prompt: 'Cố lên! Chạy nhanh nữa lên!',
          ja: '{頑|がん}{張|ば}れ！もっと{速|はや}く{走|はし}れ！'
        },
        { prompt: 'Nguy hiểm! Dừng lại!', ja: '{危|あぶ}ない！{止|と}まれ！' },
        {
          prompt: 'Đừng bỏ cuộc! Cố lên nữa đi!',
          ja: 'あきらめるな！もっと{頑|がん}{張|ば}れ！'
        }
      ]
    },
    {
      pattern: 'V-ます なさい',
      items: [
        {
          prompt: 'Khi qua đường, con chú ý xe cộ nhé.',
          ja: '{道|みち}を{渡|わた}るときは、{車|くるま}に{注|ちゅう}{意|い}しなさい。'
        },
        {
          prompt: 'Giờ học sắp bắt đầu rồi. Các em mau về chỗ đi.',
          ja: 'もうすぐ{授|じゅ}{業|ぎょう}が{始|はじ}まりますよ。{早|はや}く{席|せき}に{戻|もど}りなさい。'
        },
        {
          prompt: '10 giờ rồi đấy. Con mau đi ngủ đi.',
          ja: 'もう{10|じゅう}{時|じ}ですよ。{早|はや}く{寝|ね}なさい。'
        },
        {
          prompt: 'Trước khi đi chơi, con làm bài tập đi.',
          ja: '{遊|あそ}びに{行|い}く{前|まえ}に、{宿|しゅく}{題|だい}をしなさい。'
        },
        { prompt: 'Con chào thầy đi.', ja: '{先|せん}{生|せい}にあいさつをしなさい。' }
      ]
    },
    {
      pattern: '～と {書|か}いて あります / ～と {読|よ}みます',
      items: [
        {
          prompt: 'Ở lối vào có ghi "立入禁止".',
          ja: '{入|いり}{口|ぐち}に「{立|たち}{入|いり}{禁|きん}{止|し}」と{書|か}いてあります。'
        },
        {
          prompt: 'Chữ "出口" đọc là "でぐち".',
          ja: '「{出|で}{口|ぐち}」は「でぐち」と{読|よ}みます。'
        },
        {
          prompt: 'Ở cái máy này có ghi "使用禁止".',
          ja: 'この{機|き}{械|かい}に「{使|し}{用|よう}{禁|きん}{止|し}」と{書|か}いてあります。'
        },
        {
          prompt: 'Ở đằng kia có ghi "非常口".',
          ja: 'あそこに「{非|ひ}{常|じょう}{口|ぐち}」と{書|か}いてあります。'
        },
        {
          prompt: 'Chữ Hán này đọc là gì?',
          ja: 'この{漢|かん}{字|じ}は{何|なん}と{読|よ}みますか？'
        }
      ]
    },
    {
      pattern: 'X は Y という {意|い}{味|み}です',
      items: [
        {
          prompt: '"無料" nghĩa là không cần trả tiền.',
          ja: '「{無|む}{料|りょう}」はお{金|かね}を{払|はら}わなくてもいいという{意|い}{味|み}です。'
        },
        { prompt: 'Ký hiệu này nghĩa là gì?', ja: 'このマークはどういう{意|い}{味|み}ですか？' },
        {
          prompt: '"使用中" nghĩa là bây giờ đang sử dụng.',
          ja: '「{使|し}{用|よう}{中|ちゅう}」は{今|いま}{使|つか}っているという{意|い}{味|み}です。'
        },
        {
          prompt: 'Ký hiệu này nghĩa là tái chế được.',
          ja: 'このマークはリサイクルできるという{意|い}{味|み}です。'
        },
        {
          prompt: '"飲み放題" nghĩa là uống bao nhiêu cũng được.',
          ja: '「{飲|の}み{放|ほう}{題|だい}」はいくら{飲|の}んでもいいという{意|い}{味|み}です。'
        }
      ]
    },
    {
      pattern: '「～」/ Plain form + と {言|い}って いました',
      items: [
        {
          prompt: 'Cảnh sát nói là không được đỗ xe ở đây.',
          ja: '{警|けい}{察|さつ}は、ここに{車|くるま}を{止|と}めてはいけないと{言|い}っていました。'
        },
        {
          prompt: 'Anh Miller nói là buổi lễ bắt đầu lúc 10 giờ.',
          ja: 'ミラーさんは、{式|しき}は{10|じゅう}{時|じ}に{始|はじ}まると{言|い}っていました。'
        },
        {
          prompt: 'Thầy giáo nói hạn chót nộp báo cáo là thứ sáu.',
          ja: '{先|せん}{生|せい}は、レポートの{締|し}め{切|き}りは{金|きん}{曜|よう}{日|び}だと{言|い}っていました。'
        },
        {
          prompt: 'Chị Sato nói là không dự được cuộc họp ngày mai.',
          ja: '{佐|さ}{藤|とう}さんはあしたの{会|かい}{議|ぎ}に{出|しゅっ}{席|せき}できないと{言|い}っていました。'
        },
        {
          prompt: 'Anh Suzuki nói khoảng 30 phút nữa sẽ quay lại.',
          ja: '{鈴|すず}{木|き}さんは{30分|さんじゅっぷん}ほどで{戻|もど}ると{言|い}っていました。'
        }
      ]
    },
    {
      pattern: '「～」/ Plain form + と {伝|つた}えて いただけませんか',
      items: [
        {
          prompt: 'Anh nhắn giúp anh Tanaka là cuộc họp từ 3 giờ được không ạ?',
          ja: '{田|た}{中|なか}さんに{会|かい}{議|ぎ}は{3|さん}{時|じ}からだと{伝|つた}えていただけませんか？'
        },
        {
          prompt: 'Chị nhắn giúp trưởng phòng là tôi sẽ đến muộn khoảng 10 phút được không ạ?',
          ja: '{部|ぶ}{長|ちょう}に{10分|じゅっぷん}ほど{遅|おく}れると{伝|つた}えていただけませんか？'
        },
        {
          prompt: 'Anh nhắn giúp chị Watanabe hạn chót là ngày kia được không ạ?',
          ja: '{渡|わた}{辺|なべ}さんに{締|し}め{切|き}りはあさってだと{伝|つた}えていただけませんか？'
        },
        {
          prompt: 'Chị nhắn giúp anh Wang là "Lát nữa gọi điện cho tôi nhé" được không ạ?',
          ja: 'ワンさんに「あとで{電|でん}{話|わ}をください」と{伝|つた}えていただけませんか？'
        },
        {
          prompt: 'Anh nhắn giúp chị Maria là buổi lễ ngày mai bắt đầu lúc 10 giờ được không ạ?',
          ja: 'マリアさんにあしたの{式|しき}は{10|じゅう}{時|じ}に{始|はじ}まると{伝|つた}えていただけませんか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Không được rồi. Tôi không chạy nổi nữa.',
      ja: 'だめです。もう{走|はし}れません。'
    },
    { prompt: 'Cố lên!', ja: '{頑|がん}{張|ば}れ！' }
  ]
};
