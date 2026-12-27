/**
 * Writes the mock tests without their answers, for the blind check a new or edited test needs
 * before it ships (see "Mock tests" in .claude/rules/mock-tests.md). The answer key goes
 * to a folder of its own, so the solver can be given the paper only.
 *
 *   node scripts/mock-test-blind.mjs <out-dir>            (every test)
 *   node scripts/mock-test-blind.mjs <out-dir> n5/test-2  (one test)
 *
 * Writes <out-dir>/paper/n5-test-2.txt and <out-dir>/key/n5-test-2.json (question id -> 1-based answer).
 */
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [outDir, only] = process.argv.slice(2);

if (!outDir) {
  console.error('Usage: node scripts/mock-test-blind.mjs <out-dir> [level/test-N]');
  process.exit(1);
}

const testsDir = new URL('../src/constants/mock-tests/', import.meta.url);
const plain = (text = '') => text.replace(/\{([^{}|]+)\|[^{}|]+\}/g, '$1');
const numbered = (items) => items.map((item, index) => `${index + 1}. ${item}`).join(' | ');

function questionLines(question) {
  const choices = question.choices ?? question.spokenChoices ?? [];

  return [
    `${question.id}: ${plain(question.prompt)}`,
    question.situation && `   Scene: ${plain(question.situation)} (${question.situationPicture})`,
    ...(question.script ?? []).map(
      (line) => `   ${line.speakerId ?? 'narrator'}> ${plain(line.ja)}`
    ),
    question.scriptQuestion && `   question> ${plain(question.scriptQuestion)}`,
    `   ${numbered(choices.map(plain))}`,
    question.choicePictures &&
      `   Pictures: ${numbered(question.choicePictures.map((picture) => JSON.stringify(picture)))}`
  ].filter(Boolean);
}

for (const folder of ['paper', 'key']) {
  mkdirSync(join(outDir, folder), { recursive: true });
}

const names = readdirSync(testsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap((level) =>
    readdirSync(new URL(`${level.name}/`, testsDir))
      .filter((file) => /^test-\d+\.ts$/.test(file))
      .map((file) => `${level.name}/${file.replace('.ts', '')}`)
  )
  .filter((name) => !only || name === only);

if (names.length === 0) {
  console.error(`No mock test called ${only}`);
  process.exit(1);
}

for (const name of names) {
  const [test] = Object.values(await import(new URL(`${name}.ts`, testsDir)));
  const lines = [];
  const key = {};

  for (const section of test.sections) {
    lines.push('', `# ${section.titleJa} (${section.minutes} min)`);

    for (const mondai of section.mondai) {
      lines.push('', `## ${mondai.id} ${mondai.kind}: ${plain(mondai.instruction)}`);

      for (const passage of mondai.passages ?? []) {
        lines.push(`[passage] ${plain(passage.titleJa)}`, ...passage.lines.map(plain));
      }

      const example = mondai.example
        ? [
            {
              ...mondai.example,
              id: `${mondai.id}-example`
            }
          ]
        : [];

      for (const question of [...example, ...mondai.questions]) {
        lines.push(...questionLines(question));
        key[question.id] = question.answer + 1;
      }
    }
  }

  const file = name.replace('/', '-');
  writeFileSync(join(outDir, 'paper', `${file}.txt`), lines.join('\n').trimStart());
  writeFileSync(join(outDir, 'key', `${file}.json`), JSON.stringify(key, null, 2));
  console.log(`${name}: ${Object.keys(key).length} questions`);
}
