// 十二年國教（108 課綱）國語文 第四學習階段（國中）學習內容
// 會考分析（exam-insight）與國文海島遊戲共用這一份分類，題目的「學習內容」欄位填代碼即可對應。
// 每項：code 代碼、cat 類別、short 簡稱（顯示用）、text 課綱原文
export const CATEGORIES = {
  Ab: '字詞', Ac: '句段', Ad: '篇章',
  Ba: '記敘文本', Bb: '抒情文本', Bc: '說明文本', Bd: '議論文本', Be: '應用文本',
  Ca: '物質文化', Cb: '社群文化', Cc: '精神文化',
};

export const CURRICULUM = [
  { code: 'Ab-Ⅳ-1', short: '字形字音字義', text: '4,000個常用字的字形、字音和字義。' },
  { code: 'Ab-Ⅳ-2', short: '常用字的使用', text: '3,500個常用字的使用。' },
  { code: 'Ab-Ⅳ-3', short: '造字原則', text: '基本的造字原則：象形、指事、會意、形聲。' },
  { code: 'Ab-Ⅳ-4', short: '語詞的認念', text: '6,500個常用語詞的認念。' },
  { code: 'Ab-Ⅳ-5', short: '語詞的使用', text: '5,000個常用語詞的使用。' },
  { code: 'Ab-Ⅳ-6', short: '文言詞義與語詞結構', text: '常用文言文的詞義及語詞結構。' },
  { code: 'Ab-Ⅳ-7', short: '文言字詞虛字古今義', text: '常用文言文的字詞、虛字、古今義變。' },
  { code: 'Ab-Ⅳ-8', short: '書法與碑帖欣賞', text: '各體書法與名家碑帖欣賞。' },
  { code: 'Ac-Ⅳ-1', short: '標點符號', text: '標點符號在文本中的不同效果。' },
  { code: 'Ac-Ⅳ-2', short: '句型', text: '敘事、有無、判斷、表態等句型。' },
  { code: 'Ac-Ⅳ-3', short: '文句邏輯與意義', text: '文句表達的邏輯與意義。' },
  { code: 'Ad-Ⅳ-1', short: '篇章主旨結構', text: '篇章的主旨、結構、寓意與分析。' },
  { code: 'Ad-Ⅳ-2', short: '現代文學', text: '新詩、現代散文、現代小說、劇本。' },
  { code: 'Ad-Ⅳ-3', short: '韻文', text: '韻文：如古體詩、樂府詩、近體詩、詞、曲等。' },
  { code: 'Ad-Ⅳ-4', short: '非韻文', text: '非韻文：如古文、古典小說、語錄體、寓言等。' },
  { code: 'Ba-Ⅳ-1', short: '敘述手法', text: '順敘、倒敘、插敘與補敘法。' },
  { code: 'Ba-Ⅳ-2', short: '描寫的作用', text: '各種描寫的作用及呈現的效果。' },
  { code: 'Bb-Ⅳ-1', short: '自我與人際感受', text: '自我及人際交流的感受。' },
  { code: 'Bb-Ⅳ-2', short: '家國社群情感', text: '對社會群體與家國民族情感的體會。' },
  { code: 'Bb-Ⅳ-3', short: '物與生命感悟', text: '對物或自然以及生命的感悟。' },
  { code: 'Bb-Ⅳ-4', short: '直接抒情', text: '直接抒情。' },
  { code: 'Bb-Ⅳ-5', short: '間接抒情', text: '藉由敘述事件與描寫景物間接抒情。' },
  { code: 'Bc-Ⅳ-1', short: '邏輯客觀的說明', text: '具邏輯、客觀、理性的說明，如科學知識、產品、環境、制度等說明。' },
  { code: 'Bc-Ⅳ-2', short: '說明寫作手法', text: '描述、列舉、因果、問題解決、比較、分類、定義等寫作手法。' },
  { code: 'Bc-Ⅳ-3', short: '圖表數據輔助', text: '數據、圖表、圖片、工具列等輔助說明。' },
  { code: 'Bd-Ⅳ-1', short: '論據', text: '以事實、理論為論據，達到說服、建構、批判等目的。' },
  { code: 'Bd-Ⅳ-2', short: '論證方式', text: '論證方式如比較、比喻等。' },
  { code: 'Be-Ⅳ-1', short: '生活應用文', text: '在生活應用方面，以自傳、簡報、新聞稿等格式與寫作方法為主。' },
  { code: 'Be-Ⅳ-2', short: '書信便條對聯', text: '在人際溝通方面，以書信、便條、對聯等之慣用語彙與書寫格式為主。' },
  { code: 'Be-Ⅳ-3', short: '學習應用文', text: '在學習應用方面，以簡報、讀書報告、演講稿、劇本等格式與寫作方法為主。' },
  { code: 'Ca-Ⅳ-1', short: '物質文化內涵', text: '各類文本中的飲食、服飾、建築形式、交通工具、名勝古蹟及休閒娛樂等文化內涵。' },
  { code: 'Ca-Ⅳ-2', short: '科技與環境', text: '各類文本中表現科技文明演進、生存環境發展的文化內涵。' },
  { code: 'Cb-Ⅳ-1', short: '倫理風俗制度', text: '各類文本中的親屬關係、道德倫理、儀式風俗、典章制度等文化內涵。' },
  { code: 'Cb-Ⅳ-2', short: '個人與社群關係', text: '各類文本中所反映的個人與家庭、鄉里、國族及其他社群的關係。' },
  { code: 'Cc-Ⅳ-1', short: '藝術信仰思想', text: '各類文本中的藝術、信仰、思想等文化內涵。' },
].map(c => ({ ...c, cat: c.code.slice(0, 2) }));

const BY_CODE = Object.fromEntries(CURRICULUM.map(c => [c.code, c]));

// 接受 Ab-Ⅳ-1、Ab-IV-1、ab-4-1、Ab Ⅳ 1、「Ab-Ⅳ-1 字形字音字義」等寫法，回傳標準代碼或 null
export function parseCode(s) {
  const m = String(s ?? '').normalize('NFKC').match(/\b([A-Ca-c][a-eA-E])\s*[-－‐–]?\s*(Ⅳ|IV|iv|4)\s*[-－‐–]?\s*(\d)\b/);
  if (!m) return null;
  const code = m[1][0].toUpperCase() + m[1][1].toLowerCase() + '-Ⅳ-' + m[3];
  return BY_CODE[code] ? code : null;
}
export const lookup = code => BY_CODE[code] || null;
// 顯示用標籤：「Ab-Ⅳ-1 字形字音字義」
export const labelOf = code => { const c = BY_CODE[code]; return c ? `${c.code} ${c.short}` : code; };
// 類別標籤：「Ab 字詞」
export const catLabelOf = code => { const k = String(code).slice(0, 2); return CATEGORIES[k] ? `${k} ${CATEGORIES[k]}` : '未分類'; };

// 把任意「學習內容」文字正規化：認得課綱代碼就回傳 { unit: 標準標籤, code }，否則保留原文字
export function normalizeUnit(s) {
  const code = parseCode(s);
  if (code) return { unit: labelOf(code), code };
  const t = String(s ?? '').trim();
  return { unit: t || '未分類', code: null };
}

// 給 AI 提示詞用的代碼清單
export const promptList = () => CURRICULUM.map(c => `${c.code} ${c.short}`).join('、');
