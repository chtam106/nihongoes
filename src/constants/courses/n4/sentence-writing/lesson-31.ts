import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson31SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-volitional',
      items: [
        {
          prompt: { vi: 'Mệt rồi nhỉ. Nghỉ giải lao thôi.' },
          ja: '{疲|つか}れたね。{休|きゅう}{憩|けい}しよう。'
        },
        {
          prompt: { vi: 'Chủ nhật mình cùng đi triển lãm nhé.' },
          ja: '{日|にち}{曜|よう}{日|び}、いっしょに{展|てん}{覧|らん}{会|かい}へ{行|い}こう。'
        },
        {
          prompt: { vi: 'Muộn rồi, mình về thôi.' },
          ja: 'もう{遅|おそ}いから、{帰|かえ}ろう。'
        },
        {
          prompt: { vi: 'Đói bụng rồi nhỉ. Ăn gì đó đi.' },
          ja: 'おなかがすいたね。{何|なに}か{食|た}べよう。'
        },
        {
          prompt: { vi: 'Trời đẹp nên mình đi dạo công viên nhé.' },
          ja: '{天|てん}{気|き}がいいから、{公|こう}{園|えん}を{散|さん}{歩|ぽ}しよう。'
        }
      ]
    },
    {
      pattern: 'V-volitional と {思|おも}っています',
      items: [
        {
          prompt: { vi: 'Tôi định dự kỳ thi đầu vào cao học.' },
          ja: '{大|だい}{学|がく}{院|いん}の{入|にゅう}{学|がく}{試|し}{験|けん}を{受|う}けようと{思|おも}っています。'
        },
        {
          prompt: { vi: 'Kỳ nghỉ dài này tôi định đi suối nước nóng với gia đình.' },
          ja: '{連|れん}{休|きゅう}は{家|か}{族|ぞく}と{温|おん}{泉|せん}へ{行|い}こうと{思|おも}っています。'
        },
        {
          prompt: { vi: 'Tôi định ở lại chi nhánh Osaka.' },
          ja: '{大|おお}{阪|さか}の{支|し}{店|てん}に{残|のこ}ろうと{思|おも}っています。'
        },
        {
          prompt: { vi: 'Tôi định công bố sản phẩm mới trong cuộc họp tháng sau.' },
          ja: '{来|らい}{月|げつ}の{会|かい}{議|ぎ}で{新|あたら}しい{製|せい}{品|ひん}を{発|はっ}{表|ぴょう}しようと{思|おも}っています。'
        },
        {
          prompt: { vi: 'Cuối tuần tôi định đi sở thú với con.' },
          ja: '{週|しゅう}{末|まつ}は{子|こ}どもと{動|どう}{物|ぶつ}{園|えん}へ{行|い}こうと{思|おも}っています。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / V-ない + つもりです',
      items: [
        {
          prompt: { vi: 'Nghỉ hè tôi định về nước.' },
          ja: '{夏|なつ}{休|やす}みは{国|くに}へ{帰|かえ}るつもりです。'
        },
        {
          prompt: { vi: 'Hôm nay tôi định không làm thêm giờ.' },
          ja: '{今日|きょう}は{残|ざん}{業|ぎょう}しないつもりです。'
        },
        {
          prompt: { vi: 'Từ năm nay tôi định không hút thuốc nữa.' },
          ja: '{今|こ}{年|とし}からたばこを{吸|す}わないつもりです。'
        },
        {
          prompt: { vi: 'Tốt nghiệp đại học xong, tôi vẫn định ở lại Nhật.' },
          ja: '{大|だい}{学|がく}を{卒|そつ}{業|ぎょう}しても、{日|に}{本|ほん}に{残|のこ}るつもりです。'
        },
        {
          prompt: { vi: 'Tôi định tiếp tục học tiếng Nhật.' },
          ja: '{日|に}{本|ほん}{語|ご}の{勉|べん}{強|きょう}を{続|つづ}けるつもりです。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の + {予|よ}{定|てい}です',
      items: [
        {
          prompt: { vi: 'Lễ cưới dự kiến vào tháng 6.' },
          ja: '{結|けっ}{婚|こん}{式|しき}は{6|ろく}{月|がつ}の{予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Buổi thuyết trình dự kiến vào thứ sáu tuần sau.' },
          ja: '{発|はっ}{表|ぴょう}は{来|らい}{週|しゅう}の{金|きん}{曜|よう}{日|び}の{予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Tháng sau tôi có lịch đi công tác ở chi nhánh Osaka.' },
          ja: '{来|らい}{月|げつ}、{大|おお}{阪|さか}の{支|し}{店|てん}へ{出|しゅっ}{張|ちょう}する{予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Lượt về tôi dự kiến đi chuyến Nozomi số 12.' },
          ja: '{帰|かえ}りはのぞみ{12|じゅうに}{号|ごう}に{乗|の}る{予|よ}{定|てい}です。'
        },
        {
          prompt: { vi: 'Cuộc họp dự kiến kết thúc lúc 5 giờ.' },
          ja: '{会|かい}{議|ぎ}は{5|ご}{時|じ}に{終|お}わる{予|よ}{定|てい}です。'
        }
      ]
    },
    {
      pattern: 'まだ V-て いません',
      items: [
        {
          prompt: { vi: 'Bài tập làm văn thì tôi vẫn chưa viết.' },
          ja: '{作|さく}{文|ぶん}はまだ{書|か}いていません。'
        },
        {
          prompt: { vi: 'Khách sạn thì tôi vẫn chưa đặt.' },
          ja: 'ホテルはまだ{予|よ}{約|やく}していません。'
        },
        { prompt: { vi: 'Tôi vẫn chưa đăng ký.' }, ja: 'まだ{申|もう}し{込|こ}んでいません。' },
        { prompt: { vi: 'Tôi vẫn chưa xin nghỉ.' }, ja: 'まだ{休|やす}みを{取|と}っていません。' },
        {
          prompt: { vi: 'Tôi vẫn chưa ăn trưa.' },
          ja: 'まだ{昼|ひる}ごはんを{食|た}べていません。'
        }
      ]
    },
    {
      pattern: 'V-stem as noun',
      items: [
        {
          prompt: { vi: 'Trên chuyến tàu về, tôi đã ngủ một chút.' },
          ja: '{帰|かえ}りの{電|でん}{車|しゃ}で{少|すこ}し{寝|ね}ました。'
        },
        {
          prompt: { vi: 'Cuối tháng này tôi về nước.' },
          ja: '{今|こん}{月|げつ}の{終|お}わりに{国|くに}へ{帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Lượt đi bằng xe buýt, lượt về bằng tàu điện.' },
          ja: '{行|い}きはバスで、{帰|かえ}りは{電|でん}{車|しゃ}です。'
        },
        {
          prompt: { vi: 'Ngày nghỉ anh/chị làm gì?' },
          ja: '{休|やす}みの{日|ひ}は{何|なに}をしますか？'
        },
        {
          prompt: { vi: 'Chuyến Shinkansen lượt về lúc mấy giờ?' },
          ja: '{帰|かえ}りの{新|しん}{幹|かん}{線|せん}は{何|なん}{時|じ}ですか？'
        }
      ]
    }
  ],
  phrases: [{ prompt: { vi: 'Nghỉ một chút nhé?' }, ja: 'ちょっと{休|やす}まない？' }]
};
