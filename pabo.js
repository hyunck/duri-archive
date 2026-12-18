/* 파보 뷰어: 쪽 이동 · 확대/축소 · 인쇄 */
(function () {
  var PAGES = window.PABO_PAGES || [];
  var total = PAGES.length;
  var cur = 1;
  var zoom = 1;

  var stage  = document.getElementById('pabo-stage');
  var sheet  = document.getElementById('pabo-sheet');
  var inp    = document.getElementById('pabo-page-input');
  var totEl  = document.getElementById('pabo-total');
  var bFirst = document.getElementById('pabo-first');
  var bPrev  = document.getElementById('pabo-prev');
  var bNext  = document.getElementById('pabo-next');
  var bLast  = document.getElementById('pabo-last');
  var ROWS   = [315, 330, 355, 330, 345, 375];

  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  function render() {
    var p = PAGES[cur - 1];
    if (!p) return;
    var html = '';
    if (p.mark)  html += '<div class="pabo-mark">' + esc(p.mark) + '</div>';
    if (p.folio) html += '<div class="pabo-folio">' + esc(p.folio) + '</div>';
    html += '<div class="pabo-frame"><div class="pabo-grid">';
    p.cells.forEach(function (cell) {
      html += '<div class="pabo-cell h-' + cell.h + '" style="grid-row:' + (cell.r + 1) + (cell.span ? ' / span ' + cell.span : '') + '">';
      cell.c.forEach(function (col) {
        html += '<div class="pabo-col ' + col[0] + '">' + esc(col[1]) + '</div>';
      });
      html += '</div>';
    });
    html += '</div>';
    var sum = ROWS.reduce(function (a, b) { return a + b; }, 0), acc = 0;
    for (var i = 0; i < ROWS.length - 1; i++) {
      acc += ROWS[i];
      html += '<div class="pabo-hr" style="top:' + (acc / sum * 100).toFixed(3) + '%"></div>';
    }
    html += '</div>';
    sheet.innerHTML = html;
    sheet.setAttribute('aria-label', '경주김씨파보 ' + cur + '쪽');

    inp.value = cur;
    totEl.textContent = total;
    bFirst.disabled = bPrev.disabled = cur <= 1;
    bNext.disabled = bLast.disabled = cur >= total;
    try { history.replaceState(null, '', '#' + cur); } catch (e) {}
  }

  function go(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) { inp.value = cur; return; }
    n = Math.max(1, Math.min(total, n));
    cur = n;
    render();
  }

  function applyZoom() {
    var base = Math.min(stage.clientWidth - 24, 980);
    sheet.style.setProperty('--pw', Math.max(280, Math.round(base * zoom)) + 'px');
  }

  bFirst.addEventListener('click', function () { go(1); });
  bPrev .addEventListener('click', function () { go(cur - 1); });
  bNext .addEventListener('click', function () { go(cur + 1); });
  bLast .addEventListener('click', function () { go(total); });
  document.getElementById('pabo-go').addEventListener('click', function () { go(inp.value); });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(inp.value); });
  document.getElementById('pabo-zin').addEventListener('click', function () { zoom = Math.min(2.4, +(zoom + 0.2).toFixed(2)); applyZoom(); });
  document.getElementById('pabo-zout').addEventListener('click', function () { zoom = Math.max(0.5, +(zoom - 0.2).toFixed(2)); applyZoom(); });
  document.getElementById('pabo-print').addEventListener('click', function () { window.print(); });

  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft')  go(cur - 1);
    if (e.key === 'ArrowRight') go(cur + 1);
  });
  window.addEventListener('resize', applyZoom);

  var h = parseInt((location.hash || '').replace('#', ''), 10);
  if (!isNaN(h) && h >= 1 && h <= total) cur = h;
  applyZoom();
  render();
})();
