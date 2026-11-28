/* ============================================================
   본점 홈페이지 「전국 지역본부 미리보기」 탭 (2026-11-29)
   · 서울 · 경기 · 부산 세 탭을 오갑니다.
   · #region-seoul / #region-gyeonggi / #region-busan 으로 들어와도
     그 탭이 열립니다(지역본부 페이지의 ‘다른 지역 예시 보기’가 쓰는 길).
   ============================================================ */
(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.region-tab'));
  if (!tabs.length) return;
  var panels = Array.prototype.slice.call(document.querySelectorAll('.region-panel'));

  function activate(key, moveFocus) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-region') === key;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (on && moveFocus) tab.focus();
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-region') !== key;
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      activate(tab.getAttribute('data-region'), false);
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (!next) return;
      e.preventDefault();
      activate(next.getAttribute('data-region'), true);
    });
  });

  function fromHash() {
    var m = /^#region-([a-z]+)$/.exec(location.hash || '');
    if (!m) return false;
    var found = tabs.some(function (t) { return t.getAttribute('data-region') === m[1]; });
    if (!found) return false;
    activate(m[1], false);
    return true;
  }

  window.addEventListener('hashchange', function () {
    if (fromHash()) {
      var board = document.getElementById('regions');
      if (board) board.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  fromHash();
})();
