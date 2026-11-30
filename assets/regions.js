/* ============================================================
   본점 홈페이지 「전국 지역본부」 탭 (2026-11-29 · 2026-11-30 전국 확장
   · 2026-12-01 「09 지역본부 가기」 타일 추가)
   · 서울 · 경기 · 인천 · 강원 · 충청·대전·세종 · 전라·광주 ·
     경상·대구·울산 · 부산 · 제주 탭을 오갑니다.
   · 판(.region-board)이 두 곳(조직도 안 / 지역본부 가기 타일 안)이라
     탭과 패널을 판마다 따로 묶어 움직입니다 — 한쪽 탭을 눌러도
     다른 판은 건드리지 않습니다.
   · #region-seoul / #region-jeju 처럼 들어와도 그 탭이 열립니다
     (지역본부 페이지의 ‘다른 지역 예시 보기’가 쓰는 길).
     판이 둘이므로 그 키가 있는 판은 모두 그 탭으로 맞춥니다.
   · 좁은 화면에서 탭 줄이 가로로 넘칠 때는 고른 탭이 보이도록
     탭 줄만 옆으로 밀어 줍니다(페이지는 움직이지 않습니다).
   ============================================================ */
(function () {
  'use strict';

  var boards = Array.prototype.slice.call(document.querySelectorAll('.region-board'));
  if (!boards.length) return;

  /* 탭 줄이 가로로 스크롤되는 화면(≤720px)에서 고른 탭을 가운데로 */
  function revealTab(tab) {
    var box = tab.parentNode;
    if (!box || box.scrollWidth <= box.clientWidth + 1) return;
    var b = box.getBoundingClientRect();
    var t = tab.getBoundingClientRect();
    if (t.left >= b.left && t.right <= b.right) return;
    box.scrollLeft += (t.left - b.left) - (box.clientWidth - t.width) / 2;
  }

  var units = boards.map(function (board) {
    return {
      board: board,
      tabs: Array.prototype.slice.call(board.querySelectorAll('.region-tab')),
      panels: Array.prototype.slice.call(board.querySelectorAll('.region-panel'))
    };
  });

  function activate(unit, key, moveFocus) {
    unit.tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-region') === key;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (on) {
        if (moveFocus) tab.focus();
        revealTab(tab);
      }
    });
    unit.panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-region') !== key;
    });
  }

  function hasKey(unit, key) {
    return unit.tabs.some(function (t) { return t.getAttribute('data-region') === key; });
  }

  units.forEach(function (unit) {
    if (!unit.tabs.length) return;
    unit.tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activate(unit, tab.getAttribute('data-region'), false);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = unit.tabs[(i + 1) % unit.tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = unit.tabs[(i - 1 + unit.tabs.length) % unit.tabs.length];
        if (e.key === 'Home') next = unit.tabs[0];
        if (e.key === 'End') next = unit.tabs[unit.tabs.length - 1];
        if (!next) return;
        e.preventDefault();
        activate(unit, next.getAttribute('data-region'), true);
      });
    });
  });

  function fromHash() {
    var m = /^#region-([a-z]+)$/.exec(location.hash || '');
    if (!m) return false;
    var matched = units.filter(function (unit) { return hasKey(unit, m[1]); });
    if (!matched.length) return false;
    matched.forEach(function (unit) { activate(unit, m[1], false); });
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
