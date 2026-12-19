/* 파보 뷰어: 양면 펼침 · 쪽 이동 · 휠 확대/축소 · 드래그 이동 · 인쇄 */
(function () {
  var PAGES = window.PABO_PAGES || [];
  var total = PAGES.length;
  var spread = 0;                 // 화면 번호 (0부터). 좁은 화면은 한 면씩, 그 밖에는 펼침면. 왼쪽 쪽 = PAGES[spread*2], 오른쪽 쪽 = PAGES[spread*2+1]
  var SHEET_W = 900, SHEET_H = 900 * 2420 / 2340;
  var view = { k: 1, x: 0, y: 0 };

  var stage  = document.getElementById('pabo-stage');
  var world  = document.getElementById('pabo-world');
  var inp    = document.getElementById('pabo-page-input');
  var totEl  = document.getElementById('pabo-total');
  var bFirst = document.getElementById('pabo-first');
  var bPrev  = document.getElementById('pabo-prev');
  var bNext  = document.getElementById('pabo-next');
  var bLast  = document.getElementById('pabo-last');
  var sidePrev = document.getElementById('pabo-side-prev');
  var sideNext = document.getElementById('pabo-side-next');
  var ROWS   = [315, 330, 355, 330, 345, 375];
  // 첫 쪽은 오른쪽에 빈 종이(속표지)를 두고, 이후 쪽은 2쪽씩 짝지어 펼침면을 만든다
  var SPREADS = [];
  if (total) SPREADS.push([PAGES[0], null]);
  for (var q = 1; q < total; q += 2) SPREADS.push([PAGES[q], PAGES[q + 1] || null]);
  // 모바일(720px 이하)은 단면: 표시 쪽번호 순서로 한 면씩
  var mq = window.matchMedia('(max-width: 720px)');
  var single = mq.matches;
  var SINGLES = PAGES.slice().sort(function (a, b) { return dispNo(a.no) - dispNo(b.no); });
  var lastSpread = 0;
  function setLast() { lastSpread = Math.max(0, (single ? SINGLES.length : SPREADS.length) - 1); }
  setLast();
  // 책은 오른쪽 → 왼쪽으로 넘어가므로 오른쪽 면이 앞 쪽, 왼쪽 면이 뒤 쪽(더 큰 번호)이다
  function dispNo(n) { return n <= 1 ? n : (n % 2 === 0 ? n + 1 : n - 1); }   // 자료 순서(n) → 표시 쪽번호
  function leftNo(s) { return single ? (SINGLES[s] ? dispNo(SINGLES[s].no) : 1) : (s === 0 ? 1 : s * 2 + 1); }   // 화면에 적는 쪽번호
  function spreadOfPage(n) { return single ? Math.max(0, Math.min(lastSpread, n - 1)) : (n <= 1 ? 0 : Math.floor(n / 2)); }

  function esc(s) {
    return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; })
      .replace(/《(.*?)》/g, '<span class="bx">$1</span>')
      .replace(/〈(.*?)〉/g, '<span class="vsm">$1</span>')
      .replace(/〔↑(.*?)〕/g, '<span class="late up">$1</span>')
      .replace(/〔(.*?)〕/g, '<span class="late">$1</span>')
      .replace(/\{繼配\}/g, '<small class="pre">繼配</small>')
      .replace(/\{系子\}/g, '<small class="pre">系子</small>')
      .replace(/\{石(.)\}/g, '<span class="cmp2" role="img"><span class="a">石</span><span class="b">$1</span></span>')
      .replace(/\{氵年\}/g, '<span class="cmp" role="img" aria-label="氵年(현재 쓰이지 않는 한자)"><span class="l"><span>淇</span></span><span class="r">年</span></span>');   // 폰트에 없는 글자는 부수를 조합해 표시
  }

  /* ── 한 면 그리기 ── */
  function sheetHtml(p, side) {
    if (!p) return '<div class="pabo-sheet blank ' + side + '" aria-label="빈 종이"><div class="pabo-frame">' + new Array(12).join('<i class="pabo-vl"></i>') + '</div></div>';
    var html = '<div class="pabo-sheet ' + side + '" role="img" aria-label="경주김씨파보 ' + dispNo(p.no) + '쪽">';
    if (p.mark)  html += '<div class="pabo-mark">' + esc(p.mark) + '</div>';
    if (p.folio) html += '<div class="pabo-folio">' + esc(p.folio) + '</div>';
    html += '<div class="pabo-frame"><div class="pabo-grid">';
    p.cells.forEach(function (cell) {
      html += '<div class="pabo-cell h-' + cell.h + (cell.cls ? ' ' + cell.cls : '') + '" style="' + (cell.ns ? '--ns:' + cell.ns + 'cqw;' : '') + (cell.nn ? '--nn:' + cell.nn + 'cqw;' : '') + (cell.nl ? '--nl:' + cell.nl + 'cqw;' : '') + (cell.pt ? 'padding-top:calc(1cqw + ' + cell.pt + 'cqw);' : '') + 'grid-row:' + (cell.r + 1) + (cell.span ? ' / span ' + cell.span : '') + '">';
      cell.c.forEach(function (col) { if (col[0] === 'gap') { html += '<div class="pabo-col" style="width:' + col[1] + 'cqw"></div>'; return; } html += Array.isArray(col[1]) ? '<div class="pabo-col ' + col[0] + '">' + col[1].map(function (s) { return '<div class="pabo-col ' + s[0] + '">' + esc(s[1]) + '</div>'; }).join('') + '</div>' : '<div class="pabo-col ' + col[0] + '">' + esc(col[1]) + (col[2] ? '<small>' + esc(col[2]) + '</small>' : '') + '</div>'; });
      html += '</div>';
    });
    html += '</div>';
    var sum = ROWS.reduce(function (a, b) { return a + b; }, 0), acc = 0;
    for (var i = 0; i < ROWS.length - 1; i++) {
      acc += ROWS[i];
      html += '<div class="pabo-hr" style="top:' + (acc / sum * 100).toFixed(3) + '%"></div>';
    }
    return html + '</div></div>';
  }

  function render() {
    if (single) {
      var p = SINGLES[spread];
      world.innerHTML = sheetHtml(p, p && (p.no === 1 || p.no % 2 === 0) ? 'left' : 'right');
    } else {
      world.innerHTML = sheetHtml(SPREADS[spread][0], 'left') + sheetHtml(SPREADS[spread][1], 'right');
    }
    inp.value = leftNo(spread);
    totEl.textContent = total;
    var atStart = spread <= 0, atEnd = spread >= lastSpread;   // 책처럼: 왼쪽 버튼 = 다음 쪽(앞으로), 오른쪽 버튼 = 이전 쪽(뒤로)
    bFirst.disabled = bPrev.disabled = sidePrev.disabled = atEnd;
    bNext.disabled = bLast.disabled = sideNext.disabled = atStart;
    try { history.replaceState(null, '', '#' + (leftNo(spread))); } catch (e) {}
  }

  function goSpread(s) {
    s = Math.max(0, Math.min(lastSpread, s));
    if (s === spread) { inp.value = leftNo(spread); return; }
    spread = s;
    render();
  }
  function goPage(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) { inp.value = leftNo(spread); return; }
    goSpread(spreadOfPage(Math.max(1, n)));
  }

  /* ── 확대/축소 · 이동 ── */
  function apply() {
    // 크기는 실제 레이아웃 크기로 키워 글자가 흐려지지 않게 하고, 이동만 transform 으로 처리
    world.style.setProperty('--sw', (SHEET_W * view.k).toFixed(2) + 'px');
    world.style.transform = 'translate(' + view.x.toFixed(2) + 'px,' + view.y.toFixed(2) + 'px)';
  }
  function fit() {
    var sw = stage.clientWidth, sh = stage.clientHeight;
    var n = single ? 1 : 2;
    var k = Math.min(sw / (SHEET_W * n + (single ? 8 : 24)), sh / (SHEET_H + 24));
    view.k = k;
    view.x = (sw - SHEET_W * n * k) / 2;
    view.y = (sh - SHEET_H * k) / 2;
    apply();
  }
  function zoomAt(px, py, factor) {
    var nk = Math.max(0.15, Math.min(6, view.k * factor));
    var r = nk / view.k;
    view.x = px - (px - view.x) * r;
    view.y = py - (py - view.y) * r;
    view.k = nk;
    apply();
  }
  function stagePoint(e) {
    var r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // 휠 = 확대/축소 (페이지는 스크롤되지 않음)
  stage.addEventListener('wheel', function (e) {
    e.preventDefault();
    var p = stagePoint(e);
    var dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    zoomAt(p.x, p.y, Math.exp(-dy * 0.0016));
  }, { passive: false });

  // 드래그 이동 + 두 손가락 확대/축소
  var ptrs = {}, pinch = null;
  stage.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.pabo-side, .pabo-col')) return;   // 글자 위 드래그는 텍스트 선택
    if (e.button !== undefined && e.button > 0) return;
    stage.setPointerCapture(e.pointerId);
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    stage.classList.add('dragging');
    var ids = Object.keys(ptrs);
    if (ids.length === 2) {
      var a = ptrs[ids[0]], b = ptrs[ids[1]];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) };
    }
  });
  stage.addEventListener('pointermove', function (e) {
    var p = ptrs[e.pointerId];
    if (!p) return;
    var ids = Object.keys(ptrs);
    if (ids.length >= 2 && pinch) {
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      var a = ptrs[ids[0]], b = ptrs[ids[1]];
      var d = Math.hypot(a.x - b.x, a.y - b.y);
      var r = stage.getBoundingClientRect();
      zoomAt((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, d / pinch.d);
      pinch.d = d;
      return;
    }
    view.x += e.clientX - p.x;
    view.y += e.clientY - p.y;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    apply();
  });
  function endPtr(e) {
    delete ptrs[e.pointerId];
    pinch = null;
    if (!Object.keys(ptrs).length) stage.classList.remove('dragging');
  }
  stage.addEventListener('pointerup', endPtr);
  stage.addEventListener('pointercancel', endPtr);
  stage.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.pabo-col')) return; fit(); });

  /* ── 버튼 ── */
  function stageCenterZoom(f) { zoomAt(stage.clientWidth / 2, stage.clientHeight / 2, f); }
  bFirst.addEventListener('click', function () { goSpread(lastSpread); });
  bPrev .addEventListener('click', function () { goSpread(spread + 1); });
  bNext .addEventListener('click', function () { goSpread(spread - 1); });
  bLast .addEventListener('click', function () { goSpread(0); });
  sidePrev.addEventListener('click', function () { goSpread(spread + 1); });
  sideNext.addEventListener('click', function () { goSpread(spread - 1); });
  document.getElementById('pabo-go').addEventListener('click', function () { goPage(inp.value); });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') goPage(inp.value); });
  document.getElementById('pabo-zin').addEventListener('click', function () { stageCenterZoom(1.25); });
  document.getElementById('pabo-zout').addEventListener('click', function () { stageCenterZoom(1 / 1.25); });
  document.getElementById('pabo-fit').addEventListener('click', fit);
  document.getElementById('pabo-print').addEventListener('click', function () { window.print(); });

  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft')  goSpread(spread + 1);
    if (e.key === 'ArrowRight') goSpread(spread - 1);
  });
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 120); });

  // 화면 폭이 바뀌면(회전 등) 보던 쪽을 유지한 채 단면 ↔ 양면 전환
  function onMode() {
    var cur = leftNo(spread);
    single = mq.matches;
    setLast();
    spread = Math.min(lastSpread, spreadOfPage(cur));
    render();
    fit();
  }
  if (mq.addEventListener) mq.addEventListener('change', onMode); else mq.addListener(onMode);

  var h = parseInt((location.hash || '').replace('#', ''), 10);
  if (!isNaN(h) && h >= 1 && h <= total) spread = spreadOfPage(h);
  render();
  fit();
})();
