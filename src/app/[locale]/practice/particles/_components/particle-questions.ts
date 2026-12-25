import type { ViText, RubySegment } from '@/types/course.ts';

export const PARTICLES = [
  'は',
  'が',
  'を',
  'に',
  'で',
  'へ',
  'と',
  'も',
  'の',
  'や',
  'か',
  'から',
  'まで',
  'までに',
  'より',
  'しか',
  'ので',
  'のに'
] as const;

export const PARTICLE_LEVELS = ['n5', 'n4'] as const;

export type ParticleLevel = (typeof PARTICLE_LEVELS)[number];

/** Which questions a round draws from. */
export type ParticleLevelFilter = ParticleLevel | 'all';

export type Particle = (typeof PARTICLES)[number];

/** Japanese with its furigana. */
export type RubyText = { text: string; ruby: RubySegment[] };

/** What a particle does in a sentence. Each question teaches one use. */
export type ParticleUse =
  | 'topic'
  | 'gaObject'
  | 'gaExist'
  | 'gaQuestion'
  | 'gaState'
  | 'woObject'
  | 'woLeave'
  | 'niTime'
  | 'niTarget'
  | 'niReceive'
  | 'niPlace'
  | 'niRide'
  | 'niPurpose'
  | 'dePlace'
  | 'deMeans'
  | 'deScope'
  | 'deTotal'
  | 'heDirection'
  | 'toWith'
  | 'toAnd'
  | 'yaList'
  | 'moAlso'
  | 'noOf'
  | 'karaFrom'
  | 'madeUntil'
  | 'kaQuestion'
  | 'gaBut'
  | 'karaBecause'
  | 'yoriThan'
  | 'niBecome'
  | 'toQuote'
  | 'gaIntransitive'
  | 'niPassive'
  | 'niCausative'
  | 'deCause'
  | 'madeniDeadline'
  | 'nodeBecause'
  | 'noniDespite'
  | 'kaEmbedded'
  | 'niPer'
  | 'shikaOnly';

export type ParticleQuestion = {
  id: string;
  /** Sentence before the blank. */
  before: RubyText;
  answer: Particle;
  /** Sentence after the blank. */
  after: RubyText;
  /** Three wrong choices. None of them may also fit the sentence. */
  distractors: [Particle, Particle, Particle];
  use: ParticleUse;
  meaning: ViText;
  /** JLPT level of this use. */
  level: ParticleLevel;
};

/** Short rule shown after each answer, and in the guide. */
export const PARTICLE_USES: Record<ParticleUse, { particle: Particle; rule: ViText }> = {
  topic: {
    particle: 'は',
    rule: { vi: 'は đánh dấu chủ đề: điều mà câu đang nói tới.' }
  },
  gaObject: {
    particle: 'が',
    rule: { vi: 'すき, きらい, じょうず, わかる, ほしい… dùng が trước đối tượng (không dùng を).' }
  },
  gaExist: {
    particle: 'が',
    rule: { vi: 'あります / います: が đứng sau người hoặc vật có ở đó.' }
  },
  gaQuestion: {
    particle: 'が',
    rule: { vi: 'Từ để hỏi (だれ, なに, どれ…) làm chủ ngữ thì dùng が, không dùng は.' }
  },
  gaState: {
    particle: 'が',
    rule: { vi: 'が chỉ chủ thể của một trạng thái: あたまが いたい (đau đầu).' }
  },
  woObject: {
    particle: 'を',
    rule: { vi: 'を chỉ đối tượng của hành động: ăn gì, xem gì, viết gì.' }
  },
  woLeave: {
    particle: 'を',
    rule: { vi: 'を chỉ nơi rời khỏi (でる) hoặc nơi đi qua (わたる).' }
  },
  niTime: {
    particle: 'に',
    rule: { vi: 'に đi sau thời điểm cụ thể: giờ, thứ, ngày.' }
  },
  niTarget: {
    particle: 'に',
    rule: { vi: 'に chỉ người nhận: tặng, gửi, gọi điện cho ai.' }
  },
  niReceive: {
    particle: 'に',
    rule: { vi: 'もらう / ならう: người mình nhận từ đó đi với に (hoặc から).' }
  },
  niPlace: {
    particle: 'に',
    rule: { vi: 'に chỉ nơi có người hoặc vật (あります / います) và nơi sống (すんで います).' }
  },
  niRide: {
    particle: 'に',
    rule: { vi: 'のる (lên xe, tàu): phương tiện đi với に.' }
  },
  niPurpose: {
    particle: 'に',
    rule: { vi: 'Hành động + に + いく / くる: đi (đến) để làm gì.' }
  },
  dePlace: {
    particle: 'で',
    rule: { vi: 'で chỉ nơi diễn ra hành động.' }
  },
  deMeans: {
    particle: 'で',
    rule: { vi: 'で chỉ phương tiện, dụng cụ hoặc ngôn ngữ: bằng gì.' }
  },
  deScope: {
    particle: 'で',
    rule: { vi: 'で chỉ phạm vi khi so sánh: trong nhóm này, cái nào nhất.' }
  },
  deTotal: {
    particle: 'で',
    rule: { vi: 'で gộp số lượng: tất cả bao nhiêu (3 quả 300 yên).' }
  },
  heDirection: {
    particle: 'へ',
    rule: { vi: 'へ chỉ hướng đi tới với いく, くる, かえる (đọc là “e”).' }
  },
  toWith: {
    particle: 'と',
    rule: { vi: 'と: cùng với ai.' }
  },
  toAnd: {
    particle: 'と',
    rule: { vi: 'と nối danh từ và kể đủ hết: A và B.' }
  },
  yaList: {
    particle: 'や',
    rule: { vi: 'や kể vài thứ tiêu biểu, ngụ ý còn thứ khác: A, B, v.v.' }
  },
  moAlso: {
    particle: 'も',
    rule: { vi: 'も: cũng. Đứng thay chỗ は, が hoặc を.' }
  },
  noOf: {
    particle: 'の',
    rule: { vi: 'の nối hai danh từ: của ai, về cái gì.' }
  },
  karaFrom: {
    particle: 'から',
    rule: { vi: 'から: từ (giờ hoặc nơi bắt đầu).' }
  },
  madeUntil: {
    particle: 'まで',
    rule: { vi: 'まで: đến (giờ hoặc nơi kết thúc).' }
  },
  kaQuestion: {
    particle: 'か',
    rule: { vi: 'か ở cuối câu biến câu thành câu hỏi.' }
  },
  gaBut: {
    particle: 'が',
    rule: { vi: 'が nối hai vế trái ngược nhau: nhưng.' }
  },
  karaBecause: {
    particle: 'から',
    rule: { vi: 'から sau vế đầu: vì… nên…' }
  },
  yoriThan: {
    particle: 'より',
    rule: { vi: 'A は B より …: A hơn B.' }
  },
  niBecome: {
    particle: 'に',
    rule: { vi: 'Danh từ + に + なる: trở thành, đến lúc (医者に なる, 春に なる).' }
  },
  toQuote: {
    particle: 'と',
    rule: { vi: 'と + 思う / 言う: dẫn lại điều mình nghĩ hoặc người khác nói.' }
  },
  gaIntransitive: {
    particle: 'が',
    rule: {
      vi: 'Tự động từ (開く, 閉まる, つく…): vật tự thay đổi đi với が. Tha động từ (開ける…) mới đi với を.'
    }
  },
  niPassive: {
    particle: 'に',
    rule: { vi: 'Câu bị động: người gây ra hành động đi với に.' }
  },
  niCausative: {
    particle: 'に',
    rule: {
      vi: 'Câu sai khiến 〜させる (có tân ngữ を): người bị bắt hoặc được cho làm đi với に.'
    }
  },
  deCause: {
    particle: 'で',
    rule: { vi: 'で chỉ nguyên nhân: vì ốm, vì gió, vì tai nạn…' }
  },
  madeniDeadline: {
    particle: 'までに',
    rule: { vi: 'までに: hạn chót, xong trước lúc đó. まで thì là làm liên tục cho đến lúc đó.' }
  },
  nodeBecause: {
    particle: 'ので',
    rule: { vi: 'ので: vì… nên…, nghe nhẹ nhàng, lịch sự hơn から.' }
  },
  noniDespite: {
    particle: 'のに',
    rule: { vi: 'のに: vậy mà, kết quả trái với điều mong đợi.' }
  },
  kaEmbedded: {
    particle: 'か',
    rule: { vi: '〜か どうか: có… hay không, câu hỏi lồng trong câu.' }
  },
  niPer: {
    particle: 'に',
    rule: { vi: 'に chỉ tần suất: bao nhiêu lần trong một khoảng thời gian.' }
  },
  shikaOnly: {
    particle: 'しか',
    rule: { vi: 'しか + thể phủ định: chỉ (ít hơn mong đợi).' }
  }
};

const RUBY_MARK = /(\{[^}]+\}|[㐀-鿿々])\[([^\]]+)\]/gu;

/**
 * Parse `図[と]書[しょ]館[かん]で` into text plus furigana. A kanji followed by
 * `[reading]` gets that reading; `{今日}[きょう]` reads a whole word at once.
 */
export function rubyText(source: string): RubyText {
  const ruby: RubySegment[] = [];
  const text = source.replace(RUBY_MARK, (_match, base: string, reading: string) => {
    const surface = base.startsWith('{') ? base.slice(1, -1) : base;
    ruby.push({ base: surface, reading });

    return surface;
  });

  return { text, ruby };
}

function q(
  id: string,
  before: string,
  answer: Particle,
  after: string,
  distractors: [Particle, Particle, Particle],
  use: ParticleUse,
  vi: string,
  level: ParticleLevel = 'n5'
): ParticleQuestion {
  return {
    id,
    before: rubyText(before),
    answer,
    after: rubyText(after),
    distractors,
    use,
    meaning: { vi },
    level
  };
}

/** One blank per sentence. Distractors leave out any particle that would also be right. */
export const PARTICLE_QUESTIONS: ParticleQuestion[] = [
  q(
    'wa-student',
    '私[わたし]',
    'は',
    ' 学[がく]生[せい]です。',
    ['が', 'を', 'の'],
    'topic',
    'Tôi là sinh viên.'
  ),
  q(
    'wa-hot',
    '{今日}[きょう]',
    'は',
    ' 暑[あつ]いですね。',
    ['を', 'へ', 'と'],
    'topic',
    'Hôm nay nóng nhỉ.'
  ),
  q(
    'wa-this',
    'これ',
    'は',
    ' 私[わたし]の 本[ほん]です。',
    ['を', 'で', 'に'],
    'topic',
    'Đây là sách của tôi.'
  ),
  q(
    'ga-cat',
    '私[わたし]は 猫[ねこ]',
    'が',
    ' 好[す]きです。',
    ['を', 'に', 'で'],
    'gaObject',
    'Tôi thích mèo.'
  ),
  q(
    'ga-japanese',
    '私[わたし]は 日[に]本[ほん]語[ご]',
    'が',
    ' 少[すこ]し わかります。',
    ['を', 'で', 'に'],
    'gaObject',
    'Tôi hiểu một chút tiếng Nhật.'
  ),
  q(
    'ga-car',
    '私[わたし]は 新[あたら]しい 車[くるま]',
    'が',
    ' ほしいです。',
    ['を', 'に', 'で'],
    'gaObject',
    'Tôi muốn có một chiếc xe mới.'
  ),
  q(
    'ga-bank',
    'あそこに 銀[ぎん]行[こう]',
    'が',
    ' あります。',
    ['を', 'で', 'へ'],
    'gaExist',
    'Ở đằng kia có ngân hàng.'
  ),
  q(
    'ga-who',
    '誰[だれ]',
    'が',
    ' 来[き]ましたか。',
    ['は', 'を', 'に'],
    'gaQuestion',
    'Ai đã đến vậy?'
  ),
  q(
    'ga-head',
    '頭[あたま]',
    'が',
    ' 痛[いた]いです。',
    ['を', 'で', 'に'],
    'gaState',
    'Tôi bị đau đầu.'
  ),
  q(
    'wo-bread',
    '毎[まい]朝[あさ] パン',
    'を',
    ' 食[た]べます。',
    ['が', 'に', 'で'],
    'woObject',
    'Sáng nào tôi cũng ăn bánh mì.'
  ),
  q(
    'wo-letter',
    '友[とも]達[だち]に 手[て]紙[がみ]',
    'を',
    ' 書[か]きます。',
    ['が', 'に', 'で'],
    'woObject',
    'Tôi viết thư cho bạn.'
  ),
  q(
    'wo-tv',
    '毎[まい]晩[ばん] テレビ',
    'を',
    ' 見[み]ます。',
    ['が', 'に', 'へ'],
    'woObject',
    'Tối nào tôi cũng xem tivi.'
  ),
  q(
    'wo-home',
    '7時[じ]に 家[うち]',
    'を',
    ' 出[で]ます。',
    ['に', 'へ', 'が'],
    'woLeave',
    'Tôi ra khỏi nhà lúc 7 giờ.'
  ),
  q(
    'wo-bridge',
    'この 橋[はし]',
    'を',
    ' 渡[わた]って ください。',
    ['に', 'で', 'が'],
    'woLeave',
    'Hãy đi qua cây cầu này.'
  ),
  q(
    'ni-six',
    '毎[まい]朝[あさ] 6時[じ]',
    'に',
    ' 起[お]きます。',
    ['で', 'を', 'が'],
    'niTime',
    'Sáng nào tôi cũng dậy lúc 6 giờ.'
  ),
  q(
    'ni-sunday',
    '日[にち]曜[よう]日[び]',
    'に',
    ' テニスを します。',
    ['で', 'を', 'が'],
    'niTime',
    'Chủ nhật tôi chơi tennis.'
  ),
  q(
    'ni-mother',
    '母[はは]',
    'に',
    ' 花[はな]を あげました。',
    ['を', 'が', 'で'],
    'niTarget',
    'Tôi đã tặng hoa cho mẹ.'
  ),
  q(
    'ni-call',
    '友[とも]達[だち]',
    'に',
    ' 電[でん]話[わ]を かけます。',
    ['を', 'が', 'で'],
    'niTarget',
    'Tôi gọi điện cho bạn.'
  ),
  q(
    'ni-got',
    '友[とも]達[だち]',
    'に',
    ' 本[ほん]を もらいました。',
    ['を', 'が', 'で'],
    'niReceive',
    'Tôi đã nhận được sách từ bạn.'
  ),
  q(
    'ni-desk',
    '机[つくえ]の 上[うえ]',
    'に',
    ' 本[ほん]が あります。',
    ['で', 'を', 'が'],
    'niPlace',
    'Trên bàn có quyển sách.'
  ),
  q(
    'ni-tokyo',
    '兄[あに]は 東[とう]京[きょう]',
    'に',
    ' 住[す]んで います。',
    ['で', 'を', 'が'],
    'niPlace',
    'Anh trai tôi sống ở Tokyo.'
  ),
  q(
    'ni-train',
    '駅[えき]で 電[でん]車[しゃ]',
    'に',
    ' 乗[の]ります。',
    ['を', 'が', 'で'],
    'niRide',
    'Tôi lên tàu ở nhà ga.'
  ),
  q(
    'ni-shopping',
    'デパートへ 買[か]い物[もの]',
    'に',
    ' 行[い]きます。',
    ['を', 'で', 'が'],
    'niPurpose',
    'Tôi đến trung tâm thương mại để mua sắm.'
  ),
  q(
    'de-library',
    '図[と]書[しょ]館[かん]',
    'で',
    ' 勉[べん]強[きょう]します。',
    ['に', 'を', 'が'],
    'dePlace',
    'Tôi học ở thư viện.'
  ),
  q(
    'de-restaurant',
    'レストラン',
    'で',
    ' 晩[ばん]ご飯[はん]を 食[た]べます。',
    ['に', 'を', 'へ'],
    'dePlace',
    'Tôi ăn tối ở nhà hàng.'
  ),
  q(
    'de-bus',
    'バス',
    'で',
    ' 学[がっ]校[こう]へ 行[い]きます。',
    ['に', 'を', 'が'],
    'deMeans',
    'Tôi đi học bằng xe buýt.'
  ),
  q(
    'de-chopsticks',
    '箸[はし]',
    'で',
    ' ご飯[はん]を 食[た]べます。',
    ['に', 'を', 'が'],
    'deMeans',
    'Tôi ăn cơm bằng đũa.'
  ),
  q(
    'de-japanese',
    '日[に]本[ほん]語[ご]',
    'で',
    ' 話[はな]して ください。',
    ['に', 'が', 'へ'],
    'deMeans',
    'Hãy nói bằng tiếng Nhật.'
  ),
  q(
    'de-fruit',
    '{果物}[くだもの]',
    'で',
    ' 何[なに]が 一[いち]番[ばん] 好[す]きですか。',
    ['に', 'を', 'と'],
    'deScope',
    'Trong các loại hoa quả, bạn thích loại nào nhất?'
  ),
  q(
    'de-apples',
    'りんごは 3つ',
    'で',
    ' 300円[えん]です。',
    ['に', 'を', 'が'],
    'deTotal',
    'Táo 3 quả 300 yên.'
  ),
  q(
    'he-kyoto',
    'あした 京[きょう]都[と]',
    'へ',
    ' 行[い]きます。',
    ['を', 'で', 'が'],
    'heDirection',
    'Ngày mai tôi đi Kyoto.'
  ),
  q(
    'he-home',
    '来[らい]月[げつ] 国[くに]',
    'へ',
    ' 帰[かえ]ります。',
    ['を', 'で', 'が'],
    'heDirection',
    'Tháng sau tôi về nước.'
  ),
  q(
    'to-movie',
    '友[とも]達[だち]',
    'と',
    ' 映[えい]画[が]を 見[み]ます。',
    ['に', 'を', 'が'],
    'toWith',
    'Tôi xem phim với bạn.'
  ),
  q(
    'to-eggs',
    'パン',
    'と',
    ' 卵[たまご]を 買[か]います。',
    ['に', 'で', 'が'],
    'toAnd',
    'Tôi mua bánh mì và trứng.'
  ),
  q(
    'ya-desk',
    '机[つくえ]の 上[うえ]に 本[ほん]',
    'や',
    ' ノートが あります。',
    ['を', 'で', 'に'],
    'yaList',
    'Trên bàn có sách, vở, v.v.'
  ),
  q(
    'mo-employee',
    'ミラーさんは 会[かい]社[しゃ]員[いん]です。私[わたし]',
    'も',
    ' 会[かい]社[しゃ]員[いん]です。',
    ['を', 'に', 'で'],
    'moAlso',
    'Anh Miller là nhân viên công ty. Tôi cũng là nhân viên công ty.'
  ),
  q(
    'mo-coffee',
    'お茶[ちゃ]を 飲[の]みます。コーヒー',
    'も',
    ' 飲[の]みます。',
    ['に', 'で', 'が'],
    'moAlso',
    'Tôi uống trà. Cà phê tôi cũng uống.'
  ),
  q(
    'no-umbrella',
    'これは 私[わたし]',
    'の',
    ' 傘[かさ]です。',
    ['を', 'に', 'で'],
    'noOf',
    'Đây là ô của tôi.'
  ),
  q(
    'no-book',
    'それは 日[に]本[ほん]語[ご]',
    'の',
    ' 本[ほん]です。',
    ['に', 'で', 'を'],
    'noOf',
    'Đó là sách tiếng Nhật.'
  ),
  q(
    'kara-bank',
    '銀[ぎん]行[こう]は 9時[じ]',
    'から',
    ' 3時[じ]までです。',
    ['まで', 'に', 'で'],
    'karaFrom',
    'Ngân hàng mở từ 9 giờ đến 3 giờ.'
  ),
  q(
    'made-bank',
    '銀[ぎん]行[こう]は 9時[じ]から 3時[じ]',
    'まで',
    'です。',
    ['から', 'に', 'で'],
    'madeUntil',
    'Ngân hàng mở từ 9 giờ đến 3 giờ.'
  ),
  q(
    'ka-pen',
    'これは ペンです',
    'か',
    '。',
    ['を', 'に', 'で'],
    'kaQuestion',
    'Đây có phải là bút không?'
  ),
  q(
    'ga-but',
    '日[に]本[ほん]語[ご]は 難[むずか]しいです',
    'が',
    '、おもしろいです。',
    ['を', 'で', 'に'],
    'gaBut',
    'Tiếng Nhật khó nhưng thú vị.'
  ),
  q(
    'kara-taxi',
    '時[じ]間[かん]が ありません',
    'から',
    '、タクシーで 行[い]きます。',
    ['を', 'に', 'で'],
    'karaBecause',
    'Vì không có thời gian nên tôi đi taxi.'
  ),
  q(
    'yori-osaka',
    '東[とう]京[きょう]は 大[おお]阪[さか]',
    'より',
    ' 大[おお]きいです。',
    ['から', 'まで', 'で'],
    'yoriThan',
    'Tokyo lớn hơn Osaka.'
  ),
  q(
    'ni-doctor',
    '将[しょう]来[らい] 医[い]者[しゃ]',
    'に',
    ' なりたいです。',
    ['を', 'が', 'で'],
    'niBecome',
    'Sau này tôi muốn trở thành bác sĩ.',
    'n4'
  ),
  q(
    'ni-spring',
    'もう すぐ 春[はる]',
    'に',
    ' なります。',
    ['を', 'で', 'へ'],
    'niBecome',
    'Sắp sang xuân rồi.',
    'n4'
  ),
  q(
    'to-rain',
    'あしたは 雨[あめ]が 降[ふ]る',
    'と',
    ' 思[おも]います。',
    ['を', 'に', 'が'],
    'toQuote',
    'Tôi nghĩ ngày mai trời sẽ mưa.',
    'n4'
  ),
  q(
    'to-said',
    '田[た]中[なか]さんは すぐ 来[く]る',
    'と',
    ' 言[い]いました。',
    ['を', 'に', 'で'],
    'toQuote',
    'Anh Tanaka nói là sẽ đến ngay.',
    'n4'
  ),
  q(
    'ga-door',
    '風[かぜ]で ドア',
    'が',
    ' 開[あ]きました。',
    ['を', 'に', 'で'],
    'gaIntransitive',
    'Cửa mở ra vì gió.',
    'n4'
  ),
  q(
    'wo-window',
    '暑[あつ]いですから、窓[まど]',
    'を',
    ' 開[あ]けて ください。',
    ['が', 'に', 'で'],
    'woObject',
    'Nóng quá, hãy mở cửa sổ ra.',
    'n4'
  ),
  q(
    'ni-praised',
    '先[せん]生[せい]',
    'に',
    ' 褒[ほ]められました。',
    ['が', 'を', 'で'],
    'niPassive',
    'Tôi được thầy giáo khen.',
    'n4'
  ),
  q(
    'ni-stepped',
    'となりの 人[ひと]',
    'に',
    ' 足[あし]を 踏[ふ]まれました。',
    ['が', 'を', 'で'],
    'niPassive',
    'Tôi bị người bên cạnh giẫm vào chân.',
    'n4'
  ),
  q(
    'ni-vegetables',
    '母[はは]は 子[こ]ども',
    'に',
    ' 野[や]菜[さい]を 食[た]べさせます。',
    ['が', 'を', 'で'],
    'niCausative',
    'Mẹ bắt con ăn rau.',
    'n4'
  ),
  q(
    'de-cold',
    '{風邪}[かぜ]',
    'で',
    ' 学[がっ]校[こう]を 休[やす]みました。',
    ['に', 'を', 'が'],
    'deCause',
    'Tôi nghỉ học vì bị cảm.',
    'n4'
  ),
  q(
    'madeni-report',
    '金[きん]曜[よう]日[び]',
    'までに',
    ' レポートを 出[だ]して ください。',
    ['まで', 'から', 'で'],
    'madeniDeadline',
    'Hãy nộp báo cáo trước thứ sáu.',
    'n4'
  ),
  q(
    'made-work',
    '5時[じ]',
    'まで',
    ' 会[かい]社[しゃ]で 働[はたら]きます。',
    ['までに', 'を', 'が'],
    'madeUntil',
    'Tôi làm việc ở công ty đến 5 giờ.',
    'n4'
  ),
  q(
    'node-rain',
    '雨[あめ]が 降[ふ]って いる',
    'ので',
    '、出[で]かけません。',
    ['のに', 'を', 'で'],
    'nodeBecause',
    'Vì trời đang mưa nên tôi không ra ngoài.',
    'n4'
  ),
  q(
    'noni-fever',
    '薬[くすり]を 飲[の]んだ',
    'のに',
    '、まだ 熱[ねつ]が あります。',
    ['ので', 'を', 'で'],
    'noniDespite',
    'Đã uống thuốc rồi mà vẫn còn sốt.',
    'n4'
  ),
  q(
    'ka-party',
    'パーティーに 行[い]く',
    'か',
    ' どうか まだ わかりません。',
    ['を', 'に', 'が'],
    'kaEmbedded',
    'Tôi vẫn chưa biết có đi dự tiệc hay không.',
    'n4'
  ),
  q(
    'ni-twice',
    '1週[しゅう]間[かん]',
    'に',
    ' 2回[かい] プールへ 行[い]きます。',
    ['で', 'を', 'が'],
    'niPer',
    'Một tuần tôi đi bơi 2 lần.',
    'n4'
  ),
  q(
    'shika-wallet',
    '財[さい]布[ふ]に 100円[えん]',
    'しか',
    ' ありません。',
    ['を', 'で', 'に'],
    'shikaOnly',
    'Trong ví chỉ có 100 yên.',
    'n4'
  )
];

/** Questions a level filter draws from. */
export function particleQuestionsFor(filter: ParticleLevelFilter): ParticleQuestion[] {
  return filter === 'all'
    ? PARTICLE_QUESTIONS
    : PARTICLE_QUESTIONS.filter((question) => question.level === filter);
}

export type ParticleRoundQuestion = ParticleQuestion & { options: Particle[] };

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }

  return copy;
}

/**
 * A round goes through every question of the level once, in random order, with
 * the four choices of each question shuffled.
 */
export function createParticleRound(filter: ParticleLevelFilter = 'all'): ParticleRoundQuestion[] {
  return shuffle(particleQuestionsFor(filter)).map((question) => ({
    ...question,
    options: shuffle([question.answer, ...question.distractors])
  }));
}
