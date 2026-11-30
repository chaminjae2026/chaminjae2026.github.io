/* ============================================================
   참인재 주간 동행 기록 — weekly.js (2026-11-29)
   · code=참여자 코드, week=1~5 로 동작합니다.
   · 실제 본명·전화번호는 코드에도 화면에도 넣지 않고 별칭만 씁니다.
   · 제출하면 FormSubmit(AJAX)으로 협회 메일로 구조화된 점수가 전송됩니다.
   ============================================================ */
(function () {
  'use strict';

  /* 참여자 코드 → 화면에 보일 별칭. 실명·연락처는 여기에 넣지 않습니다.
     branch 가 있는 코드는 그 지역본부의 예시 화면으로 열립니다. */
  var PEOPLE = {
    minkyu: { alias: '민규', honorific: '어머님' },
    youngi: { alias: '영이', honorific: '어머님', branch: 'gwanak' }
  };

  /* ── 지역본부(협력기관) ──────────────────
     예시 데모 기간에는 실제 메일을 보내지 않고 화면만 보여 줍니다.
     실제 운영을 시작할 때는 demo 를 false 로 바꾸고 email 을 실제 주소로 바꿉니다. */
  var BRANCHES = {
    gwanak: {
      key: 'gwanak',
      name: '관악지역본부',
      org: '쏘윌아이',
      email: 'soowill.gwanak@example.com',
      page: 'gwanak/',
      demo: true,
      line: '관악지역 아이들의 이번 주를 3분으로 남겨 주세요. 실제 운영에서는 관악지역본부(쏘윌아이) 선생님이 이 기록으로 다음 주를 준비합니다.'
    }
  };

  /* 전국 지역본부 예시 미리보기 — branch/?id=gangnam 의 ‘주간 변화 설문’은
     weekly.html?branch=demo&region=gangnam 으로 들어옵니다.
     지역 이름은 assets/branch.js 의 BRANCH_REGISTRY 한 곳에서만 가져오고,
     예시 화면이므로 실제 전송은 하지 않습니다. */
  function demoBranch(key) {
    var reg = window.BRANCH_REGISTRY || {};
    var b = reg[key] || null;
    var label = b ? b.label : '지역';
    return {
      key: key || 'demo',
      name: b ? label + ' 지역본부' : '지역본부',
      org: b ? (b.org || '') : '',
      email: b ? (b.email || '') : '',
      page: 'branch/?id=' + encodeURIComponent(key || ''),
      demo: true,
      role: (b && b.tier === 'district') ? '지역장' : '본부장',
      line: label + ' 아이들의 이번 주를 3분으로 남겨 주세요. 실제 운영에서는 ' +
        (b ? label + ' 지역본부 선생님이' : '지역본부 담당 선생님이') +
        ' 이 기록으로 다음 주를 준비합니다.'
    };
  }
  var DEMO_REGION = (function () {
    try {
      var q = new URLSearchParams(location.search);
      var key = (q.get('branch') || '').trim().toLowerCase();
      var region = (q.get('region') || '').trim().toLowerCase();
      if (key === 'demo' || (!key && region)) return region || key;
      return null;
    } catch (e) { return null; }
  })();

  var WEEK_THEMES = {
    1: '초기 적응과 기분',
    2: '작은 변화 포착',
    3: '중간 고비와 유지',
    4: '월말 종합 체감',
    5: '연장·심화 점검'
  };

  var SCALE = ['전혀 아니다', '아니다', '보통', '그렇다', '매우 그렇다'];

  var CORE = [
    {
      key: 'stability',
      no: '①',
      title: '마음 안정지수',
      intro: '이번 주 아이의 마음이 얼마나 편안했는지 여쭙습니다. 높을수록 안정적입니다.',
      items: [
        { id: 'st1', q: '이번 주 아이는 잠드는 시간과 일어나는 시간이 규칙적이었나요?' },
        { id: 'st2', q: '이번 주 아이의 표정은 편안해 보였나요?' },
        { id: 'st3', q: '아이와 이야기할 때 여유 있게 대화할 수 있었나요?' },
        { id: 'st4', q: '아이가 화나거나 속상할 때 스스로 감정을 가라앉히는 모습을 보였나요?' }
      ]
    },
    {
      key: 'anxiety',
      no: '②',
      title: '불안·긴장지수',
      intro: '이번 주 아이가 긴장하거나 예민했던 정도를 여쭙습니다. 높을수록 불안이 큰 상태입니다.',
      items: [
        { id: 'an1', q: '이번 주 아이가 등교(등원)를 부담스러워했나요?' },
        { id: 'an2', q: '숙제와 과제를 앞두고 짜증이나 예민함이 늘었나요?' },
        { id: 'an3', q: '아이가 걱정을 말하거나 혼자 긴장하는 모습이 있었나요?' },
        { id: 'an4', q: '낯선 상황이나 사람 앞에서 위축되는 모습이 있었나요?' }
      ]
    },
    {
      key: 'condition',
      no: '③',
      title: '학습·생활 컨디션',
      intro: '공부와 생활을 해 나가는 힘을 여쭙습니다. 높을수록 컨디션이 좋습니다.',
      items: [
        { id: 'cd1', q: '한 번에 앉아서 집중하는 시간이 유지되었나요?' },
        { id: 'cd2', q: '과제를 미루지 않고 스스로 시작하는 태도가 있었나요?' },
        { id: 'cd3', q: '기분이 가라앉아도 다시 회복되는 속도가 빨랐나요?' },
        { id: 'cd4', q: '보호자와의 상호작용이 원만했나요?' }
      ]
    }
  ];

  /* 주차별 핵심 질문 2문항 — 주차마다 다른 질문을 씁니다. */
  var WEEK_Q = {
    1: [
      { id: 'w1a', q: '이번 주 아이의 기분은 어땠나요?', low: '매우 가라앉음', high: '아주 밝음', pol: 'pos' },
      { id: 'w1b', q: '새 환경에 적응하는 데 힘들었던 순간이 있었나요?', low: '거의 없었음', high: '자주 힘들었음', pol: 'neg' }
    ],
    2: [
      { id: 'w2a', q: '지난주와 비교해 아이의 표정이나 기분에 작은 변화가 느껴졌나요?', low: '오히려 나빠짐', high: '좋아짐', pol: 'pos' },
      { id: 'w2b', q: '이번 주 아이가 새로 해 본 작은 시도가 있었나요?', low: '전혀 없었음', high: '있었고 잘 해냄', pol: 'pos' }
    ],
    3: [
      { id: 'w3a', q: '이번 주 중반에 힘들어하는 고비가 있었나요?', low: '없었음', high: '매우 심했음', pol: 'neg' },
      { id: 'w3b', q: '힘든 순간에 아이를 지탱해 준 것이 있었나요?', low: '전혀 없었음', high: '충분히 있었음', pol: 'pos' }
    ],
    4: [
      { id: 'w4a', q: '한 달을 돌아볼 때 아이의 변화가 체감되나요?', low: '전혀 아님', high: '뚜렷함', pol: 'pos' },
      { id: 'w4b', q: '이번 달 가장 좋아진 점을 꼽는다면?', low: '아직 없음', high: '분명히 있음', pol: 'pos' }
    ],
    5: [
      { id: 'w5a', q: '5주를 함께한 지금, 처음과 비교해 아이는 어떤가요?', low: '나빠짐', high: '좋아짐', pol: 'pos' },
      { id: 'w5b', q: '연장(심화) 동행이 필요하다고 느끼시나요?', low: '필요 없음', high: '꼭 필요함', pol: 'pos' }
    ]
  };

  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';
  var TEST_TAG = /(?:^|[?&])test=1(?:&|$)/.test(location.search) ? '[테스트] ' : '';

  var PRIMARY_MAIL = 'chaminjae.office@gmail.com';

  var params = new URLSearchParams(location.search);
  var code = (params.get('code') || '').trim().toLowerCase();
  var week = parseInt(params.get('week') || '1', 10);
  if (!(week >= 1 && week <= 5)) week = 1;

  /* 링크에 짧게 인코딩된 참조 수신자 목록(base64url)을 풀어냅니다. */
  function isMail(s) {
    return typeof s === 'string' && /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(s.trim());
  }
  function decodeCc(raw) {
    if (!raw) return [];
    try {
      var b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      var list = JSON.parse(decodeURIComponent(escape(atob(b64))));
      if (!Array.isArray(list)) return [];
      var out = [];
      list.forEach(function (m) {
        if (!isMail(m)) return;
        m = m.trim();
        if (m.toLowerCase() === PRIMARY_MAIL) return;
        if (out.indexOf(m) < 0) out.push(m);
      });
      return out.slice(0, 10);
    } catch (e) { return []; }
  }
  var ccList = decodeCc(params.get('cc'));

  var person = PEOPLE[code] || null;

  /* 관리 화면(weekly-admin.html)에서 붙인 이름(?n=…)이 있으면 그것을 씁니다.
     이름이 없는 기존 링크(?code=minkyu 등)는 위 PEOPLE 의 이름 그대로 동작합니다. */
  function cleanName(raw) {
    var s = String(raw || '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
    return s.slice(0, 20);
  }
  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var customName = cleanName(params.get('n'));
  if (customName) {
    /* ‘○○ 어머님’처럼 호칭까지 적어 보낸 경우 화면이 호칭을 붙이므로 떼어 냅니다. */
    var bare = customName.replace(/\s*(어머님|어머니|학부모님)$/, '').trim();
    customName = bare || customName;
  }
  if (customName && (!person || customName !== person.alias)) {
    person = { alias: customName, honorific: '어머님', branch: person ? person.branch : null };
  }

  var BRANCH_KEY = (params.get('branch') || '').trim().toLowerCase();
  var BRANCH = DEMO_REGION !== null
    ? demoBranch(DEMO_REGION)
    : (BRANCHES[BRANCH_KEY] || (person && person.branch ? BRANCHES[person.branch] : null) || null);
  /* 지역본부 예시 미리보기에서는 별칭 ‘예시’로 화면을 열어 둡니다. */
  if (!person && BRANCH && BRANCH.demo) person = { alias: '예시', honorific: '어머님' };
  var answers = {};
  var memo = '';
  var lastPayload = null;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function stampNow() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
      pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function meanScore(items) {
    var sum = 0, n = 0;
    items.forEach(function (it) {
      var v = answers[it.id];
      if (!v) return;
      n++; sum += v;
    });
    if (!n) return null;
    return Math.round((sum / n - 1) / 4 * 100);
  }

  function scores() {
    return {
      stability: meanScore(CORE[0].items),
      anxiety: meanScore(CORE[1].items),
      condition: meanScore(CORE[2].items)
    };
  }

  function weekScore() {
    return meanScore(WEEK_Q[week]);
  }

  function render() {
    var host = $('#wk-sections');
    host.innerHTML = '';

    var SHORT = { stability: '마음', anxiety: '긴장', condition: '생활' };
    CORE.forEach(function (area, ci) {
      var card = el('section', 'wk-card');
      card.appendChild(el('span', 'wk-card-no', area.no + ' ' + (SHORT[area.key] || '')));
      card.appendChild(el('h2', 'wk-h2', area.title));
      card.appendChild(el('p', 'wk-sec-intro', area.intro));
      if (ci === 0) {
        card.appendChild(el('p', 'wk-scale-hint', '이번 주(월~일)를 떠올리며 · 1 전혀 아니다 ~ 5 매우 그렇다'));
      }
      var list = el('div');
      area.items.forEach(function (item, i) {
        list.appendChild(itemRow(item, area.no + '-' + (i + 1)));
      });
      card.appendChild(list);
      host.appendChild(card);
    });

    /* 주차별 핵심 질문 */
    var wcard = el('section', 'wk-card');
    wcard.appendChild(el('span', 'wk-card-no', '④ ' + week + '주차 이야기'));
    wcard.appendChild(el('h2', 'wk-h2', week + '주차 · ' + WEEK_THEMES[week]));
    wcard.appendChild(el('p', 'wk-sec-intro', '이번 주에만 여쭙는 두 가지 질문입니다.'));
    var wlist = el('div');
    WEEK_Q[week].forEach(function (item, i) {
      wlist.appendChild(itemRow(item, '주차-' + (i + 1), item.low, item.high));
    });
    wcard.appendChild(wlist);
    host.appendChild(wcard);

    /* 주간 변화 메모 */
    var mcard = el('section', 'wk-card');
    mcard.appendChild(el('h2', 'wk-h2', '이번 주, 하고 싶은 이야기'));
    mcard.appendChild(el('p', 'wk-sec-intro', '점수로 담기지 않는 아이의 하루를 편하게 적어 주세요. 상담 선생님이 다음 주에 함께 읽습니다. (선택)'));
    var ta = el('textarea', 'wk-textarea');
    ta.id = 'wk-memo';
    ta.maxLength = 1000;
    ta.placeholder = '예: 이번 주는 월요일 아침에 유난히 힘들어했고, 수요일에는 스스로 숙제를 끝냈습니다.';
    ta.addEventListener('input', function () { memo = ta.value; });
    mcard.appendChild(ta);
    host.appendChild(mcard);
  }

  function itemRow(item, no, low, high) {
    var row = el('div', 'wk-item');
    var q = el('div', 'wk-q');
    q.appendChild(el('span', 'wk-q-no', no + '.'));
    q.appendChild(el('p', 'wk-q-text', item.q));
    row.appendChild(q);

    var scale = el('div', 'wk-scale');
    scale.setAttribute('role', 'radiogroup');
    scale.setAttribute('aria-label', item.q);
    SCALE.forEach(function (s, i) {
      var b = el('button', 'wk-opt');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.setAttribute('data-value', String(i + 1));
      b.appendChild(el('span', 'n', String(i + 1)));
      b.appendChild(el('span', 't', low ? '' : s));
      b.addEventListener('click', function () {
        $$('.wk-opt', scale).forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
        answers[item.id] = i + 1;
        clearWarn();
        updateProgress();
      });
      scale.appendChild(b);
    });
    row.appendChild(scale);

    if (low && high) {
      var ends = el('div', 'wk-scale-ends');
      ends.appendChild(el('span', null, '1 · ' + low));
      ends.appendChild(el('span', null, high + ' · 5'));
      row.appendChild(ends);
    }
    return row;
  }

  function updateProgress() {
    var bar = $('#wk-progress-bar');
    if (!bar) return;
    var total = 14, done = 0;
    CORE.forEach(function (a) { a.items.forEach(function (it) { if (answers[it.id]) done++; }); });
    WEEK_Q[week].forEach(function (it) { if (answers[it.id]) done++; });
    bar.style.width = Math.round(done / total * 100) + '%';
  }

  function clearWarn() {
    var w = $('#wk-warn');
    if (w) w.hidden = true;
  }

  function missingList() {
    var miss = [];
    CORE.forEach(function (a) { a.items.forEach(function (it) { if (!answers[it.id]) miss.push(it.q); }); });
    WEEK_Q[week].forEach(function (it) { if (!answers[it.id]) miss.push(it.q); });
    return miss;
  }

  function buildPayload() {
    var s = scores();
    var lines = [];
    CORE.forEach(function (a) {
      a.items.forEach(function (it, i) {
        lines.push(a.no + ' ' + a.title + ' ' + (i + 1) + '. ' + it.q + ' → ' + answers[it.id]);
      });
    });
    var wlines = WEEK_Q[week].map(function (it, i) {
      return (i + 1) + '. ' + it.q + ' → ' + answers[it.id] +
        ' (' + (answers[it.id] >= 4 ? it.high : answers[it.id] <= 2 ? it.low : '보통') + ')';
    });
    return {
      _subject: TEST_TAG + '[주간설문] ' + (person ? person.alias : code) + '(' + code + ') · ' +
        week + '주차 · 불안지수 ' + s.anxiety + ' / 안정지수 ' + s.stability + ' / 컨디션 ' + s.condition,
      _template: 'table',
      _captcha: 'false',
      '참여자': (person ? person.alias : '참여자') + ' (' + code + ')',
      '주차': week + '주차 · ' + WEEK_THEMES[week],
      '제출일시': stampNow(),
      '불안지수': s.anxiety,
      '안정지수': s.stability,
      '컨디션지수': s.condition,
      '주차별질문점수': weekScore(),
      '문항응답': lines.join('\n'),
      '주차질문응답': wlines.join('\n'),
      '주간메모': memo ? memo : '(없음)',
      '참조수신': ccList.length ? ccList.join(', ') : '(기본 수신만)',
      '접수경로': location.href
    };
  }

  /* FormSubmit의 _cc로 기본 참조(회장·임원)에게 함께 보냅니다. */
  function withCc(payload) {
    if (ccList.length) payload._cc = ccList.join(',');
    return payload;
  }

  function post(payload) {
    var form = new URLSearchParams();
    Object.keys(payload).forEach(function (k) {
      var v = payload[k];
      form.append(k, v === undefined || v === null ? '' : String(v));
    });
    return fetch(MAIL_ENDPOINT, {
      method: 'POST',
      body: form,
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error('http-' + res.status);
      return res.text();
    }).then(function (text) {
      var data = null;
      try { data = JSON.parse(text); } catch (e) { data = null; }
      if (!data || (data.success !== true && data.success !== 'true')) throw new Error('send-failed');
      return data;
    });
  }

  function showDone(ok) {
    var s = scores();
    var form = $('#wk-form');
    if (form) form.hidden = true;
    var done = $('#wk-done');
    if (!done) return;
    done.hidden = false;
    var who = person ? escHtml(person.alias) + ' ' + person.honorific : '보호자님';
    done.innerHTML =
      '<div class="wk-done-mark" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="#486456" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M5 12.5l4.2 4.2L19 7.5"/></svg>' +
      '</div>' +
      '<h2>' + who + ', 오늘 기록을<br>잘 받았습니다</h2>' +
      '<p>바쁜 한 주를 보내시면서도 아이의 하루를 하나씩 떠올려 주셨습니다. 그 시간만으로도 충분히 소중합니다.</p>' +
      '<p>적어 주신 이야기는 상담 선생님이 다음 주에 함께 읽고, 아이에게 필요한 작은 실천을 준비해 두겠습니다.</p>' +
      '<div class="wk-score-band">' +
        '<span>불안지수 <strong>' + s.anxiety + '</strong></span>' +
        '<span>안정지수 <strong>' + s.stability + '</strong></span>' +
        '<span>컨디션 <strong>' + s.condition + '</strong></span>' +
      '</div>' +
      '<p class="wk-done-note">' + week + '주차 · ' + WEEK_THEMES[week] +
        (BRANCH
          ? ' · 예시 화면입니다. 실제 운영에서는 ' + BRANCH.name +
            (BRANCH.email ? ' 원장님 메일(예시 ' + BRANCH.email + ')' : ' 본부장님 메일(협약 시 연결)') + '로 전달됩니다.'
          : (ok ? ' · 협회로 전달되었습니다.' : ' · 전송이 지연되고 있습니다. 아래 버튼으로 다시 보내 주세요.')) + '</p>' +
      '<div class="wk-done-actions">' +
        ((ok || BRANCH) ? '' : '<button type="button" class="wk-btn wk-btn--primary" id="wk-retry">다시 보내기</button>') +
        '<a class="wk-btn" href="index.html#sos">나눔 상담 안내</a>' +
      '</div>';
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var retry = $('#wk-retry');
    if (retry) retry.addEventListener('click', send);
  }

  function send() {
    var btn = $('#wk-submit');
    if (btn) { btn.disabled = true; btn.textContent = '보내는 중…'; }

    /* 지역본부 예시 화면 — 실제 메일을 보내지 않고 화면만 넘깁니다. */
    if (BRANCH) {
      window.setTimeout(function () { showDone(true); }, 420);
      return;
    }

    var payload = lastPayload || withCc(buildPayload());
    post(payload).then(function () {
      showDone(true);
    }, function () {
      if (btn) { btn.disabled = false; btn.textContent = '이번 주 기록 남기기'; }
      showDone(false);
    });
  }

  function onSubmit(e) {
    if (e) e.preventDefault();
    var miss = missingList();
    var warn = $('#wk-warn');
    if (miss.length) {
      if (warn) {
        warn.hidden = false;
        warn.textContent = '아직 답하지 않은 문항이 ' + miss.length + '개 있습니다. 모두 골라 주시면 기록을 보내 드립니다.';
      }
      var target = document.querySelector('.wk-item');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    clearWarn();
    lastPayload = withCc(buildPayload());
    send();
  }

  function block(title, msg) {
    var form = $('#wk-form');
    if (form) form.hidden = true;
    var hero = $('#wk-hero');
    if (hero) hero.hidden = true;
    var box = $('#wk-blocked');
    if (!box) return;
    box.hidden = false;
    box.innerHTML = '<h2>' + title + '</h2>' + msg;
  }

  /* 지역본부 예시 화면 — 띠와 안내 문구를 지역 것으로 바꿉니다. */
  function paintBranch() {
    if (!BRANCH) return;
    var title = BRANCH.name + (BRANCH.org ? ' × ' + BRANCH.org : '');
    var mailWhere = BRANCH.email
      ? BRANCH.name + ' 원장님 메일(예시 <b>' + BRANCH.email + '</b>)'
      : '지역본부 본부장님 메일(협약 시 연결)';
    var bar = $('#wk-branch');
    if (bar) {
      var t = $('#wk-branch-text');
      if (t) {
        t.innerHTML = '<b>' + escHtml(person.alias) + ' · ' + title + '</b> 예시 화면입니다. 실제 운영에서는 기록이 협회 메일과 함께 ' +
          mailWhere + '로 전달됩니다. 지금은 아무것도 전송되지 않습니다.';
      }
      var l = $('#wk-branch-link');
      if (l) {
        l.href = BRANCH.page;
        l.textContent = BRANCH.name + ' 페이지';
      }
      bar.hidden = false;
    }
    var line = $('#wk-branch-line');
    if (line) {
      line.innerHTML = '<strong>' + title + '</strong> — ' + BRANCH.line;
      line.hidden = false;
    }
    var note = $('.wk-note');
    if (note) {
      note.innerHTML = '<strong>이름은 별칭으로만 표시됩니다.</strong> 실제 이름과 연락처는 이 화면과 링크에 담기지 않으며, 남겨 주신 기록은 ' +
        (BRANCH.org ? BRANCH.name + ' 원장님' : (BRANCH.role === '지역장' ? '지역장님' : '지역본부 본부장님')) + '과 담당 선생님께 전달되어 상담 준비에만 쓰입니다.';
    }
    var eb = $('.wk-eyebrow');
    if (eb) eb.textContent = 'CHAMINJAE · ' + BRANCH.name + ' 주간 기록';
    var fine = $('.wk-fine');
    if (fine) fine.textContent = '이 화면은 예시입니다. 실제 운영에서는 기록이 원장님과 담당 선생님께 한 번 전달되며, 별도 서버에 저장되지 않습니다.';
    document.title = BRANCH.name + ' · ' + document.title;
  }

  function init() {
    var form = $('#wk-form');
    if (form) form.addEventListener('submit', onSubmit);

    if (!person) {
      block('링크를 다시 확인해 주세요',
        '<p>보내 드린 주간 설문 링크의 참여자 코드를 찾지 못했습니다. 링크가 잘리지 않았는지 확인해 주세요.</p>' +
        '<p>도움이 필요하시면 협회 <a href="tel:024938899">02-493-8899</a>로 연락 주세요.</p>');
      return;
    }

    $('#wk-alias').textContent = person.alias + ' ';
    var honor = document.createElement('small');
    honor.textContent = person.honorific;
    $('#wk-alias').appendChild(honor);
    $('#wk-week').textContent = week + '주차';
    $('#wk-theme').textContent = week + '주차 주제 · ' + WEEK_THEMES[week];
    document.title = person.alias + ' · ' + week + '주차 주간 기록 | 참인재미래교육협회';

    paintBranch();

    render();
    updateProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
