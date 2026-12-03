// Generates a static share page (/thoughts/<slug>.html, where the post id is
// "blog-<slug>") and a 1200x630 share image (/assets/og/<post-id>.png) for every
// post in BLOG_POSTS inside index.html. Old /blog-<slug>.html links are kept as
// stubs that forward to the new /thoughts/<slug> address.
// Link-preview bots (Facebook, WhatsApp, LinkedIn, X) don't run JavaScript, so
// each post needs real <meta> tags at its own URL. Run after adding/editing a post:
//   node tools/build-blog-share.js            (pages + images)
//   node tools/build-blog-share.js --pages-only (skip the share images)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://mahadib.futuremind.ltd';
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const start = html.indexOf('const BLOG_POSTS = [');
const end = html.indexOf('\n];', start);
const posts = new Function(html.slice(start, end + 3) + '\nreturn BLOG_POSTS;')();

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isoDate = d => { const t = new Date(d + ' UTC'); return isNaN(t) ? '' : t.toISOString().slice(0, 10); };

const slug = b => b.id.replace(/^blog-/, '');
const postPath = b => `/thoughts/${slug(b)}`;

function sharePage(b) {
  const url = `${SITE}${postPath(b)}`;
  const img = `${SITE}/assets/og/${b.id}.png`;
  const date = isoDate(b.date);
  const locale = b.lang === 'bn' ? 'bn_BD' : 'en_US';
  return `<!DOCTYPE html>
<html lang="${b.lang}">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${esc(b.title)} | Hadi Bhuiyan</title>
<meta name="description" content="${esc(b.dek)}"/>
<link rel="canonical" href="${url}"/>
<meta property="og:type" content="article"/>
<meta property="og:site_name" content="Hadi Bhuiyan"/>
<meta property="og:locale" content="${locale}"/>
<meta property="og:url" content="${url}"/>
<meta property="og:title" content="${esc(b.title)}"/>
<meta property="og:description" content="${esc(b.dek)}"/>
<meta property="og:image" content="${img}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="${esc(b.title)}"/>
<meta property="article:author" content="Hadi Bhuiyan"/>
${date ? `<meta property="article:published_time" content="${date}"/>\n` : ''}${(b.tags || []).map(t => `<meta property="article:tag" content="${esc(t)}"/>`).join('\n')}
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${esc(b.title)}"/>
<meta name="twitter:description" content="${esc(b.dek)}"/>
<meta name="twitter:image" content="${img}"/>
<script>
  // Real visitors: hand the path to the single-page site, which opens this post.
  sessionStorage.setItem('redirectPath', '${postPath(b)}');
  window.location.replace('/');
</script>
</head>
<body>
  <p><a href="/">Hadi Bhuiyan</a> / <a href="/thoughts">Thoughts</a></p>
  <h1>${esc(b.title)}</h1>
  <p>${esc(b.dek)}</p>
</body>
</html>
`;
}

// /thoughts itself: GitHub Pages sends /thoughts to this folder's index.
const thoughtsIndex = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>Thoughts — Hadi Bhuiyan</title>
<link rel="canonical" href="${SITE}/thoughts"/>
<script>
  sessionStorage.setItem('redirectPath', '/thoughts');
  window.location.replace('/');
</script>
</head>
<body><p><a href="/">Hadi Bhuiyan</a> / Thoughts</p></body>
</html>
`;

function imageHtml(b) {
  return `<!DOCTYPE html><html lang="${b.lang}"><head><meta charset="UTF-8"/>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;700&display=block" rel="stylesheet"/>
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#faf6ec;font-family:"Hind Siliguri",sans-serif;padding:40px}
.card{height:100%;background:#f9c74f;border:4px solid #0f2a3a;border-radius:40px;padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between;color:#0f2a3a}
.k{font-size:24px;font-weight:700;letter-spacing:.02em}
h1{font-size:${b.title.length > 70 ? 54 : 62}px;line-height:1.28;font-weight:700}
.f{display:flex;justify-content:space-between;align-items:center;font-size:24px;font-weight:500}
.f b{font-weight:700}
.dot{color:#0f9455}
</style></head><body><div class="card">
<div class="k">THOUGHTS · ${esc(b.date)}</div>
<h1>${esc(b.title)}</h1>
<div class="f"><span><b>HADI BHUIYAN<span class="dot">.</span></b> · প্রোগ্রাম ডিরেক্টর, এআই প্রফিসিয়েন্সি অ্যাক্সেলারেটর</span><span>mahadib.futuremind.ltd</span></div>
</div></body></html>`;
}

(async () => {
  const pagesOnly = process.argv.includes('--pages-only');
  fs.mkdirSync(path.join(ROOT, 'thoughts'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'thoughts/index.html'), thoughtsIndex);
  for (const b of posts) {
    fs.writeFileSync(path.join(ROOT, `thoughts/${slug(b)}.html`), sharePage(b));
    // Old address (/blog-<slug>): same preview tags, forwards to /thoughts/<slug>.
    fs.writeFileSync(path.join(ROOT, `${b.id}.html`), sharePage(b));
    console.log('page', postPath(b));
  }
  if (pagesOnly) return;
  fs.mkdirSync(path.join(ROOT, 'assets/og'), { recursive: true });
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const b of posts) {
    await page.setContent(imageHtml(b), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(ROOT, `assets/og/${b.id}.png`) });
    console.log('ok', b.id);
  }
  await browser.close();
})();
