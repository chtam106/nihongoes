/**
 * When each mora of a VOICEVOX clip starts, saved as the clip is made (per the user's choice), so
 * that no clip is ever made again only for its timings.
 *
 * `voicevox-out/timepoints.json` holds them by clip path, backed up to R2 with the other records.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import type { MoraTime } from '@/utils/kana-timing';

type ClipTimepoints = {
  /** The text the clip was made from. */
  text: string;
  points: readonly MoraTime[];
};

type TimepointRecord = Record<string, ClipTimepoints>;

const readTimepoints = (path: string): TimepointRecord =>
  existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as TimepointRecord) : {};

/** Merged into what the file holds by now: another run may have added clips meanwhile. */
export function addTimepoints(path: string, added: TimepointRecord) {
  const merged = {
    ...readTimepoints(path),
    ...added
  };

  // One clip per line: easy to read, and far smaller than an indented file.
  writeFileSync(
    path,
    `{\n${Object.entries(merged)
      .map(([clip, points]) => `${JSON.stringify(clip)}:${JSON.stringify(points)}`)
      .join(',\n')}\n}\n`
  );
}
