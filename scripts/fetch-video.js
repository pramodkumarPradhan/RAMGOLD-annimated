const https = require('https');
const fs = require('fs');
const path = require('path');

function getText(u) {
  return new Promise((res, rej) => {
    https
      .get(u, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (r) => {
        if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
          return res(getText(r.headers.location));
        }
        let b = '';
        r.on('data', (c) => (b += c));
        r.on('end', () => res(b));
      })
      .on('error', rej);
  });
}

function dl(u, dest) {
  return new Promise((res, rej) => {
    https
      .get(u, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (r) => {
        if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
          return res(dl(r.headers.location, dest));
        }
        if (r.statusCode !== 200) return rej(new Error('HTTP ' + r.statusCode));
        const w = fs.createWriteStream(dest);
        r.pipe(w);
        w.on('finish', () => w.close(() => res(fs.statSync(dest).size)));
      })
      .on('error', rej);
  });
}

async function main() {
  const html = await getText('https://mixkit.co/free-stock-video/gym/');
  const matches = html.match(/https:\/\/assets\.mixkit\.co\/videos\/[^"'\s]+\.mp4/g) || [];
  const unique = [...new Set(matches)].filter((u) => !u.includes('-small'));
  console.log('FOUND_VIDEOS:', unique.slice(0, 5));
  const pick = unique[0] || matches[0];
  if (!pick) throw new Error('No mp4 URL found on Mixkit');
  const dest = path.join(__dirname, '..', 'assets', 'gym-loop.mp4');
  const sz = await dl(pick, dest);
  console.log('DOWNLOADED:', dest, sz + 'B');
}

main().catch((e) => {
  console.error('ERR:', e.message);
  process.exit(1);
});
