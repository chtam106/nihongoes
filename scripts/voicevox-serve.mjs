/**
 * Serves `voicevox-out/audio` on http://localhost:5055, standing in for the R2 bucket, so the
 * local site can play clips before they are uploaded. Point `.env.local` at it:
 *   NEXT_PUBLIC_VOICEVOX_AUDIO_URL=http://localhost:5055
 * Run with: pnpm voicevox:serve
 *
 * With `ELEVENLABS=1`, a dialogue voice plays its ElevenLabs clip (`pnpm elevenlabs:audio`) when
 * there is one, to try them on the local site before the site uses them.
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = normalize(join(dirname(fileURLToPath(import.meta.url)), '../voicevox-out/audio'));
const elevenLabsRoot = normalize(join(root, '../elevenlabs'));
/** The ElevenLabs voice of each VOICEVOX dialogue voice, as in `scripts/elevenlabs-audio.ts`. */
const ELEVENLABS_FOLDERS = {
  v14: 'Sarah',
  v30: 'Jessica',
  v8: 'Laura',
  v21: 'Brian',
  v11: 'George',
  v13: 'Bill'
};
const port = Number(process.env.PORT ?? 5055);

/** The ElevenLabs clip to play instead of `/v14/{hash}.m4a`, if it was made. */
function elevenLabsPath(pathname) {
  const [, voice, file] = /^\/(v\d+)\/([a-z0-9]+\.m4a)$/.exec(pathname) ?? [];
  const folder = ELEVENLABS_FOLDERS[voice];
  const path = folder && join(elevenLabsRoot, folder, file);

  return process.env.ELEVENLABS === '1' && path && existsSync(path) ? path : undefined;
}

createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  const replaced = elevenLabsPath(pathname);
  const path = replaced ?? normalize(join(root, pathname));

  if ((!replaced && !path.startsWith(root)) || !existsSync(path) || !statSync(path).isFile()) {
    response.writeHead(404).end();

    return;
  }

  const size = statSync(path).size;
  const headers = {
    'Content-Type': 'audio/mp4',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-cache'
  };
  // Byte ranges, as R2 serves them: without them the browser cannot seek in a clip, so a resumed
  // clip (which steps back a little) would start over.
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '');

  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;

    if (start > end || start >= size) {
      response.writeHead(416, { 'Content-Range': `bytes */${size}` }).end();

      return;
    }

    response.writeHead(206, {
      ...headers,
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': end - start + 1
    });
    createReadStream(path, {
      start,
      end
    }).pipe(response);

    return;
  }

  response.writeHead(200, {
    ...headers,
    'Content-Length': size
  });
  createReadStream(path).pipe(response);
}).listen(port, () => console.log(`VOICEVOX clips on http://localhost:${port}`));
