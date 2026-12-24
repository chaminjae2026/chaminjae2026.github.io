/* ============================================================
   참인재미래교육협회 — 함께 걷는 참인재 나눔 상담 위젯 (2026-11-30 개편)

   금란 님 요청으로 '심플한 1차 → 2차 구조'로 다시 만들었습니다.

   1차 · 서면 만남 (기본 화면)
     성함 · 연락처 · 이메일(선택) · 구분 · 나누고 싶은 이야기(선택) · 동의만 받고
     바로 survey.html 의 1차 편지형 결과지(사전 설문)로 이어집니다.
     날짜·시간을 고르느라 막히지 않습니다.

   2차 · 다음 걸음 (세 갈래 중 하나)
     ① 2차 심층 서면상담  survey.html?stage=2&code=…  → 2차 심층 서면상담 편지형 결과지
     ② 잠시 멈추기 · 응원 안부 편지  주기(1주/2주/1달/6개월)와 수신처를 골라 신청
        → FormSubmit 으로 [응원편지 신청 · 주기] 접수 (지부는 _cc)
        · 이 화면 안에 '대면상담 약속 잡기' 버튼을 늘 함께 둔다.
     ③ 대면상담 약속 잡기  CLS 학원 일정 연동 날짜·시간 선택
        (BOOKED_SLOTS · FIXED_BLOCKED · CLOSED_DATES · 3시간 전 규칙 그대로)

   · 지역본부 페이지에서 쓰이면 ?branch=<id> 를 읽어 본부장 메일(_cc)을 함께 넘깁니다.
     (2026-12-03 — 사전 설문 코드는 주소에 싣지 않습니다. code-issue.html 발급 코드 사용)
   · 접수는 모두 FormSubmit(chaminjae.office@gmail.com)으로 갑니다.
   ============================================================ */
(function () {
  'use strict';

  /* 협회 메일로 접수하는 FormSubmit 엔드포인트 (서버·회원가입 없이 동작) */
  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';
  var IS_TEST = /(?:^|[?&])test=1(?:&|$)/.test(location.search);
  var TEST_TAG = IS_TEST ? '[테스트] ' : '';

  var STORAGE_KEY = 'chaminjaeReservation';
  var WEEKDAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

  /* ── 지역본부 연결 ───────────────────────────────────
     ?branch=bucheon 처럼 들어오면 지부 코드와 본부장 메일을 함께 씁니다.
     예시(demo) 지역은 실제 전송하지 않습니다. */
  var BRANCHES = {
    gwanak:  { name: '관악지역본부', org: '쏘윌아이', email: '', demo: true },
    bucheon: { name: '부천지역본부', org: '정직수학보습학원', head: '임유정', email: 'studyroom777@naver.com', demo: false },
    nowon:   { name: '노원지역본부', org: '참인재미래교육협회 노원지역본부', head: '김건희', email: 'na700101@naver.com', demo: false }
  };
  var BRANCH = (function () {
    try {
      var key = (new URLSearchParams(location.search).get('branch') || '').trim().toLowerCase();
      if (!key) return null;
      if (BRANCHES[key]) return BRANCHES[key];
      return { name: '지역본부', email: '', demo: true, key: key };
    } catch (e) { return null; }
  })();
  var BRANCH_KEY = (function () {
    try { return (new URLSearchParams(location.search).get('branch') || '').trim().toLowerCase(); }
    catch (e) { return ''; }
  })();
  /* 2026-12-03 — 고정 코드(CMJ2026 · CMJ-<지역>)는 폐지했습니다.
     설문 입장은 code-issue.html 이 발급한 무작위 코드로만 가능합니다. */
  var BRANCH_CC = (BRANCH && !BRANCH.demo && BRANCH.email &&
    !/@example\.(com|net|org)$/i.test(BRANCH.email)) ? BRANCH.email : '';

  /* ── 협회 상담 운영 시간 (30분 단위) ────────────────── */
  var HOURS = {
    weekday: { label: '평일', start: '10:00', end: '19:00' },
    saturday: { label: '토요일', start: '10:00', end: '17:00' }
  };

  /* 고정 제외 시간 — 학원 정규 수업·예약으로 협회 상담을 열 수 없는 시간 (0=일 … 6=토) */
  var FIXED_BLOCKED = {
    2: ['15:30', '16:00'],
    3: ['14:30', '15:00'],
    4: ['15:30', '16:00'],
    5: ['14:30', '15:00']
  };

  /* 학원 휴무일(종일 마감) — 성탄절 휴무 (2026-12-25), 겨울방학 휴강 (2026-12-31 ~ 2027-01-03) */
  var CLOSED_DATES = {
    '2026-12-25': '성탄절 휴무',
    '2026-12-31': '겨울방학 휴강',
    '2027-01-01': '겨울방학 휴강',
    '2027-01-02': '겨울방학 휴강',
    '2027-01-03': '겨울방학 휴강'
  };

  /* 날짜별 예약(마감) 슬롯 — 학원 네이버 예약과 동기화할 때 여기에 넣고 뺍니다. */
  var BOOKED_SLOTS = {
    '2026-11-30': ['16:00'],
    '2026-12-01': ['14:30'],
    '2026-12-02': ['13:30'],
    '2026-12-04': ['10:00', '10:30', '15:30', '16:00'],
    '2026-12-07': ['18:30'],
    '2026-12-11': ['16:30'],
    '2026-12-12': ['17:00'],
    '2026-12-17': ['17:30', '18:00'],
    '2026-12-21': ['18:00', '18:30'],
    '2026-12-24': ['18:30'],
    '2026-12-30': ['18:00']
  };

  var LEAD_MINUTES = 180;      /* 오늘 예약은 지금부터 3시간 뒤 시간부터 */
  var HORIZON_DAYS = 21;       /* 오늘부터 3주 안에서 고릅니다 */
  var MAX_DATES = { weekday: 6, saturday: 3 };
  var STEP = 30;

  /* ── 작은 도우미 ──────────────────────────────────────── */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function toMinutes(time) {
    var p = String(time).split(':');
    return Number(p[0]) * 60 + Number(p[1]);
  }
  function toTime(minutes) { return pad2(Math.floor(minutes / 60)) + ':' + pad2(minutes % 60); }
  function startOfDay(date) { return new Date(date.getFullYear(), date.getMonth(), date.getDate()); }
  function isSameDay(a, b) { return dateKey(a) === dateKey(b); }
  function typeOfDate(date) {
    var w = date.getDay();
    if (w === 6) return 'saturday';
    if (w === 0) return null;
    return 'weekday';
  }
  function dateKey(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }
  function weekdayLong(date) { return WEEKDAY_NAMES[date.getDay()] + '요일'; }
  function dateLabelLong(date) {
    return date.getFullYear() + '년 ' + (date.getMonth() + 1) + '월 ' + date.getDate() + '일 ' + weekdayLong(date);
  }
  function dateLabelShort(date) {
    return pad2(date.getMonth() + 1) + '/' + pad2(date.getDate()) + '(' + WEEKDAY_NAMES[date.getDay()] + ')';
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function nowStamp() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
      pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function newRef() { return 'CJ' + Date.now().toString(36).toUpperCase(); }
  function digitsOf(s) { return String(s || '').replace(/[^0-9]/g, ''); }
  function phoneOk(s) { return /^0\d{8,10}$/.test(digitsOf(s)); }
  function emailOk(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || '').trim()); }

  /* thankyou: 위젯 안에서 완료 화면을 보여 주고, 재신청을 막습니다. */
  var slotCache = {};
  function slotsOf(type) {
    if (slotCache[type]) return slotCache[type];
    var list = [];
    for (var m = toMinutes(HOURS[type].start); m <= toMinutes(HOURS[type].end); m += STEP) list.push(toTime(m));
    slotCache[type] = list;
    return list;
  }
  function slotState(date, type, time) {
    var key = dateKey(date);
    if (CLOSED_DATES[key]) return 'closed';
    if ((BOOKED_SLOTS[key] || []).indexOf(time) >= 0) return 'booked';
    if ((FIXED_BLOCKED[date.getDay()] || []).indexOf(time) >= 0) return 'blocked';
    if (isSameDay(date, new Date())) {
      var now = new Date();
      var limit = now.getHours() * 60 + now.getMinutes() + LEAD_MINUTES;
      if (toMinutes(time) < limit) return 'past';
    }
    return 'open';
  }
  function openSlots(date, type) {
    return slotsOf(type).filter(function (time) { return slotState(date, type, time) === 'open'; });
  }
  function buildDates() {
    var today = startOfDay(new Date());
    var list = { weekday: [], saturday: [] };
    for (var i = 0; i < HORIZON_DAYS; i++) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      var type = typeOfDate(d);
      if (!type) continue;
      if (CLOSED_DATES[dateKey(d)]) continue;
      if (list[type].length >= MAX_DATES[type]) continue;
      if (!isSameDay(d, today) && !openSlots(d, type).length) continue;
      list[type].push(d);
    }
    return list;
  }
  function closedNotice() {
    var today = startOfDay(new Date());
    var horizon = new Date(today.getFullYear(), today.getMonth(), today.getDate() + HORIZON_DAYS);
    var runs = [], cur = null;
    for (var d = new Date(today); d < horizon; d.setDate(d.getDate() + 1)) {
      var day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      if (!CLOSED_DATES[dateKey(day)]) continue;
      if (cur && cur.reason === CLOSED_DATES[dateKey(day)] && Math.round((day - cur.end) / 86400000) === 1) cur.end = day;
      else { cur = { start: day, end: day, reason: CLOSED_DATES[dateKey(day)] }; runs.push(cur); }
    }
    if (!runs.length) return '';
    var labels = runs.map(function (run) {
      var s = (run.start.getMonth() + 1) + '/' + run.start.getDate() + '(' + WEEKDAY_NAMES[run.start.getDay()] + ')';
      if (run.end.getTime() === run.start.getTime()) return s + ' ' + run.reason;
      return s + '~' + (run.end.getMonth() + 1) + '/' + run.end.getDate() + '(' + WEEKDAY_NAMES[run.end.getDay()] + ') ' + run.reason;
    });
    return labels.join(', ') + '. 이 기간에는 상담을 받지 않습니다.';
  }

  /* ── 사전 설문 주소 ────────────────────────────────────
     2026-12-03 — 코드(code)는 주소에 싣지 않습니다.
     설문은 늘 인증 화면부터 열리고, 본부장님·원장님이 발급한
     무작위 코드(code-issue.html)를 직접 적어야 들어갑니다. */
  function surveyUrl(params) {
    var q = new URLSearchParams();
    Object.keys(params || {}).forEach(function (k) { if (params[k]) q.set(k, params[k]); });
    if (BRANCH_KEY) q.set('branch', BRANCH_KEY);
    if (IS_TEST) q.set('test', '1');
    return 'survey.html?' + q.toString();
  }

  function saveReservation(info) {
    var payload = { type: 'reservation', version: 2, savedAt: new Date().toISOString(), reservation: info };
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); return true; }
    catch (e) { return false; }
  }

  /* ── 접수 전송 (FormSubmit) ──────────────────────────── */
  function postOnce(form) {
    var ctrl = null, timer = null;
    if (typeof AbortController === 'function') {
      ctrl = new AbortController();
      timer = window.setTimeout(function () { ctrl.abort(); }, 12000);
    }
    return fetch(MAIL_ENDPOINT, {
      method: 'POST', body: form, redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) window.clearTimeout(timer);
      if (!res.ok) throw new Error('http-' + res.status);
      return res.text();
    }).then(function (text) {
      var data;
      try { data = JSON.parse(text); } catch (e) { throw new Error('bad-response'); }
      if (!(data && (data.success === true || data.success === 'true'))) {
        throw new Error((data && (data.message || data.error)) || 'send-failed');
      }
      return data;
    }, function (err) {
      if (timer) window.clearTimeout(timer);
      throw err;
    });
  }

  /* 휴대폰 네트워크가 잠깐 끊겨도 접수가 사라지지 않도록 한 번 더 보냅니다. */
  function postToBackend(payload) {
    var form = new URLSearchParams();
    Object.keys(payload).forEach(function (key) {
      var v = payload[key];
      form.append(key, v === undefined || v === null ? '' : String(v));
    });
    return postOnce(form)['catch'](function (err) {
      return new Promise(function (resolve) {
        window.setTimeout(function () { resolve(); }, 900);
      }).then(function () { return postOnce(form); })['catch'](function () { throw err; });
    });
  }

  /* 접수가 늦어질 때 버튼만 '보내고 있습니다…'로 멈춰 있으면 화면이 멈춘 줄 알고
     다시 누르게 됩니다. 기다리는 동안 안내 문구를 단계로 바꿔 보여 줍니다. */
  function holdStatus(el, text, slowText, slowMs) {
    if (!el) return { stop: function () { } };
    el.hidden = false;
    el.className = 'sos-status is-info';
    el.textContent = text;
    var timer = window.setTimeout(function () {
      if (el.hidden) return;
      el.textContent = slowText;
    }, slowMs || 6000);
    return {
      stop: function (cls, html) {
        window.clearTimeout(timer);
        if (!cls) { el.hidden = true; el.innerHTML = ''; return; }
        el.hidden = false;
        el.className = 'sos-status ' + cls;
        el.innerHTML = html;
      }
    };
  }

  /* ── 위젯 초기화 ─────────────────────────────────────── */
  function initWidget(root) {
    var state = {
      mode: 'first',            /* first | second */
      path: '',                 /* deep | encourage | meeting */
      period: '',               /* 응원 편지 주기 */
      type: 'weekday', date: null, time: null,
      meetingCat: '', busy: false
    };

    var dates = buildDates();
    var $ = function (sel) { return root.querySelector(sel); };
    var $$ = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };

    /* 패널 */
    var panes = $$('[data-sos-pane]');
    var modeBtns = $$('[data-sos-mode]');
    var pathHeads = $$('[data-sos-path]');
    var pathBodies = $$('[data-sos-body]');
    var doneEl = $('[data-sos-panel="done"]');

    /* 1차 */
    var fName = $('[data-sos-first-name]');
    var fPhone = $('[data-sos-first-phone]');
    var fEmail = $('[data-sos-first-email]');
    var fMemo = $('[data-sos-first-memo]');
    var fConsent = $('[data-sos-first-consent]');
    var fCats = $('[data-sos-first-cats]');
    var fError = $('[data-sos-first-error]');
    var letterBtn = $('[data-sos-letter]');
    var firstCat = '';

    /* 2차 · 2차 심층 서면상담 */
    var deepLink = $('[data-sos-deep]');

    /* 2차 · 응원 편지 */
    var ePeriods = $('[data-sos-periods]');
    var eEmail = $('[data-sos-enc-email]');
    var ePhone = $('[data-sos-enc-phone]');
    var eName = $('[data-sos-enc-name]');
    var eConsent = $('[data-sos-enc-consent]');
    var eError = $('[data-sos-enc-error]');
    var eSubmit = $('[data-sos-encourage]');
    var eStatus = $('[data-sos-enc-status]');

    /* 2차 · 대면 */
    var datesEl = $('[data-sos-dates]');
    var slotsEl = $('[data-sos-slots]');
    var summaryEl = $('[data-sos-summary]');
    var mName = $('[data-sos-name]');
    var mPhone = $('[data-sos-phone]');
    var mEmail = $('[data-sos-email]');
    var mMemo = $('[data-sos-memo]');
    var mConsent = $('[data-sos-consent]');
    var mCats = $('[data-sos-cats]');
    var mError = $('[data-sos-error]');
    var mSubmit = $('[data-sos-meeting]');
    var mStatus = $('[data-sos-meeting-status]');
    var meetingCat = '';

    /* ── 화면 전환 ─────────────────────────────────────── */
    function setMode(mode, path) {
      state.mode = mode;
      if (path !== undefined) state.path = path;
      modeBtns.forEach(function (b) {
        var on = b.getAttribute('data-sos-mode') === mode;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });
      panes.forEach(function (p) { p.hidden = p.getAttribute('data-sos-pane') !== mode; });
      if (doneEl) doneEl.hidden = true;
      if (mode === 'second' && state.path) openPath(state.path, true);
      if (mode === 'first' && state.path) openPath('', true);
    }

    function openPath(path, silent) {
      state.path = path;
      pathHeads.forEach(function (h) {
        var on = h.getAttribute('data-sos-path') === path;
        h.setAttribute('aria-expanded', on ? 'true' : 'false');
        var card = h.closest ? h.closest('[data-sos-card]') : null;
        if (card) card.classList.toggle('is-open', on);
        var mark = h.querySelector('.sos-path-arrow');
        if (mark) mark.textContent = on ? '−' : '＋';
      });
      pathBodies.forEach(function (b) { b.hidden = b.getAttribute('data-sos-body') !== path; });
      /* #sos-meeting 해시나 결과지 링크로 바로 들어와도 날짜·시간이 그려지도록,
         아직 그리지 않았으면 조용한 전환에서도 한 번 그립니다. */
      if (path === 'meeting' && (!silent || !datesEl || !datesEl.children.length)) renderMeeting(true);
      if (!silent && path) {
        var card = root.querySelector('[data-sos-card="' + path + '"]');
        if (card) {
          window.setTimeout(function () {
            try {
              var r = card.getBoundingClientRect();
              if (r.top < 70 || r.bottom > window.innerHeight) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } catch (e) { /* 무시 */ }
          }, 60);
        }
      }
    }

    function applyHash() {
      var h = String(location.hash || '').replace(/^#/, '').toLowerCase();
      if (h === 'sos-encourage' || h === 'sos-letter') setMode('second', 'encourage');
      else if (h === 'sos-meeting' || h === 'sos-time') setMode('second', 'meeting');
      else if (h === 'sos-deep') setMode('second', 'deep');
      else if (h === 'sos-second') setMode('second', '');
      else if (h === 'sos') setMode('first', '');
    }

    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var mode = b.getAttribute('data-sos-mode');
        setMode(mode, mode === 'first' ? '' : state.path);
        if (mode === 'second' && !state.path) openPath('', true);
      });
    });
    pathHeads.forEach(function (h) {
      h.addEventListener('click', function () {
        var p = h.getAttribute('data-sos-path');
        openPath(state.path === p ? '' : p);
      });
    });

    /* 이미 1차 서면상담을 마친 분 — 성함·연락처를 다시 받지 않고 바로 2단계(2차) 화면으로 (2026-12-03) */
    var skipFirst = $('[data-sos-skip-first]');
    if (skipFirst) skipFirst.addEventListener('click', function () {
      setMode('second', '');
      openPath('', true);
    });

    /* ── 1차 · 서면 만남 ──────────────────────────────── */
    if (fCats) {
      fCats.querySelectorAll('[data-sos-first-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          firstCat = b.getAttribute('data-sos-first-cat') || '';
          fCats.querySelectorAll('[data-sos-first-cat]').forEach(function (x) {
            x.setAttribute('aria-pressed', String(x === b));
          });
          syncFirst();
        });
      });
    }
    function firstProblems() {
      var p = [];
      if (!fName || !fName.value.trim()) p.push('성함');
      if (!fPhone || !fPhone.value.trim()) p.push('연락처');
      else if (!phoneOk(fPhone.value)) p.push('연락처 형식(예: 010-1234-5678)');
      if (!fEmail || !fEmail.value.trim()) p.push('이메일');
      else if (!emailOk(fEmail.value)) p.push('이메일 형식');
      if (!firstCat) p.push('구분');
      if (!fConsent || !fConsent.checked) p.push('개인정보 수집·이용 동의');
      return p;
    }
    function syncFirst() {
      var ready = firstProblems().length === 0 && !state.busy;
      if (letterBtn) {
        letterBtn.disabled = !ready;
        letterBtn.setAttribute('aria-disabled', ready ? 'false' : 'true');
      }
      if (fError && !fError.hidden && ready) fError.hidden = true;
    }
    [fName, fPhone, fEmail, fMemo].forEach(function (el) {
      if (el) el.addEventListener('input', syncFirst);
    });
    if (fConsent) fConsent.addEventListener('change', syncFirst);

    function goFirstLetter() {
      var problems = firstProblems();
      if (problems.length) {
        if (fError) {
          fError.hidden = false;
          fError.textContent = '확인이 필요한 항목: ' + problems.join(', ') + '.';
        }
        return;
      }
      var info = {
        mode: 'letter',
        name: fName.value.trim(),
        phone: fPhone.value.trim(),
        email: fEmail ? fEmail.value.trim() : '',
        category: firstCat,
        memo: fMemo ? fMemo.value.trim() : '',
        date: '', time: '', dateLabel: '',
        ref: newRef(),
        submittedAt: nowStamp()
      };
      var stored = saveReservation(info);
      var params = { from: 'letter' };
      if (!stored) {
        params.n = info.name; params.p = info.phone; params.c = info.category;
        if (info.email) params.e = info.email;
        if (info.memo) params.m = info.memo;
      }
      var next = surveyUrl(params);

      /* 예시 지역본부는 실제 전송 없이 그대로 넘어갑니다. */
      if (BRANCH && BRANCH.demo) { location.href = next; return; }

      /* 1차 서면 만남 신청도 협회 메일에 한 줄 남깁니다.
         (설문은 인증 코드를 넣어야 열리므로, 신청 자체가 어디에도 남지 않으면 안 됩니다) */
      state.busy = true;
      if (letterBtn) { letterBtn.disabled = true; letterBtn.textContent = '신청을 보내고 있습니다…'; }
      if (fError) fError.hidden = true;
      var payload = {
        _subject: TEST_TAG + '[1차 서면 만남 신청] ' + (info.name || '신청자') + ' (' + info.category + ')' +
          (BRANCH && !BRANCH.demo ? ' · ' + BRANCH.name : ''),
        _template: 'table',
        _captcha: 'false',
        '접수종류': '나눔 상담 1차 서면 만남 신청 (사전 설문 안내)',
        '접수번호': info.ref,
        '성함': info.name,
        '연락처': info.phone,
        '이메일': info.email || '(없음)',
        '구분': info.category,
        '상담메모': info.memo || '(없음)',
        '인증코드안내': '본부장님이 발급한 사전 설문 인증 코드를 문자로 보내 드립니다.',
        '접수시각': info.submittedAt,
        '접수경로': location.href
      };
      if (BRANCH_CC) { payload._cc = BRANCH_CC; payload['참조수신'] = BRANCH.name + ' ' + BRANCH_CC; }
      postToBackend(payload).then(function () {
        location.href = next;
      }, function () {
        state.busy = false;
        if (letterBtn) { letterBtn.disabled = false; letterBtn.textContent = '1차 편지형 결과지 받기 (사전 설문)'; }
        if (fError) {
          fError.hidden = false;
          fError.className = 'sos-status is-error';
          fError.innerHTML = '지금은 신청을 보내지 못했습니다. 잠시 후 다시 시도하시거나, 협회로 전화(<a href="tel:024938899">02-493-8899</a>)해 주세요. ' +
            '<a href="' + next + '">설문으로 계속하기</a>';
        }
      });
    }
    if (letterBtn) letterBtn.addEventListener('click', goFirstLetter);

    /* ── 2차 · ① 2차 심층 서면상담 ──────────────────────── */
    if (deepLink) deepLink.href = surveyUrl({ stage: '2', from: 'deep' });

    /* ── 2차 · ② 응원 안부 편지 ───────────────────────── */
    if (ePeriods) {
      ePeriods.querySelectorAll('[data-sos-period]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.period = b.getAttribute('data-sos-period') || '';
          ePeriods.querySelectorAll('[data-sos-period]').forEach(function (x) {
            x.setAttribute('aria-pressed', String(x === b));
          });
          syncEncourage();
        });
      });
    }
    function encProblems() {
      var p = [];
      if (!state.period) p.push('받을 주기');
      var email = eEmail ? eEmail.value.trim() : '';
      var phone = ePhone ? ePhone.value.trim() : '';
      if (!email) p.push('받으실 이메일');
      else if (!emailOk(email)) p.push('이메일 형식');
      if (phone && !phoneOk(phone)) p.push('연락처 형식');
      if (!eConsent || !eConsent.checked) p.push('개인정보 수집·이용 동의');
      return p;
    }
    function syncEncourage() {
      var ready = encProblems().length === 0 && !state.busy;
      if (eSubmit) {
        eSubmit.disabled = !ready;
        eSubmit.setAttribute('aria-disabled', ready ? 'false' : 'true');
      }
      if (eError && !eError.hidden && ready) eError.hidden = true;
    }
    [eEmail, ePhone, eName].forEach(function (el) { if (el) el.addEventListener('input', syncEncourage); });
    if (eConsent) eConsent.addEventListener('change', syncEncourage);

    function submitEncourage() {
      if (state.busy) return;
      var problems = encProblems();
      if (problems.length) {
        if (eError) {
          eError.hidden = false;
          eError.textContent = '확인이 필요한 항목: ' + problems.join(', ') + '.';
        }
        return;
      }
      state.busy = true;
      if (eSubmit) {
        eSubmit.disabled = true;
        eSubmit.setAttribute('aria-disabled', 'true');
        eSubmit.classList.add('is-sending');
        eSubmit.textContent = '신청을 보내고 있습니다…';
      }
      if (eError) eError.hidden = true;
      var hold = holdStatus(eStatus,
        '응원 편지 신청을 보내고 있습니다. 잠시만 기다려 주세요.',
        '접수 확인 중입니다. 화면을 닫지 마시고 조금만 더 기다려 주세요…', 6000);
      var name = eName ? eName.value.trim() : '';
      var email = eEmail ? eEmail.value.trim() : '';
      var phone = ePhone ? ePhone.value.trim() : '';
      var ref = newRef();
      var payload = {
        _subject: TEST_TAG + '[응원편지 신청 · ' + state.period + '] ' + (name || '신청자') +
          (BRANCH && !BRANCH.demo ? ' · ' + BRANCH.name : ''),
        _template: 'table',
        _captcha: 'false',
        '접수종류': '응원 안부 편지 신청',
        '받을주기': state.period,
        '성함': name || '(없음)',
        '수신이메일': email || '(없음)',
        '연락처': phone || '(없음)',
        '접수번호': ref,
        '접수시각': nowStamp(),
        '접수경로': location.href
      };
      if (BRANCH_CC) { payload._cc = BRANCH_CC; payload['참조수신'] = BRANCH.name + ' ' + BRANCH_CC; }
      postToBackend(payload).then(function () {
        state.busy = false;
        hold.stop();
        if (eSubmit) {
          eSubmit.classList.remove('is-sending');
          eSubmit.textContent = '응원 안부 편지 신청하기';
          eSubmit.setAttribute('aria-disabled', 'false');
        }
        showDone({
          kind: 'encourage',
          title: '응원 편지 신청이 접수되었습니다.',
          lede: '정하신 주기에 맞춰 따뜻한 편지를 보내 드립니다.',
          lines: [
            ['받을 주기', state.period],
            ['받으실 곳', email || phone],
            ['성함', name || '—'],
            ['접수', ref]
          ],
          note: '가벼운 날씨 인사와 좋은 글, 위로와 격려의 편지를 정한 주기에 맞춰 보내 드립니다. 마음이 바뀌시면 언제든 대면 상담으로 이어가실 수 있습니다.',
          info: { name: name, phone: phone, email: email }
        });
        syncEncourage();
      }, function () {
        state.busy = false;
        if (eSubmit) {
          eSubmit.classList.remove('is-sending');
          eSubmit.textContent = '응원 안부 편지 신청하기';
        }
        hold.stop('is-error', '지금은 접수를 보내지 못했습니다. 잠시 후 다시 시도하시거나, 협회로 전화(<a href="tel:024938899">02-493-8899</a>)해 주세요. 입력하신 내용은 이 화면에 그대로 남아 있습니다.');
        syncEncourage();
      });
    }
    if (eSubmit) eSubmit.addEventListener('click', submitEncourage);

    /* '대면 상담 신청하기' — 응원 편지 화면 안에서도 늘 바로 누를 수 있습니다. */
    $$('[data-sos-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        var to = b.getAttribute('data-sos-go');
        if (to === 'meeting') openPath('meeting');
        else if (to === 'encourage') openPath('encourage');
        else if (to === 'deep') openPath('deep');
      });
    });

    /* ── 2차 · ③ 대면 상담 (기존 일정 연동) ───────────── */
    function renderDates() {
      if (!datesEl) return;
      datesEl.innerHTML = '';
      var list = state.type ? dates[state.type] : [];
      list.forEach(function (date) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sos-date';
        var active = state.date && isSameDay(date, state.date);
        if (active) btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.setAttribute('data-date', dateKey(date));
        var md = document.createElement('span');
        md.className = 'sos-date-md';
        md.textContent = (date.getMonth() + 1) + '.' + date.getDate();
        var wd = document.createElement('span');
        wd.className = 'sos-date-wd';
        wd.textContent = '(' + WEEKDAY_NAMES[date.getDay()] + ')' + (isSameDay(date, new Date()) ? ' 오늘' : '');
        btn.appendChild(md); btn.appendChild(wd);
        btn.addEventListener('click', function () {
          state.date = date; state.time = null;
          renderDates(); renderSlots(); renderSummary(); syncMeeting();
        });
        datesEl.appendChild(btn);
      });
    }

    function renderSlots() {
      if (!slotsEl) return;
      slotsEl.innerHTML = '';
      if (!state.date) return;
      var grid = document.createElement('div');
      grid.className = 'sos-slot-grid';
      var anyOpen = false;
      slotsOf(state.type).forEach(function (time) {
        var st = slotState(state.date, state.type, time);
        if (st === 'past') return;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sos-slot';
        btn.setAttribute('data-time', time);
        var timeEl = document.createElement('span');
        timeEl.className = 'sos-slot-time';
        timeEl.textContent = time;
        btn.appendChild(timeEl);
        if (st === 'open') {
          anyOpen = true;
          var active = state.time === time;
          if (active) btn.classList.add('is-active');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.addEventListener('click', function () {
            state.time = time; renderSlots(); renderSummary(); syncMeeting();
          });
        } else {
          btn.classList.add('is-closed');
          btn.disabled = true;
          btn.setAttribute('aria-disabled', 'true');
          btn.setAttribute('title', st === 'booked' ? time + ' — 이미 예약이 찬 시간입니다' : time + ' — 학원 상담 일정으로 열 수 없는 시간입니다');
          var stateEl = document.createElement('span');
          stateEl.className = 'sos-slot-state';
          stateEl.textContent = '마감';
          btn.appendChild(stateEl);
        }
        grid.appendChild(btn);
      });
      slotsEl.appendChild(grid);
      if (!anyOpen) {
        var msg = document.createElement('p');
        msg.className = 'sos-widget-note sos-widget-note--alert';
        msg.textContent = isSameDay(state.date, new Date())
          ? '오늘 예약은 최소 3시간 전까지 가능해 마감되었습니다. 다음 날짜를 선택해 주세요.'
          : '이 날은 남은 상담 시간이 없습니다. 다른 날짜를 골라 주세요.';
        slotsEl.appendChild(msg);
      }
    }

    function renderSummary() {
      if (!summaryEl) return;
      var set = !!(state.date && state.time);
      summaryEl.classList.toggle('is-set', set);
      if (set) {
        summaryEl.innerHTML = '<strong>' + dateLabelLong(state.date) + ' ' + state.time + '</strong> <span>선택하신 일시로 대면 상담을 신청합니다.</span>';
      } else if (state.date) {
        summaryEl.textContent = dateLabelLong(state.date) + '을 골랐습니다. 이어서 상담 시간을 선택해 주세요.';
      } else {
        summaryEl.textContent = '날짜와 시간을 선택하시면 희망 일시가 여기에 정리됩니다.';
      }
    }

    function syncTabs() {
      $$('[data-day-type]').forEach(function (tab) {
        var on = tab.getAttribute('data-day-type') === state.type;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    if (mCats) {
      mCats.querySelectorAll('[data-sos-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          meetingCat = b.getAttribute('data-sos-cat') || '';
          mCats.querySelectorAll('[data-sos-cat]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          syncMeeting();
        });
      });
    }
    function meetingProblems() {
      var p = [];
      if (!state.date || !state.time) p.push('상담 날짜·시간');
      if (!mName || !mName.value.trim()) p.push('성함');
      if (!mPhone || !mPhone.value.trim()) p.push('연락처');
      else if (!phoneOk(mPhone.value)) p.push('연락처 형식(예: 010-1234-5678)');
      if (!mEmail || !mEmail.value.trim()) p.push('이메일');
      else if (!emailOk(mEmail.value)) p.push('이메일 형식');
      if (!meetingCat) p.push('구분');
      if (!mConsent || !mConsent.checked) p.push('개인정보 수집·이용 동의');
      return p;
    }
    function syncMeeting() {
      var ready = meetingProblems().length === 0 && !state.busy;
      if (mSubmit) {
        mSubmit.disabled = !ready;
        mSubmit.setAttribute('aria-disabled', ready ? 'false' : 'true');
      }
      if (mError && !mError.hidden && ready) mError.hidden = true;
    }
    [mName, mPhone, mEmail, mMemo].forEach(function (el) { if (el) el.addEventListener('input', syncMeeting); });
    if (mConsent) mConsent.addEventListener('change', syncMeeting);

    function renderMeeting(first) {
      if (!datesEl) return;
      var today = new Date();
      var todayType = typeOfDate(today);
      if (first) {
        if (todayType && openSlots(today, todayType).length) state.type = todayType;
        if (!dates[state.type].length) {
          state.type = dates.weekday.length ? 'weekday' : (dates.saturday.length ? 'saturday' : null);
        }
      }
      if (state.type) {
        state.date = dates[state.type].filter(function (d) { return openSlots(d, state.type).length; })[0] ||
          dates[state.type][0] || null;
      }
      syncTabs(); renderDates(); renderSlots(); renderSummary();
    }

    if (closedNotice()) {
      var notice = document.createElement('p');
      notice.className = 'sos-widget-note sos-widget-note--alert sos-widget-note--closed';
      notice.textContent = '학원 휴무 안내 — ' + closedNotice();
      if (datesEl && datesEl.parentNode) datesEl.parentNode.insertBefore(notice, datesEl);
    }

    $$('[data-day-type]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var type = tab.getAttribute('data-day-type');
        if (!type || type === state.type || !dates[type].length) return;
        state.type = type;
        state.date = dates[type].filter(function (d) { return openSlots(d, type).length; })[0] || dates[type][0];
        state.time = null;
        syncTabs(); renderDates(); renderSlots(); renderSummary(); syncMeeting();
      });
    });

    function submitMeeting() {
      if (state.busy) return;
      var problems = meetingProblems();
      if (problems.length) {
        if (mError) {
          mError.hidden = false;
          mError.className = 'sos-status is-error';
          mError.textContent = '확인이 필요한 항목: ' + problems.join(', ') + '.';
        }
        return;
      }
      state.busy = true;
      if (mSubmit) {
        mSubmit.disabled = true;
        mSubmit.setAttribute('aria-disabled', 'true');
        mSubmit.classList.add('is-sending');
        mSubmit.textContent = '상담 신청을 보내고 있습니다…';
      }
      if (mError) mError.hidden = true;
      var hold = holdStatus(mStatus,
        '접수를 보내고 있습니다. 잠시만 기다려 주세요.',
        '접수 확인 중입니다. 화면을 닫지 마시고 조금만 더 기다려 주세요…', 6000);
      var info = {
        mode: 'meeting',
        date: dateKey(state.date), time: state.time,
        dateLabel: dateLabelLong(state.date), dateShort: dateLabelShort(state.date),
        name: mName.value.trim(), phone: mPhone.value.trim(),
        email: mEmail ? mEmail.value.trim() : '',
        category: meetingCat, memo: mMemo ? mMemo.value.trim() : '',
        ref: newRef(), submittedAt: nowStamp()
      };
      var payload = {
        _subject: TEST_TAG + '[나눔상담 신청] ' + info.dateShort + ' ' + info.time + ' · ' + info.name + ' (' + info.category + ')' +
          (BRANCH && !BRANCH.demo ? ' · ' + BRANCH.name : ''),
        _template: 'table',
        _captcha: 'false',
        '접수종류': '나눔 상담 대면 신청',
        '접수번호': info.ref,
        '상담일시': info.dateLabel + ' ' + info.time,
        '성함': info.name,
        '연락처': info.phone,
        '이메일': info.email || '(없음)',
        '구분': info.category,
        '상담메모': info.memo || '(없음)',
        '접수시각': info.submittedAt,
        '접수경로': location.href
      };
      if (BRANCH_CC) { payload._cc = BRANCH_CC; payload['참조수신'] = BRANCH.name + ' ' + BRANCH_CC; }
      postToBackend(payload).then(function () {
        state.busy = false;
        hold.stop();
        if (mSubmit) {
          mSubmit.classList.remove('is-sending');
          mSubmit.textContent = '대면상담 약속 신청하기';
          mSubmit.setAttribute('aria-disabled', 'false');
        }
        showDone({
          kind: 'meeting',
          title: '신청이 완료되었습니다.',
          lede: '대면상담 약속 신청이 정상적으로 접수되었습니다.',
          lines: [
            ['일시', info.dateLabel + ' ' + info.time],
            ['성함', info.name],
            ['연락처', info.phone],
            ['구분', info.category],
            ['접수', info.ref]
          ],
          note: '사무국에서 확인한 뒤 남겨 주신 연락처로 연락드립니다. 상담 전에 1차 편지형 결과지를 먼저 받아 보시면 더 깊은 이야기를 나눌 수 있습니다.',
          info: info
        });
        syncMeeting();
      }, function () {
        state.busy = false;
        if (mSubmit) {
          mSubmit.classList.remove('is-sending');
          mSubmit.textContent = '대면상담 약속 신청하기';
        }
        hold.stop('is-error', '지금은 접수를 보내지 못했습니다. 잠시 후 다시 시도하시거나, 협회로 전화(<a href="tel:024938899">02-493-8899</a>)해 주세요. 입력하신 내용은 이 화면에 그대로 남아 있습니다.');
        syncMeeting();
      });
    }
    if (mSubmit) mSubmit.addEventListener('click', submitMeeting);

    /* ── 완료 화면 ─────────────────────────────────────── */
    function showDone(o) {
      if (!doneEl) return;
      panes.forEach(function (p) { p.hidden = true; });
      doneEl.hidden = false;
      var rows = (o.lines || []).map(function (pair) {
        return '<div><dt>' + esc(pair[0]) + '</dt><dd>' + esc(pair[1] || '—') + '</dd></div>';
      }).join('');
      var actions = '';
      var info = o.info || {};
      var letterParams = { from: 'letter' };
      if (info.name && info.phone) {
        letterParams.n = info.name; letterParams.p = info.phone;
        if (info.category) letterParams.c = info.category;
        if (info.email) letterParams.e = info.email;
      }
      var letterHref = esc(surveyUrl(letterParams.n ? letterParams : {}));
      if (o.kind === 'meeting') {
        actions = '<a class="btn btn--sm btn--line" href="' + letterHref + '">1차 편지형 결과지 받기</a>' +
          '<a class="btn btn--sm btn--line" href="#sos-encourage" data-sos-done-go="encourage">응원 안부 편지 받기</a>';
      } else {
        actions = '<button class="btn btn--sm btn--line" type="button" data-sos-done-meeting>대면상담 약속 잡기</button>' +
          '<a class="btn btn--sm btn--line" href="' + letterHref + '">1차 편지형 결과지 받기</a>';
      }
      doneEl.className = 'sos-panel sos-done sos-done--ok';
      doneEl.innerHTML =
        '<div class="sos-done-mark" aria-hidden="true">✓</div>' +
        '<h3>' + esc(o.title) + '</h3>' +
        (o.lede ? '<p class="sos-done-lede">' + esc(o.lede) + '</p>' : '') +
        '<dl class="sos-done-list">' + rows + '</dl>' +
        '<p class="sos-done-note">' + esc(o.note || '') + '</p>' +
        '<div class="sos-done-actions">' +
          actions +
          '<button class="btn btn--sm btn--line" type="button" data-letter-archive>📬 나의 편지 보기</button>' +
          '<a class="btn btn--sm btn--line" href="tel:024938899">02-493-8899</a>' +
        '</div>';
      var back = doneEl.querySelector('[data-sos-done-meeting]');
      if (back) back.addEventListener('click', function () {
        doneEl.hidden = true;
        setMode('second', 'meeting');
      });
      var goEnc = doneEl.querySelector('[data-sos-done-go]');
      if (goEnc) goEnc.addEventListener('click', function (ev) {
        ev.preventDefault();
        setMode('second', 'encourage');
      });
      doneEl.setAttribute('role', 'status');
      doneEl.setAttribute('aria-live', 'polite');
      var doneTitle = doneEl.querySelector('h3');
      if (doneTitle) {
        doneTitle.setAttribute('tabindex', '-1');
        try { doneTitle.focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
      }
      /* 화면이 다 그려진 다음에 완료 카드로 부드럽게 이동 — 가운데에 두어 제목이 한눈에 보이게 */
      window.setTimeout(function () {
        try { doneEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* 무시 */ }
      }, 80);
    }

    /* ── 시작 ──────────────────────────────────────────── */
    syncFirst();
    syncEncourage();
    syncMeeting();
    setMode('first', '');
    applyHash();
    window.addEventListener('hashchange', applyHash);
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-sos-widget]'), initWidget);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
