/* ============================================================
   📞 [테스트용] 전화 동행 상담 시안 — call-test.js
   답변 10개로 「통화 조언 자료」를 이 화면 안에서 바로 만듭니다.
   서버 전송·저장 없음 (테스트 시안)
   ============================================================ */
(function () {
  'use strict';

  /* ── 마음 친구 ─────────────────────────────────────────── */
  var CHARS = {
    chami: {
      name: '참이',
      role: '다정한 마음 친구',
      img: 'assets/char-chami.png',
      desc: '조용히 앉아 마음을 들어 주고, 꼭 맞는 한마디를 골라 전해요.',
      greeting: function (n) {
        return n + ' 님, 안녕하세요. 참인재미래교육협회의 마음 친구, 참이예요. 오늘 제가 먼저 전화드렸어요. 잠깐 10분만, ' + n + ' 님 마음 이야기 들려주실 수 있을까요?';
      },
      closing: function (n) {
        return n + ' 님, 오늘 전화 받아 주셔서 고마워요. 이야기해 주신 것만으로도 충분히 잘하신 거예요.';
      }
    },
    jaemi: {
      name: '잼이',
      role: '유쾌한 활력 친구',
      img: 'assets/char-jaemi.png',
      desc: '웃음으로 기운을 톡 올려 주고, 작은 일도 크게 축하해요.',
      greeting: function (n) {
        return n + ' 님! 저예요, 잼이! 갑자기 전화해서 놀라셨죠? 잠깐 숨 한 번 고르시고, 오늘 이야기 조금만 들려주세요. 10분이면 돼요!';
      },
      closing: function (n) {
        return n + ' 님, 오늘 이야기 들려주셔서 진짜 고마워요. 잘 버텼어요, 정말로!';
      }
    },
    kkongi: {
      name: '꽁이',
      role: '포근한 토닥임 친구',
      img: 'assets/char-kkongi.png',
      desc: '말없이 옆에 앉아 따뜻하게 감싸 주는 친구예요.',
      greeting: function (n) {
        return n + ' 님… 저예요, 꽁이. 바쁘신데 전화드려 죄송해요. 그냥, 오늘 하루가 어떠셨는지 궁금해서요. 편하게 말씀하셔도 돼요.';
      },
      closing: function (n) {
        return n + ' 님… 오늘 전화 받아 주셔서 고마워요. 이야기해 주신 것만으로도 충분히 잘하신 거예요. 제가 옆에 있을게요.';
      }
    }
  };

  /* ── 문항 라벨 ─────────────────────────────────────────── */
  var L = {
    q1: { study: '학업·진로', care: '양육·자녀', family: '가족 갈등', money: '경제적 부담', alone: '고립감·외로움', numb: '무기력·번아웃', health: '건강(몸과 마음)', etc: '그 밖의 일' },
    q2: { ok: '잘 자고 잘 먹어요', soso: '잠은 조금 부족해도 식사는 괜찮아요', poor: '자다 깨거나 입맛이 없어요', worst: '거의 못 자고 거의 못 먹어요' },
    q3: { yes: '곁에 있고, 편하게 이야기해요', maybe: '있지만 꺼내기가 조심스러워요', no: '마땅히 없어요 · 혼자 삭이는 편이에요' },
    q4: { dawn: '새벽(0~6시)', am: '오전(6~12시)', pm: '오후(12~18시)', night: '밤(18시 이후)' },
    q5: { none: '거의 없어요', some: '가끔(한 달에 몇 번)', often: '자주(일주일에 몇 번)', daily: '거의 매일' },
    q6: { safe: '없어요', flash: '아주 잠깐 스쳤지만 지나갔어요', repeat: '가끔 반복돼요', now: '지금도 마음 한켠에 있어요' },
    q8: { family: '가족·자녀', walk: '산책·몸 움직이기', faith: '기도·신앙', music: '음악', read: '책·글쓰기', friend: '친구·이웃', work: '일·공부', pet: '반려동물' },
    q9: { comfort: '따뜻한 공감과 위로', organize: '막막한 마음 정리', connect: '현실적인 도움·기관 연결' },
    q10: { call: '가끔 안부 전화', letter: '정기 편지글 동행', meet: '직접 만남 연결', once: '우선 이번 통화만' }
  };

  /* ── 문항별 공감 포인트 ────────────────────────────────── */
  var EMPATHY = {
    q1: {
      study: '학업·진로가 가장 무겁다고 하셨어요. 성과를 묻기 전에 ‘얼마나 애써 오셨는지’를 먼저 알아봐 주세요. — “요즘 공부 걱정이 크시군요. 결과보다, 여기까지 버텨 오신 시간이 먼저 보여요.”',
      care: '아이를 챙기느라 정작 본인은 뒤로 미뤄 두고 계실 수 있어요. — “아이도 소중하지만, ○○ 님도 돌봄이 필요한 사람이에요.”',
      family: '가족 사이의 일은 말로 다 꺼내기 어려운 마음이 많아요. 편을 들지 않고 듣겠다는 태도를 먼저 보여 주세요. — “어느 쪽 편을 들자는 게 아니라, ○○ 님이 어떤 마음이셨는지 듣고 싶어요.”',
      money: '경제적인 부담은 해결책을 서두를수록 더 외로워져요. 먼저 ‘혼자 감당하지 않으셔도 된다’는 말을 건네고, 필요하시면 긴급복지 129·지역 복지관을 안내하세요.',
      alone: '고립감은 사람이 없어서만이 아니라, 마음을 알아주는 사람이 없다고 느낄 때 깊어져요. “이야기해 주셔서 고마워요”를 먼저 건네 주세요.',
      numb: '무기력은 게으름이 아니라 에너지가 바닥났다는 신호예요. 오늘 할 일을 셋에서 하나로 줄여 보자고 함께 제안해 보세요.',
      health: '몸이 아프면 마음도 같이 가라앉아요. 잠·식사·병원 방문 중 딱 하나만 오늘 정해 보자고 해 주세요.',
      etc: '적어 주신 이야기를 그대로 한 번 읽어 드리며 시작하세요. 요약하지 말고, 쓰신 표현 그대로가 좋습니다.'
    },
    q2: {
      ok: '잠과 식사가 지켜지고 있다는 건 마음의 바닥이 아직 버티고 있다는 신호예요. 그 리듬을 함께 알아봐 주세요.',
      soso: '잠이 조금씩 부족해지면 감정이 예민해져요. 오늘 밤 잘 자기 위한 작은 준비 하나(따뜻한 차, 화면 끄기)를 같이 정해 보세요.',
      poor: '자다 깨거나 입맛이 없다는 건 마음이 쉬지 못하고 있다는 뜻일 수 있어요. “잠이 얕으시군요” 하고 먼저 알아봐 주세요.',
      worst: '거의 못 자고 못 먹는 상태는 의지로 버티는 구간이 아니에요. 가까운 의원이나 정신건강복지센터(1577-0199) 상담을 함께 권하고, 오늘 곁에 있어 줄 사람을 확인하세요.'
    },
    q3: {
      yes: '이야기할 사람이 곁에 있다고 하셨어요. 그분이 누구신지 여쭤보고, 이번 주에 실제로 연락해 보도록 함께 약속해 주세요.',
      maybe: '있지만 꺼내기가 조심스럽다고 하셨어요. “제가 들어 드릴게요”라는 말만으로도 그날의 숨이 조금 트여요.',
      no: '털어놓을 곳이 없다고 하셨어요. 이번 통화를 그 자리로 삼아, 다음에도 전화드려도 되는지 꼭 여쭤봐 주세요.'
    },
    q4: {
      dawn: '새벽은 혼자인 시간이라 마음이 가장 쉽게 무너져요. 잠들기 전 짧게 안부를 나눌 사람과 번호를 함께 정해 두세요.',
      am: '오전이 가장 힘들다고 하셨어요. 잠이 얕거나 아침이 두려운 경우가 많아요. “아침이 제일 힘드시군요” 하고 구체적으로 짚어 주세요.',
      pm: '오후에 힘드시다면 하루의 피로가 쌓이는 시간이에요. 잠깐 멈추는 5분을 하루 어디에 둘지 함께 정해 보세요.',
      night: '밤에 외로움이 밀려온다고 하셨어요. 잠들기 전 10분 통화 약속을 하나 만들어 두면 그 시간이 조금 달라져요.'
    },
    q5: {
      none: '‘다 멈추고 싶다’는 마음이 거의 없다고 하셨어요. 지금의 리듬을 함께 확인하고, 잘 지켜 오셨다고 칭찬해 주세요.',
      some: '가끔 그런 마음이 든다고 하셨어요. 그 마음이 드는 순간이 언제인지 함께 짚어 보세요.',
      often: '일주일에 몇 번씩 멈추고 싶다고 하셨어요. 무기력이 반복되면 잠·식사·사람 만남 중 하나를 오늘 아주 작게 회복해 보자고 해 주세요.',
      daily: '거의 매일 그 마음이 든다고 하셨어요. 이건 게으름이 아니라 에너지가 바닥난 신호예요. 전문 상담(1577-0199)을 함께 안내하고, 오늘 곁에 있어 줄 사람을 확인하세요.'
    }
  };

  var HELP = {
    q9: {
      comfort: '해결책부터 꺼내지 마세요. 첫 10분은 그냥 들어 주세요. “그랬구나”, “많이 힘드셨겠어요”만으로 충분합니다.',
      organize: '머릿속을 세 덩이로 나눠 적어 보자고 하세요 — 지금 꼭 해야 할 일 / 미뤄도 되는 일 / 내려놓아도 되는 일. 같이 적으면 마음이 조금 가벼워집니다.',
      connect: '연락처를 미리 준비하세요 — 정신건강복지센터 1577-0199, 여성긴급전화 1366, 자살예방상담 109, 긴급복지 129. 통화 중에 함께 전화를 걸어 드리면 가장 든든합니다.'
    },
    q10: {
      call: '“그럼 다음에는 2주 뒤 ○요일 오전에 다시 전화드릴게요. 그때 또 안부 여쭐게요.” — 통화 중에 날짜를 바로 정해 두세요.',
      letter: '“짧은 편지 한 통 보내 드릴게요. 받아 보시고 어떤 문장이 남는지, 다음에 여쭤볼게요.” — 보내실 편지 날짜를 함께 정해 두세요.',
      meet: '“가까운 지역본부에서 차 한 잔 나눌 수 있는 자리가 있어요. 다음 주나 그다음 주, 어느 쪽이 편하세요?” — 가능한 날 두 개를 미리 준비해 가세요.',
      once: '“오늘 이야기해 주셔서 고마워요. 더 필요하실 때 언제든 다시 연락 주세요.” — 연락처를 다시 한 번 알려 드리고 마무리하세요.'
    }
  };

  /* ── 도우미 ────────────────────────────────────────────── */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var state = {
    name: '',
    phone: '',
    char: 'chami',
    answers: {},   /* q1:[..], q2:'key', ... q7:'text', q8:[..] */
    memos: {},
    times: [],
    timeMemo: '',
    consent: false
  };

  var SINGLE = ['q2', 'q3', 'q4', 'q5', 'q6', 'q9', 'q10'];
  var MULTI = ['q1', 'q8'];
  var TEXTQ = ['q7'];
  var REQUIRED = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q9', 'q10'];

  /* ── 마음 친구 선택 ────────────────────────────────────── */
  var charNote = $('#ct-char-note');

  function setChar(key, silent) {
    if (!CHARS[key]) return;
    state.char = key;
    $$('.ct-char').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-char') === key ? 'true' : 'false');
    });
    if (!silent) {
      charNote.innerHTML = '지금은 <b>' + CHARS[key].name + '</b>가 전화드려요 · 다른 친구를 골라도 좋아요.';
    }
  }

  $$('.ct-char').forEach(function (btn) {
    btn.addEventListener('click', function () { setChar(btn.getAttribute('data-char')); });
  });

  /* ── 선택 버튼 ─────────────────────────────────────────── */
  $$('.ct-q').forEach(function (block) {
    var q = block.getAttribute('data-q');
    var type = block.getAttribute('data-type');
    $$('.ct-opt', block).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-value');
        if (type === 'multi') {
          var arr = state.answers[q] || [];
          var i = arr.indexOf(val);
          if (i >= 0) arr.splice(i, 1); else arr.push(val);
          state.answers[q] = arr;
          btn.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true');
        } else {
          state.answers[q] = val;
          $$('.ct-opt', block).forEach(function (b) {
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
        }
        if (q === 'q6') updateSafety();
        updateProgress();
        hideError();
      });
    });
  });

  /* ── 한 줄 메모 ────────────────────────────────────────── */
  $$('[data-memo]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      state.memos[inp.getAttribute('data-memo')] = inp.value.trim();
      updateProgress();
    });
  });

  /* ── 주관식 ────────────────────────────────────────────── */
  $$('[data-text]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      state.answers[inp.getAttribute('data-text')] = inp.value.trim();
      updateProgress();
    });
  });

  /* ── 연락처 ────────────────────────────────────────────── */
  var nameInput = $('#ct-name');
  var phoneInput = $('#ct-phone');

  nameInput.addEventListener('input', function () { state.name = nameInput.value.trim(); });

  phoneInput.addEventListener('input', function () {
    var d = phoneInput.value.replace(/\D/g, '').slice(0, 11);
    var out = d;
    if (d.length > 2) {
      if (d.indexOf('02') === 0) {
        out = d.length < 6 ? d.slice(0, 2) + '-' + d.slice(2)
          : d.length < 10 ? d.slice(0, 2) + '-' + d.slice(2, 6) + '-' + d.slice(6)
            : d.slice(0, 2) + '-' + d.slice(2, 6) + '-' + d.slice(6, 10);
      } else if (d.length < 7) {
        out = d.slice(0, 3) + '-' + d.slice(3);
      } else if (d.length < 11) {
        out = d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
      } else {
        out = d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
      }
    }
    phoneInput.value = out;
    state.phone = out;
  });

  /* ── 전화받기 편한 때 ──────────────────────────────────── */
  $$('.ct-time').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = btn.getAttribute('data-time');
      var i = state.times.indexOf(t);
      if (i >= 0) state.times.splice(i, 1); else state.times.push(t);
      btn.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true');
      hideError();
    });
  });

  var whenMemo = $('#ct-when-memo');
  whenMemo.addEventListener('input', function () { state.timeMemo = whenMemo.value.trim(); });

  /* ── 동의 ──────────────────────────────────────────────── */
  var consent = $('#ct-consent');
  consent.addEventListener('change', function () {
    state.consent = consent.checked;
    if (consent.checked) hideError();
  });

  /* ── 안전 안내 (6번) ───────────────────────────────────── */
  var safetyBox = $('#ct-safety');
  function updateSafety() {
    var v = state.answers.q6;
    safetyBox.hidden = !(v === 'flash' || v === 'repeat' || v === 'now');
  }

  /* ── 진행 표시 ─────────────────────────────────────────── */
  function answered(q) {
    if (MULTI.indexOf(q) >= 0) return (state.answers[q] || []).length > 0;
    if (TEXTQ.indexOf(q) >= 0) return !!state.answers[q];
    return !!state.answers[q];
  }
  function countAnswered() {
    var keys = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'];
    var n = 0;
    keys.forEach(function (q) {
      if (q === 'q8') { if (answered('q8') || state.memos.q8) n++; return; }
      if (answered(q)) n++;
    });
    return n;
  }
  function updateProgress() {
    var n = countAnswered();
    $('#ct-progress-num').textContent = n;
    $('#ct-progress-fill').style.width = (n * 10) + '%';
  }

  /* ── 오류 ──────────────────────────────────────────────── */
  var errorBox = $('#ct-error');
  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.hidden = false;
  }
  function hideError() { errorBox.hidden = true; }

  /* ── 제출 → 자료 만들기 ────────────────────────────────── */
  $('#ct-submit').addEventListener('click', function () {
    var missing = [];

    if (!state.name) { showError('이름 또는 애칭을 적어 주세요.'); nameInput.focus(); return; }
    var digits = (state.phone || '').replace(/\D/g, '');
    if (digits.length < 9) { showError('전화번호를 확인해 주세요. (예: 010-0000-0000)'); phoneInput.focus(); return; }

    REQUIRED.forEach(function (q) {
      if (!answered(q)) missing.push(q.replace('q', '') + '번');
    });
    if (missing.length) {
      showError('아직 답하지 않은 질문이 있어요 — ' + missing.join(', '));
      scrollToQ(REQUIRED.filter(function (q) { return !answered(q); })[0]);
      return;
    }

    if (state.times.length === 0 && !state.timeMemo) {
      showError('전화받기 편한 요일·시간대를 하나 골라 주세요.');
      $('.ct-times').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (!state.consent) {
      showError('안부 전화 안내에 동의해 주셔야 자료를 만들 수 있어요.');
      consent.focus();
      return;
    }

    hideError();
    renderResult();
  });

  function scrollToQ(q) {
    var el = document.querySelector('.ct-q[data-q="' + q + '"]');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ── 카드 만들기 ───────────────────────────────────────── */
  function li(text, cls) {
    return '<li' + (cls ? ' class="' + cls + '"' : '') + '>' + text + '</li>';
  }
  function fillName(text) {
    return String(text).replace(/○○ /g, esc(state.name) + ' ');
  }

  function riskBlock() {
    var v = state.answers.q6;
    var head, lead, extra = '';

    if (v === 'safe') {
      head = '<h3 class="ct-block-title"><span class="ct-ico">✅</span> 위험 신호 살핌</h3>';
      lead = '스스로를 해치고 싶은 생각은 없다고 하셨어요. 그래도 통화 중에 한 번은 가볍게 물어봐 주세요 — “요즘 그런 마음은 없으세요?”';
      extra = '<ul class="ct-list">' +
        li('지금의 안전 신호를 확인했어요. 무겁게 다루지 말고, 자연스럽게 한 번만 짚어 주세요.') +
        li('6번 답이 ‘없어요’여도, 통화 중 잠깐의 침묵 뒤에 다시 물어보면 마음이 더 열릴 수 있어요.') +
        '</ul>';
      return '<section class="ct-block ct-risk ct-risk--safe">' + head +
        '<p class="ct-risk-lead">' + lead + '</p>' + extra + '</section>';
    }

    if (v === 'flash') {
      head = '<h3 class="ct-block-title"><span class="ct-ico">🌿</span> 위험 신호 살핌 · 한 번 더</h3>';
      lead = '스스로를 해치고 싶은 마음이 아주 잠깐 스쳤다고 하셨어요. 지나갔다고 넘기지 말고, 통화 중 꼭 한 번 더 여쭤봐 주세요.';
      extra = '<ul class="ct-list">' +
        li('“요즘 그런 마음이 다시 들면, 누구에게 먼저 말하고 싶으세요?” 하고 함께 정해 보세요.') +
        li('4번에서 고르신 <b>' + esc(L.q4[state.answers.q4] || '') + '</b>에 마음이 무거워지기 쉬워요. 그 시간 전에 연락할 사람을 정해 두세요.') +
        li('오늘 통화를 마칠 때, 다시 연락드릴 날짜를 꼭 정하고 끊으세요.') +
        '</ul>' +
        numbers();
      return '<section class="ct-block ct-risk ct-risk--warn">' + head +
        '<p class="ct-risk-lead">' + lead + '</p>' + extra + '</section>';
    }

    head = '<h3 class="ct-block-title"><span class="ct-ico">⚠️</span> 지금은 조언보다 안전이 먼저입니다</h3>';
    lead = '스스로를 해치고 싶은 마음이 ' + (v === 'now' ? '지금도 마음 한켠에 있다' : '가끔 반복된다') + '고 하셨어요. 이 통화의 첫 목적은 위로가 아니라 <b>안전</b>입니다.';
    extra = '<ul class="ct-list">' +
      li('<b>지금 곁에 누가 있는지</b> 먼저 확인하세요. 혼자 두지 않는 것이 가장 중요합니다.') +
      li('통화를 끊기 전에 아래 기관에 <b>함께 전화</b>를 걸어 드리세요. 혼자 걸게 하지 마세요.') +
      li('마음이 급해지면 119·112에 바로 연락하고, 가까운 응급실·정신건강복지센터를 안내하세요.') +
      li('오늘 안에 다시 안부 전화를 드릴 시간을 정하고, 담당자에게도 이 내용을 공유하세요.') +
      '</ul>' +
      numbers();
    return '<section class="ct-block ct-risk ct-risk--high">' + head +
      '<p class="ct-risk-lead">' + lead + '</p>' + extra + '</section>';
  }

  function numbers() {
    return '<div class="ct-numbers">' +
      '<a class="ct-num" href="tel:109"><b>109</b><span>자살예방 상담</span><small>24시간</small></a>' +
      '<a class="ct-num" href="tel:1366"><b>1366</b><span>여성긴급전화</span><small>24시간</small></a>' +
      '<a class="ct-num" href="tel:15770199"><b>1577-0199</b><span>정신건강 상담</span><small>24시간</small></a>' +
      '<a class="ct-num" href="tel:129"><b>129</b><span>긴급복지 · 보건복지</span><small>24시간</small></a>' +
      '</div>';
  }

  function empathyList() {
    var out = [];
    var q1 = state.answers.q1 || [];
    q1.slice(0, 3).forEach(function (k) {
      if (EMPATHY.q1[k]) out.push(fillName(EMPATHY.q1[k]));
    });
    if (state.answers.q2 && EMPATHY.q2[state.answers.q2]) out.push(EMPATHY.q2[state.answers.q2]);
    if (state.answers.q3 && EMPATHY.q3[state.answers.q3]) out.push(EMPATHY.q3[state.answers.q3]);
    if (state.answers.q4 && EMPATHY.q4[state.answers.q4]) out.push(EMPATHY.q4[state.answers.q4]);
    if (state.answers.q5 && EMPATHY.q5[state.answers.q5]) out.push(EMPATHY.q5[state.answers.q5]);
    return out;
  }

  function strengthList() {
    var out = [];

    /* 8번 — 강점·자원 */
    var q8 = state.answers.q8 || [];
    var memo8 = state.memos.q8;
    if (q8.length) {
      var names = q8.map(function (k) { return L.q8[k]; }).filter(Boolean).join(' · ');
      out.push('예전에 <b>' + esc(names) + '</b> 같은 것으로 숨통을 틔우셨다고 하셨어요. 그때의 감각을 이번 주에 아주 작게 한 번 다시 꺼내 보자고 제안해 보세요 — 10분이면 충분해요.' + (memo8 ? ' (“' + esc(memo8) + '”라고 적어 주신 그 장면으로 시작하면 좋아요.)' : ''));
    } else if (memo8) {
      out.push('예전에 <b>“' + esc(memo8) + '”</b>이(가) 조금 도움이 되었다고 하셨어요. 그 일을 이번 주에 아주 작게 한 번 다시 해 보자고 해 주세요.');
    } else {
      out.push('아직 떠오르지 않으셨어요. 통화 중에 함께 찾아보는 것 자체를 이번 통화의 좋은 목표로 삼아 보세요 — “예전에 힘들 때 뭐가 조금 도움이 됐었어요?”');
    }

    /* 9번 — 듣고 싶은 이야기 */
    if (state.answers.q9 && HELP.q9[state.answers.q9]) {
      out.push('<b>‘' + esc(L.q9[state.answers.q9]) + '’</b>를 듣고 싶다고 하셨어요. ' + HELP.q9[state.answers.q9]);
    }

    /* 10번 — 다음 걸음 */
    if (state.answers.q10 && HELP.q10[state.answers.q10]) {
      out.push('<b>‘' + esc(L.q10[state.answers.q10]) + '’</b>로 함께 걷고 싶다고 하셨어요. ' + HELP.q10[state.answers.q10]);
    } else {
      out.push('앞으로의 함께 걷기를 아직 정하지 않으셨어요. 이번 통화에서는 다음 안부 전화 날짜만 가볍게 여쭤보세요.');
    }
    return out;
  }

  function metaRows() {
    var c = CHARS[state.char];
    var when = state.times.length ? state.times.join(' · ') : '편하실 때';
    if (state.timeMemo) when += ' / ' + state.timeMemo;

    var rows = [
      ['신청자', esc(state.name)],
      ['전화번호', esc(state.phone)],
      ['마음 친구', '<b>' + esc(c.name) + '</b> · ' + esc(c.role)],
      ['희망 통화', esc(when)]
    ];
    return rows.map(function (r) {
      return '<div class="ct-meta-row"><span class="ct-meta-key">' + r[0] + '</span><span class="ct-meta-val">' + r[1] + '</span></div>';
    }).join('');
  }

  function renderResult() {
    var c = CHARS[state.char];
    var q7 = state.answers.q7;
    var memo1 = state.memos.q1;

    var first = c.greeting(state.name);

    var empathy = '<ul class="ct-list">' +
      (q7 ? li('<b>“' + esc(q7) + '”</b> — 마음을 표현해 주신 이 한마디로 시작하세요. “그 말이 딱 맞으시군요” 하고 받아 주면 그다음 이야기가 나옵니다.', 'ct-quote') : '') +
      empathyList().map(function (t) { return li(t); }).join('') +
      (memo1 ? li('1번에 남겨 주신 <b>“' + esc(memo1) + '”</b>를 그대로 한 번 읽어 주세요. 요약하지 말고, 쓰신 표현 그대로가 좋습니다.', 'ct-quote') : '') +
      '</ul>';

    var strength = '<ul class="ct-list">' + strengthList().map(function (t) { return li(t); }).join('') + '</ul>';

    var closingText = c.closing(state.name) + ' 평생동행은 큰 약속이 아니라, 다음에 또 안부 여쭙는 작은 걸음이에요.';
    var q10line = state.answers.q10 ? HELP.q10[state.answers.q10] : HELP.q10.once;

    var html = '' +
      '<div class="ct-result-top">' +
      '<div class="ct-result-char"><img src="' + esc(c.img) + '" alt="' + esc(c.name) + '"></div>' +
      '<p class="ct-result-ring"><span aria-hidden="true">📞</span> 전화가 왔어요</p>' +
      '<h2 class="ct-result-title" id="ct-result-title" tabindex="-1"><b>[' + esc(c.name) + ']</b>에게 전화가 왔어요</h2>' +
      '<p class="ct-result-sub">통화 조언 자료 · 테스트용 시안</p>' +
      '</div>' +

      '<div class="ct-result-meta">' + metaRows() + '</div>' +

      '<div class="ct-rbody">' +

      riskBlock() +

      '<section class="ct-block">' +
      '<h3 class="ct-block-title"><span class="ct-ico">💬</span> 전화로 먼저 건넬 첫 인사 &amp; 공감 포인트</h3>' +
      '<p class="ct-script">' + esc(first) + '</p>' +
      '<p class="ct-subhead">이렇게 받아 주세요</p>' +
      empathy +
      '</section>' +

      '<section class="ct-block">' +
      '<h3 class="ct-block-title"><span class="ct-ico">🌱</span> 함께 짚어 줄 강점 · 조언 방향</h3>' +
      strength +
      '</section>' +

      '<section class="ct-block">' +
      '<h3 class="ct-block-title"><span class="ct-ico">🤝</span> 통화 마무리 멘트</h3>' +
      '<p class="ct-script">' + esc(closingText) + '</p>' +
      '<p class="ct-script">' + esc(q10line) + '</p>' +
      '<p class="ct-script">오늘 하루도 충분히 잘 버티셨어요. 다음에 또 안부 여쭐게요.</p>' +
      '</section>' +

      '<div class="ct-next">' +
      '<p class="ct-next-kicker">평생동행 · 다음 걸음</p>' +
      '<p>이번 통화에서 정할 것은 딱 하나면 충분해요 — <b>다음에 언제 다시 안부를 여쭐지</b>. 날짜를 정하고, 담당자에게 이 자료를 그대로 넘겨 주세요.</p>' +
      '</div>' +

      '<p class="ct-result-note">테스트용 화면입니다. 실제 전화·메일 발송은 없었고, 이 자료는 이 화면 안에만 있습니다. 화면을 닫으면 사라집니다.</p>' +

      '</div>';

    var card = $('#ct-result-card');
    card.innerHTML = html;

    var result = $('#ct-result');
    result.hidden = false;
    $('#ct-copy-note').textContent = '';

    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var title = $('#ct-result-title');
    if (title) { try { title.focus({ preventScroll: true }); } catch (e) {} }

    /* 진행 표시 갱신 */
    updateProgress();
  }

  /* ── 복사 ──────────────────────────────────────────────── */
  $('#ct-copy').addEventListener('click', function () {
    var card = $('#ct-result-card');
    var text = '[테스트용] ' + (card.innerText || card.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
    var note = $('#ct-copy-note');
    function ok() { note.textContent = '자료를 복사했어요. 메모장에 붙여 넣어 보세요.'; }
    function fail() { note.textContent = '복사가 막혔어요. 화면을 길게 눌러 직접 복사해 주세요.'; }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, function () {
        try { legacyCopy(text); ok(); } catch (e) { fail(); }
      });
    } else {
      try { legacyCopy(text); ok(); } catch (e) { fail(); }
    }
  });

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  /* ── 인쇄 ──────────────────────────────────────────────── */
  $('#ct-print').addEventListener('click', function () { window.print(); });

  /* ── 다시 테스트 ───────────────────────────────────────── */
  $('#ct-again').addEventListener('click', function () {
    state.name = ''; state.phone = ''; state.answers = {}; state.memos = {};
    state.times = []; state.timeMemo = ''; state.consent = false;

    nameInput.value = ''; phoneInput.value = '';
    whenMemo.value = ''; consent.checked = false;
    $$('[data-memo]').forEach(function (i) { i.value = ''; });
    $$('[data-text]').forEach(function (i) { i.value = ''; });
    $$('.ct-opt').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    $$('.ct-time').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    safetyBox.hidden = true;
    setChar('chami');

    $('#ct-result').hidden = true;
    $('#ct-result-card').innerHTML = '';
    $('#ct-copy-note').textContent = '';
    hideError();
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── 시작 ──────────────────────────────────────────────── */
  setChar('chami', true);
  updateProgress();
})();
