/* 오늘편지 v4 — 샘플(편지 예시) 기반 편지 엔진
   - 편지 예시(샘플)의 인사·흐름·어조·맺음말을 그대로 본떠서,
     선생님이 적은 짧은 메모와 아이의 한마디를 그 안에 자연스럽게 녹여 씁니다.
   - 브라우저 안에서만 동작합니다. (API 키 필요 없음)
   - AI(Gemini)로 쓸 때는 app.js가 선택한 샘플을 예시 원문으로 함께 보냅니다. */
(function (global) {
  'use strict';

  var WRITER_NAME = '최금란';

  /* --------------------------------------------------------------
     기본 정보
  -------------------------------------------------------------- */
  var ORGS = {
    academy: {
      key: 'academy', label: '교과학원', subjectWord: '과목',
      subjects: ['국어', '영어', '수학', '과학', '논술'],
      defaultMotto: '최고의 가치는 사람입니다',
      defaultRole: 'principal',
      when: '수업 중', place: '학원'
    },
    arts: {
      key: 'arts', label: '예체능', subjectWord: '과목',
      subjects: ['미술', '음악', '태권도', '수영', '댄스'],
      defaultMotto: '아이의 빛을 믿습니다',
      defaultRole: 'principal',
      when: '수업 중', place: '학원'
    },
    church: {
      key: 'church', label: '교회·신앙공동체', subjectWord: '부서',
      subjects: ['주일학교', '청년부', '찬양팀', '성경공부', '기도'],
      defaultMotto: '한 사람을 사랑하는 마음으로',
      defaultRole: 'pastor',
      when: '예배 시간에', place: '교회'
    },
    custom: {
      key: 'custom', label: '기타', subjectWord: '분야',
      subjects: [],
      defaultMotto: '', defaultRole: 'teacher',
      when: '수업 중', place: '기관'
    }
  };

  var ROLES = {
    principal: { label: '원장', hint: '기관 전체를 보는 시선으로, 아이의 성장 흐름과 철학을 큰 흐름에서 짚습니다.' },
    teacher: { label: '담임강사', hint: '수업 현장에서 매일 지켜본 변화와 학습 태도를 생생하게 전합니다.' },
    pastor: { label: '전도사·교사', hint: '말씀과 기도로 아이를 만나는 시선으로, 신앙의 성장을 함께 짚습니다.' },
    custom: { label: '직접 입력', hint: '적어 주신 이름 그대로 서명하고, 그 역할의 시선으로 씁니다.' }
  };

  var STYLES = {
    formal: { key: 'formal', label: '점잖은 문어체', hint: '차분하고 격식 있는 문어체. 편지지에 적는 글처럼 씁니다.' },
    guide: { key: 'guide', label: '상냥한 안내체', hint: '안내하듯 상냥하게, 부모님이 읽기 편한 말투로 씁니다.' },
    casual: { key: 'casual', label: '편안한 구어체', hint: '가까운 사이처럼 편안하게, 이야기하듯 씁니다.' }
  };

  var DEFAULT_MEMO = '요즘 수업에 잘 참여하고 있고, 어려운 문제도 포기하지 않고 끝까지 풀어 냅니다.';

  /* --------------------------------------------------------------
     한글 도우미 (조사·받침)
  -------------------------------------------------------------- */
  function lastChar(s) { return String(s || '').slice(-1); }
  function codeOf(ch) { return ch ? ch.charCodeAt(0) : 0; }
  function isHangul(ch) { var c = codeOf(ch); return c >= 0xac00 && c <= 0xd7a3; }
  function jong(ch) { if (!isHangul(ch)) return -1; return (codeOf(ch) - 0xac00) % 28; }
  function vowel(ch) { if (!isHangul(ch)) return -1; return Math.floor(((codeOf(ch) - 0xac00) % 588) / 28); }
  function hasBatchim(w) { var j = jong(lastChar(w)); return j > 0; }
  function withB(w, a, b) { return w + (hasBatchim(w) ? a : b); }

  var J = {
    eun: function (w) { return withB(w, '은', '는'); },
    i: function (w) { return withB(w, '이', '가'); },
    eul: function (w) { return withB(w, '을', '를'); },
    wa: function (w) { return withB(w, '과', '와'); },
    a: function (w) { return withB(w, '아', '야'); },
    ege: function (w) { return w + '에게'; },
    egeGge: function (w) { return w + '께'; }
  };

  function trim(s) { return String(s == null ? '' : s).trim(); }
  function clean(s) { return trim(s).replace(/\s+/g, ' '); }

  function charCount(text) { return String(text || '').replace(/\n/g, '').length; }

  function subjectText(sub, custom) {
    if (!sub) return '';
    if (sub === '기타과목' || sub === '기타') return trim(custom) || '기타';
    return sub;
  }

  function roleTitle(roleKey, roleLabelText, sub) {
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

  function defaultMotto(orgKey) {
    var o = ORGS[orgKey] || ORGS.academy;
    return o.defaultMotto || '아이 한 사람을 소중히 여깁니다';
  }

  function defaultSignature(opt) {
    opt = opt || {};
    var academy = trim(opt.academy) || 'CLS에듀케이션';
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var title = roleTitle(opt.roleKey || 'principal', opt.roleLabel, sub);
    return academy + ' ' + title + ' 드림';
  }

  /* --------------------------------------------------------------
     메모 다듬기 — 선생님이 적은 딱딱한 메모를 편지 말투로
     (1) ~다 / ~함 / ~음 / ~요 → 점잖은 문어체(~습니다)
     (2) 문어체 → 상냥한 말투(~해요)
     규칙에 없는 낱말은 그대로 두어 문장이 깨지지 않게 합니다.
  -------------------------------------------------------------- */

  /* 점잖은 문어체(~습니다) → 상냥한 말투(~해요). 자주 틀리는 불규칙 동사는 표로 처리합니다. */
  // 습니다/ㅂ니다형 불규칙: 어간 → ~해요
  var STEM_HAEYO_MAP = {
    '들': '들어요', '듣': '들어요', '싣': '실어요', '깨닫': '깨달아요',
    '모르': '몰라요', '모릅': '몰라요', '부르': '불러요', '부릅': '불러요',
    '누르': '눌러요', '누릅': '눌러요', '흐르': '흘러요', '흐릅': '흘러요',
    '이르': '일러요', '이릅': '일러요', '다릅': '달라요', '서두르': '서둘러요', '기르': '길러요',
    '바쁘': '바빠요', '바쁩': '바빠요', '예쁘': '예뻐요', '예쁩': '예뻐요',
    '기쁩': '기뻐요', '슬픕': '슬퍼요', '아픕': '아파요', '크': '커요', '큽': '커요',
    '낫': '나아요', '붓': '부어요', '푸르': '푸르러요', '치르': '치러요',
    '어렵': '어려워요', '쉽': '쉬워요', '가깝': '가까워요', '무겁': '무거워요', '가볍': '가벼워요',
    '돕': '도와요', '곱': '고와요', '덥': '더워요', '춥': '추워요'
  };
  // ~해요 → 점잖은 문어체 (불규칙)
  var HAEYO_TO_FORMAL_MAP = {
    '들어': '듣습니다', '실어': '싣습니다', '깨달아': '깨닫습니다',
    '몰라': '모릅니다', '불러': '부릅니다', '눌러': '누릅니다', '흘러': '흐릅니다', '일러': '이릅니다',
    '달라': '다릅니다', '바빠': '바쁩니다', '예뻐': '예쁩니다', '기뻐': '기쁩니다',
    '슬퍼': '슬픕니다', '아파': '아픕니다', '커': '큽니다', '나아': '낫습니다', '부어': '붓습니다',
    '어려워': '어렵습니다', '쉬워': '쉽습니다', '가까워': '가깝습니다', '무거워': '무겁습니다',
    '가벼워': '가볍습니다', '도와': '돕습니다', '고와': '곱습니다', '더워': '덥습니다', '추워': '춥습니다',
    '어울려': '어울립니다', '흐려': '흐립니다', '늘어': '늘어납니다'
  };

  var VOWEL_A = [0, 2, 8, 9, 10, 11, 12]; // ㅏ ㅑ ㅗ ㅛ ㅘ ㅙ ㅚ

  function dropFinal(stem) {
    var last = lastChar(stem);
    if (!isHangul(last)) return stem;
    var j = jong(last);
    return stem.slice(0, -1) + String.fromCharCode(codeOf(last) - j);
  }

  function swapVowel(ch, newV) {
    var c = codeOf(ch) - 0xac00;
    var j = c % 28;
    var initial = Math.floor(c / 588);
    return String.fromCharCode(0xac00 + initial * 588 + newV * 28 + (j === 0 ? 0 : 0));
  }

  /* '~어요'를 앞말에 자연스럽게 붙인다 (좋+아요, 어울리+어요→어울려요) */
  function attachEo(stem) {
    if (!stem) return '';
    var last = lastChar(stem);
    if (!isHangul(last)) return stem + '어요';
    var j = jong(last), v = vowel(last);
    if (/하$/.test(stem)) return stem.slice(0, -1) + '해요';
    if (last === '해') return stem + '요';
    if (j === 20) return stem + '어요';                    // 했·갔·왔
    if (j > 0) return stem + (VOWEL_A.indexOf(v) >= 0 ? '아요' : '어요');
    // 받침이 없는 어간: 모음을 합칩니다
    if (v === 8) return stem.slice(0, -1) + swapVowel(last, 9) + '요';   // 오 → 와
    if (v === 13) return stem.slice(0, -1) + swapVowel(last, 14) + '요'; // 우 → 워
    if (v === 18) return stem.slice(0, -1) + swapVowel(last, 4) + '요';  // 으 → 어 (쓰→써)
    if (v === 20) return stem.slice(0, -1) + swapVowel(last, 6) + '요';  // 이 → 여 (지→져)
    if (v === 0 || v === 4 || v === 2 || v === 6) return stem + '요';     // 가 → 가요, 서 → 서요
    return stem + '어요';
  }

  function dictEnd(s, dict) {
    var keys = Object.keys(dict);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k && s.length >= k.length && s.slice(-k.length) === k) {
        return s.slice(0, s.length - k.length) + dict[k];
      }
    }
    return null;
  }

  function stemToHaeyo(stem) {
    if (!stem) return '';
    var d = dictEnd(stem, STEM_HAEYO_MAP);
    if (d) return d;
    var last = lastChar(stem);
    if (isHangul(last) && jong(last) === 17) return attachEo(dropFinal(stem)); // ㅂ 불규칙
    return attachEo(stem);
  }

  /* 점잖은 문어체 한 문장 → 상냥한 말투 한 문장 */
  function formalToHaeyo(core) {
    if (!core) return core;
    var m;
    if ((m = core.match(/^(.*)보입니다$/))) return m[1] + '보여요';
    if ((m = core.match(/^(.*)아닙니다$/))) return m[1] + '아니에요';
    if ((m = core.match(/^(.*)입니다$/))) {
      var b = m[1];
      return b + (hasBatchim(lastChar(b)) ? '이에요' : '예요');
    }
    var STR = [
      [/하십니다$/, '하세요'], [/되십니다$/, '되세요'], [/있으십니다$/, '있으세요'], [/없으십니다$/, '없으세요'],
      [/됩니다$/, '돼요'], [/씁니다$/, '써요'], [/봅니다$/, '봐요'], [/드립니다$/, '드려요'],
      [/지냅니다$/, '지내요'], [/갑니다$/, '가요'], [/옵니다$/, '와요'], [/줍니다$/, '줘요'],
      [/있습니다$/, '있어요'], [/없습니다$/, '없어요'], [/겠습니다$/, '겠어요'], [/합니다$/, '해요']
    ];
    for (var i = 0; i < STR.length; i++) {
      if (STR[i][0].test(core)) return core.replace(STR[i][0], STR[i][1]);
    }
    if (/습니다$/.test(core)) return stemToHaeyo(core.slice(0, -3));
    if (/니다$/.test(core)) {                             // 모릅니다·어울립니다
      var body = core.slice(0, -2);
      var d = dictEnd(body, STEM_HAEYO_MAP);
      if (d) return d;
      if (isHangul(lastChar(body)) && jong(lastChar(body)) === 17) return attachEo(dropFinal(body));
      return core;
    }
    return core;
  }

  /* 상냥한 말투 한 문장 → 점잖은 문어체 한 문장 */
  function haeyoToFormal(core) {
    if (!core) return core;
    var m;
    if ((m = core.match(/^(.*)아니에요$/))) return m[1] + '아닙니다';
    if ((m = core.match(/^(.*)이에요$/))) return m[1] + '입니다';
    if ((m = core.match(/^(.*)예요$/))) return m[1] + '입니다';
    if ((m = core.match(/^(.*)해요$/))) return m[1] + '합니다';
    if ((m = core.match(/^(.*)돼요$/))) return m[1] + '됩니다';
    if ((m = core.match(/^(.*)줘요$/))) return m[1] + '줍니다';
    if ((m = core.match(/^(.*)봐요$/))) return m[1] + '봅니다';
    if ((m = core.match(/^(.*)있어요$/))) return m[1] + '있습니다';
    if ((m = core.match(/^(.*)없어요$/))) return m[1] + '없습니다';
    if ((m = core.match(/^(.*)겠어요$/))) return m[1] + '겠습니다';
    if (/네요$/.test(core)) return core.slice(0, -2) + '습니다';
    if (/지요$/.test(core)) return core.slice(0, -2) + '습니다';
    if (/죠$/.test(core)) return core.slice(0, -1) + '습니다';
    if (/요$/.test(core)) {
      var bodyWhole = core.slice(0, -1);
      var dw = dictEnd(bodyWhole, HAEYO_TO_FORMAL_MAP);
      if (dw) return dw;
      var m2 = core.match(/^(.*)[아어]요$/);
      if (m2) {
        var body = core.slice(0, -2);
        if (/하$/.test(body)) return body.slice(0, -1) + '합니다';
        if (/으$/.test(body)) return body.slice(0, -1) + '습니다';
        return body + '습니다';
      }
      if (/와요$/.test(core)) return core.slice(0, -2) + '옵니다';
      if (/가요$/.test(core)) return core.slice(0, -2) + '갑니다';
      if (/워요$/.test(core)) return core.slice(0, -1).replace(/워$/, '우') + '습니다';
    }
    return core;
  }

  function toFormalCore(core, idx) {
    var s = core.replace(/[~〜\s]+$/, '');
    if (!s) return s;
    if (/(습니다|입니다|합니다|됩니다|십니다)$/.test(s)) return s;
    if (/[^아]니다$/.test(s)) return s;
    if (/[요]$/.test(s)) {
      // ~했어요체 / ~해요체
      var f = haeyoToFormal(s);
      if (f !== s) return f;
      // 그 밖의 ~요체는 '~습니다'로
      var stem0 = s.slice(0, -1);
      if (/해$/.test(stem0)) return stem0.slice(0, -1) + '합니다';
      return stem0 + '습니다';
    }
    if (/다$/.test(s)) {
      if (/아니다$/.test(s)) return s.slice(0, -3) + '아닙니다';
      if (/이다$/.test(s)) return s.slice(0, -2) + '입니다';
      return s.slice(0, -1) + '습니다';
    }
    var last = lastChar(s);
    if (isHangul(last) && jong(last) === 16) { // ㅁ
      if (last === '음') {
        var before = s.slice(0, -1);
        if (before === '아니') return '아닙니다';
        return before + '습니다';
      }
      if (last === '임') return s.slice(0, -1) + '입니다';
      var c = codeOf(last) - 0xac00;
      var conv = String.fromCharCode(0xac00 + c - 16 + 17); // ㅁ → ㅂ
      return s.slice(0, -1) + conv + '니다';
    }
    // 메모에 흔한 명사형 지시(준비·지참·등원 등)를 문장으로
    if (/(준비|지참|제출|확인|등원|참석|숙지|완료|체크)$/.test(s)) {
      return s + ((idx % 2) ? ' 부탁드립니다' : '해 주시면 됩니다');
    }
    if (/예정$/.test(s)) return s + '입니다';
    if (/필요$/.test(s)) return s + '합니다';
    return s;
  }

  /* 메모에 흔한 딱딱한 말을 편지 말투로 (뜻은 바꾸지 않음) */
  function softenWords(t) {
    return t
      .replace(/여타\s*다른/g, '다른')
      .replace(/여타/g, '다른')
      .replace(/다소/g, '조금')
      .replace(/매우/g, '참')
      .replace(/아울러/g, '그리고')
      .replace(/본\s*학생/g, '아이')
      .replace(/해당\s*학생/g, '아이')
      .replace(/상기/g, '위의')
      .replace(/학생회|학생증|학생수/g, function (m) { return m.replace('학생', '아이'); })
      .replace(/학생/g, '아이')
      .replace(/아이아이/g, '아이')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitMemo(text) {
    var out = [];
    String(text || '').replace(/\r/g, '').split(/\n+/).forEach(function (line) {
      var t = line.trim();
      if (!t) return;
      var parts = t.match(/[^.!?。]+[.!?。]*/g) || [];
      parts.forEach(function (p) {
        var s = p.trim().replace(/。$/, '.');
        if (!s) return;
        // 문장 부호만 있는 조각은 버린다
        if (/^[.!?,]+$/.test(s)) return;
        out.push(s);
      });
    });
    return out;
  }

  /* 메모 → 고른 문체의 편지 문장 */
  function memoText(text, styleKey) {
    var sents = splitMemo(text);
    if (!sents.length) return '';
    var formal = sents.map(function (s, i) {
      var core = s.replace(/[.!?]+$/, '');
      return toFormalCore(softenWords(core), i) + '.';
    });
    if (!styleKey || styleKey === 'formal') return formal.join(' ');
    return formal.map(function (s) {
      var core = s.replace(/[.!?]+$/, '');
      return formalToHaeyo(core) + '.';
    }).join(' ');
  }

  function detectName(text) {
    var lines = String(text || '').split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines.length > 1 && /^[가-힣]{2,4}$/.test(lines[0])) return lines[0];
    var m = String(text || '').match(/([가-힣]{2,4})\s*(?:학생|어머님|엄마|군|양)/);
    if (m) return m[1];
    return '';
  }

  /* --------------------------------------------------------------
     편지 예시(샘플) 라이브러리
     - 추천 샘플 5종. 문체별로 인사·문단·맺음말을 따로 적어 두었습니다.
     - {{...}} 자리에 이름·기관·철학·메모·한마디·필수 단어가 들어갑니다.
     - paras.prio: 9 이상은 꼭 들어가는 문단, 그 아래는 글자수에 맞춰 더하거나 뺍니다.
     - minWarm: 상냥·친절 값이 이 이상일 때, minTouch: 감동 값이 이 이상일 때 들어갑니다.
  -------------------------------------------------------------- */

  var SAMPLES = [
    {
      id: 'principal-warm',
      title: '원장님의 따뜻한 격려',
      cat: '원장·격려',
      desc: '‘사람이 먼저’라는 철학을 담아 아이의 성장을 큰 시선으로 격려합니다.',
      org: 'academy',
      role: 'principal',
      target: '재원생',
      demoName: '하윤',
      demoSubject: '영어',
      demoMemo: '늦은 시간까지 남아 공부했고, 어려워하던 서술형 문제도 조금씩 풀어내고 있음',
      demoQuote: '선생님, 오늘 영어가 쏙쏙 이해돼요!',
      tpl: {
        formal: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 오늘은 {{name}}의 요즘 모습을, 제 눈에 비친 그대로 몇 자 적어 보내 드립니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. 늘 아이를 믿고 맡겨 주시는 마음에 감사드리며, 오늘은 {{name}} 이야기를 글로 전해 드리려 합니다.'
          ],
          paras: [
            { need: 'philo', prio: 10, t: '저희는 아이를 가르칠 때 ‘{{motto}}’라는 말을 먼저 떠올립니다. 성적표에 적히는 숫자보다 그 숫자를 만들어 내는 아이의 마음과 태도를 먼저 보려 합니다. 그 마음이 자라면 실력은 조금 늦더라도 반드시 따라옵니다.' },
            { need: 'memo', prio: 10, t: '그런 마음으로 {{nameEul}} 지켜보면, 요즘 참 대견한 장면이 있습니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 주었습니다. 그 말을 들은 자리에서 저도 모르게 웃음이 났습니다. 아이가 스스로 알아차린 즐거움은 오래 갑니다.' },
            { prio: 8, minTouch: 55, t: '수업이 끝난 뒤에도 그 표정이 마음에 남아 오늘은 이렇게 글을 씁니다. 아이가 잘 자라는 모습을 옆에서 지켜보는 일은 저에게도 기쁨입니다.' },
            { prio: 7, minWarm: 55, t: '가정에서 오늘 하루 어땠는지 한 번만 물어봐 주세요. 아이는 자기 이야기를 들어주는 어른 앞에서 조금씩 달라집니다.' },
            { prio: 6, minTouch: 70, t: '어머님, 아이를 키우는 일은 눈에 보이는 성과보다 보이지 않는 시간이 더 많은 일인 것 같습니다. 그 시간을 견디고 계신 어머님께 오늘은 이 말을 꼭 전하고 싶습니다. 지금도 충분히 잘하고 계십니다.' },
            { prio: 5, t: '앞으로도 {{name}}의 작은 변화를 놓치지 않고 살피겠습니다. 궁금하신 점은 언제든 편하게 연락 주십시오.' }
          ],
          close: [
            '다음에 또 아이 이야기로 인사드리겠습니다. 늘 아이 편에 서 있겠습니다.\n\n{{sig}}',
            '긴 글 읽어 주셔서 감사합니다. 늘 아이 편에 서 있겠습니다.\n\n{{sig}}'
          ]
        },
        guide: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 오늘은 {{name}}의 요즘 모습을 편하게 알려 드리려고 해요.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. 아이를 믿고 맡겨 주셔서 늘 감사드려요. 오늘은 {{name}} 이야기를 조금 전해 드릴게요.'
          ],
          paras: [
            { need: 'philo', prio: 10, t: '저희는 아이를 가르칠 때 ‘{{motto}}’라는 말을 먼저 떠올려요. 성적표에 적히는 숫자보다 그 숫자를 만들어 내는 아이의 마음과 태도를 먼저 보려고 해요. 그 마음이 자라면 실력은 조금 늦더라도 꼭 따라온답니다.' },
            { need: 'memo', prio: 10, t: '그런 마음으로 {{nameEul}} 지켜보면 요즘 참 대견한 순간이 있어요. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 주었어요. 그 말을 들은 자리에서 저도 모르게 웃음이 났어요. 아이가 스스로 알아차린 즐거움은 오래 남아요.' },
            { prio: 8, minTouch: 55, t: '수업이 끝난 뒤에도 그 표정이 마음에 남아 이렇게 글을 써요. 아이가 잘 자라는 모습을 옆에서 지켜보는 일은 저에게도 참 기쁨이랍니다.' },
            { prio: 7, minWarm: 55, t: '가정에서 오늘 하루 어땠는지 한 번만 물어봐 주세요. 아이는 자기 이야기를 들어주는 어른 앞에서 조금씩 달라진답니다.' },
            { prio: 6, minTouch: 70, t: '어머님, 아이를 키우는 일은 눈에 보이는 성과보다 보이지 않는 시간이 더 많은 일 같아요. 그 시간을 견디고 계신 어머님께 오늘은 이 말을 꼭 전하고 싶어요. 지금도 충분히 잘하고 계세요.' },
            { prio: 5, t: '앞으로도 {{name}}의 작은 변화를 놓치지 않고 살필게요. 궁금하신 점은 언제든 편하게 연락 주세요.' }
          ],
          close: [
            '다음에 또 아이 이야기로 인사드릴게요. 늘 아이 편에 서 있겠습니다.\n\n{{sig}}',
            '읽어 주셔서 고맙습니다. 늘 아이 편에 있겠습니다.\n\n{{sig}}'
          ]
        },
        casual: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 오늘은 {{name}} 이야기를 조금 해 볼까 합니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. 요즘 {{name}}의 모습이 좋아서 몇 자 적어 봅니다.'
          ],
          paras: [
            { need: 'philo', prio: 10, t: '저희는 ‘{{motto}}’라는 말을 늘 마음에 두고 아이를 가르칩니다. 숫자보다 그 숫자를 만들어 내는 아이의 마음과 태도를 먼저 보려고 하거든요. 그 마음이 자라면 실력은 조금 늦어도 결국 따라오더라고요.' },
            { need: 'memo', prio: 10, t: '그런 눈으로 {{nameEul}} 보면요, 요즘 참 대견한 순간이 있습니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 줬어요. 그 말을 듣고 저도 모르게 웃음이 났습니다. 아이가 스스로 알아차린 즐거움은 오래 가더라고요.' },
            { prio: 8, minTouch: 55, t: '수업이 끝난 뒤에도 그 표정이 마음에 남아 이렇게 글을 씁니다. 아이가 잘 자라는 걸 옆에서 보는 건 참 좋은 일이에요.' },
            { prio: 7, minWarm: 55, t: '집에서 오늘 하루 어땠는지 한 번만 물어봐 주세요. 아이는 자기 이야기를 들어주는 어른 앞에서 조금씩 달라지거든요.' },
            { prio: 6, minTouch: 70, t: '어머님, 아이 키우는 일은 눈에 보이는 것보다 보이지 않는 시간이 더 많은 일 같아요. 그 시간을 견디고 계신 어머님께 오늘은 꼭 이 말을 전하고 싶습니다. 지금도 충분히 잘하고 계세요.' },
            { prio: 5, t: '앞으로도 {{name}}의 작은 변화는 놓치지 않고 살피겠습니다. 궁금한 점은 언제든 편하게 연락 주세요.' }
          ],
          close: [
            '오늘은 이만 쓸게요. 늘 아이 편에 있겠습니다.\n\n{{sig}}',
            '읽어 주셔서 고맙습니다. 다음에 또 아이 이야기로 찾아올게요.\n\n{{sig}}'
          ]
        }
      }
    },

    {
      id: 'teacher-care',
      title: '과목 담임의 세심한 케어',
      cat: '담임·케어',
      desc: '수업에서 지켜본 강점과 보완점, 다음 계획을 차분히 짚어 드립니다.',
      org: 'academy',
      role: 'teacher',
      target: '재원생',
      demoName: '수현',
      demoSubject: '국어',
      demoMemo: '과제를 성실히 해 오고, 수업 태도가 좋아지면서 학습량이 늘었음. 이해력이 좋아 배운 내용을 빠르게 적용함',
      demoQuote: '선생님, 요즘 국어 지문 읽는 게 재밌어요!',
      tpl: {
        formal: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}}에서 {{nameEul}} 가르치는 {{title}}입니다. 오늘은 수업에서 지켜본 {{name}}의 모습을 조금 자세히 적어 보내 드립니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{subject}} 수업에서 아이가 어떻게 지내는지, 그동안 지켜본 것을 정리해 전해 드리려 합니다.'
          ],
          paras: [
            { need: 'memo', prio: 10, t: '요즘 {{subject}} 수업에서 {{nameEun}} 이런 모습을 보여 주고 있습니다. {{memo}}' },
            { prio: 9, t: '{{subjectEun}} 하루아침에 늘지 않습니다. 매일의 작은 반복이 쌓여 어느 순간 아이의 힘이 됩니다. 그래서 저는 결과보다 오늘 아이가 무엇을 해냈는지를 먼저 봅니다.' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말했습니다. 그 한마디가 저에게는 그날 수업의 성적표였습니다. 이해가 되기 시작하면 아이는 스스로 공부를 찾게 됩니다.' },
            { prio: 8, t: '잘하는 부분은 아이의 자신감으로 남게 하고, 조금 모자란 부분은 한 번에 다 고치기보다 한 가지씩 차례로 짚어 주려고 합니다.' },
            { prio: 7, minWarm: 55, t: '가정에서는 오늘 배운 것 중 하나만 물어봐 주세요. 아이가 설명하려고 애쓰는 그 시간이 그대로 복습이 됩니다.' },
            { prio: 6, t: '앞으로 수업에서는 배운 내용을 아이가 자기 말로 설명해 보는 시간을 조금 더 넣으려 합니다. 설명할 수 있어야 진짜 아는 것이 되기 때문입니다.' },
            { prio: 5, t: '숙제나 준비물로 어려운 점이 있으면 언제든 말씀해 주십시오. 수업 시간에 맞춰 조정하겠습니다.' }
          ],
          close: [
            '아이의 작은 변화를 하나씩 함께 쌓아 가겠습니다. 감사합니다.\n\n{{sig}}',
            '다음 상담 때 진행 상황을 자세히 말씀드리겠습니다. 감사합니다.\n\n{{sig}}'
          ]
        },
        guide: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}}에서 {{nameEul}} 가르치는 {{title}}입니다. 오늘은 수업에서 지켜본 {{name}}의 모습을 조금 자세히 알려 드리려고 해요.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{subject}} 수업에서 아이가 어떻게 지내는지 정리해서 전해 드릴게요.'
          ],
          paras: [
            { need: 'memo', prio: 10, t: '요즘 {{subject}} 수업에서 {{nameEun}} 이런 모습을 보여 주고 있어요. {{memo}}' },
            { prio: 9, t: '{{subjectEun}} 하루아침에 늘지 않아요. 매일의 작은 반복이 쌓여 어느 순간 아이의 힘이 됩니다. 그래서 저는 결과보다 오늘 아이가 무엇을 해냈는지를 먼저 봐요.' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말했어요. 그 한마디가 저에게는 그날 수업의 성적표였습니다. 이해가 되기 시작하면 아이는 스스로 공부를 찾게 되더라고요.' },
            { prio: 8, t: '잘하는 부분은 아이의 자신감으로 남게 하고, 조금 모자란 부분은 한 번에 다 고치기보다 한 가지씩 차례로 짚어 주려고 해요.' },
            { prio: 7, minWarm: 55, t: '가정에서는 오늘 배운 것 중 하나만 물어봐 주세요. 아이가 설명하려고 애쓰는 그 시간이 그대로 복습이 된답니다.' },
            { prio: 6, t: '앞으로 수업에서는 배운 내용을 아이가 자기 말로 설명해 보는 시간을 조금 더 넣으려고 해요. 설명할 수 있어야 진짜 아는 것이 되니까요.' },
            { prio: 5, t: '숙제나 준비물로 어려운 점이 있으면 언제든 말씀해 주세요. 수업 시간에 맞춰 조정할게요.' }
          ],
          close: [
            '아이의 작은 변화를 하나씩 함께 쌓아 갈게요. 감사합니다.\n\n{{sig}}',
            '다음 상담 때 진행 상황을 자세히 말씀드리겠습니다. 감사합니다.\n\n{{sig}}'
          ]
        },
        casual: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}}에서 {{nameEul}} 가르치는 {{title}}입니다. 오늘은 {{subject}} 수업에서 본 {{name}} 이야기를 해 볼게요.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. 요즘 {{name}}의 수업 모습이 좋아서 몇 자 적어 봅니다.'
          ],
          paras: [
            { need: 'memo', prio: 10, t: '요즘 {{subject}} 수업에서 {{nameEun}} 이런 모습을 보여 줍니다. {{memo}}' },
            { prio: 9, t: '{{subjectEun}} 하루아침에 늘지 않더라고요. 매일의 작은 반복이 쌓여 어느 순간 아이의 힘이 됩니다. 그래서 저는 결과보다 오늘 아이가 무엇을 해냈는지를 먼저 봅니다.' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말했어요. 그 한마디가 저에게는 그날 수업의 성적표였습니다. 이해가 되기 시작하면 아이는 스스로 공부를 찾게 되더라고요.' },
            { prio: 8, t: '잘하는 부분은 아이의 자신감으로 남게 하고, 조금 모자란 부분은 한 번에 다 고치기보다 한 가지씩 짚어 주려고 합니다.' },
            { prio: 7, minWarm: 55, t: '집에서는 오늘 배운 것 중 하나만 물어봐 주세요. 아이가 설명하려고 애쓰는 그 시간이 그대로 복습이 되거든요.' },
            { prio: 6, t: '앞으로 수업에서는 배운 내용을 아이가 자기 말로 설명해 보는 시간을 조금 더 넣으려고 합니다. 설명할 수 있어야 진짜 아는 것이 되니까요.' },
            { prio: 5, t: '숙제나 준비물로 어려운 점이 있으면 언제든 말씀해 주세요. 제가 수업 시간에 맞춰 조정하겠습니다.' }
          ],
          close: [
            '아이의 작은 변화를 하나씩 함께 쌓아 갈게요. 감사합니다.\n\n{{sig}}',
            '다음에 또 수업 이야기로 인사드리겠습니다. 감사합니다.\n\n{{sig}}'
          ]
        }
      }
    },

    {
      id: 'new-student',
      title: '신입생·첫 적응 안심',
      cat: '신입·적응',
      desc: '새 환경에 첫발을 들인 아이와 부모님의 마음을 다독이는 편지입니다.',
      org: 'academy',
      role: 'principal',
      target: '신입생',
      demoName: '지우',
      demoSubject: '수학',
      demoMemo: '처음 며칠은 어색해했지만 지금은 먼저 인사하고, 모르는 문제를 손들어 물어봄',
      demoQuote: '선생님, 여기 오는 게 제일 재밌어요!',
      tpl: {
        formal: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 아이를 저희에게 처음 보내 주신 마음, 잘 알고 있습니다. 오늘은 새 환경에 적응해 가는 {{name}}의 모습을 전해 드리려 합니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{nameEul}} 처음 뵌 날이 아직도 기억에 남습니다. 오늘은 그동안의 모습을 몇 자 적어 보내 드립니다.'
          ],
          paras: [
            { prio: 10, t: '새로운 곳에 첫발을 들이는 일은 아이에게도 어머님께도 적지 않은 일입니다. 낯선 교실, 낯선 선생님, 낯선 친구들 사이에서 {{nameEun}} 생각보다 잘 해내고 있습니다.' },
            { need: 'memo', prio: 10, t: '요즘 {{name}}의 모습을 적어 보면 이렇습니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말했습니다. 그 말을 들었을 때 저는 아이가 이곳을 자기 자리로 여기기 시작했다는 생각이 들었습니다.' },
            { prio: 8, t: '낯선 곳에서 마음을 여는 데는 시간이 걸립니다. 아이가 마음을 열 때까지 기다려 주는 것이 저희가 첫날부터 지켜 온 약속입니다.' },
            { prio: 7, minWarm: 55, t: '집에서 “오늘 어땠어?”라고 물어봐 주시고, 아이가 말한 것을 그대로 인정해 주세요. 작은 이야기라도 들어주는 시간이 새 환경에 대한 두려움을 줄여 줍니다.' },
            { prio: 6, minTouch: 60, t: '어머님께서 아이를 이곳에 보내 주신 것은 저희에게 큰 신뢰입니다. 그 마음에 부끄럽지 않게, 아이가 안심하고 다닐 수 있는 곳으로 만들어 가겠습니다.' },
            { prio: 5, t: '걱정되는 일이 생기면 언제든 연락 주십시오. 아이가 하루빨리 편안해지도록 함께하겠습니다.' }
          ],
          close: [
            '아이의 첫걸음을 함께 지켜봐 주셔서 감사합니다.\n\n{{sig}}',
            '아이가 매일 조금씩 편해지는 모습을 함께 지켜봐 주세요. 감사합니다.\n\n{{sig}}'
          ]
        },
        guide: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 아이를 저희에게 처음 보내 주신 마음 잘 알고 있습니다. 오늘은 새 환경에 적응해 가는 {{name}}의 모습을 전해 드리려고 해요.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{nameEul}} 처음 뵌 날이 아직 기억에 남아요. 그동안의 모습을 조금 적어 드릴게요.'
          ],
          paras: [
            { prio: 10, t: '새로운 곳에 첫발을 들이는 일은 아이에게도 어머님께도 적지 않은 일이에요. 낯선 교실, 낯선 선생님, 낯선 친구들 사이에서 {{nameEun}} 생각보다 잘 해내고 있습니다.' },
            { need: 'memo', prio: 10, t: '요즘 {{name}}의 모습을 적어 보면 이렇습니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말했어요. 그 말을 들었을 때 저는 아이가 이곳을 자기 자리로 여기기 시작했다는 생각이 들었습니다.' },
            { prio: 8, t: '낯선 곳에서 마음을 여는 데는 시간이 걸려요. 아이가 마음을 열 때까지 기다려 주는 것이 저희가 첫날부터 지켜 온 약속이랍니다.' },
            { prio: 7, minWarm: 55, t: '집에서 “오늘 어땠어?”라고 물어봐 주시고, 아이가 말한 것을 그대로 인정해 주세요. 작은 이야기라도 들어주는 시간이 새 환경에 대한 두려움을 줄여 준답니다.' },
            { prio: 6, minTouch: 60, t: '아이를 이곳에 보내 주신 것은 저희에게 큰 신뢰예요. 그 마음에 부끄럽지 않게, 아이가 안심하고 다닐 수 있는 곳으로 만들어 가겠습니다.' },
            { prio: 5, t: '걱정되는 일이 생기면 언제든 연락 주세요. 아이가 하루빨리 편안해지도록 함께할게요.' }
          ],
          close: [
            '아이의 첫걸음을 함께 지켜봐 주셔서 고맙습니다.\n\n{{sig}}',
            '아이가 매일 조금씩 편해지는 모습을 함께 지켜봐 주세요. 감사합니다.\n\n{{sig}}'
          ]
        },
        casual: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 아이를 처음 보내 주신 마음 잘 알고 있습니다. 오늘은 {{nameI}} 적응해 가는 모습을 전해 드릴까 합니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{nameEul}} 처음 뵌 날이 아직 기억에 남습니다. 그동안의 모습을 몇 자 적어 봅니다.'
          ],
          paras: [
            { prio: 10, t: '새로운 곳에 첫발을 들이는 일은 아이에게도 어머님께도 적지 않은 일이에요. 낯선 교실, 낯선 선생님, 낯선 친구들 사이에서 {{nameEun}} 생각보다 잘 해내고 있습니다.' },
            { need: 'memo', prio: 10, t: '요즘 {{name}}의 모습을 적어 보면 이렇습니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 줬어요. 그 말을 들었을 때 저는 아이가 이곳을 자기 자리로 여기기 시작했다는 생각이 들었습니다.' },
            { prio: 8, t: '낯선 곳에서 마음을 여는 데는 시간이 걸립니다. 아이가 마음을 열 때까지 기다려 주는 게 저희가 첫날부터 지켜 온 약속이거든요.' },
            { prio: 7, minWarm: 55, t: '집에서 “오늘 어땠어?”라고 물어봐 주세요. 아이가 말한 걸 그대로 인정해 주시면 좋겠습니다. 작은 이야기라도 들어주는 시간이 두려움을 줄여 주거든요.' },
            { prio: 6, minTouch: 60, t: '아이를 이곳에 보내 주신 건 저희에게 큰 신뢰입니다. 그 마음에 부끄럽지 않게, 아이가 안심하고 다닐 수 있는 곳으로 만들어 가겠습니다.' },
            { prio: 5, t: '걱정되는 일이 생기면 언제든 연락 주세요. 아이가 하루빨리 편안해지도록 함께하겠습니다.' }
          ],
          close: [
            '오늘은 이만 쓸게요. 아이의 첫걸음을 함께 지켜봐 주세요.\n\n{{sig}}',
            '아이가 매일 조금씩 편해지는 모습, 함께 지켜봐 주세요. 감사합니다.\n\n{{sig}}'
          ]
        }
      }
    },

    {
      id: 'habit-care',
      title: '따뜻한 시선·생활 습관',
      cat: '생활·가정',
      desc: '안경·자세·집중력처럼 가정의 협조가 필요한 일을 부드럽게 부탁합니다.',
      org: 'academy',
      role: 'teacher',
      target: '재원생',
      demoName: '하윤',
      demoSubject: '영어',
      demoMemo: '수업에 성실히 참여하고, 서술형 문제도 조금씩 풀어내고 있음',
      demoQuote: '',
      tpl: {
        formal: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 오늘은 수업에서 지켜본 아이의 모습과 함께, 가정에서 살짝 도와주시면 좋을 부분을 조심스럽게 적어 보내 드립니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. 이 편지를 쓰기까지 며칠 마음이 무거웠습니다. 아이를 생각하는 마음으로 읽어 주시면 감사하겠습니다.'
          ],
          paras: [
            { need: 'memo', prio: 10, t: '먼저 요즘 {{name}}의 모습부터 전해 드립니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 주었습니다. 그 말을 들으며 이 아이가 배움을 즐기고 있다는 것을 느꼈습니다.' },
            { prio: 9, t: '이야기를 꺼내는 것이 조심스러워 며칠 마음에 두었습니다. 아이가 수업 중 책을 가까이에서 보거나, 칠판을 볼 때 눈을 가늘게 뜨는 순간이 있습니다. 아이가 불편을 말하지 않아 더 살펴보게 되었습니다.' },
            { prio: 8, t: '학원에서는 수업 중 자세와 책과의 거리를 함께 살피고, 쉬는 시간마다 눈을 쉬게 하겠습니다.' },
            { prio: 8, minWarm: 50, t: '가정에서는 아이 방의 조명과 책상 높이를 한 번만 확인해 주세요. 작은 환경이 아이의 집중을 오래 붙잡아 줍니다.' },
            { prio: 7, t: '혹시 안경을 쓰고 있다면 수업 때 쓸 수 있도록 가방에 함께 넣어 주시면 좋겠습니다. 아이가 불편함을 참고 수업을 듣지 않도록 저도 살피겠습니다.' },
            { prio: 6, minTouch: 60, t: '아이의 건강이 공부의 바탕이라는 말, 늘 마음에 두고 있습니다. 부담 갖지 마시고 편하게 이야기 나눠 주십시오.' },
            { prio: 5, t: '수업 중간중간 아이가 눈을 감고 10초 쉬는 시간을 갖도록 지도하고 있습니다. 집에서도 책을 읽다가 창밖을 한 번 바라보게 해 주시면 좋겠습니다.' }
          ],
          close: [
            '조심스러운 부탁을 읽어 주셔서 감사합니다. 늘 아이의 건강을 먼저 살피겠습니다.\n\n{{sig}}',
            '아이를 향한 같은 마음으로 이 글을 썼습니다. 감사합니다.\n\n{{sig}}'
          ]
        },
        guide: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 오늘은 수업에서 본 아이의 모습과 함께, 가정에서 살짝 도와주시면 좋을 부분을 조심스럽게 적어 보내 드려요.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. 이 편지를 쓰기까지 며칠 마음이 무거웠어요. 아이를 생각하는 마음으로 읽어 주시면 감사하겠습니다.'
          ],
          paras: [
            { need: 'memo', prio: 10, t: '먼저 요즘 {{name}}의 모습부터 전해 드릴게요. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 주었어요. 그 말을 들으며 이 아이가 배움을 즐기고 있다는 것을 느꼈어요.' },
            { prio: 9, t: '이야기를 꺼내는 게 조심스러워 며칠 마음에 두었어요. 아이가 수업 중 책을 가까이에서 보거나, 칠판을 볼 때 눈을 가늘게 뜨는 순간이 있습니다. 아이가 불편을 말하지 않아 더 살펴보게 되었어요.' },
            { prio: 8, t: '학원에서는 수업 중 자세와 책과의 거리를 함께 살피고, 쉬는 시간마다 눈을 쉬게 하겠습니다.' },
            { prio: 8, minWarm: 50, t: '가정에서는 아이 방의 조명과 책상 높이를 한 번만 확인해 주세요. 작은 환경이 아이의 집중을 오래 붙잡아 준답니다.' },
            { prio: 7, t: '혹시 안경을 쓰고 있다면 수업 때 쓸 수 있도록 가방에 함께 넣어 주시면 좋겠어요. 아이가 불편함을 참고 수업을 듣지 않도록 저도 살피겠습니다.' },
            { prio: 6, minTouch: 60, t: '아이의 건강이 공부의 바탕이라는 말, 늘 마음에 두고 있어요. 부담 갖지 마시고 편하게 이야기 나눠 주세요.' },
            { prio: 5, t: '수업 중간중간 아이가 눈을 감고 10초 쉬는 시간을 갖도록 지도하고 있어요. 집에서도 책을 읽다가 창밖을 한 번 바라보게 해 주시면 좋겠습니다.' }
          ],
          close: [
            '조심스러운 부탁을 읽어 주셔서 감사합니다. 늘 아이의 건강을 먼저 살피겠습니다.\n\n{{sig}}',
            '아이를 향한 같은 마음으로 이 글을 썼습니다. 감사합니다.\n\n{{sig}}'
          ]
        },
        casual: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 오늘은 수업에서 본 아이 모습과 함께, 집에서 살짝 도와주시면 좋을 부분을 조심스럽게 적어 봅니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. 이 편지를 쓰기까지 며칠 마음을 들여다봤습니다. 좋은 뜻으로 읽어 주시면 감사하겠습니다.'
          ],
          paras: [
            { need: 'memo', prio: 10, t: '먼저 요즘 {{name}}의 모습부터 전해 드릴게요. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 줬어요. 그 말을 들으며 이 아이가 배움을 즐기고 있다는 걸 느꼈습니다.' },
            { prio: 9, t: '이야기를 꺼내는 게 조심스러워 며칠 마음에 두었어요. 아이가 수업 중 책을 가까이에서 보거나, 칠판을 볼 때 눈을 가늘게 뜨는 순간이 있습니다. 아이가 불편을 말하지 않아 더 살펴보게 되었습니다.' },
            { prio: 8, t: '학원에서는 수업 중 자세와 책과의 거리를 함께 보고, 쉬는 시간마다 눈을 쉬게 하겠습니다.' },
            { prio: 8, minWarm: 50, t: '집에서는 아이 방 조명과 책상 높이를 한 번만 확인해 주세요. 작은 환경이 아이의 집중을 오래 붙잡아 주더라고요.' },
            { prio: 7, t: '혹시 안경을 쓴다면 수업 때 쓸 수 있게 가방에 함께 넣어 주시면 좋겠습니다. 아이가 불편을 참고 수업을 듣지 않도록 저도 살피겠습니다.' },
            { prio: 6, minTouch: 60, t: '아이 건강이 공부의 바탕이라는 말, 늘 마음에 두고 있습니다. 부담 갖지 마시고 편하게 이야기 나눠 주세요.' },
            { prio: 5, t: '수업 중간중간 아이가 눈을 감고 10초 쉬는 시간을 갖도록 지도하고 있습니다. 집에서도 책을 읽다가 창밖을 한 번 바라보게 해 주시면 좋겠습니다.' }
          ],
          close: [
            '조심스러운 부탁을 읽어 주셔서 고맙습니다. 늘 아이 건강을 먼저 살피겠습니다.\n\n{{sig}}',
            '같은 마음으로 이 글을 썼습니다. 감사합니다.\n\n{{sig}}'
          ]
        }
      }
    },

    {
      id: 'church-love',
      title: '교회·신앙공동체의 사랑',
      cat: '교회·신앙',
      desc: '아이와 가정을 축복하고, 하루 한 가지 감사를 함께 나누도록 격려합니다.',
      org: 'church',
      role: 'pastor',
      target: '재원생',
      demoName: '예은',
      demoSubject: '주일학교',
      demoMemo: '예배 시간에 찬양을 따라 부르는 목소리가 점점 커지고, 성경 이야기에 스스로 질문을 만들어 물어봄',
      demoQuote: '선생님, 오늘 이야기 정말 재밌어요!',
      tpl: {
        formal: {
          greet: [
            '{{addr}}\n\n평안하십니까. {{academy}}에서 아이들을 만나는 {{title}}입니다. 오늘은 {{name}}의 모습과 함께, 이 가정을 위해 마음에 담아 둔 기도를 적어 보내 드립니다.',
            '{{addr}}\n\n주 안에서 문안드립니다. {{academy}} {{title}}입니다. 아이의 요즘 모습이 참 고마워서 이렇게 편지를 씁니다.'
          ],
          paras: [
            { prio: 10, t: '저희는 아이 한 사람을 오래 바라보는 일이 신앙교육의 시작이라고 믿습니다. ‘{{motto}}’라는 말을 마음에 두고 아이들을 만나고 있습니다.' },
            { need: 'memo', prio: 10, t: '요즘 {{name}}의 모습을 보면 이런 순간이 있습니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말했습니다. 그 말에 담긴 마음을 오래 기억하려 합니다.' },
            { prio: 8, minTouch: 55, t: '믿음은 한 번의 큰 결심보다 매일의 작은 순종으로 자랍니다. 가정에서 하루 한 가지 감사한 일을 아이와 나누어 보시면, 아이의 마음이 훨씬 따뜻하게 자랄 것입니다.' },
            { prio: 7, t: '이 가정 위에 평안이 가득하기를 기도합니다. 아이가 어디에 있든 사랑받는 사람이라는 것을 잊지 않도록 함께 돌보겠습니다.' },
            { prio: 6, minWarm: 60, t: '어머님의 수고를 저도 조금은 알고 있습니다. 아이를 믿음 안에서 기르는 일이 쉽지 않다는 것을요. 그 마음 위에 위로와 힘이 있기를 빕니다.' }
          ],
          close: [
            '기도로 함께하겠습니다. 감사합니다.\n\n{{sig}}',
            '이 가정의 평안을 위해 늘 기도하겠습니다. 감사합니다.\n\n{{sig}}'
          ]
        },
        guide: {
          greet: [
            '{{addr}}\n\n안녕하세요. 주 안에서 문안드립니다. {{academy}}에서 아이들을 만나는 {{title}}입니다. 오늘은 {{name}}의 모습과 함께, 이 가정을 위해 마음에 담아 둔 기도를 적어 보내 드려요.',
            '{{addr}}\n\n주 안에서 문안드립니다. {{academy}} {{title}}입니다. 아이의 요즘 모습이 참 고마워서 이렇게 편지를 씁니다.'
          ],
          paras: [
            { prio: 10, t: '저희는 아이 한 사람을 오래 바라보는 일이 신앙교육의 시작이라고 믿어요. ‘{{motto}}’라는 말을 마음에 두고 아이들을 만나고 있습니다.' },
            { need: 'memo', prio: 10, t: '요즘 {{name}}의 모습을 보면 이런 순간이 있어요. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말했어요. 그 말에 담긴 마음을 오래 기억하려 합니다.' },
            { prio: 8, minTouch: 55, t: '믿음은 한 번의 큰 결심보다 매일의 작은 순종으로 자라더라고요. 가정에서 하루 한 가지 감사한 일을 아이와 나누어 보시면, 아이의 마음이 훨씬 따뜻하게 자랄 거예요.' },
            { prio: 7, t: '이 가정 위에 평안이 가득하기를 기도합니다. 아이가 어디에 있든 사랑받는 사람이라는 것을 잊지 않도록 함께 돌보겠습니다.' },
            { prio: 6, minWarm: 60, t: '어머님의 수고를 저도 조금은 알고 있어요. 아이를 믿음 안에서 기르는 일이 쉽지 않다는 것을요. 그 마음 위에 위로와 힘이 있기를 빕니다.' }
          ],
          close: [
            '기도로 함께하겠습니다. 감사합니다.\n\n{{sig}}',
            '이 가정의 평안을 위해 늘 기도하겠습니다. 감사합니다.\n\n{{sig}}'
          ]
        },
        casual: {
          greet: [
            '{{addr}}\n\n안녕하세요. 주 안에서 문안드립니다. {{academy}}에서 아이들을 만나는 {{title}}입니다. 오늘은 {{name}} 이야기와 함께, 이 가정을 위해 마음에 담아 둔 기도를 적어 봅니다.',
            '{{addr}}\n\n주 안에서 문안드립니다. {{academy}} {{title}}입니다. 아이의 요즘 모습이 참 고마워서 글을 씁니다.'
          ],
          paras: [
            { prio: 10, t: '저희는 아이 한 사람을 오래 바라보는 일이 신앙교육의 시작이라고 믿습니다. ‘{{motto}}’라는 말을 마음에 두고 아이들을 만나고 있습니다.' },
            { need: 'memo', prio: 10, t: '요즘 {{name}}의 모습을 보면 이런 순간이 있습니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '{{when}} {{nameI}} “{{quote}}”라고 말해 줬어요. 그 말에 담긴 마음을 오래 기억하려 합니다.' },
            { prio: 8, minTouch: 55, t: '믿음은 한 번의 큰 결심보다 매일의 작은 순종으로 자라더라고요. 집에서 하루 한 가지 감사한 일을 아이와 나눠 보시면, 아이 마음이 훨씬 따뜻하게 자랄 거예요.' },
            { prio: 7, t: '이 가정 위에 평안이 가득하기를 기도합니다. 아이가 어디에 있든 사랑받는 사람이라는 걸 잊지 않도록 함께 돌보겠습니다.' },
            { prio: 6, minWarm: 60, t: '어머님의 수고를 저도 조금은 알고 있습니다. 아이를 믿음 안에서 기르는 일이 쉽지 않다는 걸요. 그 마음 위에 위로와 힘이 있기를 빕니다.' }
          ],
          close: [
            '기도로 함께하겠습니다. 감사합니다.\n\n{{sig}}',
            '이 가정의 평안을 위해 늘 기도하겠습니다. 감사합니다.\n\n{{sig}}'
          ]
        }
      }
    },

    {
      id: 'class-notice',
      title: '수업·행사 안내 (반 전체)',
      cat: '반 안내',
      desc: '스피치 콘테스트·공개수업처럼 반 전체에 알릴 일을, 아이들을 향한 응원과 함께 전합니다.',
      org: 'academy',
      role: 'principal',
      target: '반 전체',
      demoName: '',
      demoClassName: 'Red',
      demoSubject: '영어',
      demoMemo: '다음 주 화요일 4시에 스피치 콘테스트가 있음. 원고 1장 준비. 30분 일찍 등원.',
      demoQuote: '',
      tpl: {
        formal: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 늘 {{classNameEul}} 믿고 맡겨 주셔서 감사드립니다. 오늘은 {{className}} 가정에 꼭 알려 드릴 일이 있어 이렇게 글을 씁니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{className}} 아이들과 함께하는 시간이 늘 감사합니다. 다가오는 일정을 미리 알려 드리려 합니다.'
          ],
          paras: [
            { need: 'philo', prio: 10, t: '저희는 아이 한 사람이 자기 목소리로 말할 수 있는 힘을 길러 주고 싶습니다. ‘{{motto}}’라는 말을 마음에 두고 {{className}} 아이들을 만나고 있습니다.' },
            { need: 'memo', prio: 10, t: '먼저 이번 안내 말씀부터 드립니다. {{memo}}' },
            { need: 'quote', prio: 9, t: '지난 수업에서 한 아이가 “{{quote}}”라고 말했습니다. 그 말을 들으며 아이들이 자기 차례를 기다리고 있다는 것을 느꼈습니다.' },
            { prio: 8, t: '준비물이나 시간 때문에 어려움이 있으시면 미리 편하게 말씀해 주십시오. 제가 조정하겠습니다.' },
            { prio: 7, minWarm: 55, t: '집에서 아이에게 “잘 다녀와” 한마디만 건네 주셔도 아이는 훨씬 든든해 합니다.' },
            { prio: 6, minTouch: 60, t: '아이들은 저마다 속도가 다릅니다. 잘하는 아이보다 오늘 한 걸음 나아간 아이를 칭찬해 주시면, 그 마음이 오래 갑니다.' },
            { prio: 5, t: '행사가 끝난 뒤에는 아이들이 서로의 발표를 칭찬해 주는 시간을 가질 예정입니다. 남의 이야기를 끝까지 들어 주는 연습이 이번 행사의 목적입니다.' }
          ],
          close: [
            '{{className}} 아이들과 함께 좋은 하루를 만들겠습니다. 감사합니다.\n\n{{sig}}',
            '궁금하신 점은 언제든 편하게 연락 주십시오. 감사합니다.\n\n{{sig}}'
          ]
        },
        guide: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 늘 {{classNameEul}} 믿고 맡겨 주셔서 감사드려요. 오늘은 {{className}} 가정에 꼭 알려 드릴 일이 있어 이렇게 글을 써요.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{className}} 아이들과 함께하는 시간이 늘 감사합니다. 다가오는 일정을 미리 알려 드리려고 해요.'
          ],
          paras: [
            { need: 'philo', prio: 10, t: '저희는 아이 한 사람이 자기 목소리로 말할 수 있는 힘을 길러 주고 싶어요. ‘{{motto}}’라는 말을 마음에 두고 {{className}} 아이들을 만나고 있습니다.' },
            { need: 'memo', prio: 10, t: '먼저 이번 안내 말씀부터 드릴게요. {{memo}}' },
            { need: 'quote', prio: 9, t: '지난 수업에서 한 아이가 “{{quote}}”라고 말했어요. 그 말을 들으며 아이들이 자기 차례를 기다리고 있다는 것을 느꼈습니다.' },
            { prio: 8, t: '준비물이나 시간 때문에 어려움이 있으시면 미리 편하게 말씀해 주세요. 제가 조정할게요.' },
            { prio: 7, minWarm: 55, t: '집에서 아이에게 “잘 다녀와” 한마디만 건네 주셔도 아이는 훨씬 든든해 한답니다.' },
            { prio: 6, minTouch: 60, t: '아이들은 저마다 속도가 달라요. 잘하는 아이보다 오늘 한 걸음 나아간 아이를 칭찬해 주시면, 그 마음이 오래 갑니다.' },
            { prio: 5, t: '행사가 끝난 뒤에는 아이들이 서로의 발표를 칭찬해 주는 시간을 가질 예정이에요. 남의 이야기를 끝까지 들어 주는 연습이 이번 행사의 목적이랍니다.' }
          ],
          close: [
            '{{className}} 아이들과 함께 좋은 하루를 만들겠습니다. 감사합니다.\n\n{{sig}}',
            '궁금하신 점은 언제든 편하게 연락 주세요. 감사합니다.\n\n{{sig}}'
          ]
        },
        casual: {
          greet: [
            '{{addr}}\n\n안녕하세요. {{academy}} {{title}}입니다. 늘 {{classNameEul}} 믿고 맡겨 주셔서 고맙습니다. 오늘은 {{className}} 가정에 꼭 알려 드릴 게 있어 글을 씁니다.',
            '{{addr}}\n\n{{academy}} {{title}}입니다. {{className}} 아이들과 보내는 시간이 참 좋습니다. 다가오는 일정을 미리 알려 드릴게요.'
          ],
          paras: [
            { need: 'philo', prio: 10, t: '저희는 아이 한 사람이 자기 목소리로 말할 수 있는 힘을 길러 주고 싶습니다. ‘{{motto}}’라는 말을 마음에 두고 {{className}} 아이들을 만나고 있습니다.' },
            { need: 'memo', prio: 10, t: '먼저 이번 안내 말씀부터 드릴게요. {{memo}}' },
            { need: 'quote', prio: 9, t: '지난 수업에서 한 아이가 “{{quote}}”라고 말했어요. 그 말을 들으며 아이들이 자기 차례를 기다리고 있다는 걸 느꼈습니다.' },
            { prio: 8, t: '준비물이나 시간 때문에 어려움이 있으시면 미리 편하게 말씀해 주세요. 제가 조정하겠습니다.' },
            { prio: 7, minWarm: 55, t: '집에서 아이에게 “잘 다녀와” 한마디만 건네 주셔도 아이는 훨씬 든든해 하더라고요.' },
            { prio: 6, minTouch: 60, t: '아이들은 저마다 속도가 다릅니다. 잘하는 아이보다 오늘 한 걸음 나아간 아이를 칭찬해 주시면, 그 마음이 오래 갑니다.' },
            { prio: 5, t: '행사가 끝난 뒤에는 아이들이 서로의 발표를 칭찬해 주는 시간을 가질 예정입니다. 남의 이야기를 끝까지 들어 주는 연습이 이번 행사의 목적입니다.' }
          ],
          close: [
            '{{className}} 아이들과 함께 좋은 하루를 만들겠습니다. 감사합니다.\n\n{{sig}}',
            '궁금한 점은 언제든 편하게 연락 주세요. 감사합니다.\n\n{{sig}}'
          ]
        }
      }
    }
  ];

  /* --------------------------------------------------------------
     인사·맺음 변주 (여러 명에게 한꺼번에 쓸 때 같은 글로 보이지 않도록)
  -------------------------------------------------------------- */
  var GREET_OPENERS = {
    formal: [
      '요즘 아이의 표정이 참 밝아졌습니다.',
      '아이 이야기를 적을 때마다 저도 함께 배웁니다.',
      '이 나이의 아이들은 하루가 다르게 자랍니다.'
    ],
    guide: [
      '요즘 아이의 표정이 참 밝아졌어요.',
      '아이 이야기를 적다 보면 저도 함께 배우게 됩니다.',
      '요즘처럼 아이가 쑥쑥 자라는 때가 없더라고요.'
    ],
    casual: [
      '요즘 아이 표정이 참 밝아졌습니다.',
      '아이 이야기를 적다 보면 저도 배우는 게 많습니다.',
      '이 나이 아이들은 하루가 다르게 크더라고요.'
    ]
  };
  var CLOSE_TAILS = {
    formal: ['늘 감사한 마음입니다.', '아이의 오늘을 응원합니다.', '어머님의 하루도 평안하시길 바랍니다.'],
    guide: ['늘 감사드려요.', '오늘 하루도 평안하세요.', '아이 이야기는 언제든 들려주세요.'],
    casual: ['늘 고맙습니다.', '오늘 하루도 잘 보내세요.', '아이 이야기는 언제든 들려주세요.']
  };

  /* 300자처럼 짧게 쓸 때는 철학 문단 대신 한 줄짜리로 */
  var SHORT_PHILO = {
    formal: '저희는 ‘{{motto}}’라는 말을 마음에 두고 아이를 가르칩니다.',
    guide: '저희는 ‘{{motto}}’라는 말을 마음에 두고 아이를 가르쳐요.',
    casual: '저희는 ‘{{motto}}’라는 말을 마음에 두고 아이를 가르칩니다.'
  };

  /* 글자수를 넉넉히 늘릴 때 맺음말 앞에 더하는 문단 (짧은 글에는 넣지 않습니다) */
  var EXTRA_NOTES = {
    formal: [
      '아이의 하루에는 저희가 보지 못하는 시간도 많습니다. 그 시간에 아이가 어떤 마음이었는지 편하게 들려주시면, 다음 수업에 꼭 반영하겠습니다.',
      '한 줄이라도 아이가 남긴 말을 기억해 두고 싶습니다. 그것이 저희가 아이를 오래 바라보는 방법입니다.'
    ],
    guide: [
      '아이의 하루에는 저희가 보지 못하는 시간도 많아요. 그 시간에 아이가 어떤 마음이었는지 편하게 들려주시면, 다음 수업에 꼭 반영할게요.',
      '한 줄이라도 아이가 남긴 말을 기억해 두고 싶습니다. 그게 저희가 아이를 오래 바라보는 방법이랍니다.'
    ],
    casual: [
      '아이의 하루에는 저희가 보지 못하는 시간도 많습니다. 그 시간에 아이가 어떤 마음이었는지 편하게 들려주시면, 다음 수업에 꼭 반영하겠습니다.',
      '한 줄이라도 아이가 남긴 말은 기억해 두고 싶습니다. 그게 저희가 아이를 오래 보는 방법이니까요.'
    ]
  };

  function sampleById(id) {
    for (var i = 0; i < SAMPLES.length; i++) if (SAMPLES[i].id === id) return SAMPLES[i];
    return null;
  }

  function addrLine(name, toStudent, target, className) {
    if (target === '반 전체') return (className || '우리 반') + ' 어머님들께';
    if (toStudent) return name ? J.ege(name) : '우리 아이에게';
    return name ? name + ' 어머님께' : '어머님께';
  }

  /* 내 샘플(운영자가 직접 쓴 편지) 문단 나누기 */
  function splitParagraphs(text) {
    return String(text || '')
      .replace(/\r/g, '')
      .split(/\n{2,}/)
      .map(function (p) { return p.replace(/[ \t]+$/gm, '').trim(); })
      .filter(Boolean);
  }

  function detectStyleOf(text) {
    var t = String(text || '');
    var haeyo = (t.match(/(해요|이에요|예요|어요|아요|지요|네요|죠)[.?!]?(\s|$)/g) || []).length;
    var formal = (t.match(/(습니다|입니다|ㅂ니다)[.?!]?(\s|$)/g) || []).length;
    return haeyo > formal ? 'haeyo' : 'formal';
  }

  /* 내 샘플 → 편지 틀.
     첫 문단(‘○○ 어머님께’)은 받는 분, 바로 다음 문단은 인사말,
     마지막 문단(드림/올림)은 서명으로 쓰고, 그 앞 문단은 맺음말로 씁니다. */
  function customTemplate(sample) {
    var paras = splitParagraphs(sample.text);
    if (!paras.length) return null;
    var sig = '';
    var last = paras[paras.length - 1] || '';
    if (paras.length > 1 && /(드림|올림|드립니다|올립니다)\s*$/.test(last) && charCount(last) <= 40) {
      sig = last;
      paras.pop();
    }
    var addr = '';
    if (paras.length && /(께|에게)\s*$/.test(paras[0].split('\n')[0].trim())) {
      addr = paras.shift();
    }
    var greetBody = [];
    while (paras.length && /^(안녕|평안|주 안|반갑|오늘은|늘 |항상 )/.test(paras[0].replace(/\n/g, ' ').trim()) && greetBody.length < 2) {
      greetBody.push(paras.shift());
    }
    var styleKind = detectStyleOf(sample.text);
    return {
      addr: addr, greetBody: greetBody, close: paras.length ? paras[paras.length - 1] : '',
      sig: sig, styleKind: styleKind
    };
  }

  function substituteSampleName(text, from, to) {
    if (!from || !to || from === to) return text;
    var out = String(text).split(from).join(to);
    // '하윤이' 처럼 받침 없는 이름 뒤에 '이'가 남는 경우 정리
    if (!hasBatchim(to)) out = out.split(to + '이' + '는').join(to + '는').split(to + '이' + '가').join(to + '가');
    return out;
  }

  /* --------------------------------------------------------------
     편지 조립
  -------------------------------------------------------------- */
  function fillTokens(tpl, ctx) {
    return String(tpl).replace(/\{\{(\w+)\}\}/g, function (m, k) {
      return ctx[k] == null ? '' : ctx[k];
    });
  }

  function kwParagraph(keywords, styleKey, seed) {
    if (!keywords || !keywords.length) return '';
    var haeyo = styleKey !== 'formal';
    var lines = keywords.map(function (kw, i) {
      var isPhrase = /\s/.test(kw) || kw.length > 8;
      if (isPhrase) {
        return haeyo
          ? pickSeed(['아이에게도 늘 ‘' + kw + '’라고 말하고 있' + (haeyo ? '어요' : '습니다') + '.',
            '오늘은 이 말을 꼭 전하고 싶습니다. ‘' + kw + '’.'], i + seed)
          : pickSeed(['아이에게도 늘 ‘' + kw + '’라고 말하고 있습니다.',
            '오늘은 이 말을 꼭 전하고 싶습니다. ‘' + kw + '’.'], i + seed);
      }
      if (haeyo) {
        return pickSeed([
          J.eun(kw) + ' 제가 수업에서 특히 신경 쓰고 있는 부분이에요.',
          kw + '에 대해서는 수업 시간에 한 번 더 짚어 줄게요.',
          J.eun(kw) + ' 함께 조금 더 살펴보면 좋겠습니다.'
        ], i + seed);
      }
      return pickSeed([
        J.eun(kw) + ' 제가 수업에서 특히 신경 쓰고 있는 부분입니다.',
        kw + '에 대해서는 수업 시간에 한 번 더 짚어 주려고 합니다.',
        J.eun(kw) + ' 함께 조금 더 살펴보면 좋겠습니다.'
      ], i + seed);
    });
    return lines.join(' ');
  }

  function pickSeed(arr, seed) {
    if (!arr.length) return '';
    return arr[Math.abs(seed) % arr.length];
  }

  function clamp(n, lo, hi) {
    n = Number(n);
    if (isNaN(n)) n = lo;
    return Math.max(lo, Math.min(hi, n));
  }

  function compose(opt) {
    opt = opt || {};
    var orgKey = ORGS[opt.org] ? opt.org : 'academy';
    var org = ORGS[orgKey];
    var academy = trim(opt.academy) || 'CLS에듀케이션';
    var motto = trim(opt.motto) || defaultMotto(orgKey);
    var name = trim(opt.name);
    var target = opt.target || '재원생';
    var toStudent = target === '학생 본인';
    var roleKey = opt.roleKey || org.defaultRole;
    var sub = subjectText(opt.subject, opt.subjectCustom);
    var title = roleTitle(roleKey, opt.roleLabel, sub);
    var signature = trim(opt.signature) || defaultSignature({
      academy: academy, roleKey: roleKey, roleLabel: opt.roleLabel,
      subject: opt.subject, subjectCustom: opt.subjectCustom
    });
    var targetLength = Number(opt.length) || 500;
    var warmth = clamp(opt.warmth == null ? 70 : opt.warmth, 10, 100);
    var touch = clamp(opt.touch == null ? 60 : opt.touch, 10, 100);
    var styleKey = STYLES[opt.style] ? opt.style : 'formal';
    var seed = (Number(opt.seed) || 0) + Math.abs(Number(opt.variant) || 0);
    var keywords = (opt.keywords || []).map(function (k) { return trim(k); }).filter(Boolean);
    var quote = trim(opt.quote).replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, '');
    var sibling = trim(opt.sibling);
    var memoIn = trim(opt.text);

    var sample;
    if (trim(opt.sampleText)) {
      sample = {
        id: opt.sampleId || 'my-sample',
        custom: true,
        title: opt.sampleTitle || '내 샘플',
        cat: '내 샘플',
        text: opt.sampleText
      };
    } else {
      sample = sampleById(opt.sampleId) || SAMPLES[0];
    }
    return composeWithSample(sample, {
      orgKey: orgKey, org: org, academy: academy, motto: motto, name: name,
      target: target, toStudent: toStudent, roleKey: roleKey, sub: sub, title: title,
      signature: signature, targetLength: targetLength, warmth: warmth, touch: touch,
      styleKey: styleKey, seed: seed, keywords: keywords, quote: quote,
      sibling: sibling, memoIn: memoIn,
      className: trim(opt.className) || '우리 반'
    });
  }

  function composeWithSample(sample, c) {
    var custom = !!sample.custom;
    var styleKey = c.styleKey;
    var tpl;
    var sampleStyleNote = '';

    if (custom) {
      var ct = customTemplate(sample) || { greetBody: [], close: '', sig: '', styleKind: 'formal' };
      var haeyoStyle = ct.styleKind === 'haeyo';
      var bridge = haeyoStyle
        ? {
          memo: '{{name}}의 요즘 모습은 이렇습니다. {{memo}}',
          quote: '{{when}} {{nameI}} “{{quote}}”라고 말했어요.',
          home: '가정에서도 오늘 하루 어땠는지 한 번만 물어봐 주세요. 아이는 자기 이야기를 들어주는 어른 앞에서 조금씩 달라진답니다.'
        }
        : {
          memo: '{{name}}의 요즘 모습은 이렇습니다. {{memo}}',
          quote: '{{when}} {{nameI}} “{{quote}}”라고 말했습니다.',
          home: '가정에서도 오늘 하루 어땠는지 한 번만 물어봐 주세요. 아이는 자기 이야기를 들어주는 어른 앞에서 조금씩 달라집니다.'
        };
      tpl = {
        greet: ['{{addr}}' + (ct.greetBody && ct.greetBody.length ? '\n\n' + ct.greetBody.join('\n\n') : '')],
        close: [((ct.close || '').trim() ? (ct.close + '\n\n') : '') + (ct.sig || '{{sig}}')],
        sig: ct.sig || '',
        paras: [
          { need: 'memo', prio: 10, t: bridge.memo },
          { need: 'quote', prio: 9, t: bridge.quote },
          { prio: 7, minWarm: 55, t: bridge.home }
        ]
      };
      sampleStyleNote = haeyoStyle ? 'haeyo' : 'formal';
    } else {
      tpl = sample.tpl[styleKey] || sample.tpl.formal;
      if (!sample.tpl[styleKey]) styleKey = 'formal';
    }

    var orgWhen = c.org.when || '수업 중';
    var isClass = c.target === '반 전체';
    var memoOut = c.memoIn ? memoText(c.memoIn, custom && sampleStyleNote === 'haeyo' ? 'guide' : styleKey) : '';

    var ctx = {
      addr: addrLine(c.name, c.toStudent, c.target, c.className),
      name: isClass ? (c.className || '우리 반') : c.name,
      nameEun: isClass ? '아이들은' : (c.name ? J.eun(c.name) : '아이는'),
      nameI: isClass ? '아이들이' : (c.name ? J.i(c.name) : '아이가'),
      nameEul: isClass ? '아이들을' : (c.name ? J.eul(c.name) : '아이를'),
      nameEge: isClass ? '아이들에게' : (c.name ? J.ege(c.name) : '아이에게'),
      nameA: c.name ? J.a(c.name) : '아이야',
      className: c.className || '우리 반',
      classNameEun: J.eun(c.className || '우리 반'),
      classNameEul: J.eul(c.className || '우리 반'),
      academy: c.academy,
      title: c.title,
      motto: c.motto,
      sig: c.signature,
      when: orgWhen,
      subject: c.sub || (c.org.subjectWord || '수업'),
      subjectEun: J.eun(c.sub || (c.org.subjectWord || '수업')),
      memo: memoOut || '요즘 아이의 모습을 조금씩 적어 보내 드립니다.',
      quote: c.quote
    };

    /* 내 샘플이면 이름·문체를 샘플에 맞춘다 */
    var sampleName = '';
    if (custom) {
      sampleName = detectSampleName(sample.text);
      if (sampleName) {
        ['greet', 'close'].forEach(function (k) {
          tpl[k] = tpl[k].map(function (t) { return substituteSampleName(t, sampleName, c.name); });
        });
      }
    }

    /* ---------- 문단 고르기 ---------- */
    var paras = [];
    tpl.paras.forEach(function (p) {
      if (p.need === 'quote' && !c.quote) return;
      if (p.need === 'memo' && !memoOut) return;
      if (p.minWarm && c.warmth < p.minWarm) return;
      if (p.minTouch && c.touch < p.minTouch) return;
      var pr = p.prio == null ? 6 : p.prio;
      var body = p.t;
      // 300자처럼 짧게 쓸 때는 철학 문단을 한 줄로 줄이고 인용은 덜어 낸다
      if (c.targetLength <= 350 && p.need === 'philo') {
        body = SHORT_PHILO[styleKey] || SHORT_PHILO.formal;
        pr = 9;
      }
      if (c.targetLength <= 350 && p.need === 'quote' && pr >= 9) pr = 8;
      paras.push({ t: fillTokens(body, ctx), prio: pr });
    });

    var greet = fillTokens(pickSeed(tpl.greet, c.seed + (c.sibling ? 1 : 0)), ctx);
    var close = tpl.close.length ? fillTokens(pickSeed(tpl.close, c.seed + 1), ctx) : fillTokens('{{sig}}', ctx);

    /* 같은 예시로 여러 명에게 쓸 때 인사·맺음말을 조금씩 비틀어 준다 */
    if (!custom) {
      var vIdx = Math.abs(c.seed);
      var openerCycle = Math.floor(vIdx / Math.max(1, tpl.greet.length));
      var openers = GREET_OPENERS[styleKey] || [];
      if (openers.length && vIdx >= tpl.greet.length) {
        var opener = openers[openerCycle % openers.length];
        var gParts = greet.split('\n\n');
        if (gParts.length > 1 && gParts[1].indexOf(opener) < 0) {
          gParts[1] = gParts[1] + ' ' + opener;
          greet = gParts.join('\n\n');
        }
      }
      var tails = CLOSE_TAILS[styleKey] || [];
      if (tails.length && vIdx >= 2) {
        var tail = tails[openerCycle % tails.length];
        var cParts = close.split('\n\n');
        if (cParts.length && cParts[0].indexOf(tail) < 0) {
          cParts[0] = cParts[0] + ' ' + tail;
          close = cParts.join('\n\n');
        }
      }
    }
    /* 키워드 문단은 맺음말 앞에 */
    var kwText = '';
    if (c.keywords.length) {
      kwText = kwParagraph(c.keywords, custom && sampleStyleNote === 'haeyo' ? 'guide' : styleKey, c.seed);
    }

    function build(list) {
      var body = list.map(function (p) { return p.t; });
      if (kwText) body.push(kwText);
      return greet + '\n\n' + body.join('\n\n') + '\n\n' + close;
    }
    function orderOf(p) { var ix = paras.indexOf(p); return ix < 0 ? 999 : ix; }
    var sorted = paras.slice().sort(function (a, b) { return b.prio - a.prio; });
    var kept = sorted.filter(function (p) { return p.prio >= 9; });
    kept.sort(function (a, b) { return orderOf(a) - orderOf(b); });
    var optional = sorted.filter(function (p) { return p.prio < 9; });
    var text = build(kept);

    // 목표 글자수까지 높은 우선순위 문단부터 더한다
    var i = 0;
    var guard = 0;
    while (guard++ < 40 && charCount(text) < c.targetLength * 0.97 && i < optional.length) {
      var tryList = kept.concat([optional[i]]);
      tryList.sort(function (a, b) { return orderOf(a) - orderOf(b); });
      if (charCount(build(tryList)) <= c.targetLength * 1.12) {
        text = build(tryList);
        kept = tryList;
      }
      i++;
    }
    // 남은 문단 중 들어갈 수 있는 것을 한 번 더 채운다 (짧게 끝나지 않도록)
    guard = 0;
    while (guard++ < 20 && charCount(text) < c.targetLength * 0.95) {
      var cands = optional.filter(function (p) { return kept.indexOf(p) < 0; });
      var picked = null;
      for (var ci = 0; ci < cands.length; ci++) {
        var t2 = kept.concat([cands[ci]]);
        t2.sort(function (a, b) { return orderOf(a) - orderOf(b); });
        if (charCount(build(t2)) <= c.targetLength * 1.12) { picked = t2; break; }
      }
      if (!picked) break;
      kept = picked;
      text = build(kept);
    }

    // 그래도 짧으면 맺음말 앞에 넉넉한 덧붙임 문단을 더한다
    var notes = EXTRA_NOTES[styleKey] || [];
    var ni = 0;
    guard = 0;
    while (guard++ < 6 && charCount(text) < c.targetLength * 0.92 && ni < notes.length) {
      var noteParas = kept.filter(function (p) { return !p.note; });
      var noteItem = { t: fillTokens(notes[ni], ctx), prio: 4, note: true };
      var noteList = noteParas.concat([noteItem]);
      noteList.sort(function (a, b) { return orderOf(a) - orderOf(b); });
      text = build(noteList);
      kept = noteList;
      ni++;
    }
    // 너무 길면 낮은 우선순위 문단부터 덜어 낸다
    guard = 0;
    while (guard++ < 40 && charCount(text) > c.targetLength * 1.12) {
      var drop = kept.filter(function (p) { return p.prio < 9; })
        .sort(function (a, b) { return a.prio - b.prio; })[0];
      if (!drop) break;
      kept = kept.filter(function (p) { return p !== drop; });
      text = build(kept);
    }

    text = text.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    var body = text.split('\n\n').slice(1, -1).join('\n\n');

    var included = c.keywords.filter(function (k) { return text.indexOf(k) >= 0; });

    return {
      text: text,
      body: body,
      paragraphs: body.split(/\n{2,}/).filter(Boolean),
      chars: charCount(text),
      targetLength: c.targetLength,
      sampleId: sample.id,
      sampleTitle: sample.title,
      sampleCustom: custom,
      sampleStyleNote: sampleStyleNote,
      meta: {
        name: c.name,
        target: c.target,
        subject: c.sub,
        warmth: c.warmth,
        touch: c.touch,
        academy: c.academy,
        motto: c.motto,
        org: c.orgKey,
        role: c.roleKey,
        roleLabel: c.title,
        style: styleKey,
        styleLabel: STYLES[styleKey].label,
        engine: 'basic',
        variant: c.seed
      },
      keywords: c.keywords,
      includedKeywords: included,
      missingKeywords: c.keywords.filter(function (k) { return included.indexOf(k) < 0; })
    };
  }

  function detectSampleName(text) {
    var m = String(text || '').match(/^\s*([가-힣]{2,4})(?:이|가)?\s*(?:어머님|어머니|학부모님|부모님|엄마)?\s*께/m);
    return m ? m[1] : '';
  }

  /* --------------------------------------------------------------
     AI가 써 준 글 다듬기 (제목·별표·서명 정리)
  -------------------------------------------------------------- */
  function normalizeAiText(raw) {
    var t = String(raw || '').replace(/\r\n?/g, '\n').trim();
    t = t.replace(/^```[a-zA-Z]*\s*\n?/, '').replace(/\n?```\s*$/, '').trim();
    t = t.replace(/^﻿/, '');
    t = t.replace(/^\s{0,3}#{1,6}\s*/gm, '');
    t = t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1$2');
    t = t.replace(/^\s*[-—]{3,}\s*$/gm, '');
    t = t.replace(/^\s*>\s?/gm, '');
    t = t.replace(/\n{3,}/g, '\n\n').trim();
    t = t.replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, '').trim();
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
    var title = roleTitle(roleKey, opt.roleLabel, sub);
    var target = opt.target || '재원생';
    var toStudent = target === '학생 본인';
    var keywords = (opt.keywords || []).map(function (k) { return trim(k); }).filter(Boolean);
    var targetLength = Number(opt.length) || 500;

    var expected = addrLine(name, toStudent, target, trim(opt.className) || '우리 반');
    var firstLine = text.split('\n')[0].trim();
    if (!/께\s*$|에게\s*$/.test(firstLine)) {
      text = expected + '\n\n' + text;
    } else {
      var lines = text.split('\n');
      lines[0] = expected;
      text = lines.join('\n');
    }
    var sig = trim(opt.signature) || defaultSignature({
      academy: academy, roleKey: roleKey, roleLabel: opt.roleLabel,
      subject: opt.subject, subjectCustom: opt.subjectCustom
    });
    var lastLine = text.split('\n').filter(function (l) { return l.trim(); }).pop() || '';
    if (lastLine.indexOf('드림') < 0 && lastLine.indexOf('올림') < 0) {
      text = text + '\n\n' + sig;
    }
    text = text.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

    var lines2 = text.split('\n');
    lines2.shift();
    var bodyLines = lines2.join('\n').replace(/^\n+/, '').trim().split('\n');
    while (bodyLines.length && !bodyLines[bodyLines.length - 1].trim()) bodyLines.pop();
    var last = bodyLines.length ? bodyLines[bodyLines.length - 1].trim() : '';
    if (last.indexOf('드림') >= 0 || last.indexOf('올림') >= 0) bodyLines.pop();
    var body = bodyLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    var included = keywords.filter(function (k) { return text.indexOf(k) >= 0; });

    return {
      text: text,
      body: body,
      paragraphs: body.split(/\n{2,}/).filter(Boolean),
      chars: charCount(text),
      targetLength: targetLength,
      sampleId: opt.sampleId || '',
      sampleTitle: opt.sampleTitle || '',
      meta: {
        name: name,
        target: target,
        subject: sub,
        warmth: clamp(opt.warmth == null ? 70 : opt.warmth, 10, 100),
        touch: clamp(opt.touch == null ? 60 : opt.touch, 10, 100),
        academy: academy,
        motto: motto,
        org: opt.org || 'academy',
        role: roleKey,
        roleLabel: title,
        style: opt.style || 'formal',
        styleLabel: (STYLES[opt.style] || STYLES.formal).label,
        engine: 'ai',
        variant: opt.variant || 0
      },
      keywords: keywords,
      includedKeywords: included,
      missingKeywords: keywords.filter(function (k) { return included.indexOf(k) < 0; })
    };
  }

  /* --------------------------------------------------------------
     내보내기
  -------------------------------------------------------------- */
  global.LetterEngine = {
    SAMPLES: SAMPLES,
    ORGS: ORGS,
    ROLES: ROLES,
    STYLES: STYLES,
    DEFAULT_MEMO: DEFAULT_MEMO,
    sampleById: sampleById,
    compose: compose,
    fromText: fromText,
    memoText: memoText,
    detectName: detectName,
    detectSampleName: detectSampleName,
    detectStyleOf: detectStyleOf,
    charCount: charCount,
    subjectText: subjectText,
    roleTitle: roleTitle,
    defaultSignature: defaultSignature,
    defaultMotto: defaultMotto,
    particles: J
  };
})(window);
