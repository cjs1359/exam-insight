// 入口頁顯示的進度摘要（純函式，方便測試）
const read = (ls, k) => { try { return JSON.parse(ls.getItem(k) || 'null'); } catch { return null; } };
export function describe(ls) {
  let student = '', teacher = '';
  const g = read(ls, 'guowen-isles-v1');
  if (g && g.r) {
    const rounds = Object.entries(g.r).filter(([id]) => +id <= 22);
    const started = rounds.filter(([, r]) => r && r.q && Object.keys(r.q).length).length;
    const done = rounds.filter(([, r]) => r && r.doneSeen).length;
    const boost = Object.keys(g.r).some(id => +id > 22 && g.r[id] && Object.keys(g.r[id].q || {}).length);
    if (started || boost) student = '這台裝置：' + [started ? `已完工 ${done} / 22 座島` : '', boost ? '有補強島進行中' : ''].filter(Boolean).join('・');
  }
  const t = read(ls, 'examInsight.v1');
  if (t && t.data && t.data.questions && t.data.questions.length) teacher = `這台裝置有資料：${t.data.title || '未命名段考'}（${t.data.questions.length} 題、${Object.keys(t.data.results || {}).length} 位座號）`;
  return { student, teacher };
}
