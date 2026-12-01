// 入口頁：讀這台裝置上兩邊的 localStorage，顯示「上次做到哪裡」
import { describe as d } from './portal-status.js';
const st = d(localStorage);
document.getElementById('stuStatus').textContent = st.student;
document.getElementById('tchStatus').textContent = st.teacher;
