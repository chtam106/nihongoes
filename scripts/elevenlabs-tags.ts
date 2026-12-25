/**
 * The feeling of a dialogue line, by `{level}:{scene id}:{line index}`, sent to ElevenLabs as an
 * audio tag. Only lines that call for one: a beginner must still hear the words clearly.
 */
export const LINE_TAGS: Readonly<Record<string, string>> = {
  'n5:conv-1:3': 'warmly',
  'n5:conv-4:0': 'warmly',
  'n5:conv-lesson2-3:1': 'surprised',
  'n5:conv-lesson2-3:3': 'happily',
  'n5:conv-lesson3-shop:0': 'cheerfully',
  'n5:sympathy:1': 'sympathetically',
  'n5:conv-lesson5-weekend-plans:6': 'sighs',
  'n5:conv-lesson5-weekend-plans:7': 'sympathetically',
  'n5:conv-lesson6-soccer:3': 'happily',
  'n5:conv-lesson6-weekend-report:2': 'impressed',
  'n5:echo-kyoto:1': 'impressed',
  'n5:conv-lesson7-visiting-a-home:0': 'warmly',
  'n5:conv-lesson7-visiting-a-home:5': 'happily',
  'n5:conv-lesson7-a-present:0': 'impressed',
  'n5:conv-lesson8-life-in-osaka:6': 'impressed',
  'n5:conv-lesson8-leaving:0': 'surprised',
  'n5:conv-lesson9-kabuki:3': 'hesitantly',
  'n5:conv-lesson9-kabuki:4': 'disappointed',
  'n5:conv-lesson9-kabuki:5': 'apologetically',
  'n5:conv-lesson9-hobbies:5': 'laughs',
  'n5:conv-lesson9-skills:0': 'impressed',
  'n5:conv-lesson9-skills:3': 'laughs',
  'n5:conv-lesson10-batteries:5': 'apologetically',
  'n5:conv-lesson10-cat:0': 'worried',
  'n5:conv-lesson10-cat:4': 'relieved',
  'n5:conv-lesson11-going-out:0': 'cheerfully',
  'n5:conv-lesson12-hokkaido:0': 'cheerfully',
  'n5:conv-lesson12-hokkaido:1': 'warmly',
  'n5:conv-lesson12-hokkaido:5': 'amazed'
};
