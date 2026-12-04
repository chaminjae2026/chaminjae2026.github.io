/* ============================================================
   참인재미래교육협회 — 나눔 상담 · 사전 설문 운영자 전용 잠금 (2026-12-05)

   최금란 님 지시(2026-12-05):
     “기존 깊은 설문은 본부장 등 관리자만 들어가서 작성해 보게 하되,
      일반 공개 배포는 막아 두고 테스트를 충분히 해 보자.”

   · 인증은 이미 쓰고 있는 운영자 비밀번호 그대로입니다.
     assets/admin-code.js · assets/academy.js · code-issue.html 과 같은
     저장 키 cjAdminUnlockedV1, 같은 FNV-1a 해시 0x6c14ea93.
     → 코드발급기·자료실·나눔상담 중 어디서든 한 번 인증한 기기에서는
       나눔 상담 신청 위젯과 survey.html 이 지금처럼 그대로 열립니다.
   · 인증하지 않은 기기(일반 방문자)에게는:
       index.html   — 나눔 상담 카드는 그대로 두고, 카드를 펼치면
                      안내 화면 + 운영자 인증 (신청 위젯은 감춤)
       survey.html  — 설문 화면 전체 대신 안내 화면 + 운영자 인증
       branch/ · gwanak/ — ‘온라인 결과지’ 카드 안에 작은 안내 + 운영자 인증
   · 안내 화면에는 늘 ‘🌤️ 오늘의 내 마음 날씨’(weather.html)로 가는 길을 둡니다.
   · 비밀번호 자체는 이 파일에 들어 있지 않습니다(해시만 비교).
   ============================================================ */
(function (global) {
  'use strict';

  var doc = global.document;
  if (!doc) return;
  if (global.CJSosLock) return;

  var PASS_HASH = 0x6c14ea93;          /* 운영자 비밀번호 (admin-code.js 와 동일) */
  var LS_AUTH = 'cjAdminUnlockedV1';   /* 이 기기 기억 — localStorage */
  var SS_AUTH = 'cjIssueUnlockedV1';   /* code-issue.html 세션 키 (호환) */
  var memory = {};

  /* ── 작은 도구들 ───────────────────────────────────────── */
  function hashStr(t) {
    var h = 0x811c9dc5;
    for (var i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  /* 사생활 보호 모드처럼 저장이 막힌 브라우저에서도 화면이 멈추지 않게 */
  function storeGet(kind, key) {
    try {
      var s = global[kind];
      if (s) { var v = s.getItem(key); if (v != null) return v; }
    } catch (e) { /* 무시 */ }
    return memory[kind + ':' + key] == null ? null : memory[kind + ':' + key];
  }
  function storeSet(kind, key, val) {
    try { var s = global[kind]; if (s) s.setItem(key, val); } catch (e) { /* 무시 */ }
    memory[kind + ':' + key] = val;
  }

  function isUnlocked() {
    if (storeGet('localStorage', LS_AUTH) === '1') return true;
    /* 예전 code-issue.html 에서 이 탭에서만 연 인증도 이어받습니다. */
    if (storeGet('sessionStorage', SS_AUTH) === '1') {
      storeSet('localStorage', LS_AUTH, '1');
      return true;
    }
    return false;
  }
  function rememberAuth() {
    storeSet('localStorage', LS_AUTH, '1');
    storeSet('sessionStorage', SS_AUTH, '1');
  }

  /* 이 스크립트가 놓인 자리 — index(assets/…)와 branch(../assets/…) 모두 대응 */
  var BASE = (function () {
    var s = doc.currentScript;
    if (!s) {
      var list = doc.getElementsByTagName('script');
      for (var i = list.length - 1; i >= 0; i--) {
        if (/sos-lock\.js/.test(list[i].src || '')) { s = list[i]; break; }
      }
    }
    var src = s ? String(s.src || '') : '';
    if (!src) return 'assets/';
    return src.replace(/sos-lock\.js(\?.*)?$/, '');
  })();
  var ROOT = BASE.replace(/assets\/$/, '');   /* '' 또는 '../' */
  var WEATHER_HREF = ROOT + 'weather.html';
  var HOME_HREF = ROOT + 'index.html';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── 화면 조각 ─────────────────────────────────────────── */
  var LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="5" y="10.4" width="14" height="9.4" rx="2.4"/><path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4"/>' +
    '<circle cx="12" cy="15.1" r="1.3" fill="currentColor" stroke="none"/></svg>';

  var BRAND_MARK = '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M32 50c0-13 6-21 18-25-1 14-7 22-18 25z" fill="#4E6B5E"/>' +
    '<path d="M32 50c0-9-5-16-15-19 1 11 6 17 15 19z" fill="#C67D53"/>' +
    '<path d="M32 50V30" stroke="#3B5249" stroke-width="2.4" stroke-linecap="round"/></svg>';

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function weatherLink() {
    return '<a class="cjl-weather" href="' + esc(WEATHER_HREF) + '">' +
      '<span class="cjl-weather-icon" aria-hidden="true">🌤️</span>' +
      '<span class="cjl-weather-text"><b>오늘의 내 마음 날씨</b>' +
      '<small>1분 응원 편지 · 로그인 없이</small></span>' +
      '<span class="cjl-weather-go">바로 가기 ' + ARROW + '</span></a>';
  }

  function opsForm(idp) {
    var pid = 'cjl-pass-' + idp;
    return '<form class="cjl-form" novalidate>' +
      '<label for="' + pid + '" class="cjl-sr" style="position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0">운영자 비밀번호</label>' +
      '<input class="cjl-input" id="' + pid + '" type="password" inputmode="text" autocomplete="current-password" placeholder="운영자 비밀번호">' +
      '<button class="cjl-btn" type="submit">열기</button>' +
      '</form>' +
      '<p class="cjl-err" role="alert" hidden></p>';
  }

  /* 비밀번호 확인 — 맞으면 이 기기에 기억하고 onOk 를 부릅니다. */
  function bindForm(scope, onOk) {
    var form = scope.querySelector('.cjl-form');
    var input = scope.querySelector('.cjl-input');
    var err = scope.querySelector('.cjl-err');
    if (!form || !input) return;
    form.addEventListener('submit', function (e) {
      if (e) e.preventDefault();
      var val = String(input.value || '').trim();
      if (hashStr(val) === PASS_HASH) {
        rememberAuth();
        if (err) { err.hidden = true; err.textContent = ''; }
        onOk();
        return;
      }
      if (err) {
        err.textContent = val
          ? '비밀번호가 맞지 않습니다. 협회에서 받으신 번호를 다시 확인해 주세요.'
          : '운영자 비밀번호를 넣어 주세요.';
        err.hidden = false;
      }
      try { input.select(); } catch (e2) { /* 무시 */ }
    });
    input.addEventListener('input', function () {
      if (err) { err.hidden = true; err.textContent = ''; }
    });
  }

  function fullPanel(tag, id) {
    var wrap = doc.createElement('div');
    wrap.id = id;
    wrap.className = 'cjl-panel cjl-panel--page';
    wrap.innerHTML =
      '<div class="cjl-card">' +
        '<p class="cjl-brandline">' + BRAND_MARK + ' 참인재미래교육협회 · 나눔 상담</p>' +
        '<' + tag + ' class="cjl-title">지금은 더 따뜻한 동행을 위해<br>점검·준비 중이에요.</' + tag + '>' +
        '<p class="cjl-lead">가벼운 마음 체크는 <b>‘오늘의 내 마음 날씨’</b>에서 먼저 만나 보실 수 있어요.</p>' +
        weatherLink() +
        '<div class="cjl-ops">' +
          '<p class="cjl-ops-label">' + LOCK_ICON + ' 운영자(본부장 · 관리자) 전용 테스트</p>' +
          opsForm(id) +
          '<p class="cjl-note">인증하시면 이 기기에서 나눔 상담 신청과 사전 설문을 그대로 시험해 보실 수 있어요. 비밀번호를 잊으셨다면 협회(<a href="tel:024938899">02-493-8899</a>)로 알려 주세요.</p>' +
        '</div>' +
        '<a class="cjl-home" href="' + esc(HOME_HREF) + '">홈페이지 둘러보기</a>' +
      '</div>';
    return wrap;
  }

  function cardPanel(id) {
    var wrap = doc.createElement('div');
    wrap.id = id;
    wrap.className = 'cjl-panel cjl-panel--card';
    wrap.innerHTML =
      '<div class="cjl-card">' +
        '<p class="cjl-eyebrow">CHAMINJAE · 나눔 상담</p>' +
        '<h3 class="cjl-title">지금은 더 따뜻한 동행을 위해<br>점검·준비 중이에요.</h3>' +
        '<p class="cjl-lead">가벼운 마음 체크는 <b>‘오늘의 내 마음 날씨’</b>에서 먼저 만나 보실 수 있어요.</p>' +
        weatherLink() +
        '<div class="cjl-ops">' +
          '<p class="cjl-ops-label">' + LOCK_ICON + ' 운영자(본부장 · 관리자) 전용 테스트</p>' +
          opsForm(id) +
          '<p class="cjl-note">인증하시면 이 기기에서 기존 나눔 상담 신청과 사전 설문을 그대로 시험해 보실 수 있어요. 비밀번호를 잊으셨다면 협회(<a href="tel:024938899">02-493-8899</a>)로 알려 주세요.</p>' +
        '</div>' +
      '</div>';
    return wrap;
  }

  function inlineNote() {
    var wrap = doc.createElement('div');
    wrap.className = 'cjl-inline';
    wrap.innerHTML =
      '<p class="cjl-inline-text"><b>지금은 더 따뜻한 동행을 위해 점검·준비 중이에요.</b> ' +
      '사전 설문은 본부장·관리자만 열어 시험해 볼 수 있습니다. 가벼운 마음 체크는 ' +
      '<a href="' + esc(WEATHER_HREF) + '">오늘의 내 마음 날씨</a>에서 먼저 만나 보세요.</p>' +
      '<details class="cjl-inline-ops">' +
        '<summary>' + '운영자(본부장 · 관리자) 전용 테스트 열기' + '</summary>' +
        opsForm('inline') +
        '<p class="cjl-note">인증하시면 이 기기에서 위의 사전 설문을 그대로 열어 볼 수 있어요.</p>' +
      '</details>';
    return wrap;
  }

  /* ── 1) index.html — 나눔 상담 카드 ────────────────────── */
  function initWidgetLock() {
    var sec = doc.getElementById('sos');
    if (!sec) return false;
    var body = sec.querySelector('.acc-body');
    if (!body) return false;

    var panel = cardPanel('cjl-sos-panel');
    body.insertBefore(panel, body.firstChild);

    var current = null;
    function apply(force) {
      var locked = !isUnlocked();
      if (locked === current && !force) return;
      current = locked;
      sec.classList.toggle('cjl-sos-locked', locked);
      panel.hidden = !locked;
    }
    bindForm(panel, function () { apply(true); });
    apply(true);

    /* 코드발급기·자료실에서 같은 화면에 인증했을 때도 바로 따라갑니다.
       (다른 탭에서 인증한 경우는 storage 이벤트로) */
    doc.addEventListener('click', function () { apply(); }, true);
    doc.addEventListener('focusin', function () { apply(); }, true);
    global.addEventListener('storage', function () { apply(); });
    doc.addEventListener('visibilitychange', function () { if (!doc.hidden) apply(); });
    return true;
  }

  /* ── 2) survey.html — 설문 전체 ────────────────────────── */
  function initSurveyLock() {
    if (!doc.getElementById('sv-gate')) return false;
    var html = doc.documentElement;

    if (isUnlocked()) {
      html.classList.remove('cjl-ops-off');
      html.classList.add('cjl-ops-on');
      return true;
    }

    html.classList.add('cjl-ops-off');
    var panel = fullPanel('h1', 'cjl-ops-lock');
    (doc.body || html).appendChild(panel);
    bindForm(panel, function () {
      /* 인증되면 새로 열어, 설문은 원래 흐름(인증 코드 → 설문)대로 시작합니다. */
      try { global.location.reload(); }
      catch (e) { html.classList.remove('cjl-ops-off'); }
    });
    return true;
  }

  /* ── 3) branch/ · gwanak/ — ‘온라인 결과지’ 카드 ───────── */
  function initConsultLock() {
    if (doc.querySelector('[data-sos-widget]')) return false;
    var actions = doc.querySelector('#consult .consult-card--main .consult-actions');
    if (!actions || !actions.parentNode) return false;

    var note = inlineNote();
    actions.parentNode.insertBefore(note, actions);

    var current = null;
    function apply(force) {
      var locked = !isUnlocked();
      if (locked === current && !force) return;
      current = locked;
      note.hidden = !locked;
    }
    bindForm(note, function () { apply(true); });
    apply(true);

    doc.addEventListener('click', function () { apply(); }, true);
    doc.addEventListener('focusin', function () { apply(); }, true);
    global.addEventListener('storage', function () { apply(); });
    doc.addEventListener('visibilitychange', function () { if (!doc.hidden) apply(); });
    return true;
  }

  function start() {
    if (initSurveyLock()) return;
    if (initWidgetLock()) return;
    initConsultLock();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  global.CJSosLock = {
    isUnlocked: isUnlocked,
    start: start
  };

})(window);
