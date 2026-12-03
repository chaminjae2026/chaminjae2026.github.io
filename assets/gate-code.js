/* ============================================================
   참인재미래교육협회 — 사전 설문 인증 코드 (2026-12-03)

   서버 없이(GitHub Pages 정적 사이트) 매번 새 코드를 만들고,
   그 코드가 우리가 발급한 형식인지 검사하는 작은 도구입니다.

   코드 모양   NW-7K3Q-9C
               └┬┘ └─┬─┘ └┬┘
                │    │    └─ 검증 두 자리 (앞부분으로 계산한 체크섬)
                │    └────── 무작위 네 자리 (32가지 글자)
                └─────────── 지역 구분 (CMJ 본점 · NW 노원 · BC 부천)

   · 글자표에서 O·0·I·1처럼 눈으로 헷갈리는 글자는 뺐습니다.
   · 발급기는 code-issue.html, 검사는 survey.js 가 같은 파일을 씁니다.
     두 곳이 같은 파일을 쓰므로 체크섬이 어긋날 일이 없습니다.
   · 지역을 늘릴 때는 아래 PREFIXES 에 한 줄만 더하면 됩니다.
     (survey.html · code-issue.html 이 이 파일을 먼저 읽습니다)
   ============================================================ */
(function (global) {
  'use strict';

  var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; /* 32자 — O·0·I·1 제외 */

  var PREFIXES = {
    CMJ: { name: '협회 본점', short: '본점', region: '중랑구 사무국' },
    NW:  { name: '노원지역본부', short: '노원', region: '서울 노원구' },
    BC:  { name: '부천지역본부', short: '부천', region: '경기 부천시' }
  };

  /* FNV-1a 32비트 — 같은 앞부분이면 늘 같은 두 글자가 나옵니다. */
  function hash32(text) {
    var h = 0x811c9dc5;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  function checksumOf(prefix, body) {
    var h = hash32(prefix + '-' + body);
    var a = ALPHABET.charAt(h & 31);
    var b = ALPHABET.charAt((h >>> 5) & 31);
    return a + b;
  }

  function randomBody(n) {
    var out = '';
    var i;
    if (global.crypto && global.crypto.getRandomValues) {
      var buf = new Uint8Array(n);
      global.crypto.getRandomValues(buf);
      for (i = 0; i < n; i++) out += ALPHABET.charAt(buf[i] % ALPHABET.length);
    } else {
      for (i = 0; i < n; i++) out += ALPHABET.charAt(Math.floor(Math.random() * ALPHABET.length));
    }
    return out;
  }

  /* 새 코드 한 개. body 를 넘기면 그 자리만 바꿔 씁니다(시험용). */
  function make(prefix, body) {
    var p = String(prefix || 'CMJ').toUpperCase();
    if (!PREFIXES[p]) p = 'CMJ';
    var b = /^[A-Z0-9]{4}$/.test(String(body || '').toUpperCase())
      ? String(body).toUpperCase()
      : randomBody(4);
    return p + '-' + b + '-' + checksumOf(p, b);
  }

  /* 입력한 코드를 다듬고 검사합니다. 맞으면 'NW-7K3Q-9C' 꼴로 돌려주고, 아니면 ''. */
  function normalize(raw) {
    var s = String(raw === undefined || raw === null ? '' : raw)
      .replace(/[\s\u00A0\u3000\-_]+/g, '')
      .toUpperCase();
    var m = /^([A-Z]{2,4})([A-Z0-9]{4})([A-Z0-9]{2})$/.exec(s);
    if (!m) return '';
    var prefix = m[1];
    var body = m[2];
    var cc = m[3];
    if (!PREFIXES[prefix]) return '';
    if (checksumOf(prefix, body) !== cc) return '';
    return prefix + '-' + body + '-' + cc;
  }

  /* 코드가 어느 지역 것인지 */
  function prefixOf(code) {
    var norm = normalize(code);
    if (!norm) return '';
    return norm.split('-')[0];
  }

  function infoOf(code) {
    var p = prefixOf(code);
    if (!p) return null;
    return PREFIXES[p];
  }

  global.CJGateCode = {
    make: make,
    normalize: normalize,
    prefixOf: prefixOf,
    infoOf: infoOf,
    prefixes: PREFIXES,
    alphabet: ALPHABET,
    checksumOf: checksumOf
  };
})(window);
