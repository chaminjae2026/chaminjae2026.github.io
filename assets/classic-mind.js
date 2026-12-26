/* ============================================================
   참인재미래교육협회 — 📚 내 마음을 닮은 고전문학 (2026-12-26)

   1분 마음 체크(3문항, 버튼 탭형) → 답변 조합에 따른 고전문학 추천.
   · 개인정보 입력 칸 없음 — 이름·전화번호·이메일을 받지 않습니다.
   · 서버 전송 0 · 저장 0 — 고른 내용은 이 화면(브라우저 메모리) 안에서만 쓰입니다.
     (fetch · XMLHttpRequest · localStorage 를 전혀 쓰지 않습니다.)
   · 모든 작품은 저작권이 만료된 고전문학입니다. (《소나기》 등 보호 중 작품 제외)
   · 서가 10편(고전 소설 5편 + 근·현대 문학 5편) 모두 지금 열림:
     https://chaminjae.or.kr/peopleworks/story/{slug}/
     (추천 4편: unsu-adult · dongbaek · heosaeng · buckwheat)
   ============================================================ */
(function () {
  'use strict';

  var root = document.querySelector('[data-cm]');
  if (!root) return;

  var STORY_BASE = 'https://chaminjae.or.kr/peopleworks/story/';
  var UNSU_URL = STORY_BASE + 'unsu-adult/';

  /* Q1(요즘 마음이 머무는 장면) → 1순위 추천 고전문학.
     Q2·Q3 는 그 작품을 왜 지금 만나면 좋은지 — 짧은 이유 두 줄을 다듬습니다. */
  var RECS = {
    '1': {
      key: 'unsu',
      title: '운수 좋은 날',
      genre: '근·현대 문학',
      meta: '현진건 · 1924',
      tagline: '아끼는 사람에게 자꾸 퉁명스러워질 때 — 거친 말 뒤에 숨은 내 마음을 비춰 보는 5분',
      href: UNSU_URL,
      q2: [
        '김 첨지는 아끼는 사람에게 오히려 거칠게 말하던 날의 마음을 비추는 거울입니다.',
        '잠시 멈춰 서서, 내가 누구에게 어떤 말을 건넸는지 돌아보게 합니다.',
        '조급한 마음으로 모든 걸 밀어붙이던 날을 천천히 내려놓게 합니다.'
      ],
      q3: [
        '비 내리는 밤 창가에서, 나 스스로에게 건네는 차분한 위로가 될 거예요.',
        '늦은 오후 햇살처럼, 조금 씁쓸하지만 미소가 남는 여운을 선물합니다.',
        '고요한 새벽 길을 걷듯, 오늘의 마음을 단단히 정리하는 한 걸음이 됩니다.'
      ]
    },
    '2': {
      key: 'dongbaek',
      title: '동백꽃',
      genre: '근·현대 문학',
      meta: '김유정 · 1936',
      tagline: '서툰 마음과 오해가 웃음으로 풀릴 때',
      href: STORY_BASE + 'dongbaek/',
      q2: [
        '서툰 말씨 뒤에 숨은 진심을, 동백꽃 속 두 사람의 이야기로 겹쳐 보게 해요.',
        '웃음으로 풀리는 오해 속에서, 내 서툰 마음도 괜찮다고 안심하게 해요.',
        '말이 통하지 않던 순간을 내려놓고, 천천히 마음을 풀어 보게 해요.'
      ],
      q3: [
        '비 내리는 밤 창가에서, 오해에 지친 마음을 차분히 다독여 줄 거예요.',
        '늦은 오후 햇살처럼, 미소와 여운이 엉킨 마음을 풀어 줍니다.',
        '고요한 새벽 길처럼, 엉킨 관계를 하나씩 곧게 정리해 볼 수 있어요.'
      ]
    },
    '3': {
      key: 'heosaeng',
      title: '허생전',
      genre: '고전 소설',
      meta: '박지원 · 1780',
      tagline: '욕심과 조급함 앞에서 나를 지키는 법',
      href: STORY_BASE + 'heosaeng/',
      q2: [
        '욕심에 흔들릴 때, 내 안의 거친 목소리를 먼저 다독이게 해요.',
        '잠시 멈춰 숨을 고르고, 내가 정말 원하는 게 무엇인지 웃으며 되묻게 해요.',
        '내려놓는 연습, 천천히 걸어가는 태도를 허생의 선택으로 배우게 해요.'
      ],
      q3: [
        '비 내리는 밤 창가에서, 흔들리는 마음을 차분히 가라앉혀 줄 거예요.',
        '늦은 오후 햇살처럼, 여유와 미소를 되찾는 여운을 선물합니다.',
        '고요한 새벽 길을 걷듯, 오늘의 욕심과 조급함을 단단히 정리합니다.'
      ]
    },
    '4': {
      key: 'memil',
      title: '메밀꽃 필 무렵',
      genre: '근·현대 문학',
      meta: '이효석 · 1936',
      tagline: '지나간 인연과 그리움을 조용히 안고 갈 때',
      href: STORY_BASE + 'buckwheat/',
      q2: [
        '지나간 인연을 떠올리며, 그리움 뒤에 숨은 내 마음을 다독이게 해요.',
        '멈춰 서서 숨을 고르고, 그리움을 미소로 안아 보게 해요.',
        '내려놓고 천천히 걸으며, 그리움을 조용히 안고 갈 수 있게 해요.'
      ],
      q3: [
        '비 내리는 밤 창가에서, 그리움을 차분히 위로받게 해요.',
        '늦은 오후 햇살처럼, 지나간 인연을 미소와 여운으로 남겨 줍니다.',
        '고요한 새벽 길을 걷듯, 그리움을 단단히 정리하고 내려놓게 해요.'
      ]
    }
  };

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:15px;height:15px;flex:none"><path d="M5 12h13M13 6.5 18.5 12 13 17.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var steps = Array.prototype.slice.call(root.querySelectorAll('[data-cm-step]'));
  var dots = Array.prototype.slice.call(root.querySelectorAll('[data-cm-dot]'));
  var result = root.querySelector('[data-cm-result]');
  var answers = { 1: null, 2: null, 3: null };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function stepOf(n) {
    for (var i = 0; i < steps.length; i++) {
      if (steps[i].getAttribute('data-cm-step') === String(n)) return steps[i];
    }
    return null;
  }

  function paintProgress() {
    var answered = 0;
    [1, 2, 3].forEach(function (q) { if (answers[q]) answered++; });
    dots.forEach(function (d) {
      var n = Number(d.getAttribute('data-cm-dot'));
      d.classList.toggle('is-done', !!answers[n]);
      d.classList.toggle('is-now', !answers[n] && n === Math.min(answered + 1, 3));
    });
  }

  function showStep(n) {
    var s = stepOf(n);
    if (s && s.hidden) s.hidden = false;
  }

  function buildResult() {
    var rec = RECS[String(answers[1])];
    if (!rec) { result.hidden = true; result.innerHTML = ''; return; }
    var why = [];
    if (answers[2]) why.push(rec.q2[Number(answers[2]) - 1]);
    if (answers[3]) why.push(rec.q3[Number(answers[3]) - 1]);

    var genreClass = rec.genre === '고전 소설' ? 'cm-genre--classic' : 'cm-genre--modern';

    var html = '<div class="cm-result-card">' +
      '<p class="cm-result-kicker"><span aria-hidden="true">✨</span> 오늘의 마음을 닮은 고전·근현대 문학</p>' +
      '<h4 class="cm-result-title">《' + esc(rec.title) + '》<span class="cm-genre ' + genreClass + '">' + esc(rec.genre) + '</span><span class="cm-result-meta">' + esc(rec.meta) + '</span></h4>' +
      '<p class="cm-result-tagline">' + esc(rec.tagline) + '</p>';

    if (why.length) {
      html += '<ul class="cm-result-why">' + why.map(function (t) {
        return '<li>' + esc(t) + '</li>';
      }).join('') + '</ul>';
    }

    html += '<div class="cm-result-actions">' +
      '<a class="cm-result-cta" href="' + esc(rec.href) + '" target="_blank" rel="noopener">지금 5분 마음 산책 시작하기 ' + ARROW + '</a>' +
      '<button class="cm-result-again" type="button" data-cm-reset>다시 체크하기</button>' +
      '</div>' +
      '<p class="cm-result-alt">서가에서 <a href="#cm-shelf-title">고전·근현대 문학 10편</a>을 모두 만나 보실 수 있어요.</p>' +
      '</div>';

    result.innerHTML = html;
    var wasHidden = result.hidden;
    result.hidden = false;
    if (wasHidden) {
      window.setTimeout(function () {
        try { result.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        catch (e) { try { result.scrollIntoView(); } catch (e2) {} }
      }, 80);
    }
  }

  function onPick(btn) {
    var q = Number(btn.getAttribute('data-cm-q'));
    var v = btn.getAttribute('data-cm-v');
    if (!q || !v) return;
    answers[q] = v;

    var step = btn.closest('[data-cm-step]');
    if (step) {
      Array.prototype.forEach.call(step.querySelectorAll('.cm-opt'), function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    paintProgress();
    if (q < 3) {
      showStep(q + 1);
    }
    if (answers[1] && answers[2] && answers[3]) {
      buildResult();
    }
  }

  function reset() {
    answers = { 1: null, 2: null, 3: null };
    Array.prototype.forEach.call(root.querySelectorAll('.cm-opt'), function (b) {
      b.classList.remove('is-on');
      b.setAttribute('aria-pressed', 'false');
    });
    [2, 3].forEach(function (n) {
      var s = stepOf(n);
      if (s) s.hidden = true;
    });
    result.hidden = true;
    result.innerHTML = '';
    paintProgress();
    var first = stepOf(1);
    if (first) {
      try { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      catch (e) { try { first.scrollIntoView(); } catch (e2) {} }
    }
  }

  root.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var opt = t.closest('.cm-opt');
    if (opt && root.contains(opt)) { onPick(opt); return; }
    var again = t.closest('[data-cm-reset]');
    if (again && root.contains(again)) { reset(); }
  });

  paintProgress();
})();
