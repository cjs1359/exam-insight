import { describe as t, it, expect } from 'vitest';
import { describe } from '../src/portal-status.js';
const ls = o => ({ getItem: k => (k in o ? JSON.stringify(o[k]) : null) });
t('入口頁進度摘要', () => {
  it('沒有資料就不顯示', () => { expect(describe(ls({}))).toEqual({ student: '', teacher: '' }); });
  it('顯示遊戲與分析頁的進度', () => {
    const s = describe(ls({ 'guowen-isles-v1': { r: { 1: { q: { 1: {} }, doneSeen: true }, 2: { q: { 3: {} } }, 3: { q: {} }, 1234: { q: { 1: {} } } } }, 'examInsight.v1': { data: { title: '第一次段考', questions: [{}, {}], results: { 1: {}, 2: {}, 3: {} } } } }));
    expect(s.student).toBe('這台裝置：已完工 1 / 22 座島・有補強島進行中');
    expect(s.teacher).toBe('這台裝置有資料：第一次段考（2 題、3 位座號）');
  });
  it('只有補強島也會顯示', () => { expect(describe(ls({ 'guowen-isles-v1': { r: { 5000: { q: { 1: {} } } } } })).student).toBe('這台裝置：有補強島進行中'); });
  it('壞掉的資料不會出錯', () => { expect(describe({ getItem: () => '{壞' })).toEqual({ student: '', teacher: '' }); });
});
