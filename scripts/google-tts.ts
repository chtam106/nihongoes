/**
 * Google Cloud Text-to-Speech for `pnpm google:audio`. Needs `GOOGLE_TTS_API_KEY` in `.env.local` (an API key limited to the Text-to-Speech API).
 *
 * Google bills every character sent, SSML tags too, so each request is counted by month in
 * `voicevox-out/google-tts-usage.json` and refused before the month would pass MONTHLY_LIMIT.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const ENDPOINT = 'https://texttospeech.googleapis.com/v1/text:synthesize';

/**
 * Characters a month, all voices together, after which the script stops (per the user's choice):
 * under the 1 million Google gives free to Neural2 and to Chirp 3 HD
 * (https://cloud.google.com/text-to-speech/pricing).
 */
const MONTHLY_LIMIT = 900_000;
/** Months the user allowed to go further: past 1 million the rest is billed. */
const RAISED_LIMITS: Readonly<Record<string, number>> = {
  // Raised to 10 million by the user on 25/12/2026, for this month only.
  '2026-12': 10_000_000
};

/** Characters sent, by month and voice family (Google counts each family on its own). */
type GoogleUsage = Record<string, Record<string, number>>;

/** The voices `pnpm google:audio --samples` makes a clip of. */
export const GOOGLE_SAMPLE_VOICES = [
  'ja-JP-Neural2-B',
  'ja-JP-Neural2-C',
  'ja-JP-Neural2-D',
  'ja-JP-Chirp3-HD-Kore',
  'ja-JP-Chirp3-HD-Aoede',
  'ja-JP-Chirp3-HD-Leda',
  'ja-JP-Chirp3-HD-Puck',
  'ja-JP-Chirp3-HD-Charon',
  'ja-JP-Chirp3-HD-Orus'
];

/** `ja-JP-Neural2-D` -> `Neural2`, `ja-JP-Chirp3-HD-Kore` -> `Chirp3-HD`. */
const familyOf = (voice: string) => voice.split('-').slice(2, -1).join('-');

/** The current month where Google starts a billing month (US Pacific time), as `2026-12`. */
function billingMonth(): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit'
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((candidate) => candidate.type === type)?.value ?? '';

  return `${part('year')}-${part('month')}`;
}

const monthLimit = () => RAISED_LIMITS[billingMonth()] ?? MONTHLY_LIMIT;

const readUsage = (path: string): GoogleUsage =>
  existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as GoogleUsage) : {};

const monthTotal = (usage: GoogleUsage) =>
  Object.values(usage[billingMonth()] ?? {}).reduce((sum, characters) => sum + characters, 0);

/** This month's characters against the limit; it cannot see requests made elsewhere. */
export function googleUsageLine(usagePath: string): string {
  return `Google TTS in ${billingMonth()}: ${monthTotal(readUsage(usagePath)).toLocaleString('en-US')} / ${monthLimit().toLocaleString('en-US')} characters`;
}

function countCharacters(usagePath: string, voice: string, characters: number) {
  const usage = readUsage(usagePath);
  const month = billingMonth();
  const family = familyOf(voice);

  if (monthTotal(usage) + characters > monthLimit()) {
    throw new Error(
      `Stopped: the next clip would pass the limit of ${monthLimit().toLocaleString('en-US')} characters in ${month}.`
    );
  }

  usage[month] = {
    ...usage[month],
    [family]: (usage[month]?.[family] ?? 0) + characters
  };
  writeFileSync(usagePath, `${JSON.stringify(usage, null, 2)}\n`);
}

/** Speaks SSML with a Google voice; returns a WAV file. */
export async function googleSpeech(
  ssml: string,
  voice: string,
  usagePath: string
): Promise<ArrayBuffer> {
  const key = process.env.GOOGLE_TTS_API_KEY;

  if (!key) {
    throw new Error('GOOGLE_TTS_API_KEY is missing: add it to .env.local (see README).');
  }

  for (let attempt = 1; ; attempt++) {
    // Counted before it is sent: a request that fails may still be billed.
    countCharacters(usagePath, voice, Array.from(ssml).length);

    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key
      },
      body: JSON.stringify({
        input: { ssml },
        voice: {
          languageCode: 'ja-JP',
          name: voice
        },
        audioConfig: { audioEncoding: 'LINEAR16' }
      })
    }).catch((error: unknown) => {
      // The network dropped: try again like a busy server.
      if (attempt === 4) {
        throw error;
      }

      return null;
    });

    if (response?.ok) {
      const { audioContent } = (await response.json()) as { audioContent: string };

      return new Uint8Array(Buffer.from(audioContent, 'base64')).buffer;
    }

    if (response && (attempt === 4 || (response.status !== 429 && response.status < 500))) {
      throw new Error(`Google TTS: ${response.status} ${await response.text()}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 5000 * attempt));
  }
}
