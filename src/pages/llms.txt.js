// Builds /llms.txt: a plain-text summary of the business for AI assistants and AI search
// (see llmstxt.org). It is made from the same data files as the website, so it stays in step
// with the products, categories, FAQs and contact details. Confirmed information only.
import { site, categories, products, productHref } from '../data/index.js';
import { faqs } from '../data/faqs.js';

export function GET() {
  const link = (path) => (site.url ? new URL(path, site.url).href : path);
  const place = `${site.location.town}, ${site.location.district}, ${site.location.state}, ${site.location.country}`;

  const lines = [
    `# ${site.brandName}`,
    '',
    `> ${site.description.replace(site.name, site.brandName)}`,
    '',
    `${site.brandName} (also written ${site.alternateNames.join(', ')}) is based in ${place}. ` +
      'It supplies importers, food brands and food-service buyers. Product form, specification, packaging, ' +
      'minimum order and documents are agreed in writing for each enquiry.',
    '',
    '## Products',
    '',
    ...categories.flatMap((category) => {
      const items = products.filter((product) => product.category === category.slug);
      if (items.length === 0) return [];
      return [
        `### ${category.name}`,
        '',
        ...items.map((product) => `- [${product.name}](${link(productHref(product))}): ${product.summary}`),
        '',
      ];
    }),
    '## Pages',
    '',
    `- [Home](${link('/')}): who ${site.brandName} is and the product range`,
    `- [Our products](${link('/products/')}): the full catalogue`,
    `- [Our story](${link('/our-story/')}): how the business grew from the Oddanchatram vegetable market`,
    `- [Sourcing & quality](${link('/sourcing-quality/')}): how products, packaging and documents are agreed`,
    `- [Contact & request a quote](${link('/contact/')}): enquiry form, email and WhatsApp`,
    '',
    '## Contact',
    '',
    ...(site.contact.email ? [`- Email: ${site.contact.email}`] : []),
    ...(site.contact.phone ? [`- Phone / WhatsApp: ${site.contact.phone}`] : []),
    `- Location: ${place}`,
    '',
    '## Buyer questions',
    '',
    ...faqs.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
