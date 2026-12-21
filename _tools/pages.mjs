// GitHub Pages serves the root of main. Keep the checked-in release in sync
// with the tested build without writing to the Astro source directories.
import { cpSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const entries = readdirSync(dist);
for (const file of entries) {
  if (!/^(?:[\w-]+\.html|_astro|assets|CNAME|apple-touch-icon\.png|favicon(?:-\d+x\d+\.png|\.ico))$/.test(file)) {
    throw new Error('Unexpected build output: ' + file);
  }
}

for (const file of entries) {
  cpSync(new URL(file, dist), new URL(file, root), { recursive: true });
}
