import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const origin = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'stayb-busan.vercel.app');
const previousOrigin = 'https://bridgenode-portfolio.onrender.com';
mkdirSync('dist', { recursive: true });
cpSync('src', 'dist/stay-b', { recursive: true });
function update(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) { update(file); continue; }
    if (!['.html', '.xml', '.css', '.js'].includes(extname(file))) continue;
    let content = readFileSync(file, 'utf8');
    content = content.replaceAll(previousOrigin + '/stay-b', origin + '/stay-b');
    if (extname(file) === '.html') content = content.replaceAll('href="/"', 'href="' + previousOrigin + '/"');
    writeFileSync(file, content);
  }
}
update('dist/stay-b');
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/stay-b/sitemap.xml\n');
console.log('Stay B static site built: Korean and English editions, local assets and canonical URLs.');
