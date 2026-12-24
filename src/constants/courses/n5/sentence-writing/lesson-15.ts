import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson15SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-ても いいですか / V-ても いいです',
      items: [
        {
          prompt: { vi: 'Tôi xem ca-ta-lô này được không?' },
          ja: 'この カタログを {見|み}ても いいですか。'
        },
        {
          prompt: { vi: 'Tôi để tài liệu ở đây được không?' },
          ja: 'ここに {資|し}{料|りょう}を {置|お}いても いいですか。'
        },
        {
          prompt: { vi: 'Tôi dùng kim từ điển này được không?' },
          ja: 'この {電|でん}{子|し}{辞|じ}{書|しょ}を {使|つか}っても いいですか。'
        },
        {
          prompt: { vi: 'Tôi chụp ảnh ở đây được không? ...Được chứ.' },
          ja: 'ここで {写|しゃ}{真|しん}を {撮|と}っても いいですか。……はい、いいですよ。'
        },
        {
          prompt: { vi: 'Tôi mang bảng giờ này về được không?' },
          ja: 'この {時|じ}{刻|こく}{表|ひょう}を {持|も}って {帰|かえ}っても いいですか。'
        }
      ]
    },
    {
      pattern: 'V-ては いけません',
      items: [
        {
          prompt: { vi: 'Không được mang tài liệu về.' },
          ja: '{資|し}{料|りょう}を {持|も}って {帰|かえ}っては いけません。'
        },
        {
          prompt: { vi: 'Không được sao chép phần mềm này.' },
          ja: 'この ソフトを コピーしては いけません。'
        },
        {
          prompt: { vi: 'Không được hút thuốc ở đây.' },
          ja: 'ここで たばこを {吸|す}っては いけません。'
        },
        {
          prompt: { vi: 'Không được để túi lên bàn này.' },
          ja: 'この {机|つくえ}に かばんを {置|お}いては いけません。'
        },
        {
          prompt: { vi: 'Không được chụp ảnh trong bảo tàng mỹ thuật.' },
          ja: '{美|び}{術|じゅつ}{館|かん}の {中|なか}で {写|しゃ}{真|しん}を {撮|と}っては いけません。'
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      items: [
        {
          prompt: { vi: 'Tôi biết người đó.' },
          ja: '{私|わたし}は その {人|ひと}を {知|し}っています。'
        },
        {
          prompt: {
            vi: 'Anh có biết số điện thoại của chị Yamada không? ...Không, tôi không biết.'
          },
          ja: '{山|やま}{田|だ}さんの {電|でん}{話|わ}{番|ばん}{号|ごう}を {知|し}っていますか。……いいえ、{知|し}りません。'
        },
        {
          prompt: { vi: 'Bây giờ tôi sống ở Osaka.' },
          ja: '{今|いま} {大|おお}{阪|さか}に {住|す}んでいます。'
        },
        {
          prompt: { vi: 'Anh Miller đã kết hôn chưa? ...Rồi, anh ấy đã kết hôn.' },
          ja: 'ミラーさんは {結|けっ}{婚|こん}していますか。……はい、{結|けっ}{婚|こん}しています。'
        },
        {
          prompt: { vi: 'Bây giờ anh sống ở đâu? ...Tôi sống ở Yokohama.' },
          ja: '{今|いま} どこに {住|す}んでいますか。……{横|よこ}{浜|はま}に {住|す}んでいます。'
        },
        {
          prompt: { vi: 'Anh trai tôi vẫn độc thân. Anh ấy sống ở Tokyo.' },
          ja: '{兄|あに}は まだ {独|どく}{身|しん}です。{東|とう}{京|きょう}に {住|す}んでいます。'
        }
      ]
    },
    {
      pattern: 'V-ています (occupation)',
      items: [
        {
          prompt: { vi: 'Bố tôi làm quần áo ở nhà máy.' },
          ja: '{父|ちち}は {工|こう}{場|じょう}で {服|ふく}を {作|つく}っています。'
        },
        {
          prompt: { vi: 'Chị tôi bán sản phẩm ở cửa hàng.' },
          ja: '{姉|あね}は {店|みせ}で {製|せい}{品|ひん}を {売|う}っています。'
        },
        {
          prompt: { vi: 'Chị Sato nghiên cứu kinh tế ở trường đại học.' },
          ja: '{佐|さ}{藤|とう}さんは {大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}しています。'
        },
        {
          prompt: { vi: 'Yuki làm phần mềm ở công ty.' },
          ja: 'ゆきさんは {会|かい}{社|しゃ}で ソフトを {作|つく}っています。'
        },
        {
          prompt: { vi: 'Chuyên ngành của tôi là kinh tế. Tôi nghiên cứu ở đại học.' },
          ja: '{私|わたし}の {専|せん}{門|もん}は {経|けい}{済|ざい}です。{大|だい}{学|がく}で {研|けん}{究|きゅう}しています。'
        }
      ]
    },
    {
      pattern: 'N に V',
      items: [
        {
          prompt: { vi: 'Lạnh quá, mình vào quán cà phê này đi.' },
          ja: '{寒|さむ}いですから、この {喫|きっ}{茶|さ}{店|てん}に {入|はい}りましょう。'
        },
        {
          prompt: { vi: 'Chiều nay tôi đi nha sĩ.' },
          ja: '{午|ご}{後|ご} {歯|は}{医|い}{者|しゃ}に {行|い}きます。'
        },
        {
          prompt: { vi: 'Sáng nào tôi cũng lên chuyến tàu 7 giờ.' },
          ja: '{毎|まい}{朝|あさ} 7{時|じ}の {電|でん}{車|しゃ}に {乗|の}ります。'
        },
        {
          prompt: { vi: 'Năm sau tôi muốn vào một trường đại học ở Nhật.' },
          ja: '{来|らい}{年|ねん} {日|に}{本|ほん}の {大|だい}{学|がく}に {入|はい}りたいです。'
        },
        {
          prompt: { vi: 'Em gái tôi học trung học phổ thông.' },
          ja: '{妹|いもうと}は {高|こう}{校|こう}に {行|い}っています。'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      items: [
        {
          prompt: { vi: 'Tôi để tài liệu lên bàn.' },
          ja: '{机|つくえ}に {資|し}{料|りょう}を {置|お}きます。'
        },
        {
          prompt: { vi: 'Tôi bỏ từ điển điện tử vào cặp.' },
          ja: 'かばんに {電|でん}{子|し}{辞|じ}{書|しょ}を {入|い}れます。'
        },
        {
          prompt: { vi: 'Hãy để ca-ta-lô lên bàn.' },
          ja: 'テーブルに カタログを {置|お}いて ください。'
        },
        {
          prompt: { vi: 'Tôi cho quần áo cũ vào thùng.' },
          ja: '{古|ふる}い {服|ふく}を {箱|はこ}に {入|い}れました。'
        },
        {
          prompt: { vi: 'Hãy để bảng giờ lên bàn này.' },
          ja: 'この {机|つくえ}に {時|じ}{刻|こく}{表|ひょう}を {置|お}いて ください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Gia đình anh/chị thế nào?' },
      ja: 'ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。'
    },
    {
      prompt: { vi: 'mọi người, các anh/chị' },
      ja: '{皆|みな}さん'
    }
  ]
};
