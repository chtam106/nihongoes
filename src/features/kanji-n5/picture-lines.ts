import type { UsageLine } from './usage-section.tsx';
import { person } from './people.ts';

export type PictureLine = Required<Pick<UsageLine, 'ja' | 'speaker'>>;

/** The lines people say in the opening pictures (`SpeakingPerson`), by unit. */
export const PICTURE_LINES = {
  1: [
    {
      speaker: person('山田'),
      ja: '{山|やま}{田|だ}です。'
    },
    {
      speaker: person('中川'),
      ja: '{中|なか}{川|がわ}です。'
    }
  ],
  4: [
    {
      speaker: person('マリア'),
      ja: '{今|いま}、{何|なん}{時|じ}ですか？'
    },
    {
      speaker: person('ミラー'),
      ja: '{３時|さんじ}{半|はん}です。'
    }
  ],
  5: [
    {
      speaker: person('佐藤'),
      ja: 'いつ{日|に}{本|ほん}へ{行|い}きますか？'
    },
    {
      speaker: person('タワポン'),
      ja: '{来|らい}{年|ねん}{行|い}きます。'
    }
  ]
} satisfies Record<number, PictureLine[]>;
