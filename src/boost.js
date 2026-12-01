// 第三階段：依每位學生的錯題產生專屬「補強島」連結
// 挑出錯最多的 3 個 108 課綱學習內容，每個學習內容一隻怪物：
// 先放學生自己的錯題，再從海島遊戲題庫補上同一個學習內容的題目。
import { labelOf } from './curriculum.js';
import { encodePayload } from './analysis.js';

const stripLetter = s => String(s).replace(/^\s*\(?[A-Da-d][.)．、）]\s*/, '');
// 簡單的固定亂數，讓同一位學生每次產生的題目都一樣
function seeded(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }

export function boostPayload(data, seat, bank, { top = 3, per = 6, max = 10 } = {}) {
  const res = data.results[seat] || {};
  const wrong = data.questions.filter(q => res[q.id] === 0);
  if (!wrong.length) return null;
  const rid = /^island:(\d+)$/.test(data.source || '') ? +data.source.split(':')[1] : null;
  const playable = q => rid || (/^[A-D]$/.test(q.answer) && q.options.length >= 2 && q.options.length <= 4);
  const byCode = new Map();
  for (const q of wrong) { if (!playable(q)) continue; const k = q.code || ''; if (!byCode.has(k)) byCode.set(k, []); byCode.get(k).push(q); }
  const order = [...byCode.keys()].sort((a, b) => (!a) - (!b) || byCode.get(b).length - byCode.get(a).length);
  const g = [];
  for (const code of order.slice(0, top)) {
    const own = byCode.get(code).slice(0, max);
    const items = own.map(q => rid ? [rid, +q.id] : { q: q.q, o: q.options.map(stripLetter), a: q.answer, e: q.explain, u: q.code || undefined });
    const used = new Set(rid ? own.map(q => `${rid}-${q.id}`) : []);
    if (code) {
      const pool = bank.flatMap(r => r.questions.filter(q => q.u === code && !used.has(`${r.id}-${q.n}`)).map(q => [r.id, q.n]));
      const rnd = seeded(`${seat}|${code}|${data.title || ''}`);
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      const want = Math.min(max, Math.max(per, own.length + 2));
      items.push(...pool.slice(0, Math.max(0, want - items.length)));
    }
    g.push({ c: code || undefined, l: code ? labelOf(code) : '其他錯題', w: own.length, i: items });
  }
  return g.length ? { v: 1, t: data.title || '', s: String(seat), g } : null;
}

export const boostURL = (base, p) => new URL('island/', base).href.split('#')[0] + '#boost=' + encodePayload(p);
