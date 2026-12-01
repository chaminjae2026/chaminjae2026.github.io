/* 오늘편지 v4 — 화면 동작 (샘플 기반 · 1명씩 / 여러 명 한꺼번에) */
(function () {
  'use strict';

  var E = window.LetterEngine;
  var LS_KEY = 'clsLetter.v4';
  var LS_AIKEY = 'clsLetter.aiKey';
  var LS_AIMODEL = 'clsLetter.aiModel';
  var LS_HIST = 'clsLetter.history';
  var LS_MY = 'clsLetter.mySamples';
  var HIST_MAX = 100;

  var MEMO_EXAMPLES = {
    hayun: {
      name: '하윤',
      text: '늦은 시간까지 남아 공부했고, 어려워하던 서술형 문제도 조금씩 풀어내고 있음',
      quote: '선생님, 오늘 영어가 쏙쏙 이해돼요!'
    },
    suhyeon: {
      name: '수현',
      text: '과제를 성실히 해 오고, 수업 태도가 좋아지면서 학습량이 늘었음. 이해력이 좋아 배운 내용을 빠르게 적용함',
      quote: '선생님, 요즘 국어 지문 읽는 게 재밌어요!'
    },
    jiwoo: {
      name: '지우',
      text: '처음 며칠은 어색해했지만 지금은 먼저 인사하고, 모르는 문제를 손들어 물어봄',
      quote: '선생님, 여기 오는 게 제일 재밌어요!'
    },
    yeeun: {
      name: '예은',
      text: '예배 시간에 찬양을 따라 부르는 목소리가 점점 커지고, 성경 이야기에 스스로 질문을 만들어 물어봄',
      quote: '선생님, 오늘 이야기 정말 재밌어요!'
    }
  };

  var FOUR = [
    { name: '수현', text: '과제를 성실히 해 오고, 수업 태도가 좋아지면서 학습량이 늘었음. 이해력이 좋아 배운 내용을 빠르게 적용함', quote: '선생님, 요즘 국어 지문 읽는 게 재밌어요!' },
    { name: '건형', text: '어휘와 주요 표현을 활용해 대화문을 스스로 해석하기 시작했고, 긴 지문까지 소화함', quote: '' },
    { name: '은송', text: '어휘량이 조금 모자라고 영작에서 어려움을 느낌. 문법 적용에 확신이 부족해 보임', quote: '' },
    { name: '하윤', text: '늦은 시간까지 남아 공부했고, 어려워하던 서술형 문제도 조금씩 풀어내고 있음', quote: '선생님, 오늘 영어가 쏙쏙 이해돼요!' }
  ];

  var state = {
    mode: 'single',
    academy: 'CLS에듀케이션',
    motto: '최고의 가치는 사람입니다',
    signature: '',
    signatureTouched: false,
    mottoTouched: false,
    roleTouched: false,
    org: 'academy',
    roleKey: 'principal',
    roleLabel: '',
    target: '재원생',
    className: 'Red반',
    subject: '영어',
    subjectCustom: '',
    sampleId: 'principal-warm',
    style: 'formal',
    length: 500,
    warmth: 70,
    touch: 60,
    model: 'gemini-2.5-flash',
    name: '',
    text: '',
    quote: '',
    keywords: '',
    sibling: '',
    batch: [{ name: '', text: '', quote: '' }]
  };

  var mySamples = [];
  var history = [];
  var editingSampleId = null;
  var busy = false;
  var cardSeq = 0;
  var cardStore = {};
  var lastResultOrder = [];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------ 저장/복원 */
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        Object.keys(state).forEach(function (k) {
          if (saved[k] !== undefined && saved[k] !== null && k !== 'model') state[k] = saved[k];
        });
      }
    } catch (e) {}
    if (!Array.isArray(state.batch) || !state.batch.length) state.batch = [{ name: '', text: '', quote: '' }];
    try {
      var m = localStorage.getItem(LS_AIMODEL);
      if (m) state.model = m;
    } catch (e) {}
    try {
      var my = JSON.parse(localStorage.getItem(LS_MY) || '[]');
      mySamples = Array.isArray(my) ? my : [];
    } catch (e) { mySamples = []; }
    loadHistory();
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
    }, 250);
  }
  function persistMySamples() {
    try { localStorage.setItem(LS_MY, JSON.stringify(mySamples)); } catch (e) {}
  }

  /* ------------------------------------------------ 발송 기록 */
  function loadHistory() {
    try {
      var raw = localStorage.getItem(LS_HIST);
      history = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(history)) history = [];
    } catch (e) { history = []; }
  }
  function persistHistory() {
    try { localStorage.setItem(LS_HIST, JSON.stringify(history.slice(0, HIST_MAX))); } catch (e) {}
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function stampNow() {
    var d = new Date();
    return todayStr() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function historyIndex(name, sibling) {
    var today = todayStr();
    var n = 0;
    history.forEach(function (h) {
      if (h.date === today) n++;
      if (name && h.name === name) n++;
      if (sibling && (h.name === sibling || h.sibling === sibling)) n++;
    });
    return n;
  }

  /* ------------------------------------------------ AI 키 */
  function aiKey() {
    try { return (localStorage.getItem(LS_AIKEY) || '').trim(); } catch (e) { return ''; }
  }
  function setAiKey(v) {
    try {
      if (v) localStorage.setItem(LS_AIKEY, v); else localStorage.removeItem(LS_AIKEY);
    } catch (e) {}
  }

  /* ------------------------------------------------ 토스트 */
  var toastTimer = null;
  function toast(msg, ms) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, ms || 2400);
  }

  /* ------------------------------------------------ 서명 */
  function currentSubject() { return E.subjectText(state.subject, state.subjectCustom); }
  function defaultSignature() {
    return E.defaultSignature({
      academy: state.academy, roleKey: state.roleKey, roleLabel: state.roleLabel,
      subject: state.subject, subjectCustom: state.subjectCustom
    });
  }
  function refreshSignature() {
    if (state.signatureTouched) return;
    state.signature = defaultSignature();
    var el = $('#signature');
    if (el) el.value = state.signature;
  }

  /* ------------------------------------------------ 샘플 */
  function allSamples() {
    return E.SAMPLES.concat(mySamples.map(function (s) { return toSampleObj(s); }));
  }
  function toSampleObj(s) {
    return {
      id: s.id, custom: true, title: s.title, cat: s.cat || '내 샘플', desc: '내가 쓴 예시',
      text: s.text, org: s.org || 'academy', role: s.role || '', target: s.target || '',
      demoName: '', demoSubject: ''
    };
  }
  function currentSample() {
    var list = allSamples();
    for (var i = 0; i < list.length; i++) if (list[i].id === state.sampleId) return list[i];
    return E.SAMPLES[0];
  }

  function sampleCardHTML(s, on) {
    var isMine = !!s.custom;
    return '<div class="sample-card' + (on ? ' is-on' : '') + (isMine ? ' mine' : '') + '" data-sample="' + esc(s.id) + '" tabindex="0" role="button" aria-pressed="' + (on ? 'true' : 'false') + '">'
      + '<div class="sc-top"><span class="sc-cat">' + esc(s.cat) + '</span>'
      + (on ? '<span class="sc-on">선택됨 ✓</span>' : '')
      + '</div>'
      + '<div class="sc-title">' + esc(s.title) + '</div>'
      + '<div class="sc-desc">' + esc(s.desc || '') + '</div>'
      + '<div class="sc-foot">'
      + '<button type="button" class="sc-view" data-view="' + esc(s.id) + '">예시 보기</button>'
      + (isMine ? '<button type="button" class="sc-edit" data-edit="' + esc(s.id) + '">수정</button><button type="button" class="sc-del" data-del="' + esc(s.id) + '">삭제</button>' : '')
      + '</div></div>';
  }

  function renderSamples() {
    var box = $('#sampleList');
    box.innerHTML = E.SAMPLES.map(function (s) { return sampleCardHTML(s, s.id === state.sampleId); }).join('');
    var mine = $('#mySampleList');
    mine.innerHTML = mySamples.length
      ? mySamples.map(function (s) { return sampleCardHTML(toSampleObj(s), s.id === state.sampleId); }).join('')
      : '<p class="hint empty-mine">아직 내가 쓴 예시가 없습니다. 잘 쓴 편지를 붙여 넣어 두면 그 문체 그대로 쓸 수 있어요.</p>';
    $('#mySampleCount').textContent = mySamples.length ? mySamples.length + '개' : '';
    bindSampleCards();
  }

  function bindSampleCards() {
    $$('.sample-card').forEach(function (card) {
      var id = card.getAttribute('data-sample');
      card.addEventListener('click', function (ev) {
        if (ev.target.closest('.sc-view') || ev.target.closest('.sc-edit') || ev.target.closest('.sc-del')) return;
        selectSample(id);
      });
      card.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); selectSample(id); }
      });
    });
    $$('.sc-view').forEach(function (b) {
      b.addEventListener('click', function (ev) { ev.stopPropagation(); openPreview(b.getAttribute('data-view')); });
    });
    $$('.sc-edit').forEach(function (b) {
      b.addEventListener('click', function (ev) { ev.stopPropagation(); openSampleForm(b.getAttribute('data-edit')); });
    });
    $$('.sc-del').forEach(function (b) {
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var id = b.getAttribute('data-del');
        var s = mySamples.filter(function (x) { return x.id === id; })[0];
        if (!s) return;
        if (!confirm('‘' + s.title + '’ 예시를 지울까요?')) return;
        mySamples = mySamples.filter(function (x) { return x.id !== id; });
        persistMySamples();
        if (state.sampleId === id) state.sampleId = E.SAMPLES[0].id;
        renderSamples();
        syncControls();
        save();
        toast('내 예시를 지웠습니다');
      });
    });
  }

  function selectSample(id) {
    state.sampleId = id;
    renderSamples();
    var s = currentSample();
    if (s && !s.custom) applySampleDefaults(s);
    syncControls();
    save();
    toast('‘' + (s ? s.title : '') + '’ 예시를 골랐습니다');
  }

  function applySampleDefaults(s) {
    if (s.org && E.ORGS[s.org]) {
      state.org = s.org;
      if (!state.mottoTouched) state.motto = E.defaultMotto(s.org);
      if (!state.roleTouched && s.role) state.roleKey = s.role;
    }
    if (s.role) state.roleKey = s.role;
    if (s.target) state.target = s.target;
    if (s.demoSubject) state.subject = s.demoSubject;
    renderSubjectChips();
    refreshSignature();
  }

  /* -------- 예시 보기 시트 */
  var previewId = null;
  function openPreview(id) {
    var list = allSamples();
    var s = list.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    previewId = id;
    var ov = {
      name: s.demoName || '하윤',
      className: s.demoClassName || state.className,
      text: s.demoMemo || E.DEFAULT_MEMO,
      quote: s.demoQuote || '',
      target: s.target || '재원생'
    };
    if (!s.custom) {
      ov.org = s.org || state.org;
      ov.roleKey = s.role || state.roleKey;
      if (s.demoSubject) ov.subject = s.demoSubject;
    }
    var res = composeWith(s, ov);
    $('#sheetTitle').textContent = s.title;
    $('#sheetMeta').textContent = s.cat + ' · ' + E.STYLES[state.style].label + ' · ' + res.chars + '자 (예시 데이터로 쓴 견본)';
    $('#sheetLetter').textContent = res.text;
    $('#sampleSheet').hidden = false;
    document.body.classList.add('sheet-open');
  }
  function closePreview() {
    $('#sampleSheet').hidden = true;
    document.body.classList.remove('sheet-open');
  }

  function composeWith(sample, override) {
    var opts = currentOptions();
    opts.sampleId = sample.id;
    if (override) Object.keys(override).forEach(function (k) { opts[k] = override[k]; });
    if (sample.custom) return composeCustom(sample, opts);
    return E.compose(opts);
  }

  function composeCustom(sample, opts) {
    return E.compose(Object.assign({}, opts, { sampleId: sample.id, sampleText: sample.text }));
  }

  /* 내 샘플 폼 */
  function openSampleForm(id) {
    editingSampleId = id || null;
    var s = id ? mySamples.filter(function (x) { return x.id === id; })[0] : null;
    $('#sampleFormTitle').textContent = s ? '내 샘플 수정' : '내 샘플 추가';
    $('#msTitle').value = s ? s.title : '';
    $('#msCat').value = s ? (s.cat || '기타') : '기타';
    $('#msText').value = s ? s.text : '';
    $('#sampleForm').hidden = false;
    $('#msTitle').focus();
  }
  function closeSampleForm() {
    editingSampleId = null;
    $('#sampleForm').hidden = true;
  }
  function saveSampleForm() {
    var title = $('#msTitle').value.trim();
    var text = $('#msText').value.trim();
    if (!title) { toast('제목을 적어 주세요'); $('#msTitle').focus(); return; }
    if (E.charCount(text) < 60) { toast('편지 본문을 조금 더 넣어 주세요'); $('#msText').focus(); return; }
    if (editingSampleId) {
      mySamples = mySamples.map(function (s) {
        if (s.id !== editingSampleId) return s;
        return Object.assign({}, s, { title: title, cat: $('#msCat').value, text: text, updatedAt: stampNow() });
      });
      toast('내 샘플을 고쳤습니다');
    } else {
      var id = 'my-' + Date.now().toString(36);
      mySamples.unshift({
        id: id, title: title, cat: $('#msCat').value, text: text,
        org: state.org, role: state.roleKey, target: state.target, createdAt: stampNow()
      });
      state.sampleId = id;
      toast('내 샘플을 저장했습니다. 이제 이 문체로 씁니다');
    }
    persistMySamples();
    closeSampleForm();
    renderSamples();
    syncControls();
    save();
  }

  /* ------------------------------------------------ 과목 칩 */
  function renderSubjectChips() {
    var org = E.ORGS[state.org] || E.ORGS.academy;
    var list = (org.subjects || []).slice();
    list.push('기타');
    var box = $('#subjectChips');
    box.innerHTML = '';
    list.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('data-subject', s);
      b.textContent = s;
      box.appendChild(b);
    });
  }

  /* ------------------------------------------------ 화면 값 반영 */
  function syncControls() {
    $('#studentName').value = state.name;
    $('#observation').value = state.text;
    $('#quote').value = state.quote;
    $('#keywords').value = state.keywords;
    $('#sibling').value = state.sibling;
    $('#academy').value = state.academy;
    $('#motto').value = state.motto;
    $('#signature').value = state.signature || defaultSignature();
    if ($('#className')) $('#className').value = state.className;
    $('#subjectCustom').value = state.subjectCustom;
    $('#roleCustom').value = state.roleLabel;
    $('#warmth').value = state.warmth;
    $('#touch').value = state.touch;
    $('#warmthVal').textContent = state.warmth;
    $('#touchVal').textContent = state.touch;

    function mark(sel, attr, val) {
      $$(sel + ' .chip').forEach(function (b) {
        var on = b.getAttribute(attr) === val;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    mark('#roleChips', 'data-role', state.roleKey);
    mark('#targetChips', 'data-target', state.target);
    mark('#subjectChips', 'data-subject', state.subject);
    mark('#styleChips', 'data-style', state.style);
    mark('#lengthChips', 'data-length', String(state.length));

    $('#roleCustom').hidden = state.roleKey !== 'custom';
    if ($('#classNameField')) $('#classNameField').hidden = state.target !== '반 전체';
    $('#subjectCustom').hidden = !(state.subject === '기타');
    $('#roleHint').textContent = (E.ROLES[state.roleKey] || E.ROLES.principal).hint;
    $('#styleHint').textContent = E.STYLES[state.style].hint;
    $('#orgSummary').textContent = (state.academy || '기관') + ' · ' + (E.ROLES[state.roleKey] || E.ROLES.principal).label;

    updateObsCount();
    updateQuoteCount();
    renderKeywordPreview();
    renderHistory();
    renderBatchCount();
    updateDockLabel();
  }

  function updateObsCount() {
    var n = E.charCount($('#observation').value);
    $('#obsCount').textContent = n ? n.toLocaleString('ko-KR') + '자' : '';
  }
  function updateQuoteCount() {
    var n = $('#quote').value.length;
    $('#quoteCount').textContent = n;
    $('#quoteCount').parentNode.classList.toggle('near', n >= 90);
  }
  function keywordsArray() {
    return String(state.keywords || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function renderKeywordPreview() {
    var box = $('#keywordPreview');
    box.innerHTML = '';
    keywordsArray().forEach(function (k) {
      var s = document.createElement('span');
      s.className = 'kw';
      s.textContent = k;
      box.appendChild(s);
    });
  }

  /* ------------------------------------------------ 여러 명 */
  function renderBatch() {
    var box = $('#batchList');
    box.innerHTML = state.batch.map(function (row, i) {
      return '<div class="batch-row" data-idx="' + i + '">'
        + '<div class="br-head"><span class="br-no">' + (i + 1) + '</span>'
        + '<input class="br-name" type="text" placeholder="이름 (예: 하윤)" value="' + esc(row.name) + '" autocomplete="off">'
        + (state.batch.length > 1 ? '<button type="button" class="br-del" data-delrow="' + i + '" aria-label="이 줄 지우기">✕</button>' : '')
        + '</div>'
        + '<textarea class="br-memo" rows="3" placeholder="간단 메모 (예: 늦게까지 남아 서술형 문제를 풀어냄)">' + esc(row.text) + '</textarea>'
        + '<input class="br-quote" type="text" maxlength="100" placeholder="아이의 한마디 (선택)" value="' + esc(row.quote) + '">'
        + '</div>';
    }).join('');

    $$('.batch-row', box).forEach(function (rowEl) {
      var i = Number(rowEl.getAttribute('data-idx'));
      $('.br-name', rowEl).addEventListener('input', function () { state.batch[i].name = this.value; save(); });
      $('.br-memo', rowEl).addEventListener('input', function () { state.batch[i].text = this.value; save(); });
      $('.br-quote', rowEl).addEventListener('input', function () { state.batch[i].quote = this.value; save(); });
    });
    $$('[data-delrow]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = Number(b.getAttribute('data-delrow'));
        state.batch.splice(i, 1);
        if (!state.batch.length) state.batch.push({ name: '', text: '', quote: '' });
        renderBatch();
        save();
      });
    });
    renderBatchCount();
    updateDockLabel();
  }
  function renderBatchCount() {
    var n = state.batch.filter(function (r) { return r.name.trim() || r.text.trim(); }).length;
    var el = $('#batchCount');
    if (el) el.textContent = n + '명';
  }
  function updateDockLabel() {
    var b = $('#btnCompose');
    if (busy) return;
    if (state.mode === 'batch') {
      var n = state.batch.filter(function (r) { return r.name.trim() || r.text.trim(); }).length;
      b.textContent = '한꺼번에 편지 만들기' + (n ? ' (' + n + '명)' : '');
    } else {
      b.textContent = aiKey() ? 'AI로 편지 쓰기' : '편지 쓰기';
    }
  }

  /* ------------------------------------------------ 결과 카드 */
  function nextId() { return 'card' + (++cardSeq); }

  function resultCardHTML(res, opts, id, title) {
    var diff = res.chars - res.targetLength;
    var diffLabel = diff >= 0 ? '+' + diff : String(diff);
    var kwChips = '';
    if (res.keywords && res.keywords.length) {
      kwChips = '<div class="kw-status"><span class="label">필수 단어</span>';
      res.keywords.forEach(function (k) {
        var ok = res.includedKeywords.indexOf(k) >= 0;
        kwChips += '<span class="' + (ok ? 'kw-ok' : 'kw-no') + '">' + esc(ok ? '✓ ' : '· ') + esc(k) + '</span>';
      });
      kwChips += '</div>';
    }
    var engineBadge = res.meta.engine === 'ai'
      ? '<span class="badge ai">AI 글쓰기</span>'
      : '<span class="badge plain">예시 기반</span>';
    var toStudent = opts.target === '학생 본인';
    var who = opts.target === '반 전체'
      ? (opts.className || '우리 반') + ' 어머님들께'
      : (opts.name ? (toStudent ? opts.name + '에게' : opts.name + ' 어머님께') : '');
    return ''
      + '<article class="result" id="' + id + '">'
      + '  <div class="result-head"><h2>' + esc(title || who || '완성된 편지') + '</h2></div>'
      + '  <div class="badges">'
      + '    <span class="badge">' + res.chars.toLocaleString('ko-KR') + '자 <span class="dim">(' + esc(diffLabel) + ')</span></span>'
      + '    <span class="badge plain">' + esc(res.sampleTitle || '') + '</span>'
      + '    <span class="badge plain">' + esc(res.meta.styleLabel || '') + '</span>'
      + engineBadge
      + '  </div>'
      + '  <div class="letter" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true">' + esc(res.text) + '</div>'
      + '  <p class="edit-note">편지 내용을 눌러 바로 고칠 수 있습니다. 고치면 글자수가 함께 바뀝니다.</p>'
      + kwChips
      + '  <div class="result-foot">'
      + '    <button class="btn primary" data-act="copy">복사하기</button>'
      + '    <button class="btn ghost" data-act="save">기록에 남기기</button>'
      + '    <button class="btn ghost" data-act="rewrite">다시 쓰기</button>'
      + '  </div>'
      + '</article>';
  }

  function renderResults(items, scroll) {
    var col = $('#resultColumn');
    var copyAll = items.length > 1
      ? '<div class="copy-all-bar"><b>' + items.length + '명</b> 편지가 완성되었습니다'
      + '<button class="btn primary small" data-copyall="1">전체 복사</button></div>'
      : '';
    col.innerHTML = copyAll + items.map(function (it) {
      cardStore[it.id] = it;
      return it.html;
    }).join('');
    lastResultOrder = items.map(function (it) { return it.id; });
    bindCards();
    if (scroll) {
      var first = col.querySelector('.copy-all-bar') || col.querySelector('.result');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function bindCards() {
    var all = $('#resultColumn [data-copyall]');
    if (all) {
      all.addEventListener('click', function () {
        var parts = lastResultOrder.map(function (id) {
          var card = document.getElementById(id);
          var letter = card && $('.letter', card);
          return letter ? letter.innerText.trim() : '';
        }).filter(Boolean);
        copyText(parts.join('\n\n──────────\n\n'));
      });
    }
    $$('.result').forEach(function (card) {
      var letter = $('.letter', card);
      var meta = cardStore[card.id];
      if (!letter) return;
      letter.addEventListener('input', function () {
        var n = E.charCount(letter.innerText);
        var badge = $('.badge', card);
        if (badge) badge.innerHTML = n.toLocaleString('ko-KR') + '자';
      });
      var copyBtn = $('[data-act="copy"]', card);
      if (copyBtn) copyBtn.addEventListener('click', function () { copyText(letter.innerText); });
      var rw = $('[data-act="rewrite"]', card);
      if (rw) rw.addEventListener('click', function () { rewriteCard(card, meta, letter); });
      var sv = $('[data-act="save"]', card);
      if (sv) sv.addEventListener('click', function () { saveToHistory(card, meta, letter, sv); });
    });
  }

  function applyRewrite(card, meta, res) {
    var letter = $('.letter', card);
    if (letter) letter.innerText = res.text;
    var badges = $('.badges', card);
    if (badges) {
      badges.innerHTML = '<span class="badge">' + res.chars.toLocaleString('ko-KR') + '자</span>'
        + '<span class="badge plain">' + esc(res.sampleTitle || '') + '</span>'
        + '<span class="badge plain">' + esc(res.meta.styleLabel || '') + '</span>'
        + '<span class="badge ' + (res.meta.engine === 'ai' ? 'ai' : 'plain') + '">' + (res.meta.engine === 'ai' ? 'AI 글쓰기' : '예시 기반') + '</span>';
    }
    meta.last = res;
  }

  function rewriteCard(card, meta, letter) {
    if (busy || !meta || !meta.opts) return;
    var opts = Object.assign({}, meta.opts);
    opts.seed = (opts.seed || 0) + 1;
    opts.variant = (opts.variant || 0) + 1;
    var res = composeOpts(opts);
    applyRewrite(card, meta, res);
    meta.opts = opts;
    toast('인사와 맺음말을 바꿔 다시 썼습니다');
  }

  function composeOpts(opts) {
    var sample = null;
    var list = allSamples();
    for (var i = 0; i < list.length; i++) if (list[i].id === opts.sampleId) sample = list[i];
    if (sample && sample.custom) {
      return E.compose(Object.assign({}, opts, { sampleText: sample.text, sampleTitle: sample.title, sampleCustom: true }));
    }
    return E.compose(Object.assign({}, opts, { sampleTitle: sample ? sample.title : '' }));
  }

  /* ------------------------------------------------ 발송 기록 저장 */
  function saveToHistory(card, meta, letter, btn) {
    if (!meta || !meta.opts) return;
    var text = letter.innerText.trim();
    if (!text) return;
    var o = meta.opts;
    var rec = {
      id: 'h' + Date.now() + Math.floor(Math.random() * 1000),
      at: stampNow(), date: todayStr(),
      name: o.name || '', sibling: o.sibling || '', target: o.target || '',
      className: o.className || '',
      sampleTitle: meta.last ? meta.last.sampleTitle : '',
      style: o.style, chars: E.charCount(text),
      engine: (meta.last && meta.last.meta.engine) || 'basic',
      text: text
    };
    history.unshift(rec);
    if (history.length > HIST_MAX) history = history.slice(0, HIST_MAX);
    persistHistory();
    renderHistory();
    if (btn) { btn.textContent = '기록됨 ✓'; btn.disabled = true; }
    toast((rec.name || rec.className || '편지') + ' 기록을 남겼습니다');
  }

  function renderHistory() {
    var box = $('#historyList');
    if (!box) return;
    $('#historyCount').textContent = history.length + '편';
    if (!history.length) {
      box.innerHTML = '<p class="hist-empty">아직 기록이 없습니다. 편지를 만든 뒤 <b>기록에 남기기</b>를 눌러 주세요.</p>';
      return;
    }
    box.innerHTML = history.slice(0, 20).map(function (h) {
      var bodyText = String(h.text || '').replace(/^[^\n]*\n+/, '');
      var snip = bodyText.replace(/\n+/g, ' ').slice(0, 50);
      return '<div class="hist-item"><div class="hist-main">'
        + '<div class="hist-top"><b>' + esc(h.name || h.className || '이름 없음') + '</b>'
        + '<span class="hist-date">' + esc(h.at) + '</span></div>'
        + '<div class="hist-meta">' + esc(h.sampleTitle || '') + ' · ' + h.chars.toLocaleString('ko-KR') + '자</div>'
        + '<p class="hist-snip">' + esc(snip) + '…</p>'
        + '</div><div class="hist-actions">'
        + '<button class="mini-btn" data-hview="' + esc(h.id) + '">보기</button>'
        + '<button class="mini-btn del" data-hdel="' + esc(h.id) + '">삭제</button>'
        + '</div></div>';
    }).join('');

    $$('[data-hview]', box).forEach(function (b) {
      b.addEventListener('click', function () { viewHistory(b.getAttribute('data-hview')); });
    });
    $$('[data-hdel]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-hdel');
        history = history.filter(function (h) { return h.id !== id; });
        persistHistory();
        renderHistory();
        toast('기록을 지웠습니다');
      });
    });
  }

  function viewHistory(id) {
    var h = history.filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    var res = {
      text: h.text, chars: E.charCount(h.text), targetLength: 0,
      sampleTitle: h.sampleTitle || '',
      meta: { engine: h.engine, styleLabel: (E.STYLES[h.style] || E.STYLES.formal).label },
      keywords: [], includedKeywords: [], missingKeywords: []
    };
    var cardId = nextId();
    var opts = { name: h.name, target: h.target, className: h.className };
    $('#resultColumn').insertAdjacentHTML('afterbegin', resultCardHTML(res, opts, cardId, h.at + ' 기록'));
    cardStore[cardId] = { id: cardId, opts: null, last: res };
    bindCards();
    var card = document.getElementById(cardId);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ------------------------------------------------ 복사 */
  function copyText(text) {
    var done = function () { toast('복사했습니다. 문자·카톡에 붙여 넣으세요'); };
    var fail = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {
        toast('복사가 막혔습니다. 편지를 길게 눌러 복사해 주세요');
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else {
      fail();
    }
  }

  /* ------------------------------------------------ 편지 옵션 */
  function currentOptions(over) {
    var opts = {
      sampleId: state.sampleId,
      name: state.name,
      className: state.className,
      text: state.text,
      quote: state.quote,
      keywords: keywordsArray(),
      sibling: state.sibling,
      academy: state.academy,
      motto: state.motto,
      signature: state.signature || defaultSignature(),
      org: state.org,
      roleKey: state.roleKey,
      roleLabel: state.roleLabel,
      target: state.target,
      subject: state.subject,
      subjectCustom: state.subjectCustom,
      length: state.length,
      warmth: state.warmth,
      touch: state.touch,
      style: state.style,
      seed: 0,
      variant: historyIndex(state.name, state.sibling)
    };
    if (over) Object.keys(over).forEach(function (k) { opts[k] = over[k]; });
    return opts;
  }

  /* ------------------------------------------------ AI */
  var SYSTEM_TEXT = [
    '당신은 한국의 교육기관·신앙공동체에서 학부모님과 학생에게 편지를 쓰는 필자입니다.',
    '정중한 한국어 편지로, 따뜻하지만 사실에 근거해 씁니다.',
    '주어진 메모·인용문에 없는 사실은 절대 지어내지 않습니다.',
    '결과는 편지 본문만 출력합니다. 목록, 번호, 마크다운, 이모지, 설명 문장은 넣지 않습니다.',
    '가장 중요한 것: 함께 주어진 [편지 예시]의 분위기·문장 길이·인사 방식·문단 흐름·맺음말을 그대로 따릅니다. 예시의 문장을 베끼지는 않되, 예시처럼 읽히게 씁니다.'
  ].join(' ');

  function sampleExampleText(sample) {
    if (!sample) return '';
    if (sample.custom) return sample.text;
    var res = E.compose({
      sampleId: sample.id,
      name: sample.demoName || '하윤',
      className: sample.demoClassName || state.className,
      text: sample.demoMemo || E.DEFAULT_MEMO,
      quote: sample.demoQuote || '',
      target: sample.target || state.target,
      subject: sample.demoSubject || state.subject,
      style: state.style,
      length: 500,
      warmth: state.warmth,
      touch: state.touch,
      org: sample.org || state.org,
      roleKey: sample.role || state.roleKey,
      academy: state.academy,
      motto: state.motto
    });
    return res.text;
  }

  function buildPrompt(opts, isRewrite) {
    var sample = null;
    var list = allSamples();
    for (var i = 0; i < list.length; i++) if (list[i].id === opts.sampleId) sample = list[i];
    var org = E.ORGS[opts.org] || E.ORGS.academy;
    var title = E.roleTitle(opts.roleKey, opts.roleLabel, E.subjectText(opts.subject, opts.subjectCustom));
    var toStudent = opts.target === '학생 본인';
    var isClass = opts.target === '반 전체';
    var style = E.STYLES[opts.style] || E.STYLES.formal;
    var L = [];

    L.push('아래 정보로 ' + (isClass ? (opts.className || '우리 반') + ' 어머님들께 드리는 반 안내문' : (toStudent ? '학생 본인에게' : '학부모님께')) + ' 드리는 편지 한 편을 써 주세요.');
    L.push('');
    L.push('[편지 예시] — 이 기관에서 실제로 좋은 평가를 받은 편지입니다. 분위기·문장 길이·인사 방식·문단 흐름·맺음말을 그대로 따르세요. 문장은 베끼지 말고 아래 내용으로 새로 쓰세요.');
    L.push('"""');
    L.push(sampleExampleText(sample));
    L.push('"""');
    L.push('');
    L.push('[기관]');
    L.push('- 이름: ' + (opts.academy || 'CLS에듀케이션'));
    L.push('- 철학: "' + (opts.motto || E.defaultMotto(opts.org)) + '"');
    L.push('- 작성자: ' + title + (isClass ? '' : ' / ' + (org.subjectWord || '과목') + ': ' + (E.subjectText(opts.subject, opts.subjectCustom) || '미지정')));
    L.push('');
    L.push('[받는 분]');
    if (isClass) L.push('- ' + (opts.className || '우리 반') + ' 어머님들 (반 전체 안내)');
    else L.push('- ' + (opts.name ? (toStudent ? opts.name + ' 학생' : opts.name + ' 어머님') : (toStudent ? '학생' : '학부모님')));
    L.push('- 목표 글자수: ' + (opts.length || 500) + '자 (공백·줄바꿈 제외, ±10%)');
    L.push('- 문체: ' + style.label + ' (' + style.hint + ') — 예시와 같은 어미로 통일');
    L.push('');
    L.push('[상냥·친절] ' + (opts.warmth == null ? 70 : opts.warmth) + '/100 · [감동] ' + (opts.touch == null ? 60 : opts.touch) + '/100');
    if ((opts.keywords || []).length) {
      L.push('');
      L.push('[꼭 들어가야 하는 표현] 글자 그대로 모두 자연스럽게 넣어 주세요.');
      opts.keywords.forEach(function (k) { L.push('- ' + k); });
    }
    var q = String(opts.quote || '').replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, '').trim();
    if (q) {
      L.push('');
      L.push('[아이의 오늘 한마디] 실제로 한 말입니다. 따옴표로 그대로 인용해 주세요.');
      L.push('"' + q + '"');
    }
    L.push('');
    L.push('[메모] 선생님이 적은 내용입니다. 그대로 옮기지 말고 편지 말투로 자연스럽게 풀어 주세요.');
    L.push(String(opts.text || '').trim());
    L.push('');
    L.push('[지켜야 할 것]');
    L.push('- 예시의 인사말과 맺음말 어조를 그대로 살립니다.');
    L.push('- 없는 사실, 없는 점수, 없는 사건을 만들지 않습니다.');
    L.push('- 문단은 빈 줄 하나로 구분하고, 목록·기호·이모지 없이 편지만 출력합니다.');
    if (opts.sibling) L.push('- 형제·자매(' + opts.sibling + ')에게 보내는 편지와 첫인사·맺음말이 겹치지 않게 쓰세요.');
    if (isRewrite) L.push('- 앞서 쓴 편지와 다른 인사말과 맺음말로 다시 써 주세요.');
    return L.join('\n');
  }

  function aiErrorMessage(err) {
    if (!err) return 'AI 연결에 실패했습니다.';
    if (err.name === 'AbortError') return 'AI 응답이 늦어 그만두었습니다.';
    if (err.status === 'nokey') return 'AI 키가 없습니다.';
    if (err.status === 400) return 'AI 키가 올바르지 않은 것 같습니다.';
    if (err.status === 403) return 'AI 키 권한이 막혀 있습니다(403).';
    if (err.status === 429) return '무료 사용량 한도를 넘었습니다.';
    if (err.status === 404) return '선택한 AI 모델을 찾을 수 없습니다.';
    return 'AI 연결에 실패했습니다.';
  }

  function callGemini(prompt, systemText, maxTokens) {
    return new Promise(function (resolve, reject) {
      var key = aiKey();
      if (!key) { var e0 = new Error('nokey'); e0.status = 'nokey'; reject(e0); return; }
      var model = state.model || 'gemini-2.5-flash';
      var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(key);
      var payload = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9, topP: 0.95, maxOutputTokens: maxTokens || 2048 }
      };
      if (systemText) payload.systemInstruction = { parts: [{ text: systemText }] };
      if (model.indexOf('2.5') === 0) payload.generationConfig.thinkingConfig = { thinkingBudget: 0 };

      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 45000);

      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          clearTimeout(timer);
          if (!res.ok) {
            var msg = (data && data.error && data.error.message) || ('HTTP ' + res.status);
            var err = new Error(msg);
            err.status = res.status;
            reject(err);
            return;
          }
          var cand = data.candidates && data.candidates[0];
          var parts = (cand && cand.content && cand.content.parts) || [];
          var out = parts.map(function (p) { return p.text || ''; }).join('').trim();
          if (!out) { reject(new Error('빈 응답')); return; }
          resolve(out);
        });
      }).catch(function (err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  function refreshAiUI() {
    var key = aiKey();
    var el = $('#aiStatus');
    var hint = $('#aiSummaryHint');
    if (key) {
      var tail = key.length > 6 ? key.slice(0, 3) + '…' + key.slice(-4) : '저장됨';
      el.className = 'ai-status on';
      el.textContent = 'AI 엔진 연결됨 · ' + state.model + ' · 키 ' + tail + ' (이 폰에만 저장)';
      hint.textContent = 'AI 연결됨';
      $('#apiKey').value = '';
      $('#apiKey').placeholder = '저장된 키를 쓰는 중 · 바꾸려면 새 키를 붙여넣으세요';
      $('#btnSaveKey').textContent = '키 바꾸기';
    } else {
      el.className = 'ai-status';
      el.textContent = '아직 키가 없습니다. 예시 기반 엔진으로 편지를 만듭니다.';
      hint.textContent = '예시 기반으로 쓰는 중';
      $('#apiKey').value = '';
      $('#apiKey').placeholder = 'AIza...';
      $('#btnSaveKey').textContent = '저장';
    }
    $('#aiModel').value = state.model;
    updateDockLabel();
  }

  function setBusy(on, label) {
    busy = on;
    var b = $('#btnCompose');
    b.disabled = on;
    if (on) b.textContent = label || '편지를 쓰고 있습니다…';
    else updateDockLabel();
  }

  /* ------------------------------------------------ 편지 만들기 */
  function composeOne() {
    if (busy) return;
    if (!state.text.trim()) {
      toast('간단 메모를 먼저 적어 주세요');
      $('#observation').focus();
      return;
    }
    if (state.target === '반 전체' && !state.className.trim()) {
      toast('반 이름을 적어 주세요 (예: Red반)');
      $('#className').focus();
      return;
    }
    var opts = currentOptions();
    if (!aiKey()) {
      finish([{ opts: opts, res: composeOpts(opts) }]);
      return;
    }
    var sample = currentSample();
    setBusy(true, 'AI가 예시를 보고 쓰고 있습니다…');
    toast('AI가 편지 예시의 분위기대로 쓰고 있습니다 (10~20초)');
    callGemini(buildPrompt(opts, false), SYSTEM_TEXT, 2048)
      .then(function (raw) {
        setBusy(false);
        finish([{ opts: opts, res: E.fromText(raw, Object.assign({}, opts, { sampleTitle: sample.title })) }]);
      })
      .catch(function (err) {
        setBusy(false);
        toast(aiErrorMessage(err) + ' 예시 기반으로 만들었습니다', 3800);
        finish([{ opts: opts, res: composeOpts(opts) }]);
      });
  }

  function composeBatch() {
    if (busy) return;
    var rows = state.batch.filter(function (r) { return r.name.trim() || r.text.trim(); });
    if (!rows.length) { toast('학생을 한 명 이상 적어 주세요'); return; }
    rows.forEach(function (r) {
      if (!r.text.trim()) r.text = '요즘 수업에 잘 참여하고 있습니다.';
    });
    if (state.target === '반 전체') {
      state.target = '학부모';
      syncControls();
      toast('여러 명 모드는 한 명씩 보내는 편지로 만듭니다 (받는 분: 학부모)');
    }
    var baseVariant = historyIndex('', state.sibling);
    var jobs = rows.map(function (r, i) {
      var opts = currentOptions({
        name: r.name.trim(),
        text: r.text,
        quote: r.quote || '',
        seed: i,
        variant: baseVariant
      });
      return { opts: opts };
    });

    if (!aiKey()) {
      finish(jobs.map(function (j) { return { opts: j.opts, res: composeOpts(j.opts) }; }));
      return;
    }
    var sample = currentSample();
    setBusy(true, 'AI가 ' + jobs.length + '명 편지를 쓰고 있습니다…');
    var out = [];
    var idx = 0;
    function step() {
      if (idx >= jobs.length) {
        setBusy(false);
        finish(out);
        return;
      }
      var j = jobs[idx];
      setBusy(true, 'AI가 쓰는 중… (' + (idx + 1) + '/' + jobs.length + ')');
      callGemini(buildPrompt(j.opts, false), SYSTEM_TEXT, 2048)
        .then(function (raw) {
          out.push({ opts: j.opts, res: E.fromText(raw, Object.assign({}, j.opts, { sampleTitle: sample.title })) });
        })
        .catch(function () {
          out.push({ opts: j.opts, res: composeOpts(j.opts) });
        })
        .then(function () { idx++; step(); });
    }
    step();
  }

  function finish(list) {
    var items = list.map(function (it) {
      var id = nextId();
      var res = it.res;
      var title = it.opts.target === '반 전체'
        ? (it.opts.className || '우리 반') + ' 어머님들께'
        : (it.opts.name ? (it.opts.target === '학생 본인' ? it.opts.name + '에게' : it.opts.name + ' 어머님께') : '완성된 편지');
      return {
        id: id,
        html: resultCardHTML(res, it.opts, id, title),
        opts: it.opts,
        last: res
      };
    });
    renderResults(items, true);
    var one = list[0] && list[0].res;
    toast(list.length > 1
      ? list.length + '명 편지를 만들었습니다 (각 카드의 복사 버튼을 누르세요)'
      : (one ? one.chars + '자 편지가 완성되었습니다' : '편지가 완성되었습니다'), 3000);
  }

  /* ------------------------------------------------ 이벤트 */
  function setMode(mode) {
    state.mode = mode;
    $('#viewSingle').hidden = mode !== 'single';
    $('#viewBatch').hidden = mode !== 'batch';
    $('#tabSingle').classList.toggle('is-on', mode === 'single');
    $('#tabBatch').classList.toggle('is-on', mode === 'batch');
    $('#tabSingle').setAttribute('aria-selected', mode === 'single' ? 'true' : 'false');
    $('#tabBatch').setAttribute('aria-selected', mode === 'batch' ? 'true' : 'false');
    updateDockLabel();
    save();
  }

  function bind() {
    $('#installToggle').addEventListener('click', function () {
      var panel = $('#installPanel');
      var open = panel.hidden;
      panel.hidden = !open;
      this.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $('#tabSingle').addEventListener('click', function () { setMode('single'); });
    $('#tabBatch').addEventListener('click', function () { setMode('batch'); });

    /* 1명씩 */
    var obs = $('#observation');
    obs.addEventListener('input', function () {
      state.text = obs.value;
      updateObsCount();
      save();
    });
    $('#studentName').addEventListener('input', function () {
      state.name = this.value;
      save();
    });
    var qEl = $('#quote');
    qEl.addEventListener('input', function () {
      if (qEl.value.length > 100) qEl.value = qEl.value.slice(0, 100);
      state.quote = qEl.value;
      updateQuoteCount();
      save();
    });
    $('#keywords').addEventListener('input', function () {
      state.keywords = this.value;
      renderKeywordPreview();
      save();
    });
    $$('#memoExamples .chip').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = MEMO_EXAMPLES[b.getAttribute('data-memo')];
        if (!m) return;
        state.name = m.name;
        state.text = m.text;
        state.quote = m.quote;
        syncControls();
        save();
        toast(m.name + ' 메모 예시를 불러왔습니다');
      });
    });

    /* 여러 명 */
    $('#btnAddStudent').addEventListener('click', function () {
      state.batch.push({ name: '', text: '', quote: '' });
      renderBatch();
      save();
      var rows = $$('.batch-row');
      var last = rows[rows.length - 1];
      if (last) { $('.br-name', last).focus(); last.scrollIntoView({ block: 'center' }); }
    });
    $('#btnLoadFour').addEventListener('click', function () {
      state.batch = FOUR.map(function (r) { return { name: r.name, text: r.text, quote: r.quote }; });
      renderBatch();
      save();
      toast('수현·건형·은송·하윤 4명을 불러왔습니다');
    });

    /* 편지 예시 */
    $('#btnAddSample').addEventListener('click', function () { openSampleForm(null); });
    $('#btnCancelSample').addEventListener('click', closeSampleForm);
    $('#btnSaveSample').addEventListener('click', saveSampleForm);
    $('#sheetClose').addEventListener('click', closePreview);
    $('#btnUseSample').addEventListener('click', function () {
      var id = previewId;
      closePreview();
      if (id) selectSample(id);
      var form = document.querySelector('.col-form');
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $$('#sampleSheet [data-close]').forEach(function (el) { el.addEventListener('click', closePreview); });

    /* 표현 설정 */
    [['warmth', '#warmthVal'], ['touch', '#touchVal']].forEach(function (pair) {
      var input = $('#' + pair[0]);
      input.addEventListener('input', function () {
        state[pair[0]] = Number(input.value);
        $(pair[1]).textContent = input.value;
        save();
      });
    });
    $('#styleChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.style = b.getAttribute('data-style');
      syncControls(); save();
    });
    $('#lengthChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.length = Number(b.getAttribute('data-length'));
      syncControls(); save();
    });

    /* 기관·작성자 */
    $('#academy').addEventListener('input', function () {
      state.academy = this.value;
      refreshSignature(); syncControls(); save();
    });
    $('#motto').addEventListener('input', function () {
      state.motto = this.value; state.mottoTouched = true; save();
    });
    $('#signature').addEventListener('input', function () {
      state.signature = this.value; state.signatureTouched = true; save();
    });
    $('#roleChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.roleKey = b.getAttribute('data-role');
      state.roleTouched = true;
      if (state.roleKey !== 'custom') state.roleLabel = '';
      refreshSignature(); syncControls(); save();
      if (state.roleKey === 'custom') $('#roleCustom').focus();
    });
    $('#roleCustom').addEventListener('input', function () {
      state.roleLabel = this.value;
      refreshSignature(); syncControls(); save();
    });
    $('#targetChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.target = b.getAttribute('data-target');
      syncControls(); save();
      if (state.target === '반 전체') $('#className').focus();
    });
    $('#className').addEventListener('input', function () {
      state.className = this.value; save();
    });
    $('#subjectChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.subject = b.getAttribute('data-subject');
      refreshSignature(); syncControls(); save();
      if (state.subject === '기타') $('#subjectCustom').focus();
    });
    $('#subjectCustom').addEventListener('input', function () {
      state.subjectCustom = this.value;
      refreshSignature(); save();
    });
    $('#sibling').addEventListener('input', function () { state.sibling = this.value; save(); });

    /* AI */
    $('#btnSaveKey').addEventListener('click', function () {
      var v = $('#apiKey').value.trim();
      if (!v) {
        toast(aiKey() ? '이미 키가 저장되어 있습니다. 바꾸려면 새 키를 붙여넣으세요' : 'API 키를 붙여 넣어 주세요', 3000);
        return;
      }
      if (!/^AIza[0-9A-Za-z\-_]{10,}$/.test(v)) toast('AIza로 시작하는 키를 확인해 주세요', 3000);
      setAiKey(v);
      state.model = $('#aiModel').value || state.model;
      try { localStorage.setItem(LS_AIMODEL, state.model); } catch (e) {}
      refreshAiUI();
      toast('AI 키를 이 폰에 저장했습니다');
    });
    $('#btnClearKey').addEventListener('click', function () {
      setAiKey('');
      refreshAiUI();
      toast('AI 키를 지웠습니다. 예시 기반으로 만듭니다');
    });
    $('#btnTestKey').addEventListener('click', function () {
      var v = $('#apiKey').value.trim();
      if (v) setAiKey(v);
      if (!aiKey()) { toast('먼저 API 키를 넣고 저장해 주세요'); return; }
      state.model = $('#aiModel').value || state.model;
      var el = $('#aiStatus');
      el.className = 'ai-status';
      el.textContent = '연결을 확인하고 있습니다…';
      callGemini('한국어로 "연결 확인"이라고만 답해 주세요.', '', 32)
        .then(function () {
          refreshAiUI();
          el.className = 'ai-status on';
          el.textContent = '연결 확인 완료 · ' + state.model + ' · 키가 정상입니다';
          toast('AI 연결이 잘 됩니다');
        })
        .catch(function (err) {
          el.className = 'ai-status err';
          el.textContent = aiErrorMessage(err) + ' (' + (err.message || '') + ')';
          toast(aiErrorMessage(err), 3600);
        });
    });
    $('#aiModel').addEventListener('change', function () {
      state.model = this.value;
      try { localStorage.setItem(LS_AIMODEL, state.model); } catch (e) {}
      refreshAiUI();
    });
    $('#btnEye').addEventListener('click', function () {
      var f = $('#apiKey');
      var show = f.type === 'password';
      if (show) {
        if (!f.value.trim() && aiKey()) f.value = aiKey();
        f.type = 'text'; this.textContent = '숨기기';
      } else {
        if (aiKey() && f.value.trim() === aiKey()) f.value = '';
        f.type = 'password'; this.textContent = '보기';
      }
    });

    $('#btnCompose').addEventListener('click', function () {
      if (state.mode === 'batch') composeBatch(); else composeOne();
    });
  }

  /* ------------------------------------------------ PWA */
  var installPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installPrompt = e;
    var btn = $('#btnInstallNow');
    btn.hidden = false;
    btn.addEventListener('click', function () {
      installPrompt.prompt();
      installPrompt.userChoice.then(function () {
        installPrompt = null;
        btn.hidden = true;
      });
    });
  });
  window.addEventListener('appinstalled', function () {
    toast('앱이 설치되었습니다. 홈 화면에서 열어 주세요');
  });

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    var h = location.hostname;
    if (location.protocol !== 'https:' && h !== 'localhost' && h !== '127.0.0.1') return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }

  /* ------------------------------------------------ 시작 */
  load();
  renderSubjectChips();
  bind();
  setMode(state.mode || 'single');
  renderSamples();
  renderBatch();
  syncControls();
  refreshAiUI();
  registerSW();

  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
    $('#installToggle').textContent = '📱 앱으로 설치되어 있습니다 — 홈 화면에서 열 수 있어요';
    $('#installToggle').disabled = true;
  }
})();
