import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const origin = 'https://arkomultimet.com';
const defaultImage = `${origin}/images/bg-factory-hero.jpg`;

const pages = {
  '/': {
    title: 'ARKO Multimet Private Limited | Non-Ferrous Metal Casting & Engineering',
    description: 'Precision non-ferrous metal casting and industrial manufacturing solutions from Five Star MIDC, Kagal, Kolhapur, Maharashtra.',
  },
  '/about': {
    title: 'About ARKO Multimet | Non-Ferrous Metal Casting',
    description: 'Learn about ARKO Multimet Private Limited, its corporate profile, mission, values, and non-ferrous metal casting focus.',
  },
  '/products': {
    title: 'Products | ARKO Multimet Private Limited',
    description: 'Explore ARKO Multimet’s published non-ferrous metal grades and industrial product catalogue.',
  },
  '/capabilities': {
    title: 'Capabilities | ARKO Multimet Private Limited',
    description: 'Explore ARKO Multimet’s non-ferrous metal and industrial product capabilities.',
  },
  '/manufacturing': {
    title: 'Manufacturing | ARKO Multimet Private Limited',
    description: 'Discover ARKO Multimet’s non-ferrous casting manufacturing processes and engineering workflow.',
  },
  '/industries': {
    title: 'Industries | ARKO Multimet Private Limited',
    description: 'Review industries and applications for ARKO Multimet’s non-ferrous metal casting solutions.',
  },
  '/quality': {
    title: 'Quality | ARKO Multimet Private Limited',
    description: 'Learn about ARKO Multimet’s approach to quality, material discipline, inspection, and traceability.',
  },
  '/infrastructure': {
    title: 'Infrastructure | ARKO Multimet Private Limited',
    description: 'View ARKO Multimet’s manufacturing facility and infrastructure in Five Star MIDC, Kagal, Kolhapur.',
  },
  '/contact': {
    title: 'Contact ARKO Multimet | Technical Enquiries',
    description: 'Contact ARKO Multimet Private Limited at its Kagal, Kolhapur manufacturing facility.',
  },
  '/careers': {
    title: 'Careers | ARKO Multimet Private Limited',
    description: 'Explore career opportunities and the team culture at ARKO Multimet Private Limited.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | ARKO Multimet Private Limited',
    description: 'Read the privacy policy for the ARKO Multimet website.',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | ARKO Multimet Private Limited',
    description: 'Read the terms and conditions for using the ARKO Multimet website.',
  },
};

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function injectHead(html, url, seo) {
  const canonical = `${origin}${url}`;
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const image = escapeHtml(seo.image || defaultImage);

  html = html.replace(/<title>.*?<\/title>/s, `<title>${title}</title>`);
  html = html.replace(/<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${description}" />`);
  html = html.replace(/<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);

  const ogTags = [
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(seo.imageAlt || 'ARKO Multimet industrial facility')}" />`,
  ].join('\n    ');

  html = html.replace(/(?:    <meta property="og:[^>]*>\n?)+/i, `${ogTags}\n    `);

  html = html.replace(/<meta name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${title}" />`);
  html = html.replace(/<meta name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${description}" />`);
  html = html.replace(/<meta name="twitter:image"[^>]*>/i, `<meta name="twitter:image" content="${image}" />`);

  return html;
}

const vite = await createServer({
  root,
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
  const productModule = await vite.ssrLoadModule('/src/data/productStore.ts');
  const products = productModule.INITIAL_PRODUCTS.filter((product) => product.published);

  for (const product of products) {
    const url = `/products/${product.slug}`;
    pages[url] = {
      title: `${product.name} | ARKO Multimet Private Limited`,
      description: product.shortDescription,
      image: `${origin}${product.images[0] || '/images/casting-aluminium.jpg'}`,
      imageAlt: `${product.name} - ARKO Multimet product`,
    };
  }

  for (const [url, seo] of Object.entries(pages)) {
    const appHtml = render(url);
    let html = injectHead(template, url, seo);
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    if (url === '/') {
      await fs.writeFile(path.join(distDir, 'index.html'), html);
    } else {
      const pageDir = path.join(distDir, url.replace(/^\/|\/$/g, ''));
      await fs.mkdir(pageDir, { recursive: true });
      await fs.writeFile(path.join(pageDir, 'index.html'), html);
    }
  }

  const sitemapUrls = [...Object.keys(pages)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${origin}${url}</loc></url>`).join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap);
  await fs.writeFile(
    path.join(distDir, 'robots.txt'),
    'User-agent: *\nAllow: /\n\nSitemap: https://arkomultimet.com/sitemap.xml\n'
  );

  console.log(`Prerendered ${sitemapUrls.length} public routes.`);
} finally {
  await vite.close();
}
