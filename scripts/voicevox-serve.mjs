/**
 * Serves `voicevox-out/audio` on http://localhost:5055, standing in for the R2 bucket, so the
 * local site can play clips before they are uploaded. Point `.env.local` at it:
 *   NEXT_PUBLIC_VOICEVOX_AUDIO_URL=http://localhost:5055
 * Run with: pnpm voicevox:serve
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = normalize(join(dirname(fileURLToPath(import.meta.url)), '../voicevox-out/audio'));
const port = Number(process.env.PORT ?? 5055);

createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  const path = normalize(join(root, pathname));

  if (!path.startsWith(root) || !existsSync(path) || !statSync(path).isFile()) {
    response.writeHead(404).end();

    return;
  }

  response.writeHead(200, {
    'Content-Type': 'audio/mp4',
    'Content-Length': statSync(path).size,
    'Cache-Control': 'no-cache'
  });
  createReadStream(path).pipe(response);
}).listen(port, () => console.log(`VOICEVOX clips on http://localhost:${port}`));
