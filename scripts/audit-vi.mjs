/**
 * Heuristic audit for unnatural Vietnamese in course, kanji, listening and mock test content (vi: fields).
 * Run: node scripts/audit-vi.mjs
 */
import fs from 'fs';
import path from 'path';

const ROOTS = ['courses', 'kanji', 'listening', 'mock-tests'].map((folder) =>
  path.join(process.cwd(), 'src/constants', folder)
);

const RULES = [
  {
    id: 'di-cong-ty',
    re: /đi công ty/gi,
    hint: 'Prefer "đi làm" for 会社へ行きます-style'
  },
  {
    id: 'di-truong',
    re: /đi trường/gi,
    hint: 'Prefer "đi học"'
  },
  {
    id: 'cai-gi-do',
    re: /cái gì đó/i,
    hint: 'Write "thứ gì đó": "cái gì đó" reads like the question "what is that?"'
  },
  {
    id: 'cam-on',
    re: /cám ơn/i,
    hint: 'Write "cảm ơn" (one spelling site-wide)'
  },
  {
    id: 'phien-am',
    re: /gia-các-ta|mát-xcơ-va|oa-sinh-tơn|niu y-oóc|tắc-xi|ca-ta-lô|ma-ra-tông|phô-tô|in-tơ-nét|ten-nít|tuốc-nơ-vít|tua-vít|cát-xét|com-lê|a-lô|ghi-ta|rô-bốt|búp-bê|cà-phê|ô-tô|sơ-mi|sô-cô-la|com-pa|xăng-ti-mét|mi-li-mét|ki-lô-gam|vi-ô-lông|pi-a-nô|ka-ra-ô-kê|sô-pha|xăng-uých/i,
    hint: 'No sound spelling with hyphens: fully Vietnamese word, Vietnamese meaning, or the original spelling'
  },
  {
    id: 'thu-viet-hoa',
    re: /[Tt]hứ (?:Hai|Ba|Tư|Năm|Sáu|Bảy)(?!\p{L})|(?<=[\p{Ll},:] )Chủ nhật|Chủ Nhật/u,
    hint: 'Days of the week in lowercase: "thứ hai", "chủ nhật"'
  },
  {
    id: 'thu-trong-tuan',
    re: /^thứ (?:hai|ba|tư|năm|sáu|bảy)$/i,
    hint: 'Alone it also reads as an ordinal: add "(trong tuần)" or "(thứ tự)"'
  },
  {
    id: 'em-dash',
    re: /—/,
    hint: 'Use ASCII hyphen " - " in non-Japanese copy (project typography rule)'
  }
];

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name.endsWith('.ts')) out.push(p);
  }
  return out;
}

function extractViStrings(text) {
  const hits = [];
  const re = /\bvi:\s*'((?:\\'|[^'])*)'/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    hits.push({ index: m.index, value: m[1].replace(/\\'/g, "'") });
  }
  const reDq = /\bvi:\s*"((?:\\"|[^"])*)"/g;
  while ((m = reDq.exec(text)) !== null) {
    hits.push({ index: m.index, value: m[1].replace(/\\"/g, '"') });
  }
  return hits;
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

const files = ROOTS.flatMap((root) => walk(root));
const findings = [];

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const strings = extractViStrings(text);
  for (const { index, value } of strings) {
    for (const rule of RULES) {
      rule.re.lastIndex = 0;
      if (rule.re.test(value)) {
        findings.push({
          file: path.relative(process.cwd(), file),
          line: lineOf(text, index),
          rule: rule.id,
          hint: rule.hint,
          vi: value
        });
      }
    }
  }
}

findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);

if (findings.length === 0) {
  console.log('No heuristic VI issues found.');
  process.exit(0);
}

console.log(`Found ${findings.length} issue(s):\n`);
for (const f of findings) {
  console.log(`${f.file}:${f.line} [${f.rule}] ${f.hint}`);
  console.log(`  ${f.vi}\n`);
}
process.exit(1);
