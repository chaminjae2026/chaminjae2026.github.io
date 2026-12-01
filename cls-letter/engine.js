/* 오늘편지 v2 - 편지 생성 엔진
   기본 엔진은 브라우저 안에서만 동작합니다. (API 키 불필요)
   AI 글쓰기는 app.js가 Gemini API로 호출하고, 받은 글은 fromText()로 정리합니다. */
(function (global) {
  'use strict';

  /* --------------------------------------------------------------
     샘플 원문 (원장님이 실제로 쓰신 관찰 기록 그대로)
  -------------------------------------------------------------- */
  var SAMPLES = [
    {
      key: 'suhyeon',
      name: '수현',
      subject: '국어',
      quote: '선생님, 요즘 국어 지문 읽는 게 재밌어요!',
      text:
        '최근 수업에 임하는 태도가 눈에 띄게 좋아졌습니다. 과제를 성실히 해오려는 책임감이 생겼고, 수업 시간 역시 최대한 맞추어 오려 노력하는 모습이 보입니다. 학습 자체를 대하는 태도가 긍정적으로 변화하면서 자연스럽게 학습량도 이전보다 수 배 이상 늘어났습니다. 본래 이해력과 습득력이 뛰어나 배운 내용을 빠르게 적용하는 장점이 있었으나 그동안 학습량이 다소 부족해 아쉬움이 있었는데, 최근에는 뛰어난 이해력에 성실한 태도와 충분한 학습량이 더해져 매우 좋은 시너지를 내고 있습니다.'
    },
    {
      key: 'geonhyeong',
      name: '건형',
      subject: '영어',
      text:
        '학습에 대한 호기심이 풍부하며, 지난 중간고사 이후 차곡차곡 쌓아온 기본기가 어우러지면서 이해의 폭이 한층 넓어지고 있습니다. 어휘와 주요 표현을 활용해 대화문 문장들을 스스로 해석하기 시작하면서 영어 읽기에 대한 부담도 한결 줄어든 모습입니다. 평소 글 읽기에 큰 거부감이 없던 학생이라 학습 흥미가 떨어지기 전에 적절한 동기부여가 되어 다행스럽게 생각합니다. 최근에는 대화문 해석과 암기를 넘어 본문의 긴 지문까지 소화하고 암기할 정도로 크게 발전했습니다.'
    },
    {
      key: 'eunsong',
      name: '은송',
      subject: '영어',
      text:
        '어휘량 부족과 특히 영작 영역에서 어려움을 느끼며 영어 학습에 다소 부담을 갖고 있습니다. 다행히 이번 시험에는 서술형 문항이 출제되지 않아 영작은 시간적 여유를 두고 차근차근 보완할 수 있도록 안심시켜 주었으며, 우선은 시험 대비를 위해 핵심 어휘 암기에 집중하기로 했습니다. 문법의 경우 스스로 적용하고 응용하는 데 다소 확신이 부족해 보이나, 실제 문제 풀이에서는 오답률이 높지 않은 편입니다.'
    },
    {
      key: 'hayun',
      name: '하윤',
      subject: '영어',
      text:
        '늦은 시간까지 남아 함께 공부하느라 많이 고생스러웠을 텐데도 끝까지 집중력을 잃지 않고 성실히 참여해 주었습니다. 여타 다른 친구들도 쉽게 시도하기 어려워하는 서술형 문제도 조금씩 풀어보며 정답을 맞혀가는 과정에서 나름의 흥미와 성취감을 느끼는 모습이었습니다. 기초 문법 용어의 이해와 암기부터 차근차근 다져나가며 실력이 채워지고 있습니다. 아울러 평소 판서 수업 시 집중력이 다소 떨어지는 이유가 시력 문제 때문인 것으로 확인되었습니다. 책상 위 교재 글씨조차 가까이서 보아야 할 정도로 시력이 불편해 칠판 판서를 보는 데 어려움을 겪고 있어, 수업이나 학습 시에만이라도 안경을 착용할 수 있도록 권유해 두었습니다. 가정에서도 함께 챙겨주시면 학습 집중도를 높이는 데 큰 도움이 될 것 같습니다.'
    }
  ];

  /* --------------------------------------------------------------
     조사 처리
  -------------------------------------------------------------- */
  function hasBatchim(word) {
    if (!word) return false;
    var c = word.charCodeAt(word.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return false;
    return (c - 0xac00) % 28 !== 0;
  }
  var J = {
    i: function (w) { return w + (hasBatchim(w) ? '이' : '가'); },
    eun: function (w) { return w + (hasBatchim(w) ? '은' : '는'); },
    eul: function (w) { return w + (hasBatchim(w) ? '을' : '를'); },
    eulName: function (w) { return w + (hasBatchim(w) ? '이를' : '를'); },
    gwa: function (w) { return w + (hasBatchim(w) ? '과' : '와'); },
    a: function (w) { return w + (hasBatchim(w) ? '아' : '야'); }
  };

  /* --------------------------------------------------------------
     작성자 역할
     roleKey: 'principal' | 'teacher' | 'custom'
  -------------------------------------------------------------- */
  var PRINCIPAL_TITLE = '원장 최금란';

  function roleTitle(roleKey, roleLabel, sub) {
    var label = String(roleLabel || '').trim();
    if (roleKey === 'custom' && label) return label;
    if (roleKey === 'teacher') {
      if (label && label !== '과목·담임 선생님' && label.indexOf('·') < 0) return label;
      return sub ? sub + ' 담당 선생님' : '담당 선생님';
    }
    return PRINCIPAL_TITLE;
  }

  function defaultSignature(opt) {
    opt = opt || {};
    var academy = String(opt.academy || '').trim() || 'CLS에듀케이션';
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var title = roleTitle(opt.roleKey || 'principal', opt.roleLabel, sub);
    return academy + ' ' + title + ' 드림';
  }

  function subjectText(sub, custom) {
    if (!sub) return '';
    if (sub === '기타과목') return String(custom || '').trim() || '기타과목';
    return sub;
  }

  /* --------------------------------------------------------------
     문장 다듬기 — 관찰 메모의 딱딱한 종결을 편지 구어체로
     tone: 'warm' | 'cool'
  -------------------------------------------------------------- */
  var POLISH = [
    { re: /모습이 보입니다\.$/, warm: '모습이 참 대견했습니다.', cool: '모습을 또렷하게 확인했습니다.', tags: ['pos', 'mixed', 'plain'] },
    { re: /모습입니다\.$/, warm: '모습이 참 대견했습니다.', cool: '모습이었습니다.', tags: ['pos', 'mixed', 'plain', 'strategy'] },
    { re: /모습입니다\.$/, warm: '모습이 조금 아쉽습니다.', cool: '모습입니다.', tags: ['neg'] },
    { re: /모습이었습니다\.$/, warm: '모습이 참 좋았습니다.', cool: '모습이었습니다.', tags: ['pos', 'mixed', 'plain'] },
    { re: /모습이었습니다\.$/, warm: '모습이 마음에 걸렸습니다.', cool: '모습이었습니다.', tags: ['neg'] },
    { re: /부족합니다\.$/, warm: '아직 조금 모자란 부분이 있습니다.', cool: '부족한 지점이 분명히 있습니다.', tags: ['neg', 'mixed'] },
    { re: /부족해 보입니다\.$/, warm: '아직 조금 모자라 보입니다.', cool: '부족해 보입니다.', tags: ['neg', 'mixed'] },
    { re: /어려움을 느끼며/, warm: '어려움을 느끼고 있어', cool: '어려움을 느끼며', tags: ['neg', 'mixed'] },
    { re: /어휘량 부족과/, warm: '어휘량이 조금 모자라고,', cool: '어휘량이 부족하고,', tags: ['neg', 'mixed'] },
    { re: /다소 부담을/, warm: '조금 부담을', cool: '다소 부담을', tags: ['neg', 'mixed'] },
    { re: /다소 확신이 부족해 보이나/, warm: '확신이 아직 서지 않아 보이지만', cool: '확신이 부족해 보이지만', tags: ['neg', 'mixed'] },
    { re: /^아울러 /, warm: '', cool: '', tags: ['neg'] },
    { re: /부담을 갖고 있습니다\.$/, warm: '부담을 느끼고 있습니다.', cool: '부담을 갖고 있습니다.', tags: ['neg', 'mixed'] },
    { re: /안심시켜 주었으며/, warm: '안심시켜 주었고', cool: '안심시켜 주었으며', tags: ['pos', 'neg', 'mixed', 'strategy', 'plain'] },
    { re: /다행스럽게 생각합니다\.$/, warm: '참 다행스럽게 생각합니다.', cool: '다행스럽게 생각합니다.', tags: ['pos', 'mixed'] },
    { re: /확인되었습니다\.$/, warm: '알게 되었습니다.', cool: '확인되었습니다.', tags: ['neg', 'plain', 'strategy', 'mixed'] },
    { re: /권유해 두었습니다\.$/, warm: '미리 권유해 두었습니다.', cool: '권유해 두었습니다.', tags: ['neg', 'strategy', 'plain', 'mixed'] },
    { re: /있었으나/, warm: '있었지만', cool: '있었으나', tags: ['pos', 'mixed', 'neg', 'plain'] },
    { re: /하며, /, warm: '하고, ', cool: '하며, ', tags: ['pos', 'mixed', 'neg', 'plain', 'strategy'] }
  ];

  function polishSentence(s, tone, tag) {
    var out = s;
    for (var i = 0; i < POLISH.length; i++) {
      var r = POLISH[i];
      if (r.tags && r.tags.indexOf(tag) < 0) continue;
      if (r.re.test(out)) out = out.replace(r.re, tone === 'cool' ? r.cool : r.warm);
    }
    return out;
  }

  /* --------------------------------------------------------------
     문장 분리 / 분류
  -------------------------------------------------------------- */
  function splitSentences(text) {
    var out = [];
    String(text || '')
      .replace(/\r/g, '')
      .split(/\n+/)
      .forEach(function (line) {
        var trimmed = line.trim();
        if (!trimmed) return;
        var parts = trimmed.match(/[^.!?。]+[.!?。]*/g) || [];
        parts.forEach(function (p) {
          p = p.trim();
          if (!p) return;
          p = p.replace(/。$/, '.');
          if (!/[.!?]$/.test(p)) p += '.';
          out.push(p);
        });
      });
    return out;
  }

  var KW = {
    pos: ['좋아졌', '좋아지', '늘었', '늘어', '늘어났', '뛰어난', '뛰어나', '성실', '발전', '향상',
      '흥미', '성취', '장점', '이해력', '성장', '기특', '자신감', '노력', '책임감', '시너지',
      '긍정적', '빠르게', '넓어지', '줄어든', '줄었', '다행', '안정', '칭찬', '즐거', '재미',
      '잘하고', '기본기', '습득력', '채워지', '집중력', '암기할 정도', '소화'],
    neg: ['부족', '어려움', '어려워', '부담을 갖', '부담이 크', '부담감', '떨어', '걱정', '아쉬', '오답', '불편', '힘들',
      '미흡', '부진', '약점', '느리', '버거', '확신이'],
    home: ['가정에서', '챙겨', '부모님', '어머님께서', '집에서'],
    strat: ['우선', '보완', '계획', '앞으로', '차근차근', '집중하기로', '목표', '다음 단계', '안심']
  };

  function classify(s) {
    var home = 0, strat = 0, p = 0, n = 0, k, i;
    for (i = 0; i < KW.home.length; i++) if (s.indexOf(KW.home[i]) >= 0) home++;
    for (i = 0; i < KW.strat.length; i++) if (s.indexOf(KW.strat[i]) >= 0) strat++;
    for (i = 0; i < KW.pos.length; i++) if (s.indexOf(KW.pos[i]) >= 0) p++;
    for (i = 0; i < KW.neg.length; i++) if (s.indexOf(KW.neg[i]) >= 0) n++;

    if (home && (s.indexOf('가정에서') >= 0 || s.indexOf('챙겨') >= 0)) return 'home';
    if (strat >= 2 && strat > p) return 'strategy';
    if (p > 0 && n > 0) return n >= p ? 'neg' : 'mixed';
    if (p > 0) return 'pos';
    if (n > 0) return 'neg';
    if (strat > 0) return 'strategy';
    return 'plain';
  }

  function tidy(s) {
    var t = String(s).trim().replace(/\s+/g, ' ');
    t = t
      .replace(/학생이라/g, '아이라')
      .replace(/학생이/g, '아이가')
      .replace(/학생은/g, '아이는')
      .replace(/학생을/g, '아이를')
      .replace(/학생의/g, '아이의')
      .replace(/학생도/g, '아이도')
      .replace(/학생에게/g, '아이에게')
      .replace(/학생께/g, '아이에게')
      .replace(/학생/g, '아이');
    if (!/[.!?]$/.test(t)) t += '.';
    return t;
  }

  function parse(text, tone) {
    return splitSentences(text).map(function (t) {
      var tag = classify(t);
      var clean = tidy(t);
      return { t: polishSentence(clean, tone || 'warm', tag), orig: clean, tag: tag };
    });
  }

  function detectName(text) {
    var lines = String(text || '').split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines.length > 1 && /^[가-힣]{2,4}$/.test(lines[0])) return lines[0];
    var m = String(text || '').match(/([가-힣]{2,4})\s*(?:학생|어머님|엄마|군|양)/);
    if (m) return m[1];
    return '';
  }

  function polishEpisode(text) {
    var t = String(text || '').trim().replace(/[\s.]+$/, '');
    if (!t) return '';
    if (/(습니다|입니다)$/.test(t)) return t + '.';
    if (/해요$/.test(t)) return t.replace(/해요$/, '합니다') + '.';
    if (/[어아]요$/.test(t)) return t.replace(/[어아]요$/, '습니다') + '.';
    if (/네요$/.test(t)) return t.replace(/네요$/, '습니다') + '.';
    if (/요$/.test(t)) return t.replace(/요$/, '습니다') + '.';
    if (/다$/.test(t)) return t.replace(/다$/, '습니다') + '.';
    return t + '습니다.';
  }

  function clamp(n, lo, hi) {
    n = Number(n);
    if (isNaN(n)) n = lo;
    return Math.max(lo, Math.min(hi, n));
  }

  function subjectLine(sub) {
    var map = {
      '국어': '국어는 결국 글을 읽고 자기 생각을 말로 풀어내는 힘에서 갈립니다.',
      '영어': '영어는 단어와 문장이 차곡차곡 쌓여야 비로소 숨이 트립니다.',
      '수학': '수학은 개념을 이해한 뒤 스스로 문제를 풀어 보는 시간이 무엇보다 중요합니다.',
      '과학': '과학은 궁금증을 직접 확인해 보는 과정에서 힘이 붙습니다.'
    };
    return map[sub] || (J.eun(sub) + ' 아이가 스스로 해 보는 시간이 쌓여야 실력이 됩니다.');
  }

  function pick(arr, seed) {
    if (!arr.length) return '';
    var i = Math.abs(seed) % arr.length;
    return arr[i];
  }

  /* --------------------------------------------------------------
     채움 문장 (글자수를 목표에 맞추기 위해 톤에 따라 붙습니다)
  -------------------------------------------------------------- */
  var FILLERS = {
    warm: [
      '아이들은 자기 이야기를 들어주는 어른 앞에서 조금씩 달라집니다.',
      '공부는 결국 습관이 되고, 그 습관이 다시 아이의 자존감이 됩니다.',
      '잘하는 부분은 크게 인정해 주고, 부족한 부분은 함께 방법을 찾는 것이 제 역할이라고 생각합니다.',
      '이 시기의 아이들에게는 비교보다 인정이 더 오래 남습니다.',
      '꾸준함은 재능을 이기는 가장 조용한 힘입니다.',
      '집에서 오늘 하루 어땠는지 물어봐 주시는 것만으로도 아이에게는 큰 힘이 됩니다.',
      '저는 아이의 속도보다 방향을 먼저 봅니다. 방향이 맞으면 속도는 따라옵니다.',
      '한 번의 결과보다, 그 결과를 어떻게 받아들이는지가 더 오래 남습니다.',
      '학교와 학원, 그리고 집이 같은 방향을 보고 있으면 아이는 훨씬 편안해집니다.'
    ],
    lovely: [
      '가끔은 아이가 참 예쁘게 자라고 있다는 생각이 듭니다.',
      '그런 날은 저도 하루가 참 따뜻해집니다.',
      '어머님께서 아이를 보내 주시는 마음을 저도 부모의 마음으로 헤아리고 있습니다.'
    ],
    cool: [
      '현재 상태를 정확히 아는 것에서 모든 계획이 시작됩니다.',
      '원인을 분명히 하고, 우선순위를 정하고, 매주 확인하는 방식으로 진행하겠습니다.',
      '성적은 결과일 뿐이고, 저는 그 결과를 만드는 과정을 관리합니다.'
    ],
    neutral: [
      '아이에게 필요한 것은 완벽한 어른이 아니라, 함께 걸어 주는 어른이라고 믿습니다.',
      '한 학기라는 시간은 짧지만, 아이의 태도가 바뀌기에는 충분한 시간입니다.'
    ]
  };

  /* --------------------------------------------------------------
     편지 조립
  -------------------------------------------------------------- */
  function compose(opt) {
    opt = opt || {};
    var name = String(opt.name || '').trim();
    var academy = String(opt.academy || 'CLS에듀케이션').trim() || 'CLS에듀케이션';
    var motto = String(opt.motto || '최고의 가치는 사람입니다').trim() || '최고의 가치는 사람입니다';
    var target = opt.target || '재원생';
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var roleKey = opt.roleKey || 'principal';
    var isPrincipal = roleKey === 'principal';
    var title = roleTitle(roleKey, opt.roleLabel, sub);
    var signature = String(opt.signature || '').trim() ||
      defaultSignature({ roleKey: roleKey, roleLabel: opt.roleLabel, subject: opt.subject, subjectCustom: opt.subjectCustom, academy: academy });
    var targetLength = Number(opt.length) || 500;
    var warmth = clamp(opt.warmth == null ? 70 : opt.warmth, 10, 100);
    var lovely = clamp(opt.lovely == null ? 60 : opt.lovely, 10, 100);
    var cool = clamp(opt.cool == null ? 40 : opt.cool, 10, 100);
    var episode = String(opt.episode || '').trim();
    var kidQuote = String(opt.quote || '').replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, '').trim();
    var seed = (Number(opt.seed) || 0);
    var keywords = (opt.keywords || []).map(function (k) { return String(k).trim(); }).filter(Boolean);
    var tone = cool >= 65 ? 'cool' : 'warm';
    var sents = parse(opt.text || '', tone);

    var addr = name ? name + ' 어머님' : '어머님';
    var targetTag = name ? J.eun(name) : '아이가';
    var kidObj = name ? J.eulName(name) : '아이를';

    var paras = [];
    function addPara(id, items) {
      var list = items.filter(Boolean);
      if (list.length) paras.push({ id: id, items: list });
    }
    function T(t, prio, mand) { return { t: t, prio: prio, mand: mand === undefined ? false : mand }; }

    var compact = targetLength <= 350;

    /* ---- 1. 인사 ---- */
    var greets = isPrincipal ? [
      '안녕하세요, ' + addr + '. ' + academy + ' 원장 최금란입니다.',
      addr + ', 안녕하세요. ' + academy + '에서 아이들을 가르치고 있는 원장 최금란입니다.',
      academy + ' 원장 최금란입니다. ' + addr + '께 짧은 편지를 드립니다.'
    ] : [
      '안녕하세요, ' + addr + '. ' + academy + '의 ' + title + '입니다.',
      addr + ', 안녕하세요. ' + academy + '에서 ' + kidObj + ' 가르치고 있는 ' + title + '입니다.',
      academy + '에서 ' + (name ? J.gwa(name) : '아이들과') + ' 함께 수업하는 ' + title + '입니다. ' + addr + '께 편지 한 장 드립니다.'
    ];
    var greet = pick(greets, seed);
    var targetLines = {
      '신입생': compact
        ? '아이를 처음 보내 주신 마음, 잘 알고 있습니다.'
        : '아이를 처음 저희에게 보내 주신 어머님의 마음을 잘 알고 있습니다.',
      '재원생': compact
        ? '늘 아이를 믿고 보내 주셔서 감사합니다.'
        : '지난 시간 동안 ' + kidObj + ' 믿고 함께해 주셔서 늘 감사한 마음입니다.',
      '퇴원생': compact
        ? '오랜만에 인사드립니다.'
        : '지난 시간 함께한 아이가 문득 생각나 이렇게 편지를 드립니다. 지금은 다른 곳에서 공부하고 있겠지만, 아이는 여전히 제 기억에 남아 있습니다.',
      '학부모': compact
        ? '늘 함께해 주셔서 감사합니다.'
        : '늘 저희를 믿고 아이의 공부를 함께 고민해 주셔서 감사합니다.'
    };
    addPara('greet', [
      T(greet, 10, true),
      T(targetLines[target] || targetLines['재원생'], 9, compact ? 'soft' : true),
      compact ? null : T('오늘은 ' + (name ? name + '의 지금 모습' : '아이의 지금 모습') + '을 어머님께 그대로 말씀드리고 싶어 이렇게 글을 씁니다.', 8)
    ]);

    /* ---- 2. 철학과 시선 (역할에 따라 다르게) ---- */
    var mottoItems = [];
    if (isPrincipal) {
      var mottoLine = compact
        ? '‘' + motto + '’라는 마음으로 아이를 가르칩니다.'
        : '저희 ' + J.eun(academy) + ' ‘' + motto + '’라는 말을 아이들에게 늘 들려줍니다.';
      mottoItems.push(T(mottoLine, 10, true));
      mottoItems.push(T('성적보다 먼저 아이를 한 사람으로 보려는 마음, 그것이 저희가 아이를 대하는 방식입니다.', 7));
      mottoItems.push(T('아이들이 자라는 속도는 저마다 다릅니다. 저는 그 속도보다 방향을 함께 보려 합니다.', warmth >= 55 ? 8 : 6));
      if (warmth >= 55) mottoItems.push(T('그래서 성적표보다 아이의 눈빛을 먼저 봅니다.', warmth >= 65 ? 8 : 7));
      if (warmth >= 70 && cool < 55) mottoItems.push(T('아이의 마음이 자랄 때 공부도 함께 자란다고 믿습니다.', 6));
      if (cool >= 60) mottoItems.push(T('아이의 현재 위치를 정확히 살피고, 다음 단계를 분명히 세우는 것을 중요하게 여깁니다.', 7));
    } else {
      mottoItems.push(T('수업 시간마다 ' + kidObj + ' 마주하며 살펴보는 것이 있습니다.', 9, true));
      mottoItems.push(T('저희 학원이 아이들에게 늘 하는 말이 있습니다. ‘' + motto + '’.', 8, true));
      mottoItems.push(T('저는 그 말을 마음에 두고 ' + kidObj + ' 대하고 있습니다.', 7));
      if (warmth >= 55) mottoItems.push(T('한 시간 한 시간 아이의 표정과 말소리를 기억해 두려고 합니다.', warmth >= 65 ? 8 : 7));
      if (cool >= 60) mottoItems.push(T('수업에서 무엇이 막히는지, 어디서 힘이 붙는지를 매주 확인하고 있습니다.', 7));
      if (warmth >= 70) mottoItems.push(T('가르치는 일은 결국 아이를 오래 들여다보는 일이라고 생각합니다.', 6));
    }
    addPara('motto', mottoItems);

    /* ---- 3. 에피소드 ---- */
    if (episode) {
      var ep = polishEpisode(episode);
      var epSeed = seed + 1;
      var leads, reflects;
      if (isPrincipal) {
        leads = cool >= 70
          ? ['먼저 한 가지 장면을 말씀드리겠습니다.', '기억에 남는 장면이 하나 있어 먼저 말씀드립니다.']
          : ['어머님께 꼭 말씀드리고 싶은 장면이 하나 있습니다.', '요즘 자주 떠오르는 장면이 하나 있어 함께 나누고 싶습니다.'];
        reflects = cool >= 70
          ? ['그 장면에서 저는 아이가 스스로 해낼 수 있는 힘을 확인했습니다.', '이런 순간이 쌓이면 아이의 태도는 분명히 달라집니다.']
          : ['그 모습을 떠올리면 지금도 마음이 따뜻해집니다.', '그날의 그 모습이 참 기특해서 오래 기억에 남았습니다.'];
      } else {
        leads = cool >= 70
          ? ['수업 중에 확인한 장면이 하나 있어 말씀드립니다.', '수업에서 본 장면 하나를 먼저 적어 보겠습니다.']
          : ['수업 중에 참 기억에 남는 장면이 하나 있습니다.', '그날 수업에서 본 장면을 하나 말씀드리고 싶습니다.'];
        reflects = cool >= 70
          ? ['그 장면을 보며 아이가 어디까지 스스로 해낼 수 있는지 알 수 있었습니다.', '그런 순간을 놓치지 않고 계속 짚어 주려고 합니다.']
          : ['옆에서 지켜보던 제가 다 뿌듯해서, 그날 하루가 참 좋았습니다.', '그 장면이 참 예뻐서 저도 한참 웃었습니다.'];
      }
      addPara('episode', [
        T(pick(leads, epSeed), 10, true),
        T(ep, 10, true),
        T(pick(reflects, epSeed), 7)
      ]);
    }

    /* ---- 4. 강점 · 긍정 변화 ---- */
    var positives = sents.filter(function (s) { return s.tag === 'pos' || s.tag === 'mixed'; });
    var negatives = sents.filter(function (s) { return s.tag === 'neg'; });
    var strategies = sents.filter(function (s) { return s.tag === 'strategy'; });
    var homes = sents.filter(function (s) { return s.tag === 'home'; });
    if (compact) {
      // 300자짜리 짧은 편지는 가장 중요한 문장만 남긴다
      positives = positives.slice(0, 1);
      negatives = negatives.slice(-1);
      strategies = [];
      homes = [];
    }

    var hasPos = positives.length > 0;
    if (hasPos) {
      var posLead = isPrincipal
        ? pick([
          name ? targetTag + ' 요즘 참 달라지고 있습니다.' : '요즘 아이가 참 달라지고 있습니다.',
          '요즘 아이의 가장 큰 변화부터 말씀드리고 싶습니다.',
          '먼저 아이의 좋은 점부터 말씀드리겠습니다.'
        ], seed)
        : pick([
          name ? '요즘 수업에서 ' + kidObj + ' 보면 참 달라지고 있습니다.' : '요즘 수업에서 아이를 보면 참 달라지고 있습니다.',
          '제가 수업에서 눈에 띄게 느낀 변화부터 말씀드리고 싶습니다.',
          '먼저 수업에서 본 좋은 점부터 말씀드리겠습니다.'
        ], seed);
      var posItems = compact ? [] : [T(posLead, 9, true)];
      var shortRank = {};
      if (compact) {
        positives.slice().sort(function (a, b) { return a.t.length - b.t.length; })
          .forEach(function (s, i) { shortRank[s.t] = i; });
      }
      positives.forEach(function (s, i) {
        var pr = compact ? (i === 0 ? 9 : 7) : (s.tag === 'pos' ? 9 : 8);
        var item = T(s.t, pr, 'content');
        item.pos = true;
        posItems.push(item);
      });
      if (lovely >= 60) {
        posItems.push(T('이 부분은 제가 옆에서 지켜보면서 참 기특하게 느꼈습니다.', lovely >= 70 ? 8 : 7));
      }
      if (sub && !compact) {
        posItems.push(T(subjectLine(sub), 6));
      }
      addPara('strength', posItems);
    }

    /* ---- 4-1. 아이의 오늘 한마디 (인용) ---- */
    if (kidQuote) {
      var who = name ? J.i(name) : '아이가';
      var qLine;
      if (isPrincipal) {
        if (cool >= 65) {
          qLine = '수업 중 ' + who + ' “' + kidQuote + '”라고 말했고, 아이 스스로 변화를 느끼고 있다는 점이 의미 있다고 생각합니다.';
        } else if (lovely >= 65) {
          qLine = '수업 중 ' + who + ' “' + kidQuote + '”라고 환하게 말해 주었는데, 그 말이 참 예뻐서 저도 한참 웃었습니다.';
        } else {
          qLine = '수업 중 ' + who + ' “' + kidQuote + '”라고 환하게 말해 주어 저도 참 뿌듯했습니다.';
        }
      } else {
        if (cool >= 65) {
          qLine = '그날 수업에서 ' + who + ' “' + kidQuote + '”라고 했습니다. 스스로 변화를 느끼고 있다는 신호라 의미 있게 들었습니다.';
        } else if (lovely >= 65) {
          qLine = '그날 수업에서 ' + who + ' “' + kidQuote + '”라고 말했는데, 그 말이 참 예뻐서 저도 모르게 웃었습니다.';
        } else {
          qLine = '그날 수업에서 ' + who + ' “' + kidQuote + '”라고 말해 주어 제가 더 뿌듯했습니다.';
        }
      }
      addPara('quote', [
        T(qLine, 10, true),
        T('아이가 자기 입으로 그렇게 말할 수 있다는 것, 그것이 가장 반가운 변화입니다.', 7)
      ]);
    }

    /* ---- 5. 보완점 · 학습 전략 ---- */
    if (negatives.length || strategies.length) {
      var conLead;
      if (isPrincipal) {
        conLead = cool >= 65
          ? '이제 보완이 필요한 지점을 말씀드리겠습니다.'
          : (warmth >= 60
            ? '다만 마음이 쓰이는 부분이 있어 함께 말씀드립니다.'
            : '물론 조금 더 손이 필요한 부분도 있습니다.');
      } else {
        conLead = cool >= 65
          ? '제 수업에서 보완이 필요한 지점을 말씀드리겠습니다.'
          : (warmth >= 60
            ? '다만 제가 조금 더 챙기고 싶은 부분이 있어 함께 말씀드립니다.'
            : '물론 수업에서 조금 더 손이 필요한 부분도 있습니다.');
      }
      var conItems = [];
      if (!hasPos && !compact) {
        conItems.push(T('아이의 지금 상태를 있는 그대로 말씀드리겠습니다.', 9, 'soft'));
      } else if (hasPos && !compact) {
        conItems.push(T(conLead, 8, true));
      }
      negatives.forEach(function (s, i) {
        conItems.push(T(s.t, 10, 'content'));
      });
      strategies.forEach(function (s) { conItems.push(T(s.t, 7, 'content')); });

      if (cool >= 60) {
        conItems.push(T('지금 필요한 것은 막연한 격려보다 구체적인 계획이라고 생각합니다.', cool >= 70 ? 8 : 7));
        if (sub) {
          conItems.push(T('앞으로 ' + sub + ' 수업에서는 개념 확인, 매일 정해진 양, 틀린 문제 다시 풀기 — 이 세 가지를 중심으로 진행하겠습니다.', 6));
        }
      } else if (warmth >= 60) {
        conItems.push(T('이 부분은 아이의 부족함이라기보다, 아직 손이 필요한 부분이라고 생각합니다.', 6));
      }
      addPara('concern', conItems);
    } else {
      addPara('concern', [
        T(isPrincipal
          ? '지금은 특별히 걱정되는 부분 없이 아이가 잘 가고 있습니다.'
          : '제 수업에서는 지금 특별히 걱정되는 부분 없이 아이가 잘 따라오고 있습니다.', 8)
      ]);
    }

    /* ---- 6. 가정과 함께 ---- */
    var homeItems = [];
    if (homes.length) {
      homes.forEach(function (s) { homeItems.push(T(s.t, 9, 'content')); });
      homeItems.push(T(isPrincipal
        ? '저도 학원에서 계속 살피겠습니다.'
        : '제가 수업에서 다시 한 번 짚어 보겠습니다.', 7, true));
    } else {
      homeItems.push(T(isPrincipal
        ? '가정에서 함께 챙겨 주시는 것만으로도 아이에게는 큰 힘이 됩니다.'
        : '가정에서도 함께 챙겨 주시면 큰 힘이 되겠습니다.', 7));
    }
    if (isPrincipal && warmth >= 70 && !homes.length) {
      homeItems.push(T('집에서 오늘 하루 어땠는지 물어봐 주시는 것만으로도 아이에게는 큰 힘이 됩니다.', 6));
    }
    addPara('home', homeItems);

    /* ---- 7. 맺음 ---- */
    var closeItems = [];
    if (warmth >= 70) {
      closeItems.push(T('아이 안에 있는 힘은 오래 갑니다. 저는 그 힘을 믿습니다.', 8));
    }
    if (lovely >= 60) {
      closeItems.push(T('어머님, 이 아이 참 사랑스럽게 자라고 있습니다.', lovely >= 70 ? 8 : 7));
    }
    if (target === '퇴원생') {
      closeItems.push(T('언제든 아이 이야기를 들려주세요. 저는 늘 여기 있겠습니다.', 8));
    }
    closeItems.push(T(isPrincipal
      ? '저와 함께 천천히, 그러나 꾸준히 채워 가겠습니다.'
      : '제 수업에서도 한 걸음씩 함께 채워 가겠습니다.', 10, 'soft'));
    closeItems.push(T(compact ? '궁금한 점은 언제든 편하게 연락 주세요.' : '궁금한 점이 있으시면 언제든 편하게 연락 주세요.', 8, true));
    closeItems.push(T(isPrincipal
      ? '늘 아이 편에서 함께하겠습니다.'
      : '늘 아이 편에 서 있는 선생님이 되겠습니다.', 6));
    if (cool >= 65) {
      closeItems.push(T('다음 상담 때 지금까지의 진행 상황과 다음 단계를 함께 정리해 말씀드리겠습니다.', 7));
    } else if (!isPrincipal) {
      closeItems.push(T('수업에서 궁금한 점이 생기면 편하게 물어봐 주세요. 제가 아는 만큼 자세히 말씀드리겠습니다.', 6));
    }
    addPara('close', closeItems);

    /* ---- 8. 글자수 맞추기용 채움 문장 ---- */
    var pool = [];
    if (cool >= 65) pool = pool.concat(FILLERS.cool);
    if (warmth >= 50) pool = pool.concat(FILLERS.warm);
    if (lovely >= 70) pool = pool.concat(FILLERS.lovely);
    if (cool < 45 && warmth < 60) pool = pool.concat(FILLERS.neutral);
    pool = pool.concat(FILLERS.neutral);
    var seenFill = {};
    pool = pool.filter(function (t) {
      if (seenFill[t]) return false;
      seenFill[t] = 1;
      return true;
    });
    var order = ['close', 'strength', 'motto', 'concern', 'home'];
    pool.forEach(function (t, i) {
      var pid = order[i % order.length];
      var para = paras.filter(function (p) { return p.id === pid; })[0];
      if (!para) { pid = 'close'; para = paras[paras.length - 1]; }
      para.items.push(T(t, 5 - Math.min(4, Math.floor(i / 3))));
    });

    /* ---- 글자수 조정 ---- */
    var all = [];
    paras.forEach(function (p) { p.items.forEach(function (x) { all.push(x); }); });

    function renderBody(set) {
      var blocks = [];
      paras.forEach(function (p) {
        var lines = p.items.filter(function (x) { return set.has(x); }).map(function (x) { return x.t; });
        if (lines.length) blocks.push(lines.join(' '));
      });
      return blocks.join('\n\n');
    }
    function renderFull(set) {
      return addr + '께\n\n' + renderBody(set) + '\n\n' + signature;
    }
    function lenOf(text) {
      return text.replace(/\n/g, '').length;
    }

    var set = new Set(all.filter(function (x) { return x.mand || x.prio >= 8; }));
    var guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) < targetLength * 0.95) {
      var cands = all.filter(function (x) { return !set.has(x); })
        .sort(function (a, b) { return (b.prio - a.prio) || (all.indexOf(a) - all.indexOf(b)); });
      if (!cands.length) break;
      set.add(cands[0]);
    }

    function dropOne(pred) {
      var cand = all.filter(function (x) { return set.has(x) && pred(x); })
        .sort(function (a, b) { return (a.prio - b.prio) || (all.indexOf(b) - all.indexOf(a)); });
      if (!cand.length) return false;
      set.delete(cand[0]);
      return true;
    }

    // 1) 채움 문장부터 덜어낸다
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) > targetLength * 1.05) {
      if (!dropOne(function (x) { return !x.mand; })) break;
    }
    // 2) 도입·연결 문장을 덜어낸다 (원문에서 온 문장은 남긴다)
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) > targetLength * 1.12) {
      if (!dropOne(function (x) { return x.mand === 'soft'; })) break;
    }
    // 3) 그래도 넘치면 원문 문장을 중요도 낮은 것부터 (두 문장은 남긴다)
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) > targetLength * 1.15) {
      var contentCount = all.filter(function (x) { return set.has(x) && x.mand === 'content'; }).length;
      var posLeft = all.filter(function (x) { return set.has(x) && x.pos; }).length;
      if (contentCount <= 2 || posLeft <= 1) break;
      if (!dropOne(function (x) { return x.mand === 'content'; })) break;
    }
    // 살짝 모자라면 한 번 더 채움
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) < targetLength * 0.9) {
      var more = all.filter(function (x) { return !set.has(x); })
        .sort(function (a, b) { return (b.prio - a.prio) || (all.indexOf(a) - all.indexOf(b)); });
      if (!more.length) break;
      set.add(more[0]);
    }

    var body = renderBody(set);

    /* ---- 필수 단어: 빠진 단어를 자연스럽게 채워 넣는다 ---- */
    function kwLine(kw, i) {
      var isPhrase = /\s/.test(kw) || /(다|요|까|죠|네요)$/.test(kw) || kw.length > 10;
      if (isPhrase) return pick([
        '어머님께 이 말을 꼭 전하고 싶습니다. ‘' + kw + '’.',
        '제가 아이를 대할 때 늘 마음에 두는 말이 있습니다. ‘' + kw + '’.',
        '아이에게도 늘 ‘' + kw + '’라고 말하고 있습니다.'
      ], i + seed);
      return pick([
        '요즘 ' + J.eun(kw) + ' 제가 수업에서 특히 신경 쓰고 있는 부분입니다.',
        J.eun(kw) + ' 함께 조금 더 살펴보면 좋겠습니다.',
        kw + '에 대해서는 수업 시간에 한 번 더 짚어 주려고 합니다.'
      ], i + seed);
    }

    function placeBeforeClosing(para) {
      var idx = -1;
      paras.forEach(function (p2, i2) {
        if (idx < 0 && (p2.id === 'home' || p2.id === 'close')) idx = i2;
      });
      if (idx < 0) idx = paras.length;
      paras.splice(idx, 0, para);
      para.items.forEach(function (x) { set.add(x); });
    }

    var missing = keywords.filter(function (k) { return body.indexOf(k) < 0; });
    var restored = [];
    missing = missing.filter(function (kw) {
      var restore = all.filter(function (x) { return !set.has(x) && x.t.indexOf(kw) >= 0; })
        .sort(function (a, b) { return b.prio - a.prio; })[0];
      if (!restore) return true;
      restore.mand = 'content';
      set.add(restore);
      restored.push(restore);
      return false;
    });

    if (missing.length) {
      placeBeforeClosing({
        id: 'keywords',
        items: missing.map(function (kw, i) { return T(kwLine(kw, i), 9, true); })
      });
    }

    if (restored.length) {
      guard = 0;
      while (guard++ < 400 && lenOf(renderFull(set)) > targetLength * 1.15) {
        var drop2 = all.filter(function (x) {
          return set.has(x) && x.mand !== 'content' && x.mand !== true;
        }).sort(function (a, b) { return (a.prio - b.prio) || (all.indexOf(b) - all.indexOf(a)); });
        if (!drop2.length) break;
        set.delete(drop2[0]);
      }
    }

    // 가정 문단에 원문 문장이 하나도 남지 않았으면 일반 문장으로 채운다
    var homePara = paras.filter(function (p) { return p.id === 'home'; })[0];
    if (homePara) {
      var keptHome = homePara.items.some(function (x) { return set.has(x) && x.mand === 'content'; });
      if (!keptHome) {
        homePara.items = homePara.items.filter(function (x) { return x.mand !== 'content'; });
        var gLine = T('가정에서도 함께 챙겨 주시면 큰 힘이 되겠습니다.', 6, true);
        homePara.items.unshift(gLine);
        set.add(gLine);
        guard = 0;
        while (guard++ < 60 && lenOf(renderFull(set)) > targetLength * 1.18) {
          if (!dropOne(function (x) { return !x.mand; })) break;
        }
      }
    }

    body = renderBody(set);

    var stillMissing = keywords.filter(function (k) { return body.indexOf(k) < 0; });
    if (stillMissing.length) {
      placeBeforeClosing({
        id: 'keywords2',
        items: stillMissing.map(function (kw, i) { return T(kwLine(kw, i), 9, true); })
      });
      body = renderBody(set);
    }

    var text = addr + '께\n\n' + body + '\n\n' + signature;
    text = text.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

    var includedKeywords = keywords.filter(function (k) { return text.indexOf(k) >= 0; });

    return {
      text: text,
      body: body,
      paragraphs: body.split('\n\n'),
      chars: charCount(text),
      targetLength: targetLength,
      meta: {
        name: name,
        target: target,
        subject: sub,
        warmth: warmth,
        lovely: lovely,
        cool: cool,
        academy: academy,
        motto: motto,
        role: roleKey,
        roleLabel: title,
        episode: episode ? true : false,
        engine: 'basic'
      },
      keywords: keywords,
      includedKeywords: includedKeywords,
      missingKeywords: keywords.filter(function (k) { return includedKeywords.indexOf(k) < 0; })
    };
  }

  /* --------------------------------------------------------------
     AI가 써 준 글 정리 (마크다운·따옴표 제거, 첫 줄/서명 확인)
  -------------------------------------------------------------- */
  function normalizeAiText(raw) {
    var t = String(raw || '').replace(/\r\n?/g, '\n').trim();
    t = t.replace(/^```[a-zA-Z]*\s*\n?/, '').replace(/\n?```\s*$/, '').trim();
    t = t.replace(/^\s{0,3}#{1,6}\s*/gm, '');
    t = t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1$2');
    t = t.replace(/^\s*[-—]{3,}\s*$/gm, '');
    t = t.replace(/^\s*>\s?/gm, '');
    t = t.replace(/\n{3,}/g, '\n\n').trim();
    t = t.replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').trim();
    return t;
  }

  function fromText(raw, opt) {
    opt = opt || {};
    var text = normalizeAiText(raw);
    var name = String(opt.name || '').trim();
    var academy = String(opt.academy || 'CLS에듀케이션').trim() || 'CLS에듀케이션';
    var motto = String(opt.motto || '최고의 가치는 사람입니다').trim() || '최고의 가치는 사람입니다';
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var roleKey = opt.roleKey || 'principal';
    var title = roleTitle(roleKey, opt.roleLabel, sub);
    var target = opt.target || '재원생';
    var targetLength = Number(opt.length) || 500;
    var keywords = (opt.keywords || []).map(function (k) { return String(k).trim(); }).filter(Boolean);
    var included = keywords.filter(function (k) { return text.indexOf(k) >= 0; });

    // 첫 줄이 'OO 어머님께' 형태가 아니면 붙여 준다
    var firstLine = text.split('\n')[0].trim();
    if (!/께$/.test(firstLine)) {
      text = (name ? name + ' 어머님께' : '어머님께') + '\n\n' + text;
    }
    // 마지막 줄에 서명이 없으면 붙여 준다
    var lastLine = text.split('\n').filter(function (l) { return l.trim(); }).pop() || '';
    if (lastLine.indexOf('드림') < 0 && lastLine.indexOf('올림') < 0) {
      text = text + '\n\n' + (String(opt.signature || '').trim() || defaultSignature({
        roleKey: roleKey, roleLabel: opt.roleLabel, subject: opt.subject, subjectCustom: opt.subjectCustom, academy: academy
      }));
    }

    var bodyLines = text.split('\n');
    bodyLines.shift();
    var body = bodyLines.join('\n').replace(/^\n+/, '').trim();
    // 서명 줄은 본문에서 뺀다
    var lines = body.split('\n');
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    var sig = lines.length ? lines[lines.length - 1].trim() : '';
    if (sig.indexOf('드림') >= 0 || sig.indexOf('올림') >= 0) lines.pop();
    body = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();

    return {
      text: text,
      body: body,
      paragraphs: body.split(/\n{2,}/),
      chars: charCount(text),
      targetLength: targetLength,
      meta: {
        name: name,
        target: target,
        subject: sub,
        warmth: clamp(opt.warmth == null ? 70 : opt.warmth, 10, 100),
        lovely: clamp(opt.lovely == null ? 60 : opt.lovely, 10, 100),
        cool: clamp(opt.cool == null ? 40 : opt.cool, 10, 100),
        academy: academy,
        motto: motto,
        role: roleKey,
        roleLabel: title,
        episode: !!String(opt.episode || '').trim(),
        engine: 'ai'
      },
      keywords: keywords,
      includedKeywords: included,
      missingKeywords: keywords.filter(function (k) { return included.indexOf(k) < 0; })
    };
  }

  function charCount(text) {
    return String(text || '').replace(/\n/g, '').length;
  }

  global.LetterEngine = {
    SAMPLES: SAMPLES,
    compose: compose,
    fromText: fromText,
    parse: parse,
    detectName: detectName,
    charCount: charCount,
    subjectText: subjectText,
    roleTitle: roleTitle,
    defaultSignature: defaultSignature
  };
})(window);
