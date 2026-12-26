import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson9SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern:
        'N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上|じょう}{手|ず}です / {下|へ}{手|た}です',

      items: [
        {
          prompt: 'Tôi thích món Việt.',
          ja: '{私|わたし}はベトナム{料|りょう}{理|り}が{好|す}きです。'
        },
        {
          prompt: 'Tôi ghét nhạc jazz.',
          ja: '{私|わたし}はジャズが{嫌|きら}いです。'
        },
        {
          prompt: 'Bé Yuki giỏi bóng chày.',
          ja: 'ゆきちゃんは{野|や}{球|きゅう}が{上|じょう}{手|ず}です。'
        },
        {
          prompt: 'Tôi nhảy kém.',
          ja: '{私|わたし}はダンスが{下|へ}{手|た}です。'
        },
        {
          prompt: 'Tôi hiểu tiếng Nhật.',
          ja: '{私|わたし}は{日|に}{本|ほん}{語|ご}がわかります。'
        },
        {
          prompt: 'Tôi có vé buổi hòa nhạc tối nay.',
          ja: '{今|こん}{晩|ばん}のコンサートのチケットがあります。'
        },
        {
          prompt: 'Anh Alex có biết chữ Hán không? (dùng わかります)',
          ja: 'アレックスさんは{漢|かん}{字|じ}がわかりますか？'
        },
        {
          prompt: 'Tuần sau tôi có việc bận. (không dùng は)',
          ja: '{来|らい}{週|しゅう}、{用|よう}{事|じ}があります。'
        },
        {
          prompt: 'Chị Maria thích âm nhạc.',
          ja: 'マリアさんは{音|おん}{楽|がく}が{好|す}きです。'
        },
        {
          prompt: 'Tôi thích kabuki.',
          ja: '{私|わたし}は{歌|か}{舞|ぶ}{伎|き}が{好|す}きです。'
        },
        {
          prompt: 'Vợ tôi vẽ giỏi. (dùng 妻)',
          ja: '{妻|つま}は{絵|え}が{上|じょう}{手|ず}です。'
        },
        {
          prompt: 'Tôi viết chữ xấu. (dùng 下手)',
          ja: '{私|わたし}は{字|じ}が{下|へ}{手|た}です。'
        },
        {
          prompt: 'Chữ Hán khó nhưng tôi thích.',
          ja: '{漢|かん}{字|じ}は{難|むずか}しいですが、{好|す}きです。'
        },
        {
          prompt: 'Tôi biết hiragana và katakana. (dùng わかります)',
          ja: 'ひらがなとカタカナがわかります。'
        },
        {
          prompt: 'Xin lỗi, anh có tiền lẻ không?',
          ja: 'すみません、{細|こま}かいお{金|かね}がありますか？'
        },
        {
          prompt: 'Tối nay anh có thời gian không? (không dùng は)',
          ja: '{今|こん}{晩|ばん}、{時|じ}{間|かん}がありますか？'
        },
        {
          prompt: 'Chồng chị Kimura thích bóng chày.',
          ja: '{木|き}{村|むら}さんのご{主|しゅ}{人|じん}は{野|や}{球|きゅう}が{好|す}きです。'
        },
        {
          prompt: 'Vợ anh Yamada nấu ăn giỏi.',
          ja: '{山|やま}{田|だ}さんの{奥|おく}さんは{料|りょう}{理|り}が{上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'どんな N が {好|す}きですか',

      items: [
        {
          prompt: 'Bạn thích loại đồ uống nào? ...Tôi thích trà đen.',
          ja: 'どんな{飲|の}み{物|もの}が{好|す}きですか？……{紅|こう}{茶|ちゃ}が{好|す}きです。'
        },
        {
          prompt: 'Bạn thích môn thể thao nào?',
          ja: 'どんなスポーツが{好|す}きですか？'
        },
        {
          prompt: 'Bạn thích món gì? (dùng どんな)',
          ja: 'どんな{料|りょう}{理|り}が{好|す}きですか？'
        },
        {
          prompt: 'Bạn thích loại tranh nào?',
          ja: 'どんな{絵|え}が{好|す}きですか？'
        },
        {
          prompt:
            'Anh hay nghe loại nhạc nào? ...Tôi hay nghe nhạc jazz. (đặt よく ngay trước 聞きます)',
          ja: 'どんな{音|おん}{楽|がく}をよく{聞|き}きますか？……ジャズをよく{聞|き}きます。'
        }
      ]
    },
    {
      pattern: 'よく / だいたい / たくさん / {少|すこ}し / あまり / {全|ぜん}{然|ぜん}',

      items: [
        {
          prompt: 'Tôi hiểu rõ tiếng Nhật.',
          ja: '{日|に}{本|ほん}{語|ご}がよくわかります。'
        },
        {
          prompt: 'Tôi hiểu đại khái chữ Hán. (dùng が)',
          ja: '{漢|かん}{字|じ}がだいたいわかります。'
        },
        {
          prompt: 'Tôi có nhiều thời gian.',
          ja: '{時|じ}{間|かん}がたくさんあります。'
        },
        {
          prompt: 'Tôi hiểu tiếng Nhật một chút.',
          ja: '{日|に}{本|ほん}{語|ご}が{少|すこ}しわかります。'
        },
        {
          prompt: 'Tôi không thích kabuki lắm. (dùng が)',
          ja: '{歌|か}{舞|ぶ}{伎|き}があまり{好|す}きじゃありません。'
        },
        {
          prompt: 'Tôi hoàn toàn không biết chữ katakana. (dùng わかります, が)',
          ja: 'カタカナが{全|ぜん}{然|ぜん}わかりません。'
        }
      ]
    },
    {
      pattern: '～から、～',
      items: [
        {
          prompt: 'Tôi bận nên không đi.',
          ja: '{忙|いそが}しいですから、{行|い}きません。'
        },
        {
          prompt: 'Tôi có hẹn nên về sớm.',
          ja: '{約|やく}{束|そく}がありますから、{早|はや}く{帰|かえ}ります。'
        },
        {
          prompt: 'Tôi thích âm nhạc nên đi nghe hòa nhạc.',
          ja: '{音|おん}{楽|がく}が{好|す}きですから、コンサートへ{行|い}きます。'
        },
        {
          prompt: 'Tôi đã đến bằng ô tô nên không uống rượu. (dùng お酒は)',
          ja: '{車|くるま}で{来|き}ましたから、お{酒|さけ}は{飲|の}みません。'
        },
        {
          prompt: 'Tôi có việc làm thêm nên bận.',
          ja: 'アルバイトがありますから、{忙|いそが}しいです。'
        }
      ]
    },
    {
      pattern: 'どうして',
      items: [
        {
          prompt: 'Sao anh học tiếng Nhật? ...Vì tôi thích bài hát Nhật.',
          ja: 'どうして{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しますか？……{日|に}{本|ほん}の{歌|うた}が{好|す}きですから。'
        },
        {
          prompt: 'Anh có đi karaoke không? ...Không, tôi không đi. ...Sao vậy?',
          ja: 'カラオケへ{行|い}きますか？……いいえ、{行|い}きません。……どうしてですか？'
        },
        {
          prompt: 'Sao anh về sớm vậy? ...Vì tôi có hẹn với bạn bè.',
          ja: 'どうして{早|はや}く{帰|かえ}りますか？……{友|とも}{達|だち}と{約|やく}{束|そく}がありますから。'
        },
        {
          prompt: 'Sao anh không mua ô tô? ...Vì tôi không có tiền.',
          ja: 'どうして{車|くるま}を{買|か}いませんか？……お{金|かね}がありませんから。'
        },
        {
          prompt: 'Sao ngày nào anh cũng bận? ...Vì tối nào tôi cũng có ca làm thêm.',
          ja: 'どうして{毎|まい}{日|にち}{忙|いそが}しいですか？……{毎|まい}{晩|ばん}アルバイトがありますから。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Cho tôi mượn với.',
      ja: '{貸|か}してください。'
    },
    {
      prompt: 'Được chứ. / Được ạ.',
      ja: 'いいですよ。'
    },
    {
      prompt: 'Tiếc quá, nhưng... / Rất tiếc là...',
      ja: '{残|ざん}{念|ねん}ですが。'
    },
    {
      prompt: 'À. / Ôi. (kéo dài, viết hai chữ kana)',
      ja: 'ああ。'
    },
    {
      prompt: 'Anh/Chị đi cùng tôi nhé? (dùng いかが)',
      ja: 'いっしょにいかがですか？'
    },
    {
      prompt: 'À thì... (từ chối khéo một lời mời, dùng từ vốn nghĩa là "một chút")',
      ja: 'ちょっと……'
    },
    {
      prompt: 'Không được à?',
      ja: 'だめですか？'
    },
    {
      prompt: 'Hẹn anh/chị lần sau vậy. (cách từ chối khéo)',
      ja: 'また{今|こん}{度|ど}お{願|ねが}いします。'
    }
  ]
};
