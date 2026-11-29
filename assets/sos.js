/* ============================================================
   참인재미래교육협회 — 함께 걷는 참인재 나눔 상담 신청 위젯

   한 위젯 안에서 세 단계로 이어집니다.
     1단계  상담 가능한 날짜·시간 선택 (학원 상담 일정과 연동)
     2단계  보호자(신청자) 정보 입력 + 개인정보 동의
     3단계  사전 설문을 '지금' 할지 '방문 시' 할지 선택
            · 방문 시  → 신청 내용(일시·성함·연락처·구분·메모)을 협회 메일로 접수
            · 지금     → 같은 내용을 들고 survey.html 로 이동 (제출 시 결과지까지 협회 메일로)

   · 학원(CLS에듀케이션) 상담 일정과 연동해 비어 있는 시간만 '가능'으로 표시합니다.
   · 이미 예약이 찼거나 열 수 없는 시간은 연한 회색 '마감' 버튼으로 보여 줍니다.
   · 오늘 날짜는 지금부터 3시간(180분) 뒤 시간부터 예약할 수 있습니다.
   ============================================================ */
(function () {
  'use strict';

  /* 협회 메일(chaminjae.office@gmail.com)로 접수 내용을 보내는 FormSubmit 엔드포인트.
     회원가입·서버 없이 동작하며, 첫 전송 때 협회 메일로 오는 확인 메일로 활성화합니다. */
  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';

  /* 시험 전송 표시 — 주소에 ?test=1 을 붙였을 때만 메일 제목 앞에 [테스트]를 답니다. */
  var IS_TEST = /(?:^|[?&])test=1(?:&|$)/.test(location.search);
  var TEST_TAG = IS_TEST ? '[테스트] ' : '';

  var STORAGE_KEY = 'chaminjaeReservation';
  var WEEKDAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

  /* 협회 상담 운영 시간 — 30분 단위 */
  var HOURS = {
    weekday: { label: '평일', start: '10:00', end: '19:00' },
    saturday: { label: '토요일', start: '10:00', end: '17:00' }
  };

  /* 고정 제외 시간 — 학원 정규 수업·예약으로 협회 상담을 열 수 없는 시간 (요일: 0=일 … 6=토) */
  var FIXED_BLOCKED = {
    2: ['15:30', '16:00'],   /* 화요일 */
    3: ['14:30', '15:00'],   /* 수요일 */
    4: ['15:30', '16:00'],   /* 목요일 */
    5: ['14:30', '15:00']    /* 금요일 */
  };

  /* 학원 휴무일(종일 마감) — 겨울방학 휴강처럼 학원이 하루 종일 문을 닫는 날.
     값에는 그 기간을 알리는 문구를 적습니다. 여기 있는 날짜는 날짜 목록에 나오지 않고 예약도 받지 않습니다.
     (2026-12-31(목) ~ 2027-01-03(일) 학원 겨울방학 휴강) */
  var CLOSED_DATES = {
    '2026-12-31': '겨울방학 휴강',
    '2027-01-01': '겨울방학 휴강',
    '2027-01-02': '겨울방학 휴강',
    '2027-01-03': '겨울방학 휴강'
  };

  /* 날짜별 예약(마감) 슬롯 — 학원 네이버 예약과 동기화할 때 이 객체에 날짜별로 넣고 빼면 됩니다.
     예) '2026-12-03': ['10:00', '14:30'] */
  var BOOKED_SLOTS = {
    /* 'YYYY-MM-DD': ['HH:MM', ...] */
    '2026-11-30': ['16:00']   /* 학원 방문예약 마감 */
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
  function toTime(minutes) {
    return pad2(Math.floor(minutes / 60)) + ':' + pad2(minutes % 60);
  }
  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }
  function isSameDay(a, b) { return dateKey(a) === dateKey(b); }
  function typeOfDate(date) {
    var w = date.getDay();
    if (w === 6) return 'saturday';
    if (w === 0) return null;               /* 일요일은 휴무 */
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
  function newRef() {
    return 'CJ' + Date.now().toString(36).toUpperCase();
  }

  var slotCache = {};
  function slotsOf(type) {
    if (slotCache[type]) return slotCache[type];
    var list = [];
    for (var m = toMinutes(HOURS[type].start); m <= toMinutes(HOURS[type].end); m += STEP) {
      list.push(toTime(m));
    }
    slotCache[type] = list;
    return list;
  }

  /* 슬롯 상태: 'open' 가능 / 'booked' 예약 마감 / 'blocked' 고정 제외 / 'past' 이미 지난 시간 */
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

  /* ── 날짜 목록 만들기 ──────────────────────────────────── */
  function buildDates() {
    var today = startOfDay(new Date());
    var list = { weekday: [], saturday: [] };
    for (var i = 0; i < HORIZON_DAYS; i++) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      var type = typeOfDate(d);
      if (!type) continue;
      if (CLOSED_DATES[dateKey(d)]) continue;   /* 학원 휴무일은 날짜 목록에서 뺍니다 */
      if (list[type].length >= MAX_DATES[type]) continue;
      /* 오늘은 남은 시간이 없어도 넣어 두고, '마감' 안내를 보여 줍니다. */
      if (!isSameDay(d, today) && !openSlots(d, type).length) continue;
      list[type].push(d);
    }
    return list;
  }

  /* 다가오는 학원 휴무일 안내 — 이어진 날짜는 한 구간으로 묶어 문구를 만듭니다. */
  function closedNotice() {
    var today = startOfDay(new Date());
    var horizon = new Date(today.getFullYear(), today.getMonth(), today.getDate() + HORIZON_DAYS);
    var runs = [];
    var cur = null;
    for (var d = new Date(today); d < horizon; d.setDate(d.getDate() + 1)) {
      var day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      if (!CLOSED_DATES[dateKey(day)]) continue;
      if (cur && Math.round((day - cur.end) / 86400000) === 1) {
        cur.end = day;
      } else {
        cur = { start: day, end: day, reason: CLOSED_DATES[dateKey(day)] };
        runs.push(cur);
      }
    }
    if (!runs.length) return '';
    var labels = runs.map(function (run) {
      var s = (run.start.getMonth() + 1) + '/' + run.start.getDate() +
        '(' + WEEKDAY_NAMES[run.start.getDay()] + ')';
      if (run.end.getTime() === run.start.getTime()) return s;
      return s + '~' + (run.end.getMonth() + 1) + '/' + run.end.getDate() +
        '(' + WEEKDAY_NAMES[run.end.getDay()] + ')';
    });
    return labels.join(', ') + ' ' + runs[0].reason + '으로 이 기간에는 상담을 받지 않습니다.';
  }

  /* ── 접수 전송 ────────────────────────────────────────── */
  function postToBackend(payload) {
    if (!MAIL_ENDPOINT || MAIL_ENDPOINT.indexOf('https://') !== 0) {
      return Promise.reject(new Error('endpoint-not-configured'));
    }
    var ctrl = null;
    var timer = null;
    if (typeof AbortController === 'function') {
      ctrl = new AbortController();
      timer = window.setTimeout(function () { ctrl.abort(); }, 20000);
    }
    var form = new URLSearchParams();
    Object.keys(payload).forEach(function (key) {
      var v = payload[key];
      form.append(key, v === undefined || v === null ? '' : String(v));
    });
    return fetch(MAIL_ENDPOINT, {
      method: 'POST',
      body: form,
      redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) window.clearTimeout(timer);
      if (!res.ok) throw new Error('http-' + res.status);
      return res.text();
    }).then(function (text) {
      var data;
      try { data = JSON.parse(text); } catch (e) { throw new Error('bad-response'); }
      var ok = !!data && (data.success === true || data.success === 'true');
      if (!ok) throw new Error((data && (data.message || data.error)) || 'send-failed');
      return data;
    }, function (err) {
      if (timer) window.clearTimeout(timer);
      throw err;
    });
  }

  /* ── 위젯 하나 초기화 ──────────────────────────────────── */
  function initWidget(root) {
    var datesEl = root.querySelector('[data-sos-dates]');
    var slotsEl = root.querySelector('[data-sos-slots]');
    var summaryEl = root.querySelector('[data-sos-summary]');
    var nextBtn = root.querySelector('[data-sos-next]');
    var pickEl = root.querySelector('[data-sos-pick]');
    var pickEl2 = root.querySelector('[data-sos-pick2]');
    var nameEl = root.querySelector('[data-sos-name]');
    var phoneEl = root.querySelector('[data-sos-phone]');
    var memoEl = root.querySelector('[data-sos-memo]');
    var consentEl = root.querySelector('[data-sos-consent]');
    var catsEl = root.querySelector('[data-sos-cats]');
    var step3Btn = root.querySelector('[data-sos-step3]');
    var errorEl = root.querySelector('[data-sos-error]');
    var statusEl = root.querySelector('[data-sos-status]');
    var doneEl = root.querySelector('[data-sos-panel="done"]');
    var tabs = root.querySelectorAll('[data-day-type]');
    var panels = root.querySelectorAll('[data-sos-panel]');
    var indicators = root.querySelectorAll('[data-sos-indicator]');
    if (!datesEl || !slotsEl || !summaryEl) return;

    var dates = buildDates();
    var state = {
      type: 'weekday', date: null, time: null, step: 1,
      category: '', name: '', phone: '', memo: '', consent: false, busy: false
    };

    /* 학원 휴무일(겨울방학 휴강)이 앞에 있으면 날짜 목록 위에 알려 줍니다. */
    var notice = closedNotice();
    if (notice && datesEl.parentNode) {
      var noticeEl = document.createElement('p');
      noticeEl.className = 'sos-widget-note sos-widget-note--alert sos-widget-note--closed';
      noticeEl.textContent = '학원 휴강 안내 — ' + notice;
      datesEl.parentNode.insertBefore(noticeEl, datesEl);
    }

    /* 오늘 요일에 열린 시간이 있으면 그 요일부터 보여 줍니다. */
    var today = new Date();
    var todayType = typeOfDate(today);
    if (todayType && openSlots(today, todayType).length) state.type = todayType;
    if (!dates[state.type].length) {
      state.type = dates.weekday.length ? 'weekday' : (dates.saturday.length ? 'saturday' : null);
    }
    if (state.type) {
      state.date = dates[state.type].filter(function (d) { return openSlots(d, state.type).length; })[0] ||
        dates[state.type][0] || null;
    }

    function syncTabs() {
      Array.prototype.forEach.call(tabs, function (tab) {
        var on = tab.getAttribute('data-day-type') === state.type;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function fullLabel() {
      return state.date ? dateLabelLong(state.date) + ' ' + state.time : '';
    }

    var lastStep = 1;
    function setStep(step) {
      var changed = String(step) !== String(lastStep);
      lastStep = step;
      state.step = step;
      Array.prototype.forEach.call(panels, function (panel) {
        panel.hidden = panel.getAttribute('data-sos-panel') !== String(step);
      });
      Array.prototype.forEach.call(indicators, function (li) {
        var idx = Number(li.getAttribute('data-sos-indicator'));
        li.classList.toggle('is-active', String(idx) === String(step));
        li.classList.toggle('is-done', step !== 'done' ? idx < Number(step) : true);
        if (String(idx) === String(step)) li.setAttribute('aria-current', 'step');
        else li.removeAttribute('aria-current');
      });
      if (pickEl) pickEl.textContent = fullLabel() || '—';
      if (pickEl2) pickEl2.textContent = fullLabel() || '—';
      if (String(step) === '2' && nameEl) {
        window.setTimeout(function () {
          try { nameEl.focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
        }, 80);
      }
      var r = root.getBoundingClientRect();
      if (changed && (r.top < 0 || r.bottom > window.innerHeight)) {
        try { root.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* 무시 */ }
      }
    }

    function renderSummary() {
      var set = !!(state.date && state.time);
      summaryEl.classList.toggle('is-set', set);
      if (set) {
        summaryEl.innerHTML = '<strong>' + dateLabelLong(state.date) + ' ' + state.time + '</strong> ' +
          '<span>선택하신 일시로 신청서를 이어서 작성하실 수 있습니다.</span>';
      } else if (state.date) {
        summaryEl.textContent = dateLabelLong(state.date) + '을 골랐습니다. 이어서 상담 시간을 선택해 주세요.';
      } else {
        summaryEl.textContent = '날짜와 시간을 선택하시면 희망 일시가 여기에 정리됩니다.';
      }
      if (nextBtn) {
        nextBtn.disabled = !set;
        nextBtn.setAttribute('aria-disabled', set ? 'false' : 'true');
      }
    }

    function renderDates() {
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
        btn.appendChild(md);
        btn.appendChild(wd);
        btn.addEventListener('click', function () {
          state.date = date;
          state.time = null;
          renderDates();
          renderSlots();
          renderSummary();
        });
        datesEl.appendChild(btn);
      });
    }

    function renderSlots() {
      slotsEl.innerHTML = '';
      if (!state.date) return;
      var grid = document.createElement('div');
      grid.className = 'sos-slot-grid';
      var anyOpen = false;

      slotsOf(state.type).forEach(function (time) {
        var st = slotState(state.date, state.type, time);
        if (st === 'past') return;            /* 이미 지난 시간은 보여 주지 않습니다 */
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
            state.time = time;
            renderSlots();
            renderSummary();
          });
        } else {
          btn.classList.add('is-closed');
          btn.disabled = true;
          btn.setAttribute('aria-disabled', 'true');
          btn.setAttribute('title', st === 'booked'
            ? time + ' — 이미 예약이 찬 시간입니다'
            : time + ' — 학원 상담 일정으로 열 수 없는 시간입니다');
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
          ? '오늘 예약은 최소 3시간 전까지 가능해 마감되었습니다. 내일 이후 날짜를 선택해 주세요.'
          : '이 날은 남은 상담 시간이 없습니다. 다른 날짜를 골라 주세요.';
        slotsEl.appendChild(msg);
      }
    }

    Array.prototype.forEach.call(tabs, function (tab) {
      tab.addEventListener('click', function () {
        var type = tab.getAttribute('data-day-type');
        if (!type || type === state.type) return;
        if (!dates[type].length) return;
        state.type = type;
        state.date = dates[type].filter(function (d) { return openSlots(d, type).length; })[0] || dates[type][0];
        state.time = null;
        syncTabs();
        renderDates();
        renderSlots();
        renderSummary();
      });
    });

    /* ── 2단계: 신청자 정보 ─────────────────────────────── */
    function collectApplicant() {
      state.name = nameEl ? nameEl.value.trim() : '';
      state.phone = phoneEl ? phoneEl.value.trim() : '';
      state.memo = memoEl ? memoEl.value.trim() : '';
      state.consent = !!(consentEl && consentEl.checked);
      var problems = [];
      if (!state.name) problems.push('보호자(신청자) 성함');
      var digits = state.phone.replace(/[^0-9]/g, '');
      if (!state.phone) problems.push('연락처');
      else if (!/^0\d{8,10}$/.test(digits)) problems.push('연락처 형식(예: 010-1234-5678)');
      if (!state.category) problems.push('구분');
      if (!state.consent) problems.push('개인정보 수집·이용 동의');
      return problems;
    }

    function syncStep2() {
      var ready = !collectApplicant().length;
      if (step3Btn) {
        step3Btn.disabled = !ready;
        step3Btn.setAttribute('aria-disabled', ready ? 'false' : 'true');
      }
      if (errorEl && !errorEl.hidden) errorEl.hidden = true;
    }

    function showError(problems) {
      if (!errorEl) return;
      errorEl.hidden = false;
      errorEl.className = 'sos-status is-error';
      errorEl.textContent = '확인이 필요한 항목: ' + problems.join(', ') + '.';
    }

    function showStatus(text, tone) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.className = 'sos-status ' + (tone === 'error' ? 'is-error' : tone === 'sent' ? 'is-sent' : 'is-info');
      statusEl.innerHTML = text;
    }

    function clearStatus() {
      if (statusEl) { statusEl.hidden = true; statusEl.innerHTML = ''; }
    }

    if (nameEl) nameEl.addEventListener('input', syncStep2);
    if (phoneEl) phoneEl.addEventListener('input', syncStep2);
    if (memoEl) memoEl.addEventListener('input', syncStep2);
    if (consentEl) consentEl.addEventListener('change', syncStep2);
    if (catsEl) {
      Array.prototype.forEach.call(catsEl.querySelectorAll('[data-sos-cat]'), function (btn) {
        btn.addEventListener('click', function () {
          state.category = btn.getAttribute('data-sos-cat') || '';
          Array.prototype.forEach.call(catsEl.querySelectorAll('[data-sos-cat]'), function (b) {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          syncStep2();
        });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (!state.date || !state.time) return;
        setStep(2);
        syncStep2();
      });
    }
    Array.prototype.forEach.call(root.querySelectorAll('[data-sos-back]'), function (btn) {
      btn.addEventListener('click', function () {
        var to = btn.getAttribute('data-sos-back');
        clearStatus();
        setStep(Number(to) || 1);
      });
    });
    if (step3Btn) {
      step3Btn.addEventListener('click', function () {
        var problems = collectApplicant();
        if (problems.length) { showError(problems); return; }
        setStep(3);
        clearStatus();
      });
    }

    /* ── 접수 내용 만들기 ───────────────────────────────── */
    function reservationInfo(surveyMode) {
      return {
        ref: newRef(),
        submittedAt: nowStamp(),
        date: state.date ? dateKey(state.date) : '',
        time: state.time || '',
        dateLabel: state.date ? dateLabelLong(state.date) : '',
        dateShort: state.date ? dateLabelShort(state.date) : '',
        category: state.category,
        name: state.name,
        phone: state.phone,
        memo: state.memo,
        surveyMode: surveyMode
      };
    }

    /* 협회 메일로 보낼 접수 내용 — FormSubmit 은 이름 그대로 표(table)로 메일을 만듭니다. */
    function buildBookingPayload() {
      var info = reservationInfo('visit');
      state.ref = info.ref;
      return {
        _subject: TEST_TAG + '[나눔상담 신청] ' + info.dateShort + ' ' + info.time + ' · ' + info.name + ' (' + info.category + ')',
        _template: 'table',
        _captcha: 'false',
        '접수종류': '나눔 상담 신청 (방문 시 설문 작성)',
        '접수번호': info.ref,
        '상담일시': info.dateLabel + ' ' + info.time,
        '성함': info.name,
        '연락처': info.phone,
        '구분': info.category,
        '상담메모': info.memo || '(없음)',
        '설문방식': '방문 시 작성',
        '접수시각': info.submittedAt,
        '접수경로': location.href
      };
    }

    /* ── 3단계: 설문 시점 선택 ──────────────────────────── */
    function setBranchesDisabled(disabled) {
      Array.prototype.forEach.call(root.querySelectorAll('[data-sos-branch]'), function (b) {
        b.disabled = disabled;
        b.setAttribute('aria-disabled', disabled ? 'true' : 'false');
      });
    }

    function showDone(ref) {
      if (!doneEl) return;
      Array.prototype.forEach.call(panels, function (panel) {
        panel.hidden = panel.getAttribute('data-sos-panel') !== 'done';
      });
      Array.prototype.forEach.call(indicators, function (li) {
        li.classList.remove('is-active');
        li.classList.add('is-done');
        li.removeAttribute('aria-current');
      });
      doneEl.innerHTML =
        '<div class="sos-done-mark" aria-hidden="true">✓</div>' +
        '<h3>나눔 상담 신청이 접수되었습니다</h3>' +
        '<p>사무국에서 확인한 뒤 남겨 주신 연락처로 연락드립니다.</p>' +
        '<dl class="sos-done-list">' +
          '<div><dt>일시</dt><dd>' + esc(fullLabel()) + '</dd></div>' +
          '<div><dt>성함</dt><dd>' + esc(state.name) + '</dd></div>' +
          '<div><dt>연락처</dt><dd>' + esc(state.phone) + '</dd></div>' +
          '<div><dt>구분</dt><dd>' + esc(state.category) + '</dd></div>' +
          '<div><dt>설문</dt><dd>방문 시 작성</dd></div>' +
          (ref ? '<div><dt>접수</dt><dd>' + esc(ref) + '</dd></div>' : '') +
        '</dl>' +
        '<p class="sos-done-note">사전 설문은 방문하실 때 함께 작성하실 수 있습니다. 미리 작성해 두시려면 아래 버튼으로 들어가시면 됩니다.</p>' +
        '<div class="sos-done-actions">' +
          '<a class="btn btn--sm btn--line" href="tel:024938899">02-493-8899</a>' +
          '<a class="btn btn--sm btn--line" href="survey.html?code=CMJ2026">사전 설문 이어서 작성하기</a>' +
        '</div>';
      try { doneEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* 무시 */ }
    }

    function submitBooking() {
      if (state.busy) return;
      state.busy = true;
      setBranchesDisabled(true);
      showStatus('상담 신청을 보내고 있습니다…', 'info');
      postToBackend(buildBookingPayload()).then(function (res) {
        state.busy = false;
        setBranchesDisabled(false);
        if (statusEl) statusEl.hidden = true;
        showDone(state.ref || '');
      }, function (err) {
        state.busy = false;
        setBranchesDisabled(false);
        var reason = err && err.message === 'endpoint-not-configured'
          ? '접수 창구가 아직 연결되지 않았습니다.'
          : '지금은 접수를 보내지 못했습니다.';
        showStatus(esc(reason) + ' 잠시 후 위 버튼으로 다시 시도하시거나, 협회로 전화(<a href="tel:024938899">02-493-8899</a>)해 주세요. 입력하신 내용은 이 화면에 그대로 남아 있습니다.', 'error');
      });
    }

    function goSurvey() {
      var info = reservationInfo('now');
      var payload = {
        type: 'reservation',
        version: 1,
        savedAt: new Date().toISOString(),
        reservation: info
      };
      var stored = false;
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        stored = true;
      } catch (e) { stored = false; }
      /* 상담 신청을 마치고 바로 이어 쓰는 흐름에만 전용 코드를 자동으로 넘깁니다. */
      if (!stored) {
        var q = '?from=booking&code=CMJ2026&d=' + encodeURIComponent(info.date) + '&t=' + encodeURIComponent(info.time) +
          '&n=' + encodeURIComponent(info.name) + '&p=' + encodeURIComponent(info.phone) +
          '&c=' + encodeURIComponent(info.category) + '&ref=' + encodeURIComponent(info.ref);
        location.href = 'survey.html' + q;
        return;
      }
      location.href = 'survey.html?from=booking&code=CMJ2026' + (IS_TEST ? '&test=1' : '');
    }

    Array.prototype.forEach.call(root.querySelectorAll('[data-sos-branch]'), function (btn) {
      btn.addEventListener('click', function () {
        if (state.busy) return;
        var problems = collectApplicant();
        if (problems.length) {
          setStep(2);
          showError(problems);
          return;
        }
        var mode = btn.getAttribute('data-sos-branch');
        if (mode === 'now') goSurvey();
        else submitBooking();
      });
    });

    syncTabs();
    renderDates();
    renderSlots();
    renderSummary();
    syncStep2();
    setStep(1);
  }

  /* ── 시작 ─────────────────────────────────────────────── */
  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-sos-widget]'), initWidget);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
