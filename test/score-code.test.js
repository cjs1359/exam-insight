import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { encodeScore, findCodes } from '../src/score-code.js';
import { buildFromCodes } from '../src/island-import.js';
import { extractBank } from '../scripts/island-bank.mjs';
import { analyze } from '../src/analysis.js';
import bank from '../src/island-bank.json';

const html = readFileSync(new URL('../public/island/index.html', import.meta.url), 'utf8');
const marks = (s, n = 32) => s.padEnd(n, '.');

describe('成績代碼', () => {
  it('遊戲產生的代碼和 exam-insight 一致', () => {
    const scoreCode = new Function('return ' + html.match(/^function scoreCode\(.*$/m)[0])();
    for (const [r, s, m] of [[1, '1', marks('10')], [22, '35', '1'.repeat(32)], [7, '120', marks('')]]) expect(scoreCode(r, s, m)).toBe(encodeScore(r, s, m));
  });
  it('找得到夾在文字裡的代碼，抄錯的會被挑出來', () => {
    const a = encodeScore(3, '12', marks('110')), b = encodeScore(3, '5', marks('0'));
    const broken = a.replace('-110', '-111');
    const { codes, bad } = findCodes(`12號 王小明 ${a}\n${b.toLowerCase()}\n${broken}`);
    expect(codes.map(c => c.seat)).toEqual(['12', '5']);
    expect(bad).toEqual([broken]);
  });
});

describe('匯入成績代碼', () => {
  it('題庫和遊戲裡的題目同步（改了遊戲題目請執行 node scripts/island-bank.mjs）', () => {
    expect(extractBank(html)).toEqual(bank);
    expect(bank.length).toBe(22);
  });
  it('帶入題目與學習內容，並算出錯誤率', () => {
    const text = [encodeScore(2, '1', marks('10')), encodeScore(2, '2', marks('00'))].join('\n');
    const { data, added } = buildFromCodes(text, bank, null);
    expect(added).toBe(2);
    expect(data.title).toMatch(/第2回 宜蘭縣/);
    expect(data.questions).toHaveLength(32);
    expect(data.questions[0].code).toBe(bank[1].questions[0].u);
    expect(data.results).toEqual({ 1: { 1: 1, 2: 0 }, 2: { 1: 0, 2: 0 } });
    const a = analyze(data);
    expect(a.questions[0].err).toBe(0.5);
    expect(a.questions[1].err).toBe(1);
    expect(a.questions[2].err).toBe(null);
  });
  it('同一回分批貼會合併；不同回會換新資料；混在一起會報錯', () => {
    const first = buildFromCodes(encodeScore(4, '1', marks('1')), bank, null).data;
    const more = buildFromCodes(encodeScore(4, '2', marks('0')), bank, first);
    expect(more.merged).toBe(true);
    expect(Object.keys(more.data.results)).toEqual(['1', '2']);
    const other = buildFromCodes(encodeScore(5, '3', marks('1')), bank, more.data);
    expect(other.merged).toBe(false);
    expect(Object.keys(other.data.results)).toEqual(['3']);
    expect(() => buildFromCodes(encodeScore(4, '1', marks('1')) + ' ' + encodeScore(5, '1', marks('1')), bank, null)).toThrow(/不同回/);
    expect(() => buildFromCodes('隨便打的字', bank, null)).toThrow(/沒有找到/);
  });
});
