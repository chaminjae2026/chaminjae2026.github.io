/* ============================================================
   참인재미래교육협회 — 후원·정기회원 코너 초청 영상 동작 (2026-12-03)
   · 코너를 열면 영상이 바로 재생되고, 닫으면 멈추고 처음 자리로 돌아갑니다.
   · 화면을 그대로 둔 채 누르는 [▶ 초청 영상 바로 보기] 버튼도 함께 동작합니다.
   ============================================================ */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-iv]'));
    if (!cards.length) return;

    cards.forEach(function (card) {
      var player = card.querySelector('video');
      var playBtn = card.querySelector('[data-iv-play]');
      var media = card.querySelector('.iv-player');
      if (!player || !media) return;

      var acc = card.closest ? card.closest('[data-acc]') : null;

      function showCover() { media.classList.remove('is-playing'); }
      function hideCover() { media.classList.add('is-playing'); }

      function start() {
        var p;
        try { p = player.play(); } catch (e) { showCover(); return; }
        if (p && p.catch) p.catch(function () { showCover(); });
      }

      function stop() {
        try { player.pause(); } catch (e) {}
        try { player.currentTime = 0; } catch (e) {}
        showCover();
      }

      player.addEventListener('play', hideCover);
      player.addEventListener('playing', hideCover);
      player.addEventListener('ended', showCover);
      player.addEventListener('pause', function () {
        if (player.ended) showCover();
      });

      if (playBtn) {
        playBtn.addEventListener('click', function (e) {
          e.preventDefault();
          start();
        });
      }

      /* 코너를 여닫을 때 — 접히면 멈춥니다(다른 코너를 눌러 접히는 경우까지) */
      if (acc) {
        var wasOpen = acc.classList.contains('is-open');
        var mo = new MutationObserver(function () {
          var open = acc.classList.contains('is-open');
          if (open === wasOpen) return;
          wasOpen = open;
          if (!open) stop();
        });
        mo.observe(acc, { attributes: true, attributeFilter: ['class'] });

        /* 누르는 그 자리(사용자 동작)에서 바로 재생 — 아이폰에서도 소리와 함께 시작되도록 */
        var toggle = acc.querySelector('.acc-toggle');
        if (toggle) {
          document.addEventListener('click', function (e) {
            var hit = e.target && e.target.closest ? e.target.closest('.acc-toggle') : null;
            if (hit !== toggle) return;
            /* 이 클릭으로 열리는지 — 아코디언이 상태를 바꾸기 전에 확인합니다 */
            if (!acc.classList.contains('is-open')) {
              window.setTimeout(start, 60);
            }
          }, true);
        }
      }

      /* 링크 복사 — 카톡·문자로 초청 영상 주소를 보낼 때 */
      var copyBtn = card.querySelector('[data-iv-copy]');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var url = copyBtn.getAttribute('data-iv-copy') || 'https://chaminjae.or.kr/invite-video.html';
          var msg = card.querySelector('.iv-copy-msg');
          function done(ok) {
            if (!msg) return;
            msg.textContent = ok ? '복사했어요' : url;
            window.setTimeout(function () { msg.textContent = ''; }, 2600);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); });
          } else {
            done(false);
          }
        });
      }
    });
  });
})();
