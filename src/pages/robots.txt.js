// Builds /robots.txt from `url` in src/data/site.js, so it follows the site to a new domain.
// Every crawler may read the whole site. Search and AI-assistant crawlers are also named
// explicitly so it is clear they are welcome (they are what put the site in Google, Bing,
// ChatGPT search, Perplexity, Claude and Gemini answers).
import { site } from '../data/site.js';

const crawlers = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot', // ChatGPT search
  'ChatGPT-User', // ChatGPT fetching a page a user asked about
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Google-Extended', // Gemini
  'Applebot',
  'DuckDuckBot',
];

export function GET() {
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    ...crawlers.flatMap((name) => [`User-agent: ${name}`, 'Allow: /', '']),
    ...(site.url ? [`Sitemap: ${new URL('/sitemap-index.xml', site.url).href}`] : []),
  ];
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
