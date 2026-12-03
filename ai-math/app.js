/* AI수학동화 — 학습지 렌더링 · 잠금 · 인쇄 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var CURRICULUM = window.CURRICULUM || [];
  var LS = {
    inst: 'aimath.inst',
    grade: 'aimath.grade',
    unit: 'aimath.unit.',
    student: 'aimath.student',
    bridge: 'aimath.bridge',
    literacy: 'aimath.literacy',
    answers: 'aimath.answers',
    lock: 'aimath.lock',
    code: 'aimath.code',
    install: 'aimath.installHidden'
  };
  var DEFAULT_CODE = '2026';

  var state = {
    grade: 'g6',
    unit: null,
    bridge: 'link',
    literacy: 'story',
    student: '',
    inst: '',
    answers: false
  };

  var lockOn = false;
  var unlocked = false;

  /* ── 저장 ───────────────────────────── */
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function loadState() {
    var g = safeGet(LS.grade);
    if (g && CURRICULUM.some(function (x) { return x.grade === g; })) state.grade = g;
    state.unit = safeGet(LS.unit + state.grade) || null;
    state.bridge = safeGet(LS.bridge) || 'link';
    state.literacy = safeGet(LS.literacy) || 'story';
    state.student = safeGet(LS.student) || '';
    state.inst = safeGet(LS.inst) || '';
    state.answers = safeGet(LS.answers) === '1';
    lockOn = safeGet(LS.lock) === '1';
    try { unlocked = sessionStorage.getItem('aimath.unlocked') === '1'; } catch (e) { unlocked = false; }

    var q = (location.search || '') + (location.hash || '');
    if (/lock=1/.test(q)) { lockOn = true; safeSet(LS.lock, '1'); }
  }

  function code() { return safeGet(LS.code) || DEFAULT_CODE; }

  /* ── 데이터 ─────────────────────────── */
  function gradeObj(id) {
    for (var i = 0; i < CURRICULUM.length; i++) if (CURRICULUM[i].grade === id) return CURRICULUM[i];
    return CURRICULUM[0];
  }
  function unitObj() {
    var g = gradeObj(state.grade);
    var list = g.units || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === state.unit) return list[i];
    return list[0];
  }

  var BRIDGE = {
    start: { label: '개념 출발', note: '낯선 단원을 처음 만날 때 — 작은 숫자로 뜻을 확인합니다.' },
    link: { label: '연결 연습', note: '배운 개념을 문제에 그대로 이어 붙이는 연습입니다.' },
    deep: { label: '심화 도약', note: '한 단계 꼬아 둔 문제와 설명하기 문항입니다.' }
  };
  var LIT = {
    story: { label: '이야기 중심', note: '이야기를 온전히 읽고 어휘를 짚어 줍니다.' },
    principle: { label: '원리 탐색', note: '이야기 속에서 원리를 찾아 한 줄로 정리합니다.' },
    ai: { label: '서술 · AI 질문', note: '자기 말로 설명하고 AI에게 물을 질문을 만듭니다.' }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function today() {
    var d = new Date();
    var w = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '. (' + w + ')';
  }

  /* ── 설치 화면 ──────────────────────── */
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  /* ── 렌더: 설정 ─────────────────────── */
  function fillGradeSelect() {
    var sel = $('#gradeSel');
    sel.innerHTML = CURRICULUM.map(function (g) {
      return '<option value="' + esc(g.grade) + '">' + esc(g.label) + '</option>';
    }).join('');
    sel.value = state.grade;
  }

  function fillUnitSelect() {
    var g = gradeObj(state.grade);
    var sel = $('#unitSel');
    sel.innerHTML = (g.units || []).map(function (u) {
      return '<option value="' + esc(u.id) + '">' + esc(u.name) + '</option>';
    }).join('');
    var u = unitObj();
    state.unit = u.id;
    sel.value = u.id;
  }

  function syncControls() {
    $('#instInput').value = state.inst;
    $('#studentInput').value = state.student;
    $('#answersChk').checked = state.answers;
    $$('#segBridge button').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.value === state.bridge);
    });
    $$('#segLiteracy button').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.value === state.literacy);
    });
    $('#noteBridge').textContent = BRIDGE[state.bridge].note;
    $('#noteLiteracy').textContent = LIT[state.literacy].note;
  }

  /* ── 렌더: 학습지 ───────────────────── */
  function render() {
    var g = gradeObj(state.grade);
    var u = unitObj();
    var lit = state.literacy;
    var br = state.bridge;
    var name = state.student.trim() || '학생';
    var inst = state.inst.trim() || 'CLS에듀케이션 / 참인재미래교육협회 협력기관';

    var problems = (u.bridge && u.bridge[br]) || [];
    var asks = (u.ask && (u.ask[lit] || u.ask.story)) || [];
    var paras = (u.story.paras || []).map(function (p) {
      return '<p>' + p + '</p>';
    }).join('');

    var vocab = '';
    if (lit === 'story' && u.story.vocab && u.story.vocab.length) {
      vocab = '<div class="vocab"><b>어휘 도움</b> ' + u.story.vocab.map(function (v) {
        return '<span><b>' + esc(v[0]) + '</b> ' + esc(v[1]) + '</span>';
      }).join('') + '</div>';
    }

    var pull = '';
    if (lit !== 'story' && u.principleLine) {
      pull = '<div class="pull"><b>원리 한 줄</b><span>' + u.principleLine + '</span></div>';
    }

    var concepts = (u.concept || []).map(function (c) {
      return '<div class="concept"><b>' + c.t + '</b><p>' + c.d + '</p></div>';
    }).join('');

    var probs = problems.map(function (p, i) {
      var wide = (p.wide || (p.write || 1) >= 2 || (i === problems.length - 1 && problems.length % 2 === 1)) ? ' wide' : '';
      var n = (p.write === 0 || state.answers) ? 0 : (p.write || 1);
      var lines = '';
      for (var k = 0; k < n; k++) lines += '<div class="ansline"></div>';
      var ans = state.answers ? '<div class="ans"><span>정답</span> ' + p.a + '</div>' : '';
      return '<div class="prob' + wide + '">' +
        '<div class="q"><span class="no">' + (i + 1) + '</span><span>' + p.q + '</span></div>' +
        lines + ans + '</div>';
    }).join('');

    var askHtml = asks.map(function (q, i) {
      return '<div class="ask"><span class="no">Q' + (i + 1) + '</span>' +
        '<div class="ask-body"><div class="ask-q">' + q + '</div>' +
        '<div class="lines"><i></i><i></i><i></i><i></i></div></div></div>';
    }).join('');

    var aiPrompt = (lit === 'ai' && u.ask && u.ask.prompt)
      ? '<div class="aiprompt"><b>AI에게 이렇게 물어보세요</b> ' + u.ask.prompt + '</div>'
      : '';

    var html =
      '<div class="sh-head">' +
        '<div class="sh-inst">' + esc(inst) + '</div>' +
        '<div class="sh-tag">AI 수학동화 학습지</div>' +
      '</div>' +
      '<div class="sh-title-row">' +
        '<h2 class="sh-title">' + esc(u.name) +
          '<span class="sh-sub">' + esc(u.subtitle || u.story.title) + '</span></h2>' +
        '<div class="sh-badges">' +
          '<span class="badge grade">' + esc(g.label) + '</span>' +
          '<span class="badge bridge">' + esc(BRIDGE[br].label) + '</span>' +
          '<span class="badge lit">' + esc(LIT[lit].label) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="sh-meta">' +
        '<span class="nm">이름 <b>' + esc(name) + '</b></span>' +
        '<span class="dot">·</span>' +
        '<span>날짜 ' + today() + '</span>' +
        '<span class="dot">·</span>' +
        '<span>' + esc((u.term ? u.term + ' · ' : '') + '수학동화 1장') + '</span>' +
      '</div>' +

      '<section class="sh-sec story">' +
        '<h3><span class="n">1</span>오늘의 수학동화<span class="t2">「' + esc(u.story.title) + '」</span></h3>' +
        paras + pull + vocab +
      '</section>' +

      '<section class="sh-sec">' +
        '<h3><span class="n">2</span>핵심 개념 한눈에<span class="t2">외우지 말고, 왜 그런지</span></h3>' +
        '<div class="concepts">' + concepts + '</div>' +
      '</section>' +

      '<section class="sh-sec">' +
        '<h3><span class="n">3</span>기초 브릿지 연습<span class="t2">' + esc(BRIDGE[br].label) + '</span></h3>' +
        '<div class="probs">' + probs + '</div>' +
      '</section>' +

      '<section class="sh-sec">' +
        '<h3><span class="n">4</span>생각 열기 · AI 지휘 질문<span class="t2">내 말로 써 보기</span></h3>' +
        '<div class="asks">' + askHtml + '</div>' + aiPrompt +
      '</section>' +

      '<div class="sh-foot"><span>' + esc(inst) + '</span><span>AI수학동화 · ' + esc(u.name) + '</span></div>';

    $('#doc').innerHTML = html;
    fitSheet();
  }

  /* ── 한 장 맞춤 ─────────────────────── */
  function fitSheet() {
    var sheet = $('#sheet'), inner = $('.sheet-inner', sheet), doc = $('#doc');
    var note = $('#fitNote');
    doc.style.minHeight = '0';
    var fit = 1.1;
    sheet.style.setProperty('--fit', fit.toFixed(3));
    for (var i = 0; i < 42; i++) {
      var need = doc.getBoundingClientRect().height;
      if (need <= inner.clientHeight - 2) break;
      if (fit <= 0.7) break;
      fit = Math.max(0.7, fit - 0.01);
      sheet.style.setProperty('--fit', fit.toFixed(3));
    }
    doc.style.minHeight = '';
    if (note) note.textContent = fit >= 1.04 ? '글자를 키워 한 장을 채웠습니다' : (fit >= 0.995 ? 'A4 한 장에 꼭 맞습니다' : '한 장에 맞춰 자동 조절');
  }

  function fitScale() {
    if (window.matchMedia('print').matches) return;
    var stage = $('#stage'), sheet = $('#sheet'), scaler = $('#sheetScaler');
    var avail = stage.clientWidth;
    if (!avail) return;
    var pageW = sheet.offsetWidth || 794;
    var s = Math.min(1, avail / pageW);
    sheet.style.transform = s < 0.999 ? 'scale(' + s.toFixed(4) + ')' : '';
    scaler.style.height = s < 0.999 ? (sheet.offsetHeight * s) + 'px' : '';
  }

  /* ── 탭 ─────────────────────────────── */
  function setTab(tab) {
    document.body.dataset.tab = tab;
    $('#tabPanel').classList.toggle('is-on', tab === 'panel');
    $('#tabPreview').classList.toggle('is-on', tab === 'preview');
    $('#tabPanel').setAttribute('aria-selected', tab === 'panel');
    $('#tabPreview').setAttribute('aria-selected', tab === 'preview');
    if (tab === 'preview') requestAnimationFrame(function () { fitScale(); fitSheet(); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── 잠금 ───────────────────────────── */
  function applyLock() {
    var locked = lockOn && !unlocked;
    $('#gate').hidden = !locked;
    document.body.classList.toggle('is-locked', locked);
    var btn = $('#btnLock');
    btn.textContent = lockOn ? '🔒' : '🔓';
    btn.setAttribute('aria-pressed', lockOn ? 'true' : 'false');
    btn.setAttribute('aria-label', lockOn ? (unlocked ? '잠금 켜짐 — 지금 잠그기' : '잠김 — 코드 입력') : '잠금 꺼짐 — 잠금 켜기');
    $('#lockView').textContent = lockOn ? 'ON' : 'OFF';
    $('#btnLockToggle').textContent = lockOn ? '잠금 해제' : '잠금 켜기';
    $('#codeView').textContent = code();
    if (locked) {
      setTimeout(function () { $('#gateInput').focus(); }, 120);
    }
  }

  function askCodeThen(action) {
    if (!lockOn) { action(); return; }
    showGate(function () { action(); });
  }

  function showGate(afterOk) {
    var gate = $('#gate');
    gate.hidden = false;
    $('#gateMsg').textContent = '';
    $('#gateInput').value = '';
    setTimeout(function () { $('#gateInput').focus(); }, 120);
    gate.dataset.after = afterOk ? '1' : '';
    gate._after = afterOk || null;
  }

  function submitGate(e) {
    e.preventDefault();
    var val = $('#gateInput').value.trim();
    if (val === code()) {
      unlocked = true;
      try { sessionStorage.setItem('aimath.unlocked', '1'); } catch (err) {}
      var gate = $('#gate');
      var after = gate._after;
      gate._after = null;
      gate.hidden = true;
      applyLock();
      if (after) after(); else toast('열렸습니다');
      return;
    }
    $('#gateMsg').textContent = '인증코드가 맞지 않습니다. 다시 확인해 주세요.';
    $('#gateInput').classList.add('shake');
    setTimeout(function () { $('#gateInput').classList.remove('shake'); }, 360);
    $('#gateInput').select();
  }

  /* ── 인쇄 ───────────────────────────── */
  function doPrint() {
    if (lockOn && !unlocked) { showGate(function () { doPrint(); }); return; }
    render();
    fitSheet();
    setTimeout(function () { window.print(); }, 60);
  }

  /* ── 토스트 ─────────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ── 초기화 ─────────────────────────── */
  function init() {
    loadState();
    fillGradeSelect();
    fillUnitSelect();
    syncControls();
    render();
    applyLock();
    fitScale();

    // 학년
    $('#gradeSel').addEventListener('change', function (e) {
      state.grade = e.target.value;
      safeSet(LS.grade, state.grade);
      fillUnitSelect();
      syncControls();
      render();
    });

    // 단원
    $('#unitSel').addEventListener('change', function (e) {
      state.unit = e.target.value;
      safeSet(LS.unit + state.grade, state.unit);
      render();
    });

    // 입력
    $('#instInput').addEventListener('input', function (e) {
      state.inst = e.target.value;
      safeSet(LS.inst, state.inst);
      render();
    });
    $('#studentInput').addEventListener('input', function (e) {
      state.student = e.target.value;
      safeSet(LS.student, state.student);
      render();
    });

    // 단계
    $('#segBridge').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      state.bridge = b.dataset.value;
      safeSet(LS.bridge, state.bridge);
      syncControls();
      render();
    });
    $('#segLiteracy').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      state.literacy = b.dataset.value;
      safeSet(LS.literacy, state.literacy);
      syncControls();
      render();
    });

    // 정답
    $('#answersChk').addEventListener('change', function (e) {
      state.answers = e.target.checked;
      safeSet(LS.answers, state.answers ? '1' : '0');
      render();
    });

    // 탭
    $$('.tab').forEach(function (t) {
      t.addEventListener('click', function () { setTab(t.dataset.goto); });
    });

    // 인쇄
    $('#btnPrintPanel').addEventListener('click', doPrint);
    $('#btnPrintDock').addEventListener('click', doPrint);

    // 잠금 버튼
    $('#btnLock').addEventListener('click', function () {
      if (!lockOn) {
        lockOn = true;
        unlocked = true;
        safeSet(LS.lock, '1');
        try { sessionStorage.setItem('aimath.unlocked', '1'); } catch (e) {}
        applyLock();
        toast('잠금을 켰습니다 · 다음에 열 때 인증코드가 필요합니다');
        return;
      }
      if (unlocked) {
        unlocked = false;
        try { sessionStorage.setItem('aimath.unlocked', '0'); } catch (e) {}
        applyLock();
        toast('잠갔습니다');
        return;
      }
      showGate(null);
    });

    $('#gateForm').addEventListener('submit', submitGate);

    // 관리자
    $('#btnLockToggle').addEventListener('click', function () {
      if (lockOn && !unlocked) { showGate(function () { }); return; }
      lockOn = !lockOn;
      safeSet(LS.lock, lockOn ? '1' : '0');
      unlocked = true;
      try { sessionStorage.setItem('aimath.unlocked', '1'); } catch (e) {}
      applyLock();
      toast(lockOn ? '잠금을 켰습니다' : '잠금을 해제했습니다');
    });

    $('#btnChangeCode').addEventListener('click', function () {
      var now = window.prompt('새 인증코드를 입력하세요. (숫자 4~8자리를 권합니다)', code());
      if (now == null) return;
      now = now.trim();
      if (!/^[0-9A-Za-z]{4,8}$/.test(now)) { toast('4~8자의 숫자나 영문으로 정해 주세요'); return; }
      safeSet(LS.code, now);
      applyLock();
      toast('인증코드를 바꿨습니다');
    });

    $('#btnCopyLink').addEventListener('click', function () {
      var url = location.origin + location.pathname.replace(/index\.html$/, '') + '?lock=1';
      var done = function () { toast('회원 배포용 링크를 복사했습니다'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { window.prompt('이 링크를 복사해 보내 주세요', url); });
      } else {
        window.prompt('이 링크를 복사해 보내 주세요', url);
      }
    });

    // 설치 안내
    var installBar = $('#installBar');
    var installModal = $('#installModal');
    if (!isStandalone() && safeGet(LS.install) !== '1') installBar.hidden = false;
    $('#btnInstallClose').addEventListener('click', function () {
      installBar.hidden = true;
      safeSet(LS.install, '1');
    });
    function openInstall() { installModal.hidden = false; }
    $('#btnInstallHow').addEventListener('click', openInstall);
    $('#btnInstallGuide').addEventListener('click', openInstall);
    $('#btnInstallModalClose').addEventListener('click', function () { installModal.hidden = true; });
    installModal.addEventListener('click', function (e) { if (e.target === installModal) installModal.hidden = true; });

    var deferred = null;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferred = e;
      var now = $('#btnInstallNow');
      now.hidden = false;
      now.onclick = function () {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; now.hidden = true; });
      };
    });
    window.addEventListener('appinstalled', function () {
      installBar.hidden = true;
      installModal.hidden = true;
      safeSet(LS.install, '1');
      toast('홈 화면에 추가되었습니다');
    });

    // 반응형
    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { fitScale(); }, 120);
    });
    window.addEventListener('beforeprint', function () { fitSheet(); });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
