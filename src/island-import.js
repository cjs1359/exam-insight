// 把學生貼來的成績代碼變成 exam-insight 的段考資料
import { findCodes } from './score-code.js';
import { normalize } from './analysis.js';

export function buildFromCodes(text, bank, prev) {
  const { codes, bad } = findCodes(text);
  if (!codes.length) throw new Error(bad.length ? `${bad.length} 個代碼的檢查碼不對，可能抄錯了` : '沒有找到成績代碼（格式像 GW1-3-12-1101…-K7）');
  const rounds = [...new Set(codes.map(c => c.round))];
  if (rounds.length > 1) throw new Error(`代碼來自不同回（第 ${rounds.sort((a, b) => a - b).join('、')} 回），請一次只貼同一回的代碼`);
  const r = bank.find(x => x.id === rounds[0]);
  if (!r) throw new Error(`題庫裡沒有第 ${rounds[0]} 回`);
  const source = `island:${r.id}`, same = prev && prev.source === source;
  const results = same ? structuredClone(prev.results) : {};
  const wrongLen = [];
  for (const c of codes) {
    if (c.marks.length !== r.questions.length) { wrongLen.push(c.raw); continue; }
    const m = {};
    r.questions.forEach((q, i) => { const v = c.marks[i]; if (v === '1') m[q.n] = 1; else if (v === '0') m[q.n] = 0; });
    results[c.seat] = m;
  }
  const data = normalize({ title: r.title, questions: r.questions.map(q => ({ id: q.n, q: q.q, answer: q.a, explain: q.e, code: q.u, type: '選擇', options: q.o })), results });
  data.source = source;
  return { data, added: codes.length - wrongLen.length, merged: same, bad: [...bad, ...wrongLen] };
}
