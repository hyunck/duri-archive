/* 새로고침해도 보던 쪽에 머문다 (파보와 같이 주소 끝에 #쪽번호).
   보기 방식(대조/이미지, 단면/양면)은 history.state에 함께 남긴다. */
(function () {
  // 각 뷰어의 초기화(DOMContentLoaded)가 끝난 뒤에 실행된다.
  document.addEventListener('DOMContentLoaded', function () {
    var page = parseInt(location.hash.slice(1), 10);
    var state = history.state || {};

    function save() {
      try {
        history.replaceState({ mode: viewMode, spread: viewSpread }, '', '#' + currentPage);
      } catch (e) {}
    }

    function syncSpreadButtons() {
      var single = document.getElementById('toggle-single');
      var spread = document.getElementById('toggle-spread');
      if (single) single.classList.toggle('active', !viewSpread);
      if (spread) spread.classList.toggle('active', viewSpread);
    }

    // 복원
    if (typeof state.spread === 'boolean') {
      viewSpread = state.spread;
      syncSpreadButtons();
    }
    if (state.mode && state.mode !== viewMode) setViewMode(state.mode);
    if (page >= 1) {
      var last = typeof totalPagesForMode === 'function' ? totalPagesForMode() : doc.total_pages;
      zoomLevel = viewSpread ? mobileSpreadZoom() : 1;
      renderPage(Math.min(page, last));
    }

    // 이후 쪽이나 보기 방식이 바뀔 때마다 기록
    ['renderPage', 'setViewMode', 'setSpreadMode'].forEach(function (name) {
      var original = window[name];
      if (typeof original !== 'function') return;
      window[name] = function () {
        var result = original.apply(this, arguments);
        save();
        return result;
      };
    });
  });
})();
