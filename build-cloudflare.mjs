import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = new URL('./.cloudflare-site/', import.meta.url);
rmSync(site, { force: true, recursive: true });
mkdirSync(site);

for (const path of ['index.html', 'logo.png', 'images']) {
  cpSync(
    fileURLToPath(new URL(path, import.meta.url)),
    fileURLToPath(new URL(path, site)),
    {
      recursive: true,
      filter: (source) => !basename(source).startsWith('.'),
    },
  );
}
