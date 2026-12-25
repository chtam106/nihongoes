/** Marks at the edge of a headword that its examples do not repeat: ～ごろ, どうも。, もう～. */
const EDGE_MARKS = /^[～\s]+|[～。？！\s]+$|\s*\[.*?\]/g;
const JAPANESE = /[\u3040-\u30ff\u3400-\u9fff]/;
/** お or ご that only makes the word polite: お仕事 also hides 仕事. */
const POLITE_START = /^[おご](?=.{2})/;
/** A run of Japanese in a meaning; digits, Latin and marks end it. */
const JAPANESE_RUN = /[\u3040-\u30ff\u3400-\u9fff々]+/g;
/** The kanji a verb starts with, before its okurigana: 知 of 知ります. */
const VERB_KANJI = /^([\u3400-\u9fff々]+)[\u3040-\u309f]*ます$/;

/** True when the run is a part of the sentence, or a part of it in another form: 渇きました of のどが渇きます. */
function isPartOf(sentence: string, run: string): boolean {
  if (run.length < 2) {
    return false;
  }

  let shared = run.length;
  while (shared > 0 && !sentence.includes(run.slice(0, shared))) {
    shared -= 1;
  }

  return shared >= 2 && shared * 2 >= run.replace(/ます$/, '').length;
}

/**
 * The meaning with the word itself shown as ～ (すぐ `ngay, lập tức (すぐ 行きます: ...)` ->
 * `ngay, lập tức (～ 行きます: ...)`), for a question that asks for that word. A verb is hidden in
 * its other forms too: 知っています in the meaning of 知ります.
 */
export function withoutAnswer(kana: string, kanji: string | undefined, meaning: string): string {
  if (!JAPANESE.test(meaning)) {
    return meaning;
  }

  // Only before a kanji: the お of 置きます belongs to the word.
  const polite = kanji !== undefined && POLITE_START.test(kanji);
  const forms = [kanji, kana]
    .filter((form) => form !== undefined)
    .map((form) => form.replace(EDGE_MARKS, ''))
    .flatMap((form) => (polite ? [form, form.replace(POLITE_START, '')] : [form]));
  const verbKanji = forms.map((form) => VERB_KANJI.exec(form)?.[1]).find(Boolean);
  let shown = meaning;

  for (const form of forms) {
    // A lone kana is part of too many other words to hide.
    if (JAPANESE.test(form) && !/^[\u3040-\u30ff]$/.test(form)) {
      shown = shown.replaceAll(form, '～');
    }
  }

  if (verbKanji) {
    shown = shown.replace(new RegExp(`${verbKanji}(?![をはの])[\\u3040-\\u309f]+`, 'g'), '～');
  }

  // A set phrase: its meaning may explain one part of it, or show it in another form.
  if (/[。？]$/.test(kana)) {
    shown = shown
      .replace(JAPANESE_RUN, (run) => (forms.some((form) => isPartOf(form, run)) ? '～' : run))
      .replace(/～(?:\s*～)+/g, '～');
  }

  return shown;
}
