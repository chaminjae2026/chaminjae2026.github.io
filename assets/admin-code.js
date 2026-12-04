/* ============================================================
   참인재미래교육협회 — 홈페이지 내장 운영자 코드 발급기 (2026-12-03)

   본점(index.html) · 지역본부(branch/…) · 관악(gwanak/…)의 ‘나눔 상담’ 카드
   바로 아래에 작은 ‘운영자 전용 · 코드 발급’ 버튼을 만들고, 누르면 페이지를
   떠나지 않고 그 자리에서 발급기 모달을 엽니다. 주소 끝에 #admin-code 를
   붙여도 바로 열립니다. (페이지에 [data-acm-slot] 자리가 없으면 바닥글에
   버튼을 놓습니다.)

   · 정식 협약된 곳(본점·노원·부천)만 비밀번호 잠금 → 발급기가 열립니다.
     협약 전 지역(관악, 그 밖의 지역본부)은 버튼을 눌러도 발급기 대신
     ‘🤝 협약 완료 후 사용 가능한 기능입니다 — 지금은 체험(테스트)만’ 안내가
     먼저 나오고, 맨 아래 아주 작은 ‘협회 본부 운영자 인증’을 눌렀을 때만
     기존 잠금 화면(이 기기에서 이미 인증했다면 발급기)으로 넘어갑니다.

   · 운영자 비밀번호는 code-issue.html 과 같은 FNV-1a 해시(0x6c14ea93)로
     확인합니다. 비밀번호 자체는 이 파일에 들어 있지 않습니다.
   · 한 번 인증하면 localStorage 에 기억해, 본부장님·회장님 휴대폰에서는
     다음부터 비밀번호를 다시 묻지 않습니다(‘잠그기’로 언제든 해제).
     code-issue.html 도 같은 키를 읽고 쓰므로 두 화면의 인증이 이어집니다.
   · 코드 형식·체크섬은 assets/gate-code.js 한 곳에서만 만듭니다.
     (이 파일을 못 읽으면 발급하지 않고 안내만 합니다 — 잠기는 쪽으로 실패)
   · 발급 기록은 이 기기의 localStorage 에 최근 20개까지 남습니다.
   ============================================================ */
(function (global) {
  'use strict';

  var doc = global.document;
  if (!doc) return;

  /* 이미 붙어 있으면 두 번 만들지 않습니다. */
  if (global.CJAdminCode && global.CJAdminCode.open) return;

  var PASS_HASH = 0x6c14ea93;          /* 운영자 비밀번호 (code-issue.html 과 동일) */
  var LS_AUTH   = 'cjAdminUnlockedV1'; /* 이 기기 기억 — localStorage */
  var SS_AUTH   = 'cjIssueUnlockedV1'; /* code-issue.html 세션 키 (호환) */
  var LOG_KEY   = 'cjIssueLogV1';      /* 최근 발급 기록 — localStorage */
  var TARGET_KEY = 'cjIssueTargetV1';  /* 마지막으로 고른 보낼 대상 — localStorage */
  var MAX_LOG   = 20;

  var G = global.CJGateCode || null;   /* gate-code.js */
  var current = 'CMJ';                 /* 지금 고른 지역 앞자리 */
  var last = null;                     /* 방금 발급한 코드 */
  var target = 'elem';                 /* 지금 고른 보낼 대상 (elem · teen · adult) */
  var stage = '1';                     /* 지금 고른 설문 단계 (1 · 2) — 기본은 1차 */
  var includeVideo = false;            /* 안내 문자에 협회 소개 영상 주소를 넣을지 (기본은 넣지 않음) */
  var built = false;
  var els = {};
  var memory = {};

  /* ── 작은 도구들 ─────────────────────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function hashStr(t) {
    var h = 0x811c9dc5;
    for (var i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  /* 저장소 — 사생활 보호 모드처럼 막힌 브라우저에서도 화면이 멈추지 않게 */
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
  function storeRemove(kind, key) {
    try { var s = global[kind]; if (s) s.removeItem(key); } catch (e) { /* 무시 */ }
    delete memory[kind + ':' + key];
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
  function forgetAuth() {
    storeRemove('localStorage', LS_AUTH);
    storeRemove('sessionStorage', SS_AUTH);
  }

  /* ── gate-code.js (코드 형식·체크섬) ─────────────────── */
  var BASE = (function () {
    var s = doc.currentScript;
    if (!s) {
      var list = doc.getElementsByTagName('script');
      for (var i = list.length - 1; i >= 0; i--) {
        if (/admin-code\.js/.test(list[i].src || '')) { s = list[i]; break; }
      }
    }
    var src = s ? String(s.src || '') : '';
    if (!src) return 'assets/';
    return src.replace(/admin-code\.js(\?.*)?$/, '');
  })();

  var gateLoading = false;
  var gateQueue = [];
  function whenGate(cb) {
    if (global.CJGateCode) { G = global.CJGateCode; cb(true); return; }
    gateQueue.push(cb);
    if (gateLoading) return;
    gateLoading = true;
    var s = doc.createElement('script');
    s.src = BASE + 'gate-code.js?v=20261203a';
    s.async = true;
    s.onload = flush;
    s.onerror = flush;
    (doc.head || doc.documentElement).appendChild(s);

    function flush() {
      G = global.CJGateCode || null;
      gateLoading = false;
      var q = gateQueue;
      gateQueue = [];
      for (var i = 0; i < q.length; i++) q[i](!!G);
    }
  }

  /* ── 이 페이지가 어느 지점인지 ───────────────────────── */
  /* 전용 앞자리가 있는 지점 — 늘릴 때는 여기 한 줄 + gate-code.js PREFIXES 한 줄 */
  var BRANCH_PREFIX = {
    nowon: 'NW',
    bucheon: 'BC', 'bucheon-wonmi': 'BC', 'bucheon-sosa': 'BC', 'bucheon-ojeong': 'BC'
  };

  function prefixName(p) {
    if (G && G.prefixes && G.prefixes[p] && G.prefixes[p].name) return G.prefixes[p].name;
    if (p === 'NW') return '노원지역본부';
    if (p === 'BC') return '부천지역본부';
    return '협회 본점';
  }

  function queryId(search) {
    var id = '';
    try { id = String(new URLSearchParams(search).get('id') || '').trim().toLowerCase(); } catch (e) { id = ''; }
    if (!id) {
      var m = /[?&]id=([^&#]+)/.exec(search || '');
      if (m) { try { id = decodeURIComponent(m[1]).trim().toLowerCase(); } catch (e2) { id = ''; } }
    }
    return id;
  }

  function branchLabel() {
    var t = '';
    try { t = String(doc.title || ''); } catch (e) { /* 무시 */ }
    t = t.replace(/^\[[^\]]*\]\s*/, '').split('|')[0].trim();
    return /지역본부|본부/.test(t) ? t : '이 지점';
  }

  /* 정식 협약된 지점 — 본점·노원·부천(원미·소사·오정)뿐입니다.
     그 밖의 지역본부·관악은 버튼을 눌러도 발급기 대신 ‘협약 완료 후 사용 가능’ 안내를
     먼저 보여 주고, 하단의 아주 작은 ‘협회 본부 운영자 인증’으로만 잠금 화면에 닿습니다. */
  function pageContext() {
    var path = '', search = '';
    try { path = String(location.pathname || ''); search = String(location.search || ''); } catch (e) { /* 무시 */ }
    var id = queryId(search);
    var isGwanak = /\/gwanak\/(index\.html)?$/.test(path) || /\/gwanak$/.test(path);
    var isBranch = /\/branch\/(index\.html)?$/.test(path) || /\/branch$/.test(path);

    if (isGwanak) {
      return {
        prefix: 'CMJ',
        contracted: false,
        pageLabel: '관악지역본부(쏘윌아이)',
        note: '관악지역본부는 아직 전용 앞자리가 없어, 협회 본점(CMJ) 앞자리로 발급됩니다.'
      };
    }
    if (isBranch) {
      var p = BRANCH_PREFIX[id];
      if (p) return { prefix: p, contracted: true, pageLabel: prefixName(p), note: '' };
      var label = branchLabel();
      return {
        prefix: 'CMJ',
        contracted: false,
        pageLabel: label + ' 페이지',
        note: label + ' — 아직 전용 앞자리가 없어, 협회 본점(CMJ) 앞자리로 발급됩니다.'
      };
    }
    return { prefix: 'CMJ', contracted: true, pageLabel: '협회 본점', note: '' };
  }

  /* ── 발급 기록 ───────────────────────────────────────── */
  function loadLog() {
    var raw = storeGet('localStorage', LOG_KEY);
    if (!raw) return [];
    var arr = null;
    try { arr = JSON.parse(raw); } catch (e) { arr = null; }
    if (!arr || Object.prototype.toString.call(arr) !== '[object Array]') return [];
    var out = [];
    for (var i = 0; i < arr.length && out.length < MAX_LOG; i++) {
      var x = arr[i];
      if (x && x.code) out.push({ code: String(x.code), prefix: String(x.prefix || ''), name: String(x.name || ''), at: Number(x.at) || 0 });
    }
    return out;
  }
  function saveLog(list) { storeSet('localStorage', LOG_KEY, JSON.stringify(list.slice(0, MAX_LOG))); }
  function pushLog(code, prefix, name) {
    var list = loadLog();
    list.unshift({ code: code, prefix: prefix, name: name, at: Date.now() });
    saveLog(list);
    paintLog();
  }

  function stamp(ms) {
    var d = ms ? new Date(ms) : new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  /* ── 보낼 대상 3종 (2026-12-03 · 2026-12-04) ────────────────
     같은 코드라도 받는 분에 따라 말투와 안내가 달라야 해서 안내 문자를
     세 가지로 나누어 씁니다. 설문 주소는 survey.js 가 받는 ?level= 키를 씁니다
     (초등 elem · 중고등 · 청소년 mid · 성인 adult). 2026-12-04에 중등부·고등부
     탭을 `중고등 · 청소년` 한 탭으로 합쳐, 그 탭 안에서 학년과
     재학/학교 밖을 고르게 안내합니다. */
  var SURVEY_URL = 'https://chaminjae.or.kr/survey.html';
  var VIDEO_URL = 'https://chaminjae.or.kr/video.html';
  /* 2026-12-04 — 대상마다 붙던 긴 설명(desc)은 화면에서 걷어 냈습니다.
     칩 이름만으로 받는 분이 드러나고, 안내 문구 자체가 그 설명을 합니다. */
  var TARGETS = [
    { key: 'elem',  chip: '🎒 초등학생용',        name: '초등학생용',        level: 'elem'  },
    { key: 'teen',  chip: '📚 중고등 · 청소년용', name: '중고등 · 청소년용', level: 'mid'   },
    { key: 'adult', chip: '🌿 성인·부모용',       name: '성인·부모용',       level: 'adult' }
  ];

  function targetOf(key) {
    for (var i = 0; i < TARGETS.length; i++) if (TARGETS[i].key === key) return TARGETS[i];
    return TARGETS[0];
  }

  /* ── 설문 단계 2종 (2026-12-03) ────────────────────────
     같은 코드로 들어가되, 2차 심층 서면상담은 주소에 stage=2 를 붙여
     설문이 곧바로 심층 문항으로 열리게 합니다. 기본은 1차(주소 그대로)이고,
     단계는 기기에 기억하지 않습니다 — 발급기 화면은 늘 1차에서 시작합니다. */
  var STAGES = [
    { key: '1', chip: '1차 기본 서면상담', name: '1차 기본 서면상담' },
    { key: '2', chip: '2차 심층 서면상담 바로 열기', name: '2차 심층 서면상담' }
  ];

  function stageOf(key) {
    return String(key) === '2' ? STAGES[1] : STAGES[0];
  }

  function surveyUrl(level) {
    var q = [];
    if (stage === '2') q.push('stage=2');
    if (level) q.push('level=' + level);
    return SURVEY_URL + (q.length ? '?' + q.join('&') : '');
  }

  function orgLine(regionName) {
    var n = String(regionName || '');
    return n.indexOf('협회') === 0
      ? '참인재미래교육협회' + n.replace('협회', '')
      : '참인재미래교육협회 ' + n;
  }

  /* 2026-12-04 — 안내 문자를 짧게 다듬었습니다.
     설문 링크 1개 + 인증 코드 + 따뜻한 두세 줄이 전부입니다.
     협회 소개 영상 주소는 화면의 ‘🎬 영상 주소도 함께 넣기’를 골랐을 때만 붙습니다. */
  function messageFor(code, regionName, targetKey) {
    var org = orgLine(regionName);
    var t = targetOf(targetKey);
    var url = surveyUrl(t.level);
    var video = includeVideo ? '\n· 🎬 소개 영상: ' + VIDEO_URL : '';

    /* 2차 심층 서면상담 바로 열기 — 같은 코드로 stage=2 주소를 보냅니다. */
    if (stage === '2') {
      if (t.key === 'elem') {
        return '안녕하세요, ' + org + '입니다. 😊\n' +
          '1차 설문에 이어, 2차 심층 서면상담 안내를 드립니다.\n' +
          '\n· 인증 코드: ' + code +
          '\n· 2차 심층 주소: ' + url + video +
          '\n\n집 안의 분위기와 아이의 마음을 여쭙는 질문입니다. 진단도, 정답도 없습니다.\n' +
          '마치시면 2차 심층 편지형 결과지가 바로 나옵니다.\n' +
          '코드가 열리지 않으면 이 문자에 답을 주세요. 바로 도와 드리겠습니다.';
      }

      if (t.key === 'teen') {
        return '안녕하세요, ' + org + '입니다.\n' +
          '1차 설문에 이어, 조금 더 깊은 이야기를 나누는 2차 심층 서면상담 안내입니다.\n' +
          '\n· 인증 코드: ' + code +
          '\n· 2차 심층 주소: ' + url + video +
          '\n\n위쪽 ‘중고등 · 청소년’ 탭에서 학년을, 학교 밖이면 그 자리를 골라 주세요.\n' +
          '성적을 매기거나 진단하지 않습니다. 마치시면 2차 심층 편지형 결과지가 바로 나옵니다.\n' +
          '코드가 열리지 않으면 이 문자에 답을 주세요. 바로 도와 드리겠습니다.';
      }

      return '안녕하세요, ' + org + '입니다.\n' +
        '1차 설문에 이어 2차 심층 서면상담으로 모시겠습니다.\n' +
        '\n· 인증 코드: ' + code +
        '\n· 2차 심층 주소: ' + url + video +
        '\n\n주소를 여시면 ‘성인·부모’ 탭이 열립니다. 진단하거나 평가하지 않습니다.\n' +
        '마치시면 2차 심층 편지형 결과지가 바로 나오고, 협회로 함께 접수됩니다.\n' +
        '코드가 열리지 않으면 이 문자에 답을 주세요. 바로 도와 드리겠습니다.';
    }

    if (t.key === 'elem') {
      return '안녕! ' + org + '예요. 😊\n' +
        '너에게 보내는 비밀 코드를 넣으면, 나만의 답장 편지가 와요!\n' +
        '\n· 비밀 코드: ' + code +
        '\n· 들어갈 곳: ' + url + video +
        '\n\n엄마·아빠나 선생님과 함께 해도 좋아요.\n' +
        '코드가 열리지 않으면 이 문자에 답을 주면 바로 도와줄게요.';
    }

    if (t.key === 'teen') {
      return '안녕하세요, ' + org + '입니다.\n' +
        '나눔 상담 사전 설문 인증 코드를 보내 드립니다.\n' +
        '\n· 인증 코드: ' + code +
        '\n· 설문 주소: ' + url + video +
        '\n\n위쪽 ‘중고등 · 청소년’ 탭에서 학년을, 학교 밖이면 그 자리를 골라 주세요.\n' +
        '성적을 매기는 검사가 아니니 편하게 적어 주세요. 마치면 편지형 결과지가 바로 나옵니다.\n' +
        '코드가 열리지 않으면 이 문자에 답을 주세요. 바로 도와 드리겠습니다.';
    }

    return '안녕하세요, ' + org + '입니다.\n' +
      '아이와 부모가 함께 걷는 나눔 상담, 마음을 내어 주셔서 고맙습니다.\n' +
      '\n· 인증 코드: ' + code +
      '\n· 설문 주소: ' + url + video +
      '\n\n주소를 여시면 ‘성인·부모’ 탭이 열립니다. 진단하거나 평가하지 않으니 편하게 적어 주세요.\n' +
      '마치시면 편지형 결과지가 바로 나오고, 협회로 함께 접수됩니다.\n' +
      '코드가 열리지 않으면 이 문자에 답을 주세요. 바로 도와 드리겠습니다.';
  }

  /* ── 고객용 이용 안내 (2026-12-03) ──────────────────────
     발급한 코드와 상관없이 언제든 보낼 수 있는 안내입니다. 협회의
     비영리·평생동행 취지 + 이용 순서 + 결과를 쌓을수록 좋아지는 비교
     업데이트 팁 + 클릭 순서 그림 주소가 들어 있습니다. */
  var GUIDE_IMAGE = 'https://chaminjae.or.kr/assets/guide-click-order.png';
  var GUIDE_LINES = [
    '[참인재미래교육협회 · 나눔 상담 이용 안내]',
    '',
    '누구나 자기 삶의 주인공입니다. 최고의 가치는 사람입니다.',
    '비영리단체 참인재미래교육협회가 따뜻한 나눔과 응원으로 평생동행을 실천합니다.',
    '',
    '📌 이용 순서 (1분이면 끝나요!)',
    '① 받으신 링크로 들어가 인증 코드를 입력해요.',
    "② 학년(초등·중등·고등·성인·부모)을 고르고 편하게 답한 뒤 '결과지 편지 바로 보기'를 눌러요.",
    "③ 화면에 바로 답장 편지가 열리고, 위쪽 '📬 나의 편지 보기'에서 언제든 다시 읽을 수 있어요.",
    '',
    '💡 한 번으로 끝내지 마세요!',
    '결과지 입력이 쌓일수록 앞선 결과값과 비교해 좋아진 점 칭찬과 개선 방향이 계속 업데이트됩니다. 성장의 기록으로 꼭 잘 활용해 보세요!',
    '',
    '🖼️ 한눈에 보는 클릭 순서 그림:',
    GUIDE_IMAGE
  ];
  function guideText() { return GUIDE_LINES.join('\n'); }

  /* ── 복사 ────────────────────────────────────────────── */
  function copyText(text, okEl) {
    function done() {
      if (!okEl) return;
      okEl.classList.add('is-on');
      global.setTimeout(function () { okEl.classList.remove('is-on'); }, 1800);
    }
    function fallback() {
      var ta = doc.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      doc.body.appendChild(ta);
      ta.select();
      try { doc.execCommand('copy'); done(); } catch (e) { /* 무시 */ }
      doc.body.removeChild(ta);
    }
    if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  /* ── 보내기: 카톡·공유 / 문자로 보내기 (2026-12-03) ───────
     복사만 하던 안내 문자를 그 자리에서 바로 보낼 수 있게 합니다.
     · 💬 카톡·공유 — 문구를 클립보드에 복사한 뒤, 공유 시트를 열 수 있는
       기기(안드로이드·아이폰)에서는 navigator.share 로 카카오톡 등 앱을
       고르게 합니다. PC 브라우저에는 공유 시트가 없으므로 복사해 두고
       ‘카카오톡 창에 붙여넣어 보내 달라’고 안내합니다.
     · ✉️ 문자로 보내기 — sms:?body= 로 문구가 채워진 기본 문자 앱을 엽니다.
       문자 앱이 없는 PC 에서도 보낼 말을 잃지 않도록 먼저 복사해 두고 안내합니다.
     두 버튼 모두 아직 코드를 발급하지 않았을 때(예시 코드)는 잠깁니다. */
  var smsLink = null;
  var noteTimers = {};

  /* 화면 아래 잠깐 뜨는 안내 줄 — 코드 안내와 고객용 안내가 각자 자리를 씁니다. */
  function noteOn(el, slot, text) {
    if (!el) return;
    if (noteTimers[slot]) { global.clearTimeout(noteTimers[slot]); noteTimers[slot] = null; }
    el.textContent = text || '';
    el.hidden = !text;
    if (text) {
      noteTimers[slot] = global.setTimeout(function () {
        noteTimers[slot] = null;
        if (el) { el.hidden = true; el.textContent = ''; }
      }, 7000);
    }
  }
  function sendNote(text) { noteOn(els.sendNote, 'msg', text); }
  function guideNote(text) { noteOn(els.guideNote, 'guide', text); }

  function clearSendNote() {
    if (noteTimers.msg) { global.clearTimeout(noteTimers.msg); noteTimers.msg = null; }
    if (els.sendNote) { els.sendNote.hidden = true; els.sendNote.textContent = ''; }
  }

  function openSms(msg) {
    var href = 'sms:?body=' + encodeURIComponent(msg);
    if (!smsLink) {
      smsLink = doc.createElement('a');
      smsLink.id = 'acm-sms-link';
      smsLink.style.display = 'none';
      smsLink.setAttribute('aria-hidden', 'true');
      (doc.body || doc.documentElement).appendChild(smsLink);
    }
    smsLink.setAttribute('href', href);
    try { smsLink.click(); } catch (e) { /* 문자 앱이 없으면 그냥 복사본을 씁니다 */ }
    return href;
  }

  function shareText(msg, note, title) {
    if (!msg) return;
    /* 붙여넣을 수 있게 먼저 복사해 둡니다(공유 시트는 이 클릭 안에서 바로 엽니다). */
    copyText(msg, null);
    var nav = global.navigator || {};
    if (typeof nav.share !== 'function') {
      note('문구가 복사되었어요. 카카오톡 창에 붙여넣어 보내 주세요!');
      return;
    }
    try {
      var p = nav.share({ title: title || '참인재미래교육협회 나눔 상담 안내', text: msg });
      if (p && typeof p.then === 'function') {
        p.then(function () { note('공유 창을 열었어요. 보내실 앱을 골라 주세요.'); },
          function (err) {
            if (err && err.name === 'AbortError') return;   /* 그냥 닫으신 경우 */
            note('문구가 복사되었어요. 카카오톡 창에 붙여넣어 보내 주세요!');
          });
      } else {
        note('공유 창을 열었어요. 보내실 앱을 골라 주세요.');
      }
    } catch (e) {
      note('문구가 복사되었어요. 카카오톡 창에 붙여넣어 보내 주세요!');
    }
  }

  function smsText(msg, note) {
    if (!msg) return;
    copyText(msg, null);
    openSms(msg);
    note('안내 문구를 복사했어요. 문자 앱이 열리지 않으면 붙여넣어 보내 주세요.');
  }

  function shareMessage() {
    var msg = els.msg ? String(els.msg.textContent || '') : '';
    if (!msg || (els.share && els.share.disabled)) return;
    shareText(msg, sendNote, stage === '2' ? '참인재미래교육협회 2차 심층 서면상담 안내' : '');
  }

  function sendSms() {
    var msg = els.msg ? String(els.msg.textContent || '') : '';
    if (!msg || (els.sms && els.sms.disabled)) return;
    smsText(msg, sendNote);
  }

  /* 고객용 이용 안내 — 코드가 없어도 언제든 보낼 수 있습니다. */
  function copyGuide() {
    copyText(guideText(), els.guideOk);
  }
  function shareGuide() { shareText(guideText(), guideNote); }
  function sendGuideSms() { smsText(guideText(), guideNote); }

  /* ── 모달 만들기 ─────────────────────────────────────── */
  var STYLE = [
    '#acm-root{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-end;justify-content:center;font-family:var(--sans,"Pretendard Variable",Pretendard,"Noto Sans KR",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif)}',
    '#acm-root[hidden]{display:none}',
    '#acm-root .acm-backdrop{position:absolute;inset:0;background:rgba(30,26,22,.52);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);animation:acm-fade .18s ease-out}',
    '#acm-root .acm-dialog{position:relative;width:min(600px,100%);max-height:92vh;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--paper-solid,#FAF7F2);color:var(--ink,#2C2A29);border:1px solid var(--hairline,rgba(70,54,42,.14));border-radius:22px 22px 0 0;box-shadow:0 -20px 60px -30px rgba(30,26,22,.6);padding:22px 20px calc(24px + env(safe-area-inset-bottom,0px));font-size:15.5px;line-height:1.7;animation:acm-up .22s cubic-bezier(.22,.68,.16,1)}',
    '@media (min-width:680px){#acm-root{align-items:center;padding:24px}#acm-root .acm-dialog{border-radius:20px;padding:26px 26px 24px;box-shadow:0 40px 80px -40px rgba(30,26,22,.65);animation:acm-pop .2s ease-out}}',
    '@keyframes acm-fade{from{opacity:0}to{opacity:1}}',
    '@keyframes acm-up{from{transform:translateY(24px);opacity:.4}to{transform:none;opacity:1}}',
    '@keyframes acm-pop{from{transform:translateY(10px) scale(.98);opacity:.4}to{transform:none;opacity:1}}',
    '#acm-root .acm-head{display:flex;align-items:flex-start;gap:12px;margin:0 0 14px}',
    '#acm-root .acm-tag{margin:0 0 2px;font-size:11.5px;font-weight:700;letter-spacing:.1em;color:var(--terra-ink,#96522F)}',
    '#acm-root .acm-title{margin:0;font-family:var(--serif,"Noto Serif KR","Nanum Myeongjo",Georgia,serif);font-size:21px;font-weight:600;letter-spacing:-.01em;color:var(--forest-deep,#2C3D35);line-height:1.35}',
    '#acm-root .acm-x{margin-left:auto;flex:none;width:34px;height:34px;border-radius:50%;border:1px solid var(--hairline,rgba(70,54,42,.16));background:transparent;color:var(--muted,#5E5A56);font-size:15px;line-height:1;cursor:pointer;font-family:inherit}',
    '#acm-root .acm-x:hover{background:rgba(72,100,86,.08);color:var(--forest,#3B5249)}',
    '#acm-root .acm-lead{margin:0 0 16px;font-size:14.5px;line-height:1.75;color:var(--muted,#5E5A56);word-break:keep-all}',
    '#acm-root .acm-lead b{color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-label{display:block;margin:0 0 6px;font-size:13px;font-weight:700;color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-row{display:flex;flex-wrap:wrap;gap:9px;align-items:center}',
    '#acm-root .acm-row--tight{margin-top:10px}',
    '#acm-root .acm-input{flex:1 1 190px;min-width:0;padding:12px 14px;border-radius:12px;border:1.5px solid rgba(70,54,42,.18);background:#fff;color:var(--forest-deep,#2C3D35);font-family:inherit;font-size:16px;line-height:1.4}',
    '#acm-root .acm-input:focus{outline:none;border-color:var(--sage,#486456);box-shadow:0 0 0 3px rgba(72,100,86,.12)}',
    '#acm-root .acm-input--code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.08em;text-transform:uppercase}',
    '#acm-root .acm-btn{appearance:none;cursor:pointer;font-family:inherit;font-size:15px;font-weight:700;padding:12px 20px;border-radius:999px;border:1px solid transparent;background:var(--sage,#486456);color:#fff;line-height:1.3;transition:background .16s ease,transform .1s ease}',
    '#acm-root .acm-btn:hover{background:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-btn:active{transform:translateY(1px)}',
    '#acm-root .acm-btn--lg{width:100%;padding:15px 20px;font-size:16px}',
    '#acm-root .acm-btn--ghost{background:transparent;color:var(--forest,#3B5249);border-color:rgba(72,100,86,.42)}',
    '#acm-root .acm-btn--ghost:hover{background:rgba(72,100,86,.08)}',
    '#acm-root .acm-btn--sm{padding:8px 14px;font-size:13px}',
    '#acm-root .acm-btn[disabled]{opacity:.45;cursor:default}',
    /* 보내기 버튼 — 복사 · 카톡·공유 · 문자 (2026-12-03) */
    '#acm-root .acm-send{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 0}',
    '#acm-root .acm-send .acm-btn{padding:10px 16px}',
    /* 영상 주소 넣기 · 접어 두는 안내 문구 미리보기 (2026-12-04) */
    '#acm-root .acm-opt{display:flex;align-items:center;gap:7px;margin:10px 0 0;font-size:12.5px;line-height:1.45;font-weight:600;color:var(--muted,#5E5A56);cursor:pointer;word-break:keep-all}',
    '#acm-root .acm-opt input{flex:none;width:16px;height:16px;margin:0;accent-color:#486456}',
    '#acm-root .acm-prev{margin:10px 0 0}',
    '#acm-root .acm-prev summary{cursor:pointer;font-size:12.5px;font-weight:700;line-height:1.5;color:var(--forest,#3B5249);word-break:keep-all}',
    '#acm-root .acm-prev summary:hover{color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-prev[open] summary{margin-bottom:7px}',
    '#acm-root .acm-prev .acm-msg{margin:0;max-height:240px;overflow:auto}',
    '#acm-root .acm-btn--kakao{background:#FEE500;color:#3A1D1D;border-color:rgba(60,40,0,.14)}',
    '#acm-root .acm-btn--kakao:hover{background:#F7DB00;color:#2E1616}',
    '#acm-root .acm-send-note{margin:9px 0 0;font-size:12.5px;line-height:1.65;font-weight:700;color:#2F6B4F;word-break:keep-all}',
    '#acm-root .acm-send-note[hidden]{display:none}',
    '@media (max-width:480px){#acm-root .acm-send{gap:7px}#acm-root .acm-send .acm-btn{flex:1 1 auto;padding:10px 12px;font-size:13.5px}#acm-root .acm-send .acm-btn--copy{flex:1 1 100%}#acm-root .acm-send .acm-copied{flex:1 1 100%;margin:0}}',
    /* 고객용 이용 안내 — 코드 안내와 작은 구분선으로 나눕니다 (2026-12-03) */
    '#acm-root .acm-guide{margin:16px 0 0;padding:13px 0 0;border-top:1px dashed rgba(70,54,42,.22)}',
    '#acm-root .acm-guide>summary{cursor:pointer;font-size:14px;font-weight:800;line-height:1.5;color:var(--forest-deep,#2C3D35);word-break:keep-all}',
    '#acm-root .acm-guide>summary:hover{color:var(--forest,#3B5249)}',
    '#acm-root .acm-guide[open]>summary{margin-bottom:11px}',
    /* 접어 두는 아래쪽 도구들 — 최근 발급 코드 · 코드 확인 (2026-12-04) */
    '#acm-root .acm-fold{margin:14px 0 0;padding-top:12px;border-top:1px dashed rgba(70,54,42,.16)}',
    '#acm-root .acm-fold>summary{cursor:pointer;font-size:13.5px;font-weight:800;letter-spacing:.01em;color:var(--forest-deep,#2C3D35);line-height:1.5;margin:0;word-break:keep-all}',
    '#acm-root .acm-fold>summary:hover{color:var(--forest,#3B5249)}',
    '#acm-root .acm-fold[open]>summary{margin-bottom:8px}',
    '#acm-root .acm-guide .acm-send{margin-top:11px}',
    '#acm-root .acm-link{display:inline-flex;align-items:center;justify-content:center;text-decoration:none}',
    '#acm-root .acm-guide-more{margin:11px 0 0}',
    '#acm-root .acm-guide-more summary{cursor:pointer;font-size:12.5px;font-weight:700;color:var(--forest,#3B5249)}',
    '#acm-root .acm-guide-more summary:hover{color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-guide-more .acm-msg{margin-top:8px;max-height:210px;overflow:auto}',
    '#acm-root .acm-err{margin:12px 0 0;padding:9px 12px;border-radius:10px;background:#FBF0E8;border:1px solid rgba(150,82,47,.25);color:#96522F;font-size:13px;line-height:1.6}',
    '#acm-root .acm-note{margin:14px 0 0;font-size:12px;line-height:1.7;color:var(--muted,#5E5A56)}',
    '#acm-root .acm-bar{display:flex;align-items:center;gap:10px;margin:0 0 16px;padding:8px 8px 8px 12px;border-radius:12px;background:rgba(72,100,86,.08);border:1px solid rgba(72,100,86,.16)}',
    '#acm-root .acm-state{font-size:12.5px;font-weight:700;color:var(--forest,#3B5249)}',
    '#acm-root .acm-mini{margin-left:auto;flex:none;appearance:none;cursor:pointer;font-family:inherit;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;border:1px solid rgba(72,100,86,.35);background:#fff;color:var(--forest,#3B5249)}',
    '#acm-root .acm-mini:hover{background:rgba(72,100,86,.1)}',
    '#acm-root .acm-h{margin:20px 0 8px;font-size:13.5px;font-weight:800;letter-spacing:.01em;color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-h:first-of-type{margin-top:0}',
    '#acm-root .acm-regions{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}',
    '#acm-root .acm-region{display:block;padding:11px 13px;border-radius:12px;cursor:pointer;background:#fff;border:1.5px solid rgba(70,54,42,.14);text-align:left;font-family:inherit}',
    '#acm-root .acm-region b{display:block;font-size:14px;color:var(--forest-deep,#2C3D35);font-weight:700}',
    '#acm-root .acm-region span{display:block;margin-top:1px;font-size:11.5px;color:var(--muted,#5E5A56)}',
    '#acm-root .acm-region.is-on{border-color:var(--sage,#486456);background:#F3F7F2;box-shadow:0 0 0 1px rgba(72,100,86,.18) inset}',
    '#acm-root .acm-hint{margin:10px 0 0;font-size:12.5px;line-height:1.65;color:var(--muted,#5E5A56);word-break:keep-all}',
    '#acm-root .acm-hint b{color:var(--terra-ink,#96522F)}',
    '#acm-root .acm-go{margin:14px 0 0}',
    '#acm-root .acm-issued{margin:16px 0 0;padding:16px;border-radius:14px;background:linear-gradient(160deg,#FFF9F1,#F8F1E4);border:1px solid rgba(198,125,83,.35)}',
    '#acm-root .acm-issued[hidden]{display:none}',
    '#acm-root .acm-eyebrow{margin:0 0 4px;font-size:11.5px;font-weight:700;letter-spacing:.1em;color:var(--terra-ink,#96522F)}',
    '#acm-root .acm-code{margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:clamp(24px,7vw,32px);font-weight:700;letter-spacing:.1em;color:var(--forest-deep,#2C3D35);line-height:1.25;word-break:break-all}',
    '#acm-root .acm-copied{display:none;font-size:12px;font-weight:700;color:#2F6B4F}',
    '#acm-root .acm-copied.is-on{display:inline-block}',
    '#acm-root .acm-issued-note{margin:8px 0 0;font-size:12.5px;line-height:1.65;color:#6B3A24;word-break:keep-all}',
    '#acm-root .acm-msg{margin:10px 0 0;padding:12px 14px;border-radius:11px;background:#fff;border:1px dashed rgba(150,82,47,.4);font-size:12.5px;line-height:1.8;color:#3A3832;white-space:pre-wrap;word-break:keep-all}',
    '#acm-root .acm-msg-label{margin:16px 0 0;font-size:13px;font-weight:700;color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-msg-label span{font-weight:800;color:var(--terra-ink,#96522F)}',
    '#acm-root .acm-targets{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(136px,1fr))}',
    '#acm-root .acm-target{appearance:none;cursor:pointer;font-family:inherit;font-size:13.5px;font-weight:700;line-height:1.4;padding:12px 8px;border-radius:12px;text-align:center;background:#fff;border:1.5px solid rgba(70,54,42,.14);color:var(--forest-deep,#2C3D35);transition:border-color .15s ease,background .15s ease}',
    '#acm-root .acm-target:hover{border-color:rgba(72,100,86,.42);background:#FBFCFA}',
    '#acm-root .acm-target.is-on{border-color:var(--sage,#486456);background:#F3F7F2;box-shadow:0 0 0 1px rgba(72,100,86,.18) inset}',
    '@media (max-width:480px){#acm-root .acm-targets{grid-template-columns:repeat(3,1fr);gap:6px}#acm-root .acm-target{font-size:12px;padding:11px 3px}}',
    /* 설문 단계 2종 — 대상 칩 바로 아래 (2026-12-03) */
    '#acm-root .acm-stage-label{margin:14px 0 0;font-size:13px;font-weight:700;color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-stages{display:grid;gap:8px;grid-template-columns:1fr 1fr;margin-top:8px}',
    '#acm-root .acm-stage{appearance:none;cursor:pointer;font-family:inherit;font-size:13px;font-weight:700;line-height:1.4;padding:11px 8px;border-radius:12px;text-align:center;background:#fff;border:1.5px solid rgba(70,54,42,.14);color:var(--forest-deep,#2C3D35);transition:border-color .15s ease,background .15s ease}',
    '#acm-root .acm-stage:hover{border-color:rgba(198,125,83,.5);background:#FFFBF6}',
    '#acm-root .acm-stage.is-on{border-color:var(--terra,#C67D53);background:#FDF3EA;box-shadow:0 0 0 1px rgba(198,125,83,.22) inset}',
    '@media (max-width:480px){#acm-root .acm-stages{grid-template-columns:1fr}#acm-root .acm-stage{font-size:12.5px;padding:10px 6px}}',
    '#acm-root .acm-hist{margin:0;padding:0;list-style:none;display:grid;gap:6px}',
    '#acm-root .acm-hist li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:8px 11px;border-radius:10px;background:#fff;border:1px solid rgba(70,54,42,.12);font-size:12.5px;color:var(--muted,#5E5A56)}',
    '#acm-root .acm-hist .acm-h-code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;letter-spacing:.06em;color:var(--forest-deep,#2C3D35)}',
    '#acm-root .acm-hist .acm-h-name{font-weight:600;color:var(--terra-ink,#96522F)}',
    '#acm-root .acm-hist .acm-h-time{margin-left:auto;font-variant-numeric:tabular-nums;font-size:11.5px}',
    '#acm-root .acm-hist .acm-mini{margin-left:0;padding:3px 8px;font-size:11px}',
    '#acm-root .acm-empty{margin:2px 0 0;font-size:12.5px;color:var(--muted,#5E5A56)}',
    '#acm-root .acm-check-out{margin:10px 0 0;font-size:13.5px;font-weight:700;line-height:1.6}',
    '#acm-root .acm-check-out.is-ok{color:#2F6B4F}',
    '#acm-root .acm-check-out.is-no{color:#96522F}',
    '#acm-root .acm-footnote{margin:18px 0 0;padding-top:14px;border-top:1px solid rgba(70,54,42,.1);font-size:12px;line-height:1.7;color:var(--muted,#5E5A56);word-break:keep-all}',
    '#acm-root .acm-footnote b{color:var(--forest,#3B5249)}',

    /* 정식 협약 전 지점 — 발급기 대신 보여 주는 안내 */
    '#acm-root .acm-notice[hidden]{display:none}',
    '#acm-root .acm-badge{display:flex;align-items:center;justify-content:center;width:60px;height:60px;margin:4px auto 14px;border-radius:50%;background:rgba(72,100,86,.08);border:1px solid rgba(72,100,86,.18);font-size:27px;line-height:1}',
    '#acm-root .acm-notice-title{margin:0 0 10px;font-family:var(--serif,"Noto Serif KR","Nanum Myeongjo",Georgia,serif);font-size:19px;font-weight:600;letter-spacing:-.01em;line-height:1.45;color:var(--forest-deep,#2C3D35);text-align:center;word-break:keep-all}',
    '#acm-root .acm-notice-lead{margin:0 0 20px;font-size:14.5px;line-height:1.8;color:var(--muted,#5E5A56);text-align:center;word-break:keep-all}',
    '#acm-root .acm-notice-lead b{color:var(--forest-deep,#2C3D35);white-space:nowrap}',
    '#acm-root .acm-auth-link{display:block;margin:16px auto 0;padding:4px 6px;border:0;background:none;font-family:inherit;font-size:11.5px;line-height:1.5;color:var(--muted,#5E5A56);text-decoration:underline;text-underline-offset:3px;cursor:pointer;opacity:.8}',
    '#acm-root .acm-auth-link:hover,#acm-root .acm-auth-link:focus-visible{color:var(--forest,#3B5249);opacity:1}',

    /* 나눔 상담 카드 아래 작은 운영자 진입 버튼 — 방문자 시선을 끌지 않게 낮게 둡니다 */
    '.acm-foot{display:inline-flex;align-items:center;gap:0.4em;padding:5px 11px;border-radius:999px;border:1px solid rgba(243,236,225,.18);background:rgba(243,236,225,.05);color:rgba(243,236,225,.55);font-family:inherit;font-size:.7rem;font-weight:600;letter-spacing:.01em;line-height:1.5;cursor:pointer;transition:color .16s ease,border-color .16s ease,background .16s ease}',
    '.acm-foot:hover,.acm-foot:focus-visible{color:rgba(243,236,225,.95);border-color:rgba(243,236,225,.4);background:rgba(243,236,225,.1)}',
    '.acm-foot svg{width:12px;height:12px;flex:none;opacity:.9}',
    /* 밝은 바탕(나눔 상담 카드 아래)에 놓이는 자리 */
    '.acm-slot{position:relative;z-index:2;width:min(1180px,calc(100% - 32px));margin:0 auto;display:flex;justify-content:flex-end;padding:2px 0 10px}',
    '.acm-slot:empty{display:none}',
    '.acm-slot .acm-foot{color:var(--muted,#5E5A56);border-color:var(--hairline,rgba(70,54,42,.16));background:transparent;font-size:.72rem;padding:6px 12px}',
    '.acm-slot .acm-foot:hover,.acm-slot .acm-foot:focus-visible{color:var(--forest,#3B5249);border-color:rgba(72,100,86,.38);background:rgba(72,100,86,.06)}',
    '@media (max-width:720px){.acm-slot{width:calc(100% - 40px);padding:0 0 12px}}',
    '@media print{.acm-foot,#acm-root{display:none!important}}',
    'body.acm-open{overflow:hidden}'
  ].join('\n');

  var TEMPLATE = [
    '<div class="acm-backdrop" data-acm-close></div>',
    '<div class="acm-dialog" role="dialog" aria-modal="true" aria-labelledby="acm-title">',
    '  <div class="acm-head">',
    '    <div>',
    '      <p class="acm-tag">운영자 전용 · <span id="acm-page">협회 본점</span></p>',
    '      <h2 class="acm-title" id="acm-title">사전 설문 코드 발급</h2>',
    '    </div>',
    '    <button type="button" class="acm-x" data-acm-close aria-label="닫기">✕</button>',
    '  </div>',

    '  <div class="acm-notice" id="acm-notice" hidden>',
    '    <div class="acm-badge" aria-hidden="true">🤝</div>',
    '    <h3 class="acm-notice-title">협약 완료 후 사용 가능한 기능입니다</h3>',
    '    <p class="acm-notice-lead">정식 나눔 상담 코드 발급기는 <b>지역본부·협력기관 협약 체결 후</b> 운영자 비밀번호를 안내받아 사용하실 수 있습니다.<br>지금은 먼저 화면을 둘러보시며 <b>체험(테스트)</b>만 해 보세요!</p>',
    '    <button type="button" class="acm-btn acm-btn--lg" data-acm-close>닫기</button>',
    '    <button type="button" class="acm-auth-link" id="acm-auth-link">협회 본부 운영자 인증</button>',
    '  </div>',

    '  <form class="acm-lock" id="acm-lock" autocomplete="off">',
    '    <p class="acm-lead">협회에서 받으신 <b>운영자 비밀번호</b>를 한 번만 넣어 주세요. 이 기기에서는 다음부터 비밀번호 없이 바로 열립니다.</p>',
    '    <label class="acm-label" for="acm-pass">운영자 비밀번호</label>',
    '    <div class="acm-row">',
    '      <input class="acm-input" id="acm-pass" type="password" inputmode="text" autocomplete="current-password" placeholder="비밀번호" aria-describedby="acm-err">',
    '      <button class="acm-btn" type="submit">열기</button>',
    '    </div>',
    '    <p class="acm-err" id="acm-err" role="alert" hidden></p>',
    '    <p class="acm-note">공용 기기에서는 다 쓰신 뒤 <b>잠그기</b>를 눌러 주세요. 비밀번호를 잊으셨다면 협회(02-493-8899)로 알려 주세요.</p>',
    '  </form>',

    '  <div class="acm-tool" id="acm-tool" hidden>',
    '    <div class="acm-bar">',
    '      <span class="acm-state">🔓 이 기기에서 운영자 인증됨</span>',
    '      <button type="button" class="acm-mini" id="acm-forget">잠그기</button>',
    '    </div>',

    '    <h3 class="acm-h">1. 지역을 고르고 코드를 발급합니다</h3>',
    '    <div class="acm-regions" id="acm-regions" role="radiogroup" aria-label="지역 선택"></div>',
    '    <p class="acm-hint" id="acm-hint"></p>',
    '    <div class="acm-go"><button type="button" class="acm-btn acm-btn--lg" id="acm-issue">새 랜덤 코드 발급</button></div>',

    '    <div class="acm-issued" id="acm-issued" hidden>',
    '      <p class="acm-eyebrow">새로 발급한 코드 · <span id="acm-issued-region">—</span></p>',
    '      <p class="acm-code" id="acm-code">—</p>',
    '      <div class="acm-row acm-row--tight">',
    '        <button type="button" class="acm-btn acm-btn--ghost acm-btn--sm" id="acm-copy">코드 복사</button>',
    '        <span class="acm-copied" id="acm-copy-ok" role="status" aria-live="polite">복사했습니다</span>',
    '      </div>',
    '      <p class="acm-issued-note" id="acm-issued-note"></p>',
    '    </div>',

    '    <h3 class="acm-h">2. 보낼 대상을 고르고 안내 문자를 보냅니다</h3>',
    '    <div class="acm-targets" id="acm-targets" role="radiogroup" aria-label="보낼 대상 선택"></div>',
    '    <p class="acm-hint" id="acm-target-hint"></p>',
    '    <p class="acm-stage-label">설문 단계</p>',
    '    <div class="acm-stages" id="acm-stages" role="radiogroup" aria-label="설문 단계 선택"></div>',
    '    <p class="acm-hint" id="acm-target-hint" hidden></p>',
    '    <label class="acm-opt"><input type="checkbox" id="acm-video-opt"> 🎬 영상 주소도 함께 넣기</label>',
    '    <div class="acm-send acm-send--main">',
    '      <button type="button" class="acm-btn acm-btn--sm acm-btn--copy" id="acm-copy-msg">설문지(인증코드 포함) 복사</button>',
    '      <button type="button" class="acm-btn acm-btn--sm acm-btn--kakao" id="acm-msg-share">💬 카톡·공유</button>',
    '      <button type="button" class="acm-btn acm-btn--sm acm-btn--ghost" id="acm-msg-sms">✉️ 문자로 보내기</button>',
    '      <span class="acm-copied" id="acm-msg-ok" role="status" aria-live="polite">복사했습니다</span>',
    '    </div>',
    '    <p class="acm-send-note" id="acm-send-note" role="status" aria-live="polite" hidden></p>',
    '    <details class="acm-prev"><summary>안내 문구 미리보기 · <span id="acm-target-name">초등학생용</span></summary><div class="acm-msg" id="acm-msg"></div></details>',

    '    <details class="acm-guide">',
    '      <summary>📖 [선택] 고객용 이용 안내 함께 보내기</summary>',
    '      <div class="acm-send">',
    '        <button type="button" class="acm-btn acm-btn--sm acm-btn--copy" id="acm-guide-copy">안내 문구 복사</button>',
    '        <button type="button" class="acm-btn acm-btn--sm acm-btn--kakao" id="acm-guide-share">💬 카톡·공유</button>',
    '        <button type="button" class="acm-btn acm-btn--sm acm-btn--ghost" id="acm-guide-sms">✉️ 문자로 보내기</button>',
    '        <a class="acm-btn acm-btn--sm acm-btn--ghost acm-link" href="' + GUIDE_IMAGE + '" target="_blank" rel="noopener">🖼️ 클릭 순서 그림 보기</a>',
    '        <span class="acm-copied" id="acm-guide-ok" role="status" aria-live="polite">복사했습니다</span>',
    '      </div>',
    '      <p class="acm-send-note" id="acm-guide-note" role="status" aria-live="polite" hidden></p>',
    '      <details class="acm-guide-more"><summary>보낼 문구 미리 보기</summary><div class="acm-msg" id="acm-guide-preview"></div></details>',
    '    </details>',

    '    <details class="acm-fold"><summary class="acm-h">최근 발급한 코드 (이 기기)</summary>',
    '      <ul class="acm-hist" id="acm-hist"></ul>',
    '      <p class="acm-empty" id="acm-hist-empty">아직 이 기기에서 발급한 코드가 없습니다.</p>',
    '    </details>',

    '    <details class="acm-fold"><summary class="acm-h">3. 받은 코드가 맞는지 확인하기</summary>',
    '      <div class="acm-row">',
    '        <input class="acm-input acm-input--code" id="acm-check" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="예: NW-7K3Q-9C" aria-label="확인할 인증 코드">',
    '        <button type="button" class="acm-btn acm-btn--ghost" id="acm-check-btn">확인</button>',
    '      </div>',
    '      <p class="acm-check-out" id="acm-check-out" role="status" aria-live="polite"></p>',
    '    </details>',

    '    <p class="acm-footnote">1차·2차 모두 <b>같은 코드</b>로 들어갑니다. 설문 주소는 <b>chaminjae.or.kr/survey.html</b> 이고, 보내는 일은 위 버튼에서 직접 해 주세요.</p>',
    '  </div>',
    '</div>'
  ].join('\n');

  function el(id) { return doc.getElementById(id); }

  /* 스타일은 바닥글 버튼이 보이는 순간부터 필요합니다(첫 방문에 기본 버튼 모양이
     잠깐이라도 보이지 않도록). 그래서 build() 가 아니라 start() 에서 먼저 넣습니다. */
  function ensureStyle() {
    if (doc.getElementById('acm-style')) return;
    var style = doc.createElement('style');
    style.id = 'acm-style';
    style.appendChild(doc.createTextNode(STYLE));
    (doc.head || doc.documentElement).appendChild(style);
  }

  function build() {
    if (built) return;
    built = true;

    ensureStyle();

    var root = doc.createElement('div');
    root.id = 'acm-root';
    root.setAttribute('hidden', '');
    root.innerHTML = TEMPLATE;
    doc.body.appendChild(root);

    els.root = root;
    els.dialog = root.querySelector('.acm-dialog');
    els.notice = el('acm-notice');
    els.lock = el('acm-lock');
    els.pass = el('acm-pass');
    els.err = el('acm-err');
    els.tool = el('acm-tool');
    els.page = el('acm-page');
    els.regions = el('acm-regions');
    els.hint = el('acm-hint');
    els.issued = el('acm-issued');
    els.issuedRegion = el('acm-issued-region');
    els.code = el('acm-code');
    els.issuedNote = el('acm-issued-note');
    els.msg = el('acm-msg');
    els.hist = el('acm-hist');
    els.histEmpty = el('acm-hist-empty');
    els.check = el('acm-check');
    els.checkOut = el('acm-check-out');
    els.targets = el('acm-targets');
    els.targetName = el('acm-target-name');
    els.targetHint = el('acm-target-hint');
    els.stages = el('acm-stages');
    els.videoOpt = el('acm-video-opt');
    els.copyMsg = el('acm-copy-msg');
    els.share = el('acm-msg-share');
    els.sms = el('acm-msg-sms');
    els.sendNote = el('acm-send-note');
    els.guideNote = el('acm-guide-note');
    els.guideOk = el('acm-guide-ok');
    el('acm-guide-preview').textContent = guideText();

    var savedTarget = storeGet('localStorage', TARGET_KEY);
    if (savedTarget === 'elem' || savedTarget === 'teen' || savedTarget === 'adult') target = savedTarget;

    /* 닫기 */
    root.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== root) {
        if (t.getAttribute && t.getAttribute('data-acm-close') !== null) { close(); return; }
        t = t.parentNode;
      }
    });

    /* 안내 화면 → 협회 본부 운영자만 잠금 화면으로 (아주 작은 링크) */
    el('acm-auth-link').addEventListener('click', function () {
      if (isUnlocked()) showTool(); else showLock();
    });

    /* 비밀번호 */
    els.lock.addEventListener('submit', function (e) {
      if (e) e.preventDefault();
      var val = String(els.pass.value || '').trim();
      if (hashStr(val) === PASS_HASH) {
        rememberAuth();
        els.err.hidden = true;
        showTool();
      } else {
        els.err.textContent = val
          ? '비밀번호가 맞지 않습니다. 협회에서 받으신 번호를 다시 확인해 주세요.'
          : '운영자 비밀번호를 넣어 주세요.';
        els.err.hidden = false;
        try { els.pass.select(); } catch (e3) { /* 무시 */ }
      }
    });
    els.pass.addEventListener('input', function () { els.err.hidden = true; });

    /* 잠그기 */
    el('acm-forget').addEventListener('click', function () {
      forgetAuth();
      showLock();
    });

    /* 발급 */
    el('acm-issue').addEventListener('click', issue);
    el('acm-copy').addEventListener('click', function () { if (last) copyText(last, el('acm-copy-ok')); });
    els.copyMsg.addEventListener('click', function () {
      if (els.copyMsg.disabled) return;
      if (els.msg.textContent) copyText(els.msg.textContent, el('acm-msg-ok'));
    });
    els.share.addEventListener('click', shareMessage);
    els.sms.addEventListener('click', sendSms);
    el('acm-guide-copy').addEventListener('click', copyGuide);
    el('acm-guide-share').addEventListener('click', shareGuide);
    el('acm-guide-sms').addEventListener('click', sendGuideSms);

    /* 보낼 대상 3종 */
    els.targets.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== els.targets) {
        if (t.getAttribute && t.getAttribute('data-target')) { setTarget(t.getAttribute('data-target')); return; }
        t = t.parentNode;
      }
    });

    /* 영상 주소 넣기 — 골랐을 때만 안내 문자에 한 줄이 붙습니다. */
    if (els.videoOpt) {
      els.videoOpt.addEventListener('change', function () {
        includeVideo = !!els.videoOpt.checked;
        paintMessage();
      });
    }

    /* 설문 단계 2종 */
    els.stages.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== els.stages) {
        if (t.getAttribute && t.getAttribute('data-stage')) { setStage(t.getAttribute('data-stage')); return; }
        t = t.parentNode;
      }
    });

    /* 기록 복사 */
    els.hist.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.getAttribute && t.getAttribute('data-copy')) {
        copyText(t.getAttribute('data-copy'), t);
        t.textContent = '복사됨';
        global.setTimeout(function () { t.textContent = '복사'; }, 1500);
      }
    });

    /* 코드 확인 */
    el('acm-check-btn').addEventListener('click', check);
    els.check.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); check(); }
    });
    els.check.addEventListener('input', function () {
      els.checkOut.textContent = '';
      els.checkOut.className = 'acm-check-out';
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !root.hidden) close();
    });
  }

  function paintRegions() {
    var keys = (G && G.prefixes) ? Object.keys(G.prefixes) : ['CMJ', 'NW', 'BC'];
    var html = '';
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var p = (G && G.prefixes && G.prefixes[k]) || {};
      html += '<button type="button" class="acm-region' + (k === current ? ' is-on' : '') + '" role="radio" aria-checked="' + (k === current ? 'true' : 'false') + '" data-key="' + esc(k) + '">' +
        '<b>' + esc(p.name || prefixName(k)) + '</b><span>' + esc(p.region || '') + '</span></button>';
    }
    els.regions.innerHTML = html;
    paintHint();
    paintMessage();
  }

  /* 고른 지역 확인 줄은 전용 앞자리가 없는 지점에서만 띄웁니다.
     2026-12-04 — 고른 칩이 이미 드러나므로, 본점·노원·부천에서는 한 줄도 쓰지 않습니다. */
  function paintHint() {
    if (!els.hint) return;
    var ctx = pageContext();
    if (ctx.note && current === ctx.prefix) {
      els.hint.hidden = false;
      els.hint.innerHTML = esc(ctx.note);
    } else {
      els.hint.hidden = true;
      els.hint.innerHTML = '';
    }
  }

  var regionsBound = false;

  /* ── 보낼 대상 칩과 안내 문구 미리보기 ───────────────── */
  function setTarget(key) {
    var t = targetOf(key);
    if (t.key === target) return;
    target = t.key;
    storeSet('localStorage', TARGET_KEY, target);
    paintTargets();
    paintMessage();
  }

  function paintTargets() {
    if (!els.targets) return;
    var html = '';
    for (var i = 0; i < TARGETS.length; i++) {
      var t = TARGETS[i];
      var on = t.key === target;
      html += '<button type="button" class="acm-target' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-target="' + esc(t.key) + '">' + esc(t.chip) + '</button>';
    }
    els.targets.innerHTML = html;
  }

  /* ── 설문 단계 칩 (2026-12-03) ────────────────────── */
  function setStage(key) {
    var s = stageOf(key);
    if (s.key === stage) return;
    stage = s.key;
    paintStages();
    paintMessage();
  }

  function paintStages() {
    if (!els.stages) return;
    var html = '';
    for (var i = 0; i < STAGES.length; i++) {
      var s = STAGES[i];
      var on = s.key === stage;
      html += '<button type="button" class="acm-stage' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-stage="' + esc(s.key) + '">' + esc(s.chip) + '</button>';
    }
    els.stages.innerHTML = html;
  }

  function paintMessage() {
    if (!els.msg) return;
    var t = targetOf(target);
    /* 코드를 아직 발급하지 않았으면 예시 코드로 보여 주고 복사는 잠급니다. */
    var code = last || (current + '-XXXX-XX');
    els.msg.textContent = messageFor(code, prefixName(current), t.key);
    if (els.targetName) els.targetName.textContent = t.name + (stage === '2' ? ' · 2차' : '');
    if (els.copyMsg) els.copyMsg.disabled = !last;
    if (els.share) els.share.disabled = !last;
    if (els.sms) els.sms.disabled = !last;
    if (els.sendNote) clearSendNote();
    /* 설명은 한 줄만 — 코드를 아직 발급하지 않았을 때 그 사실만 알려 줍니다. */
    if (els.targetHint) {
      if (last) {
        els.targetHint.hidden = true;
        els.targetHint.innerHTML = '';
      } else {
        els.targetHint.hidden = false;
        els.targetHint.innerHTML = '아직 코드를 발급하지 않아 <b>예시 코드</b>로 보입니다. 위에서 <b>새 랜덤 코드 발급</b>을 누르면 그 코드가 들어갑니다.';
      }
    }
  }

  function bindRegions() {
    if (regionsBound) return;
    regionsBound = true;
    els.regions.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== els.regions) {
        if (t.getAttribute && t.getAttribute('data-key')) {
          current = t.getAttribute('data-key');
          paintRegions();
          return;
        }
        t = t.parentNode;
      }
    });
  }

  function paintLog() {
    if (!els.hist) return;
    var list = loadLog();
    if (!list.length) {
      els.hist.innerHTML = '';
      els.histEmpty.hidden = false;
      return;
    }
    els.histEmpty.hidden = true;
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      html += '<li><span class="acm-h-code">' + esc(x.code) + '</span>' +
        '<span class="acm-h-name">' + esc(x.name || prefixName(x.prefix)) + '</span>' +
        '<span class="acm-h-time">' + esc(stamp(x.at)) + '</span>' +
        '<button type="button" class="acm-mini" data-copy="' + esc(x.code) + '">복사</button></li>';
    }
    els.hist.innerHTML = html;
  }

  function issue() {
    if (!G) {
      whenGate(function (ok) {
        if (ok) { issue(); }
        else { els.hint.innerHTML = '발급 모듈을 불러오지 못했습니다. 인터넷 연결을 확인하신 뒤 다시 열어 주세요.'; }
      });
      return;
    }
    var code = G.make(current);
    var name = prefixName(current);
    last = code;
    els.issued.hidden = false;
    els.issuedRegion.textContent = name;
    els.code.textContent = code;
    els.issuedNote.textContent = '같은 코드는 다시 나오지 않습니다. 한 분께 하나씩 보내 주세요.';
    pushLog(code, current, name);
    paintMessage();
    revealIssued();
  }

  /* 발급한 코드가 화면 아래로 밀렸을 때만 그 카드로 옮겨 줍니다.
     카드 맨 위부터 보여 주어 머리말이 반쯤 잘려 보이지 않게 합니다. */
  function revealIssued() {
    var d = els.dialog;
    if (!d) return;
    var dr = d.getBoundingClientRect();
    var ir = els.issued.getBoundingClientRect();
    if (ir.bottom <= dr.bottom - 8) return;
    var top = Math.max(0, els.issued.offsetTop - 12);
    try { d.scrollTo({ top: top, behavior: 'smooth' }); }
    catch (e) { d.scrollTop = top; }
  }

  function check() {
    var raw = String(els.check.value || '').trim();
    if (!raw) {
      els.checkOut.className = 'acm-check-out';
      els.checkOut.textContent = '확인할 코드를 적어 주세요.';
      return;
    }
    var norm = G ? G.normalize(raw) : '';
    if (norm) {
      var info = G.infoOf(norm);
      els.checkOut.className = 'acm-check-out is-ok';
      els.checkOut.textContent = '맞는 코드입니다 — ' + (info ? info.name : '') + ' (' + norm + ')';
    } else {
      els.checkOut.className = 'acm-check-out is-no';
      els.checkOut.textContent = '이 코드로는 열리지 않습니다. 철자를 다시 확인하시거나, 새 코드를 발급해 주세요.';
    }
  }

  function showNotice() {
    hideNoticePanels();
    els.notice.hidden = false;
    if (els.dialog) els.dialog.scrollTop = 0;
  }
  function hideNoticePanels() {
    els.tool.hidden = true;
    els.lock.hidden = true;
  }

  function showTool() {
    els.notice.hidden = true;
    els.lock.hidden = true;
    els.tool.hidden = false;
    paintRegions();
    bindRegions();
    paintTargets();
    paintStages();
    paintMessage();
    paintLog();
    if (els.dialog) els.dialog.scrollTop = 0;
  }

  function showLock() {
    els.notice.hidden = true;
    els.tool.hidden = true;
    els.lock.hidden = false;
    els.err.hidden = true;
    els.pass.value = '';
    if (els.dialog) els.dialog.scrollTop = 0;
    try { els.pass.focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
  }

  function open() {
    build();
    var ctx = pageContext();
    current = ctx.prefix;
    els.page.textContent = ctx.pageLabel;

    els.root.hidden = false;
    doc.body.classList.add('acm-open');

    /* 협약 전 지점은 비밀번호·발급기 대신 협약 후 사용 가능 안내를 먼저 보여 줍니다. */
    if (ctx.contracted === false) showNotice();
    else if (isUnlocked()) showTool(); else showLock();

    /* gate-code.js 가 늦게 도착하면 지역 이름만 새로 그립니다.
       (이미 열린 화면을 잠그거나 닫지 않습니다) */
    whenGate(function () {
      if (!els.tool.hidden) paintRegions();
    });
  }

  function close() {
    if (!built || els.root.hidden) return;
    els.root.hidden = true;
    doc.body.classList.remove('acm-open');
    try {
      if (location.hash === '#admin-code' && global.history && history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    } catch (e) { /* 무시 */ }
  }

  /* ── 운영자 진입 버튼 ─────────────────────────────────
     페이지에 [data-acm-slot] 자리를 두었으면 그 자리(나눔 상담 카드 바로 아래)에,
     없으면 바닥글 오른쪽에 작게 놓습니다. */
  function injectEntry() {
    if (doc.querySelector('[data-acm-open]')) return;
    var slot = doc.querySelector('[data-acm-slot]');
    var host = slot || doc.querySelector('.footer-bottom') || doc.querySelector('.site-footer') || doc.body;
    if (!host) return;
    var btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'acm-foot';
    btn.setAttribute('data-acm-open', '');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-label', '운영자 코드 발급기 열기 (운영자 전용)');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="5" y="10.4" width="14" height="9.6" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
      '<path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="12" cy="15.2" r="1.35" fill="currentColor"/></svg>' +
      '<span>운영자 전용 · 코드 발급</span>';
    host.appendChild(btn);
  }

  function bindTriggers() {
    doc.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== doc) {
        if (t.getAttribute && t.getAttribute('data-acm-open') !== null) {
          e.preventDefault();
          open();
          return;
        }
        t = t.parentNode;
      }
    });
  }

  function openFromHash() {
    try {
      if (String(location.hash || '').replace(/^#/, '').toLowerCase() === 'admin-code') open();
    } catch (e) { /* 무시 */ }
  }

  function start() {
    ensureStyle();
    injectEntry();
    bindTriggers();
    openFromHash();
    global.addEventListener('hashchange', openFromHash);
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  /* 다른 화면에서 부를 수 있게 (code-issue.html 등) */
  global.CJAdminCode = {
    open: open,
    close: close,
    isUnlocked: isUnlocked,
    forget: forgetAuth
  };

})(window);
