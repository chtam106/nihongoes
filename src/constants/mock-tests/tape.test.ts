import { describe, expect, it } from 'vitest';
import { mockTestsIn } from '@/constants/mock-tests/index.ts';
import {
  listeningTapeLines,
  MOCK_TEST_VOICES,
  mockTestClips,
  READ_CHOICES_PAUSE_MS,
  tapeSegmentStarts
} from './tape.ts';

describe.each([...mockTestsIn('n5', 'vi'), ...mockTestsIn('n4', 'vi')])(
  'listeningTapeLines: $id',
  (test) => {
    const listening = test.sections.find((section) => section.score === 'listening');

    if (!listening) {
      throw new Error(`${test.id} has no listening paper`);
    }

    const { lines, labels, translations } = listeningTapeLines(listening, 'vi');

    it('opens and closes like the real tape', () => {
      expect(lines[0].text).toContain('ちょうかいのしけんをはじめます');
      expect(lines.at(-1)?.text).toContain('ちょうかいのしけんをおわります');
    });

    it('translates what the narrator says up to 1ばん, and no scored question', () => {
      labels.forEach((label, index) => {
        const guide =
          label === null ||
          (label.endsWith('れい') &&
            lines[index].voice === MOCK_TEST_VOICES.narrator &&
            !['れい', 'いち', 'に', 'さん'].includes(lines[index].text));

        expect(Boolean(translations[index]), lines[index].text).toBe(guide);
      });
    });

    it('plays each example (れい) with its answer before 1ばん', () => {
      for (const [index, mondai] of listening.mondai.entries()) {
        const example = labels.indexOf(`もんだい${index + 1} れい`);
        const first = labels.indexOf(`もんだい${index + 1} 1ばん`);
        const answer = lines[first - 1].text;

        expect(example, mondai.id).toBeGreaterThan(-1);
        expect(example, mondai.id).toBeLessThan(first);
        expect(answer, mondai.id).toContain(`${(mondai.example?.answer ?? 0) + 1}ばんです`);
      }
    });

    it('leaves time to read the choices after a ポイント理解 question', () => {
      const point = listening.mondai.findIndex((mondai) => mondai.kind === 'pointListening');
      const start = labels.indexOf(`もんだい${point + 1} 1ばん`);

      // The number, then the scene and question, then the reading pause.
      expect(lines[start + 1].pauseAfterMs).toBe(READ_CHOICES_PAUSE_MS);
    });

    it('reads every line in one of the three tape voices', () => {
      const voices = new Set<number>(Object.values(MOCK_TEST_VOICES));

      for (const line of lines) {
        expect(voices.has(line.voice ?? 0), line.text).toBe(true);
      }

      expect(mockTestClips(test).length).toBeLessThanOrEqual(lines.length);
    });
  }
);

describe('tapeSegmentStarts', () => {
  it('starts a part at each announcement and each new question', () => {
    expect(tapeSegmentStarts([null, null, 'a', 'a', 'b', null])).toEqual([0, 1, 2, 4, 5]);
  });
});
