import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson15SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ても いいですか / V-ても いいです',
      items: [
        {
          prompt: {
            vi: 'Tôi xem catalog này được không?',
            en: 'May I look at this catalog?'
          },
          ja: 'このカタログを{見|み}てもいいですか？'
        },
        {
          prompt: {
            vi: 'Tôi để tài liệu ở đây được không?',
            en: 'May I put the materials here?'
          },
          ja: 'ここに{資|し}{料|りょう}を{置|お}いてもいいですか？'
        },
        {
          prompt: {
            vi: 'Tôi dùng từ điển điện tử này được không?',
            en: 'May I use this electronic dictionary?'
          },
          ja: 'この{電|でん}{子|し}{辞|じ}{書|しょ}を{使|つか}ってもいいですか？'
        },
        {
          prompt: {
            vi: 'Tôi chụp ảnh ở đây được không?',
            en: 'May I take photos here?'
          },
          ja: 'ここで{写|しゃ}{真|しん}を{撮|と}ってもいいですか？'
        },
        {
          prompt: {
            vi: 'Tôi xin bảng giờ chạy tàu này được không?',
            en: 'May I have this timetable? (use もらいます)'
          },
          ja: 'この{時|じ}{刻|こく}{表|ひょう}をもらってもいいですか？'
        }
      ]
    },
    {
      pattern: 'V-ては いけません',
      items: [
        {
          prompt: {
            vi: 'Không được đỗ xe ở đây.',
            en: 'You must not park here. (use 車)'
          },
          ja: 'ここに{車|くるま}を{止|と}めてはいけません。'
        },
        {
          prompt: {
            vi: 'Không được sao chép phần mềm này.',
            en: 'You must not copy this software.'
          },
          ja: 'このソフトをコピーしてはいけません。'
        },
        {
          prompt: {
            vi: 'Không được hút thuốc ở đây.',
            en: 'You must not smoke here.'
          },
          ja: 'ここでたばこを{吸|す}ってはいけません。'
        },
        {
          prompt: {
            vi: 'Không được để túi lên bàn này.',
            en: 'You must not put your bag on this desk.'
          },
          ja: 'この{机|つくえ}の{上|うえ}にかばんを{置|お}いてはいけません。'
        },
        {
          prompt: {
            vi: 'Không được chụp ảnh trong bảo tàng mỹ thuật.',
            en: 'You must not take photos in the art museum.'
          },
          ja: '{美|び}{術|じゅつ}{館|かん}で{写|しゃ}{真|しん}を{撮|と}ってはいけません。'
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      items: [
        {
          prompt: {
            vi: 'Tôi biết chị Karina.',
            en: 'I know Karina.'
          },
          ja: '{私|わたし}はカリナさんを{知|し}っています。'
        },
        {
          prompt: {
            vi: 'Anh có biết số điện thoại của anh Yamada không? ...Không, tôi không biết.',
            en: "Do you know Mr. Yamada's phone number? ...No, I don't."
          },
          ja: '{山|やま}{田|だ}さんの{電|でん}{話|わ}{番|ばん}{号|ごう}を{知|し}っていますか？……いいえ、{知|し}りません。'
        },
        {
          prompt: {
            vi: 'Bây giờ tôi sống ở Osaka.',
            en: 'I live in Osaka now.'
          },
          ja: '{今|いま}、{大|おお}{阪|さか}に{住|す}んでいます。'
        },
        {
          prompt: {
            vi: 'Chị Kimura đã có gia đình chưa? ...Rồi, chị ấy đã có gia đình.',
            en: 'Is Ms. Kimura married? ...Yes, she is married.'
          },
          ja: '{木|き}{村|むら}さんは{結|けっ}{婚|こん}していますか？……はい、{結|けっ}{婚|こん}しています。'
        },
        {
          prompt: {
            vi: 'Bây giờ anh sống ở đâu? ...Tôi sống ở Yokohama.',
            en: 'Where do you live now? ...I live in Yokohama.'
          },
          ja: '{今|いま}どこに{住|す}んでいますか？……{横|よこ}{浜|はま}に{住|す}んでいます。'
        },
        {
          prompt: {
            vi: 'Anh trai tôi độc thân. Anh ấy sống ở Tokyo.',
            en: 'My older brother is single. He lives in Tokyo.'
          },
          ja: '{兄|あに}は{独|どく}{身|しん}です。{東|とう}{京|きょう}に{住|す}んでいます。'
        }
      ]
    },
    {
      pattern: 'V-ています (occupation)',
      items: [
        {
          prompt: {
            vi: 'Bố tôi may quần áo ở nhà máy. (dùng 作ります)',
            en: 'My father makes clothes at a factory. (use 作ります)'
          },
          ja: '{父|ちち}は{工|こう}{場|じょう}で{服|ふく}を{作|つく}っています。'
        },
        {
          prompt: {
            vi: 'Chị gái tôi bán quần áo ở cửa hàng bách hóa.',
            en: 'My older sister sells clothes at a department store.'
          },
          ja: '{姉|あね}はデパートで{服|ふく}を{売|う}っています。'
        },
        {
          prompt: {
            vi: 'Chị Lin nghiên cứu kinh tế ở trường đại học.',
            en: 'Ms. Lin does research in economics at a university.'
          },
          ja: 'リンさんは{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}しています。'
        },
        {
          prompt: {
            vi: 'Em trai tôi làm phần mềm ở công ty.',
            en: 'My younger brother makes software at a company.'
          },
          ja: '{弟|おとうと}は{会|かい}{社|しゃ}でソフトを{作|つく}っています。'
        },
        {
          prompt: {
            vi: 'Chuyên ngành của tôi là kinh tế. Tôi nghiên cứu ở đại học.',
            en: 'My specialty is economics. I do research at a university.'
          },
          ja: '{私|わたし}の{専|せん}{門|もん}は{経|けい}{済|ざい}です。{大|だい}{学|がく}で{研|けん}{究|きゅう}しています。'
        }
      ]
    },
    {
      pattern: 'N に V',
      items: [
        {
          prompt: {
            vi: 'Trời lạnh nên mình vào quán cà phê này đi.',
            en: "It's cold, so let's go into this café."
          },
          ja: '{寒|さむ}いですから、この{喫|きっ}{茶|さ}{店|てん}に{入|はい}りましょう。'
        },
        {
          prompt: {
            vi: 'Không được vào phòng họp.',
            en: 'You must not go into the meeting room.'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}に{入|はい}ってはいけません。'
        },
        {
          prompt: {
            vi: 'Tôi ngồi ghế này được không?',
            en: 'May I sit on this chair?'
          },
          ja: 'この{椅|い}{子|す}に{座|すわ}ってもいいですか？'
        },
        {
          prompt: {
            vi: 'Năm sau tôi muốn vào một trường đại học ở Nhật.',
            en: 'Next year I want to enter a university in Japan.'
          },
          ja: '{来|らい}{年|ねん}、{日|に}{本|ほん}の{大|だい}{学|がく}に{入|はい}りたいです。'
        },
        {
          prompt: {
            vi: 'Tom đã ngồi cạnh tôi.',
            en: 'Tom sat next to me.'
          },
          ja: 'トムさんは{私|わたし}の{隣|となり}に{座|すわ}りました。'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      items: [
        {
          prompt: {
            vi: 'Tôi để tài liệu lên bàn.',
            en: 'I put the materials on the desk.'
          },
          ja: '{机|つくえ}の{上|うえ}に{資|し}{料|りょう}を{置|お}きます。'
        },
        {
          prompt: {
            vi: 'Anh viết địa chỉ vào đây nhé.',
            en: 'Please write your address here.'
          },
          ja: 'ここに{住|じゅう}{所|しょ}を{書|か}いてください。'
        },
        {
          prompt: {
            vi: 'Anh để catalog lên kệ này nhé.',
            en: 'Please put the catalog on this shelf.'
          },
          ja: 'この{棚|たな}にカタログを{置|お}いてください。'
        },
        {
          prompt: {
            vi: 'Tôi đã đỗ xe trước ngân hàng.',
            en: 'I parked the car in front of the bank.'
          },
          ja: '{銀|ぎん}{行|こう}の{前|まえ}に{車|くるま}を{止|と}めました。'
        },
        {
          prompt: {
            vi: 'Anh để bảng giờ chạy tàu lên bàn này nhé.',
            en: 'Please put the timetable on this desk.'
          },
          ja: 'この{机|つくえ}の{上|うえ}に{時|じ}{刻|こく}{表|ひょう}を{置|お}いてください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Gia đình anh/chị có khỏe không ạ?',
        en: 'How is your family? (polite)'
      },
      ja: 'ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？'
    }
  ]
};
