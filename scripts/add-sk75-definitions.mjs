// Adds the Womier SK75 definitions from sk75/definitions/ to the via-keyboards
// package before its build runs. Any upstream definition with the same
// vendorId/productId is removed first: the build rejects duplicate IDs, and
// upstream assigns 0x320F:0x5088 (the SK75 2.4G dongle) to the GMMK Numpad.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ours = path.join(root, 'sk75', 'definitions');
const kbs = path.join(root, 'node_modules', 'via-keyboards');
const target = path.join(kbs, 'v3', 'womier', 'sk75-mirror');

const num = (v) => (typeof v === 'number' ? v : parseInt(String(v), 16));
const vpid = (d) => `${num(d.vendorId)}:${num(d.productId)}`;

function* walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.json')) yield p;
  }
}

if (!fs.existsSync(kbs)) {
  console.error(`via-keyboards not installed at ${kbs}; run bun install first`);
  process.exit(1);
}

const defs = fs
  .readdirSync(ours)
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({file: f, json: JSON.parse(fs.readFileSync(path.join(ours, f), 'utf8'))}));
const ids = new Set(defs.map((d) => vpid(d.json)));

fs.rmSync(target, {recursive: true, force: true});
for (const dir of ['v3', 'src'].map((d) => path.join(kbs, d))) {
  if (!fs.existsSync(dir)) continue;
  for (const f of walk(dir)) {
    let j;
    try {
      j = JSON.parse(fs.readFileSync(f, 'utf8'));
    } catch {
      continue;
    }
    if (j && j.vendorId !== undefined && ids.has(vpid(j))) {
      console.log(`removing upstream ${path.relative(kbs, f)} (${j.name}): same ID as an SK75 definition`);
      fs.rmSync(f);
    }
  }
}

fs.mkdirSync(target, {recursive: true});
for (const {file, json} of defs) {
  fs.copyFileSync(path.join(ours, file), path.join(target, file));
  console.log(`added ${json.name} (${json.vendorId}:${json.productId}) from sk75/definitions/${file}`);
}
