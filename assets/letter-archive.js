/* ============================================================
   참인재미래교육협회 — 📬 나의 편지 보기 (2026-12-03)

   편지형 결과지(1차·2차)를 이 기기의 브라우저(localStorage)에 남겨 두고,
   학부모님이 언제든 다시 펼쳐 읽을 수 있게 하는 작은 보관함입니다.

   · survey.js 가 결과지를 그린 직후 CJLetterArchive.save({...}) 로 한 통씩 쌓습니다.
   · survey.html 머리글과 index.html 의 나눔 상담 위젯에 있는
     「📬 나의 편지 보기」 버튼이 CJLetterArchive.open() 을 부릅니다.
   · 서버로 보내지 않습니다. 이 브라우저를 지우면 함께 사라집니다.
   ============================================================ */
(function (global) {
  'use strict';

  var KEY = 'chaminjaeLettersV1';
  var MAX = 12;

  function read() {
    try {
      var raw = global.localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function write(list) {
    try {
      global.localStorage.setItem(KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      /* 용량이 찼으면 오래된 편지를 하나씩 덜어 내고 다시 시도합니다. */
      var trimmed = list.slice(0, Math.max(1, list.length - 1));
      try {
        global.localStorage.setItem(KEY, JSON.stringify(trimmed));
        return true;
      } catch (e2) { return false; }
    }
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function save(entry) {
    if (!entry || !entry.html) return false;
    var list = read();
    var id = [entry.ref || '', entry.stage || '', entry.round || '', entry.title || ''].join('|');
    var item = {
      id: id,
      ref: entry.ref || '',
      title: entry.title || '편지형 결과지',
      date: entry.date || '',
      round: entry.round || 1,
      stage: entry.stage || '1차',
      name: entry.name || '',
      html: entry.html,
      text: entry.text || '',
      savedAt: new Date().toISOString()
    };
    list = list.filter(function (x) { return x.id !== id; });
    list.unshift(item);
    if (list.length > MAX) list = list.slice(0, MAX);
    return write(list);
  }

  function list() {
    return read().slice().sort(function (a, b) {
      return String(b.savedAt || '').localeCompare(String(a.savedAt || ''));
    });
  }

  /* ── 화면 ─────────────────────────────────────────── */
  var STYLE_ID = 'cj-la-style';
  var CSS = ''
    + '.cj-la{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-start;justify-content:center;'
    + 'background:rgba(44,42,41,.46);padding:18px;overflow:auto;-webkit-overflow-scrolling:touch}'
    + '.cj-la[hidden]{display:none}'
    + '.cj-la-box{width:min(760px,100%);margin:auto;background:#FFFCF7;border-radius:20px;'
    + 'box-shadow:0 40px 80px -40px rgba(44,42,41,.6);border:1px solid rgba(198,125,83,.3);overflow:hidden}'
    + '.cj-la-head{display:flex;align-items:center;gap:10px;padding:16px 18px;'
    + 'background:linear-gradient(160deg,#FFF9F1,#F7EFE3);border-bottom:1px solid rgba(198,125,83,.28)}'
    + '.cj-la-head h2{margin:0;font-family:"Noto Serif KR","Nanum Myeongjo",Georgia,serif;'
    + 'font-size:18px;font-weight:600;color:#2C3D35;letter-spacing:-.01em}'
    + '.cj-la-close{margin-left:auto;appearance:none;border:1px solid rgba(70,54,42,.2);background:#fff;'
    + 'color:#5E5A56;border-radius:999px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit}'
    + '.cj-la-body{padding:16px 18px 22px}'
    + '.cj-la-note{margin:0 0 14px;padding:11px 13px;border-radius:11px;background:#F3F7F2;'
    + 'border:1px solid rgba(72,100,86,.2);font-size:12.5px;line-height:1.7;color:#41564C}'
    + '.cj-la-list{list-style:none;margin:0;padding:0;display:grid;gap:9px}'
    + '.cj-la-item{display:flex;align-items:center;gap:12px;padding:13px 15px;border-radius:13px;'
    + 'background:#fff;border:1px solid rgba(70,54,42,.14)}'
    + '.cj-la-meta{min-width:0;flex:1 1 auto}'
    + '.cj-la-meta b{display:block;font-size:14.5px;line-height:1.5;color:#2C3D35;word-break:keep-all}'
    + '.cj-la-meta span{display:block;margin-top:2px;font-size:12px;color:#8A7A6C}'
    + '.cj-la-open{flex:none;appearance:none;border:1px solid rgba(72,100,86,.45);background:transparent;'
    + 'color:#3B5249;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit}'
    + '.cj-la-open:hover{background:rgba(72,100,86,.08)}'
    + '.cj-la-empty{margin:6px 0 0;padding:18px;border-radius:12px;background:#fff;border:1px dashed rgba(70,54,42,.22);'
    + 'font-size:13.5px;line-height:1.75;color:#5E5A56;text-align:center}'
    + '.cj-la-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}'
    + '.cj-la-tools button{appearance:none;border:1px solid rgba(70,54,42,.2);background:#fff;color:#3B5249;'
    + 'border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit}'
    + '.cj-la-detail{padding:0}'
    + '.cj-la-detail .report-sheet{max-width:none;margin:0;border:0;box-shadow:none;background:#FFFCF7;'
    + 'padding:6px 2px 10px}'
    + '.cj-la-detail .letter{font-family:"Noto Serif KR","Nanum Myeongjo",Georgia,serif;color:#2E2C28;font-size:16.5px;line-height:1.85}'
    + '.cj-la-detail .letter-title{font-size:23px;line-height:1.5;margin:0 0 10px;color:#2C3D35}'
    + '.cj-la-detail .letter-prose p,.cj-la-detail .story-body,.cj-la-detail .lr2-list p,'
    + '.cj-la-detail .lr2-close,.cj-la-detail .lr2-plain,.cj-la-detail .echo-a,.cj-la-detail .letter-closing p{'
    + 'font-size:16.5px;line-height:1.85;color:#33322E;margin:0 0 14px}'
    + '.cj-la-detail .letter-meta div{font-size:12.5px;line-height:1.65}'
    + '.cj-la-detail .letter-meta dt{font-size:11.5px;color:#9A8574}'
    + '.cj-la-detail .letter-to{font-size:17px;color:#2C3D35;margin:0 0 8px}'
    + '.cj-la-detail .letter-date{font-size:13.5px;color:#7B6A5E;margin:0 0 14px}'
    + '.cj-la-detail .letter-kicker{font-size:12px;color:#96522F;margin:0 0 18px}'
    + '.cj-la-detail .story-title{font-size:19px;line-height:1.5;margin:0 0 10px;color:#2C3D35}'
    + '.cj-la-detail .story-eyebrow,.cj-la-detail .lu-eyebrow,.cj-la-detail .lr2-eyebrow{font-size:11.5px;color:#96522F;margin:0 0 4px}'
    + '.cj-la-detail .story-lead{font-size:13.5px;line-height:1.7;color:#8A6A55;margin:0 0 10px}'
    + '.cj-la-detail .story-block li,.cj-la-detail .story-counsel li,.cj-la-detail .story-tips li,'
    + '.cj-la-detail .lr2-deep li{font-size:14px;line-height:1.75;color:#3A3A34;margin:0 0 6px}'
    + '.cj-la-detail .letter-overview-list li{font-size:14px;line-height:1.7}'
    + '.cj-la-detail .letter-urgent li{font-size:15px;line-height:1.8}'
    + '.cj-la-detail .talk-say{font-size:15.5px;line-height:1.8}'
    + '.cj-la-detail .letter-sign{font-size:15px;line-height:1.85;text-align:right;margin:24px 0 0}'
    + '.cj-la-detail .letter-ps{font-size:12.5px;line-height:1.8;color:#7B726A;margin:18px 0 0}'
    + '.cj-la-detail .lp-wrap,.cj-la-detail .letter-story,.cj-la-detail .letter-urgent,'
    + '.cj-la-detail .letter-overview,.cj-la-detail .letter-round2,.cj-la-detail .letter-echo{'
    + 'margin:22px 0 0;padding:15px 17px;border-radius:14px}'
    + '.cj-la-detail .letter-story{padding:18px 0 0;border-radius:0;border-top:1px dashed rgba(198,125,83,.32)}'
    + '@media (max-width:560px){.cj-la{padding:0}.cj-la-box{border-radius:0;min-height:100%}'
    + '.cj-la-head{padding:14px 15px}.cj-la-body{padding:14px 14px 22px}}'
    + '@media print{'
    + 'body.cj-printing>*:not(.cj-la){display:none!important}'
    + 'body.cj-printing{background:#fff!important}'
    + '.cj-la{position:static;background:none;padding:0;display:block}'
    + '.cj-la-box{width:auto;max-width:none;border:0;box-shadow:none;border-radius:0}'
    + '.cj-la-head,.cj-la-tools,.cj-la-note,.cj-la-list,.cj-la-empty{display:none!important}'
    + '.cj-la-body{padding:0}'
    + '}';

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  var overlay = null;
  var current = null;

  function buildOverlay() {
    injectStyle();
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'cj-la';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'cj-la-title');
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="cj-la-box">' +
        '<div class="cj-la-head">' +
          '<h2 id="cj-la-title">📬 나의 편지 보기</h2>' +
          '<button class="cj-la-close" type="button" data-la-close>닫기</button>' +
        '</div>' +
        '<div class="cj-la-body" data-la-body></div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
      var t = e.target.closest ? e.target.closest('[data-la-close]') : null;
      if (t) close();
      var openBtn = e.target.closest ? e.target.closest('[data-la-open]') : null;
      if (openBtn) showDetail(openBtn.getAttribute('data-la-open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay && !overlay.hidden) close();
    });
    return overlay;
  }

  function listHtml() {
    var items = list();
    var notice = '<p class="cj-la-note">이 편지는 <b>이 기기·이 브라우저</b>에 보관됩니다. ' +
      '휴대폰을 바꾸시거나 인터넷 기록을 지우시면 함께 사라지니, 다른 기기에서도 보시려면 ' +
      '나눔 상담 때 <b>이메일을 함께 남겨</b> 주세요.</p>';
    if (!items.length) {
      return notice + '<p class="cj-la-empty">아직 이 기기에 남은 편지가 없습니다.<br>' +
        '사전 설문을 마치면 받으신 편지가 이곳에 한 통씩 쌓입니다.</p>';
    }
    var rows = items.map(function (it) {
      var when = it.date || (it.savedAt || '').slice(0, 10);
      var meta = [when, it.stage + ' 편지', it.round ? it.round + '회차' : '', it.ref ? '접수 ' + it.ref : '']
        .filter(Boolean).join(' · ');
      return '<li class="cj-la-item">' +
        '<span class="cj-la-meta"><b>' + esc(it.title) + '</b><span>' + esc(meta) + '</span></span>' +
        '<button class="cj-la-open" type="button" data-la-open="' + esc(it.id) + '">다시 읽기</button>' +
        '</li>';
    }).join('');
    return notice + '<ul class="cj-la-list">' + rows + '</ul>';
  }

  function showList() {
    current = null;
    buildOverlay();
    overlay.querySelector('[data-la-body]').innerHTML = listHtml();
    overlay.hidden = false;
    document.documentElement.style.overflow = 'hidden';
  }

  function showDetail(id) {
    var item = null;
    list().forEach(function (x) { if (x.id === id) item = x; });
    if (!item) { showList(); return; }
    current = item;
    var body = overlay.querySelector('[data-la-body]');
    body.innerHTML = '<div class="cj-la-tools">' +
      '<button type="button" data-la-back>← 목록으로</button>' +
      '<button type="button" data-la-print>인쇄 · PDF 저장</button>' +
      '</div><div class="cj-la-detail">' + item.html + '</div>';
    overlay.scrollTop = 0;
    var box = overlay.querySelector('.cj-la-box');
    if (box) box.scrollTop = 0;
    body.querySelector('[data-la-back]').addEventListener('click', showList);
    body.querySelector('[data-la-print]').addEventListener('click', function () { printDetail(); });
  }

  /* 보관함에서 인쇄할 때는 편지지만 남기고 화면을 인쇄합니다. */
  function printDetail() {
    document.body.classList.add('cj-printing');
    var clean = function () { document.body.classList.remove('cj-printing'); };
    global.addEventListener('afterprint', clean, { once: true });
    try {
      global.print();
    } finally {
      global.setTimeout(clean, 1500);
    }
  }

  function open() {
    buildOverlay();
    showList();
  }

  function close() {
    if (!overlay) return;
    overlay.hidden = true;
    document.documentElement.style.overflow = '';
  }

  /* 페이지 어디에 있든 「📬 나의 편지 보기」 표시가 붙은 요소는 이 보관함을 엽니다. */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-letter-archive]') : null;
    if (!t) return;
    e.preventDefault();
    open();
  });

  global.CJLetterArchive = {
    save: save,
    list: list,
    open: open,
    close: close,
    _key: KEY
  };
})(window);
