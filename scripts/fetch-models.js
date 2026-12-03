const fs = require('fs');
const path = require('path');
const https = require('https');

const outDir = path.join(__dirname, '..', 'assets', 'models');
fs.mkdirSync(outDir, { recursive: true });

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': 'RamgoldGym/1.0', Accept: 'application/json' } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return resolve(fetchJson(res.headers.location));
        }
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        let b = '';
        res.on('data', (c) => (b += c));
        res.on('end', () => resolve(JSON.parse(b)));
      })
      .on('error', reject);
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': 'RamgoldGym/1.0' } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return resolve(downloadFile(res.headers.location, dest));
        }
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        const ws = fs.createWriteStream(dest);
        res.pipe(ws);
        ws.on('finish', () => ws.close(() => resolve(fs.statSync(dest).size)));
      })
      .on('error', reject);
  });
}

async function main() {
  const queries = [
    { file: 'hero-athlete.jpg', q: 'muscular fitness model gym barbell dark' },
    { file: 'model-1.jpg', q: 'athlete deadlift barbell gym' },
    { file: 'model-2.jpg', q: 'fitness woman dumbbell workout gym' },
    { file: 'model-3.jpg', q: 'bodybuilder dumbbells gym lighting' },
  ];
  for (const item of queries) {
    const data = await fetchJson(
      `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(item.q)}&per_page=8`
    );
    const hit = (data.results || []).find(
      (r) => !r.premium && r.urls && r.urls.regular && !r.urls.regular.includes('plus.unsplash.com')
    );
    if (!hit) throw new Error(`No photo for ${item.q}`);
    const sz = await downloadFile(hit.urls.regular, path.join(outDir, item.file));
    console.log(`${item.file}: ${sz}B (${hit.user?.name || 'Unsplash'})`);
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
