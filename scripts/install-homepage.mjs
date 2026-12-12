// Leave the Next.js collection, contact and translated routes intact.
// Install the standalone, server-rendered English home document at the Pages root.
import { readFileSync, copyFileSync, existsSync } from 'node:fs'
const html = readFileSync('homepage/index.html', 'utf8')
if (!html.includes('id="catalogue"') || !existsSync('out/international/index.html')) {
  throw new Error('Missing collection or localized homepage')
}
for (const [,file] of html.matchAll(/(?:src|href)="(\/design26\/[^"]+)"/g)) {
  if (!existsSync('out'+file)) throw new Error('Missing home asset '+file)
}
copyFileSync('homepage/index.html', 'out/index.html')
