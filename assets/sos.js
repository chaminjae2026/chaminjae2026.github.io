/* ============================================================
   참인재미래교육협회 — 함께 걷는 참인재 나눔 상담 박스
   협회 상담 가능 시간(날짜·시간 슬롯)을 고객이 직접 확인하는 위젯.

   · 학원(CLS에듀케이션) 상담 일정과 연동해 비어 있는 시간만 '가능'으로 표시합니다.
   · 이미 예약이 찼거나 열 수 없는 시간은 연한 회색 '마감' 버튼으로 보여 줍니다.
   · 오늘 날짜는 지금부터 3시간(180분) 뒤 시간부터 예약할 수 있습니다.
   ============================================================ */
(function () {
  'use strict';

  var LINK = 'https://naver.me/5ulChSaK';
  var WEEKDAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];
  var HOURS_NOTE = 'CLS에듀케이션학원 상담 일정과 연동해 비어 있는 협회 상담 가능 시간만 표시됩니다.';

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

  /* ── 위젯 하나 초기화 ──────────────────────────────────── */
  function initWidget(root) {
    var datesEl = root.querySelector('[data-sos-dates]');
    var slotsEl = root.querySelector('[data-sos-slots]');
    var summaryEl = root.querySelector('[data-sos-summary]');
    var copyBtn = root.querySelector('[data-sos-copy]');
    var applyLink = root.querySelector('[data-sos-apply]');
    var tabs = root.querySelectorAll('[data-day-type]');
    if (!datesEl || !slotsEl || !summaryEl) return;

    var dates = buildDates();
    var state = { type: 'weekday', date: null, time: null };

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

    function applyLabel() {
      if (!applyLink) return;
      var set = !!(state.date && state.time);
      applyLink.setAttribute('href', LINK);
      applyLink.setAttribute('aria-label', set
        ? '선택한 시간(' + dateLabelLong(state.date) + ' ' + state.time + ')으로 나눔 상담 신청서 열기 (새 창)'
        : '나눔 상담 신청서 열기 (새 창)');
      var text = applyLink.firstChild;
      if (text && text.nodeType === 3) {
        text.nodeValue = (set ? '선택한 시간으로 나눔 상담 신청하기 ' : '나눔 상담 신청하기 ');
      }
    }

    function renderSummary() {
      var set = !!(state.date && state.time);
      summaryEl.classList.toggle('is-set', set);
      if (set) {
        summaryEl.innerHTML = '<strong>' + dateLabelLong(state.date) + ' ' + state.time + '</strong> ' +
          '<span>선택하신 일시는 협회 상담 희망 일시로 접수됩니다. 신청서의 희망 시간 항목에 함께 적어 주세요.</span>';
      } else if (state.date) {
        summaryEl.textContent = dateLabelLong(state.date) + '을 골랐습니다. 이어서 상담 시간을 선택해 주세요.';
      } else {
        summaryEl.textContent = '날짜와 시간을 선택하시면 희망 일시가 여기에 정리됩니다.';
      }
      if (copyBtn) {
        copyBtn.disabled = !set;
        copyBtn.classList.remove('is-copied');
        copyBtn.textContent = '희망 일시 복사';
      }
      applyLabel();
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

    /* 선택한 희망 일시 복사하기 */
    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise(function (resolve, reject) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-200px';
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(area);
        if (ok) resolve(); else reject(new Error('copy failed'));
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!state.date || !state.time) return;
        var text = '[참인재미래교육협회 나눔 상담 희망 일시]\n' +
          dateLabelLong(state.date) + ' ' + state.time + '\n' +
          '※ ' + HOURS_NOTE + '\n' +
          '상담 신청서: ' + LINK;
        copyText(text).then(function () {
          copyBtn.classList.add('is-copied');
          copyBtn.textContent = '복사했어요 ✓';
          window.setTimeout(function () {
            copyBtn.classList.remove('is-copied');
            copyBtn.textContent = '희망 일시 복사';
          }, 2400);
        }).catch(function () {
          copyBtn.textContent = '복사할 수 없습니다';
          window.setTimeout(function () { copyBtn.textContent = '희망 일시 복사'; }, 2400);
        });
      });
    }

    syncTabs();
    renderDates();
    renderSlots();
    renderSummary();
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
