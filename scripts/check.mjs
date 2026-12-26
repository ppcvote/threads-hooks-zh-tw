// 檢查 HOOKS.md 與 hooks.json 一致，並掃全部文件的用字規則。
// 用法：node scripts/check.mjs （有問題時結束碼 1）
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'hooks.json'), 'utf8'));
const md = readFileSync(join(root, 'HOOKS.md'), 'utf8');
const errors = [];
const fail = (m) => errors.push(m);

// 1. 結構
if (data.hooks.length !== data.count) fail(`hooks.json 有 ${data.hooks.length} 種，count 寫 ${data.count}`);
const ids = data.hooks.map((h) => h.id);
if (new Set(ids).size !== ids.length) fail('hooks.json 編號重複');
const adapted = data.hooks.filter((h) => h.source.project === 'instagram-agent-skill');
const srcIds = adapted.map((h) => h.source.id).sort((a, b) => a - b);
if (srcIds.join() !== Array.from({ length: 26 }, (_, i) => i + 1).join()) fail('改寫自原專案的不是剛好 1 到 26 各一種');
for (const h of data.hooks) {
  if (!['建議', '小心用', '不建議'].includes(h.status)) fail(`${h.id} 狀態不對：${h.status}`);
  if (h.status === '不建議') {
    if (h.formula || h.examples.length) fail(`${h.id} 標不建議卻有公式或例句`);
    if (!h.reason || !h.original_template) fail(`${h.id} 不建議但沒寫原因或原公式`);
  } else {
    if (!h.formula || !h.when || !h.trap) fail(`${h.id} 缺公式、情境或地雷`);
    if (h.examples.length !== 3) fail(`${h.id} 例句不是三句`);
    const personas = h.examples.map((e) => e.persona).join();
    if (personas !== data.personas.join()) fail(`${h.id} 例句身分不是 ${data.personas.join('、')}`);
  }
  for (const r of h.related) if (!ids.includes(r)) fail(`${h.id} 的相近公式 ${r} 不存在`);
}

// 2. 從 HOOKS.md 獨立解析每一種，逐欄比對 hooks.json
const blocks = md.split(/^## (?=\S+\. )/m).slice(1);
const parsed = new Map();
for (const b of blocks) {
  const m = b.match(/^(\S+)\. (.+?)（(.+?)）\n/);
  if (!m) continue;
  const field = (label) => {
    const r = b.match(new RegExp(`^${label}：(.*)$`, 'm'));
    return r ? r[1] : null;
  };
  const examples = [...b.matchAll(/^- (.+?)：(.*)$/gm)].map((x) => ({ persona: x[1], text: x[2] }));
  const notes = [...b.matchAll(/^注意：(.*)$/gm)].map((x) => x[1]);
  const rel = field('相近的公式');
  parsed.set(m[1], {
    name: m[2], en: m[3], status: field('狀態'), formula: field('公式'), when: field('適用情境'),
    trap: field('最常見的地雷'), reason: field('不建議的原因'), original: field('英文原公式（供參考）'),
    examples, notes, related: rel ? rel.split('、') : [],
  });
}
if (parsed.size !== data.hooks.length) fail(`HOOKS.md 解析到 ${parsed.size} 種，hooks.json 有 ${data.hooks.length} 種`);
for (const h of data.hooks) {
  const p = parsed.get(h.id);
  if (!p) { fail(`HOOKS.md 少了 ${h.id}`); continue; }
  const eq = (a, b, what) => { if ((a ?? null) !== (b ?? null)) fail(`${h.id} ${what} 不一致\n  md:   ${a}\n  json: ${b}`); };
  eq(p.name, h.name, '名稱');
  eq(p.en, h.source.name || '台灣原生', '原專案名稱');
  eq(p.status, h.status, '狀態');
  eq(p.formula, h.formula, '公式');
  eq(p.when, h.when, '適用情境');
  eq(p.trap, h.trap, '地雷');
  eq(p.reason, h.reason, '不建議原因');
  eq(p.original, h.original_template, '英文原公式');
  eq(JSON.stringify(p.examples), JSON.stringify(h.examples), '例句');
  eq(JSON.stringify(p.notes), JSON.stringify(h.notes), '注意事項');
  eq(JSON.stringify(p.related), JSON.stringify(h.related), '相近公式');
}
const per = (md.match(new RegExp(data.numbers_note.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
const withEx = data.hooks.filter((h) => h.examples.length).length;
if (per < withEx) fail(`數字示範提醒只出現 ${per} 次，有例句的有 ${withEx} 種`);

// 3. 用字規則：掃 repo 裡所有 md 與 json
const banned = [
  ['您', '用你不用您'], ['——', '破折號'], ['—', '破折號'], ['；', '分號'],
  ['接案', '公司用字'], ['外包', '公司用字'], ['顧問', '公司用字'], ['代工', '公司用字'],
  ['保證漲粉', '效果承諾'], ['保證有效', '效果承諾'], ['保證成交', '效果承諾'], ['包你', '效果承諾'],
  ['視頻', '大陸用語'], ['質量', '大陸用語'], ['信息', '大陸用語'], ['用戶', '大陸用語'], ['博主', '大陸用語'],
  ['出險', '大陸用語'], ['大概率', '大陸用語'], ['點贊', '大陸用語'], ['首付', '大陸用語'],
];
// 常見簡體字（繁中不會出現）
const simplified = '这们说为时会还进过对没发经开关么样问题学习实现应该与现战机网页电话项单买卖读写给钱价车东亲边见观计记让认识设试语请谈论变场头图团块备复够';
const pathRe = /[A-Za-z]:[\\/](Users|wt|keep)|\/home\/|\\\\wsl/;
// 允許出現的地方：本檔的規則清單本身、LICENSE（英文原文）、詞庫裡被列為「不要用」的詞
const allow = { 'AI-TONE-WORDS.md': ['用戶', '質量', '信息', '視頻'] };
const files = readdirSync(root).filter((f) => /\.(md|json)$/.test(f));
for (const f of files) {
  const text = readFileSync(join(root, f), 'utf8');
  for (const [w, why] of banned) {
    if ((allow[f] || []).includes(w)) continue;
    if (text.includes(w)) fail(`${f} 出現「${w}」（${why}）`);
  }
  for (const ch of simplified) if (text.includes(ch)) fail(`${f} 出現簡體字「${ch}」`);
  if (pathRe.test(text)) fail(`${f} 出現本機路徑`);
}

if (errors.length) {
  console.log(`檢查失敗 ${errors.length} 項`);
  for (const e of errors) console.log('- ' + e);
  process.exit(1);
}
console.log(`檢查通過：${data.hooks.length} 種（改寫 ${adapted.length}、原生 ${data.hooks.length - adapted.length}），HOOKS.md 與 hooks.json 逐欄一致，掃過 ${files.length} 個檔。`);
