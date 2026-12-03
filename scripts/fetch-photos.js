const fs = require('fs');
const path = require('path');
const https = require('https');

const stationsDir = path.join(__dirname, '..', 'assets', 'stations');
const zonesDir = path.join(__dirname, '..', 'assets', 'zones');
const assetsDir = path.join(__dirname, '..', 'assets');

[stationsDir, zonesDir].forEach((d) => fs.mkdirSync(d, { recursive: true }));

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          'User-Agent': 'IronTideWebsiteBuilder/1.0',
          Accept: 'application/json',
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return resolve(fetchJson(res.headers.location));
        }
        if (res.statusCode !== 200) {
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve(JSON.parse(body));
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on('error', reject);
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      { headers: { 'User-Agent': 'IronTideWebsiteBuilder/1.0' } },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return resolve(downloadFile(res.headers.location, dest));
        }
        if (res.statusCode !== 200) {
          return reject(new Error(`HTTP ${res.statusCode} downloading ${url}`));
        }
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close(() => {
            const size = fs.statSync(dest).size;
            if (size < 3000) {
              return reject(new Error(`Downloaded file too small (${size} bytes): ${dest}`));
            }
            resolve(size);
          });
        });
      }
    );
    req.on('error', reject);
  });
}

async function searchUnsplashPhoto(query) {
  const apiUrl = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=10`;
  const data = await fetchJson(apiUrl);
  const results = (data.results || []).filter(
    (item) =>
      !item.premium &&
      item.urls &&
      item.urls.small &&
      item.urls.regular &&
      !item.urls.regular.includes('plus.unsplash.com')
  );
  if (results.length > 0) {
    return results[0];
  }
  throw new Error(`No free Unsplash photos found for query: ${query}`);
}

const stationQueries = [
  { id: 'barbell', query: 'olympic barbell weight plates gym' },
  { id: 'kettlebells', query: 'kettlebell gym workout' },
  { id: 'sled', query: 'gym sled push turf workout' },
  { id: 'ropes', query: 'battle ropes gym workout' },
  { id: 'erg', query: 'rowing machine gym fitness' },
  { id: 'rings', query: 'gymnastic rings workout gym' },
  { id: 'icebath', query: 'ice bath cold plunge tub' },
  { id: 'rollers', query: 'foam roller stretching muscle recovery' },
];

const zoneQueries = [
  { id: 'lifting-platform', query: 'barbell squat rack gym interior' },
  { id: 'turf-track', query: 'athlete sprint track gym' },
  { id: 'boxing-ring', query: 'boxing ring gym' },
  { id: 'reformer-loft', query: 'pilates studio' },
  { id: 'sauna', query: 'wooden sauna' },
  { id: 'cold-plunge', query: 'ice bath cold water' },
  { id: 'conditioning-bay', query: 'crossfit gym workout' },
  { id: 'fuel-bar', query: 'smoothie protein shake' },
  { id: 'rooftop-deck', query: 'outdoor workout fitness' },
];

const extraQueries = [
  { file: path.join(assetsDir, 'floor-banner.jpg'), query: 'modern dark strength gym interior barbell' },
  { file: path.join(assetsDir, 'wipe-lift.jpg'), query: 'deadlift barbell heavy gym lighting' },
  { file: path.join(assetsDir, 'wipe-recover.jpg'), query: 'wooden sauna wellness spa steam' },
];

async function main() {
  console.log('Fetching 8 Hero Station photos (-sm & -lg)...');
  for (const st of stationQueries) {
    const smPath = path.join(stationsDir, `${st.id}-sm.jpg`);
    const lgPath = path.join(stationsDir, `${st.id}-lg.jpg`);
    if (fs.existsSync(smPath) && fs.existsSync(lgPath)) {
      console.log(`  [station] ${st.id}: cached`);
      continue;
    }
    const photo = await searchUnsplashPhoto(st.query);
    const smSize = await downloadFile(photo.urls.small, smPath);
    const lgSize = await downloadFile(photo.urls.regular, lgPath);
    console.log(`  [station] ${st.id}: sm=${smSize}B, lg=${lgSize}B (${photo.user?.name || 'Unsplash'})`);
  }

  console.log('Fetching 9 Zone Strip photos...');
  for (const z of zoneQueries) {
    const dest = path.join(zonesDir, `${z.id}.jpg`);
    if (fs.existsSync(dest)) {
      console.log(`  [zone] ${z.id}: cached`);
      continue;
    }
    const photo = await searchUnsplashPhoto(z.query);
    const sz = await downloadFile(photo.urls.regular, dest);
    console.log(`  [zone] ${z.id}: ${sz}B (${photo.user?.name || 'Unsplash'})`);
  }

  console.log('Fetching Floor Banner & Wipe photos...');
  for (const ex of extraQueries) {
    if (fs.existsSync(ex.file)) {
      console.log(`  [extra] ${path.basename(ex.file)}: cached`);
      continue;
    }
    const photo = await searchUnsplashPhoto(ex.query);
    const sz = await downloadFile(photo.urls.regular, ex.file);
    console.log(`  [extra] ${path.basename(ex.file)}: ${sz}B (${photo.user?.name || 'Unsplash'})`);
  }

  console.log('All real photographs downloaded cleanly.');
}

main().catch((err) => {
  console.error('FETCH_ERROR:', err.message);
  process.exit(1);
});
