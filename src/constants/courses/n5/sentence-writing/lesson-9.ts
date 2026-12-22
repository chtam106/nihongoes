import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson9SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern:
        'N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上|じょう}{手|ず}です / {下|へ}{手|た}です',

      items: [
        {
          prompt: { en: 'I like Vietnamese food.', vi: 'Tôi thích món Việt.' },
          ja: '{私|わたし}は ベトナム{料|りょう}{理|り}が {好|す}きです。'
        },
        {
          prompt: { en: 'I dislike jazz.', vi: 'Tôi không thích nhạc jazz.' },
          ja: '{私|わたし}は ジャズが {嫌|きら}いです。'
        },
        {
          prompt: { en: 'Yuki is good at baseball.', vi: 'Bé Yuki giỏi bóng chày.' },
          ja: 'ゆきちゃんは {野|や}{球|きゅう}が {上|じょう}{手|ず}です。'
        },
        {
          prompt: { en: 'I am poor at dance.', vi: 'Tôi kém khiêu vũ.' },
          ja: '{私|わたし}は ダンスが {下|へ}{手|た}です。'
        },
        {
          prompt: { en: 'I understand Japanese.', vi: 'Tôi hiểu tiếng Nhật.' },
          ja: '{私|わたし}は {日|に}{本|ほん}{語|ご}が わかります。'
        },
        {
          prompt: {
            en: "I have tickets for tonight's concert.",
            vi: 'Tôi có vé buổi hòa nhạc tối nay.'
          },
          ja: '{今|こん}{晩|ばん}の コンサートの チケットが あります。'
        },
        {
          prompt: { en: 'Alex likes sports.', vi: 'Anh Alex thích thể thao.' },
          ja: 'アレックスさんは スポーツが {好|す}きです。'
        },
        {
          prompt: { en: 'I like travel.', vi: 'Tôi thích du lịch.' },
          ja: '{私|わたし}は {旅|りょ}{行|こう}が {好|す}きです。'
        },
        {
          prompt: { en: 'Maria likes music.', vi: 'Maria thích âm nhạc.' },
          ja: 'マリアさんは {音|おん}{楽|がく}が {好|す}きです。'
        },
        {
          prompt: { en: 'I like kabuki.', vi: 'Tôi thích kabuki.' },
          ja: '{私|わたし}は {歌|か}{舞|ぶ}{伎|き}が {好|す}きです。'
        },
        {
          prompt: { en: 'My younger sister is good at drawing.', vi: 'Em gái tôi vẽ giỏi.' },
          ja: '{妹|いもうと}は {絵|え}が {上|じょう}{手|ず}です。'
        },
        {
          prompt: { en: 'I am poor at characters (writing).', vi: 'Tôi kém viết chữ.' },
          ja: '{私|わたし}は {字|じ}が {下|へ}{手|た}です。'
        },
        {
          prompt: { en: 'Kanji is difficult, but I like it.', vi: 'Chữ Hán khó nhưng tôi thích.' },
          ja: '{漢|かん}{字|じ}は {難|むずか}しいですが、{好|す}きです。'
        },
        {
          prompt: { en: 'I can read hiragana and katakana.', vi: 'Tôi biết hiragana và katakana.' },
          ja: 'ひらがなと カタカナが わかります。'
        },
        {
          prompt: {
            en: 'Excuse me, do you have any small change?',
            vi: 'Xin lỗi, anh có tiền lẻ không?'
          },
          ja: 'すみません、{細|こま}かい お{金|かね}が ありますか。'
        },
        {
          prompt: { en: 'Do you have time this evening?', vi: 'Tối nay anh có thời gian không?' },
          ja: '{今|こん}{晩|ばん} {時|じ}{間|かん}が ありますか。'
        },
        {
          prompt: {
            en: "Ms. Suzuki's husband likes golf.",
            vi: 'Chồng cô Suzuki thích golf.'
          },
          ja: 'すずきさんの ご{主|しゅ}{人|じん}は ゴルフが {好|す}きです。'
        },
        {
          prompt: {
            en: "Mr. Yamada's wife is good at cooking.",
            vi: 'Vợ anh Yamada giỏi nấu ăn.'
          },
          ja: 'やまださんの {奥|おく}さんは {料|りょう}{理|り}が {上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'どんな N が {好|す}きですか',

      items: [
        {
          prompt: { en: 'What kind of music do you like?', vi: 'Bạn thích loại nhạc nào?' },
          ja: 'どんな {音|おん}{楽|がく}が {好|す}きですか。'
        },
        {
          prompt: { en: 'What kind of sports do you like?', vi: 'Bạn thích môn thể thao nào?' },
          ja: 'どんな スポーツが {好|す}きですか。'
        },
        {
          prompt: { en: 'What kind of food do you like?', vi: 'Bạn thích loại món nào?' },
          ja: 'どんな {料|りょう}{理|り}が {好|す}きですか。'
        },
        {
          prompt: { en: 'What kind of pictures do you like?', vi: 'Bạn thích loại tranh nào?' },
          ja: 'どんな {絵|え}が {好|す}きですか。'
        },
        {
          prompt: {
            en: 'What kind of music do you often listen to? ...I often listen to jazz.',
            vi: 'Anh hay nghe loại nhạc nào? ...Tôi hay nghe nhạc jazz.'
          },
          ja: 'どんな {音|おん}{楽|がく}を よく {聞|き}きますか。……ジャズを よく {聞|き}きます。'
        }
      ]
    },
    {
      pattern: 'よく / だいたい / たくさん / {少|すこ}し / あまり / {全|ぜん}{然|ぜん}',

      items: [
        {
          prompt: { en: 'I understand Japanese well.', vi: 'Tôi hiểu rõ tiếng Nhật.' },
          ja: '{日|に}{本|ほん}{語|ご}が よく わかります。'
        },
        {
          prompt: { en: 'I mostly understand kanji.', vi: 'Tôi đại khái hiểu chữ Hán.' },
          ja: '{漢|かん}{字|じ}が だいたい わかります。'
        },
        {
          prompt: { en: 'I have a lot of time.', vi: 'Tôi có nhiều thời gian.' },
          ja: '{時|じ}{間|かん}が たくさん あります。'
        },
        {
          prompt: { en: 'I understand a little Japanese.', vi: 'Tôi hiểu tiếng Nhật một chút.' },
          ja: '{日|に}{本|ほん}{語|ご}が {少|すこ}し わかります。'
        },
        {
          prompt: { en: 'I do not like kabuki very much.', vi: 'Tôi không thích kabuki lắm.' },
          ja: '{歌|か}{舞|ぶ}{伎|き}が あまり {好|す}きじゃ ありません。'
        },
        {
          prompt: {
            en: 'I do not understand romaji at all.',
            vi: 'Tôi hoàn toàn không hiểu romaji.'
          },
          ja: 'ローマ{字|じ}が {全|ぜん}{然|ぜん} わかりません。'
        }
      ]
    },
    {
      pattern: '～から、～',
      items: [
        {
          prompt: {
            en: 'I am busy, so I will not go.',
            vi: 'Tôi bận nên không đi.'
          },
          ja: '{忙|いそが}しいですから、{行|い}きません。'
        },
        {
          prompt: {
            en: 'I have an appointment, so I will go home early.',
            vi: 'Tôi có hẹn nên về sớm.'
          },
          ja: '{約|やく}{束|そく}が ありますから、{早|はや}く {帰|かえ}ります。'
        },
        {
          prompt: {
            en: 'I like music, so I go to concerts.',
            vi: 'Tôi thích âm nhạc nên đi buổi hòa nhạc.'
          },
          ja: '{音|おん}{楽|がく}が {好|す}きですから、コンサートへ {行|い}きます。'
        },
        {
          prompt: {
            en: 'I came by car, so I will not drink alcohol.',
            vi: 'Tôi đi ô tô đến nên không uống rượu.'
          },
          ja: '{車|くるま}で {来|き}ましたから、お{酒|さけ}は {飲|の}みません。'
        },
        {
          prompt: {
            en: 'I have a part-time job, so I am busy.',
            vi: 'Tôi có việc làm thêm nên bận.'
          },
          ja: 'アルバイトが ありますから、{忙|いそが}しいです。'
        }
      ]
    },
    {
      pattern: 'どうして',
      items: [
        {
          prompt: {
            en: 'Why do you study Japanese? ...Because I like Japanese songs.',
            vi: 'Sao anh học tiếng Nhật? ...Vì tôi thích bài hát Nhật.'
          },
          ja: 'どうして {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しますか。……{日|に}{本|ほん}の {歌|うた}が {好|す}きですから。'
        },
        {
          prompt: {
            en: 'Are you going to the party? ...No, I am not. ...Why not?',
            vi: 'Anh có đi dự tiệc không? ...Không, tôi không đi. ...Sao vậy?'
          },
          ja: 'パーティーに {行|い}きますか。……いいえ、{行|い}きません。……どうしてですか。'
        },
        {
          prompt: {
            en: 'Why are you going home early? ...Because I have plans with a friend.',
            vi: 'Sao anh về sớm vậy? ...Vì tôi có hẹn với bạn bè.'
          },
          ja: 'どうして {早|はや}く {帰|かえ}りますか。……{友|とも}{達|だち}と {約|やく}{束|そく}が ありますから。'
        },
        {
          prompt: {
            en: 'Why were you absent from school yesterday? ...Because I had something to take care of.',
            vi: 'Sao hôm qua anh nghỉ học? ...Vì tôi có việc bận.'
          },
          ja: 'どうして きのう {学|がっ}{校|こう}を {休|やす}みましたか。……{用|よう}{事|じ}が ありましたから。'
        },
        {
          prompt: {
            en: 'Why are you busy every day? ...Because I have a part-time job at night.',
            vi: 'Sao ngày nào anh cũng bận? ...Vì buổi tối tôi đi làm thêm.'
          },
          ja: 'どうして {毎|まい}{日|にち} {忙|いそが}しいですか。……{夜|よる} アルバイトが ありますから。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Please lend it to me.', vi: 'Hãy cho tôi mượn.' },
      ja: '{貸|か}してください。'
    },
    {
      prompt: { en: 'Sure. / That is fine.', vi: 'Được chứ. / Được ạ.' },
      ja: 'いいですよ。'
    },
    {
      prompt: {
        en: 'I am sorry, but... / What a pity.',
        vi: 'Tôi xin lỗi, nhưng... / Đáng tiếc là...'
      },
      ja: '{残|ざん}{念|ねん}ですが。'
    },
    {
      prompt: { en: 'Oh. / Ah.', vi: 'À. / Ôi.' },
      ja: 'ああ。'
    },
    {
      prompt: { en: 'Would you like to join me?', vi: 'Anh/Chị cùng với tôi không?' },
      ja: 'いっしょに いかがですか。'
    },
    {
      prompt: {
        en: 'Well... (soft way to decline an invitation)',
        vi: 'À thì... (từ chối khéo một lời mời)'
      },
      ja: 'ちょっと……'
    },
    {
      prompt: { en: 'Is it no good? / You cannot?', vi: 'Không được à?' },
      ja: 'だめですか。'
    },
    {
      prompt: {
        en: 'Another time, please. (polite way to decline)',
        vi: 'Hẹn anh/chị lần sau vậy. (cách từ chối khéo)'
      },
      ja: 'また {今|こん}{度|ど} お{願|ねが}いします。'
    }
  ]
};
