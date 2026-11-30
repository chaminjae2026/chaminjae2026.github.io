/* ============================================================
   참인재미래교육협회 — 카테고리 접기(아코디언) 2026-11-30
   - 막대를 누르면 한 칸씩 열리고(다른 칸은 접힘), 다시 누르면 접힙니다.
   - #about · #regions · #village 같은 해시로 들어오면 그 칸을 펼친 뒤 이동합니다.
   ============================================================ */
(function () {
  'use strict';

  var items = Array.prototype.slice.call(document.querySelectorAll('[data-acc]'));
  if (!items.length) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR = reduced ? 0 : 470;

  function bodyOf(item) { return item.querySelector('.acc-body'); }
  function btnOf(item) { return item.querySelector('.acc-toggle'); }
  function labelOf(item) { return item.querySelector('.acc-cue-label'); }

  function setInert(el, on) {
    if (!el) return;
    if (on) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  }

  function open(item, animate, done) {
    var b = bodyOf(item), btn = btnOf(item);
    if (!b || !btn) return;
    var already = item.classList.contains('is-open');
    item.classList.remove('is-closing');
    item.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    var lab = labelOf(item);
    if (lab) lab.textContent = '접기';
    setInert(b, false);
    window.clearTimeout(item._accTimer);
    if (already && b.style.height === 'auto') { if (done) done(); return; }
    if (!animate) {
      b.style.height = 'auto';
      if (done) done();
      return;
    }
    b.style.height = '0px';
    void b.offsetHeight; /* 0 에서 다시 재도록 한 번 흘려보냅니다 */
    b.style.height = b.scrollHeight + 'px';
    item._accTimer = window.setTimeout(function () {
      if (item.classList.contains('is-open')) b.style.height = 'auto';
      if (done) done();
    }, DUR + 40);
  }

  function close(item, animate, done) {
    var b = bodyOf(item), btn = btnOf(item);
    if (!b || !btn) return;
    item.classList.add('is-closing');
    btn.setAttribute('aria-expanded', 'false');
    var lab = labelOf(item);
    if (lab) lab.textContent = '펼치기';
    setInert(b, true);
    window.clearTimeout(item._accTimer);
    if (!animate) {
      item.classList.remove('is-open');
      b.style.height = '0px';
      item.classList.remove('is-closing');
      if (done) done();
      return;
    }
    b.style.height = b.scrollHeight + 'px';
    void b.offsetHeight;
    item.classList.remove('is-open');
    b.style.height = '0px';
    item._accTimer = window.setTimeout(function () {
      if (!item.classList.contains('is-open')) {
        b.style.height = '0px';
        item.classList.remove('is-closing');
      }
      if (done) done();
    }, DUR + 40);
  }

  /* 한 번에 한 칸만 — 위쪽 칸을 접어도 보던 자리가 튀지 않게 보정합니다 */
  function closeOthers(item) {
    var others = items.filter(function (o) {
      return o !== item && o.classList.contains('is-open');
    });
    if (!others.length) return;
    var btn = btnOf(item);
    var before = btn ? btn.getBoundingClientRect().top : 0;
    others.forEach(function (o) { close(o, false); });
    var after = btn ? btn.getBoundingClientRect().top : 0;
    if (Math.abs(after - before) > 2) window.scrollBy(0, after - before);
  }

  items.forEach(function (item) {
    var btn = btnOf(item);
    if (!btn) return;
    setInert(bodyOf(item), !item.classList.contains('is-open'));
    btn.addEventListener('click', function () {
      if (item.classList.contains('is-open')) {
        close(item, true);
      } else {
        closeOthers(item);
        open(item, true);
      }
    });
  });

  /* ── 조직도 표: 줄을 누르면 그 자리의 상세가 펼쳐집니다 (2026-11-30) ── */
  function orgDetailOf(row) {
    var btn = row.querySelector('.org-toggle');
    var id = btn && btn.getAttribute('aria-controls');
    return id ? document.getElementById(id) : null;
  }

  function refreshAcc(el) {
    var acc = accFor(el);
    if (!acc) return;
    var b = bodyOf(acc);
    if (b && b.style.height && b.style.height !== 'auto') {
      b.style.height = b.scrollHeight + 'px';
    }
  }

  function setOrgRow(row, open) {
    var d = orgDetailOf(row);
    if (!d) return;
    var btn = row.querySelector('.org-toggle');
    d.hidden = !open;
    row.classList.toggle('is-open', open);
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var lab = btn.querySelector('.org-toggle-label');
      if (lab) lab.textContent = open ? '접기' : '펼치기';
    }
    window.setTimeout(function () { refreshAcc(row); }, 20);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.org-row'), function (row) {
    if (!orgDetailOf(row)) return;
    row.setAttribute('tabindex', '0');
    row.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a,button')) return;
      setOrgRow(row, !row.classList.contains('is-open'));
    });
    var btn = row.querySelector('.org-toggle');
    if (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        setOrgRow(row, !row.classList.contains('is-open'));
      });
    }
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        setOrgRow(row, !row.classList.contains('is-open'));
      }
    });
  });

  function accFor(el) {
    while (el && el.nodeType === 1) {
      if (el.hasAttribute('data-acc')) return el;
      el = el.parentElement;
    }
    return null;
  }

  /* 2열 타일 그리드에서 카드는 display:contents 라 자기 상자가 없습니다.
     그럴 때는 눈에 보이는 첫 자식(타일)의 상자로 자리를 잡습니다. */
  function boxOf(el) {
    if (!el || !el.getClientRects) return el;
    if (el.getClientRects().length) return el;
    var kids = el.children || [];
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].getClientRects().length) return kids[i];
    }
    return el;
  }

  function scrollToEl(el, smooth) {
    el = boxOf(el);
    /* 처음 들어올 때는 html{scroll-behavior:smooth} 를 넘어 바로 그 자리로 */
    try {
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' });
    } catch (e) {
      try { el.scrollIntoView(smooth); } catch (e2) { el.scrollIntoView(); }
    }
  }

  function goTo(target, smooth) {
    var acc = accFor(target);
    if (!acc) { scrollToEl(target, smooth); return; }
    var isRow = target === acc || !!(target.closest && target.closest('.acc-bar'));
    if (isRow) {
      closeOthers(acc);
      open(acc, !!smooth);
      scrollToEl(acc, smooth);
      return;
    }
    /* 안쪽 세부 위치(#apply · #region-제주 …)는 먼저 펼쳐 두고 그 자리로 */
    closeOthers(acc);
    open(acc, false);
    if (target.tagName === 'DETAILS' && !target.open) target.open = true;
    var folded = target.closest ? target.closest('details') : null;
    if (folded && !folded.open) folded.open = true;
    if (target.classList && target.classList.contains('org-row')) setOrgRow(target, true);
    window.setTimeout(function () { refreshAcc(target); }, 30);
    window.setTimeout(function () { scrollToEl(target, smooth); }, 30);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) !== '#' || href.length < 2) return;
    if (a.target && a.target !== '_self') return;
    var id;
    try { id = decodeURIComponent(href.slice(1)); } catch (err) { id = href.slice(1); }
    var target = document.getElementById(id);
    if (!target || !accFor(target)) return;
    e.preventDefault();
    goTo(target, true);
    if (window.history && window.history.pushState) {
      window.history.pushState(null, '', '#' + id);
    }
  });

  function fromHash(smooth) {
    var h = window.location.hash || '';
    if (h.length < 2) return;
    var id;
    try { id = decodeURIComponent(h.slice(1)); } catch (e) { id = h.slice(1); }
    var target = document.getElementById(id);
    if (!target || !accFor(target)) return;
    goTo(target, smooth);
  }

  var userMoved = false;
  ['wheel', 'touchmove', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { userMoved = true; }, { passive: true, once: true });
  });

  /* 해시로 들어온 화면: 글꼴·사진이 늦게 와 자리가 밀리면 몇 번 더 자리 잡기 */
  function settle() {
    var h = window.location.hash || '';
    if (h.length < 2) return;
    var target = document.getElementById(h.slice(1));
    if (!target || !accFor(target)) return;
    var left = 8;
    (function tick() {
      if (userMoved || left-- <= 0) return;
      var r = boxOf(target).getBoundingClientRect();
      if (r.top < -24 || r.top > window.innerHeight * 0.6) {
        scrollToEl(target, false);
      }
      window.setTimeout(tick, 320);
    })();
  }

  window.addEventListener('hashchange', function () { fromHash(true); settle(); });
  fromHash(false);
  settle();
  window.addEventListener('load', function () { if (!userMoved) settle(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { if (!userMoved) settle(); });
  }
})();
