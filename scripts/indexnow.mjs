// Tells Bing (which also feeds ChatGPT search, Yahoo and DuckDuckGo), Yandex and other IndexNow
// search engines that the site's pages have changed, so they recrawl them within hours.
// Run after a deploy is live:  npm run indexnow
// The key file public/7ec09e2947953fb0d3da4f65b0271983.txt proves the site is ours; keep it.
import { site } from '../src/data/site.js';

const key = '7ec09e2947953fb0d3da4f65b0271983';
if (!site.url) throw new Error('Set url in src/data/site.js first.');
const sitemap = await (await fetch(new URL('/sitemap-0.xml', site.url))).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('No pages found in the live sitemap.');

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site.url).host, key, keyLocation: new URL(`/${key}.txt`, site.url).href, urlList }),
});
console.log(`IndexNow: ${response.status} ${response.statusText} for ${urlList.length} pages`);
if (response.status >= 400) process.exit(1);
