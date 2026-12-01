// 海島遊戲「成績代碼」：GW1-回-座號-每題對錯-檢查碼
// 每題對錯：1＝第一次就答對、0＝第一次答錯、.＝還沒作答。
// 遊戲 public/island/index.html 裡的 scoreCode() 必須產生一樣的代碼（有測試檢查）。
export const PREFIX = 'GW1';
export function checksum(body) { let h = 7; for (const c of body) h = (h * 31 + c.charCodeAt(0)) % 1296; return h.toString(36).toUpperCase().padStart(2, '0'); }
export function encodeScore(round, seat, marks) { const body = `${PREFIX}-${round}-${seat}-${marks}`; return body + '-' + checksum(body); }

// 從一段文字中找出所有成績代碼（可以一行一個，也可以混在其他文字裡）
export function findCodes(text) {
  const codes = [], bad = [];
  for (const m of String(text || '').matchAll(/GW1-(\d{1,2})-(\d{1,3})-([01.]{1,64})-([0-9A-Za-z]{2})/gi)) {
    const body = `${PREFIX}-${m[1]}-${m[2]}-${m[3]}`;
    if (checksum(body) !== m[4].toUpperCase()) { bad.push(m[0]); continue; }
    codes.push({ round: +m[1], seat: String(+m[2]), marks: m[3], raw: m[0] });
  }
  return { codes, bad };
}
