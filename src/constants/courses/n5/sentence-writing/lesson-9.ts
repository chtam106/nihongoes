import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson9SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern:
        'N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上|じょう}{手|ず}です / {下|へ}{手|た}です',

      items: [
        {
          prompt: { vi: 'Tôi thích món Việt. (dùng 私は)' },
          ja: '{私|わたし}は ベトナム{料|りょう}{理|り}が {好|す}きです。'
        },
        {
          prompt: { vi: 'Tôi ghét nhạc jazz. (dùng 私は)' },
          ja: '{私|わたし}は ジャズが {嫌|きら}いです。'
        },
        {
          prompt: { vi: 'Bé Yuki giỏi bóng chày.' },
          ja: 'ゆきちゃんは {野|や}{球|きゅう}が {上|じょう}{手|ず}です。'
        },
        {
          prompt: { vi: 'Tôi nhảy kém. (dùng 私は)' },
          ja: '{私|わたし}は ダンスが {下|へ}{手|た}です。'
        },
        {
          prompt: { vi: 'Tôi hiểu tiếng Nhật. (dùng 私は)' },
          ja: '{私|わたし}は {日|に}{本|ほん}{語|ご}が わかります。'
        },
        {
          prompt: { vi: 'Tôi có vé buổi hòa nhạc tối nay.' },
          ja: '{今|こん}{晩|ばん}の コンサートの チケットが あります。'
        },
        {
          prompt: { vi: 'Anh Alex có hiểu chữ Hán không?' },
          ja: 'アレックスさんは {漢|かん}{字|じ}が わかりますか。'
        },
        {
          prompt: { vi: 'Tuần sau tôi có việc bận. (không dùng は)' },
          ja: '{来|らい}{週|しゅう} {用|よう}{事|じ}が あります。'
        },
        {
          prompt: { vi: 'Maria thích âm nhạc.' },
          ja: 'マリアさんは {音|おん}{楽|がく}が {好|す}きです。'
        },
        {
          prompt: { vi: 'Tôi thích kabuki. (dùng 私は)' },
          ja: '{私|わたし}は {歌|か}{舞|ぶ}{伎|き}が {好|す}きです。'
        },
        {
          prompt: { vi: 'Vợ tôi vẽ giỏi. (dùng 妻)' },
          ja: '{妻|つま}は {絵|え}が {上|じょう}{手|ず}です。'
        },
        {
          prompt: { vi: 'Tôi viết chữ kém. (dùng 私は)' },
          ja: '{私|わたし}は {字|じ}が {下|へ}{手|た}です。'
        },
        {
          prompt: { vi: 'Chữ Hán khó nhưng tôi thích.' },
          ja: '{漢|かん}{字|じ}は {難|むずか}しいですが、{好|す}きです。'
        },
        {
          prompt: { vi: 'Tôi biết hiragana và katakana.' },
          ja: 'ひらがなと カタカナが わかります。'
        },
        {
          prompt: { vi: 'Xin lỗi, anh có tiền lẻ không?' },
          ja: 'すみません、{細|こま}かい お{金|かね}が ありますか。'
        },
        {
          prompt: { vi: 'Tối nay anh có thời gian không?' },
          ja: '{今|こん}{晩|ばん} {時|じ}{間|かん}が ありますか。'
        },
        {
          prompt: { vi: 'Chồng cô Suzuki thích bóng chày.' },
          ja: '{鈴|すず}{木|き}さんの ご{主|しゅ}{人|じん}は {野|や}{球|きゅう}が {好|す}きです。'
        },
        {
          prompt: { vi: 'Vợ anh Yamada nấu ăn giỏi.' },
          ja: '{山|やま}{田|だ}さんの {奥|おく}さんは {料|りょう}{理|り}が {上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'どんな N が {好|す}きですか',

      items: [
        {
          prompt: { vi: 'Bạn thích loại đồ uống nào? ...Tôi thích trà đen.' },
          ja: 'どんな {飲|の}み{物|もの}が {好|す}きですか。……{紅|こう}{茶|ちゃ}が {好|す}きです。'
        },
        {
          prompt: { vi: 'Bạn thích môn thể thao nào?' },
          ja: 'どんな スポーツが {好|す}きですか。'
        },
        {
          prompt: { vi: 'Bạn thích loại món ăn nào?' },
          ja: 'どんな {料|りょう}{理|り}が {好|す}きですか。'
        },
        {
          prompt: { vi: 'Bạn thích loại tranh nào?' },
          ja: 'どんな {絵|え}が {好|す}きですか。'
        },
        {
          prompt: { vi: 'Anh hay nghe loại nhạc nào? ...Tôi hay nghe nhạc jazz.' },
          ja: 'どんな {音|おん}{楽|がく}を よく {聞|き}きますか。……ジャズを よく {聞|き}きます。'
        }
      ]
    },
    {
      pattern: 'よく / だいたい / たくさん / {少|すこ}し / あまり / {全|ぜん}{然|ぜん}',

      items: [
        {
          prompt: { vi: 'Tôi hiểu rõ tiếng Nhật.' },
          ja: '{日|に}{本|ほん}{語|ご}が よく わかります。'
        },
        {
          prompt: { vi: 'Tôi hiểu đại khái chữ Hán. (dùng が)' },
          ja: '{漢|かん}{字|じ}が だいたい わかります。'
        },
        {
          prompt: { vi: 'Tôi có nhiều thời gian.' },
          ja: '{時|じ}{間|かん}が たくさん あります。'
        },
        {
          prompt: { vi: 'Tôi hiểu tiếng Nhật một chút.' },
          ja: '{日|に}{本|ほん}{語|ご}が {少|すこ}し わかります。'
        },
        {
          prompt: { vi: 'Tôi không thích kabuki lắm. (dùng が)' },
          ja: '{歌|か}{舞|ぶ}{伎|き}が あまり {好|す}きじゃ ありません。'
        },
        {
          prompt: { vi: 'Tôi hoàn toàn không hiểu chữ katakana. (dùng が)' },
          ja: 'カタカナが {全|ぜん}{然|ぜん} わかりません。'
        }
      ]
    },
    {
      pattern: '～から、～',
      items: [
        {
          prompt: { vi: 'Tôi bận nên không đi.' },
          ja: '{忙|いそが}しいですから、{行|い}きません。'
        },
        {
          prompt: { vi: 'Tôi có hẹn nên về sớm.' },
          ja: '{約|やく}{束|そく}が ありますから、{早|はや}く {帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Tôi thích âm nhạc nên đi nghe hòa nhạc.' },
          ja: '{音|おん}{楽|がく}が {好|す}きですから、コンサートへ {行|い}きます。'
        },
        {
          prompt: { vi: 'Tôi đã đến bằng ô tô nên không uống rượu. (dùng お酒は)' },
          ja: '{車|くるま}で {来|き}ましたから、お{酒|さけ}は {飲|の}みません。'
        },
        {
          prompt: { vi: 'Tôi có việc làm thêm nên bận.' },
          ja: 'アルバイトが ありますから、{忙|いそが}しいです。'
        }
      ]
    },
    {
      pattern: 'どうして',
      items: [
        {
          prompt: { vi: 'Sao anh học tiếng Nhật? ...Vì tôi thích bài hát Nhật.' },
          ja: 'どうして {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しますか。……{日|に}{本|ほん}の {歌|うた}が {好|す}きですから。'
        },
        {
          prompt: { vi: 'Anh có đi karaoke không? ...Không, tôi không đi. ...Sao vậy?' },
          ja: 'カラオケへ {行|い}きますか。……いいえ、{行|い}きません。……どうしてですか。'
        },
        {
          prompt: { vi: 'Sao anh về sớm vậy? ...Vì tôi có hẹn với bạn bè.' },
          ja: 'どうして {早|はや}く {帰|かえ}りますか。……{友|とも}{達|だち}と {約|やく}{束|そく}が ありますから。'
        },
        {
          prompt: { vi: 'Sao anh không mua ô tô? ...Vì tôi không có tiền.' },
          ja: 'どうして {車|くるま}を {買|か}いませんか。……お{金|かね}が ありませんから。'
        },
        {
          prompt: { vi: 'Sao ngày nào anh cũng bận? ...Vì buổi tối tôi có việc làm thêm.' },
          ja: 'どうして {毎|まい}{日|にち} {忙|いそが}しいですか。……{晩|ばん} アルバイトが ありますから。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Hãy cho tôi mượn.' },
      ja: '{貸|か}してください。'
    },
    {
      prompt: { vi: 'Được chứ. / Được ạ.' },
      ja: 'いいですよ。'
    },
    {
      prompt: { vi: 'Tiếc quá, nhưng... / Rất tiếc là...' },
      ja: '{残|ざん}{念|ねん}ですが。'
    },
    {
      prompt: { vi: 'À. / Ôi.' },
      ja: 'ああ。'
    },
    {
      prompt: { vi: 'Anh/Chị đi cùng tôi nhé? (dùng いかが)' },
      ja: 'いっしょに いかがですか。'
    },
    {
      prompt: { vi: 'À thì... (từ chối khéo một lời mời)' },
      ja: 'ちょっと……'
    },
    {
      prompt: { vi: 'Không được à?' },
      ja: 'だめですか。'
    },
    {
      prompt: { vi: 'Hẹn anh/chị lần sau vậy. (cách từ chối khéo)' },
      ja: 'また {今|こん}{度|ど} お{願|ねが}いします。'
    }
  ]
};
