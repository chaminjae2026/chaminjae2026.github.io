/* ============================================================
   참인재미래교육협회 — 개소 축하 · 협회 소식 게시판 (2026-11-30)
   - data/site-data.json → assets/news-board-data.js (window.CJ_NEWS_BOARD)
   - 지역본부(branch/index.html)처럼 정적 목록이 없는 화면에 카드를 그립니다.
   - 본점(#board)의 '축하 한마디' 폼 전송을 맡습니다 (FormSubmit).
   ============================================================ */
(function () {
  'use strict';

  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';
  var data = window.CJ_NEWS_BOARD || null;

  function esc(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtDate(iso) {
    var p = String(iso || '').split('-');
    if (p.length < 3) return iso || '';
    return p[0] + '. ' + Number(p[1]) + '. ' + Number(p[2]) + '.';
  }

  /* 지역본부(/branch/)처럼 하위 폴더에서 그릴 때는 본점 기준 주소로 되돌립니다 */
  function resolveHref(href, base) {
    var h = String(href || '');
    if (!h || !base) return h;
    if (/^(?:#|\/|[a-z][a-z0-9+.-]*:)/i.test(h)) {
      return h.charAt(0) === '#' ? base + 'index.html' + h : h;
    }
    if (h.indexOf('..') === 0) return h;
    return base + h;
  }

  function cardHtml(post, base) {
    var tag = post.tag ? '<span class="board-tag">' + esc(post.tag) + '</span>' : '';
    var meta = post.meta ? '<p class="board-meta">' + esc(post.meta) + '</p>' : '';
    var link = '';
    if (post.link && post.link.href) {
      link = '<a class="board-link" href="' + esc(resolveHref(post.link.href, base)) + '">' +
        esc(post.link.label || '자세히 보기') +
        ' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>';
    }
    return '<li class="board-card">' +
      '<div class="board-side"><time class="board-date" datetime="' + esc(post.date) + '">' + esc(fmtDate(post.date)) + '</time>' + tag + '</div>' +
      '<div class="board-copy"><h3 class="board-title">' + esc(post.title) + '</h3>' +
      '<p class="board-text">' + esc(post.body) + '</p>' + meta + link + '</div></li>';
  }

  function renderBoards() {
    var mounts = document.querySelectorAll('[data-news-board]');
    if (!mounts.length) return;
    var posts = (data && data.posts) ? data.posts.slice() : [];
    posts.sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
    Array.prototype.forEach.call(mounts, function (mount) {
      var limit = parseInt(mount.getAttribute('data-news-board'), 10);
      var baseHref = mount.getAttribute('data-board-base') || '';
      var list = limit > 0 ? posts.slice(0, limit) : posts;
      if (!list.length) {
        mount.innerHTML = '<li class="board-empty">아직 올라온 소식이 없습니다.</li>';
        return;
      }
      mount.innerHTML = list.map(function (post) { return cardHtml(post, baseHref); }).join('');
    });
  }

  /* ── 축하 한마디 보내기 ───────────────────────────────── */
  function initForm() {
    var form = document.getElementById('board-form');
    if (!form || !window.fetch) return;
    var done = document.getElementById('board-done');
    var submit = document.getElementById('board-submit');
    var note = document.getElementById('board-form-note');
    var errBox = null;

    function showError(msg) {
      if (!errBox) {
        errBox = document.createElement('p');
        errBox.className = 'board-error';
        form.appendChild(errBox);
      }
      errBox.textContent = msg;
    }

    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) return; /* 브라우저 기본 검증에 맡깁니다 */
      e.preventDefault();
      if (errBox) { errBox.remove(); errBox = null; }
      var payload = new FormData(form);
      payload.set('보낸곳', '홈페이지 개소 축하 게시판');
      if (submit) { submit.disabled = true; submit.dataset.label = submit.textContent; submit.textContent = '보내는 중…'; }
      fetch(MAIL_ENDPOINT, { method: 'POST', body: payload, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('http-' + res.status);
          return res.json().catch(function () { return { success: true }; });
        })
        .then(function (json) {
          if (json && json.success === false) throw new Error(json.message || 'send-failed');
          form.hidden = true;
          if (note) note.hidden = true;
          if (done) done.hidden = false;
        })
        .catch(function () {
          if (submit) { submit.disabled = false; submit.textContent = submit.dataset.label || '축하 한마디 보내기'; }
          showError('지금은 접수가 되지 않았습니다. 잠시 뒤 다시 시도하시거나, 협회 메일(chaminjae.office@gmail.com)이나 전화(02-493-8899)로 알려 주세요.');
        });
    });
  }

  function init() { renderBoards(); initForm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
