/* ============================================================
   본점 홈페이지 「전국 지역본부」 찾기 (2026-12-01)
   ------------------------------------------------------------
   · 「09 지역본부 가기」를 펼치면 맨 앞 「전국」 탭이 열립니다.
   · 전국 탭의 목록(80곳)은 지금 문을 연 지역본부가 맨 위,
     이어서 시·도별로 한 줄씩 놓입니다.
   · 검색 칸에 지역 이름(예: 노원, 부천, 해운대)을 치면
     맞는 줄만 남기고, 한 줄도 없는 시·도 묶음은 감춥니다.
   · 탭 이동·해시 처리는 regions.js 가 맡고, 여기서는 검색만 봅니다.
   ============================================================ */
(function () {
  'use strict';

  var panel = document.getElementById('brgo-all');
  if (!panel) return;
  var input = document.getElementById('branch-search');
  var count = document.getElementById('branch-search-count');
  var empty = document.getElementById('branch-empty');
  var groups = Array.prototype.slice.call(panel.querySelectorAll('.branch-group'));
  var rows = Array.prototype.slice.call(panel.querySelectorAll('.branch-row'));

  function norm(s) {
    return (s || '').toLowerCase().replace(/\s+/g, '');
  }

  groups.forEach(function (g) {
    var c = g.querySelector('.branch-group-count');
    if (c) g._total = c.textContent;
  });

  function apply() {
    var q = norm(input ? input.value : '');
    var shown = {};   /* 같은 지역본부가 「문을 연 곳」과 시·도 목록에 함께 있어도 한 번만 셉니다 */
    rows.forEach(function (row) {
      var fields = (row.getAttribute('data-search') || '').split('|');
      var hit = !q || fields.some(function (f) { return norm(f).indexOf(q) !== -1; });
      row.hidden = !hit;
      if (hit) shown[fields[0]] = 1;
    });
    groups.forEach(function (g) {
      var n = 0;
      Array.prototype.forEach.call(g.querySelectorAll('.branch-row'), function (r) {
        if (!r.hidden) n++;
      });
      g.hidden = n === 0;
      var c = g.querySelector('.branch-group-count');
      if (c) c.textContent = q ? n + '곳' : (g._total || c.textContent);
    });
    if (empty) empty.hidden = !(q && Object.keys(shown).length === 0);
    if (count) {
      count.textContent = q ? Object.keys(shown).length + '곳 찾음' : '';
    }
  }

  if (input) {
    input.addEventListener('input', apply);
    input.addEventListener('search', apply);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        input.value = '';
        apply();
      }
    });
  }

  /* 「09 지역본부 가기」가 처음 펼쳐지면 전국 탭이 기본 — 새로 그린 판의 높이를
     아코디언이 다시 재도록 알려 줍니다(검색으로 줄이 늘거나 줄 때도). */
  function refreshAccordion() {
    var acc = panel.closest ? panel.closest('[data-acc]') : null;
    if (!acc) return;
    var body = acc.querySelector('.acc-body');
    if (body && body.style.height && body.style.height !== 'auto') {
      body.style.height = body.scrollHeight + 'px';
    }
  }

  var box = panel.querySelector('.branch-groups');
  if (box && window.MutationObserver) {
    new MutationObserver(refreshAccordion).observe(box, {
      attributes: true, attributeFilter: ['hidden'], subtree: true
    });
  }

  apply();
})();
