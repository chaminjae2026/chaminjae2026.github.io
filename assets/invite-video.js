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

      /* 사이트 배경음악이 함께 흐르면 영상 소리가 묻힙니다 — 영상 동안만 잠시 멈춥니다. */
      var bgm = document.getElementById('site-bgm');
      var bgmPausedByUs = false;
      function pauseBgm() {
        if (!bgm || bgmPausedByUs) return;
        if (bgm.paused) return;
        bgmPausedByUs = true;
        try { bgm.pause(); } catch (e) {}
      }
      function resumeBgm() {
        if (!bgm || !bgmPausedByUs) return;
        bgmPausedByUs = false;
        var p;
        try { p = bgm.play(); } catch (e) { return; }
        if (p && p.catch) p.catch(function () {});
      }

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

      player.addEventListener('play', function () {
        hideCover();
        pauseBgm();
      });
      player.addEventListener('playing', hideCover);
      player.addEventListener('ended', function () {
        showCover();
        try { player.currentTime = 0; } catch (e) {}
      });
      player.addEventListener('pause', function () {
        if (player.ended) showCover();
        resumeBgm();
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

        /* 누르는 그 자리(사용자 동작)에서 바로 재생 — 아이폰에서도 소리와 함께 시작되도록.
           코너 막대(.acc-toggle)뿐 아니라 #join · #village 로 들어오는 바로가기 링크도 함께 받습니다. */
        function willOpenFrom(el) {
          if (!el) return false;
          var toggle = el.closest ? el.closest('.acc-toggle') : null;
          if (toggle) return acc.contains(toggle);
          var a = el.closest ? el.closest('a[href^="#"]') : null;
          if (!a) return false;
          var id = a.getAttribute('href').slice(1);
          try { id = decodeURIComponent(id); } catch (err) {}
          var t = document.getElementById(id);
          return !!t && (t === acc || acc.contains(t));
        }

        document.addEventListener('click', function (e) {
          if (!e.target || !e.target.closest) return;
          if (acc.classList.contains('is-open')) return;
          if (willOpenFrom(e.target)) start();
        }, true);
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
