import type { RubySegment } from '@/types/course.ts';
import { halfwidthDigits } from '@/utils/japanese-digits.ts';
import { splitNumberUnit } from '@/utils/number-ruby.ts';

/** Punctuation and spaces do not decide whether a written sentence is right. */
const IGNORED = /[\s。、，．,.!?！？「」『』（）()〜~・…ー-]/g;

/** Katakana to hiragana, so either script counts for a kana word; the small ヶ of 1ヶ月 is か. */
function toHiragana(text: string) {
  return text
    .replace(/[ヵヶ]/g, 'か')
    .replace(/[ァ-ヴ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

/** Two right ways to write or say one thing: folded to one, so either counts. */
function foldVariants(text: string) {
  return (
    text
      .replace(/一番/g, 'いちばん')
      .replace(/一昨日/g, 'おととい')
      .replace(/昨日/g, 'きのう')
      .replace(/明日/g, 'あした')
      .replace(/今朝/g, 'けさ')
      .replace(/じゃあ(?!り)/g, 'じゃ')
      .replace(/挨拶/g, 'あいさつ')
      .replace(/明後日/g, 'あさって')
      .replace(/(?<![一-龯\d])後で/g, 'あとで')
      .replace(/締切り?/g, '締め切り')
      .replace(/どのくらい/g, 'どのぐらい')
      .replace(/喉/g, 'のど')
      .replace(/お腹/g, 'おなか')
      .replace(/(?<=おなか[がも]?)空(?=[いきくか])/g, 'す')
      .replace(/誰/g, 'だれ')
      .replace(/ご飯/g, 'ごはん')
      .replace(/一緒/g, 'いっしょ')
      .replace(/漫画/g, 'まんが')
      .replace(/子供/g, '子ども')
      .replace(/下さい/g, 'ください')
      .replace(/引越し/g, '引っ越し')
      .replace(/お(じい|ばあ)さん/g, 'お$1ちゃん')
      // コーヒー has lost its ー by now.
      .replace(/(?<=(?:こひ|お茶|おちゃ)を)[入淹]れ/g, 'いれ')
      // わかります, but not 10分かかります or 分かれます.
      .replace(/分か(?=[らりるっ])(?!ら(?!な))/g, 'わか')
      .replace(/履(?=[いきかくけ])/g, 'は')
      .replace(/片付/g, '片づ')
      .replace(/間違え/g, 'まちがえ')
      .replace(/貼(?=[っらりるれろ])/g, 'は')
      .replace(/椅子/g, 'いす')
      .replace(/拭(?=[いかきくけこ])/g, 'ふ')
      // つけます, which a keyboard writes 付け (but not in 受付), or 点け for a light or a machine.
      .replace(/(?<!受)付け/g, 'つけ')
      .replace(/(?<=(?:電気|でんき|えあこん|冷房|れいぼう)を)点け/g, 'つけ')
      .replace(/では(?=ありま|な(?:い|く|かっ))/g, 'じゃ')
  );
}

/** Width-folded, case-folded, script-folded, punctuation-free form used on both sides. */
export function normalizeSentence(text: string) {
  return foldVariants(toHiragana(text.normalize('NFKC').toLowerCase()).replace(IGNORED, ''));
}

const KANJI_DIGITS = '〇一二三四五六七八九';
const KANJI_PLACES = ['', '十', '百', '千'];
/** What a kanji number counts, so 一つ and 一人 may be written 1つ and 1人, but not 一生. */
const COUNTED = /^[つ人年度番杯回台枚階本冊個歳才時分日月週組次か]/;

/** 三百 for 300, up to 9999; undefined for a larger number or one read digit by digit (090). */
function kanjiNumber(digits: string): string | undefined {
  if (!/^[1-9]\d{0,3}$/.test(digits)) {
    return undefined;
  }

  return [...digits]
    .map((digit, index) => {
      const place = digits.length - 1 - index;

      if (digit === '0') {
        return '';
      }

      return (digit === '1' && place > 0 ? '' : KANJI_DIGITS[Number(digit)]) + KANJI_PLACES[place];
    })
    .join('');
}

/** The text as a pattern where every number may be in digits or in kanji (3人 or 三人). */
function textPattern(text: string) {
  return escapeRegExp(normalizeSentence(text)).replace(/\d+/g, (digits) => {
    const kanji = kanjiNumber(digits);

    return kanji ? `(?:${digits}|${kanji})` : digits;
  });
}

/** 1 for the 一 of 一つ, 10 for 十; none for a kanji that is no number here. */
function digitsOfKanji({ base }: RubySegment, after: string, next?: RubySegment) {
  // 十分 read じゅうぶん is "enough", not ten minutes.
  if (next?.base === '分' && next.reading === 'ぶん') {
    return [];
  }

  const value = base === '十' ? 10 : KANJI_DIGITS.indexOf(base);

  return base.length === 1 && value > 0 && COUNTED.test(after) ? [String(value)] : [];
}

/** 9じ for `{9時|くじ}`: the digits kept, the unit in kana. */
function digitsWithKanaUnit(segment: RubySegment): string[] {
  const number = splitNumberUnit(segment);

  return number ? [`${number.digits}${number.unit.reading}`] : [];
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** ほど, ぐらい or くらい after a number, but not 去年ほど or 日本人ほど. */
const ABOUT_SO_MANY =
  /(?<=[\d一二三四五六七八九十百千万何数](?:時間|週間|日間|年間|か月|メートル|キロ|[分日年人回円個枚本冊台歳つ]))(?:ほど|ぐらい|くらい)/g;
/** The topic inside what is passed on may take が too: ミラーさんは、式は/が10時に始まると言っていました. Only before 始まる, 終わる or a noun with だ: elsewhere は may stand for を. */
const TOPIC_IN_QUOTE =
  /(?<=(?:さん|先生|長)[はに][^は。？「」]*[^でにとては])は(?![んい])(?=[^はを。？「」]*(?:(?<!ん)だ|(?:始ま|終わ)[るっらた]+)\s*と\s*(?:言って|伝えて))/;

/** Marks put in the answer for a particle with another right spelling, and what they match. */
const PARTICLE_MARKS: Record<string, string> = {
  '\uE000': '[へに]',
  '\uE001': '[へに]?',
  '\uE002': 'を?',
  '\uE003': 'が?',
  '\uE004': '(?:[へに]|まで)',
  '\uE005': '(?:うち|家)',
  '\uE006': 'は?',
  '\uE007': '(?:とき|時)',
  '\uE008': '[がは]',
  '\uE009': 'お?',
  '\uE00A': 'よ?',
  '\uE00B': '(?:はい|ええ)',
  '\uE00C': '(?:はっきり|よく)',
  '\uE00D': '[をは]',
  '\uE00E': 'の?',
  '\uE00F': '[には]?',
  '\uE010': '(?:です)?',
  '\uE011': '(?:です|だ)',
  '\uE012': '(?:ます|る)',
  '\uE013': '(?:ました|た)',
  '\uE014': '(?:あります|ある)',
  '\uE015': '(?:します|する)',
  '\uE016': '(?:しれません|しれない)',
  '\uE017': '[をが]',
  '\uE018': '(?:の(?:中|なか))?',
  '\uE019': '(?:ほど|ぐらい|くらい)',
  '\uE01A': '(?:みますか|むんですか)'
};
/** 行く, 来る, 帰る, 曲がる, 出張する, but not 旅行, 銀行 or 来週. */
const MOVING = '(?:(?<![旅銀飛])行|来(?![週月年])|帰|曲が[っりるれろ]|出張\\s*[しす])';
const TO_SOMEWHERE = new RegExp(`どこか\\s*へ?(?=\\s*${MOVING})`, 'g');
const TOWARDS = new RegExp(`へ(?=[^、。？…]*${MOVING})(?![のんやた])`, 'g');
/** へ before も, which may be left out. */
const TOWARDS_TOO = new RegExp(`へ(?=\\s*も\\s*${MOVING})`, 'g');

/** に after a place, right before a verb of going: not the purpose of 買い物に行きます or 取りに行きます. */
const TO_PLACE = new RegExp(
  `(?<=(?:交番|病院|日本|国|家|うち|会社|学校|近く|の\\s*方)\\s*)に(?=\\s*${MOVING})`,
  'g'
);

/** A day at the start of the sentence, with or without は, but not 今日の, 今日も, 今日から or 土曜日と日曜日. */
const OPENING_DAY =
  /^(一昨日|おととい|昨日|きのう|今朝|けさ|明後日|あさって|今日|きょう|明日|あした|今晩|こんばん|今週|こんしゅう|来週|らいしゅう|来月|らいげつ|先週|せんしゅう|先月|せんげつ|今月|こんげつ|来年|らいねん|去年|きょねん|今年|ことし|[月火水木金土日]曜日|(?:げつ|か|すい|もく|きん|ど|にち)ようび|朝(?!\s*[ご早寝])|あさ(?!ご)|最近|さいきん)(?:は|(?!だ(?!れ)|と\s*[月火水木金土日今明昨来]|[のもまかにでをが？?]))/;
/** 週末, 連休, 夏休み or 休みの日 at the start: 週末は, 週末に or 週末、 all say when, unless it is what starts or ends. */
const OPENING_TIME_OFF = /^(週末|連休|夏休み|休みの日)は(?![^。？]*(?:始ま|終わ|あり|なり))/;
/** The first sentence tells a plan with a verb: 帰るつもりです, 帰る予定です. */
const ENDS_WITH_PLAN = /^[^。？]*[うくぐすつぬぶむるい]\s*(?:つもり|予定)です[よね]?(?:[。？]|$)/;
/** The first sentence tells a wish: 何か楽しいことをしたいです. */
const ENDS_WITH_WISH = /^[^。？]*たいです[よね]?(?:[。？]|$)/;
/** まだ …ていません and …ないつもりです: their object may take は (昼ごはんはまだ食べていません) as well as を. */
const NOT_DONE = /まだ[^。？]*[てで]\s*いません|ない\s*つもりです/;
/** The first sentence ends with a verb, plain past (登った) included, not with a noun or an adjective (今日は休みです, 寒かった). */
const ENDS_WITH_VERB =
  /^[^。？]*(?:ますか?|ましたか?|(?<!(?:く|じゃ|では)あり)ません(?:でした)?か?|ましょう|ください|もいいですか?|(?<!く|じゃ|では|少|すく|危|あぶ|つまら)ない|(?:(?<![かだ])っ|(?<!で)し|[いきちじみびりえけげせてねべめれ])た|[いん]だ)[よね]?(?:[。？]|$)/;
/** とても right after the day: 今週とても忙しい is as good as 今週はとても忙しい. */
const DAY_THEN_VERY = new RegExp(`${OPENING_DAY.source}とても`);

/** The one を of a "not yet" or "do not plan to" sentence that has no topic of its own. */
function objectMayBeTopic(text: string) {
  return (
    NOT_DONE.test(text) &&
    text.split('を').length === 2 &&
    !text.split('を')[0].replace(WORDS_WITH_HA, '').includes('は')
  );
}

/** い that ends no い-adjective: きれいですから never drops です. */
const NOT_I_ADJECTIVE =
  '(?<!きれい|嫌い|手洗い|占い|祝い|見合い|見舞い|願い|違い|まちがい|におい|おととい|ぐらい|くらい|ていねい)';

/**
 * The reason before から may be polite or plain: 寒い(です)から, 連休(です/だ)から, 込んでい(ます/る)から. Only forms
 * that need no verb group are marked: ている, ある, する, a stem in the え row, かもしれない.
 */
function markPlainReason(text: string) {
  return text
    .replace(/(?<=かった)\s*です(?=\s*から)/g, '\uE010')
    .replace(new RegExp(`(?<=い)${NOT_I_ADJECTIVE}\\s*です(?=\\s*から)`, 'g'), '\uE010')
    .replace(/(?<=[^\s。？、])\s*です(?=\s*から)/g, '\uE011')
    .replace(/しれません(?=\s*から)/g, '\uE016')
    .replace(/あります(?=\s*から)/g, '\uE014')
    .replace(/(?<=[てで]\s*い|[えけげせてねべめれ])ます(?=\s*から)/g, '\uE012')
    .replace(/(?<=[てで]\s*い|し|[えけげせてねべめれ])ました(?=\s*から)/g, '\uE013')
    .replace(/(?<=(?:[一-龯]{2}|[ァ-ヺー]|を)\s*)します(?=\s*から)/g, '\uE015');
}

/**
 * へ may be に before a verb of going (and に after a place へ), and any of へ, に, まで may stand before どうやって; へ and を
 * may be left out after どこか, 何か, ジョギング and お祈り, が after すみません. うち (home) may be written 家.
 * を may come or go in 掃除(を)します, 洗濯(を)します, 練習(を)します, 散歩(を)します and
 * アルバイト(を)します, 残業(を)します, やけど(を)します, 無理(を)します, unless they have an object of their own (部屋を掃除します, 部屋の掃除をします); an を
 * before a て belongs to another verb (帽子をかぶって散歩(を)します).
 * は after a day that opens the sentence is optional before a verb, a plan, a wish or とても: 今日(は)会社へ行きます. After 週末,
 * 連休, 夏休み and 休みの日 it may also be に.
 */
function markParticles(jp: string) {
  const says = [ENDS_WITH_VERB, ENDS_WITH_PLAN, ENDS_WITH_WISH].some((end) => end.test(jp));
  const dayTopicOptional = says || DAY_THEN_VERY.test(jp);
  const day = dayTopicOptional ? jp.replace(OPENING_DAY, '$1\uE006') : jp;
  const time = says ? day.replace(OPENING_TIME_OFF, '$1\uE00F') : day;
  const text = markPlainReason(objectMayBeTopic(time) ? time.replace('を', '\uE00D') : time);

  return (
    text
      .replace(/(?:へ|に|まで)(?=\s*どうやって)/g, '\uE004')
      .replace(TO_SOMEWHERE, 'どこか\uE001')
      // 駅へも行きました or 駅も行きました, and とかを or とか alone.
      .replace(TOWARDS_TOO, '\uE001')
      .replace(/(?<=とか\s*)を/g, '\uE002')
      .replace(TOWARDS, '\uE000')
      .replace(TO_PLACE, '\uE000')
      .replace(/何か\s*を?(?=\s*[食飲買見読書聞])/g, '何か\uE002')
      .replace(/(ジョギング|お祈り)\s*を(?=\s*し)/g, '$1\uE002')
      .replace(
        /(?<!を(?:(?!て)[^、。？…])*)(?<!の\s*)(掃除|洗濯|練習|散歩|アルバイト|予習|復習|準備|残業|やけど|けが|無理|あいさつ|宿題|勉強)\s*を?(?=\s*[しす])/g,
        '$1\uE002'
      )
      // 暇なとき may be written 暇な時, but ときどき and とき inside a word stay.
      .replace(/(?<=[うくぐすつぬぶむるいただなの]\s*)とき(?=\s*[、はにや])/g, '\uE007')
      .replace(/(?<=\uE007\s*)は(?=、)/g, '\uE006')
      // About so many: 30分ほど, 30分ぐらい and 30分くらい.
      .replace(ABOUT_SO_MANY, '\uE019')
      .replace(/(?<=何と\s*読)(?:みますか|むんですか)/g, '\uE01A')
      // 入口に or 入口には「...」と書いてあります.
      .replace(/^([^はがに、。？「]+に)(?=「[^」]*」と\s*書いて)/, '$1\uE006')
      .replace(TOPIC_IN_QUOTE, '\uE008')
      .replace(/すみませんが(?=、)/g, 'すみません\uE003')
      // 母が and 母は are both right for the giver, unless the sentence already has a topic.
      .replace(/^([^はが、。？]+)が(?=[^は。？]*くれ(?:ます|ました)。?$)/, '$1\uE008')
      // Seen or heard clearly: はっきり and よく both say it.
      .replace(/はっきり(?=\s*(?:見え|聞こえ))/g, '\uE00C')
      .replace(/お?弁当/g, '\uE009弁当')
      // 大阪の支店 or 大阪支店.
      .replace(/(?<=大阪|東京)\s*の(?=\s*支店)/g, '\uE00E')
      // What is wanted takes を or が (lesson 13), but 空を飛びたい keeps を.
      .replace(
        /[をが](?=\s*(?:食べ|飲み|買い|見|読み|聞き|作り|習い|撮り|書き|し)たいです)/g,
        '\uE017'
      )
      .replace(/うち(?=\s*[へにでをのは\uE000\uE004])/g, '\uE005')
  );
}

/** The end of a polite statement, with or without よ. */
const STATEMENT_END = /(です|ます|ました|ません|でした)(よ?)(?=\s*(?:。|$))/g;
/** Greetings and set phrases, said as they are: ありがとうございましたよ is wrong. */
const SET_ENDING =
  /(?:ございま(?:す|した)|お願いします|失礼\s*(?:し|いたし)ます|さまでした|お世話になり(?:ます|ました)|かしこまりました|すみません|申し訳\s*ありません|お待たせしました|行ってきます|(?:^|[。？、…]|遠慮なく)\s*いただきます)$/;
/** The prompt asks for よ: "đấy", "kìa", "nhé" at the end of a sentence. */
const YO_PROMPT = /(?<!\p{L})(?:đấy|kìa|nhé)\s*(?:[.!]|$)/iu;

/**
 * よ at the end of a statement may be added, or left out when the prompt has no word for it, and a
 * "Vâng" that opens a reply is はい or ええ.
 */
function markReply(marked: string, prompt: string) {
  const text = marked.replace(STATEMENT_END, (match, verb: string, yo: string, at: number) => {
    const fixed = yo ? YO_PROMPT.test(prompt) : SET_ENDING.test(marked.slice(0, at) + verb);

    return fixed ? match : `${verb}\uE00A`;
  });

  return /(?<!\p{L})(?:vâng|ừ)(?!\p{L})/iu.test(prompt)
    ? text.replace(/(^|[。？…]\s*)(?:はい|ええ)(?=、)/g, '$1\uE00B')
    : text;
}

/** どうやって may also open the clause: 駅へどうやって行きますか or どうやって駅へ行きますか. */
function withHowFirst(marked: string) {
  return marked.replace(/([^は、。？…\uE006]*[を\uE004])\s*どうやって/g, 'どうやって$1');
}

/** Where one goes, with へ: 大阪へ, 京都と奈良へ. */
const PLACE_PHRASE = '([^はがをにへで、。？…\\s\uE000-\uE01A]+\\s*\uE000)';
/** How or with whom one goes: 新幹線で, 一人で, 家族と, but not the 京都と of 京都と奈良へ or a verb's 食べないで, 急いで. */
const MANNER_PHRASE =
  '((?:[^はがをにへでと、。？…\\s\uE000-\uE01A]+(?<![いん])\\s*で|[^はがをにへでと、。？…\\s\uE000-\uE01A]*(?:友達|家族|両親|彼女?|父|母|兄|姉|弟|妹|妻|夫|子ども|先生|さん|だれ|人)\\s*と))';
const MANNER_THEN_PLACE = new RegExp(`${MANNER_PHRASE}\\s*${PLACE_PHRASE}(?=\\s*${MOVING})`, 'g');
const PLACE_THEN_MANNER = new RegExp(`${PLACE_PHRASE}\\s*${MANNER_PHRASE}(?=\\s*${MOVING})`, 'g');

/** The place and the way of going may change places before the verb: 新幹線で大阪へ or 大阪へ新幹線で行きます. */
function withPlaceMoved(marked: string) {
  const placeFirst = marked.replace(MANNER_THEN_PLACE, '$2$1');

  return placeFirst === marked ? marked.replace(PLACE_THEN_MANNER, '$2$1') : placeFirst;
}

/** With a person: 友達と or 友達といっしょに say the same, unless と joins two people (山田さんと田中さんは) or names the other side (友達と仲よくします, 彼と結婚します). */
const WITH_PERSON =
  /((?:友達|家族|両親|彼女?|父|母|兄|姉|弟|妹|妻|夫|子ども|先生|さん)\s*と)(?!\s*(?:いっしょ|一緒|[もは]|仲|結婚|けんか|別れ|違|似))(?=[^はが、。？…]*(?:ます|ました|ません|ましょう)[かよね\uE00A]?(?:[。？…]|$))/;

/** いっしょに may stand before or after what is eaten, done or gone to: いっしょに昼ごはんを or 昼ごはんをいっしょに. */
const TOGETHER_THEN_OBJECT =
  /(いっしょに|一緒に)\s*((?:ごはん|[^はが、。？…\s])+?[を\uE000\uE002\uE00D])/;

function withTogetherLater(marked: string) {
  return marked.replace(TOGETHER_THEN_OBJECT, '$2$1');
}

function withTogether(marked: string) {
  return /いっしょ|一緒/.test(marked) ? marked : marked.replace(WITH_PERSON, '$1いっしょに');
}

/** Adverbs that may stand before or right after the phrase next to them: 京都へぜひ行きたいです. */
const MOVING_ADVERB = '(もうすぐ|ぜひ|なかなか|直接|まだ)';
/** That phrase: 京都へ, 事務所へ, 荷物が. */
const ADVERB_PHRASE = '((?:ごはん|[^はが、。？…\\s])+?[をにが\uE000\uE00D])';

function withAdverbLater(marked: string) {
  return marked.replace(new RegExp(`${MOVING_ADVERB}\\s*${ADVERB_PHRASE}`), '$2$1');
}

function withAdverbEarlier(marked: string) {
  return marked.replace(new RegExp(`${ADVERB_PHRASE}\\s*${MOVING_ADVERB}`), '$2$1');
}

/** 自由に may stand before the place it moves through: 空を自由に飛びたい or 自由に空を飛びたい. */
function withFreelyEarlier(marked: string) {
  return marked.replace(/([一-龯ァ-ヺー]+\s*を)\s*自由\s*に/, '自由に$1');
}

/** How long or how much it takes may stand before or after its place or object: 駅まで20分で or 20分で駅まで. */
function withLimitMoved(marked: string) {
  const earlier = marked.replace(
    /((?:ごはん|[^はが、。？…\s\d])+(?:まで|を))\s*(\d[^はをが、。？\s]*?で)(?!す)/,
    '$2$1'
  );

  return earlier === marked
    ? marked.replace(/(\d[^はをが、。？\s]*?円で)\s*((?:ごはん|[^は、。？…\s])+?が)/, '$2$1')
    : earlier;
}

/** こんなに may stand before what it is said of: 道がこんなに込んでいます or こんなに道が込んでいます. */
function withSoMuchEarlier(marked: string) {
  return marked.replace(/([^はが、。？…\s]+が)\s*((?:こ|そ|あ)んなに)/, '$2$1');
}

/** "Để tôi ... cho" with ましょう says 私が or leaves it out. */
function withoutOfferingSelf(marked: string, prompt: string) {
  return /(?<!\p{L})để tôi(?!\p{L})/iu.test(prompt)
    ? marked.replace(/私\s*が\s*(?=[^。？]*ましょう)/, '')
    : marked;
}

/** "Từ trong phòng" is 部屋から or 部屋の中から. */
function markInside(marked: string, prompt: string) {
  return /(?<!\p{L})từ trong(?!\p{L})/iu.test(prompt)
    ? marked.replace(/(?<=[一-龯ァ-ヺー])\s*から/, '\uE018から')
    : marked;
}

/** 少し and ちょっと both say "a little". */
function withCasualLittle(marked: string) {
  return marked.replace(/少し(?![ずいもな])/, 'ちょっと');
}

/** 趣味は…… may leave out the 私の that opens it. */
function withoutMyHobby(marked: string) {
  return marked.replace(/^私\s*の\s*(?=趣味\s*は)/, '');
}

/**
 * A pattern for the answer where every rubied kanji may also be written in
 * its kana reading, so 私は学生です, わたしはがくせいです and 私はがくせいです
 * all match. A number written with its unit in kana (9じ) or in kanji (九時) matches too.
 */
function answerPattern(jp: string, ruby: RubySegment[] = [], prompt = '') {
  const marked = markInside(markReply(markParticles(jp), prompt), prompt);
  const orders = new Set([
    marked,
    withHowFirst(marked),
    withPlaceMoved(marked),
    withTogether(marked),
    withTogetherLater(marked),
    withAdverbLater(marked),
    withAdverbEarlier(marked),
    withFreelyEarlier(marked),
    withoutMyHobby(marked),
    withLimitMoved(marked),
    withSoMuchEarlier(marked),
    withoutOfferingSelf(marked, prompt),
    withCasualLittle(marked)
  ]);

  return new RegExp(`^(?:${[...orders].map((order) => orderPattern(order, ruby)).join('|')})$`);
}

/** The pattern of one word order, its particles marked by `markParticles`. */
function orderPattern(marked: string, ruby: RubySegment[]) {
  const parts: string[] = [];
  let rest = marked;
  // The next segment is the leftmost one, since an adverb with kanji (直接) may have moved.
  const left = [...ruby.entries()];

  while (left.length > 0) {
    const places = left.map(([, { base }]) => rest.indexOf(base));
    const found = places.filter((place) => place >= 0);

    if (found.length === 0) {
      break;
    }

    const at = Math.min(...found);
    const [[index, segment]] = left.splice(places.indexOf(at), 1);

    parts.push(textPattern(rest.slice(0, at)));
    const after = rest.slice(at + segment.base.length);
    const spellings = [
      segment.base,
      segment.reading,
      // 家 read うち may be typed いえ too: いえに帰ります is as good. Not the other way round.
      ...(segment.base === '家' && segment.reading === 'うち' ? ['いえ'] : []),
      // 何で (by what means) is read なんで, or なにで to keep it apart from "why".
      ...(segment.base === '何' && segment.reading === 'なん' && /^\s*で(?![すも])/.test(after)
        ? ['なに']
        : []),
      ...digitsWithKanaUnit(segment),
      ...digitsOfKanji(segment, after, ruby[index + 1])
    ].map(textPattern);
    parts.push(`(?:${spellings.join('|')})`);
    rest = after;
  }

  parts.push(textPattern(rest));

  const pattern = parts.join('').replace(/[\uE000-\uE01A]/g, (mark) => PARTICLE_MARKS[mark]);

  // "The most" within a group: 1年の中で and 1年で are both right.
  return /いちばん|一番/.test(marked)
    ? pattern.replaceAll('の(?:中|なか)で', '(?:の(?:中|なか))?で')
    : pattern;
}

/** くれます already says that the receiver is me, so 私に may be left out or added. */
const GIVEN_TO_ME = /くれ(?:ます|ました)。?$/;
const TO_ME = /(?:私|わたし|僕|ぼく)(?:たち|達)?に[\s、]*/;
/** Someone else is given to, or is taken or helped: 妹に, 子どもを. Then no 私に can be added. */
const TO_SOMEONE_ELSE =
  /(?:さん|ちゃん|くん|君|父|母|兄|姉|弟|妹|妻|夫|息子|娘|子ども|子供|友達|両親|家族|先生)\s*[にを]/;
/** 来ます and 直します take no 私に: 来てくれました, 私の自転車を直してくれました. */
const NEVER_TO_ME = /(?:来|き|直し|なおし)て\s*くれ/;
/** 私の before what is mended for me: 私の発音を直してくれます. */
const MENDED_FOR_ME = /(?:直|なお)して\s*くれ/;
const MY_MENDED =
  /(?:私|わたし|僕|ぼく)\s*の\s*(?=(?:はつおん|[^はがに、。？]+)を\s*(?:直|なお)して)/;

/** "mẹ tôi" in the prompt, and the words 私の may then stand before: 母 alone says it, 私の母 is right too. */
const MY_PEOPLE: readonly [vi: string, ja: string][] = [
  ['bố mẹ', '両親|りょうしん'],
  ['(?<!bố )mẹ', '母|はは'],
  ['bố', '父|ちち'],
  ['ông', '祖父|そふ|おじい'],
  ['bà', '祖母|そぼ|おばあ'],
  ['anh(?: trai)?', '兄|あに'],
  ['chị(?: gái)?', '姉|あね'],
  ['em(?: trai)?', '弟|おとうと'],
  ['em(?: gái)?', '妹|いもうと'],
  ['vợ', '妻|つま'],
  ['chồng', '夫|おっと'],
  ['con(?: trai| gái)?', '子ども|子供|こども|息子|むすこ|娘|むすめ'],
  ['bạn', '友達|友だち|ともだち'],
  ['gia đình', '家族|かぞく']
];

/** 私の before the people the prompt calls "... tôi"; undefined when it names none. */
function myBeforePeople(prompt: string): RegExp | undefined {
  const words = MY_PEOPLE.filter(([vi]) =>
    new RegExp(`(?<!\\p{L})${vi} tôi(?!\\p{L})`, 'iu').test(prompt)
  ).map(([, ja]) => ja);

  return words.length > 0
    ? new RegExp(`(?:私|わたし|僕|ぼく)\\s*の\\s*(?=${words.join('|')})`, 'g')
    : undefined;
}

/** 私は, or 僕は (lesson 20), at the start of a sentence, with the spaces a learner may type. */
const SELF_TOPIC = /^\s*(?:私|わたし|僕|ぼく)\s*は[\s、]*/;
/** "Tôi ...", "Tối nay tôi ..." or "Ở siêu thị, tôi ...": the speaker is the topic. Not "mẹ tôi", "của tôi", "với tôi". */
const SELF_PROMPT =
  /^(?:Tôi|(?:Ở|Trong|Trên|Trước|Sau) [^.,?]*, tôi|(?:Hôm|Mỗi|Buổi|Sáng|Trưa|Chiều|Tối|Đêm|Thứ|Chủ nhật|Ngày|Tuần|Tháng|Năm|Cuối|Chậm nhất|Bây giờ)(?: [^.,?]*)?(?<! của| mẹ| bố| trai| gái| bạn| cho| chúng| với| nhà) tôi) /;
/** The prompt itself rules 私は out. */
const NO_SELF_NOTE = 'không dùng 私は';
/** Words holding a は that is not the topic particle. */
const WORDS_WITH_HA = /ごはん|はさみ|はがき|はたち|^はい|はいて|はいた|はずです/g;
/** An offer, an invitation, or a sound or smell noticed: 私は does not open these. */
const NOT_ABOUT_SELF = /(?:ましょうか|ませんか|[音声味]がします|においがします)$/;
/** Greetings and set replies, said as they are. */
const SET_EXPRESSION =
  /^(?:行ってきます|ただいま|いただきます|(?:お先に)?失礼します|これでお願いします|ちょっと駅まで)$/;

/** The answer can open with 私は: the prompt is about "tôi" and its first sentence has no topic yet but a day (今日は). */
function canAddSelfTopic(prompt: string, jp: string) {
  const first = jp.replace(/\s/g, '').split(/[。？]/)[0];
  // In "Tôi nghĩ hôm nay ..." the day belongs to the thought, so it stays the topic.
  const afterDay = first.includes('と思') ? first : first.replace(OPENING_DAY, '$1');

  return (
    SELF_PROMPT.test(prompt) &&
    !prompt.includes(NO_SELF_NOTE) &&
    !/^(?:私|わたし|僕|ぼく)/.test(first) &&
    !NOT_ABOUT_SELF.test(first) &&
    !SET_EXPRESSION.test(first) &&
    !afterDay.replace(WORDS_WITH_HA, '').includes('は')
  );
}

/** もし only stresses that たら is an "if", so it may be left out or added. Not もしもし. */
const OPENING_IF = /(^|[、。？\s])もし(?!もし)[\s、]*/;
/** "Khi / Nếu / Dù / Trước ..., tôi ...": the speaker is the topic of the main clause. */
const MAIN_CLAUSE_SELF =
  /^(?:Khi|Nếu|Dù|Trước|Sau khi) [^.?]*(?:(?:,| thì) (?:chúng )?tôi|(?<! của| mẹ| bố| trai| gái| bạn| cho| chúng| với| nhà| vợ| chồng| ông| bà| anh| chị| em| con) tôi (?:cũng|vẫn|sẽ))(?= )/i;
/** 私は ("tôi") at the start of the sentence or of its main clause. */
const MY_TOPIC_IN_CLAUSES =
  /(^\s*|(?:たら|ても|でも|とき|時|まえに|前に|てから)[、\s]*|と、\s*)(?:私|わたし|僕|ぼく)\s*は[\s、]*/;
/** 私たちは ("chúng tôi") in the same places. */
const OUR_TOPIC_IN_CLAUSES =
  /(^\s*|(?:たら|ても|でも|とき|時|まえに|前に|てから)[、\s]*|と、\s*)(?:私|わたし|僕|ぼく)(?:たち|達)\s*は[\s、]*/;
/** もし fits only a real "if": not "Khi đến sân bay, ...", which is sure to happen. */
const IF_PROMPT = /(?<!\p{L})nếu(?!\p{L})/iu;

/**
 * Ways of saying the same thing that the lessons all teach, written one way on both sides. A prompt
 * that asks for かけます keeps it apart from 電話します, and so does the humble お電話します.
 */
function foldPhrases(text: string, prompt: string) {
  const called = prompt.includes('かけます')
    ? text
    : text.replace(/(?<!お)(電話|でんわ)\s*を\s*(?:か|掛)け(?=\s*(?:て|た|ま|な))/g, '$1し');

  return called
    .replace(/(?<![のい]\s*)(電話|でんわ)\s*を\s*(?:ください|下さい)/g, '$1してください')
    .replace(/(雨|あめ|雪|ゆき)\s*が\s*(?:降|ふ)ったら/g, '$1だったら')
    .replace(/(雨|あめ|雪|ゆき)\s*が\s*(?:降|ふ)っても/g, '$1でも')
    .replace(
      /([\d万億千百十]\s*円|(?:まん|おく|せん|ひゃく|びゃく|ぴゃく|じゅう)\s*(?:円|えん))\s*が\s*(?=あ[っるり])/g,
      '$1'
    );
}

/**
 * True when the learner's sentence matches the answer, in kanji, kana or a mix. Words Japanese may
 * leave out or add are dropped once from both sides first: 私に with くれます, 私の before my family.
 */
export function isSentenceCorrect(
  input: string,
  jp: string,
  authoredRuby?: RubySegment[],
  prompt = ''
) {
  // The data writes full-width digits; every pattern here looks for half-width ones.
  const ruby = authoredRuby?.map((segment) => ({
    ...segment,
    base: halfwidthDigits(segment.base)
  }));
  let written = foldPhrases(halfwidthDigits(input), prompt);
  let answer = foldPhrases(halfwidthDigits(jp), prompt);
  const myPeople = myBeforePeople(prompt);

  if (answer.includes('注意し')) {
    written = written.replace(/(?:気|き)\s*を\s*(?:付|つ)け/, '注意し');
  }

  if (myPeople && answer.search(myPeople) < 0) {
    written = written.replace(myPeople, '');
  }

  if (MENDED_FOR_ME.test(answer) && !MY_MENDED.test(answer)) {
    written = written.replace(MY_MENDED, '');
  }

  if (MAIN_CLAUSE_SELF.test(prompt)) {
    const topic = /chúng tôi/i.test(prompt) ? OUR_TOPIC_IN_CLAUSES : MY_TOPIC_IN_CLAUSES;

    written = written.replace(topic, '$1');
    answer = answer.replace(topic, '$1');
  }

  if (answer.includes('たら') && IF_PROMPT.test(prompt)) {
    written = written.replace(OPENING_IF, '$1');
    answer = answer.replace(OPENING_IF, '$1');
  }

  if (GIVEN_TO_ME.test(answer)) {
    const canAddToMe = !TO_SOMEONE_ELSE.test(answer) && !NEVER_TO_ME.test(answer);

    if (TO_ME.test(answer) || canAddToMe) {
      written = written.replace(TO_ME, '');
      answer = answer.replace(TO_ME, '');
    }
  }

  return matchesAnswer(written, answer, ruby, prompt);
}

/**
 * Japanese leaves 私は out when it is clear, so a sentence about "tôi" (`prompt`) matches with or
 * without it.
 */
function matchesAnswer(input: string, jp: string, ruby: RubySegment[] | undefined, prompt: string) {
  const pattern = answerPattern(jp, ruby, prompt);
  const written = normalizeSentence(input);

  if (written.length === 0) {
    return false;
  }

  if (pattern.test(written)) {
    return true;
  }

  if (SELF_TOPIC.test(jp)) {
    const topic = /^\s*(?:僕|ぼく)/.test(jp) ? '僕は' : '私は';

    return pattern.test(normalizeSentence(`${topic}${input.replace(SELF_TOPIC, '')}`));
  }

  return (
    canAddSelfTopic(prompt, jp) &&
    SELF_TOPIC.test(input) &&
    pattern.test(normalizeSentence(input.replace(SELF_TOPIC, '')))
  );
}
