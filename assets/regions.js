/* ============================================================
   본점 홈페이지 「전국 지역본부 미리보기」 탭 (2026-11-29 · 2026-11-30 전국 확장)
   · 서울 · 경기 · 인천 · 강원 · 충청·대전·세종 · 전라·광주 ·
     경상·대구·울산 · 부산 · 제주 탭을 오갑니다.
   · #region-seoul / #region-jeju 처럼 들어와도 그 탭이 열립니다
     (지역본부 페이지의 ‘다른 지역 예시 보기’가 쓰는 길).
   · 좁은 화면에서 탭 줄이 가로로 넘칠 때는 고른 탭이 보이도록
     탭 줄만 옆으로 밀어 줍니다(페이지는 움직이지 않습니다).
   ============================================================ */
(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.region-tab'));
  if (!tabs.length) return;
  var panels = Array.prototype.slice.call(document.querySelectorAll('.region-panel'));

  /* 탭 줄이 가로로 스크롤되는 화면(≤720px)에서 고른 탭을 가운데로 */
  function revealTab(tab) {
    var box = tab.parentNode;
    if (!box || box.scrollWidth <= box.clientWidth + 1) return;
    var b = box.getBoundingClientRect();
    var t = tab.getBoundingClientRect();
    if (t.left >= b.left && t.right <= b.right) return;
    box.scrollLeft += (t.left - b.left) - (box.clientWidth - t.width) / 2;
  }

  function activate(key, moveFocus) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-region') === key;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (on) {
        if (moveFocus) tab.focus();
        revealTab(tab);
      }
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
