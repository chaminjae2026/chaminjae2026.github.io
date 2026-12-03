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
      /* 「회차별 변화 요약」에 쓰는 값 (2026-12-03) */
      indexes: entry.indexes || null,
      level: entry.level || '',
      person: entry.person || '',
      personName: entry.personName || entry.name || '',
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
    + '.cj-la-detail .letter-src{margin:16px 0 0;padding:10px 12px;border-radius:10px;background:rgba(72,100,86,.055);border:1px solid rgba(72,100,86,.15);font-size:10.5px;line-height:1.7;color:#5A6B61}'
    /* ── 「회차별 변화 요약」 (2026-12-03) ── */
    + '.cj-la-trend{margin:0 0 14px;padding:14px 14px 12px;border-radius:14px;background:#fff;border:1px solid rgba(72,100,86,.2)}'
    + '.cj-la-trend-eyebrow{margin:0 0 3px;font-size:10.5px;font-weight:700;color:#2F6B4F}'
    + '.cj-la-trend h3{margin:0 0 3px;font-family:"Noto Serif KR","Nanum Myeongjo",Georgia,serif;font-size:15.5px;font-weight:600;color:#2C3D35;line-height:1.45}'
    + '.cj-la-trend-note{margin:0 0 11px;font-size:10.5px;color:#8A7A6C;word-break:keep-all}'
    + '.cj-la-tgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '.cj-la-tcard{padding:8px 9px 4px;border-radius:10px;background:#FDFAF4;border:1px solid rgba(70,54,42,.1);min-width:0}'
    + '.cj-la-trow{display:flex;align-items:center;gap:5px;margin:0 0 1px}'
    + '.cj-la-tname{flex:1 1 auto;min-width:0;font-size:10.5px;font-weight:700;color:#3A3A34;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.cj-la-trow b{flex:none;font-family:"Noto Serif KR","Nanum Myeongjo",Georgia,serif;font-size:16px;font-weight:600;color:#2C3D35;line-height:1}'
    + '.cj-la-tbadge{flex:none;font-style:normal;font-size:8.5px;font-weight:700;padding:1px 5px;border-radius:999px;white-space:nowrap}'
    + '.cj-la-tbadge.is-good{color:#2F6B4F;background:rgba(72,100,86,.1)}'
    + '.cj-la-tbadge.is-warn{color:#96522F;background:rgba(198,125,83,.12)}'
    + '.cj-la-tbadge.is-flat{color:#7B6A5E;background:rgba(70,54,42,.06)}'
    + '.cj-la-spark{display:block;width:100%;height:auto;font-family:Pretendard,"Noto Sans KR",sans-serif}'
    /* 보관함에서 다시 읽는 편지에도 그래프·성장 카드 모양을 그대로 보여 줍니다. */
    + '.cj-la-detail .idx-trend{margin:18px 0 0;padding:15px 14px 12px;border-radius:14px;background:#fff;border:1px solid rgba(72,100,86,.16)}'
    + '.cj-la-detail .idx-trend-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 10px;align-items:baseline;margin:0 0 12px}'
    + '.cj-la-detail .idx-trend-title{font-size:12.5px;font-weight:700;color:#2C3D35;margin:0}'
    + '.cj-la-detail .idx-trend-note{font-size:10px;color:#8A7A6C;margin:0}'
    + '.cj-la-detail .it-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
    + '.cj-la-detail .it-card{padding:10px 10px 6px;border-radius:11px;background:#FDFAF4;border:1px solid rgba(70,54,42,.1);min-width:0}'
    + '.cj-la-detail .it-head{display:flex;flex-wrap:wrap;align-items:center;gap:3px 6px;margin:0 0 3px}'
    + '.cj-la-detail .it-name{flex:1 1 100%;min-width:0;font-size:10px;font-weight:700;color:#3A3A34;line-height:1.25;word-break:keep-all}'
    + '.cj-la-detail .it-now{margin-left:auto}'
    + '.cj-la-detail .it-name small{display:none}'
    + '.cj-la-detail .it-now{flex:none;font-family:"Noto Serif KR",Georgia,serif;font-size:17px;font-weight:600;color:#2C3D35;line-height:1}'
    + '.cj-la-detail .it-badge{flex:none;font-size:8.5px;font-weight:700;padding:1px 6px;border-radius:999px;white-space:nowrap}'
    + '.cj-la-detail .it-badge.is-good{color:#2F6B4F;background:rgba(72,100,86,.1)}'
    + '.cj-la-detail .it-badge.is-warn{color:#96522F;background:rgba(198,125,83,.12)}'
    + '.cj-la-detail .it-badge.is-flat{color:#7B6A5E;background:rgba(70,54,42,.06)}'
    + '.cj-la-detail .it-svg{display:block;width:100%;max-width:420px;height:auto;margin:0 auto}'
    + '.cj-la-detail .it-legend{display:none}'
    + '.cj-la-detail .grow-card{margin:14px 0 0;padding:15px 14px 12px;border-radius:14px;background:#F4F8F1;border:1px solid rgba(72,100,86,.22)}'
    + '.cj-la-detail .gc-eyebrow{font-size:10px;font-weight:700;color:#2F6B4F;margin:0 0 4px}'
    + '.cj-la-detail .gc-title{font-family:"Noto Serif KR",Georgia,serif;font-size:16px;font-weight:600;color:#2C3D35;margin:0 0 10px}'
    + '.cj-la-detail .gc-block{margin:0 0 12px}'
    + '.cj-la-detail .gc-block h3{font-size:11.5px;font-weight:700;color:#2F4B3E;margin:0 0 6px}'
    + '.cj-la-detail .gc-summary{font-family:"Noto Serif KR",Georgia,serif;font-size:13px;line-height:1.85;color:#33463C;margin:0 0 7px}'
    + '.cj-la-detail .gc-sub{font-size:10.5px;font-weight:700;color:#5E5A56;margin:0 0 4px}'
    + '.cj-la-detail .gc-points,.cj-la-detail .gc-qlist,.cj-la-detail .gc-slist{list-style:none;margin:0;padding:0;display:grid;gap:6px}'
    + '.cj-la-detail .gc-points li{font-size:11.5px;line-height:1.65;color:#3A3A34}'
    + '.cj-la-detail .gc-points strong{color:#2C3D35}'
    + '.cj-la-detail .gc-points span{color:#5E5A56}'
    + '.cj-la-detail .gc-qlist{counter-reset:gcq}'
    + '.cj-la-detail .gc-qlist li{list-style:none;position:relative;counter-increment:gcq;padding:9px 11px 9px 34px;border-radius:10px;background:#fff;border:1px solid rgba(70,54,42,.1)}'
    + '.cj-la-detail .gc-qlist li::before{content:counter(gcq);position:absolute;left:11px;top:9px;width:16px;height:16px;border-radius:50%;background:#C67D53;color:#fff;font-size:9px;font-weight:700;line-height:16px;text-align:center}'
    + '.cj-la-detail .gc-quote{font-family:"Noto Serif KR",Georgia,serif;font-size:12.5px;line-height:1.7;color:#2C3D35;margin:0}'
    + '.cj-la-detail .gc-why{display:block;font-size:9.5px;color:#8A7A6C;margin-top:2px}'
    + '.cj-la-detail .gc-slist li{padding:8px 11px;border-radius:10px;background:#fff;border:1px dashed rgba(198,125,83,.32)}'
    + '.cj-la-detail .gc-area{display:inline-block;margin:0 0 2px;padding:1px 7px;border-radius:999px;background:rgba(198,125,83,.12);color:#96522F;font-size:9px;font-weight:700}'
    + '.cj-la-detail .gc-slist p{font-size:11.5px;line-height:1.7;color:#3A3A34;margin:0}'
    + '.cj-la-detail .gc-note{font-size:9.5px;line-height:1.6;color:#8A7A6C;margin:8px 0 0}'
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

  /* ── 회차별 변화 요약 (2026-12-03) ───────────────────
     같은 사람(이름·연락처)의 1차 편지가 2회차 이상 쌓였으면
     목록 위에 지수 추이를 작은 그래프로 먼저 보여 줍니다.
     값은 편지를 저장할 때 함께 담아 둔 indexes를 그대로 씁니다. */
  var TREND_ROWS = {
    adult: [
      { key: 'anxiety', name: '불안지수', good: 'low' },
      { key: 'stability', name: '마음 안정', good: 'high' },
      { key: 'focus', name: '집중·에너지', good: 'high' },
      { key: 'confidence', name: '자신감·회복', good: 'high' }
    ],
    kid: [
      { key: 'anxiety', name: '불안지수', good: 'low' },
      { key: 'stability', name: '마음 안정', good: 'high' },
      { key: 'focus', name: '학습·집중', good: 'high' },
      { key: 'confidence', name: '자신감·회복', good: 'high' }
    ]
  };

  function personKeyOf(x) {
    var p = x.person || String(x.name || '').replace(/\s+/g, '').toLowerCase();
    return p + '|' + (x.level || '');
  }

  function trendData() {
    var items = list().filter(function (x) {
      return x.stage === '1차' && x.indexes && x.round;
    });
    if (items.length < 2) return null;
    var key = personKeyOf(items[0]);
    var mine = items.filter(function (x) { return personKeyOf(x) === key; });
    if (mine.length < 2) return null;
    var byRound = {}, rounds = [];
    mine.forEach(function (x) {
      var r = parseInt(x.round, 10);
      if (!r || byRound[r]) return;   /* 같은 회차는 가장 나중에 저장한 것을 씁니다 */
      byRound[r] = x;
    });
    Object.keys(byRound).map(Number).sort(function (a, b) { return a - b; }).forEach(function (r) {
      rounds.push(byRound[r]);
    });
    if (rounds.length < 2) return null;
    return { rounds: rounds, name: mine[0].personName || mine[0].name || '', level: mine[0].level || '' };
  }

  function shortDate(d) {
    var s = String(d || '');
    return s ? s.replace(/-/g, '.') : '';
  }

  function miniCard(row, rounds) {
    var n = rounds.length;
    var pts = [], last = null;
    rounds.forEach(function (r, i) {
      var v = (r.indexes || {})[row.key];
      if (v === null || v === undefined || isNaN(v)) { pts.push(null); return; }
      v = Number(v);
      pts.push({ i: i, v: v, step: (last === null ? null : v - last) });
      last = v;
    });
    var have = pts.filter(Boolean);
    if (!have.length) return '';
    var now = have[have.length - 1].v;
    var prev = have.length > 1 ? have[have.length - 2].v : null;
    var lastIdx = have[have.length - 1].i;
    var d = prev === null ? null : now - prev;
    var better = d === null ? null : (row.good === 'low' ? d < 0 : d > 0);
    var cls = (d === null || d === 0) ? 'is-flat' : (better ? 'is-good' : 'is-warn');
    var badge = d === null ? '첫 기록' : (d === 0 ? '변화 없음'
      : ((d > 0 ? '▲' : '▼') + Math.abs(d) + (better ? ' 좋아짐' : ' 살펴봄')));

    function X(i, cnt) { return cnt <= 1 ? 75 : 10 + i * (130 / (cnt - 1)); }
    function Y(v) { return 40 - Math.max(0, Math.min(100, Number(v))) * 0.28; }

    var segs = [], cur = [];
    pts.forEach(function (p) {
      if (!p) { if (cur.length) segs.push(cur); cur = []; return; }
      cur.push(p);
    });
    if (cur.length) segs.push(cur);

    var aria = row.name + ' 회차별 추이: ' + rounds.map(function (r, i) {
      var v = (r.indexes || {})[row.key];
      return (i + 1) + '회차 ' + ((v === null || v === undefined) ? '응답 없음' : v + '점');
    }).join(', ');

    var svg = '<svg class="cj-la-spark" viewBox="0 0 150 56" role="img" aria-label="' + esc(aria) + '">' +
      '<line x1="8" y1="40" x2="142" y2="40" stroke="rgba(70,54,42,.16)" stroke-width="1"/>' +
      '<line x1="8" y1="26" x2="142" y2="26" stroke="rgba(59,82,73,.22)" stroke-width="1" stroke-dasharray="2 3"/>';
    segs.forEach(function (seg) {
      if (seg.length < 2) return;
      svg += '<polyline fill="none" stroke="#7E9688" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" points="' +
        seg.map(function (p) { return X(p.i, n).toFixed(1) + ',' + Y(p.v).toFixed(1); }).join(' ') + '"/>';
    });
    pts.forEach(function (p) {
      if (!p) return;
      var x = X(p.i, n), y = Y(p.v);
      var col = (p.step === null || p.step === 0) ? '#9A8574'
        : ((row.good === 'low' ? p.step < 0 : p.step > 0) ? '#2F6B4F' : '#C0603A');
      var isLast = p.i === lastIdx;
      svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (isLast ? 3.2 : 2.3) +
        '" fill="' + col + '" stroke="#FFFCF7" stroke-width="1"/>';
      var anchor = p.i === 0 ? 'start' : (p.i === n - 1 ? 'end' : 'middle');
      var tx = p.i === 0 ? Math.max(7, x - 1) : (p.i === n - 1 ? Math.min(143, x + 1) : x);
      if (n <= 4 || isLast || p.i === 0) {
        svg += '<text x="' + tx.toFixed(1) + '" y="' + (y - 4.5).toFixed(1) + '" text-anchor="' + anchor +
          '" font-size="8" font-weight="' + (isLast ? '700' : '600') + '" fill="#3A3A34">' + p.v + '</text>';
      }
      svg += '<text x="' + x.toFixed(1) + '" y="52" text-anchor="' + anchor +
        '" font-size="7" fill="#8A7A6C">' + (p.i + 1) + '회</text>';
    });

    return '<div class="cj-la-tcard">' +
      '<div class="cj-la-trow"><span class="cj-la-tname">' + esc(row.name) + '</span>' +
        '<b>' + now + '</b><i class="cj-la-tbadge ' + cls + '">' + badge + '</i></div>' + svg + '</div>';
  }

  function trendHtml() {
    var data = trendData();
    if (!data) return '';
    var rounds = data.rounds;
    var rows = data.level === 'adult' ? TREND_ROWS.adult : TREND_ROWS.kid;
    var cards = rows.map(function (r) { return miniCard(r, rounds); }).join('');
    if (!cards) return '';
    var who = data.name ? esc(data.name) + ' 님' : '이 기기에 남은';
    var when = [shortDate(rounds[0].date), shortDate(rounds[rounds.length - 1].date)].filter(Boolean).join(' → ');
    return '<section class="cj-la-trend">' +
      '<p class="cj-la-trend-eyebrow">🌱 회차별 변화 요약</p>' +
      '<h3>' + who + '의 지수 추이</h3>' +
      '<p class="cj-la-trend-note">' + esc(when) + ' · ' + rounds.length + '회 기록 · 불안지수는 내려갈 때, 나머지는 올라갈 때 초록색</p>' +
      '<div class="cj-la-tgrid">' + cards + '</div>' +
    '</section>';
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
    return notice + trendHtml() + '<ul class="cj-la-list">' + rows + '</ul>';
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
