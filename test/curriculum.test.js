import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { CURRICULUM, parseCode, normalizeUnit, labelOf, catLabelOf } from '../src/curriculum.js';
import { parseInput, analyze } from '../src/analysis.js';

describe('108 課綱學習內容', () => {
  it('代碼不重複', () => { expect(new Set(CURRICULUM.map(c => c.code)).size).toBe(CURRICULUM.length); });
  it('認得各種寫法', () => {
    for (const s of ['Ab-Ⅳ-1', 'Ab-IV-1', 'ab-4-1', 'AB Ⅳ 1', 'Ab-Ⅳ-1 字形字音字義', '學習內容：Ab-IV-1']) expect(parseCode(s)).toBe('Ab-Ⅳ-1');
    expect(parseCode('Zz-Ⅳ-1')).toBe(null); expect(parseCode('Ab-Ⅳ-9')).toBe(null); expect(parseCode('聲調')).toBe(null);
  });
  it('正規化：代碼轉標籤，其他文字保留', () => {
    expect(normalizeUnit('Ac-IV-3')).toEqual({ unit: 'Ac-Ⅳ-3 文句邏輯與意義', code: 'Ac-Ⅳ-3' });
    expect(normalizeUnit('聲調')).toEqual({ unit: '聲調', code: null });
    expect(normalizeUnit('')).toEqual({ unit: '未分類', code: null });
    expect(labelOf('Ad-Ⅳ-4')).toBe('Ad-Ⅳ-4 非韻文'); expect(catLabelOf('Ad-Ⅳ-4')).toBe('Ad 篇章');
  });
  it('分析會依代碼彙整單元與類別', () => {
    const d = parseInput('題號,學習內容,座號1,座號2\n1,Ab-IV-1,0,0\n2,Ab-Ⅳ-1 字形字音字義,1,0\n3,Ac-Ⅳ-3,1,1');
    const a = analyze(d);
    expect(a.units[0]).toMatchObject({ unit: 'Ab-Ⅳ-1 字形字音字義', qids: ['1', '2'] });
    expect(a.cats.map(c => c.cat)).toEqual(['Ab 字詞', 'Ac 句段']);
  });
});

describe('海島遊戲題目', () => {
  const html = readFileSync(new URL('../public/island/index.html', import.meta.url), 'utf8');
  const qs = [...html.matchAll(/^\{n:(\d+),u:"([^"]+)"/gm)];
  it('704 題都有合法的學習內容代碼', () => {
    expect(qs.length).toBe(704);
    for (const m of qs) expect(parseCode(m[2]), `第 ${m[1]} 題 ${m[2]}`).toBe(m[2]);
  });
  it('遊戲內嵌的代碼表與 curriculum.js 一致', () => {
    const units = JSON.parse(html.match(/^const UNITS=(\{.*\});$/m)[1]);
    expect(units).toEqual(Object.fromEntries(CURRICULUM.map(c => [c.code, c.short])));
  });
});
