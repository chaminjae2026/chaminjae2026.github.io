/* 오늘편지 v3 — 화면 동작 */
(function () {
  'use strict';

  var E = window.LetterEngine;
  var LS_KEY = 'clsLetter.v1';
  var LS_AIKEY = 'clsLetter.aiKey';
  var LS_AIMODEL = 'clsLetter.aiModel';
  var LS_HIST = 'clsLetter.history';
  var HIST_MAX = 100;

  var state = {
    academy: 'CLS에듀케이션',
    motto: '최고의 가치는 사람입니다',
    signature: 'CLS에듀케이션 원장 최금란 드림',
    signatureTouched: false,
    mottoTouched: false,
    roleTouched: false,
    org: 'academy',
    orgLabel: '',
    roleKey: 'principal',
    roleLabel: '',
    target: '재원생',
    subject: '영어',
    subjectCustom: '',
    length: 500,
    warmth: 70,
    lovely: 60,
    touch: 60,
    cool: 40,
    style: 'formal',
    ending: 'seumnida',
    model: 'gemini-2.5-flash',
    name: '',
    text: '',
    keywords: '',
    episode: '',
    quote: '',
    sibling: ''
  };
  var nameAuto = false;
  var cardSeq = 0;
  var cardStore = {};
  var busy = false;
  var history = [];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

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
    } catch (e) { /* 저장된 값이 없거나 깨졌으면 기본값으로 시작 */ }
    try {
      var m = localStorage.getItem(LS_AIMODEL);
      if (m) state.model = m;
    } catch (e) {}
    loadHistory();
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
    }, 250);
  }

  /* ------------------------------------------------ 발송 이력 */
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
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function historyIndex(name, sibling) {
    var today = todayStr();
    var my = 0, todayAll = 0, sib = 0;
    history.forEach(function (h) {
      if (h.date === today) todayAll++;
      if (name && h.name === name) my++;
      if (sibling && (h.name === sibling || h.sibling === sibling)) sib++;
      if (name && sibling && h.name === name && h.sibling === sibling) sib++;
    });
    return my + todayAll + sib;
  }

  /* ------------------------------------------------ AI 키 */
  function aiKey() {
    try { return (localStorage.getItem(LS_AIKEY) || '').trim(); } catch (e) { return ''; }
  }
  function setAiKey(v) {
    try {
      if (v) localStorage.setItem(LS_AIKEY, v);
      else localStorage.removeItem(LS_AIKEY);
    } catch (e) {}
  }

  /* ------------------------------------------------ 토스트 */
  var toastTimer = null;
  function toast(msg, ms) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, ms || 2200);
  }

  /* ------------------------------------------------ 역할/서명 */
  function currentSubject() {
    return E.subjectText(state.subject, state.subjectCustom);
  }
  function roleTitle() {
    return E.roleTitle(state.roleKey, state.roleLabel, currentSubject(), state.org);
  }
  function defaultSignature() {
    return E.defaultSignature({
      academy: state.academy,
      roleKey: state.roleKey,
      roleLabel: state.roleLabel,
      subject: state.subject,
      subjectCustom: state.subjectCustom,
      org: state.org
    });
  }
  function refreshSignature() {
    if (state.signatureTouched) return;
    state.signature = defaultSignature();
    $('#signature').value = state.signature;
  }

  var ORG_HINTS = {
    academy: '국어·영어·수학·과학·논술을 가르치는 교과학원에 맞춰 씁니다.',
    arts: '미술·음악·태권도·수영·댄스 등 예체능 수업에 맞춰 씁니다.',
    church: '교회·신앙공동체의 예배와 나눔에 맞춰 씁니다.',
    custom: '적어 주신 기관에 맞춰 씁니다.'
  };
  var ROLE_HINTS = {
    principal: '기관 전체를 보는 시선으로, 아이의 성장 흐름과 철학을 큰 흐름에서 따뜻하고 든든하게 짚어 드립니다.',
    teacher: '수업 현장에서 매일 지켜본 디테일과 학습 태도, 실제 변화를 생생하고 친근하게 전합니다.',
    pastor: '말씀과 기도로 아이를 만나는 교사의 시선으로, 신앙의 성장을 함께 짚어 드립니다.',
    custom: '적어 주신 이름 그대로 서명하고, 그 역할의 시선으로 씁니다.'
  };

  /* ------------------------------------------------ 톤 안내 */
  function toneHintText(kind, v) {
    if (kind === 'warmth') {
      if (v <= 40) return '지금은 <b>담백하게</b> — 사실과 관찰을 간결하게 전합니다. <span class="ex">예) “수업 태도가 좋아졌습니다.”</span>';
      if (v < 70) return '지금은 <b>따뜻하게</b> — 사실에 온기를 더해 전합니다. <span class="ex">예) “요즘 아이의 눈빛이 달라졌습니다.”</span>';
      return '지금은 <b>다정다감하게</b> — 어머님의 마음까지 어루만지는 말이 늘어납니다. <span class="ex">예) “어머님, 이 아이 참 사랑스럽게 자라고 있습니다.”</span>';
    }
    if (kind === 'lovely') {
      if (v <= 40) return '지금은 <b>차분하게</b> — 아이의 변화를 담담하게 전합니다. <span class="ex">예) “아이의 태도가 조금씩 자리 잡고 있습니다.”</span>';
      if (v < 70) return '지금은 <b>정감 있게</b> — 아이의 표정과 말투를 살짝 곁들입니다. <span class="ex">예) “그 말이 참 예뻐서 저도 웃었습니다.”</span>';
      return '지금은 <b>애정 가득하게</b> — 귀여운 순간과 애정을 아낌없이 담습니다. <span class="ex">예) “가끔은 이 아이가 참 예쁘게 자라고 있다는 생각이 듭니다.”</span>';
    }
    if (kind === 'touch') {
      if (v <= 40) return '지금은 <b>담담하게</b> — 감정 표현을 아끼고 사실 중심으로 씁니다. <span class="ex">예) “아이의 태도가 조금씩 자리 잡고 있습니다.”</span>';
      if (v < 70) return '지금은 <b>뭉클하게</b> — 장면의 온도를 살짝 더합니다. <span class="ex">예) “그 모습을 떠올리면 지금도 마음이 따뜻해집니다.”</span>';
      return '지금은 <b>눈물 한 방울</b> — 가슴에 남는 순간을 길게 담아냅니다. <span class="ex">예) “그 눈빛을 잊지 못해 이 자리에 앉아 글을 씁니다.”</span>';
    }
    if (v <= 40) return '지금은 <b>격려·위로 중심</b> — 아이의 힘을 먼저 세워 줍니다. <span class="ex">예) “지금도 충분히 잘하고 있습니다.”</span>';
    if (v < 70) return '지금은 <b>균형</b> — 칭찬과 다음 과제를 함께 놓습니다. <span class="ex">예) “잘하고 있는 부분과 조금 더 채울 부분을 함께 말씀드립니다.”</span>';
    return '지금은 <b>객관적인 진단과 보완 전략</b>을 또렷하게 담아냅니다. <span class="ex">예) “앞으로 3주는 어휘 30개씩, 매주 금요일 확인하겠습니다.”</span>';
  }

  function refreshToneHints() {
    $('#warmthHint').innerHTML = toneHintText('warmth', Number($('#warmth').value));
    $('#lovelyHint').innerHTML = toneHintText('lovely', Number($('#lovely').value));
    $('#touchHint').innerHTML = toneHintText('touch', Number($('#touch').value));
    $('#coolHint').innerHTML = toneHintText('cool', Number($('#cool').value));
  }

  function refreshVoicePreview() {
    $('#styleHint').textContent = (E.STYLES[state.style] || E.STYLES.formal).hint;
    $('#endingHint').textContent = (E.ENDINGS[state.ending] || E.ENDINGS.seumnida).hint;
    $('#voicePreview').textContent = '예) ' + E.previewVoice(state.style, state.ending, state.name || '하윤');
  }

  /* ------------------------------------------------ 과목 칩 (기관별) */
  function renderSubjectChips() {
    var org = E.ORGS[state.org] || E.ORGS.academy;
    var list = (org.subjects || []).slice();
    list.push(state.org === 'custom' ? '기타' : '기타과목');
    var box = $('#subjectChips');
    box.innerHTML = '';
    list.forEach(function (s) {
      var b = document.createElement('button');
      b.className = 'chip';
      b.setAttribute('data-subject', s);
      b.textContent = s;
      box.appendChild(b);
    });
    var title = $('#subjectTitle');
    if (title) title.textContent = org.subjectWord || '과목';
  }

  /* ------------------------------------------------ 값 → 화면 */
  function syncControls() {
    $('#studentName').value = state.name;
    $('#observation').value = state.text;
    $('#keywords').value = state.keywords;
    $('#episode').value = state.episode;
    $('#quote').value = state.quote;
    $('#sibling').value = state.sibling;
    $('#academy').value = state.academy;
    $('#motto').value = state.motto;
    $('#signature').value = state.signature;
    $('#subjectCustom').value = state.subjectCustom;
    $('#roleCustom').value = state.roleLabel;
    $('#orgCustom').value = state.orgLabel;
    $('#warmth').value = state.warmth;
    $('#lovely').value = state.lovely;
    $('#touch').value = state.touch;
    $('#cool').value = state.cool;
    $('#warmthVal').textContent = state.warmth;
    $('#lovelyVal').textContent = state.lovely;
    $('#touchVal').textContent = state.touch;
    $('#coolVal').textContent = state.cool;

    function mark(sel, attr, val) {
      $$(sel + ' .chip').forEach(function (b) {
        var on = b.getAttribute(attr) === val;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    mark('#orgChips', 'data-org', state.org);
    mark('#roleChips', 'data-role', state.roleKey);
    mark('#targetChips', 'data-target', state.target);
    mark('#subjectChips', 'data-subject', state.subject);
    mark('#lengthChips', 'data-length', String(state.length));
    mark('#styleChips', 'data-style', state.style);
    mark('#endingChips', 'data-ending', state.ending);

    var isCustomSub = state.subject === '기타과목' || state.subject === '기타';
    $('#subjectCustom').hidden = !isCustomSub;
    $('#roleCustom').hidden = state.roleKey !== 'custom';
    $('#orgCustom').hidden = state.org !== 'custom';
    $('#orgHint').textContent = ORG_HINTS[state.org] || ORG_HINTS.academy;
    $('#roleHint').textContent = ROLE_HINTS[state.roleKey] || ROLE_HINTS.principal;
    var sig = state.signature || defaultSignature();
    $('#rolePreview').innerHTML = '서명 미리보기 · <b>' + esc(sig) + '</b>';
    refreshToneHints();
    refreshVoicePreview();
    updateObsCount();
    updateEpCount();
    updateQuoteCount();
    renderKeywordPreview();
    renderHistory();
  }

  function updateObsCount() {
    var n = E.charCount($('#observation').value);
    $('#obsCount').textContent = n ? n.toLocaleString('ko-KR') + '자' : '';
  }
  function updateEpCount() {
    var n = $('#episode').value.length;
    $('#epCount').textContent = n;
    $('#epCount').parentNode.classList.toggle('near', n >= 90);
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

  /* ------------------------------------------------ 샘플 */
  function loadSample(key, quiet) {
    var s = E.SAMPLES.filter(function (x) { return x.key === key; })[0];
    if (!s) return;
    state.text = s.text;
    state.name = s.name;
    state.quote = s.quote || '';
    state.episode = '';
    if (s.org && E.ORGS[s.org]) {
      state.org = s.org;
      renderSubjectChips();
      if (!state.mottoTouched) state.motto = E.defaultMotto(s.org);
      if (!state.roleTouched) state.roleKey = E.ORGS[s.org].defaultRole;
    }
    if (s.subject) state.subject = s.subject;
    nameAuto = false;
    state.signatureTouched = false;
    refreshSignature();
    syncControls();
    save();
    $$('.chip.sample').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-sample') === key);
    });
    if (!quiet) toast(s.name + ' 샘플을 불러왔습니다');
  }

  /* ------------------------------------------------ 결과 카드 */
  function toneText(m) {
    return '다정 ' + m.warmth + ' · 사랑 ' + m.lovely + ' · 감동 ' + (m.touch == null ? 60 : m.touch) + ' · 냉철 ' + m.cool;
  }

  function nextId() { return 'card' + (++cardSeq); }

  function resultCardHTML(res, meta, title, id, opts) {
    var hasTarget = res.targetLength > 0;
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
      : '<span class="badge plain">기본 엔진</span>';
    var voice = res.meta.styleLabel && res.meta.endingLabel
      ? '<span class="badge plain">' + esc(res.meta.styleLabel) + ' · ' + esc(res.meta.endingLabel) + '</span>'
      : '';
    var badges = ''
      + '<span class="badge">' + res.chars.toLocaleString('ko-KR') + '자' + (hasTarget ? ' <span style="opacity:.6">(' + esc(diffLabel) + ')</span>' : '') + '</span>'
      + '<span class="badge plain">' + esc(res.meta.target) + ' · ' + esc(res.meta.subject || '미지정') + '</span>'
      + '<span class="badge plain">' + esc(toneText(res.meta)) + '</span>'
      + voice
      + engineBadge;
    var lenNote = '';
    if (hasTarget && Math.abs(diff) > res.targetLength * 0.15) {
      lenNote = diff > 0
        ? '<p class="len-note">목표 ' + res.targetLength + '자보다 ' + diff + '자 길어요. 더 짧게 하려면 관찰 내용이나 에피소드를 줄여 주세요.</p>'
        : '<p class="len-note">목표 ' + res.targetLength + '자보다 ' + (-diff) + '자 짧아요. 관찰 내용을 조금 더 넣으면 길어집니다.</p>';
    }
    var saveBtn = opts ? '<button class="btn ghost" data-act="save">기록에 남기기</button>' : '';

    return ''
      + '<article class="result" id="' + id + '">'
      + '  <div class="result-head"><h2>' + esc(title || '완성된 편지') + '</h2>'
      + '    <span class="who">' + esc(res.meta.name ? (res.meta.target === '학생 본인' ? res.meta.name + '에게' : res.meta.name + ' 어머님께') : '') + '</span></div>'
      + '  <div class="badges">' + badges + '</div>'
      + lenNote
      + '  <div class="letter" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true">' + esc(res.text) + '</div>'
      + '  <p class="edit-note">편지 내용을 눌러 바로 고칠 수 있습니다. 고치면 글자수가 함께 바뀝니다.</p>'
      + kwChips
      + '  <div class="result-foot">'
      + '    <button class="btn primary" data-act="copy">복사하기</button>'
      + saveBtn
      + '    <button class="btn ghost" data-act="rewrite">다시 쓰기</button>'
      + '  </div>'
      + '</article>';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderResults(list, scroll) {
    var col = $('#resultColumn');
    col.innerHTML = list.map(function (item) {
      cardStore[item.id] = item;
      return item.html;
    }).join('');
    bindCards();
    if (scroll) {
      var first = col.querySelector('.result');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function rewriteCard(card, meta, letter) {
    if (busy || !meta) return;
    meta.opts.seed = (meta.opts.seed || 0) + 1;
    var btn = $('[data-act="rewrite"]', card);
    var useAi = meta.last && meta.last.meta.engine === 'ai' && !!aiKey();
    if (!useAi) {
      applyRewrite(card, letter, meta, E.compose(meta.opts), '기본 엔진');
      toast('다른 표현으로 다시 썼습니다');
      return;
    }
    busy = true;
    if (btn) { btn.disabled = true; btn.textContent = 'AI가 다시 쓰는 중…'; }
    callGemini(buildPrompt(meta.opts, true), SYSTEM_TEXT, 2048)
      .then(function (raw) {
        applyRewrite(card, letter, meta, E.fromText(raw, meta.opts), 'AI 글쓰기');
        toast('AI가 다른 표현으로 다시 썼습니다');
      })
      .catch(function (err) {
        applyRewrite(card, letter, meta, E.compose(meta.opts), '기본 엔진');
        toast(aiErrorMessage(err) + ' 기본 엔진으로 다시 썼습니다', 3600);
      })
      .then(function () {
        busy = false;
        if (btn) { btn.disabled = false; btn.textContent = '다시 쓰기'; }
      });
  }

  function applyRewrite(card, letter, meta, res, engineLabel) {
    letter.innerText = res.text;
    var badges = $('.badges', card);
    if (badges) {
      badges.innerHTML = '<span class="badge">' + res.chars.toLocaleString('ko-KR') + '자</span>'
        + '<span class="badge plain">' + esc(res.meta.target) + ' · ' + esc(res.meta.subject || '미지정') + '</span>'
        + '<span class="badge plain">' + esc(toneText(res.meta)) + '</span>'
        + '<span class="badge plain">' + esc(res.meta.styleLabel || '') + ' · ' + esc(res.meta.endingLabel || '') + '</span>'
        + '<span class="badge ' + (engineLabel === 'AI 글쓰기' ? 'ai' : 'plain') + '">' + esc(engineLabel) + '</span>';
    }
    var kwBox = $('.kw-status', card);
    if (kwBox && res.keywords.length) {
      var html = '<span class="label">필수 단어</span>';
      res.keywords.forEach(function (k) {
        var ok = res.includedKeywords.indexOf(k) >= 0;
        html += '<span class="' + (ok ? 'kw-ok' : 'kw-no') + '">' + esc(ok ? '✓ ' : '· ') + esc(k) + '</span>';
      });
      kwBox.innerHTML = html;
    }
    meta.last = res;
  }

  function bindCards() {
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

  /* ------------------------------------------------ 이력 */
  function saveToHistory(card, meta, letter, btn) {
    if (!meta || !meta.opts) return;
    var text = letter.innerText.trim();
    if (!text) return;
    var o = meta.opts;
    var rec = {
      id: 'h' + Date.now() + Math.floor(Math.random() * 1000),
      at: stampNow(),
      date: todayStr(),
      name: o.name || '',
      sibling: o.sibling || '',
      target: o.target || '',
      subject: E.subjectText(o.subject, o.subjectCustom) || '',
      org: o.org || 'academy',
      role: o.roleKey || 'principal',
      style: o.style || 'formal',
      ending: o.ending || 'seumnida',
      chars: E.charCount(text),
      engine: (meta.last && meta.last.meta.engine) || 'basic',
      variant: o.variant || 0,
      text: text
    };
    history.unshift(rec);
    if (history.length > HIST_MAX) history = history.slice(0, HIST_MAX);
    persistHistory();
    renderHistory();
    if (btn) { btn.textContent = '기록됨 ✓'; btn.disabled = true; }
    toast('발송 기록에 남겼습니다 (' + rec.name + ' · ' + rec.at + ')', 2600);
  }

  function renderHistory() {
    var box = $('#historyList');
    if (!box) return;
    var count = history.length;
    $('#historyCount').textContent = count + '편';
    if (!count) {
      box.innerHTML = '<p class="hist-empty">아직 기록이 없습니다. 편지를 만든 뒤 <b>기록에 남기기</b>를 눌러 주세요.</p>';
      return;
    }
    var html = '';
    history.slice(0, 30).forEach(function (h) {
      var bodyText = String(h.text || '').replace(/^[^\n]*\n+/, '');
      var snip = bodyText.replace(/\n+/g, ' ').slice(0, 54);
      html += '<div class="hist-item">'
        + '<div class="hist-main">'
        + '<div class="hist-top"><b>' + esc(h.name || '이름 없음') + '</b>'
        + (h.sibling ? '<span class="hist-sib">형제 ' + esc(h.sibling) + '</span>' : '')
        + '<span class="hist-date">' + esc(h.at) + '</span></div>'
        + '<div class="hist-meta">' + esc(h.target) + ' · ' + esc(h.subject) + ' · ' + h.chars.toLocaleString('ko-KR') + '자 · ' + (h.engine === 'ai' ? 'AI' : '기본') + '</div>'
        + '<p class="hist-snip">' + esc(snip) + '…</p>'
        + '</div>'
        + '<div class="hist-actions">'
        + '<button class="mini-btn" data-hview="' + esc(h.id) + '">보기</button>'
        + '<button class="mini-btn del" data-hdel="' + esc(h.id) + '">삭제</button>'
        + '</div>'
        + '</div>';
    });
    box.innerHTML = html;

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
      text: h.text,
      chars: E.charCount(h.text),
      targetLength: 0,
      meta: {
        name: h.name, target: h.target, subject: h.subject,
        warmth: 70, lovely: 60, touch: 60, cool: 40,
        styleLabel: (E.STYLES[h.style] || E.STYLES.formal).label,
        endingLabel: (E.ENDINGS[h.ending] || E.ENDINGS.seumnida).label,
        engine: h.engine
      },
      keywords: [],
      includedKeywords: [],
      missingKeywords: []
    };
    var cardId = nextId();
    var col = $('#resultColumn');
    col.insertAdjacentHTML('afterbegin', resultCardHTML(res, res.meta, h.at + ' 기록', cardId));
    cardStore[cardId] = { id: cardId, opts: null, last: res };
    bindCards();
    var card = document.getElementById(cardId);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('기록에서 불러왔습니다');
  }

  /* ------------------------------------------------ 복사 */
  function copyText(text) {
    var done = function () { toast('편지를 복사했습니다. 문자·카톡에 붙여 넣으세요'); };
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

  /* ------------------------------------------------ AI (Gemini) */
  var SYSTEM_TEXT = [
    '당신은 한국의 교육기관에서 학부모님과 학생에게 편지를 쓰는 필자입니다.',
    '정중한 한국어 편지로, 따뜻하지만 사실에 근거해 씁니다.',
    '주어진 관찰 기록·에피소드·아이의 말에 없는 사실은 절대 지어내지 않습니다.',
    '결과는 편지 본문만 출력합니다. 목록, 번호, 마크다운, 이모지, 설명 문장은 넣지 않습니다.',
    '반드시 아래 네 가지 원칙을 지킵니다.',
    '① 기관의 철학을 문장 속에 자연스럽게 녹여 넣습니다. 철학 문구를 그대로 반복하지 말고 아이의 모습과 연결합니다.',
    '② 관찰 기록을 단순히 요약하지 않습니다. 아이의 심리와 성장 가능성을 해석해 깊이 있게 재구성합니다.',
    '③ 아이의 인용문과 필수 어휘를 최대한 살립니다. 인용문은 따옴표 그대로 넣고, 필수 어휘는 문장 안에 자연스럽게 배치합니다.',
    '④ 형제·자매나 이전 발송 이력과 겹치지 않게 첫인사·마무리·문장 패턴을 새롭게 씁니다. 모바일에서 읽기 좋게 3~4단락으로 나눕니다.'
  ].join(' ');

  function levelWord(v, kind) {
    if (kind === 'warmth') return v <= 40 ? '담백함' : (v < 70 ? '따뜻함' : '다정다감함');
    if (kind === 'lovely') return v <= 40 ? '차분함' : (v < 70 ? '정감' : '애정 가득함');
    if (kind === 'touch') return v <= 40 ? '감정을 아낌' : (v < 70 ? '뭉클함' : '눈물 한 방울');
    return v <= 40 ? '격려와 위로 중심' : (v < 70 ? '칭찬과 과제의 균형' : '객관적인 진단과 보완 전략 중심');
  }

  function historySummary(name, sibling) {
    var rows = history.filter(function (h) {
      return (name && h.name === name) || (sibling && (h.name === sibling || h.sibling === sibling));
    }).slice(0, 4);
    if (!rows.length) return '';
    return rows.map(function (h) {
      var head = String(h.text || '').replace(/\n+/g, ' ').slice(0, 45);
      return '- ' + h.at + ' · ' + h.name + (h.sibling ? '(형제 ' + h.sibling + ')' : '') + ' · "' + head + '…"';
    }).join('\n');
  }

  function buildPrompt(opts, isRewrite) {
    var org = E.ORGS[opts.org] || E.ORGS.academy;
    var roleKey = opts.roleKey || 'principal';
    var title = E.roleTitle(roleKey, opts.roleLabel, E.subjectText(opts.subject, opts.subjectCustom), opts.org);
    var toStudent = opts.target === '학생 본인';
    var S = E.STYLES[opts.style] || E.STYLES.formal;
    var En = E.ENDINGS[opts.ending] || E.ENDINGS.seumnida;
    var roleDesc = roleKey === 'principal'
      ? '기관 전체를 보는 원장. 기관 철학과 아이의 성장 흐름을 큰 시선에서 따뜻하고 든든하게 짚어 주는 어조.'
      : roleKey === 'pastor'
        ? '말씀과 기도로 아이를 만나는 교사. 신앙의 성장과 마음의 변화를 함께 짚어 주는 어조.'
        : '수업 현장에서 아이와 매일 호흡하는 담임강사. 수업에서 직접 본 디테일과 실제 변화를 생생하게 전하는 어조.';
    var L = [];
    L.push('아래 정보로 ' + (toStudent ? '학생 본인에게' : '학부모님께') + ' 드리는 편지 한 편을 써 주세요.');
    L.push('');
    L.push('[기관]');
    L.push('- 유형: ' + org.label);
    L.push('- 이름: ' + (opts.academy || 'CLS에듀케이션'));
    L.push('- 철학: "' + (opts.motto || org.defaultMotto) + '"');
    L.push('- 작성자: ' + (roleKey === 'principal' ? '원장' : title) + ' / 시선: ' + roleDesc);
    L.push('');
    L.push('[편지 정보]');
    L.push('- 받는 분: ' + (toStudent ? (opts.name ? opts.name + ' 학생' : '학생') : (opts.name ? opts.name + ' 어머님' : '학부모님')) + ' / 대상: ' + (opts.target || '재원생'));
    L.push('- 학생: ' + (opts.name || '(이름 없음)') + ' / ' + org.subjectWord + ': ' + (E.subjectText(opts.subject, opts.subjectCustom) || '미지정'));
    L.push('- 목표 글자수: ' + (opts.length || 500) + '자 (공백·줄바꿈 제외, ±10% 안)');
    L.push('- 문체: ' + S.label + ' (' + S.hint + ')');
    L.push('- 어미: ' + En.label + ' (' + En.hint + ') — 모든 문장을 이 어미로 통일해 주세요.');
    L.push('');
    L.push('[감정 지수] (10~100)');
    L.push('- 다정감 ' + (opts.warmth == null ? 70 : opts.warmth) + ' → ' + levelWord(opts.warmth == null ? 70 : opts.warmth, 'warmth'));
    L.push('- 사랑스러움 ' + (opts.lovely == null ? 60 : opts.lovely) + ' → ' + levelWord(opts.lovely == null ? 60 : opts.lovely, 'lovely'));
    L.push('- 감동 ' + (opts.touch == null ? 60 : opts.touch) + ' → ' + levelWord(opts.touch == null ? 60 : opts.touch, 'touch'));
    L.push('- 냉철함 ' + (opts.cool == null ? 40 : opts.cool) + ' → ' + levelWord(opts.cool == null ? 40 : opts.cool, 'cool'));
    L.push('');
    if ((opts.keywords || []).length) {
      L.push('[꼭 들어가야 하는 표현] 아래 표현을 글자 그대로 모두 자연스럽게 넣어 주세요.');
      opts.keywords.forEach(function (k) { L.push('- ' + k); });
      L.push('');
    }
    var q = String(opts.quote || '').replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, '').trim();
    if (q) {
      L.push('[아이의 오늘 한마디] 아이가 실제로 한 말입니다. 편지 중간에 따옴표로 그대로 인용해 주세요.');
      L.push('"' + q + '"');
      L.push('');
    }
    var ep = String(opts.episode || '').trim();
    if (ep) {
      L.push('[에피소드] 칭찬하고 싶은 작은 장면입니다. 따뜻한 일화로 살려 주세요.');
      L.push(ep);
      L.push('');
    }
    if (opts.sibling) {
      L.push('[형제·자매] ' + opts.sibling + '에게도 편지를 보냅니다. 첫인사와 마무리가 겹치지 않게 다른 표현으로 써 주세요.');
      L.push('');
    }
    var hs = historySummary(opts.name, opts.sibling);
    if (hs) {
      L.push('[이전 발송 이력] 같은 아이 또는 형제에게 보낸 최근 편지입니다. 첫 문장과 맺음말을 반복하지 마세요.');
      L.push(hs);
      L.push('');
    }
    L.push('[관찰 기록] (선생님이 적은 메모입니다. 문장을 그대로 옮기지 말고 편지 말투로 새로 써 주세요.)');
    L.push(String(opts.text || '').trim());
    L.push('');
    L.push('[편지 구성] — 모바일에서 읽기 좋게 3~4단락');
    L.push('1문단: 인사와 편지를 쓰는 이유 (첫 줄: "' + (toStudent ? (opts.name ? opts.name + '에게' : '학생에게') : (opts.name ? opts.name + ' 어머님께' : '어머님께')) + '")');
    L.push('2문단: 기관 철학을 아이의 모습과 연결');
    L.push('3문단: 아이의 좋은 변화와 장면 (관찰 기록·에피소드·인용문)');
    L.push('4문단: 조금 더 채워 갈 부분과 다음 계획, 가정에 부탁드리는 말과 맺음말');
    L.push('마지막 줄: 서명 "' + (String(opts.signature || '').trim() || E.defaultSignature(opts)) + '"');
    L.push('');
    L.push('[지켜야 할 것]');
    L.push('- 관찰 기록의 딱딱한 문장("~모습입니다", "~보입니다", "~부족합니다")을 그대로 쓰지 말고 편지 말투로 바꿔 주세요.');
    L.push('- 없는 사실, 없는 점수, 없는 사건을 만들지 마세요.');
    L.push('- 문단은 빈 줄 하나로 구분하고, 목록·기호·이모지·마크다운 없이 편지만 출력하세요.');
    L.push('- ' + En.label + '로 문장을 끝내세요.');
    if (isRewrite) L.push('- 앞서 쓴 편지와 다른 표현과 문단 흐름으로 다시 써 주세요. 같은 문장을 반복하지 마세요.');
    return L.join('\n');
  }

  function aiErrorMessage(err) {
    if (!err) return 'AI 연결에 실패했습니다.';
    if (err.name === 'AbortError') return 'AI 응답이 늦어 그만두었습니다.';
    if (err.status === 'nokey') return 'AI 키가 없습니다.';
    if (err.status === 400) return 'AI 키가 올바르지 않은 것 같습니다.';
    if (err.status === 403) return 'AI 키 권한이 막혀 있습니다(403). 새 키를 만들어 주세요.';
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
        generationConfig: { temperature: 0.95, topP: 0.95, maxOutputTokens: 2048 }
      };
      if (systemText) payload.systemInstruction = { parts: [{ text: systemText }] };
      if (model.indexOf('2.5') === 0) payload.generationConfig.thinkingConfig = { thinkingBudget: 0 };

      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 40000);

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
      $('#btnCompose').textContent = 'AI로 편지글 작성';
    } else {
      el.className = 'ai-status';
      el.textContent = '아직 키가 없습니다. 기본 엔진으로 편지를 만듭니다.';
      hint.textContent = '기본 엔진으로 쓰는 중';
      $('#apiKey').value = '';
      $('#apiKey').placeholder = 'AIza...';
      $('#btnSaveKey').textContent = '저장';
      $('#btnCompose').textContent = '설정 · 편지글 작성';
    }
    $('#aiModel').value = state.model;
  }

  function setBusy(on, label) {
    busy = on;
    var b = $('#btnCompose');
    b.disabled = on;
    if (on) b.textContent = label || '편지를 쓰고 있습니다…';
    else refreshAiUI();
  }

  /* ------------------------------------------------ 편지 작성 */
  function currentOptions(overrides) {
    var opts = {
      text: state.text,
      name: state.name,
      academy: state.academy,
      motto: state.motto,
      signature: state.signature || defaultSignature(),
      org: state.org,
      orgLabel: state.orgLabel,
      roleKey: state.roleKey,
      roleLabel: state.roleLabel,
      target: state.target,
      subject: state.subject,
      subjectCustom: state.subjectCustom,
      length: state.length,
      warmth: state.warmth,
      lovely: state.lovely,
      touch: state.touch,
      cool: state.cool,
      style: state.style,
      ending: state.ending,
      keywords: keywordsArray(),
      episode: state.episode,
      quote: state.quote,
      sibling: state.sibling,
      variant: historyIndex(state.name, state.sibling),
      seed: Math.floor(Math.random() * 7)
    };
    if (overrides) Object.keys(overrides).forEach(function (k) { opts[k] = overrides[k]; });
    return opts;
  }

  function composeOne() {
    if (busy) return;
    if (!state.text.trim()) {
      toast('관찰 내용을 먼저 적어 주세요');
      $('#observation').focus();
      return;
    }
    var opts = currentOptions();
    var key = aiKey();

    if (!key) {
      finishCompose(opts, E.compose(opts), '기본 엔진');
      return;
    }
    setBusy(true, 'AI가 편지를 쓰고 있습니다…');
    toast('AI가 관찰 기록을 읽고 편지를 쓰고 있습니다 (10~20초)');
    callGemini(buildPrompt(opts, false), SYSTEM_TEXT, 2048)
      .then(function (raw) {
        setBusy(false);
        finishCompose(opts, E.fromText(raw, opts), 'AI 글쓰기');
      })
      .catch(function (err) {
        setBusy(false);
        toast(aiErrorMessage(err) + ' 기본 엔진으로 만들었습니다', 3800);
        finishCompose(opts, E.compose(opts), '기본 엔진');
      });
  }

  function finishCompose(opts, res, engineLabel) {
    var id = nextId();
    var html = resultCardHTML(res, res.meta, '완성된 편지', id, opts);
    renderResults([{ id: id, html: html, opts: opts, last: res }], true);
    $$('.chip.sample').forEach(function (b) { b.classList.remove('is-on'); });
    var name = opts.name ? opts.name + ' ' : '';
    toast(name + (opts.target === '학생 본인' ? '학생' : '어머님') + ' 편지가 완성되었습니다 (' + res.chars + '자·' + engineLabel + ')', 2600);
  }

  function composeAll() {
    if (busy) return;
    var list = E.SAMPLES.map(function (s, i) {
      var opts = currentOptions({
        text: s.text,
        name: s.name,
        org: s.org || state.org,
        subject: s.subject || state.subject,
        quote: s.quote || '',
        episode: '',
        target: '재원생',
        seed: Math.floor(Math.random() * 7),
        variant: historyIndex(s.name, '') + i
      });
      var res = E.compose(opts);
      var id = nextId();
      return { id: id, html: resultCardHTML(res, res.meta, '완성된 편지', id, opts), opts: opts, last: res };
    });
    var col = $('#resultColumn');
    col.innerHTML = list.map(function (item) {
      cardStore[item.id] = item;
      return item.html;
    }).join('');
    bindCards();
    var first = col.querySelector('.result');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('샘플 ' + list.length + '명의 편지를 모두 만들었습니다 (기본 엔진)');
  }

  /* ------------------------------------------------ 이벤트 */
  function bind() {
    $('#installToggle').addEventListener('click', function () {
      var panel = $('#installPanel');
      var open = panel.hidden;
      panel.hidden = !open;
      this.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $$('.chip.sample').forEach(function (b) {
      b.addEventListener('click', function () { loadSample(b.getAttribute('data-sample')); });
    });
    $('#btnLoadAll').addEventListener('click', composeAll);

    var obs = $('#observation');
    obs.addEventListener('input', function () {
      state.text = obs.value;
      updateObsCount();
      if (!nameAuto && !$('#studentName').value.trim()) {
        var guess = E.detectName(obs.value);
        if (guess) {
          state.name = guess;
          nameAuto = true;
          $('#studentName').value = guess;
          refreshVoicePreview();
        }
      }
      save();
    });
    $('#studentName').addEventListener('input', function () {
      state.name = this.value;
      if (this.value.trim()) nameAuto = false;
      refreshVoicePreview();
      save();
    });

    // 기관 유형
    $('#orgChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.org = b.getAttribute('data-org');
      if (state.org !== 'custom') state.orgLabel = '';
      renderSubjectChips();
      var org = E.ORGS[state.org];
      if (!state.mottoTouched) state.motto = E.defaultMotto(state.org);
      if (!state.roleTouched) state.roleKey = org.defaultRole;
      if ((org.subjects || []).length && org.subjects.indexOf(state.subject) < 0) state.subject = org.subjects[0];
      refreshSignature();
      syncControls();
      save();
      if (state.org === 'custom') $('#orgCustom').focus();
    });
    $('#orgCustom').addEventListener('input', function () {
      state.orgLabel = this.value;
      save();
    });

    // 작성자 역할
    $('#roleChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.roleKey = b.getAttribute('data-role');
      state.roleTouched = true;
      if (state.roleKey !== 'custom') state.roleLabel = '';
      refreshSignature();
      syncControls();
      save();
      if (state.roleKey === 'custom') $('#roleCustom').focus();
    });
    $('#roleCustom').addEventListener('input', function () {
      state.roleLabel = this.value;
      refreshSignature();
      $('#roleHint').textContent = this.value.trim()
        ? '‘' + this.value.trim() + '’의 시선으로 씁니다. 서명도 그 이름으로 바뀝니다.'
        : ROLE_HINTS.custom;
      $('#rolePreview').innerHTML = '서명 미리보기 · <b>' + esc(state.signature || defaultSignature()) + '</b>';
      save();
    });

    // 수신 대상
    $('#targetChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.target = b.getAttribute('data-target');
      syncControls(); save();
    });

    // 과목
    $('#subjectChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.subject = b.getAttribute('data-subject');
      refreshSignature();
      syncControls();
      save();
      if (state.subject === '기타과목' || state.subject === '기타') $('#subjectCustom').focus();
    });
    $('#subjectCustom').addEventListener('input', function () {
      state.subjectCustom = this.value;
      refreshSignature();
      $('#rolePreview').innerHTML = '서명 미리보기 · <b>' + esc(state.signature || defaultSignature()) + '</b>';
      save();
    });

    // 글자수
    $('#lengthChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.length = Number(b.getAttribute('data-length'));
      syncControls(); save();
    });

    // 문체 · 어미
    $('#styleChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.style = b.getAttribute('data-style');
      syncControls(); save();
    });
    $('#endingChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.ending = b.getAttribute('data-ending');
      syncControls(); save();
    });

    // 슬라이더
    [['warmth', '#warmthVal'], ['lovely', '#lovelyVal'], ['touch', '#touchVal'], ['cool', '#coolVal']].forEach(function (pair) {
      var input = $('#' + pair[0]);
      input.addEventListener('input', function () {
        state[pair[0]] = Number(input.value);
        $(pair[1]).textContent = input.value;
        refreshToneHints();
        save();
      });
    });

    $('#keywords').addEventListener('input', function () {
      state.keywords = this.value;
      renderKeywordPreview();
      save();
    });

    var ep = $('#episode');
    ep.addEventListener('input', function () {
      if (ep.value.length > 100) ep.value = ep.value.slice(0, 100);
      state.episode = ep.value;
      updateEpCount();
      save();
    });

    var qEl = $('#quote');
    qEl.addEventListener('input', function () {
      if (qEl.value.length > 100) qEl.value = qEl.value.slice(0, 100);
      state.quote = qEl.value;
      updateQuoteCount();
      save();
    });

    $('#sibling').addEventListener('input', function () {
      state.sibling = this.value;
      save();
    });

    // 작성자 정보
    $('#academy').addEventListener('input', function () {
      state.academy = this.value;
      refreshSignature();
      syncControls();
      save();
    });
    $('#motto').addEventListener('input', function () {
      state.motto = this.value;
      state.mottoTouched = true;
      save();
    });
    $('#signature').addEventListener('input', function () {
      state.signature = this.value;
      state.signatureTouched = true;
      $('#rolePreview').innerHTML = '서명 미리보기 · <b>' + esc(state.signature) + '</b>';
      save();
    });

    // AI 설정
    $('#btnSaveKey').addEventListener('click', function () {
      var v = $('#apiKey').value.trim();
      if (!v) {
        toast(aiKey() ? '이미 키가 저장되어 있습니다. 바꾸려면 새 키를 붙여넣으세요' : 'API 키를 붙여 넣어 주세요', 3000);
        return;
      }
      if (!/^AIza[0-9A-Za-z\-_]{10,}$/.test(v)) { toast('AIza로 시작하는 키를 확인해 주세요', 3000); }
      setAiKey(v);
      state.model = $('#aiModel').value || state.model;
      try { localStorage.setItem(LS_AIMODEL, state.model); } catch (e) {}
      refreshAiUI();
      toast('AI 키를 이 폰에 저장했습니다');
    });
    $('#btnClearKey').addEventListener('click', function () {
      setAiKey('');
      refreshAiUI();
      toast('AI 키를 지웠습니다. 이제 기본 엔진으로 만듭니다');
    });
    $('#btnTestKey').addEventListener('click', function () {
      var v = $('#apiKey').value.trim();
      if (v) setAiKey(v);
      if (!aiKey()) { toast('먼저 API 키를 넣고 저장해 주세요'); return; }
      state.model = $('#aiModel').value || state.model;
      try { localStorage.setItem(LS_AIMODEL, state.model); } catch (e) {}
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
        f.type = 'text';
        this.textContent = '숨기기';
      } else {
        if (aiKey() && f.value.trim() === aiKey()) f.value = '';
        f.type = 'password';
        this.textContent = '보기';
      }
    });

    $('#btnCompose').addEventListener('click', composeOne);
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
  syncControls();
  refreshAiUI();
  registerSW();

  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
    $('#installToggle').textContent = '📱 앱으로 설치되어 있습니다 — 홈 화면에서 열 수 있어요';
    $('#installToggle').disabled = true;
  }
})();
