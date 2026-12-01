/* 오늘편지 v3 - 편지 생성 엔진
   기본 엔진은 브라우저 안에서만 동작합니다. (API 키 불필요)
   AI 글쓰기는 app.js가 Gemini API로 호출하고, 받은 글은 fromText()로 정리합니다. */
(function (global) {
  'use strict';

  /* --------------------------------------------------------------
     샘플 원문 (실제 관찰 기록 그대로)
  -------------------------------------------------------------- */
  var SAMPLES = [
    {
      key: 'suhyeon',
      name: '수현',
      org: 'academy',
      subject: '국어',
      quote: '선생님, 요즘 국어 지문 읽는 게 재밌어요!',
      text:
        '최근 수업에 임하는 태도가 눈에 띄게 좋아졌습니다. 과제를 성실히 해오려는 책임감이 생겼고, 수업 시간 역시 최대한 맞추어 오려 노력하는 모습이 보입니다. 학습 자체를 대하는 태도가 긍정적으로 변화하면서 자연스럽게 학습량도 이전보다 수 배 이상 늘어났습니다. 본래 이해력과 습득력이 뛰어나 배운 내용을 빠르게 적용하는 장점이 있었으나 그동안 학습량이 다소 부족해 아쉬움이 있었는데, 최근에는 뛰어난 이해력에 성실한 태도와 충분한 학습량이 더해져 매우 좋은 시너지를 내고 있습니다.'
    },
    {
      key: 'geonhyeong',
      name: '건형',
      org: 'academy',
      subject: '영어',
      text:
        '학습에 대한 호기심이 풍부하며, 지난 중간고사 이후 차곡차곡 쌓아온 기본기가 어우러지면서 이해의 폭이 한층 넓어지고 있습니다. 어휘와 주요 표현을 활용해 대화문 문장들을 스스로 해석하기 시작하면서 영어 읽기에 대한 부담도 한결 줄어든 모습입니다. 평소 글 읽기에 큰 거부감이 없던 학생이라 학습 흥미가 떨어지기 전에 적절한 동기부여가 되어 다행스럽게 생각합니다. 최근에는 대화문 해석과 암기를 넘어 본문의 긴 지문까지 소화하고 암기할 정도로 크게 발전했습니다.'
    },
    {
      key: 'eunsong',
      name: '은송',
      org: 'academy',
      subject: '영어',
      text:
        '어휘량 부족과 특히 영작 영역에서 어려움을 느끼며 영어 학습에 다소 부담을 갖고 있습니다. 다행히 이번 시험에는 서술형 문항이 출제되지 않아 영작은 시간적 여유를 두고 차근차근 보완할 수 있도록 안심시켜 주었으며, 우선은 시험 대비를 위해 핵심 어휘 암기에 집중하기로 했습니다. 문법의 경우 스스로 적용하고 응용하는 데 다소 확신이 부족해 보이나, 실제 문제 풀이에서는 오답률이 높지 않은 편입니다.'
    },
    {
      key: 'hayun',
      name: '하윤',
      org: 'academy',
      subject: '영어',
      text:
        '늦은 시간까지 남아 함께 공부하느라 많이 고생스러웠을 텐데도 끝까지 집중력을 잃지 않고 성실히 참여해 주었습니다. 여타 다른 친구들도 쉽게 시도하기 어려워하는 서술형 문제도 조금씩 풀어보며 정답을 맞혀가는 과정에서 나름의 흥미와 성취감을 느끼는 모습이었습니다. 기초 문법 용어의 이해와 암기부터 차근차근 다져나가며 실력이 채워지고 있습니다. 아울러 평소 판서 수업 시 집중력이 다소 떨어지는 이유가 시력 문제 때문인 것으로 확인되었습니다. 책상 위 교재 글씨조차 가까이서 보아야 할 정도로 시력이 불편해 칠판 판서를 보는 데 어려움을 겪고 있어, 수업이나 학습 시에만이라도 안경을 착용할 수 있도록 권유해 두었습니다. 가정에서도 함께 챙겨주시면 학습 집중도를 높이는 데 큰 도움이 될 것 같습니다.'
    },
    {
      key: 'seoyun',
      name: '서윤',
      org: 'arts',
      subject: '미술',
      quote: '선생님, 오늘은 하늘색이 제일 예뻐요!',
      text:
        '색을 고르는 손이 조금씩 단단해지고 있습니다. 처음에는 물감을 두려워해 작은 종이에만 그리던 아이가, 요즘은 큰 캔버스를 펴 놓고 하늘과 나무를 마음껏 칠합니다. 물감이 마르기 전에 겹쳐 칠하는 법을 스스로 터득해서 화면에 깊이가 생겼습니다. 다만 마무리를 서두르는 습관이 있어 완성도를 조금 더 챙길 필요가 있습니다. 다음 시간에는 배경을 천천히 칠하며 여백을 남기는 연습을 함께 해 보려 합니다. 집에서도 작품을 크게 칭찬해 주시면 아이가 더 용기를 낼 것 같습니다.'
    },
    {
      key: 'yeeun',
      name: '예은',
      org: 'church',
      subject: '주일학교',
      quote: '선생님, 오늘 이야기 정말 재밌어요!',
      text:
        '예배 시간에 찬양을 따라 부르는 목소리가 점점 커지고 있습니다. 처음에는 친구들 뒤에 숨어 작게 따라 부르던 아이가 요즘은 앞자리에 앉아 손을 들고 찬양합니다. 성경 이야기를 들을 때도 질문을 스스로 만들어 물어보는 모습이 보입니다. 다만 마음이 앞서 친구의 말을 끊는 경우가 있어, 서로의 이야기를 끝까지 들어 주는 연습을 함께 나누고 있습니다. 가정에서도 하루 한 가지 감사한 일을 나눠 주시면 아이의 신앙이 훨씬 따뜻하게 자랄 것 같습니다.'
    }
  ];

  /* --------------------------------------------------------------
     기관 유형 · 작성자 역할 · 문체 · 어미
  -------------------------------------------------------------- */
  var ORGS = {
    academy: {
      key: 'academy',
      label: '교과학원',
      subjects: ['국어', '영어', '수학', '과학', '논술'],
      defaultMotto: '최고의 가치는 사람입니다',
      defaultRole: 'principal',
      subjectWord: '과목',
      phrase: { class: '수업', study: '학습', place: '학원', when: '수업 중' }
    },
    arts: {
      key: 'arts',
      label: '예체능',
      subjects: ['미술', '음악', '태권도', '수영', '댄스'],
      defaultMotto: '아이의 빛을 믿습니다',
      defaultRole: 'principal',
      subjectWord: '과목',
      phrase: { class: '수업', study: '연습', place: '학원', when: '수업 중' }
    },
    church: {
      key: 'church',
      label: '교회·신앙공동체',
      subjects: ['주일학교', '청년부', '찬양팀', '성경공부', '기도'],
      defaultMotto: '한 사람을 사랑하는 마음으로',
      defaultRole: 'pastor',
      subjectWord: '부서',
      phrase: { class: '모임', study: '나눔', place: '교회', when: '예배 시간에' }
    },
    custom: {
      key: 'custom',
      label: '기타(직접 입력)',
      subjects: [],
      defaultMotto: '',
      defaultRole: 'teacher',
      subjectWord: '분야',
      phrase: { class: '수업', study: '활동', place: '기관', when: '활동 중' }
    }
  };

  var ROLE_LABELS = {
    principal: '원장',
    teacher: '담임강사',
    pastor: '전도사·교사',
    custom: '직접 입력'
  };

  var WRITER_NAME = '최금란';

  var STYLES = {
    formal: {
      key: 'formal',
      label: '점잖은 문어체',
      hint: '차분하고 격식 있는 문어체로, 편지지에 적는 글처럼 씁니다.',
      greetTail: [
        '오늘은 아이의 지금 모습을 글로 적어 보내 드립니다.',
        '아이의 요즘 이야기를 몇 자 적어 보내 드립니다.',
        '지금의 아이를 어머님께 글로 전해 드리고자 합니다.'
      ],
      posLead: [
        '먼저 아이의 좋은 변화부터 말씀드리고자 합니다.',
        '요즘 아이에게서 보이는 변화를 먼저 말씀드리겠습니다.',
        '아이의 좋은 점부터 차분히 말씀드리겠습니다.'
      ],
      conLead: [
        '다만 함께 살펴야 할 지점이 있어 적어 보내 드립니다.',
        '한 가지 더 살펴 주시면 좋을 부분이 있습니다.',
        '조금 더 채워 갈 부분도 있어 함께 적어 봅니다.'
      ],
      homeLead: [
        '가정에서 함께 살펴 주시면 아이에게 적잖은 힘이 됩니다.',
        '집에서의 관심이 아이에게는 큰 버팀목이 됩니다.'
      ],
      closer: [
        '이만 줄입니다. 늘 아이 편에 서 있겠습니다.',
        '긴 글이 되었습니다. 언제든 편하게 말씀 주십시오.'
      ],
      fillers: [
        '아이는 저마다의 속도로 자랍니다. 그 속도를 함께 지켜봐 주십시오.',
        '한 번의 결과보다 그 결과를 받아들이는 태도가 오래 남습니다.',
        '배움은 습관이 될 때 비로소 아이의 것이 됩니다.',
        '작은 변화가 쌓여 아이의 태도가 됩니다.'
      ],
      epLead: '기억에 남는 장면이 하나 있어 먼저 적어 보내 드립니다.'
    },
    guide: {
      key: 'guide',
      label: '상냥한 안내체',
      hint: '안내하듯 상냥하게, 부모님이 읽기 편한 말투로 씁니다.',
      greetTail: [
        '오늘은 아이의 요즘 모습을 편하게 전해 드리려고 합니다.',
        '아이 이야기를 조금 나눠 보려고 편지를 씁니다.',
        '요즘 아이가 어떻게 지내는지 살짝 알려 드릴게요.'
      ],
      posLead: [
        '먼저 기분 좋은 이야기부터 전해 드릴게요.',
        '요즘 아이의 좋은 변화가 참 눈에 띕니다.',
        '아이의 좋은 점부터 하나씩 말씀드릴게요.'
      ],
      conLead: [
        '그리고 조금만 함께 짚어 보면 좋을 부분이 있어요.',
        '한 가지만 살짝 부탁드리고 싶은 부분이 있습니다.',
        '여기서 조금만 더 챙겨 주시면 좋겠습니다.'
      ],
      homeLead: [
        '가정에서 함께 챙겨 주시면 아이에게 큰 힘이 됩니다.',
        '집에서 한 번만 짚어 주셔도 아이가 훨씬 편해집니다.'
      ],
      closer: [
        '궁금하신 점은 언제든 편하게 연락 주세요.',
        '오늘 이야기는 여기까지입니다. 늘 응원하겠습니다.'
      ],
      fillers: [
        '아이는 자기 이야기를 들어주는 어른 앞에서 조금씩 달라집니다.',
        '잘하는 부분은 크게 인정해 주시면 좋겠습니다.',
        '하루에 한 번, 아이 이야기를 물어봐 주시면 충분합니다.',
        '조급해하지 않으셔도 됩니다. 한 걸음씩 가고 있습니다.'
      ],
      epLead: '어머님께 꼭 말씀드리고 싶은 장면이 하나 있어요.'
    },
    casual: {
      key: 'casual',
      label: '캐주얼 대화체',
      hint: '친근하게 이야기하듯, 짧고 편한 문장으로 씁니다.',
      greetTail: [
        '오늘은 아이 이야기 좀 해 볼게요.',
        '요즘 아이 모습이 좋아서 몇 자 적어요.',
        '아이 근황, 편하게 전해 드릴게요.'
      ],
      posLead: [
        '요즘 아이, 진짜 달라졌어요.',
        '좋은 이야기부터 꺼내 볼게요.',
        '요즘 아이 보면 흐뭇한 순간이 많습니다.'
      ],
      conLead: [
        '다만 요건 조금 같이 챙겨 주시면 좋겠어요.',
        '한 가지만 살짝 짚고 갈게요.',
        '요건 조금 더 신경 쓰면 좋을 것 같아요.'
      ],
      homeLead: [
        '집에서 한 번만 챙겨 주시면 아이가 훨씬 좋아질 거예요.',
        '가정에서 조금만 도와주시면 큰 힘이 됩니다.'
      ],
      closer: [
        '궁금한 건 언제든 물어보세요. 바로 답 드릴게요.',
        '오늘은 여기까지! 늘 아이 편이에요.'
      ],
      fillers: [
        '아이들은 관심을 받으면 금방 달라져요.',
        '잘한 건 바로 칭찬해 주시면 좋아요.',
        '조급해하지 않아도 됩니다. 잘 가고 있어요.',
        '하루 한 번 대화만으로도 분위기가 달라집니다.'
      ],
      epLead: '수업 중에 이런 장면이 있었어요.'
    },
    spoken: {
      key: 'spoken',
      label: '편안한 구어체',
      hint: '마주 앉아 말씀드리듯 편안하게 씁니다.',
      greetTail: [
        '오늘은 아이 이야기를 말씀드리려고 합니다.',
        '아이 근황을 조금 말씀드릴까 합니다.',
        '요즘 아이 모습을 편하게 말씀드려요.'
      ],
      posLead: [
        '먼저 좋은 이야기부터 말씀드릴게요.',
        '요즘 아이가 참 달라지고 있습니다.',
        '아이의 좋은 점부터 말씀드리겠습니다.'
      ],
      conLead: [
        '다만 조금 함께 챙겨 볼 부분이 있습니다.',
        '말씀드리기 조심스럽지만, 한 가지 더 있습니다.',
        '조금 더 챙기면 좋을 부분도 있어 말씀드립니다.'
      ],
      homeLead: [
        '가정에서 함께 챙겨 주시면 참 좋겠습니다.',
        '집에서의 관심이 아이에게 큰 힘이 됩니다.'
      ],
      closer: [
        '말씀은 여기까지 드릴게요. 궁금한 점은 언제든 물어보세요.',
        '오늘은 이만 말씀드리겠습니다. 늘 함께하겠습니다.'
      ],
      fillers: [
        '아이는 누군가 자기 이야기를 들어줄 때 힘을 냅니다.',
        '잘한 부분은 바로 알아봐 주시면 좋겠습니다.',
        '조금씩 가도 괜찮습니다. 방향이 맞으면 됩니다.',
        '대화 한 번이 아이에게는 오래 남습니다.'
      ],
      epLead: '수업 중에 참 기억에 남는 장면이 있어 말씀드립니다.'
    }
  };

  var ENDINGS = {
    seumnida: { key: 'seumnida', label: '~습니다체', hint: '정중하고 단정한 기본 어미입니다.' },
    haeyo: { key: 'haeyo', label: '~했어요체', hint: '부드럽고 다정한 말투로 전합니다.' },
    simnida: { key: 'simnida', label: '~십니다체', hint: '어머님을 높여 쓰는 정중한 어미입니다.' },
    banmal: { key: 'banmal', label: '다정한 반말(야자체)', hint: '학생 본인에게 보내는 다정한 반말입니다.' }
  };

  /* --------------------------------------------------------------
     조사 처리 / 한글 도우미
  -------------------------------------------------------------- */
  function hasBatchim(word) {
    if (!word) return false;
    var c = word.charCodeAt(word.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return false;
    return (c - 0xac00) % 28 !== 0;
  }
  function jongIndex(ch) {
    var c = ch.charCodeAt(0);
    if (c < 0xac00 || c > 0xd7a3) return -1;
    return (c - 0xac00) % 28;
  }
  function vowelIndex(ch) {
    var c = ch.charCodeAt(0);
    if (c < 0xac00 || c > 0xd7a3) return -1;
    return Math.floor(((c - 0xac00) % 588) / 28);
  }
  var J = {
    i: function (w) { return w + (hasBatchim(w) ? '이' : '가'); },
    eun: function (w) { return w + (hasBatchim(w) ? '은' : '는'); },
    eul: function (w) { return w + (hasBatchim(w) ? '을' : '를'); },
    eulName: function (w) { return w + (hasBatchim(w) ? '이를' : '를'); },
    gwa: function (w) { return w + (hasBatchim(w) ? '과' : '와'); },
    wa: function (w) { return w + (hasBatchim(w) ? '과' : '와'); },
    a: function (w) { return w + (hasBatchim(w) ? '아' : '야'); },
    ege: function (w) { return w + (hasBatchim(w) ? '에게' : '에게'); }
  };

  function pick(arr, seed) {
    if (!arr || !arr.length) return '';
    var i = Math.abs(seed) % arr.length;
    return arr[i];
  }
  function clamp(n, lo, hi) {
    n = Number(n);
    if (isNaN(n)) n = lo;
    return Math.max(lo, Math.min(hi, n));
  }
  function trim(s) { return String(s == null ? '' : s).trim(); }

  function subjectText(sub, custom) {
    if (!sub) return '';
    if (sub === '기타과목' || sub === '기타') return trim(custom) || '기타';
    return sub;
  }

  function roleLabel(roleKey, roleLabelText) {
    if (roleKey === 'custom') return trim(roleLabelText) || '선생님';
    return ROLE_LABELS[roleKey] || '선생님';
  }

  function roleTitle(roleKey, roleLabelText, sub, orgKey) {
    var label = trim(roleLabelText);
    if (roleKey === 'custom' && label) return label;
    if (roleKey === 'principal') return '원장 ' + WRITER_NAME;
    if (roleKey === 'teacher') {
      if (label && label !== '담임강사') return label;
      return sub ? sub + ' 담임강사' : '담임강사';
    }
    if (roleKey === 'pastor') {
      if (label && label.indexOf('·') < 0 && label !== '전도사·교사') return label;
      return sub ? sub + ' 교사' : '교사';
    }
    return sub ? sub + ' 담임강사' : '담임강사';
  }

  function defaultSignature(opt) {
    opt = opt || {};
    var academy = trim(opt.academy) || 'CLS에듀케이션';
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var title = roleTitle(opt.roleKey || 'principal', opt.roleLabel, sub, opt.org);
    return academy + ' ' + title + ' 드림';
  }

  function defaultMotto(orgKey) {
    var o = ORGS[orgKey] || ORGS.academy;
    return o.defaultMotto || '한 사람을 소중히 여깁니다';
  }

  /* --------------------------------------------------------------
     어미 변환 (~습니다 → ~해요 / ~십니다 / 반말)
  -------------------------------------------------------------- */
  var VOWEL_A = [0, 2, 8, 9, 10, 11, 12]; // ㅏㅑㅗㅛㅘㅙㅚ

  function haeyoStem(stem) {
    var last = stem.charAt(stem.length - 1);
    var j = jongIndex(last);
    if (j === 20) return stem + '어요';          // 과거 ㅆ (했, 갔, 왔)
    var v = vowelIndex(last);
    if (v >= 0 && VOWEL_A.indexOf(v) >= 0) return stem + '아요';
    return stem + '어요';
  }

  var HAEYO_MAP = [
    [/입니다$/, '이에요'],
    [/아닙니다$/, '아니에요'],
    [/하십니다$/, '하세요'],
    [/됩니다$/, '돼요'],
    [/씁니다$/, '써요'],
    [/봅니다$/, '봐요'],
    [/드립니다$/, '드려요'],
    [/보입니다$/, '보여요'],
    [/갑니다$/, '가요'],
    [/줍니다$/, '줘요'],
    [/옵니다$/, '와요'],
    [/겠습니다$/, '겠어요'],
    [/합니다$/, '해요'],
    [/습니다$/, null]
  ];

  function toHaeyo(sent) {
    if (/아닙니다$/.test(sent)) return sent.replace(/아닙니다$/, '아니에요');
    var EXCEPT = [/보입니다$/, /드립니다$/, /씁니다$/, /봅니다$/, /갑니다$/, /줍니다$/, /옵니다$/, /하십니다$/, /됩니다$/, /겠습니다$/, /합니다$/];
    for (var j = 0; j < EXCEPT.length; j++) {
      if (EXCEPT[j].test(sent)) {
        for (var k = 0; k < HAEYO_MAP.length; k++) {
          if (HAEYO_MAP[k][0].test(sent)) return sent.replace(HAEYO_MAP[k][0], HAEYO_MAP[k][1]);
        }
      }
    }
    if (/입니다$/.test(sent)) {
      var base = sent.replace(/입니다$/, '');
      return base + (hasBatchim(base.charAt(base.length - 1)) ? '이에요' : '예요');
    }
    for (var i = 0; i < HAEYO_MAP.length; i++) {
      var re = HAEYO_MAP[i][0], rep = HAEYO_MAP[i][1];
      if (re.test(sent)) {
        if (rep === null) return haeyoStem(sent.replace(/습니다$/, ''));
        return sent.replace(re, rep);
      }
    }
    if (/주세요$/.test(sent)) return sent;
    return sent;
  }

  function toBanmal(sent) {
    var s = toHaeyo(sent);
    return s
      .replace(/이에요$/, '이야')
      .replace(/예요$/, '야')
      .replace(/거예요$/, '거야')
      .replace(/주세요$/, '줘')
      .replace(/하세요$/, '해')
      .replace(/보세요$/, '봐')
      .replace(/드려요$/, '드려')
      .replace(/세요$/, '어')
      .replace(/요$/, '');
  }

  function honorify(sent) {
    if (/입니다$/.test(sent)) return sent;
    if (/있습니다$/.test(sent)) return sent.replace(/있습니다$/, '있으십니다');
    if (/없습니다$/.test(sent)) return sent.replace(/없습니다$/, '없으십니다');
    if (/합니다$/.test(sent)) return sent.replace(/합니다$/, '하십니다');
    if (/됩니다$/.test(sent)) return sent.replace(/됩니다$/, '되십니다');
    if (/습니다$/.test(sent)) {
      var stem = sent.replace(/습니다$/, '');
      var last = stem.charAt(stem.length - 1);
      return stem + (hasBatchim(last) ? '으십니다' : '십니다');
    }
    return sent;
  }

  function endSentence(sent, ending, honorTarget) {
    if (!sent || ending === 'seumnida') return sent;
    var str = String(sent);
    var tail = '';
    var m = str.match(/([.!?])\s*$/);
    if (m) { tail = m[1]; str = str.slice(0, str.length - m[0].length); }
    var out;
    if (ending === 'haeyo') out = toHaeyo(str);
    else if (ending === 'banmal') out = toBanmal(str);
    else if (ending === 'simnida') out = /어머님|부모님|학부모님/.test(str) ? honorify(str) : str;
    else out = str;
    return out + tail;
  }

  /* 문장 단위로 어미만 바꾼다. 따옴표 안 문장은 건드리지 않는다. */
  function applyEnding(text, ending, honorTarget) {
    if (!text || ending === 'seumnida') return text;
    var parts = String(text).split(/(“[^”]*”|"[^"]*")/);
    return parts.map(function (seg) {
      if (!seg) return '';
      if (/^[“"]/.test(seg)) return seg;
      return seg.replace(/([^.!?\n]+)([.!?]?)/g, function (m, sent, punc) {
        var lead = sent.match(/^(\s*)/)[0];
        var core = sent.slice(lead.length);
        var tail = core.match(/(\s*)$/)[0];
        core = core.slice(0, core.length - tail.length);
        return lead + endSentence(core, ending, honorTarget) + punc + tail;
      });
    }).join('');
  }

  /* --------------------------------------------------------------
     문장 다듬기 — 관찰 메모의 딱딱한 종결을 편지 구어체로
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
    { re: /하며, /, warm: '하고, ', cool: '하며, ', tags: ['pos', 'mixed', 'neg', 'plain', 'strategy'] },
    { re: /그리던 아이가/, warm: '그리던 아이가,', cool: '그리던 아이가', tags: ['pos', 'mixed'] }
  ];

  function polishSentence(s, tone, tag) {
    var out = s.replace(/^다만,?\s+/, '');
    for (var i = 0; i < POLISH.length; i++) {
      var r = POLISH[i];
      if (r.tags && r.tags.indexOf(tag) < 0) continue;
      if (r.re.test(out)) out = out.replace(r.re, tone === 'cool' ? r.cool : r.warm);
    }
    return out;
  }

  function splitSentences(text) {
    var out = [];
    String(text || '')
      .replace(/\r/g, '')
      .split(/\n+/)
      .forEach(function (line) {
        var t = line.trim();
        if (!t) return;
        var parts = t.match(/[^.!?。]+[.!?。]*/g) || [];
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
      '잘하고', '기본기', '습득력', '채워지', '집중력', '암기할 정도', '소화', '단단해지', '커지고',
      '터득', '깊이가', '용기를'],
    neg: ['부족', '어려움', '어려워', '부담을 갖', '부담이 크', '부담감', '떨어', '걱정', '아쉬',
      '오답', '불편', '힘들', '미흡', '부진', '약점', '느리', '버거', '확신이', '서두르', '끊는'],
    home: ['가정에서', '챙겨', '부모님', '어머님께서', '집에서', '가족과'],
    strat: ['우선', '보완', '계획', '앞으로', '차근차근', '집중하기로', '목표', '다음 단계', '안심', '연습']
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

  function subjectLine(sub, orgKey) {
    var map = {
      '국어': '국어는 결국 글을 읽고 자기 생각을 말로 풀어내는 힘에서 갈립니다.',
      '영어': '영어는 단어와 문장이 차곡차곡 쌓여야 비로소 숨이 트립니다.',
      '수학': '수학은 개념을 이해한 뒤 스스로 문제를 풀어 보는 시간이 무엇보다 중요합니다.',
      '과학': '과학은 궁금증을 직접 확인해 보는 과정에서 힘이 붙습니다.',
      '논술': '논술은 자기 생각을 자기 말로 세우는 연습에서 자랍니다.',
      '미술': '미술은 손이 기억하는 만큼 마음도 함께 자랍니다.',
      '음악': '음악은 매일의 작은 소리가 쌓여 하나의 흐름이 됩니다.',
      '태권도': '태권도는 몸의 중심이 잡힐 때 마음도 함께 단단해집니다.',
      '수영': '수영은 물과 친해지는 시간이 쌓여야 비로소 편해집니다.',
      '댄스': '댄스는 리듬을 몸으로 익히는 만큼 표현이 살아납니다.',
      '주일학교': '주일학교는 한 사람을 사랑하는 마음을 함께 배우는 자리입니다.',
      '청년부': '청년부는 서로의 이야기를 나누며 함께 자라는 자리입니다.',
      '찬양팀': '찬양은 마음을 모아 소리로 내는 일입니다.',
      '성경공부': '성경공부는 말씀을 자기 삶에 옮겨 보는 시간입니다.',
      '기도': '기도는 마음을 조용히 내려놓는 시간입니다.'
    };
    return map[sub] || (J.eun(sub) + ' 아이가 스스로 해 보는 시간이 쌓여야 실력이 됩니다.');
  }

  /* --------------------------------------------------------------
     감동 문장 (감동 지수에 따라 붙습니다)
  -------------------------------------------------------------- */
  var TOUCH = [
    '그 모습을 떠올리면 지금도 마음이 뭉클해집니다.',
    '어머님, 이런 순간이 아이를 키우는 기쁨이 아닐까 생각합니다.',
    '이 아이의 시간이 참 고맙게 느껴지는 날이 있습니다.',
    '아이의 그 눈빛을 잊지 못해 이 자리에 앉아 글을 씁니다.',
    '작은 변화 하나가 이렇게 마음을 데우는구나 싶습니다.',
    '저도 모르게 웃음이 났던 순간입니다.',
    '그 하루가 아이에게 오래 남았으면 좋겠습니다.'
  ];

  /* --------------------------------------------------------------
     편지 조립
  -------------------------------------------------------------- */
  function compose(opt) {
    opt = opt || {};
    var orgKey = ORGS[opt.org] ? opt.org : 'academy';
    var org = ORGS[orgKey];
    var academy = trim(opt.academy) || 'CLS에듀케이션';
    var motto = trim(opt.motto) || org.defaultMotto || defaultMotto(orgKey);
    var name = trim(opt.name);
    var target = opt.target || '재원생';
    var toStudent = target === '학생 본인';
    var roleKey = opt.roleKey || org.defaultRole;
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var title = roleTitle(roleKey, opt.roleLabel, sub, orgKey);
    var signature = trim(opt.signature) || defaultSignature({
      academy: academy, roleKey: roleKey, roleLabel: opt.roleLabel, subject: opt.subject, subjectCustom: opt.subjectCustom, org: orgKey
    });
    var targetLength = Number(opt.length) || 500;
    var warmth = clamp(opt.warmth == null ? 70 : opt.warmth, 10, 100);
    var lovely = clamp(opt.lovely == null ? 60 : opt.lovely, 10, 100);
    var touch = clamp(opt.touch == null ? 60 : opt.touch, 10, 100);
    var cool = clamp(opt.cool == null ? 40 : opt.cool, 10, 100);
    var styleKey = STYLES[opt.style] ? opt.style : 'formal';
    var S = STYLES[styleKey];
    var endingKey = ENDINGS[opt.ending] ? opt.ending : 'seumnida';
    var variant = Math.abs(Number(opt.variant) || 0);
    var seed = (Number(opt.seed) || 0) + variant;
    var episode = trim(opt.episode);
    var kidQuote = trim(opt.quote).replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, '');
    var sibling = trim(opt.sibling);
    var keywords = (opt.keywords || []).map(function (k) { return trim(k); }).filter(Boolean);
    var tone = cool >= 65 ? 'cool' : 'warm';

    var sents = parse(opt.text || '', tone).map(function (s) {
      s.t = endSentence(s.t.replace(/\.$/, ''), endingKey, false) + '.';
      return s;
    });

    var who = name || (toStudent ? '아이' : '');
    var addr = toStudent
      ? (name ? J.ege(name) : '우리 아이에게')
      : (name ? name + ' 어머님' : '어머님');
    var vocative = toStudent ? (name ? J.a(name) : '아이야') : (name ? name + ' 어머님' : '어머님');
    var addrLine = toStudent ? (name ? J.ege(name) : '우리 아이에게') : (name ? name + ' 어머님께' : '어머님께');
    var kidObj = name ? J.eulName(name) : (toStudent ? '네' : '아이를');
    var honor = endingKey === 'simnida';
    var end = function (t) { return applyEnding(t, endingKey, honor); };

    var paras = [];
    function addPara(id, items) {
      var list = items.filter(Boolean);
      if (list.length) paras.push({ id: id, items: list });
    }
    function T(t, prio, mand) { return { t: end(t), prio: prio, mand: mand === undefined ? false : mand }; }

    var compact = targetLength <= 350;

    /* ---- 1. 인사 ---- */
    var hello = endingKey === 'simnida' ? '안녕하십니까' : (endingKey === 'banmal' ? '안녕' : '안녕하세요');
    var verbWord = orgKey === 'church' ? '만나는' : '가르치는';
    var selfIntro = toStudent
      ? academy + '에서 ' + kidObj + ' ' + verbWord + ' ' + title + '입니다.'
      : academy + ' ' + title + '입니다.';
    var greet;
    if (toStudent) {
      greet = pick([
        vocative + ', ' + hello + '. ' + selfIntro,
        vocative + '. 오늘은 네 이야기를 적어 보려고 합니다.',
        vocative + ', 잘 지내고 있니. ' + selfIntro
      ], seed);
    } else {
      greet = pick([
        vocative + ', ' + hello + '. ' + selfIntro,
        vocative + '. ' + academy + '에서 아이들을 ' + verbWord + ' ' + title + '입니다.',
        selfIntro + ' ' + vocative + '께 짧은 편지를 드립니다.',
        vocative + ', ' + hello + '. 아이 이야기를 적어 보내는 ' + title + '입니다.',
        vocative + ', ' + hello + '. ' + academy + '에서 ' + kidObj + ' 가르치는 ' + title + '입니다.'
      ], seed);
    }
    var targetLines = {
      '학부모': compact ? '늘 함께해 주셔서 감사합니다.' : '늘 저희를 믿고 아이의 공부를 함께 고민해 주셔서 감사합니다.',
      '재원생': compact ? '늘 아이를 믿고 보내 주셔서 감사합니다.' : '지난 시간 동안 ' + kidObj + ' 믿고 함께해 주셔서 늘 감사한 마음입니다.',
      '신입생': compact ? '아이를 처음 보내 주신 마음, 잘 알고 있습니다.' : '아이를 처음 저희에게 보내 주신 어머님의 마음을 잘 알고 있습니다.',
      '퇴원생': compact ? '오랜만에 인사드립니다.' : '지난 시간 함께한 아이가 문득 생각나 이렇게 편지를 드립니다.',
      '학생 본인': compact ? '네가 어떻게 지내는지 늘 궁금했습니다.' : '네가 어떻게 지내는지 늘 궁금했는데, 오늘은 내가 먼저 이야기를 적어 본다.'
    };
    addPara('greet', [
      T(greet, 10, true),
      T(toStudent ? targetLines['학생 본인'] : (targetLines[target] || targetLines['재원생']), 9, compact ? 'soft' : true),
      compact ? null : T(toStudent
        ? pick(['오늘 네 이야기를 편지로 적어 본다.', '요즘 네가 어떻게 지내는지 적어 볼게.', '네 소식이 궁금해서 몇 자 적는다.'], seed + 1)
        : S.greetTail[(seed + 1) % S.greetTail.length], 8)
    ]);

    /* ---- 2. 철학과 시선 ---- */
    var mottoItems = [];
    if (toStudent) {
      mottoItems.push(T('우리 ' + academy + '은 ‘' + motto + '’라는 말을 늘 너희에게 합니다.', 10, true));
      mottoItems.push(T('나는 그 말을 마음에 두고 너를 대하고 있다.', 8));
      if (touch >= 60) mottoItems.push(T('한 사람을 소중히 여기는 마음이 무엇보다 먼저라고 믿습니다.', 7));
    } else if (roleKey === 'principal') {
      mottoItems.push(T(compact
        ? '‘' + motto + '’라는 마음으로 아이를 가르칩니다.'
        : '저희 ' + J.eun(academy) + ' ‘' + motto + '’라는 말을 아이들에게 늘 들려줍니다.', 10, true));
      mottoItems.push(T('성적보다 먼저 아이를 한 사람으로 보려는 마음, 그것이 저희가 아이를 대하는 방식입니다.', 7));
      mottoItems.push(T('아이들이 자라는 속도는 저마다 다릅니다. 저는 그 속도보다 방향을 함께 보려 합니다.', warmth >= 55 ? 8 : 6));
      if (warmth >= 55) mottoItems.push(T('그래서 성적표보다 아이의 눈빛을 먼저 봅니다.', warmth >= 65 ? 8 : 7));
      if (cool >= 60) mottoItems.push(T('아이의 현재 위치를 정확히 살피고, 다음 단계를 분명히 세우는 것을 중요하게 여깁니다.', 7));
    } else if (roleKey === 'pastor') {
      mottoItems.push(T(compact
        ? '‘' + motto + '’라는 마음으로 아이들을 만납니다.'
        : '저희 ' + (orgKey === 'church' ? '교회는' : academy + '은') + ' ‘' + motto + '’라는 말을 늘 마음에 두고 있습니다.', 10, true));
      mottoItems.push(T('아이 한 사람을 오래 바라보는 일이 신앙교육의 시작이라고 생각합니다.', 8));
      if (touch >= 55) mottoItems.push(T('말씀 한 구절이 아이의 하루를 바꾸는 것을 여러 번 보았습니다.', 7));
      if (warmth >= 60) mottoItems.push(T('아이의 마음이 자랄 때 믿음도 함께 자란다고 믿습니다.', 7));
    } else {
      mottoItems.push(T(compact
        ? '‘' + motto + '’라는 마음으로 아이를 가르칩니다.'
        : '저희 ' + J.eun(academy) + ' ‘' + motto + '’라는 말을 아이들에게 늘 들려줍니다.', 10, true));
      mottoItems.push(T('수업 시간마다 ' + kidObj + ' 마주하며 살펴보는 것이 있습니다.', 9));
      mottoItems.push(T('저는 그 말을 마음에 두고 ' + kidObj + ' 대하고 있습니다.', 7));
      if (warmth >= 55) mottoItems.push(T('한 시간 한 시간 아이의 표정과 말소리를 기억해 두려고 합니다.', warmth >= 65 ? 8 : 7));
      if (cool >= 60) mottoItems.push(T('수업에서 무엇이 막히는지, 어디서 힘이 붙는지를 매주 확인하고 있습니다.', 7));
    }
    addPara('motto', mottoItems);

    /* ---- 3. 에피소드 ---- */
    if (episode) {
      var ep = end(polishEpisode(episode));
      var epSeed = seed + 1;
      var leads = cool >= 70
        ? ['확인한 장면이 하나 있어 먼저 말씀드립니다.', '기억해 둔 장면이 하나 있습니다.']
        : [S.epLead, '요즘 자주 떠오르는 장면이 하나 있습니다.'];
      var reflects = touch >= 70
        ? TOUCH.slice(0, 3)
        : (cool >= 70
          ? ['그 장면에서 아이가 스스로 해낼 수 있는 힘을 확인했습니다.', '이런 순간이 쌓이면 아이의 태도는 분명히 달라집니다.']
          : ['그 모습을 떠올리면 지금도 마음이 따뜻해집니다.', '그날의 그 모습이 참 기특해서 오래 기억에 남았습니다.']);
      addPara('episode', [
        T(end(pick(leads, epSeed)), 10, true),
        T(ep, 10, true),
        T(end(pick(reflects, epSeed)), 9, true)
      ]);
    }

    /* ---- 4. 강점 · 긍정 변화 ---- */
    var positives = sents.filter(function (s) { return s.tag === 'pos' || s.tag === 'mixed'; });
    var negatives = sents.filter(function (s) { return s.tag === 'neg'; });
    var strategies = sents.filter(function (s) { return s.tag === 'strategy'; });
    var homes = sents.filter(function (s) { return s.tag === 'home'; });
    if (compact) {
      positives = positives.slice(0, 1);
      negatives = negatives.slice(-1);
      strategies = [];
      homes = [];
    }

    var hasPos = positives.length > 0;
    if (hasPos) {
      var posLead = pick(toStudent
        ? ['요즘 네가 참 달라지고 있어.', '네 좋은 점부터 말해 볼게.', '요즘 네 모습이 참 좋아.']
        : (roleKey === 'pastor'
          ? ['요즘 아이의 신앙이 자라는 모습이 보입니다.', '아이의 좋은 변화부터 말씀드리고 싶습니다.', '요즘 아이에게서 참 반가운 변화가 있습니다.']
          : S.posLead), seed + 2);
      var posItems = compact ? [] : [T(end(posLead), 9, true)];
      positives.forEach(function (s, i) {
        var pr = compact ? (i === 0 ? 9 : 7) : (s.tag === 'pos' ? 9 : 8);
        var item = T(s.t, pr, 'content');
        item.pos = true;
        posItems.push(item);
      });
      if (lovely >= 60) {
        posItems.push(T(toStudent ? '이 부분은 내가 옆에서 지켜보면서 참 기특했어.' : '이 부분은 제가 옆에서 지켜보면서 참 기특하게 느꼈습니다.', lovely >= 70 ? 8 : 7));
      }
      if (touch >= 70) {
        posItems.push(T(pick(TOUCH, seed + 3), 8));
      }
      if (sub && !compact) posItems.push(T(end(subjectLine(sub, orgKey)), 6));
      addPara('strength', posItems);
    }

    /* ---- 4-1. 인용문 ---- */
    if (kidQuote) {
      var qLine;
      var when = org.phrase.when || '수업 중';
      if (toStudent) {
        qLine = end('네가 “' + kidQuote + '”라고 말해 준 것, 나는 아직도 기억합니다.');
      } else if (cool >= 65) {
        qLine = end(when + ' ' + J.i(name || '아이') + ' “' + kidQuote + '”라고 말했고, 아이 스스로 변화를 느끼고 있다는 점이 의미 있다고 생각합니다.');
      } else if (touch >= 65) {
        qLine = end(when + ' ' + J.i(name || '아이') + ' “' + kidQuote + '”라고 말해 주었습니다. 그 말을 듣고 저도 한참 마음이 따뜻해졌습니다.');
      } else {
        qLine = end(when + ' ' + J.i(name || '아이') + ' “' + kidQuote + '”라고 환하게 말해 주어 저도 참 뿌듯했습니다.');
      }
      addPara('quote', [
        T(qLine, 10, true),
        T(end('아이가 자기 입으로 그렇게 말할 수 있다는 것, 그것이 가장 반가운 변화입니다.'), 7)
      ]);
    }

    /* ---- 5. 보완점 · 다음 계획 ---- */
    if (negatives.length || strategies.length) {
      var conLead = pick(toStudent
        ? ['다만 함께 챙기면 좋을 부분이 있어.', '조금만 더 신경 쓰면 좋을 부분도 있어.']
        : S.conLead, seed + 3);
      var conItems = [];
      if (!hasPos && !compact) conItems.push(T(end('아이의 지금 상태를 있는 그대로 말씀드리겠습니다.'), 9, 'soft'));
      else if (hasPos && !compact) conItems.push(T(end(conLead), 8, true));
      negatives.forEach(function (s) { conItems.push(T(s.t, 10, 'content')); });
      strategies.forEach(function (s) { conItems.push(T(s.t, 7, 'content')); });
      if (cool >= 60) {
        conItems.push(T(end('지금 필요한 것은 막연한 격려보다 구체적인 계획이라고 생각합니다.'), cool >= 70 ? 8 : 7));
        if (sub) conItems.push(T(end('앞으로 ' + sub + ' ' + (org.phrase.class || '수업') + '에서는 개념 확인, 매일 정해진 양, 틀린 문제 다시 풀기 — 이 세 가지를 중심으로 진행하겠습니다.'), 6));
      }
      addPara('concern', conItems);
    } else if (!compact) {
      addPara('concern', [T(end('지금은 특별히 걱정되는 부분 없이 아이가 잘 가고 있습니다.'), 8)]);
    }

    /* ---- 6. 가정과 함께 ---- */
    var homeItems = [];
    if (!toStudent) {
      if (homes.length) {
        homes.forEach(function (s) { homeItems.push(T(s.t, 9, 'content')); });
        homeItems.push(T(end(roleKey === 'pastor' ? '가정에서도 함께 기도해 주시면 큰 힘이 되겠습니다.' : '저도 ' + (orgKey === 'church' ? '교회에서' : '학원에서') + ' 계속 살피겠습니다.'), 7, true));
      } else {
        homeItems.push(T(end(roleKey === 'pastor'
          ? '가정에서 함께 기도해 주시면 아이의 마음이 훨씬 따뜻하게 자랄 것입니다.'
          : S.homeLead[(seed + 1) % S.homeLead.length]), 9, true));
      }
      if (warmth >= 70 && !homes.length) {
        homeItems.push(T(end('집에서 오늘 하루 어땠는지 물어봐 주시는 것만으로도 아이에게는 큰 힘이 됩니다.'), 6));
      }
    } else if (warmth >= 50) {
      homeItems.push(T(end('집에서 힘들었던 일이 있으면 언제든 나에게 말해도 괜찮아.'), 8));
    }
    addPara('home', homeItems);

    /* ---- 7. 맺음 ---- */
    var closeItems = [];
    if (toStudent) {
      closeItems.push(T(pick([
        '오늘은 여기까지 쓸게. 늘 네 편이야.',
        '네 이야기를 들려줘서 고마워. 다음에 또 들려줘.',
        '힘들 때는 언제든 나를 찾아와도 괜찮아.'
      ], seed + 2), 10, true));
      closeItems.push(T('네가 어떻게 자라는지 나는 계속 지켜볼게.', 8));
      addPara('close', closeItems);
    } else {
    if (touch >= 65) closeItems.push(T(pick(TOUCH, seed + 2), 9, touch >= 80 ? true : 'soft'));
    if (warmth >= 70) closeItems.push(T(end('아이 안에 있는 힘은 오래 갑니다. 저는 그 힘을 믿습니다.'), 8));
    if (lovely >= 60 && !toStudent) closeItems.push(T(end('어머님, 이 아이 참 사랑스럽게 자라고 있습니다.'), lovely >= 75 ? 8 : 7));
    if (target === '퇴원생') closeItems.push(T(end('언제든 아이 이야기를 들려주세요. 저는 늘 여기 있겠습니다.'), 8));
    var closerLine = S.closer[(seed + 1) % S.closer.length];
    closeItems.push(T(closerLine, 10, 'soft'));
    if (!/궁금|연락|물어보/.test(closerLine)) {
      closeItems.push(T(compact ? '궁금한 점은 언제든 편하게 연락 주세요.' : '궁금한 점이 있으시면 언제든 편하게 연락 주세요.', 9, true));
    }
    if (endingKey === 'simnida') closeItems.push(T('어머님, 늘 건강하시고 평안하시길 바랍니다.', 8, true));
    if (cool >= 65) closeItems.push(T(end('다음 상담 때 지금까지의 진행 상황과 다음 단계를 함께 정리해 말씀드리겠습니다.'), 7));
    addPara('close', closeItems);
    }

    /* ---- 8. 채움 문장 ---- */
    var pool = [];
    if (cool >= 65) pool = pool.concat([
      '현재 상태를 정확히 아는 것에서 모든 계획이 시작됩니다.',
      '원인을 분명히 하고, 우선순위를 정해 매주 확인하겠습니다.',
      '성적은 결과일 뿐이고, 저는 그 결과를 만드는 과정을 관리합니다.'
    ]);
    if (warmth >= 50) pool = pool.concat(S.fillers);
    if (touch >= 75) pool = pool.concat(TOUCH);
    var seenFill = {};
    pool = pool.filter(function (t) {
      if (seenFill[t]) return false;
      seenFill[t] = 1;
      return true;
    });
    var order = ['close', 'strength', 'motto', 'concern', 'home'];
    pool.forEach(function (t, i) {
      var pid = order[(i + variant) % order.length];
      var para = paras.filter(function (p) { return p.id === pid; })[0];
      if (!para) para = paras[paras.length - 1];
      para.items.push(T(end(t), 5 - Math.min(4, Math.floor(i / 3))));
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
      return addrLine + '\n\n' + renderBody(set) + '\n\n' + signature;
    }
    function lenOf(text) { return text.replace(/\n/g, '').length; }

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
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) > targetLength * 1.05) {
      if (!dropOne(function (x) { return !x.mand; })) break;
    }
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) > targetLength * 1.12) {
      if (!dropOne(function (x) { return x.mand === 'soft'; })) break;
    }
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) > targetLength * 1.15) {
      var contentCount = all.filter(function (x) { return set.has(x) && x.mand === 'content'; }).length;
      var posLeft = all.filter(function (x) { return set.has(x) && x.pos; }).length;
      var floorCount = lenOf(renderFull(set)) > targetLength * 1.25 ? 1 : 2;
      if (contentCount <= floorCount || posLeft <= 1) break;
      if (!dropOne(function (x) { return x.mand === 'content'; })) break;
    }
    guard = 0;
    while (guard++ < 300 && lenOf(renderFull(set)) < targetLength * 0.9) {
      var more = all.filter(function (x) { return !set.has(x); })
        .sort(function (a, b) { return (b.prio - a.prio) || (all.indexOf(a) - all.indexOf(b)); });
      if (!more.length) break;
      set.add(more[0]);
    }

    var homePara = paras.filter(function (p) { return p.id === 'home'; })[0];
    if (homePara && !toStudent) {
      var keptHome = homePara.items.some(function (x) { return set.has(x) && x.mand === 'content'; });
      var hasGenericHome = homePara.items.some(function (x) { return /가정에서|집에서|가족과/.test(x.t); });
      if (!keptHome && !hasGenericHome) {
        homePara.items = homePara.items.filter(function (x) { return x.mand !== 'content'; });
        var gLine = T(end(S.homeLead[(seed + 2) % S.homeLead.length]), 6, true);
        homePara.items.unshift(gLine);
        set.add(gLine);
        guard = 0;
        while (guard++ < 60 && lenOf(renderFull(set)) > targetLength * 1.18) {
          if (!dropOne(function (x) { return !x.mand; })) break;
        }
      }
    }

    var body = renderBody(set);

    /* ---- 필수 단어 ---- */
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
      var con = paras.filter(function (p2) { return p2.id === 'concern'; })[0];
      if (con) {
        con.items = con.items.concat(para.items);
        para.items.forEach(function (x) { set.add(x); });
        return;
      }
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
        items: missing.map(function (kw, i) { return T(end(kwLine(kw, i)), 9, true); })
      });
    }
    if (restored.length) {
      guard = 0;
      while (guard++ < 400 && lenOf(renderFull(set)) > targetLength * 1.15) {
        if (!dropOne(function (x) { return x.mand !== 'content' && x.mand !== true; })) break;
      }
    }
    body = renderBody(set);
    var stillMissing = keywords.filter(function (k) { return body.indexOf(k) < 0; });
    if (stillMissing.length) {
      placeBeforeClosing({
        id: 'keywords2',
        items: stillMissing.map(function (kw, i) { return T(end(kwLine(kw, i)), 9, true); })
      });
      body = renderBody(set);
    }

    var text = addrLine + '\n\n' + body + '\n\n' + signature;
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
        touch: touch,
        cool: cool,
        academy: academy,
        motto: motto,
        org: orgKey,
        role: roleKey,
        roleLabel: title,
        style: styleKey,
        ending: endingKey,
        styleLabel: S.label,
        endingLabel: ENDINGS[endingKey].label,
        episode: !!episode,
        engine: 'basic',
        variant: variant
      },
      keywords: keywords,
      includedKeywords: includedKeywords,
      missingKeywords: keywords.filter(function (k) { return includedKeywords.indexOf(k) < 0; })
    };
  }

  /* --------------------------------------------------------------
     AI가 써 준 글 정리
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
    var name = trim(opt.name);
    var academy = trim(opt.academy) || 'CLS에듀케이션';
    var motto = trim(opt.motto) || defaultMotto(opt.org);
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var roleKey = opt.roleKey || 'principal';
    var title = roleTitle(roleKey, opt.roleLabel, sub, opt.org);
    var target = opt.target || '재원생';
    var targetLength = Number(opt.length) || 500;
    var keywords = (opt.keywords || []).map(function (k) { return trim(k); }).filter(Boolean);
    var included = keywords.filter(function (k) { return text.indexOf(k) >= 0; });
    var toStudent = target === '학생 본인';

    var first = text.split('\n')[0].trim();
    var expected = toStudent ? (name ? J.ege(name) : '우리 아이에게') : (name ? name + ' 어머님께' : '어머님께');
    if (!/께$/.test(first) && !/에게$/.test(first)) {
      text = expected + '\n\n' + text;
    }
    var lastLine = text.split('\n').filter(function (l) { return l.trim(); }).pop() || '';
    if (lastLine.indexOf('드림') < 0 && lastLine.indexOf('올림') < 0) {
      text = text + '\n\n' + (trim(opt.signature) || defaultSignature({
        academy: academy, roleKey: roleKey, roleLabel: opt.roleLabel, subject: opt.subject, subjectCustom: opt.subjectCustom, org: opt.org
      }));
    }
    var lines = text.split('\n');
    lines.shift();
    var bodyLines = lines.join('\n').replace(/^\n+/, '').trim().split('\n');
    while (bodyLines.length && !bodyLines[bodyLines.length - 1].trim()) bodyLines.pop();
    var sig = bodyLines.length ? bodyLines[bodyLines.length - 1].trim() : '';
    if (sig.indexOf('드림') >= 0 || sig.indexOf('올림') >= 0) bodyLines.pop();
    var body = bodyLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();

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
        touch: clamp(opt.touch == null ? 60 : opt.touch, 10, 100),
        cool: clamp(opt.cool == null ? 40 : opt.cool, 10, 100),
        academy: academy,
        motto: motto,
        org: opt.org || 'academy',
        role: roleKey,
        roleLabel: title,
        style: opt.style || 'formal',
        ending: opt.ending || 'seumnida',
        styleLabel: (STYLES[opt.style] || STYLES.formal).label,
        endingLabel: (ENDINGS[opt.ending] || ENDINGS.seumnida).label,
        episode: !!trim(opt.episode),
        engine: 'ai',
        variant: opt.variant || 0
      },
      keywords: keywords,
      includedKeywords: included,
      missingKeywords: keywords.filter(function (k) { return included.indexOf(k) < 0; })
    };
  }

  function previewVoice(styleKey, endingKey, name) {
    var S = STYLES[styleKey] || STYLES.formal;
    var hello = endingKey === 'simnida' ? '안녕하십니까' : (endingKey === 'banmal' ? '안녕' : '안녕하세요');
    var voc = (name || '하윤') + ' 어머님';
    var s = hello + ', ' + voc + '. ' + S.greetTail[0] + ' ' + S.posLead[0];
    return applyEnding(s, endingKey || 'seumnida', endingKey === 'simnida');
  }

  function charCount(text) {
    return String(text || '').replace(/\n/g, '').length;
  }

  global.LetterEngine = {
    SAMPLES: SAMPLES,
    ORGS: ORGS,
    ROLE_LABELS: ROLE_LABELS,
    STYLES: STYLES,
    ENDINGS: ENDINGS,
    compose: compose,
    fromText: fromText,
    parse: parse,
    detectName: detectName,
    charCount: charCount,
    previewVoice: previewVoice,
    subjectText: subjectText,
    roleTitle: roleTitle,
    roleLabel: roleLabel,
    defaultSignature: defaultSignature,
    defaultMotto: defaultMotto
  };
})(window);
