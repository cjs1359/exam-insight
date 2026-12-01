import { describe, it, expect } from 'vitest';
import { boostPayload, boostURL } from '../src/boost.js';
import { decodePayload, parseInput } from '../src/analysis.js';
import { buildFromCodes } from '../src/island-import.js';
import { encodeScore } from '../src/score-code.js';
import bank from '../src/island-bank.json';

const r3 = bank[2];
describe('補強島', () => {
  it('遊戲成績：依錯最多的學習內容分組，先放自己的錯題再補同代碼題目', () => {
    const marks = r3.questions.map((q, i) => (i < 10 ? '0' : '1')).join('');
    const { data } = buildFromCodes(encodeScore(3, '7', marks), bank, null);
    const p = boostPayload(data, '7', bank);
    expect(p.s).toBe('7');
    expect(p.g.length).toBeLessThanOrEqual(3);
    const wrongCodes = r3.questions.slice(0, 10).map(q => q.u);
    const count = c => wrongCodes.filter(x => x === c).length;
    for (let i = 1; i < p.g.length; i++) expect(count(p.g[i - 1].c)).toBeGreaterThanOrEqual(count(p.g[i].c));
    for (const g of p.g) {
      expect(g.i.slice(0, g.w).every(([r, n]) => r === 3 && n <= 10)).toBe(true);
      for (const [r, n] of g.i) expect(bank[r - 1].questions.find(q => q.n === n).u).toBe(g.c);
      expect(new Set(g.i.map(x => x.join('-'))).size).toBe(g.i.length);
      expect(g.i.length).toBeLessThanOrEqual(10);
    }
  });
  it('同一位學生每次產生的連結一樣；全對的學生沒有補強島', () => {
    const { data } = buildFromCodes([encodeScore(3, '1', '0'.repeat(32)), encodeScore(3, '2', '1'.repeat(32))].join(' '), bank, null);
    expect(boostPayload(data, '1', bank)).toEqual(boostPayload(data, '1', bank));
    expect(boostPayload(data, '2', bank)).toBe(null);
  });
  it('AI 匯入的考卷：把選擇題原文放進連結，非選擇題略過', () => {
    const d = parseInput('題號,題目,正確答案,詳解,學習內容,題型,選項,座號5\n1,讀音題,B,解,Ab-Ⅳ-1,選擇,A. 甲|B. 乙|C. 丙|D. 丁,0\n2,填充題,天,解,Ab-Ⅳ-1,填充,,0\n3,沒代碼,A,解,,選擇,甲|乙,0');
    const p = boostPayload(d, '5', bank);
    expect(p.g[0]).toMatchObject({ c: 'Ab-Ⅳ-1', w: 1 });
    expect(p.g[0].i[0]).toEqual({ q: '讀音題', o: ['甲', '乙', '丙', '丁'], a: 'B', e: '解', u: 'Ab-Ⅳ-1' });
    expect(p.g[0].i.length).toBe(6);
    expect(p.g[1]).toMatchObject({ l: '其他錯題', w: 1 });
    const url = boostURL('https://x.github.io/exam-insight/', p);
    expect(url.startsWith('https://x.github.io/exam-insight/island/#boost=')).toBe(true);
    expect(decodePayload(url.split('#boost=')[1])).toEqual(JSON.parse(JSON.stringify(p)));
  });
});
