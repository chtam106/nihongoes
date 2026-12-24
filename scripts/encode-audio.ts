/** WAV to .m4a at one loudness, for the VOICEVOX and Google clips. */
import { execFileSync, spawnSync } from 'node:child_process';
import { renameSync, rmSync, writeFileSync } from 'node:fs';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';

/** Every clip is brought to this mean volume, so short phrases (9歳です) are not quieter... */
const TARGET_MEAN_DB = -20;
/** ...as long as the loudest sample stays under this. */
const MAX_PEAK_DB = -1;
/**
 * Part of the cache key: bump it when the encoding changes, so the next run makes every clip
 * again. 2: loudness normalized.
 */
export const ENCODE_VERSION = 2;

/** Gain in dB that brings the clip's mean volume to TARGET_MEAN_DB without clipping. */
function normalizeGain(wavPath: string): number {
  // volumedetect reports on stderr.
  const { stderr } = spawnSync(
    ffmpegInstaller.path,
    ['-hide_banner', '-i', wavPath, '-af', 'volumedetect', '-f', 'null', '-'],
    { encoding: 'utf8' }
  );
  const read = (name: string) => Number(new RegExp(`${name}: (-?[\\d.]+) dB`).exec(stderr)?.[1]);
  const mean = read('mean_volume');
  const peak = read('max_volume');

  if (!Number.isFinite(mean) || !Number.isFinite(peak)) {
    return 0;
  }

  return Math.min(TARGET_MEAN_DB - mean, MAX_PEAK_DB - peak);
}

/** Encodes to a `.part` file and renames it, so a run stopped midway never leaves a file that looks done. */
export function encodeM4a(wav: ArrayBuffer, outPath: string) {
  const wavPath = `${outPath}.wav`;
  const partPath = `${outPath}.part`;

  writeFileSync(wavPath, Buffer.from(wav));
  const gain = normalizeGain(wavPath);

  execFileSync(
    ffmpegInstaller.path,
    [
      '-y',
      '-loglevel',
      'error',
      '-i',
      wavPath,
      '-af',
      `volume=${gain.toFixed(2)}dB`,
      '-ac',
      '1',
      '-c:a',
      'aac',
      '-b:a',
      '48k',
      '-f',
      'mp4',
      partPath
    ],
    { stdio: 'inherit' }
  );
  renameSync(partPath, outPath);
  rmSync(wavPath);
}
