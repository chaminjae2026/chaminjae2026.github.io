/* ============================================================
   참인재미래교육협회 — 전국 지역본부 예시 (2026-11-29)
   ------------------------------------------------------------
   · 이 파일 하나가 지역본부 예시의 설정 창구입니다.
     - branch/index.html?<b>id=gangnam</b> 처럼 주소에 지역 코드를 붙이면
       그 지역의 예시 화면이 열립니다.
     - 정식 협약을 맺으면 아래 REGISTRY 의 그 지역 줄에서
       <b>org(협력기관명) · head(본부장 성함) · email(수신 이메일)</b>
       세 값만 채우면 됩니다. 세 값이 모두 채워지면 같은 페이지가
       그대로 실운영 화면으로 바뀝니다(예시 띠가 사라집니다).
     - 별도 도메인을 붙이고 싶을 때는 그대로 CNAME·DNS 만 연결하면
       같은 화면이 그 주소로 열립니다.
   · 지역을 새로 늘릴 때: REGISTRY 에 한 줄 추가 + index.html 의
     지역 칩에 한 줄 추가. (그 밖에 고칠 곳은 없습니다)
   ============================================================ */
(function () {
  'use strict';

  /* ── 지역 묶음 ──────────────────────────────────────── */
  var REGIONS = {
    seoul: {
      label: '서울지역',
      hq: '서울지역본부',
      place: '서울특별시',
      count: '25개 자치구',
      lead: '걸어서 닿는 동네 안에서, 아이와 가정이 마음을 내려놓을 자리를 만듭니다.'
    },
    gyeonggi: {
      label: '경기지역',
      hq: '경기지역본부',
      place: '경기도',
      count: '10개 대표 권역',
      lead: '넓은 생활권 안에서 아이와 가정이 오가기 쉬운 자리에 지역본부를 섭니다.'
    },
    busan: {
      label: '부산지역',
      hq: '부산본부',
      place: '부산광역시',
      count: '8개 권역',
      lead: '부산본부(최금옥 본부장)와 함께 영남권의 지역 사업을 이어 갑니다.',
      note: '부산지역은 최금옥 부산본부장님이 지역 사업을 총괄하며, 지역본부는 그 아래에서 아이와 가정을 만납니다.'
    }
  };

  /* ── 지역본부 목록 ──────────────────────────────────────
     org · head · email 이 비어 있으면 ‘협약 시 등록’으로 표시되고,
     세 값이 모두 채워지면 그 지역 페이지가 실운영으로 바뀝니다.
     page 가 있으면 그 주소로 넘깁니다(이미 만든 전용 페이지). */
  var REGISTRY = {
    /* ── 서울 25개 자치구 ── */
    gangnam:     { label: '강남구',   region: 'seoul' },
    gangdong:    { label: '강동구',   region: 'seoul' },
    gangbuk:     { label: '강북구',   region: 'seoul' },
    gangseo:     { label: '강서구',   region: 'seoul' },
    gwanak:      { label: '관악구',   region: 'seoul',
                   org: '쏘윌아이', email: 'soowill.gwanak@example.com',
                   page: '../gwanak/', note: '제2호 협력기관 · 쏘윌아이 예시 페이지' },
    gwangjin:    { label: '광진구',   region: 'seoul' },
    guro:        { label: '구로구',   region: 'seoul' },
    geumcheon:   { label: '금천구',   region: 'seoul' },
    nowon:       { label: '노원구',   region: 'seoul' },
    dobong:      { label: '도봉구',   region: 'seoul' },
    dongdaemun:  { label: '동대문구', region: 'seoul' },
    dongjak:     { label: '동작구',   region: 'seoul' },
    mapo:        { label: '마포구',   region: 'seoul' },
    seodaemun:   { label: '서대문구', region: 'seoul' },
    seocho:      { label: '서초구',   region: 'seoul' },
    seongdong:   { label: '성동구',   region: 'seoul' },
    seongbuk:    { label: '성북구',   region: 'seoul' },
    songpa:      { label: '송파구',   region: 'seoul' },
    yangcheon:   { label: '양천구',   region: 'seoul' },
    yeongdeungpo:{ label: '영등포구', region: 'seoul' },
    yongsan:     { label: '용산구',   region: 'seoul' },
    eunpyeong:   { label: '은평구',   region: 'seoul' },
    jongno:      { label: '종로구',   region: 'seoul' },
    junggu:      { label: '중구',     region: 'seoul' },
    jungnang:    { label: '중랑구',   region: 'seoul', note: '협회 본부 소재지' },

    /* ── 경기 10개 대표 권역 ── */
    suwon:       { label: '수원',      region: 'gyeonggi' },
    seongnam:    { label: '성남·분당', region: 'gyeonggi' },
    yongin:      { label: '용인',      region: 'gyeonggi' },
    goyang:      { label: '고양·일산', region: 'gyeonggi' },
    bucheon:     { label: '부천',      region: 'gyeonggi' },
    anyang:      { label: '안양',      region: 'gyeonggi' },
    hwaseong:    { label: '화성·동탄', region: 'gyeonggi' },
    namyangju:   { label: '남양주',    region: 'gyeonggi' },
    pyeongtaek:  { label: '평택',      region: 'gyeonggi' },
    uijeongbu:   { label: '의정부',    region: 'gyeonggi' },

    /* ── 부산 8개 권역 ── */
    haeundae:    { label: '해운대구',  region: 'busan' },
    suyeong:     { label: '수영구',    region: 'busan' },
    dongnae:     { label: '동래구',    region: 'busan' },
    busanjin:    { label: '부산진구',  region: 'busan' },
    namgu:       { label: '남구',      region: 'busan' },
    yeonje:      { label: '연제구',    region: 'busan' },
    saha:        { label: '사하구',    region: 'busan' },
    bukgu:       { label: '북구',      region: 'busan' }
  };

  window.BRANCH_REGISTRY = REGISTRY;
  window.BRANCH_REGIONS = REGIONS;

  /* ── 도우미 ─────────────────────────────────────────── */
  function text(el, value) {
    if (el) el.textContent = value;
  }
  function html(el, value) {
    if (el) el.innerHTML = value;
  }
  function find(sel) {
    return document.querySelector(sel);
  }

  /* 정식 협약으로 세 값이 모두 채워졌는지 */
  function isLive(b) {
    return !!(b && b.org && b.head && b.email);
  }

  /* 다른 화면(survey.html · weekly.html)이 쓰는 지역본부 정보 */
  function brief(key) {
    var b = REGISTRY[key];
    if (!b) return null;
    var r = REGIONS[b.region] || {};
    return {
      key: key,
      label: b.label,
      region: b.region,
      place: (r.place || '') + ' ' + b.label,
      hq: r.hq || '',
      name: b.label + ' 지역본부',
      org: b.org || '',
      head: b.head || '',
      email: b.email || '',
      live: isLive(b)
    };
  }

  window.branchBrief = function (key) {
    return brief(String(key || '').trim().toLowerCase());
  };

  /* ── branch/index.html 그리기 ───────────────────────── */
  function paint(id, b) {
    var r = REGIONS[b.region] || REGIONS.seoul;
    var live = isLive(b);
    var name = b.label + ' 지역본부';
    var org = b.org || '협약 시 등록';
    var head = b.head || '협약 시 등록';
    var email = b.email || '협약 시 연결';

    document.documentElement.classList.toggle('is-live', live);
    document.title = (live ? '' : '[예시 미리보기] ') + name + ' | 참인재미래교육협회';

    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content',
        '참인재미래교육협회 ' + name + ' ' + (live ? '안내' : '예시') + ' 페이지입니다. ' +
        r.label + '의 아이와 가정을 가장 가까운 자리에서 만나는 지역본부 소개와 4대 프로그램, ' +
        '나눔 상담·첫 상담 설문 미리보기를 담았습니다.');
    }

    /* 예시 띠 / 머리글 */
    text(find('#bp-bar-tag'), live ? '지역본부' : '예시 미리보기');
    html(find('#bp-bar-text'),
      live
        ? '<b>' + name + '</b> — ' + org + '과 함께 ' + b.label + '의 아이와 가정을 만납니다.'
        : '<b>참인재미래교육협회 × ' + b.label + ' 지역본부</b> — 협약을 앞두고 미리 보여 드리는 예시 페이지입니다. 실제 운영 화면이 아닙니다.');
    text(find('#bp-brand-name'), name);
    text(find('#bp-brand-en'), '참인재미래교육협회 × ' + org);
    text(find('#bp-eyebrow'), (live ? '' : '예시 미리보기 · ') + r.hq);

    html(find('#bp-title'),
      b.label + '의 아이와 가정을,<br>가장 가까운 자리에서<br><span class="accent">함께 걷습니다.</span>');

    text(find('#bp-lead'),
      names(b) + '는 참인재미래교육협회의 프로그램과 평생동행, 나눔 상담을 ' + b.label +
      '의 아이들에게 그대로 옮겨 놓는 지역 거점입니다. 처음에는 온라인 설문으로 편지형 결과지를 받아 보시는 ' +
      '가벼운 시작부터 — 대면상담은 원하실 때 지역 기관과 본부를 함께 잇습니다. 협약을 맺으면 이 화면처럼 ' +
      '지역본부 전용 페이지와 온라인 결과지 창구를 함께 갖게 됩니다.');

    /* 대문 아래 네 칸 */
    text(find('#bp-fact-place'), r.place + ' ' + b.label);
    text(find('#bp-fact-hq'), r.hq);
    text(find('#bp-fact-org'), org);
    text(find('#bp-fact-state'), live ? '운영 중' : '예시 미리보기');

    /* 지역본부 한눈에 */
    text(find('#bp-card-hq'), r.hq);
    text(find('#bp-card-place'), r.place + ' ' + b.label);
    text(find('#bp-card-org'), org);
    text(find('#bp-card-head'), head);
    text(find('#bp-card-email'), email);
    text(find('#bp-card-state'), live ? '운영 중' : '협약 전 · 예시 화면');
    text(find('#bp-card-note'), b.note || r.note || '기관명·본부장 성함·수신 이메일은 협약하면서 채워집니다.');

    /* 4대 프로그램 · 평생동행의 지역 문장 */
    text(find('#bp-local-1'), b.label + ' 아이들이 같은 문장을 함께 쓰는 필사 노트로 시작할 수 있습니다.');
    text(find('#bp-local-2'), b.label + '에서는 주말 오후 보드게임 교실로 열어, 학원을 다니지 않는 아이도 문을 두드릴 수 있게 합니다.');
    text(find('#bp-local-3'), b.label + ' 부모님들이 서로의 이야기를 나누는 자리를 한 달에 한 번 마련합니다.');
    text(find('#bp-local-4'), b.label + ' 지역의 나눔 상담과 후원 연계로, 형편이 어려운 아이도 같은 프로그램에 설 수 있게 합니다.');
    text(find('#bp-local-5'), b.label + ' 학생마다 별칭 코드를 하나씩 두고, 그 기록을 지역본부에서 이어서 봅니다.');

    /* 온라인 결과지 · 주간 기록 미리보기 — 대문·심플한 시작 띠의 버튼도 같은 주소로 */
    var survey = find('#bp-survey-link');
    if (survey) survey.href = '../survey.html?branch=demo&region=' + id;
    var weekly = find('#bp-weekly-link');
    if (weekly) weekly.href = '../weekly.html?branch=demo&region=' + id + '&week=1';
    var heroSurvey = find('#bp-hero-survey');
    if (heroSurvey) heroSurvey.href = '../survey.html?branch=demo&region=' + id;
    var simpleSurvey = find('#bp-simple-survey');
    if (simpleSurvey) simpleSurvey.href = '../survey.html?branch=demo&region=' + id;
    var navSurvey = find('#bp-nav-survey');
    if (navSurvey) navSurvey.href = '../survey.html?branch=demo&region=' + id;
    text(find('#bp-mail-title'), head === '협약 시 등록' ? '본부장 (협약 시 등록)' : head + ' 본부장');
    text(find('#bp-mail-address'), live ? email : '전용 이메일 (협약 시 연결)');
    text(find('#bp-weekly-owner'), live ? email : '전용 이메일 (협약 시 연결)');

    /* 개통 안내 */
    text(find('#bp-open-title'), b.label + ' 지역본부 개통 안내');
    html(find('#bp-open-text'),
      '정식 협약 시 <b>기관명 · 본부장 성함 · 수신 이메일</b> 세 가지만 등록하면 ' +
      '<b>같은 날</b> 이 화면이 ' + b.label + ' 지역본부의 전용 페이지로 열립니다. ' +
      '원하시면 별도 도메인(chaminjae.or.kr 같은 주소)을 연결해 지역본부 이름으로 안내하실 수 있습니다.');

    /* 문의 띠 · 바닥글 */
    html(find('#bp-contact-title'), name + '로 함께 걷고 싶으시면,<br>편하게 이야기 나눠 주세요.');
    text(find('#bp-foot-copy'), '© 2026 참인재미래교육협회(Chaminjae Future Education Association). All rights reserved. ' +
      '본 사이트의 콘텐츠, 교육 커리큘럼, 설문·진단 문항 및 디자인의 무단 복제·배포·유사 도용을 금합니다. · ' +
      name + (live ? '' : ' 예시 페이지'));
    html(find('#bp-demo-foot'),
      '<b>' + (live ? '지역본부 안내' : '예시 미리보기 안내') + '</b> — 이 페이지는 참인재미래교육협회 ' + name +
      (live ? '의 안내 페이지입니다.' : '를 협약 앞두고 미리 보여 드리는 예시 화면입니다.') +
      (live ? '' : ' 협력기관명·본부장 성함·전용 이메일은 협약하면서 실제 정보로 채워지며, 지금 화면의 예시 이메일 주소로는 어떤 메일도 발송되지 않습니다.') +
      ' 디자인·컨셉·공통 문구의 수정 권한은 협회 본부(회장)에게만 있습니다.');

    /* 같은 지역 묶음의 다른 지역으로 가는 길 */
    var back = find('#bp-back');
    if (back) back.href = '../index.html#region-' + b.region;
  }

  function names(b) {
    return b.label + ' 지역본부';
  }

  function showMissing(id) {
    var box = find('#bp-missing');
    var main = find('#bp-main');
    if (main) main.hidden = true;
    text(find('#bp-missing-id'), id || '(지역 코드 없음)');
    if (box) box.hidden = false;
    document.title = '지역을 찾지 못했습니다 | 참인재미래교육협회';
  }

  function init() {
    var root = document.getElementById('branch-page');
    if (!root) return;

    var id = '';
    try {
      id = (new URLSearchParams(location.search).get('id') || '').trim().toLowerCase();
    } catch (e) { id = ''; }

    var b = REGISTRY[id];
    if (!b) { showMissing(id); return; }
    if (b.page) { location.replace(b.page); return; }

    paint(id, b);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
