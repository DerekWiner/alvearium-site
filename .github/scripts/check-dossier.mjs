import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const site = new URL('https://derekwiner.github.io/alvearium-site/');
const prefix = site.pathname;
const indexPath = 'dossier/v2/index.json';
const packDir = 'dossier/v2/packs/';
const slugs = [
  'applications', 'architectural-contributions', 'architecture', 'collaboration-investment',
  'cooperation', 'evidence', 'founder', 'investor', 'research',
];
const filenames = slugs.flatMap(slug => ['md', 'html'].map(ext => packDir + 'pack-' + slug + '.' + ext));
const expectedFiles = ['dossier/index.html', 'dossier/llms.txt', 'dossier/site.css', indexPath, ...filenames];
const text = path => readFileSync(join(root, path), 'utf8');
const index = JSON.parse(text(indexPath));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const gitSha = /^[a-f0-9]{40}$/;
const semver = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?$/;
const isDateTime = value => typeof value === 'string' && /^\d{4}-\d\d-\d\dT/.test(value) &&
  Number.isFinite(Date.parse(value));

function publicUrl(value) {
  const url = new URL(value);
  assert.equal(url.protocol, 'https:', 'Public sources need HTTPS');
  assert.equal(url.username + url.password, '', 'Embedded credentials are forbidden');
  assert.doesNotMatch(url.hostname, /^(?:localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.|\[)|\.(?:local|internal|invalid)$/i);
  assert.doesNotMatch(url.pathname, /\/(?:private|internal-only|confidential|secrets?)(?:\/|$)/i);
  if (url.hostname === 'github.com' || url.hostname === 'raw.githubusercontent.com') {
    assert.doesNotMatch(url.pathname, /^\/DerekWiner\/waggle[-_.]?logic(?:\/|$)/i);
  }
  for (const key of url.searchParams.keys()) {
    assert.doesNotMatch(key, /token|secret|password|signature|credential|api[_-]?key/i);
  }
}

function checkRelease() {
  assert.equal(index.schemaVersion, 1);
  assert.equal(index.releaseId, 'alvearium.icm.dossier');
  assert.match(index.version, semver);
  assert.match(index.evidenceAsOf, /^\d{4}-\d\d-\d\d$/);
  assert.equal(index.hashAlgorithm, 'SHA-256');
  assert.equal(index.landing, '../');
  assert.equal(index.agentGuide, '../llms.txt');
  assert.equal(index.canonicalIcm, 'icm_derekwiner');
  assert.equal(index.icmHub, 'https://useicm.com/icm/icm_derekwiner');

  const { publication, verification } = index;
  assert.deepEqual(Object.keys(publication).sort(), ['deployedCommit', 'publishedAt', 'url']);
  assert.deepEqual(Object.keys(verification).sort(), ['checkedAt', 'checkedPackCount', 'deployedCommit', 'evidenceUrl']);
  if (index.status === 'staged-pending-approval') {
    assert.ok(Object.values(publication).every(value => value === null));
    assert.ok(Object.values(verification).every(value => value === null));
    return;
  }

  assert.ok(['published', 'verified'].includes(index.status));
  assert.match(publication.deployedCommit, gitSha);
  assert.ok(isDateTime(publication.publishedAt));
  assert.equal(publication.url, new URL('dossier/', site).href);
  if (index.status === 'published') {
    assert.ok(Object.values(verification).every(value => value === null));
    return;
  }
  assert.equal(verification.deployedCommit, publication.deployedCommit);
  assert.ok(isDateTime(verification.checkedAt));
  assert.ok(Date.parse(verification.checkedAt) >= Date.parse(publication.publishedAt));
  assert.equal(verification.checkedPackCount, slugs.length);
  publicUrl(verification.evidenceUrl);
}

function scan(path, body) {
  assert.doesNotMatch(body, /(?:icm_(?:live|sk)_|kicm_|wsk_|lcm_|gh[pousr]_|github_pat_)[A-Za-z0-9_-]+|-----BEGIN [A-Z ]*PRIVATE KEY-----|\bAKIA[A-Z0-9]{16}\b|\bAuthorization:\s*Bearer\s+\S+/i, 'Credential-like text in ' + path);
  assert.doesNotMatch(body, /(?:ICM_(?:OWNER_)?API_KEY|GITHUB_TOKEN|GH_TOKEN)\s*[:=]\s*["']?[\w./+-]{8,}/i, 'Credential assignment in ' + path);
  assert.doesNotMatch(body, /private repository|confidential customer|confidential fundraising|operational[_ -]receipt|icm-publication-verification\.json|icm-release-manifest\.json|icm-founder-projection-draft|https?:\/\/(?:localhost|127\.)|[A-Z]:\\Users\\/i, 'Internal record or URL in ' + path);
  for (const [url] of body.matchAll(/https?:\/\/[^\s"<>`')\]]+/g)) {
    if (path === 'index.html' && /^http:\/\/www\.w3\.org\/2000\/svg$/.test(url)) continue;
    publicUrl(url.replace(/&amp;/g, '&').replace(/[.,;]+$/, ''));
  }
}

function listFiles(path) {
  return readdirSync(join(root, path), { withFileTypes: true }).flatMap(entry => {
    const child = path + '/' + entry.name;
    assert.ok(!entry.isSymbolicLink(), 'Unexpected symbolic link ' + child);
    return entry.isDirectory() ? listFiles(child) : [child];
  });
}

function packChecks() {
  assert.equal(index.packs.length, slugs.length);
  assert.deepEqual(index.packs.map(pack => pack.id).sort(), slugs.map(slug => 'alvearium.' + slug));
  for (const pack of index.packs) {
    const slug = pack.id.slice('alvearium.'.length);
    const base = 'packs/pack-' + slug;
    assert.equal(pack.markdown, base + '.md');
    assert.equal(pack.html, base + '.html');
    assert.equal(pack.version, index.version);
    assert.equal(pack.visibility, 'public-after-approval');
    for (const key of ['title', 'summary', 'maturity', 'maturityLabel']) {
      assert.ok(typeof pack[key] === 'string' && pack[key].trim(), pack.id + ' ' + key);
    }
    for (const key of ['audiences', 'topics', 'sources']) {
      assert.ok(Array.isArray(pack[key]) && pack[key].length && pack[key].every(x => typeof x === 'string' && x.trim()));
      assert.equal(new Set(pack[key]).size, pack[key].length);
    }
    pack.sources.forEach(publicUrl);
    const bytes = readFileSync(join(root, 'dossier/v2', pack.markdown));
    assert.equal(bytes.length, pack.bytes, pack.id + ' byte count');
    assert.equal(sha256(bytes), pack.sha256, pack.id + ' SHA-256');
    const md = bytes.toString('utf8');
    const header = md.match(/^<!--\r?\n([\s\S]*?)\r?\n-->/);
    assert.ok(header, 'Missing public Markdown metadata: ' + pack.id);
    const metadata = Object.fromEntries(header[1].split(/\r?\n/).map(line => line.split(': ')));
    assert.equal(metadata.pack_id, pack.id);
    assert.equal(metadata.version, pack.version);
    assert.equal(metadata.proposed_visibility, pack.visibility);
    assert.equal(metadata.maturity, pack.maturity);
    const page = text('dossier/v2/' + pack.html);
    assert.ok(page.includes(pack.maturityLabel) && /<article class="prose">/.test(page), pack.id + ' rendered page');
    assert.ok(text('dossier/llms.txt').includes('v2/' + pack.markdown), pack.id + ' agent guide');
  }
}

function decodeHtml(value) {
  return value.replace(/&amp;/g, '&');
}

function markdownLinks(body) {
  const plain = body.replace(/^[ \t]*(?:```|~~~)[^\n]*\n[\s\S]*?^[ \t]*(?:```|~~~)[ \t]*$/gm, '');
  return [
    ...Array.from(plain.matchAll(/!?\[[^\]\n]*\]\(\s*(?:<([^>]+)>|([^\s)]+))/g), m => m[1] ?? m[2]),
    ...Array.from(plain.matchAll(/^ {0,3}\[[^\]\n]+\]:\s*(?:<([^>]+)>|(\S+))/gm), m => m[1] ?? m[2]),
  ];
}

const checked = new Set();
function checkLink(from, href) {
  assert.ok(href.trim(), 'Empty navigation target in ' + from);
  const target = new URL(decodeHtml(href), new URL(from, site));
  publicUrl(target.href);
  if (target.origin !== site.origin || !target.pathname.startsWith(prefix)) return;

  const key = target.href;
  if (checked.has(key)) return;
  checked.add(key);
  const pathname = decodeURIComponent(target.pathname.slice(prefix.length));
  let absolute = resolve(root, pathname);
  const local = relative(root, absolute);
  assert.ok(!local.startsWith('..'), 'URL escapes site root: ' + href);
  let stat = statSync(absolute, { throwIfNoEntry: false });
  if (stat?.isDirectory()) {
    absolute = join(absolute, 'index.html');
    stat = statSync(absolute, { throwIfNoEntry: false });
  }
  assert.ok(stat?.isFile(), 'Broken relative target in ' + from + ': ' + href);
  if (!target.hash) return;
  const fragment = decodeURIComponent(target.hash.slice(1));
  const body = readFileSync(absolute, 'utf8');
  const ids = Array.from(body.matchAll(/\b(?:id|name)=(?:"([^"]+)"|'([^']+)')/g), m => m[1] ?? m[2]);
  if (absolute.endsWith('.md')) {
    const counts = new Map();
    for (const [, heading] of body.matchAll(/^#{1,6}\s+(.+?)\s*#*$/gm)) {
      const slug = heading.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
      const count = counts.get(slug) ?? 0;
      counts.set(slug, count + 1);
      ids.push(count ? slug + '-' + count : slug);
    }
  }
  assert.ok(ids.includes(fragment), 'Missing fragment in ' + from + ': ' + href);
}

assert.deepEqual(listFiles('dossier').sort(), [...expectedFiles].sort(), 'Unexpected public dossier files');
checkRelease();
packChecks();
for (const path of expectedFiles) {
  const body = text(path);
  scan(path, body);
  if (path.endsWith('.html')) {
    for (const match of body.matchAll(/\b(?:href|src)=(?:"([^"]+)"|'([^']+)')/g)) checkLink(path, match[1] ?? match[2]);
  } else if (path.endsWith('.md') || path.endsWith('.txt')) {
    for (const link of markdownLinks(body)) checkLink(path, link);
  }
}
const home = text('index.html');
scan('index.html', home);
assert.ok(home.includes('href="dossier/"'), 'Homepage dossier entry missing');
checkLink('index.html', 'dossier/');
checkLink(indexPath, index.landing);
checkLink(indexPath, index.agentGuide);
console.log('Validated ' + index.packs.length + ' packs, ' + checked.size + ' local navigation targets, and ' + expectedFiles.length + ' public dossier files.');
