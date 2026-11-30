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
      count: '13개 거점',
      lead: '넓은 생활권 안에서 아이와 가정이 오가기 쉬운 자리에 지역본부를 섭니다. 부천은 임유정 본부장 아래 원미구·소사구·오정구 지역장 거점이 함께 운영됩니다.'
    },
    busan: {
      label: '부산지역',
      hq: '부산본부',
      place: '부산광역시',
      count: '8개 권역',
      lead: '부산본부(최금옥 본부장)와 함께 영남권의 지역 사업을 이어 갑니다.',
      note: '부산지역은 최금옥 부산본부장님이 지역 사업을 총괄하며, 지역본부는 그 아래에서 아이와 가정을 만납니다.'
    },

    /* ── 2026-11-30 전국 시·도 거점 확장 ──
       제주 지역본부장 섭외를 포함해 전국 17개 시·도의 거점을 탭에 올렸습니다.
       여기 없는 지역은 ‘협약 시 등록’으로 표시되고, 기관명·본부장·이메일을
       REGISTRY 에 채우면 그대로 실운영 화면이 됩니다. */
    incheon: {
      label: '인천지역',
      hq: '인천지역본부',
      place: '인천광역시',
      count: '8구 · 2군 · 10개 거점',
      lead: '서해를 끼고 이어진 생활권마다 지역 거점이 서서, 아이와 가정이 가까운 자리에서 마음을 내려놓게 합니다. 인천지역은 8개 구와 2개 군(옹진)마다 구·군 지역장 거점을 두어, 시·도 본부장과 구·군 지역장이 역할을 나누어 오래 동행합니다.'
    },
    gangwon: {
      label: '강원지역',
      hq: '강원지역본부',
      place: '강원특별자치도',
      count: '4개 권역',
      lead: '산과 바다 사이 넓은 생활권을 잇는 자리마다 지역 거점을 엽니다. 먼 곳일수록 온라인 결과지가 먼저 손을 내밉니다.'
    },
    chungcheong: {
      label: '충청·대전·세종',
      hq: '충청·대전·세종 지역본부',
      place: '충청권',
      count: '6개 권역',
      lead: '대전·세종과 충북·충남의 생활권을 한데 묶어, 아이와 가정이 오가기 쉬운 자리부터 지역본부를 엽니다.'
    },
    jeolla: {
      label: '전라·광주',
      hq: '전라·광주 지역본부',
      place: '전라권',
      count: '5개 권역',
      lead: '광주와 전북·전남의 아이와 가정을 만나는 지역 거점입니다. 지역 기관과 본부가 함께 상담과 4대 프로그램을 이어 갑니다.'
    },
    gyeongsang: {
      label: '경상·대구·울산',
      hq: '경상·대구·울산 지역본부',
      place: '경상권',
      count: '7개 권역',
      lead: '대구·울산과 경북·경남의 생활권마다 지역본부가 섭니다. 부산 8개 구는 부산지역으로 따로 모았습니다.'
    },
    jeju: {
      label: '제주지역',
      hq: '제주지역본부',
      place: '제주특별자치도',
      count: '2개 권역',
      lead: '제주시와 서귀포시, 섬의 두 생활권을 잇는 지역 거점입니다. 먼 거리만큼 온라인 결과지와 사전 예약제 상담이 먼저 만납니다.'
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
    nowon:       { label: '노원구',   region: 'seoul',
                   name: '노원지역본부',
                   org: '참인재미래교육협회 노원지역본부', head: '김건희',
                   email: 'na700101@naver.com',
                   place: '서울 노원구 (온라인 · 사전 예약제 운영)',
                   note: '서울 노원 · 참인재미래교육협회 노원지역본부는 김건희 본부장이 맡아 온라인 설문과 사전 예약제 상담으로 노원의 아이와 가정을 만납니다. 별도 교육기관 없이 협회가 직접 여는 거점이며, 나눔 상담 신청과 온라인 결과지는 본부장님 메일(na700101@naver.com)과 협회 공식 메일로 함께 접수됩니다.' },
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
    bucheon:     { label: '부천',      region: 'gyeonggi', place: '경기도 부천시',
                   org: '정직수학보습학원', head: '임유정',
                   email: 'studyroom777@naver.com',
                   blog: 'https://blog.naver.com/studyroom777',
                   children: ['bucheon-wonmi', 'bucheon-sosa', 'bucheon-ojeong'],
                   note: '경기 부천 · 제3호 협력기관 정직수학보습학원(임유정 본부장)과 함께 여는 지역본부입니다. 부천본부(임유정 본부장) 아래 원미구·소사구·오정구 지역장 거점이 함께 운영되며, 나눔 상담 신청과 온라인 결과지는 본부장님 메일(studyroom777@naver.com)과 협회 공식 메일로 함께 접수됩니다.' },
    anyang:      { label: '안양',      region: 'gyeonggi' },
    hwaseong:    { label: '화성·동탄', region: 'gyeonggi' },
    namyangju:   { label: '남양주',    region: 'gyeonggi' },
    pyeongtaek:  { label: '평택',      region: 'gyeonggi' },
    uijeongbu:   { label: '의정부',    region: 'gyeonggi' },

    /* ── 경기 부천 — 구 단위 지역장 거점 (2026-11-30)
       부천본부(정직수학보습학원 · 임유정 본부장) 아래에서
       원미·소사·오정 세 구의 지역장 거점이 함께 운영됩니다.
       기관명·지역장 성함·이메일을 채우면 그 구의 실운영 화면이 됩니다. */
    'bucheon-wonmi':  { label: '원미구', region: 'gyeonggi', tier: 'district', parent: 'bucheon',
                        name: '부천 원미구 지역본부', place: '경기도 부천시 원미구',
                        note: '경기 부천 · 부천본부(임유정 본부장) 아래 원미구 지역장 거점입니다. 나눔 상담 신청과 온라인 결과지는 부천본부와 협회가 함께 접수합니다.' },
    'bucheon-sosa':   { label: '소사구', region: 'gyeonggi', tier: 'district', parent: 'bucheon',
                        name: '부천 소사구 지역본부', place: '경기도 부천시 소사구',
                        note: '경기 부천 · 부천본부(임유정 본부장) 아래 소사구 지역장 거점입니다. 나눔 상담 신청과 온라인 결과지는 부천본부와 협회가 함께 접수합니다.' },
    'bucheon-ojeong': { label: '오정구', region: 'gyeonggi', tier: 'district', parent: 'bucheon',
                        name: '부천 오정구 지역본부', place: '경기도 부천시 오정구',
                        note: '경기 부천 · 부천본부(임유정 본부장) 아래 오정구 지역장 거점입니다. 나눔 상담 신청과 온라인 결과지는 부천본부와 협회가 함께 접수합니다.' },

    /* ── 부산 8개 권역 ── */
    haeundae:    { label: '해운대구',  region: 'busan' },
    suyeong:     { label: '수영구',    region: 'busan' },
    dongnae:     { label: '동래구',    region: 'busan' },
    busanjin:    { label: '부산진구',  region: 'busan' },
    namgu:       { label: '남구',      region: 'busan' },
    yeonje:      { label: '연제구',    region: 'busan' },
    saha:        { label: '사하구',    region: 'busan' },
    bukgu:       { label: '북구',      region: 'busan' },

    /* ── 인천 8구 · 2군 — 10개 지역장 거점 (2026-11-30 개편)
       기존 5개 권역을 구·군 단위 10개 거점으로 나누고,
       시·도 본부장 아래 구·군 지역장이 현장 상담과 후원 파트너를 잇습니다. */
    'incheon-junggu': { label: '중구', region: 'incheon', tier: 'district', name: '인천 중구 지역본부', place: '인천광역시 중구',
                        note: '인천 중구 · 인천지역본부 아래 구 단위 지역장 거점입니다. 월미도·개항장 일대의 아이와 가정을 만납니다.' },
    'incheon-donggu': { label: '동구', region: 'incheon', tier: 'district', name: '인천 동구 지역본부', place: '인천광역시 동구',
                        note: '인천 동구 · 인천지역본부 아래 구 단위 지역장 거점입니다.' },
    michuhol:         { label: '미추홀구', region: 'incheon', tier: 'district', name: '인천 미추홀구 지역본부', place: '인천광역시 미추홀구',
                        note: '인천 미추홀구 · 인천지역본부 아래 구 단위 지역장 거점입니다.' },
    yeonsu:           { label: '연수구', region: 'incheon', tier: 'district', name: '인천 연수구 지역본부', place: '인천광역시 연수구',
                        note: '인천 연수구 · 인천지역본부 아래 구 단위 지역장 거점입니다. 송도국제도시의 아이와 가정을 만납니다.' },
    namdong:          { label: '남동구', region: 'incheon', tier: 'district', name: '인천 남동구 지역본부', place: '인천광역시 남동구',
                        note: '인천 남동구 · 인천지역본부 아래 구 단위 지역장 거점입니다.' },
    bupyeong:         { label: '부평구', region: 'incheon', tier: 'district', name: '인천 부평구 지역본부', place: '인천광역시 부평구',
                        note: '인천 부평구 · 인천지역본부 아래 구 단위 지역장 거점입니다.' },
    gyeyang:          { label: '계양구', region: 'incheon', tier: 'district', name: '인천 계양구 지역본부', place: '인천광역시 계양구',
                        note: '인천 계양구 · 인천지역본부 아래 구 단위 지역장 거점입니다.' },
    'incheon-seo':    { label: '서구', region: 'incheon', tier: 'district', name: '인천 서구 지역본부', place: '인천광역시 서구',
                        note: '인천 서구 · 인천지역본부 아래 구 단위 지역장 거점입니다. 청라·검단의 아이와 가정을 만납니다.' },
    ganghwa:          { label: '강화군', region: 'incheon', tier: 'district', name: '인천 강화군 지역본부', place: '인천광역시 강화군',
                        note: '인천 강화군 · 인천지역본부 아래 군 단위 지역장 거점입니다. 섬·농어촌 지역이라 온라인 설문과 결과지가 먼저 아이와 가정을 만납니다.' },
    ongjin:           { label: '옹진군', region: 'incheon', tier: 'district', name: '인천 옹진군 지역본부', place: '인천광역시 옹진군',
                        note: '인천 옹진군 · 인천지역본부 아래 군 단위 지역장 거점입니다. 섬 지역이라 온라인 설문과 결과지가 먼저 아이와 가정을 만납니다.' },

    /* ── 인천 개편 전 5개 권역 — 하위 호환(예전 링크가 열리도록)
       예전 주소(branch/?id=incheon_namdong 등)로 들어오면 아래 구·군 거점으로 넘깁니다. */
    incheon_namdong:  { label: '남동·연수', region: 'incheon', alias: 'namdong', place: '인천광역시 남동구 · 연수구' },
    incheon_bupyeong: { label: '부평·계양', region: 'incheon', alias: 'bupyeong', place: '인천광역시 부평구 · 계양구' },
    incheon_seo:      { label: '서구·청라', region: 'incheon', alias: 'incheon-seo', place: '인천광역시 서구 · 청라국제도시' },
    incheon_jung:     { label: '미추홀·중구', region: 'incheon', alias: 'michuhol', place: '인천광역시 미추홀구 · 중구' },
    incheon_yeongjong:{ label: '영종·강화', region: 'incheon', alias: 'ganghwa', place: '인천광역시 영종도 · 강화군' },

    /* ── 강원 4개 권역 ── */
    chuncheon:   { label: '춘천', region: 'gangwon', place: '강원특별자치도 춘천시' },
    wonju:       { label: '원주', region: 'gangwon', place: '강원특별자치도 원주시' },
    gangneung:   { label: '강릉', region: 'gangwon', place: '강원특별자치도 강릉시' },
    sokcho:      { label: '속초·동해·삼척', region: 'gangwon', place: '강원특별자치도 속초시 · 동해시 · 삼척시' },

    /* ── 충청·대전·세종 6개 권역 ── */
    daejeon:     { label: '대전', region: 'chungcheong', place: '대전광역시' },
    sejong:      { label: '세종', region: 'chungcheong', place: '세종특별자치시' },
    cheongju:    { label: '청주', region: 'chungcheong', place: '충청북도 청주시' },
    chungju:     { label: '충주·제천', region: 'chungcheong', place: '충청북도 충주시 · 제천시' },
    cheonan:     { label: '천안·아산', region: 'chungcheong', place: '충청남도 천안시 · 아산시' },
    seosan:      { label: '서산·당진', region: 'chungcheong', place: '충청남도 서산시 · 당진시' },

    /* ── 전라·광주 5개 권역 ── */
    gwangju:     { label: '광주', region: 'jeolla', place: '광주광역시' },
    jeonju:      { label: '전주', region: 'jeolla', place: '전북특별자치도 전주시' },
    iksan:       { label: '익산·군산', region: 'jeolla', place: '전북특별자치도 익산시 · 군산시' },
    yeosu:       { label: '여수·순천·광양', region: 'jeolla', place: '전라남도 여수시 · 순천시 · 광양시' },
    mokpo:       { label: '목포·나주', region: 'jeolla', place: '전라남도 목포시 · 나주시' },

    /* ── 경상·대구·울산 7개 권역 ── */
    daegu:       { label: '대구', region: 'gyeongsang', place: '대구광역시' },
    ulsan:       { label: '울산', region: 'gyeongsang', place: '울산광역시' },
    pohang:      { label: '포항·경주', region: 'gyeongsang', place: '경상북도 포항시 · 경주시' },
    gumi:        { label: '구미·안동', region: 'gyeongsang', place: '경상북도 구미시 · 안동시' },
    changwon:    { label: '창원', region: 'gyeongsang', place: '경상남도 창원시' },
    gimhae:      { label: '김해·양산', region: 'gyeongsang', place: '경상남도 김해시 · 양산시' },
    jinju:       { label: '진주·거제', region: 'gyeongsang', place: '경상남도 진주시 · 거제시' },

    /* ── 제주 2개 권역 (지역본부장 섭외 중 · 협약 시 등록) ── */
    jeju:        { label: '제주시', region: 'jeju', place: '제주특별자치도 제주시' },
    seogwipo:    { label: '서귀포시', region: 'jeju', place: '제주특별자치도 서귀포시' }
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

  /* ── 협회 공식 메일 (본부장 이메일이 연결되기 전의 접수 창구) ── */
  var OFFICE_MAIL = 'chaminjae.office@gmail.com';

  /* 정식 협약으로 기관명·본부장이 채워졌는지.
     본부장 이메일은 나중에 연결될 수 있으므로, 그 전에는 협회 공식 메일로 접수합니다. */
  function isLive(b) {
    return !!(b && b.org && b.head);
  }
  /* 받침에 따라 조사를 고릅니다 (예: …학원'이' / …아이'가') */
  function withJosa(word, withBatchim, withoutBatchim) {
    var w = String(word || '').trim();
    var last = w.slice(-1);
    var code = last.charCodeAt(0);
    var has = (code >= 0xAC00 && code <= 0xD7A3) ? ((code - 0xAC00) % 28) !== 0 : true;
    return w + (has ? withBatchim : withoutBatchim);
  }

  function mailOf(b) {
    return (b && b.email) || OFFICE_MAIL;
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
      place: b.place || ((r.place || '') + ' ' + b.label),
      hq: r.hq || '',
      name: b.name || (b.label + ' 지역본부'),
      org: b.org || '',
      head: b.head || '',
      email: mailOf(b),
      emailOwn: !!(b.email),
      blog: b.blog || '',
      tier: b.tier || 'head',
      role: b.tier === 'district' ? '지역장' : '본부장',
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
    /* 구·군 단위 거점(b.tier === 'district')은 '본부장' 대신 '지역장'으로 부릅니다.
       시·도/거점 본부장 아래에서 현장 상담과 후원 파트너를 잇는 자리입니다 (2026-11-30). */
    var district = b.tier === 'district';
    var roleName = district ? '지역장' : '본부장';
    var name = b.name || (b.label + ' 지역본부');
    var place = b.place || ((r.place || '') + ' ' + b.label);
    var org = b.org || '협약 시 등록';
    var head = b.head || (district ? '협약 시 지역장 등록' : '협약 시 등록');
    var email = b.email || (roleName + ' 이메일 연결 예정 (현재 협회 공식 메일 연계)');

    document.documentElement.classList.toggle('is-live', live);
    document.title = (live ? '' : '[예시 미리보기] ') + name + ' | 참인재미래교육협회';

    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content',
        '참인재미래교육협회 ' + name + ' ' + (live ? '안내' : '예시') + ' 페이지입니다. ' +
        r.label + '의 아이와 가정을 가장 가까운 자리에서 만나는 지역본부 소개와 4대 프로그램, ' +
        '나눔 상담·첫 상담 설문 ' + (live ? '창구' : '미리보기') + '를 담았습니다.');
    }

    /* 예시 띠 / 머리글 */
    /* 기관명이 협회 이름 그대로인 지역본부(협회 직영 거점)는 문장을 겹치지 않게 씁니다. */
    var assocOwned = /^참인재미래교육협회/.test(org);
    text(find('#bp-bar-tag'), live ? '지역본부' : '예시 미리보기');
    html(find('#bp-bar-text'),
      live
        ? (assocOwned
            ? '<b>' + name + '</b> — 참인재미래교육협회가 직접 여는 ' + b.label + '의 지역 거점입니다.'
            : '<b>' + name + '</b> — ' + withJosa(org, '과', '가') + ' 함께 ' + b.label + '의 아이와 가정을 만납니다.')
        : '<b>참인재미래교육협회 × ' + b.label + ' 지역본부</b> — 협약을 앞두고 미리 보여 드리는 예시 페이지입니다. 실제 운영 화면이 아닙니다.');
    text(find('#bp-brand-name'), name);
    text(find('#bp-brand-en'), assocOwned
      ? '참인재미래교육협회가 직접 여는 ' + b.label + ' 지역 거점'
      : '참인재미래교육협회 × ' + org);
    text(find('#bp-eyebrow'), (live ? '' : '예시 미리보기 · ') + r.hq);

    html(find('#bp-title'),
      b.label + '의 아이와 가정을,<br>가장 가까운 자리에서<br><span class="accent">함께 걷습니다.</span>');

    text(find('#bp-lead'), live
      ? (assocOwned
          ? withJosa(org, '과', '와') + ' 함께 '
          : '참인재미래교육협회와 ' + withJosa(org, '이', '가') + ' 함께 ') + b.label +
        '의 아이와 가정을 만나는 자리입니다. 아이의 마음과 정서·학습 흐름을 온라인 설문으로 편하게 ' +
        '살펴보고, 따뜻한 편지형 결과지를 받아 보세요. 필요하시면 본부장과 협회가 함께 대면상담으로 이어 드립니다.'
      : names(b) + '는 참인재미래교육협회의 프로그램과 평생동행, 나눔 상담을 ' + b.label +
        '의 아이들에게 그대로 옮겨 놓는 지역 거점입니다. 처음에는 온라인 설문으로 편지형 결과지를 받아 보시는 ' +
        '가벼운 시작부터 — 대면상담은 원하실 때 지역 기관과 본부를 함께 잇습니다. 협약을 맺으면 이 화면처럼 ' +
        '지역본부 전용 페이지와 온라인 결과지 창구를 함께 갖게 됩니다.');

    /* 구·군 지역장 거점을 거느린 본부(예: 부천본부)는 대문 리드에 그 구조를 한 줄 덧붙입니다. */
    var childLabels = (b.children || []).map(function (cid) {
      return (REGISTRY[cid] || {}).label || '';
    }).filter(Boolean);
    if (childLabels.length) {
      var leadEl = find('#bp-lead');
      if (leadEl) {
        leadEl.textContent += ' ' + b.label + '본부' + (b.head ? '(' + b.head + ' 본부장)' : '') +
          ' 아래 ' + childLabels.join('·') + ' 지역장 거점이 함께 운영됩니다.';
      }
    }

    /* 대문 아래 네 칸 */
    text(find('#bp-fact-place'), place);
    text(find('#bp-fact-hq'), r.hq);
    text(find('#bp-fact-org'), org);
    /* 대문 네 칸의 마지막 칸 — 정식 지역본부는 본부장 성함을 보여 줍니다 (2026-11-30).
       예시 페이지는 기존대로 '이 화면 · 예시 미리보기'. */
    var stateLabel = find('#bp-fact-state-label');
    if (live && b.head) {
      if (stateLabel) stateLabel.textContent = roleName;
      text(find('#bp-fact-state'), b.head);
    } else {
      if (stateLabel) stateLabel.textContent = '이 화면';
      text(find('#bp-fact-state'), live ? '운영 중' : '예시 미리보기');
    }

    /* 지역본부 한눈에 */
    text(find('#bp-card-hq'), r.hq);
    text(find('#bp-card-place'), place);
    text(find('#bp-card-org'), org);
    /* 협회 이름 그대로인 직영 거점은 ‘협력 기관’ 대신 ‘기관 · 거점’으로 표기합니다. */
    var factOrg = find('#bp-fact-org');
    if (factOrg && factOrg.previousElementSibling) {
      factOrg.previousElementSibling.textContent = assocOwned ? '기관 · 거점' : '협력 기관';
    }
    var cardOrg = find('#bp-card-org');
    if (cardOrg && cardOrg.previousElementSibling) {
      cardOrg.previousElementSibling.textContent = assocOwned ? '기관 · 거점' : '협력 기관명';
    }
    var cardHeadLabel = find('#bp-card-head-label');
    if (cardHeadLabel) cardHeadLabel.textContent = roleName;
    text(find('#bp-card-head'), head);
    text(find('#bp-card-email'), email);
    text(find('#bp-card-state'), live ? '운영 중' : '협약 전 · 예시 화면');
    text(find('#bp-card-note'), b.note || r.note ||
      ('기관명·' + roleName + ' 성함·수신 이메일은 협약하면서 채워집니다.'));

    /* 아래에 이어지는 구·군 지역장 거점 (예: 부천본부 → 원미·소사·오정구) */
    var subRow = find('#bp-card-sub-row');
    var subDd = find('#bp-card-sub');
    if (subRow && subDd) {
      var kids = (b.children || []).map(function (cid) {
        return { id: cid, entry: REGISTRY[cid] };
      }).filter(function (k) { return k.entry; });
      subRow.hidden = !kids.length;
      if (kids.length) {
        html(subDd, kids.map(function (k) {
          return '<a href="?id=' + encodeURIComponent(k.id) + '">' +
            (k.entry.label || k.id) + ' 지역장 거점</a>';
        }).join('<span class="branch-sub-sep" aria-hidden="true">·</span>'));
      }
    }

    if (district && !live) {
      var cn = find('#bp-consult-mail-note');
      if (cn) cn.innerHTML = '상담을 신청하시면 결과지가 <b>협회 메일과 지역장님 메일</b>로 함께 접수됩니다.';
    }

    /* 정식 지역본부는 이미 열린 화면이므로 ‘개통 안내(협약 전 안내)’를 감춥니다. */
    paintVillage(b, r);

    var openSec = find('#start');
    if (openSec) openSec.hidden = live;
    var openNav = find('#bp-nav-start');
    if (openNav) openNav.hidden = live;
    var openTopNav = find('#bp-top-nav-start');
    if (openTopNav) openTopNav.hidden = live;

    /* 정식 지역본부에서는 내부 운영 안내(가볍게 시작 · 심플한 시작)와
       대문·머리글의 중복 설문 버튼을 감춥니다. (CSS .is-live 와 함께 동작) */
    ['#bp-top-nav-simple', '#bp-hero-simple', '#simple', '#bp-nav-survey'].forEach(function (sel) {
      var n = find(sel);
      if (n) n.hidden = live;
    });

    /* 정식 지역본부에서는 감춘 타일이 생기므로, 남은 타일 번호를 이어서 다시 매깁니다 (2026-11-30).
       타일 안쪽 머리 배지({02} 지역본부 소개 등)도 같은 번호로 맞춥니다. */
    var tileNo = 0;
    Array.prototype.forEach.call(document.querySelectorAll('.acc-grid > .acc-card'), function (card) {
      if (card.hidden) return;
      tileNo += 1;
      var num = (tileNo < 10 ? '0' : '') + tileNo;
      var idx = card.querySelector('.acc-bar .acc-idx');
      if (idx) idx.textContent = num;
      var inner = card.querySelector('.acc-body .section-head .section-label span');
      if (inner) inner.textContent = num;
    });
    var footConsult = find('#bp-nav-consult');
    if (footConsult) footConsult.textContent = live ? '나눔 상담' : '나눔 상담 미리보기';

    /* 정직수학보습학원 네이버 블로그 — 링크가 있는 지역본부에서만 한 줄을 엽니다. */
    var blogRow = find('#bp-card-blog-row');
    var blogDd = find('#bp-card-blog');
    if (blogRow) blogRow.hidden = !b.blog;
    if (blogDd && b.blog) {
      var blogName = String(b.blog).replace(/^https?:\/\//, '').replace(/\/$/, '');
      html(blogDd, '<a href="' + b.blog + '" target="_blank" rel="noopener">' + blogName + '</a>');
    }

    /* 본부장 이메일이 연결된 지역본부: 결과지가 어디로 접수되는지 그대로 적습니다. */
    if (live && b.email) {
      var arriveTitle = find('#bp-arrive-title');
      if (arriveTitle) arriveTitle.textContent = '상담 신청과 온라인 결과지가 지역본부에 함께 도착';
      var arriveNote = find('#bp-arrive-note');
      if (arriveNote) arriveNote.textContent = '학부모가 남긴 나눔 상담 신청과 온라인 결과지는 협회 공식 메일과 함께 지역본부 본부장님 메일(' + b.email + ')로 접수됩니다. 지역에서 바로 확인하고, 협회는 뒤에서 함께 봅니다.';
      var consultNote = find('#bp-consult-mail-note');
      if (consultNote) consultNote.innerHTML = '상담을 신청하시면 결과지가 <b>협회 메일과 본부장님 메일(' + b.email + ')</b>로 함께 접수됩니다.';
    }

    /* 본부장 이메일이 연결되기 전에는 ‘접수 이메일’로 표기하고, 협회 공식 메일로 받습니다. */
    var mailDd = find('#bp-card-email');
    if (mailDd && mailDd.previousElementSibling && live && !b.email) {
      mailDd.previousElementSibling.textContent = '접수 이메일';
      var arrive = find('#bp-arrive-note');
      if (arrive) arrive.textContent = '학부모가 남긴 상담 신청과 주간 변화 기록은 협회 공식 메일로 접수되어, 지역본부 본부장님과 협회가 함께 확인합니다. 본부장님 전용 메일은 연결되는 대로 함께 받습니다.';
      var mailNote = find('#bp-consult-mail-note');
      if (mailNote) mailNote.innerHTML = '결과지가 <b>협회 공식 메일로</b> 접수되어, 본부장님과 함께 검토합니다(본부장님 전용 메일은 연결 예정).';
    }
    var consultNav = find('#bp-nav-consult');
    if (consultNav) consultNav.textContent = live ? '나눔 상담 · 온라인 결과지' : '나눔 상담 미리보기';

    /* 정식 지역본부에서는 ‘미리보기’ 표기를 걷어냅니다. */
    if (live) {
      var ctag = find('#consult .consult-card--main .consult-tag');
      if (ctag) ctag.textContent = '사전 설문 · 상담 신청자 전용';
      var clead = find('#consult .branch-section-lead');
      if (clead) {
        clead.innerHTML = '기본 동선은 <b>온라인 설문 · 편지형 결과지</b>입니다. 나눔 상담을 신청하신 뒤 받으신 <b>전용 코드</b>로 아래 버튼에서 사전 설문에 입장하실 수 있습니다. ' +
          '대면상담은 원하실 때 본부장과 협회가 함께 잇습니다.';
      }
    }

    /* 4대 프로그램 · 평생동행의 지역 문장 */
    text(find('#bp-local-1'), b.label + ' 아이들이 같은 문장을 함께 쓰는 필사 노트로 시작할 수 있습니다.');
    text(find('#bp-local-2'), b.label + '에서는 주말 오후 보드게임 교실로 열어, 학원을 다니지 않는 아이도 문을 두드릴 수 있게 합니다.');
    text(find('#bp-local-3'), b.label + ' 부모님들이 서로의 이야기를 나누는 자리를 한 달에 한 번 마련합니다.');
    text(find('#bp-local-4'), b.label + ' 지역의 나눔 상담과 후원 연계로, 형편이 어려운 아이도 같은 프로그램에 설 수 있게 합니다.');
    text(find('#bp-local-5'), b.label + ' 학생마다 별칭 코드를 하나씩 두고, 그 기록을 지역본부에서 이어서 봅니다.');

    /* 온라인 결과지 · 주간 기록 미리보기 — 대문·심플한 시작 띠의 버튼도 같은 주소로 */
    /* 사전 설문은 상담 신청자 전용 코드가 있어야 열립니다.
       정식 지역본부는 지부 코드(CMJ-<ID>)를, 예시 페이지는 본부 공용 코드를 넘깁니다. */
    var surveyCode = live ? ('CMJ-' + String(id).replace(/[^a-z0-9]/gi, '').toUpperCase()) : 'CMJ2026';
    var surveyHref = live
      ? '../survey.html?code=' + encodeURIComponent(surveyCode) + '&branch=' + encodeURIComponent(id)
      : '../survey.html?code=CMJ2026&branch=demo&region=' + encodeURIComponent(id);
    var survey = find('#bp-survey-link');
    if (survey) survey.href = surveyHref;
    var weekly = find('#bp-weekly-link');
    if (weekly) weekly.href = '../weekly.html?branch=demo&region=' + encodeURIComponent(id) + '&week=1';
    var heroSurvey = find('#bp-hero-survey');
    if (heroSurvey) heroSurvey.href = surveyHref;
    var simpleSurvey = find('#bp-simple-survey');
    if (simpleSurvey) simpleSurvey.href = surveyHref;
    var navSurvey = find('#bp-nav-survey');
    if (navSurvey) navSurvey.href = surveyHref;
    /* 대문 아래 핵심 바로가기의 사전 설문도 같은 주소로 (2026-11-30) */
    var quickSurvey = find('#bp-quick-survey');
    if (quickSurvey) quickSurvey.href = surveyHref;
    text(find('#bp-mail-title'), b.head ? (b.head + ' ' + roleName) : (roleName + ' (협약 시 등록)'));
    text(find('#bp-mail-address'), live
      ? (b.email ? email : '협회 공식 메일로 접수 (본부장 메일 연결 예정)')
      : '전용 이메일 (협약 시 연결)');
    text(find('#bp-weekly-owner'), live
      ? (b.email ? email : '협회 공식 메일 · 본부장 메일 연결 예정')
      : '전용 이메일 (협약 시 연결)');

    /* 개통 안내 */
    text(find('#bp-open-title'), b.label + ' 지역본부 개통 안내');
    html(find('#bp-open-text'),
      '정식 협약 시 <b>기관명 · ' + roleName + ' 성함 · 수신 이메일</b> 세 가지만 등록하면 ' +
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


  /* ── 온 마을 후원 · 응원 파트너 ────────────────────────
     data/site-data.json 의 villagePartners 를 sync-static.py 가
     assets/village-partners.js 로 만들어 둡니다. 지역본부 페이지는
     그중 where 에 이 본부(지역 이름·id·소속)가 들어간 카드만 보여 줍니다.
     지역본부장님이 추천 업체를 보내 오면 site-data.json 에 한 건만 추가하면 됩니다. */
  function villageEscape(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function villageOf(b, r) {
    var data = window.CJ_VILLAGE || {};
    var list = (data && data.partners) || [];
    if (!b) return [];
    var keys = [b.id, b.label, b.name, b.place, r && r.hq].filter(Boolean)
      .map(function (k) { return String(k).toLowerCase(); });
    return list.filter(function (p) {
      var where = (p.where || []).map(function (w) { return String(w).toLowerCase(); });
      return where.some(function (w) {
        return keys.some(function (k) { return k.indexOf(w) >= 0 || w.indexOf(k) >= 0; });
      });
    });
  }
  function villageCard(p) {
    /* branch/ 안에서 열리므로 사이트 자산 경로는 한 단계 위로 올립니다. */
    var badgeSrc = String(p.badge || '');
    if (badgeSrc.indexOf('assets/') === 0) badgeSrc = '../' + badgeSrc;
    var badge = badgeSrc
      ? '<img src="' + villageEscape(badgeSrc) + '" alt="' + villageEscape(p.name) + ' 로고" loading="lazy" width="240" height="240">'
      : '<span class="village-badge-letter">' + villageEscape((p.name || '').slice(0, 1)) + '</span>';
    var meta = [];
    if (p.address) meta.push('<span class="village-meta-line">' + villageEscape(p.address) + '</span>');
    if (p.phone) meta.push('<span class="village-meta-line"><a href="tel:' + villageEscape(String(p.phone).replace(/-/g, '')) + '">' + villageEscape(p.phone) + '</a></span>');
    var link = p.url
      ? '<a class="btn btn--sm btn--line village-link" href="' + villageEscape(p.url) + '" target="_blank" rel="noopener">' + villageEscape(p.linkLabel || '업체 보러가기') + ' →</a>'
      : '';
    return '<article class="village-card">' +
      '<div class="village-head"><span class="village-badge">' + badge + '</span>' +
        '<div class="village-id"><p class="village-kicker">지역 후원 · 응원 파트너</p>' +
        '<h3 class="village-name">' + villageEscape(p.name) + '</h3>' +
        '<p class="village-kind">' + villageEscape(p.category || '') + '</p></div></div>' +
      (p.quote ? '<blockquote class="village-quote">“' + villageEscape(p.quote) + '”</blockquote>' : '') +
      (meta.length ? '<p class="village-meta">' + meta.join('') + '</p>' : '') +
      (p.note ? '<p class="village-note-line">' + villageEscape(p.note) + '</p>' : '') +
      (link ? '<div class="village-actions">' + link + '</div>' : '') +
    '</article>';
  }
  /* 등록된 지역 파트너가 아직 없을 때 세우는 안내 카드 (2026-11-30)
     — 자리를 비우지 않고 ‘첫 번째 파트너를 기다립니다’ 카드를 보여 줍니다.
       본부장님이 지역 학원·가게를 섭외할 때 이 화면을 그대로 보여 줄 수 있도록,
       예시 화면에는 (예시 안내) 한 줄을 조용히 덧붙입니다. */
  function villageEmptyCard(b, live) {
    var label = (b && b.label) ? b.label : '이 지역';
    var demo = live ? '' :
      '<p class="village-demo-note"><span>예시 안내</span> 이 자리는 협약 뒤 본부장님이 추천하신 지역 파트너로 채워집니다.</p>';
    return '<article class="village-card village-card--empty">' +
      '<div class="village-head">' +
        '<span class="village-badge village-badge--empty" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.6 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 11.6v3.4M10.3 13.3h3.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>' +
        '</span>' +
        '<div class="village-id">' +
          '<p class="village-kicker">지역 후원 · 응원 파트너 모집 중</p>' +
          '<h3 class="village-name">' + villageEscape(label) + '의 첫 번째 응원 파트너</h3>' +
          '<p class="village-kind">학원 · 공부방 · 지역 가게 · 사업체</p>' +
        '</div>' +
      '</div>' +
      '<blockquote class="village-quote">“' + villageEscape(label) + '의 아이들과 가정을 응원하는 첫 번째 파트너를 기다립니다.”</blockquote>' +
      '<p class="village-note-line">작은 응원 한마디와 가게 소개를 이 자리에 함께 모십니다.</p>' +
      demo +
    '</article>';
  }
  function paintVillage(b, r) {
    var sec = find('#village');
    var list = find('#bp-village-list');
    if (!sec || !list) return;
    var data = window.CJ_VILLAGE || {};
    var items = villageOf(b, r);
    var live = isLive(b);
    /* 등록된 지역 파트너가 없어도 이 코너는 감추지 않습니다 (2026-11-30).
       모든 지역본부·예시 데모가 같은 자리에 ‘첫 번째 파트너’ 안내를 세웁니다. */
    list.innerHTML = items.length ? items.map(villageCard).join('') : villageEmptyCard(b, live);
    sec.hidden = false;
    var lead = find('#bp-village-lead');
    var label = (b && b.label) ? b.label : '이 지역';
    if (lead) {
      lead.textContent = items.length
        ? label + '에서 아이와 가정을 응원해 주시는 후원·응원 파트너를 소개합니다. 작은 응원이 모여 아이의 하루가 됩니다.'
        : (live && b.head ? b.head + ' 본부장님과 함께 ' : '') + label +
          '의 아이와 가정을 응원해 주실 첫 번째 후원·응원 파트너의 자리입니다. 작은 응원이 모여 아이의 하루가 됩니다.';
    }
    var note = find('#bp-village-note');
    if (note && data.note) note.textContent = data.note;
    /* 동참 안내 — 학원·공부방·교육기관·사업체 모두 정회원·후원으로 함께할 수 있습니다. */
    var guide = data.guide || {};
    var gtext = find('#bp-village-guide-text');
    if (gtext) {
      gtext.innerHTML = (guide.audience ? '<strong>' + villageEscape(guide.audience) + '</strong> ' : '') +
        villageEscape(guide.benefit || '');
    }
    var cta = find('#bp-village-cta');
    if (cta && guide.ctaLabel) cta.innerHTML = villageEscape(guide.ctaLabel) + ' →';
    var gnote = find('#bp-village-guide-note');
    if (gnote) {
      gnote.textContent = (b.head ? b.head + ' 본부장님께' : '지역본부장님께') + ' 바로 알려 주세요. ' +
        (guide.ctaNote || '');
    }
  }

  function names(b) {
    return b.name || (b.label + ' 지역본부');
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
    /* 예전 주소 하위 호환 — 인천 5개 권역 → 구·군 10개 거점 */
    if (b.alias) { location.replace('?id=' + encodeURIComponent(b.alias)); return; }
    if (b.page) { location.replace(b.page); return; }

    paint(id, b);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
