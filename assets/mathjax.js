// 全站共享 MathJax 設置
// 換版本 / 換 CDN / 轉本地 KaTeX —— 淨係改呢個檔就得
window.MathJax = {
  tex: {
    inlineMath:  [['$', '$'], ['\\(', '\\)']],
    displayMath: [['$$', '$$'], ['\\[', '\\]']],
    processEscapes: true
  }
};

(function () {
  var s = document.createElement('script');
  // ↓↓↓ 想改 MathJax 來源（CDN / 本地 / 版本），淨係改呢一行 ↓↓↓
  s.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js';
  s.async = true;
  document.head.appendChild(s);
})();
