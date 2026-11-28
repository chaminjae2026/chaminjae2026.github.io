/* ============================================================
   참인재미래교육협회 — SOS 상담 박스
   협회 상담 가능 시간(날짜·시간 슬롯)을 고객이 직접 확인하는 위젯.
   학원(CLS에듀케이션) 상담 시간을 피한 협회 상담 시간만 안내합니다.
   ============================================================ */
(function () {
  'use strict';

  var LINK = 'https://naver.me/5ulChSaK';
  var WEEKDAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];
  var HOURS_NOTE = 'CLS에듀케이션학원 상담 시간(평일 11:30~21:00 · 토 14:00~17:00)을 피해 협회 상담 가능 시간으로 안내드립니다.';

  /* 열려 있는 협회 상담 시간 — 학원 네이버 예약 시간(평일 11:30~21:00 · 토 14:00~17:00) 제외 */
  var SCHEDULE = {
    weekday: {
      name: '평일',
      groups: [
        { label: '오전 상담 (대면·전화)', times: ['09:30', '10:00', '10:30', '11:00'] },
        { label: '야간 전화 상담', times: ['21:30'] }
      ]
    },
    saturday: {
      name: '토요일',
      groups: [
        { label: '오전·점심 상담', times: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00'] },
        { label: '저녁 상담', times: ['17:30', '18:00', '18:30'] }
      ]
    }
  };

  var HORIZON_DAYS = 21;                     /* 오늘부터 3주 안에서 고릅니다 */
  var MAX_DATES = { weekday: 6, saturday: 3 };

  /* ── 작은 도우미 ──────────────────────────────────────── */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function minutesOf(time) {
    var p = String(time).split(':');
    return Number(p[0]) * 60 + Number(p[1]);
  }
  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }
  function typeOfDate(date) {
    var w = date.getDay();
    if (w === 6) return 'saturday';
    if (w === 0) return null;               /* 일요일은 휴무 */
    return 'weekday';
  }
  function dateKey(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }
  function dateLabel(date) {
    return (date.getMonth() + 1) + '월 ' + date.getDate() + '일 (' + WEEKDAY_NAMES[date.getDay()] + ')';
  }
  function dateLabelLong(date) {
    return date.getFullYear() + '년 ' + (date.getMonth() + 1) + '월 ' + date.getDate() + '일 ' +
      WEEKDAY_NAMES[date.getDay()] + '요일';
  }

  /* 오늘 날짜라면 이미 지난 시간대는 빼고, 남은 시간대만 돌려줍니다. */
  function groupsFor(date, type) {
    var now = new Date();
    var isToday = date.getTime() === startOfDay(now).getTime();
    var nowMin = now.getHours() * 60 + now.getMinutes();
    var out = [];
    SCHEDULE[type].groups.forEach(function (group) {
      var times = group.times.filter(function (time) {
        return !isToday || minutesOf(time) > nowMin;
      });
      if (times.length) out.push({ label: group.label, times: times });
    });
    return out;
  }

  /* ── 날짜 목록 만들기 ──────────────────────────────────── */
  function buildDates() {
    var today = startOfDay(new Date());
    var list = { weekday: [], saturday: [] };
    for (var i = 0; i < HORIZON_DAYS; i++) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      var type = typeOfDate(d);
      if (!type) continue;
      if (!groupsFor(d, type).length) continue;      /* 오늘 남은 시간이 없으면 건너뜀 */
      if (list[type].length >= MAX_DATES[type]) continue;
      list[type].push(d);
    }
    return list;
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

    /* 오늘 요일의 남은 시간이 있으면 그 요일부터 보여 줍니다. */
    var todayType = typeOfDate(new Date());
    if (todayType && dates[todayType].length && dateKey(dates[todayType][0]) === dateKey(new Date())) {
      state.type = todayType;
    }
    if (!dates[state.type].length) {
      state.type = dates.weekday.length ? 'weekday' : (dates.saturday.length ? 'saturday' : null);
    }
    if (state.type) state.date = dates[state.type][0] || null;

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
        ? '선택한 시간(' + dateLabel(state.date) + ' ' + state.time + ')으로 SOS 상담 신청서 열기 (새 창)'
        : 'SOS 상담 신청서 열기 (새 창)');
      var text = applyLink.firstChild;
      if (text && text.nodeType === 3) {
        text.nodeValue = (set ? '선택한 시간으로 SOS 상담 신청하기 ' : 'SOS 상담 신청하기 ');
      }
    }

    function renderSummary() {
      var set = !!(state.date && state.time);
      summaryEl.classList.toggle('is-set', set);
      if (set) {
        summaryEl.innerHTML = '<strong>' + dateLabelLong(state.date) + ' ' + state.time + '</strong> ' +
          '<span>선택하신 일시는 협회 상담 희망 일시로 접수됩니다. 신청서의 희망 시간 항목에 함께 적어 주세요.</span>';
      } else {
        summaryEl.textContent = state.date
          ? dateLabelLong(state.date) + '을 골랐습니다. 이어서 상담 시간을 선택해 주세요.'
          : '날짜와 시간을 선택하시면 희망 일시가 여기에 정리됩니다.';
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
        var active = state.date && dateKey(date) === dateKey(state.date);
        if (active) btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.setAttribute('data-date', dateKey(date));

        var md = document.createElement('span');
        md.className = 'sos-date-md';
        md.textContent = (date.getMonth() + 1) + '.' + date.getDate();
        var wd = document.createElement('span');
        wd.className = 'sos-date-wd';
        wd.textContent = '(' + WEEKDAY_NAMES[date.getDay()] + ')' +
          (dateKey(date) === dateKey(new Date()) ? ' 오늘' : '');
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
      var groups = groupsFor(state.date, state.type);
      groups.forEach(function (group) {
        var wrap = document.createElement('div');
        wrap.className = 'sos-slot-group';
        var label = document.createElement('span');
        label.className = 'sos-slot-label';
        label.textContent = group.label;
        var grid = document.createElement('div');
        grid.className = 'sos-slot-grid';
        group.times.forEach(function (time) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sos-slot';
          btn.textContent = time;
          btn.setAttribute('data-time', time);
          var active = state.time === time;
          if (active) btn.classList.add('is-active');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.addEventListener('click', function () {
            state.time = time;
            renderSlots();
            renderSummary();
          });
          grid.appendChild(btn);
        });
        wrap.appendChild(label);
        wrap.appendChild(grid);
        slotsEl.appendChild(wrap);
      });
      if (!groups.length) {
        var empty = document.createElement('p');
        empty.className = 'sos-widget-note';
        empty.textContent = '이 날은 남은 상담 시간이 없습니다. 다음 날짜를 골라 주세요.';
        slotsEl.appendChild(empty);
      }
    }

    Array.prototype.forEach.call(tabs, function (tab) {
      tab.addEventListener('click', function () {
        var type = tab.getAttribute('data-day-type');
        if (!type || type === state.type) return;
        if (!dates[type].length) return;
        state.type = type;
        state.date = dates[type][0];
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
        var text = '[참인재미래교육협회 SOS 상담 희망 일시]\n' +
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
