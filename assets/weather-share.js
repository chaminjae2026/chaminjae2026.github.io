/* ── 🌤️ 「오늘의 내 마음 날씨」 바의 링크 복사 버튼 (2026-12-05 회장 요청) ──
   본점(index.html)·지역본부(branch)·관악(gwanak) 홈페이지의 같은 바에서
   초대 문구와 주소를 클립보드로 복사합니다. 카카오톡 인앱 브라우저처럼
   navigator.clipboard 가 막힌 곳에서도 textarea + execCommand('copy') 로
   복사되게 했고, 버튼은 2초 동안 「✓ 복사됨」으로 바뀝니다. */
(function () {
  'use strict';

  var SHARE_TEXT = '잠깐 1분 멈춰서 오늘 내 마음의 날씨 확인해 보세요 🌤️ https://chaminjae.or.kr/weather.html';
  var DONE_MS = 2000;

  var buttons = document.querySelectorAll('[data-weather-share]');
  if (!buttons.length) return;

  /* 클립보드 API가 막힌 인앱 브라우저용 — 화면 밖 textarea를 골라 복사합니다. */
  function legacyCopy(text) {
    var ok = false;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.width = '1px';
    ta.style.height = '1px';
    ta.style.padding = '0';
    ta.style.border = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    try {
      /* iOS 사파리·인앱 브라우저는 선택 영역(range)으로 골라야 복사가 됩니다. */
      ta.contentEditable = 'true';
      ta.readOnly = false;
      var range = document.createRange();
      range.selectNodeContents(ta);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, done, fail) {
    var settled = false;
    function win() { if (!settled) { settled = true; done(); } }
    function lose() { if (!settled) { settled = true; fail(); } }

    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
      try {
        navigator.clipboard.writeText(text).then(win, function () {
          if (legacyCopy(text)) win(); else lose();
        });
        return;
      } catch (e) { /* 아래 폴백으로 */ }
    }
    if (legacyCopy(text)) win(); else lose();
  }

  Array.prototype.forEach.call(buttons, function (btn) {
    var baseLabel = btn.getAttribute('aria-label') || '마음 날씨 링크 복사하기';
    var timer = null;

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      copyText(SHARE_TEXT, function () {
        btn.setAttribute('data-state', 'done');
        btn.setAttribute('aria-label', '마음 날씨 링크가 복사되었습니다');
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          btn.removeAttribute('data-state');
          btn.setAttribute('aria-label', baseLabel);
          timer = null;
        }, DONE_MS);
      }, function () {
        /* 끝내 막히는 브라우저에서는 직접 고를 수 있게 보여 줍니다. */
        window.prompt('링크를 길게 눌러 복사해 주세요', SHARE_TEXT);
      });
    });
  });
})();
