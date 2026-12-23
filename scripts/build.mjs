// 由 hooks.json 產生 HOOKS.md。改公式時只改 hooks.json，再跑 node scripts/build.mjs。
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'hooks.json'), 'utf8'));

export function renderHook(h) {
  const out = [];
  const en = h.source.name ? `（${h.source.name}）` : '（台灣原生）';
  out.push(`## ${h.id}. ${h.name}${en}`, '');
  out.push(`狀態：${h.status}`, '');
  if (h.source.project === 'instagram-agent-skill') {
    out.push(`改寫自：instagram-agent-skill 第 ${h.source.id} 種 ${h.source.name}`, '');
  } else {
    out.push('來源：本專案新增', '');
  }
  if (h.status === '不建議') {
    out.push(`不建議的原因：${h.reason}`, '');
    out.push(`英文原公式（供參考）：${h.original_template}`, '');
    return out.join('\n');
  }
  out.push(`公式：${h.formula}`, '');
  out.push(`適用情境：${h.when}`, '');
  out.push(`最常見的地雷：${h.trap}`, '');
  for (const n of h.notes) out.push(`注意：${n}`, '');
  out.push(`例句（${data.numbers_note}）：`, '');
  for (const e of h.examples) out.push(`- ${e.persona}：${e.text}`);
  out.push('');
  if (h.related.length) out.push(`相近的公式：${h.related.join('、')}`, '');
  return out.join('\n');
}

export function renderToc() {
  const rows = ['| 編號 | 名稱 | 狀態 | 來源 |', '|---|---|---|---|'];
  for (const h of data.hooks) {
    const src = h.source.name ? `原專案第 ${h.source.id} 種 ${h.source.name}` : '本專案新增';
    rows.push(`| ${h.id} | ${h.name} | ${h.status} | ${src} |`);
  }
  return rows.join('\n');
}

export function renderAll() {
  const lines = [];
  lines.push(`# Threads 開場公式 ${data.count} 種（台灣繁中版）`, '');
  lines.push('這份檔案由 hooks.json 產生，兩份內容一樣。人看這份，程式和 AI 讀 hooks.json。', '');
  lines.push(data.numbers_note, '');
  lines.push('狀態：' + Object.entries(data.status_legend).map(([k, v]) => `${k}＝${v}`).join(' '), '');
  lines.push('## 寫第一行的四條規則', '');
  data.rules.forEach((r, i) => lines.push(`${i + 1}. ${r}`));
  lines.push('');
  const adapted = data.hooks.filter((h) => h.source.project === 'instagram-agent-skill');
  const native = data.hooks.filter((h) => h.source.project !== 'instagram-agent-skill');
  lines.push(`# 一、改寫自 instagram-agent-skill 的 ${adapted.length} 種`, '');
  lines.push(data.numbers_note, '');
  for (const h of adapted) lines.push(renderHook(h));
  lines.push(`# 二、台灣原生的 ${native.length} 種`, '');
  lines.push(data.numbers_note, '');
  for (const h of native) lines.push(renderHook(h));
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeFileSync(join(root, 'HOOKS.md'), renderAll(), 'utf8');
  const readme = readFileSync(join(root, 'README.md'), 'utf8');
  writeFileSync(join(root, 'README.md'), readme.replace(/<!-- TOC:START -->[\s\S]*<!-- TOC:END -->/, `<!-- TOC:START -->\n${renderToc()}\n<!-- TOC:END -->`), 'utf8');
  console.log('wrote HOOKS.md, README.md 目錄');
}
