const fs = require('node:fs');
const {setTimeout: wait} = require('node:timers/promises');
const base = 'https://mdanishamin.github.io/';
const key = '4a36d5dbd6934f0b8e7b2e59804227e7';
const keyLocation = base + key + '.txt';
const pending = '.indexnow-urls.json';

function urls(xml) {
  const list = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (!list.includes(base) || list.some(url => !url.startsWith(base) ||
      !/^(projects\/[a-z0-9-]+\/)?$/.test(url.slice(base.length)))) {
    throw new Error('Unexpected portfolio sitemap');
  }
  return [...new Set(list)];
}

async function get(url, optional = false) {
  const response = await fetch(url, {signal: AbortSignal.timeout(10000), cache: 'no-store'});
  if (optional && response.status === 404) return null;
  if (!response.ok) throw new Error(url + ' returned ' + response.status);
  return response.text();
}

// Asset revisions alone do not change the page content.
const normalize = html => html.replace(/(style\.css|app\.js)\?v=[a-f0-9]+/g, '$1').trim();
async function changes(current, previous, read, live) {
  const changed = [];
  for (const url of current) {
    if (!previous.includes(url) || normalize(read(url)) !== normalize(await live(url))) {
      changed.push(url);
    }
  }
  return changed.concat(previous.filter(url => !current.includes(url)));
}

async function prepare() {
  const current = urls(fs.readFileSync('dist/sitemap.xml', 'utf8'));
  const registered = await get(keyLocation, true);
  if (registered !== null && registered.trim() !== key) throw new Error('Unexpected key file');
  const previous = registered === null ? [] : urls(await get(base + 'sitemap.xml'));
  const read = url => fs.readFileSync('dist/' + url.slice(base.length) + 'index.html', 'utf8');
  const list = await changes(current, previous, read, get);
  fs.writeFileSync(pending, JSON.stringify(list));
  console.log('IndexNow candidate URLs:', list);
}

async function notify() {
  const urlList = JSON.parse(fs.readFileSync(pending, 'utf8'));
  if (!urlList.length) return console.log('No content changes. Skipping IndexNow.');
  for (let attempt = 0; attempt < 6; attempt++) {
    if ((await get(keyLocation, true))?.trim() === key) break;
    if (attempt === 5) throw new Error('Public IndexNow key not available');
    await wait(5000);
  }
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {'Content-Type': 'application/json; charset=utf-8'},
    body: JSON.stringify({host: new URL(base).host, key, keyLocation, urlList}),
    signal: AbortSignal.timeout(20000)
  });
  const result = 'IndexNow HTTP ' + response.status + ' for ' + urlList.length + ' URL(s)';
  console.log(result);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, result + '\n');
  if (![200, 202].includes(response.status)) throw new Error(result);
}

module.exports = {key, changes, urls};
if (require.main === module) {
  const task = process.argv[2] === 'prepare' ? prepare : process.argv[2] === 'notify' ? notify : null;
  if (!task) throw new Error('Expected prepare or notify');
  task().catch(error => {console.error('::warning::' + error.message); process.exitCode = 1;});
}
