// 從海島遊戲 HTML 抽出每回題目，產生 exam-insight 匯入成績代碼時用的題庫。
// 用法：node scripts/island-bank.mjs   （會寫入 src/island-bank.json）
import { readFileSync, writeFileSync } from 'fs';

const plain = s => String(s ?? '').replace(/=([^=]+)=/g, '$1').replace(/~([^~]+)~/g, '$1').replace(/_([^_]+)_/g, '$1');
const optText = (q, o, i) => q.pics ? (q.alts ? q.alts[i] : '（圖片選項）') : Array.isArray(o) ? `${o[0]}＋${o[1]}→${o[2]}` : plain(o);

export function extractBank(html) {
  const meta = new Function('return ' + html.match(/^const ROUNDS=(\[[\s\S]*?^\])\.map/m)[1])();
  const rounds = [];
  for (const m of html.matchAll(/^const R(\d+)Q=(\[[\s\S]*?^\]);/gm)) {
    const id = +m[1], Q = new Function('return ' + m[2])(), r = meta[id - 1];
    rounds.push({ id, title: `海島遊戲 第${id}回 ${r[4]}・${r[5]}`, questions: Q.map(q => ({ n: q.n, u: q.u, q: plain(q.q), a: q.a, e: plain(q.e), o: q.o.map((o, i) => `${'ABCD'[i]}. ${optText(q, o, i)}`) })) });
  }
  return rounds.sort((a, b) => a.id - b.id);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const html = readFileSync(new URL('../public/island/index.html', import.meta.url), 'utf8');
  const bank = extractBank(html);
  writeFileSync(new URL('../src/island-bank.json', import.meta.url), JSON.stringify(bank) + '\n');
  console.log(`寫入 ${bank.length} 回、${bank.reduce((s, r) => s + r.questions.length, 0)} 題`);
}
