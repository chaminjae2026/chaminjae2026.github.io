/* CLS 어머님 편지쓰기 — 화면 동작 */
(function () {
  'use strict';

  var E = window.LetterEngine;
  var LS_KEY = 'clsLetter.v1';

  var state = {
    academy: 'CLS에듀케이션',
    motto: '최고의 가치는 사람입니다',
    signature: 'CLS에듀케이션 원장 최금란 드림',
    signatureTouched: false,
    target: '재원생',
    subject: '영어',
    subjectCustom: '',
    length: 500,
    warmth: 70,
    lovely: 60,
    cool: 40,
    name: '',
    text: '',
    keywords: '',
    episode: '',
    quote: ''
  };
  var nameAuto = false;
  var cardSeq = 0;
  var cardStore = {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ------------------------------------------------ 저장/복원 */
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      Object.keys(state).forEach(function (k) {
        if (saved[k] !== undefined && saved[k] !== null) state[k] = saved[k];
      });
    } catch (e) { /* 저장된 값이 없거나 깨졌으면 기본값으로 시작 */ }
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
    }, 250);
  }

  /* ------------------------------------------------ 토스트 */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2000);
  }

  /* ------------------------------------------------ 값 → 화면 */
  function syncControls() {
    $('#studentName').value = state.name;
    $('#observation').value = state.text;
    $('#keywords').value = state.keywords;
    $('#episode').value = state.episode;
    $('#quote').value = state.quote;
    $('#academy').value = state.academy;
    $('#motto').value = state.motto;
    $('#signature').value = state.signature;
    $('#subjectCustom').value = state.subjectCustom;
    $('#warmth').value = state.warmth;
    $('#lovely').value = state.lovely;
    $('#cool').value = state.cool;
    $('#warmthVal').textContent = state.warmth;
    $('#lovelyVal').textContent = state.lovely;
    $('#coolVal').textContent = state.cool;

    $$('#targetChips .chip').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-target') === state.target);
      b.setAttribute('aria-pressed', b.getAttribute('data-target') === state.target);
    });
    $$('#subjectChips .chip').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-subject') === state.subject);
      b.setAttribute('aria-pressed', b.getAttribute('data-subject') === state.subject);
    });
    $$('#lengthChips .chip').forEach(function (b) {
      b.classList.toggle('is-on', Number(b.getAttribute('data-length')) === Number(state.length));
      b.setAttribute('aria-pressed', Number(b.getAttribute('data-length')) === Number(state.length));
    });
    $('#subjectCustom').hidden = state.subject !== '기타과목';
    updateObsCount();
    updateEpCount();
    updateQuoteCount();
    renderKeywordPreview();
  }

  function updateObsCount() {
    var n = E.charCount($('#observation').value);
    $('#obsCount').textContent = n ? n.toLocaleString('ko-KR') + '자' : '';
  }

  function updateEpCount() {
    var el = $('#episode');
    var n = el.value.length;
    $('#epCount').textContent = n;
    $('#epCount').parentNode.classList.toggle('near', n >= 110);
  }

  function updateQuoteCount() {
    var el = $('#quote');
    var n = el.value.length;
    $('#quoteCount').textContent = n;
    $('#quoteCount').parentNode.classList.toggle('near', n >= 80);
  }

  function keywordsArray() {
    return String(state.keywords || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function renderKeywordPreview() {
    var box = $('#keywordPreview');
    var list = keywordsArray();
    box.innerHTML = '';
    list.forEach(function (k) {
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
    if (s.subject) state.subject = s.subject;
    nameAuto = false;
    syncControls();
    save();
    $$('.chip.sample').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-sample') === key);
    });
    if (!quiet) toast(s.name + ' 샘플을 불러왔습니다');
  }

  /* ------------------------------------------------ 결과 카드 */
  function toneText(meta) {
    return '다정 ' + meta.warmth + ' · 사랑 ' + meta.lovely + ' · 냉철 ' + meta.cool;
  }

  function nextId() { return 'card' + (++cardSeq); }

  function resultCardHTML(res, meta, title, id) {
    var diff = res.chars - res.targetLength;
    var diffLabel = diff >= 0 ? '+' + diff : String(diff);
    var kwChips = '';
    if (res.keywords.length) {
      kwChips = '<div class="kw-status"><span class="label">필수 단어</span>';
      res.keywords.forEach(function (k) {
        var ok = res.includedKeywords.indexOf(k) >= 0;
        kwChips += '<span class="' + (ok ? 'kw-ok' : 'kw-no') + '">' + esc(ok ? '✓ ' : '· ') + esc(k) + '</span>';
      });
      kwChips += '</div>';
    }
    var badges = ''
      + '<span class="badge">' + res.chars.toLocaleString('ko-KR') + '자 <span style="opacity:.6">(' + esc(diffLabel) + ')</span></span>'
      + '<span class="badge plain">' + esc(res.meta.target) + ' · ' + esc(res.meta.subject || '과목 미지정') + '</span>'
      + '<span class="badge plain">' + esc(toneText(res.meta)) + '</span>';
    var lenNote = '';
    if (Math.abs(diff) > res.targetLength * 0.15) {
      lenNote = diff > 0
        ? '<p class="len-note">목표 ' + res.targetLength + '자보다 ' + diff + '자 길어요. 더 짧게 하려면 관찰 내용이나 에피소드를 줄여 주세요.</p>'
        : '<p class="len-note">목표 ' + res.targetLength + '자보다 ' + (-diff) + '자 짧아요. 관찰 내용을 조금 더 넣으면 길어집니다.</p>';
    }

    return ''
      + '<article class="result" id="' + id + '">'
      + '  <div class="result-head"><h2>' + esc(title || '완성된 편지') + '</h2>'
      + '    <span class="who">' + esc(res.meta.name ? res.meta.name + ' 어머님께' : '어머님께') + '</span></div>'
      + '  <div class="badges">' + badges + '</div>'
      + lenNote
      + '  <div class="letter" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true">' + esc(res.text) + '</div>'
      + '  <p class="edit-note">편지 내용을 눌러 바로 고칠 수 있습니다. 고치면 글자수가 함께 바뀝니다.</p>'
      + kwChips
      + '  <div class="result-foot">'
      + '    <button class="btn primary" data-act="copy">복사하기</button>'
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

  function bindCards() {
    $$('.result').forEach(function (card) {
      var letter = $('.letter', card);
      var meta = cardStore[card.id];
      letter.addEventListener('input', function () {
        var n = E.charCount(letter.innerText);
        var badge = $('.badge', card);
        if (badge) badge.innerHTML = n.toLocaleString('ko-KR') + '자';
      });
      $('[data-act="copy"]', card).addEventListener('click', function () {
        copyText(letter.innerText);
      });
      $('[data-act="rewrite"]', card).addEventListener('click', function () {
        if (!meta) return;
        meta.opts.seed = (meta.opts.seed || 0) + 1;
        var res = E.compose(meta.opts);
        letter.innerText = res.text;
        var badges = $('.badges', card);
        if (badges) {
          badges.innerHTML = '<span class="badge">' + res.chars.toLocaleString('ko-KR') + '자</span>'
            + '<span class="badge plain">' + esc(res.meta.target) + ' · ' + esc(res.meta.subject || '과목 미지정') + '</span>'
            + '<span class="badge plain">' + esc(toneText(res.meta)) + '</span>';
        }
        meta.last = res;
        toast('다른 표현으로 다시 썼습니다');
      });
    });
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

  /* ------------------------------------------------ 편지 작성 */
  function currentOptions(overrides) {
    var opts = {
      text: state.text,
      name: state.name,
      academy: state.academy,
      motto: state.motto,
      signature: state.signature,
      target: state.target,
      subject: state.subject,
      subjectCustom: state.subjectCustom,
      length: state.length,
      warmth: state.warmth,
      lovely: state.lovely,
      cool: state.cool,
      keywords: keywordsArray(),
      episode: state.episode,
      quote: state.quote,
      seed: Math.floor(Math.random() * 7)
    };
    if (overrides) Object.keys(overrides).forEach(function (k) { opts[k] = overrides[k]; });
    return opts;
  }

  function composeOne() {
    if (!state.text.trim()) {
      toast('관찰 내용을 먼저 적어 주세요');
      $('#observation').focus();
      return;
    }
    var opts = currentOptions();
    var res = E.compose(opts);
    var id = nextId();
    var html = resultCardHTML(res, res.meta, '완성된 편지', id);
    renderResults([{ id: id, html: html, opts: opts, last: res }], true);
    $$('.chip.sample').forEach(function (b) { b.classList.remove('is-on'); });
    toast('편지가 완성되었습니다 (' + res.chars + '자)');
  }

  function composeAll() {
    var list = E.SAMPLES.map(function (s) {
      var opts = currentOptions({
        text: s.text,
        name: s.name,
        subject: s.subject || state.subject,
        quote: s.quote || '',
        episode: ''
      });
      var res = E.compose(opts);
      var id = nextId();
      return { id: id, html: resultCardHTML(res, res.meta, s.name + ' 어머님께', id), opts: opts, last: res };
    });
    // cardStore key는 카드마다 달라야 하므로 id를 미리 확정
    var col = $('#resultColumn');
    col.innerHTML = list.map(function (item) {
      cardStore[item.id] = item;
      return item.html;
    }).join('');
    bindCards();
    var first = col.querySelector('.result');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('네 분의 편지를 모두 만들었습니다');
  }

  /* ------------------------------------------------ 이벤트 */
  function bind() {
    // 설치 안내
    $('#installToggle').addEventListener('click', function () {
      var panel = $('#installPanel');
      var open = panel.hidden;
      panel.hidden = !open;
      this.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // 샘플
    $$('.chip.sample').forEach(function (b) {
      b.addEventListener('click', function () { loadSample(b.getAttribute('data-sample')); });
    });
    $('#btnLoadAll').addEventListener('click', composeAll);

    // 관찰 내용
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
        }
      }
      save();
    });
    $('#studentName').addEventListener('input', function () {
      state.name = this.value;
      if (this.value.trim()) nameAuto = false;
      save();
    });

    // 칩
    $('#targetChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.target = b.getAttribute('data-target');
      syncControls(); save();
    });
    $('#subjectChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.subject = b.getAttribute('data-subject');
      syncControls(); save();
      if (state.subject === '기타과목') $('#subjectCustom').focus();
    });
    $('#lengthChips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.length = Number(b.getAttribute('data-length'));
      syncControls(); save();
    });
    $('#subjectCustom').addEventListener('input', function () {
      state.subjectCustom = this.value; save();
    });

    // 슬라이더
    [['warmth', '#warmthVal'], ['lovely', '#lovelyVal'], ['cool', '#coolVal']].forEach(function (pair) {
      var input = $('#' + pair[0]);
      input.addEventListener('input', function () {
        state[pair[0]] = Number(input.value);
        $(pair[1]).textContent = input.value;
        save();
      });
    });

    // 필수 단어
    $('#keywords').addEventListener('input', function () {
      state.keywords = this.value;
      renderKeywordPreview();
      save();
    });

    // 에피소드
    var ep = $('#episode');
    ep.addEventListener('input', function () {
      if (ep.value.length > 120) ep.value = ep.value.slice(0, 120);
      state.episode = ep.value;
      updateEpCount();
      save();
    });

    // 아이의 오늘 한마디
    var qEl = $('#quote');
    qEl.addEventListener('input', function () {
      if (qEl.value.length > 90) qEl.value = qEl.value.slice(0, 90);
      state.quote = qEl.value;
      updateQuoteCount();
      save();
    });

    // 학원 정보
    $('#academy').addEventListener('input', function () {
      state.academy = this.value;
      if (!state.signatureTouched) {
        state.signature = this.value + ' 원장 최금란 드림';
        $('#signature').value = state.signature;
      }
      save();
    });
    $('#motto').addEventListener('input', function () { state.motto = this.value; save(); });
    $('#signature').addEventListener('input', function () {
      state.signature = this.value;
      state.signatureTouched = true;
      save();
    });

    // 작성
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
  bind();
  syncControls();
  registerSW();

  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
    $('#installToggle').textContent = '📱 앱으로 설치되어 있습니다 — 홈 화면에서 열 수 있어요';
    $('#installToggle').disabled = true;
  }
})();
