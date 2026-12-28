/**
 * scripts/capture-preview-thumbs.js
 * Captures crisp, lightweight 720x450 WebP preview thumbnails for flagship, featured,
 * and multi-era showcase templates into showcase/public/previews/<id>.webp, and writes
 * the verified ID manifest to showcase/src/data/preview-thumbs.json.
 *
 * Served same-origin via Cloudflare Pages (330+ global edge PoPs including Tokyo & Singapore)
 * with Cache-Control: public, max-age=31536000, immutable so grids & marquee walls paint
 * instantaneously with zero background iframe lag.
 */

const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const sharp = require(path.join(__dirname, '..', 'showcase', 'node_modules', 'sharp'));

const repoRoot = path.resolve(__dirname, '..');
const outDir = path.join(repoRoot, 'showcase', 'public', 'previews');
const manifestPath = path.join(repoRoot, 'showcase', 'src', 'data', 'preview-thumbs.json');

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

function findChrome() {
  for (const c of CHROME_CANDIDATES) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Chromium/Chrome/Edge binary found.');
}

function startDirServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        let rel = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, '');
        if (!rel || rel.endsWith('/')) rel += 'index.html';
        let filePath = path.join(rootDir, rel);
        if (!filePath.startsWith(rootDir)) {
          res.writeHead(403);
          res.end();
          return;
        }
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          const fallback = path.join(rootDir, 'index.html');
          if (fs.existsSync(fallback) && !path.extname(rel)) filePath = fallback;
          else {
            res.writeHead(404);
            res.end();
            return;
          }
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } catch {
        res.writeHead(500);
        res.end();
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
      let rel = cleanUrl.replace(/^\/+/, '');
      let fp = path.join(rootDir, rel);
      if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) {
        fp = path.join(fp, 'index.html');
      }
      if (!fp.startsWith(rootDir) || !fs.existsSync(fp) || !fs.statSync(fp).isFile()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fp).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function runChromeShot(chromeBin, url, pngPath, budgetMs = 2400) {
  return new Promise((resolve) => {
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      '--mute-audio',
      '--window-size=1280,800',
      `--virtual-time-budget=${budgetMs}`,
      `--screenshot=${pngPath}`,
      url,
    ];
    const child = spawn(chromeBin, args, { stdio: 'ignore' });
    const killer = setTimeout(() => {
      try {
        child.kill('SIGKILL');
      } catch {
        // Ignore
      }
    }, 15000);
    child.on('exit', () => {
      clearTimeout(killer);
      resolve(fs.existsSync(pngPath));
    });
    child.on('error', () => {
      clearTimeout(killer);
      resolve(false);
    });
  });
}

async function main() {
  const chromeBin = findChrome();
  const catalog = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'showcase', 'public', 'data', 'templates-catalog.json'), 'utf8')
  );
  const featured = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'showcase', 'src', 'data', 'featured-templates.json'), 'utf8')
  );
  const byId = new Map(catalog.map((t) => [t.id, t]));

  // Select ~68 highest-impact templates covering Hero, Featured Wall (all 3 eras), Firebase/Vercel/Netlify, and top new Wave
  const priorityIds = new Set();
  for (const t of featured) priorityIds.add(t.id);
  for (const id of [
    'holt-industrial-spatial-studio',
    'kora-analog-darkroom-studio',
    'vektor-telemetry-infrastructure',
    'solenne-alabaster-interiors',
    'sato-16mm-film-director',
    'ai-bento-dashboard',
    'modern-react-profile',
    'cyberpunk-portfolio',
    'fantasy-portfolio',
    'multiverse-portfolio',
    'dr-chen-vet-nextjs',
    'prof-nair-econ-nextjs',
    'next-corporate',
    'prof-rostova-cinema-react',
    'prof-solberg-cs-react',
    'react-neon',
    'vue-minimal',
    'prof-alvarez-lit-vue',
    'kestrel-legal-vue',
    'prof-sato-marine-vue',
    'rail-planet-portfolio',
    'doctor-clinical-clean',
    'personal-trainer-fit-transform',
    'aether-frost-gallery-react',
    'alba-yarn-dunes-react',
    'archon-cad-drafting-nextjs',
    'bellini-espresso-3d-vue',
    'kanso-living-3d-nextjs',
    'korsholm-gallery-3d-react',
    'lumen-cards-3d-react-v2',
    'veloce-gt9-car-3d-vue-v2',
    'zermatt-alpine-winter-react',
    'desk-architect-toma-react',
    'desk-ceramics-hana-react',
    'desk-chef-matteo-nextjs',
    'kurokawa-ramen-svelte-v2',
    'vespera-58-watch-react',
    'solvay-apothecary-nextjs',
    'soraia-couture-3d-react',
    'sorel-optics-3d-react',
  ]) {
    if (byId.has(id)) priorityIds.add(id);
  }

  // Also ensure Classic & Mid-journey eras each have >= 12 templates with crisp previews for the 3-row wall
  const sortedByDate = [...catalog]
    .filter((t) => !(t.tags || []).includes('genre-lab') && t.registeredAt)
    .sort((a, b) => String(a.registeredAt).localeCompare(String(b.registeredAt)));
  const n = sortedByDate.length;
  for (const t of sortedByDate.slice(0, 12)) priorityIds.add(t.id);
  for (const t of sortedByDate.slice(Math.floor(n * 0.45), Math.floor(n * 0.45) + 12)) priorityIds.add(t.id);

  const targets = Array.from(priorityIds)
    .map((id) => byId.get(id))
    .filter(Boolean);

  fs.mkdirSync(outDir, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-shots-'));
  const { server, port } = await startStaticServer(repoRoot);

  console.log(`Capturing ${targets.length} WebP thumbnails using ${path.basename(chromeBin)} (local server :${port})...`);

  const concurrency = 4;
  let cursor = 0;
  let okCount = 0;
  let totalBytes = 0;

  async function worker() {
    while (cursor < targets.length) {
      const idx = cursor++;
      const tpl = targets[idx];
      const webpPath = path.join(outDir, `${tpl.id}.webp`);
      if (fs.existsSync(webpPath) && fs.statSync(webpPath).size > 2500) {
        okCount++;
        totalBytes += fs.statSync(webpPath).size;
        continue;
      }

      const tplDir = path.join(repoRoot, tpl.path);
      let targetUrl = '';
      let budget = 2200;

      const liveUrl = String(tpl.deployment?.liveUrl || '');
      const isCsbUrl = /\.csb\.app(\/|$)/i.test(liveUrl);

      if (fs.existsSync(path.join(tplDir, 'dist', 'index.html'))) {
        targetUrl = `http://127.0.0.1:${port}/${tpl.path.replace(/\\/g, '/')}/dist/index.html`;
        budget = 3000;
      } else if (fs.existsSync(path.join(tplDir, 'out', 'index.html'))) {
        // Next.js static export uses root-relative paths; only fall back to non-CSB live URL here
        targetUrl = isCsbUrl ? '' : liveUrl;
        budget = 3500;
      } else if (fs.existsSync(path.join(tplDir, 'index.html')) && tpl.stack === 'HTML/CSS/JS') {
        targetUrl = `http://127.0.0.1:${port}/${tpl.path.replace(/\\/g, '/')}/index.html`;
        budget = 2000;
      } else if (liveUrl && !isCsbUrl) {
        targetUrl = liveUrl;
        budget = 4000;
      }

      if (!targetUrl) continue;

      const pngPath = path.join(tmpDir, `${tpl.id}.png`);
      const captured = await runChromeShot(chromeBin, targetUrl, pngPath, budget);
      if (!captured) continue;

      try {
        // Reject completely blank white/flat captures
        const stats = await sharp(pngPath).stats();
        const avgStd = stats.channels.slice(0, 3).reduce((acc, ch) => acc + ch.stdev, 0) / 3;
        if (avgStd < 4.5) {
          fs.unlinkSync(pngPath);
          continue;
        }

        const info = await sharp(pngPath)
          .resize(720, 450, { fit: 'cover', position: 'top' })
          .webp({ quality: 74, effort: 5 })
          .toFile(webpPath);
        okCount++;
        totalBytes += info.size;
      } catch {
        // Ignore broken shot
      } finally {
        if (fs.existsSync(pngPath)) fs.unlinkSync(pngPath);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  server.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const capturedIds = fs
    .readdirSync(outDir)
    .filter((f) => f.endsWith('.webp'))
    .map((f) => f.slice(0, -5))
    .sort();

  fs.writeFileSync(manifestPath, JSON.stringify(capturedIds, null, 2) + '\n', 'utf8');
  console.log(
    `Captured ${capturedIds.length}/${targets.length} WebP thumbnails (${(totalBytes / 1048576).toFixed(2)} MB total, avg ${(totalBytes / Math.max(1, capturedIds.length) / 1024).toFixed(1)} KB) -> showcase/public/previews/`
  );
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
