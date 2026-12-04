/* ============================================================
   참인재미래교육협회 — 🎓 운영자 자료실 · 지도자 과정 (2026-12-04, '수료증' 용어)

   · academy.html 한 화면에서 ①교재·강의 ②윤리·비밀유지 서약
     ③과정 이수 평가(24문항 자동 채점) ④수료증 + 협회 메일 접수.
   · 과정은 아래 COURSES 배열 하나로 늘립니다. 새 과정을 추가할 때는
     COURSES 에 항목 하나(교재·강의 주소, 서약서, 문항 24개)만 더하면
     목록·탭·채점·수료증·메일이 그대로 따라옵니다.
   · 운영자 인증은 코드 발급기(assets/admin-code.js)·code-issue.html 과
     같은 비밀번호 해시(0x6c14ea93)와 같은 저장 키(cjAdminUnlockedV1)를
     씁니다. 이미 인증한 기기에서는 비밀번호를 다시 묻지 않습니다.
     비밀번호 자체는 이 파일에 들어 있지 않습니다.
   · 시험 문항은 협회 기본서 「편지글로 나누는 평생동행 프로젝트」
     제5장 자가 점검 워크북(구글 문서) 원문 그대로입니다.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var win = window;

  /* ── 운영자 인증 (코드 발급기와 공유) ─────────────────── */
  var PASS_HASH = 0x6c14ea93;            /* 운영자 비밀번호 해시 (admin-code.js 와 동일) */
  var LS_AUTH   = 'cjAdminUnlockedV1';   /* 이 기기 인증 — localStorage */
  var SS_AUTH   = 'cjIssueUnlockedV1';   /* code-issue.html 세션 키 (호환) */

  var LS_PROFILE = 'cjAcademyProfileV1'; /* 성함·이메일·연락처·소속 기억 */
  var LS_CERTS   = 'cjAcademyCertsV1';   /* 이 기기에서 발급한 수료증 */
  var SS_WORK    = 'cjAcademyWorkV1';    /* 시험 답안·서약 — 탭을 새로 고쳐도 남게 */

  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';
  var ORG = '참인재미래교육협회';
  var SITE = 'https://chaminjae.or.kr';

  /* ── 과정 목록 ─────────────────────────────────────────
     새 과정은 이 배열에 하나 더하면 됩니다.
     exam.pass : 수료(통과) 기준 정답 수 — 전체 24문항 중 20문항 (80점 이상) */
  var COURSES = [
    {
      id: 'companion-2',
      no: '1호 과정',
      title: '참인재 평생동행 지도자 과정 (1기)',
      sub: '편지글로 나누는 평생동행 프로젝트 지역 본부장 양성',
      summary: '이웃의 문 앞에 가장 먼저 서는 따뜻한 다리. 현장 안부 대화법과 건강한 거리감, 윤리·안전 수칙을 익히고 지역 본부장으로서 첫걸음을 내딛는 과정입니다.',
      chips: ['전자책 + 영상강의', '24문항 이수 평가', '통과 시 수료증'],
      handbook: 'assets/academy/leader-handbook.pdf',
      handbookName: '지역 본부장 양성 기본서',
      lecture: 'assets/academy/leader-lecture.mp4',
      lectureName: '영상 강의 (24장 슬라이드)',
      toc: [
        { no: '1장', text: '「평생동행 프로젝트」의 구조와 본부장의 사명 — 발굴 · 연결 · 완급 조절' },
        { no: '2장', text: '마음을 여는 현장 대화법 — [안부 - 초대 - 여백] 3단계와 상황별 대사집' },
        { no: '3장', text: '심리적 편안함을 주는 태도와 건강한 거리감의 감각' },
        { no: '4장', text: '본부 소통 매뉴얼과 윤리 · 위기 대응 한계' },
        { no: '5장', text: '종합 자가 점검 워크북 (24문항) — 과정 이수 평가 대비' }
      ],
      pledge: {
        title: '참인재미래교육협회 지역 본부장 윤리 및 비밀유지 서약서',
        lead: '본인은 참인재미래교육협회가 주관하는 〈편지글로 나누는 평생동행 프로젝트〉의 지역 본부장으로서, 이웃의 존엄성과 심리적 안전을 최우선으로 여기며 다음 사항을 성실히 준수할 것을 서약합니다.',
        articles: [
          '본인은 직접 심리 치료나 개인적 해결을 시도하지 않고, 이웃과 협회를 잇는 ‘따뜻한 다리’이자 ‘완급 조절자’의 역할에 충실하겠습니다.',
          '본인은 프로젝트 과정에서 알게 된 이웃의 개인정보와 설문 내용을 제3자에게 절대 누설하지 않으며, 비밀 보장의 원칙을 철저히 지키겠습니다.',
          '본인은 이웃과의 관계에서 건강한 거리감과 친밀감의 균형을 유지하며, 사적인 금전 거래나 과도한 사생활 개입을 하지 않겠습니다.',
          '본인은 위기 징후(자해·학대·급박한 위험 등) 발견 시 즉시 협회 본부에 보고하고 공인된 전문 기관과 협력하겠습니다.'
        ],
        sign: '참인재미래교육협회 귀중 · 지역 본부장 성명 : (서명)'
      },
      exam: {
        pass: 20,
        part1: {
          title: '[파트 1] 핵심 개념 빈칸 채우기',
          note: '12문항 · 보기에서 골라 주세요 (오타 없이 채점됩니다)',
          questions: [
            {
              q: '본부장님은 직접 답장을 쓰거나 상담하는 사람이 아니라, 이웃이 편지글을 받아 읽을 수 있도록 이어주는 따뜻한 @@ 역할을 합니다.',
              opts: ['상담사', '다리(연결자)', '해결사', '관리자'], a: 1,
              why: '본부장은 이웃과 협회 본부를 잇는 ‘다리(Bridge)’이자 연결자입니다. 편지를 쓰거나 상담하는 사람이 아닙니다.'
            },
            {
              q: '본부장님은 현장의 이웃과 협회 본부 사이에서 돌봄의 속도와 깊이를 조율하는 @@ 능력을 발휘해야 합니다.',
              opts: ['완급 조절', '즉시 개입', '감정 이입', '설득'], a: 0,
              why: '본부장 역할의 3대 핵심은 [발굴 - 연결 - 완급 조절]입니다. 이웃에게 자주 안부를 물을지, 조용히 편지만 받아보시게 기다릴지를 조율합니다.'
            },
            {
              q: '설문과 편지를 권하는 3단계 대화 공식은 [ @@ - 초대 - 여백 ] 순서입니다.',
              opts: ['진단', '동의', '안부', '점검'], a: 2,
              why: '1단계 안부 — 상대를 평가하지 않고 노고를 알아봐 줍니다. 2단계 초대 — 편지 프로젝트를 부담 없는 선물처럼 소개합니다. 3단계 여백 — 거절할 자유를 주며 짧은 시간만 요청합니다.'
            },
            {
              q: '상대가 설문 작성을 망설이거나 거절할 때는 강요하지 않고 언제든 다시 찾아올 수 있도록 @@ 을 남겨두어야 합니다.',
              opts: ['약속', '여백', '명함', '서류'], a: 1,
              why: '거절은 실패가 아닙니다. “나중에라도 마음이 좀 쉬어가고 싶으실 때 언제든 말씀해 주세요”라며 여백을 남기면 다음 만남이 열립니다.'
            },
            {
              q: '설문지를 작성하는 이웃 옆에서 문항을 들여다보며 이유를 캐묻는 행동은 상대에게 심리적 @@ 을 줍니다.',
              opts: ['친밀감', '압박감(방어심)', '안정감', '신뢰감'], a: 1,
              why: '‘캐묻지 않는’ 여백의 경청이 필요합니다. 옆에서 하나하나 들여다보면 상대는 방어벽을 세우고 압박감을 느낍니다.'
            },
            {
              q: '과장된 동정이나 불쌍히 여기는 표정은 상대에게 @@ 을 줄 수 있으므로 담담하고 온화한 미소를 유지해야 합니다.',
              opts: ['감동', '용기', '수치심', '위로'], a: 2,
              why: '“아이고, 어떡해요, 불쌍해서…” 같은 과장된 동정은 상대에게 수치심을 줍니다. “함께해 주셔서 감사해요”라는 담담한 미소가 존중감을 전합니다.'
            },
            {
              q: '본부장님 자신이 감정적으로 소진되지 않으려면, 너무 멀지도 너무 가깝지도 않은 건강한 @@ 감각을 유지해야 합니다.',
              opts: ['거리감', '속도', '예절', '분위기'], a: 0,
              why: '평생동행이 되려면 본부장님이 지치지 않아야 합니다. 적정 온도(건강한 경계선)를 지키는 거리감의 감각이 필수입니다.'
            },
            {
              q: '상대의 아픔을 내 것처럼 떠안고 사생활에 깊이 개입하는 태도는 건강한 친밀감이 아닌 위험한 @@ 입니다.',
              opts: ['배려', '희생', '과몰입', '헌신'], a: 2,
              why: '감정 태도는 “따뜻하게 응원하되 상대의 감정을 내 감정과 분리”하는 것이 건강한 친밀감입니다. 밤잠을 설칠 만큼 떠안는 것은 위험한 과몰입입니다.'
            },
            {
              q: '이웃이 편지를 받은 뒤 별다른 답장이 없더라도 재촉하지 않고, 묵묵히 편지를 읽는 시간 자체를 @@ 해 주어야 합니다.',
              opts: ['존중', '확인', '평가', '관리'], a: 0,
              why: '말없이 편지를 읽기만 하는 것도 충분한 치유이자 동행입니다. 한 달쯤 뒤 마주쳤을 때 가볍게 계절 안부만 건네면 됩니다.'
            },
            {
              q: '이웃의 설문 내용과 프로젝트 참여 사실을 지역 모임 등 제3자에게 알리지 않는 원칙을 @@ 의 원칙이라고 합니다.',
              opts: ['익명', '비밀 보장', '공개', '개인 정보'], a: 1,
              why: '“누구네가 힘들어서 우리 협회 편지를 받는다더라” 같은 말은 가장 큰 신뢰 위반입니다. 철저한 비밀 보장이 프로젝트의 바탕입니다.'
            },
            {
              q: '본부장님은 의료인이나 임상심리전문가가 아니므로 개인적 판단으로 약물이나 치료법을 권유하는 @@ 의 선을 넘어서는 안 됩니다.',
              opts: ['전문가', '의료', '비전문가', '상담'], a: 2,
              why: '우울증 약물 조절, 민간요법 권유, 전문 심리 진단은 절대 안 됩니다. 비전문가로서의 한계를 지키는 것이 이웃을 지키는 일입니다.'
            },
            {
              q: '대화 중 자해·자살 위험이나 학대 정황이 감지되면 본부장 혼자 해결하려 하지 말고 즉시 @@ 에 보고하여 전문 기관과 연계합니다.',
              opts: ['협회 본부', '지역 경찰서', '보호자', '학교'], a: 0,
              why: '즉시 협회 본부에 긴급 보고한 뒤 전문 기관(청소년상담복지센터 1388, 정신건강위기상담전화 1577-0199, 보건복지상담센터 129)으로 연결합니다.'
            }
          ]
        },
        part2: {
          title: '[파트 2] 실전 상황 객관식',
          note: '12문항 · 가장 알맞은 답 하나를 골라 주세요',
          questions: [
            {
              q: '「편지글로 나누는 평생동행 프로젝트」에서 지역 본부장의 역할 정의로 가장 알맞은 것은?',
              opts: [
                '참여자의 고민 편지를 읽고 전문 심리 상담 답장을 직접 써주는 상담사',
                '지역에서 안부가 필요한 이웃을 찾아 설문으로 다리를 놓고, 본부와 소통하며 완급을 조절하는 연결자',
                '위기 가정을 직접 방문해 생활비를 지원하고 가정 문제를 대신 해결해 주는 해결사',
                '협회의 교육 교재를 지역 주민들에게 판매하는 영업 담당자'
              ], a: 1,
              why: '본부장은 [발굴 - 연결 - 완급 조절]을 맡는 연결자입니다. 상담·해결·판매가 아니라 이웃과 협회를 잇는 다리입니다.'
            },
            {
              q: '지쳐 보이는 학부모에게 설문과 편지를 권할 때 가장 적절한 대화법은?',
              opts: [
                '“요즘 집안에 안 좋은 일 있으시죠? 우울증 예방 차원에서 이 설문지 꼭 작성해 보세요.”',
                '“어머님, 요즘 애쓰시는 모습이 보여서 늘 마음이 쓰였어요. 마음을 쉬어가게 해주는 안부 편지를 전해드리고 싶은데, 간단한 설문 한번 체크해 보실래요?”',
                '“이 설문지만 작성하시면 저희가 어머님 고민을 속 시원하게 다 해결해 드릴게요.”',
                '“다른 분들도 다 하시는 거니까 이유 묻지 마시고 일단 빈칸만 채워 주세요.”'
              ], a: 1,
              why: '안부로 마음을 열고, 편지를 부담 없는 선물처럼 초대하며, 3분만 요청하는 것이 [안부 - 초대 - 여백] 공식입니다. 진단·해결 약속·강요는 모두 피해야 합니다.'
            },
            {
              q: '어르신께 프로젝트를 소개할 때 피해야 할 태도는?',
              opts: [
                '어르신의 눈높이에 맞추어 편안한 속도로 말씀드린다.',
                '“혼자 계셔서 외롭고 불쌍하시죠? 저희가 관리해 드릴게요”라며 동정심을 드러낸다.',
                '계절 안부를 여쭈며 좋은 글귀가 담긴 편지를 보내드리고 싶다고 정중히 초대한다.',
                '어르신이 글씨 쓰기를 어려워하시면 동의를 구한 뒤 천천히 대신 체크해 드린다.'
              ], a: 1,
              why: '과장된 동정과 ‘관리해 드린다’는 말은 상대를 도움받아야 할 사람으로 낮춥니다. ‘소중한 초대장을 받은 귀한 이웃’으로 느끼게 말해야 합니다.'
            },
            {
              q: '이웃에게 설문을 권했을 때 “요즘 너무 바빠서 괜찮아요”라고 거절당한 경우 가장 지혜로운 대처는?',
              opts: [
                '“바쁘실수록 이런 걸 꼭 하셔야 해요”라며 설문지를 가방에 넣어드린다.',
                '서운한 표정을 지으며 “좋은 뜻으로 권해드린 건데 왜 거절하세요”라고 말한다.',
                '“바쁘신데 제가 잠깐 붙잡았네요. 괜찮습니다. 나중에라도 마음 쉬어가고 싶으실 때 언제든 말씀해 주세요”라며 여유 있게 인사한다.',
                '주변 다른 학부모에게 “그분은 마음이 닫혀 있어서 설문도 거절하더라”고 이야기한다.'
              ], a: 2,
              why: '거절에는 여백을 남깁니다. 강요·서운함·소문은 신뢰를 잃고, 마지막 답변처럼 인사하면 언제든 다시 찾아올 길이 남습니다.'
            },
            {
              q: '설문을 작성하는 이웃에게 ‘심리적 편안함’을 주기 위한 행동으로 옳은 것은?',
              opts: [
                '설문 문항을 체크할 때 옆에서 하나하나 들여다보며 왜 그렇게 적었는지 자세히 캐묻는다.',
                '시계를 자주 보며 다음 일정이 있으니 빨리 작성해 달라고 재촉한다.',
                '적고 싶은 만큼만 적도록 여백을 존중하며 온화한 표정으로 기다려 준다.',
                '설문 작성이 끝나자마자 그 자리에서 내용을 분석하며 훈계한다.'
              ], a: 2,
              why: '비언어적 태도 세 가지 — 눈높이와 호흡 맞추기, 캐묻지 않는 여백의 경청, 담담하고 온화한 표정 온도입니다.'
            },
            {
              q: '본부장님이 유지해야 할 ‘건강한 거리감과 친밀감’에 대한 설명으로 옳지 않은 것은?',
              opts: [
                '본부장님은 이웃과 협회를 잇는 다리 역할을 하며, 깊은 위로는 협회의 편지글이 전하도록 믿고 맡긴다.',
                '너무 가까워져 사생활에 과몰입하면 상대는 부담을 느끼고 본부장님은 소진된다.',
                '정해진 운영 시간과 공식 채널을 준수하며 적정 온도를 유지한다.',
                '친밀감을 높이기 위해 밤늦은 시간에도 수시로 개인 안부 전화를 걸어 사적인 고민을 캐묻는다.'
              ], a: 3,
              why: '수시로 개인 전화를 걸거나 심야에 사적으로 연락하는 것은 ‘위험한 과몰입’의 대표 사례입니다.'
            },
            {
              q: '이웃이 편지를 두 차례 받아본 뒤에도 아무런 연락이나 반응이 없을 때 본부장의 대처로 가장 적절한 것은?',
              opts: [
                '매일 전화를 걸어 편지를 읽었는지 확인하고 독후감을 요구한다.',
                '프로젝트에 관심이 없는 것으로 간주하고 즉시 본부에 연락해 명단에서 삭제한다.',
                '재촉하지 않고 편지를 읽는 시간 자체를 존중하며, 한 달 뒤쯤 우연히 마주쳤을 때 가볍게 계절 안부만 건넨다.',
                '집 앞으로 찾아가 문을 두드리며 편지 내용을 설명해 준다.'
              ], a: 2,
              why: '말없이 읽는 것도 치유입니다. 재촉하지 않고 한 달쯤 여유를 두었다가 “편지는 잘 도착하고 있나요?” 정도로 안부만 건냅니다.'
            },
            {
              q: '이웃이 본부장님께 개인적인 금전 대여나 프로젝트 범위를 벗어난 사적 부탁을 해올 때 올바른 행동은?',
              opts: [
                '안타까운 마음에 본부장 개인의 사비를 빌려주고 비밀로 한다.',
                '단호하게 화를 내며 다시는 연락하지 말라고 통보한다.',
                '따뜻한 마음은 전하되 사적 개입의 한계를 정중히 안내하고, 협회 본부와 상의하여 공식적인 지역 복지 자원 연계 방법을 알아본다.',
                '다른 본부장들에게 연락해 십시일반 돈을 모아서 전달한다.'
              ], a: 2,
              why: '“제가 혼자 결정하기보다 협회 본부와 함께 도울 수 있는 방법이 있는지 알아볼게요”라고 선을 긋고 즉시 본부에 보고합니다. 개인 사비나 임의 모금은 금지입니다.'
            },
            {
              q: '본부장님이 협회 본부와 소통할 때 지켜야 할 원칙으로 가장 알맞은 것은?',
              opts: [
                '이웃의 사소한 말까지 본부장 개인의 추측을 더해 과장되게 보고한다.',
                '현장에서 관찰한 이웃의 반응과 분위기 변화를 객관적으로 전달하여, 다음 편지의 톤과 발송 주기를 함께 조율한다.',
                '본부와의 소통 없이 본부장 임의로 편지 내용을 수정하여 발송한다.',
                '이웃의 비밀을 지키기 위해 위기 상황조차 본부에 알리지 않고 혼자 감당한다.'
              ], a: 1,
              why: '소통 3원칙은 관찰 사실 전달 · 주기 조율 요청입니다. 추측·과장 없이 객관적으로 전하고, 편지 톤과 발송 주기를 함께 맞춥니다.'
            },
            {
              q: '다음 중 본부장님의 윤리 강령에 위배되는 행동은?',
              opts: [
                '지역 학부모 모임에서 “우리 동네 누구 엄마도 요즘 힘들어서 우리 협회 편지 받잖아”라고 언급한다.',
                '설문지를 안전하게 보관하고 본부 전달 후 개인 소지 자료를 파기한다.',
                '이웃의 사생활을 존중하며 선을 넘지 않는다.',
                '서약서에 따라 비밀 유지 의무를 성실히 이행한다.'
              ], a: 0,
              why: '지역 모임에서 참여 사실을 말하는 것은 가장 큰 신뢰 위반입니다. 나머지 셋은 모두 지켜야 할 윤리입니다.'
            },
            {
              q: '본부장님이 비전문가로서 지켜야 할 한계선으로 옳은 것은?',
              opts: [
                '우울증을 앓는 이웃에게 본인이 먹어보고 좋았던 영양제나 약물을 권유한다.',
                '이웃의 표정만 보고 우울증이나 공황장애라고 단정 지어 진단한다.',
                '의학적·심리적 치료 영역에는 개입하지 않고, 정서적 안부를 묻는 다리 역할에만 충실한다.',
                '전문 상담 기관보다 본부장 본인의 인생 경험 조언이 훨씬 효과적이라고 설득한다.'
              ], a: 2,
              why: '본부장은 의료인도 임상심리전문가도 아닙니다. 치료 영역에 개입하지 않고 다리 역할에 충실해야 합니다.'
            },
            {
              q: '이웃과의 대화 중 자해·자살 암시 표현이나 심각한 아동학대 정황이 발견되었을 때 최우선 행동은?',
              opts: [
                '본부장 개인의 판단으로 밤새 설득하며 혼자 해결하려 애쓴다.',
                '비밀 보장의 원칙을 이유로 아무에게도 알리지 않고 모른 척한다.',
                '즉시 협회 본부에 긴급 보고하고, 1388·1577-0199 등 공인된 전문 기관과 신속히 연계한다.',
                '다음 달 정기 편지가 발송될 때까지 기다렸다가 안부를 묻는다.'
              ], a: 2,
              why: '긴급 위기 대응 프로토콜입니다. 개인 개입을 멈추고 즉시 본부에 긴급 보고한 뒤 전문 기관과 연계합니다.'
            }
          ]
        }
      }
    }
  ];

  /* ── 저장소 (사생활 보호 모드에서도 화면이 멈추지 않게) ── */
  var mem = {};
  function get(kind, key) {
    try { var s = win[kind]; if (s) { var v = s.getItem(key); if (v != null) return v; } } catch (e) { /* 무시 */ }
    return mem[kind + ':' + key] == null ? null : mem[kind + ':' + key];
  }
  function set(kind, key, val) {
    try { var s = win[kind]; if (s) s.setItem(key, val); } catch (e) { /* 무시 */ }
    mem[kind + ':' + key] = val;
  }
  function del(kind, key) {
    try { var s = win[kind]; if (s) s.removeItem(key); } catch (e) { /* 무시 */ }
    delete mem[kind + ':' + key];
  }
  function readJSON(kind, key, fallback) {
    var raw = get(kind, key);
    if (!raw) return fallback;
    try { var v = JSON.parse(raw); return v == null ? fallback : v; } catch (e) { return fallback; }
  }

  /* ── 인증 ─────────────────────────────────────────────── */
  function hashStr(t) {
    var h = 0x811c9dc5;
    for (var i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  function isUnlocked() {
    if (get('localStorage', LS_AUTH) === '1') return true;
    if (get('sessionStorage', SS_AUTH) === '1') { set('localStorage', LS_AUTH, '1'); return true; }
    return false;
  }
  function rememberAuth() { set('localStorage', LS_AUTH, '1'); set('sessionStorage', SS_AUTH, '1'); }
  function forgetAuth() { del('localStorage', LS_AUTH); del('sessionStorage', SS_AUTH); }

  /* ── 작은 도구들 ──────────────────────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayKy() {
    var d = new Date();
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }
  function stampNow() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
      pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function courseById(id) {
    for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i];
    return null;
  }
  function totalQuestions(course) {
    return course.exam.part1.questions.length + course.exam.part2.questions.length;
  }

  /* ── 화면 상태 ────────────────────────────────────────── */
  var S = {
    view: 'gate',
    course: null,
    step: 1,
    profile: { name: '', email: '', phone: '', region: '' },
    pledge: false,
    pledgeAt: '',
    answers: {},
    submitted: false,
    result: null,
    cert: null,
    mail: 'idle',      /* idle · sending · sent · failed */
    mailMsg: '',
    mailTries: 0
  };
  var els = {};

  /* ── 잠금 화면 ────────────────────────────────────────── */
  function showGate() {
    S.view = 'gate';
    els.gate.hidden = false;
    els.hub.hidden = true;
    els.course.hidden = true;
    doc.title = '🎓 운영자 자료실 · 지도자 과정 | 참인재미래교육협회';
    try { win.scrollTo(0, 0); } catch (e) { /* 무시 */ }
  }

  function bindGate() {
    els.gateForm.addEventListener('submit', function (e) {
      if (e) e.preventDefault();
      var val = String(els.pass.value || '').trim();
      if (hashStr(val) === PASS_HASH) {
        rememberAuth();
        els.gateErr.hidden = true;
        showHub();
      } else {
        els.gateErr.textContent = val
          ? '비밀번호가 맞지 않습니다. 협회에서 받으신 번호를 다시 확인해 주세요.'
          : '운영자 비밀번호를 넣어 주세요.';
        els.gateErr.hidden = false;
        try { els.pass.select(); } catch (e2) { /* 무시 */ }
      }
    });
    els.pass.addEventListener('input', function () { els.gateErr.hidden = true; });
  }

  /* ── 과정 목록 ────────────────────────────────────────── */
  function showHub() {
    S.view = 'hub';
    S.course = null;
    els.gate.hidden = true;
    els.hub.hidden = false;
    els.course.hidden = true;
    els.hub.innerHTML = hubHTML();
    bindHub();
    doc.title = '🎓 운영자 자료실 · 지도자 과정 | 참인재미래교육협회';
    try { win.scrollTo(0, 0); } catch (e) { /* 무시 */ }
  }

  function certsFor(courseId) {
    var all = readJSON('localStorage', LS_CERTS, []);
    if (Object.prototype.toString.call(all) !== '[object Array]') return [];
    var out = [];
    for (var i = 0; i < all.length; i++) {
      var c = all[i];
      if (c && c.courseId === courseId && c.no) out.push(c);
    }
    return out;
  }

  function hubHTML() {
    var html = '';
    html += '<div class="acd-hub-head">';
    html += '<p class="acd-eyebrow">🎓 운영자 자료실 · 지도자 과정</p>';
    html += '<h1>본부장님을 위한 지도자 과정 센터</h1>';
    html += '<p>교재와 영상 강의를 보시고, 윤리 서약에 동의하신 뒤 온라인 평가에 응시하시면 <b>통과 즉시 수료증</b>이 발급되고 협회로 자동 접수됩니다. 평가는 24문항이며 <b>20문항 이상</b> 통과하시면 수료하실 수 있습니다.</p>';
    html += '<p class="acd-sub">민간자격 등록 전이므로 지금은 <b>수료증</b>이 먼저 발급됩니다. 수료 후 <b>3개월 활동 실적</b>을 쌓으시면 정식 자격증을 신청하실 수 있습니다.</p>';
    html += '</div>';

    html += '<div class="acd-courses">';
    for (var i = 0; i < COURSES.length; i++) {
      var c = COURSES[i];
      var certs = certsFor(c.id);
      html += '<article class="acd-course-card">';
      html += '<span class="acd-course-no">' + esc(c.no) + (certs.length ? ' · 수료' : '') + '</span>';
      html += '<h2>' + esc(c.title) + '</h2>';
      html += '<p class="acd-course-sub">' + esc(c.sub) + '</p>';
      html += '<div class="acd-course-meta">';
      for (var k = 0; k < c.chips.length; k++) html += '<span class="acd-chip">' + esc(c.chips[k]) + '</span>';
      html += '</div>';
      html += '<div class="acd-course-actions">';
      html += '<button type="button" class="acd-btn acd-btn--sm" data-open="' + esc(c.id) + '">' + (certs.length ? '수료증 다시 보기' : '과정 시작하기') + ' →</button>';
      if (certs.length) html += '<button type="button" class="acd-btn acd-btn--sm acd-btn--ghost" data-restart="' + esc(c.id) + '">처음부터 다시</button>';
      html += '</div></article>';
    }
    html += '<article class="acd-course-card acd-course-card--soon">';
    html += '<span class="acd-course-no">다음 과정</span>';
    html += '<h2>2호 · 3호 과정 준비 중</h2>';
    html += '<p class="acd-course-sub">새 과정이 열리면 이 자리에 그대로 추가됩니다. 교재·서약서·문항만 갖추면 같은 방식으로 평가와 수료증이 이어집니다.</p>';
    html += '<div class="acd-course-meta"><span class="acd-chip">준비 중</span></div>';
    html += '</article>';
    html += '</div>';

    /* 이 기기에서 발급한 수료증 */
    var mine = readJSON('localStorage', LS_CERTS, []);
    if (Object.prototype.toString.call(mine) === '[object Array]' && mine.length) {
      html += '<div class="acd-certs-box"><h2>이 기기에서 발급한 수료증</h2><ul class="acd-certs-list">';
      for (var m = 0; m < mine.length && m < 8; m++) {
        var ct = mine[m];
        if (!ct || !ct.no) continue;
        html += '<li><b>' + esc(ct.name) + '</b><span>' + esc(ct.course) + '</span>' +
          '<span class="acd-cert-no">' + esc(ct.no) + '</span>' +
          '<button type="button" class="acd-btn acd-btn--sm acd-btn--ghost" data-cert="' + esc(ct.no) + '">수료증 보기</button></li>';
      }
      html += '</ul></div>';
    }

    html += '<p class="acd-sub" style="margin-top:18px">공용 기기에서는 다 쓰신 뒤 <b>잠그기</b>를 눌러 주세요. 수료증 발급 기록은 이 기기에만 남습니다.</p>';
    return html;
  }

  var hubBound = false;
  function bindHub() {
    if (hubBound) return;   /* 목록을 다시 그려도 클릭 처리는 한 번만 */
    hubBound = true;
    els.hub.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== els.hub) {
        if (t.getAttribute) {
          var open = t.getAttribute('data-open');
          var again = t.getAttribute('data-restart');
          var cert = t.getAttribute('data-cert');
          if (open) { openCourse(open, 1); return; }
          if (again) { resetWork(again); return; }
          if (cert) { openCertByNo(cert); return; }
        }
        t = t.parentNode;
      }
    });
  }

  function openCertByNo(no) {
    var all = readJSON('localStorage', LS_CERTS, []);
    if (Object.prototype.toString.call(all) !== '[object Array]') return;
    for (var i = 0; i < all.length; i++) {
      if (all[i] && all[i].no === no) {
        var course = courseById(all[i].courseId);
        if (!course) return;
        openCourse(course.id, 4);
        S.cert = all[i];
        S.submitted = true;
        S.pledge = true;
        renderStep();
        return;
      }
    }
  }

  function resetWork(courseId) {
    var c = courseById(courseId);
    if (!c) return;
    S.answers = {};
    S.submitted = false;
    S.result = null;
    S.cert = null;
    S.pledge = false;
    S.mail = 'idle';
    saveWork();
    openCourse(courseId, 1);
  }

  /* ── 과정 화면 ────────────────────────────────────────── */
  function openCourse(id, step) {
    var c = courseById(id);
    if (!c) { showHub(); return; }
    S.course = c;
    S.step = step || 1;
    S.answers = {};
    S.pledge = false;
    S.pledgeAt = '';
    S.submitted = false;
    S.result = null;
    S.mail = 'idle';
    S.cert = certsFor(c.id)[0] || (S.cert && S.cert.courseId === c.id ? S.cert : null);
    if (S.cert) { S.submitted = true; S.pledge = true; S.result = { restored: true }; }
    loadProfile();
    loadWork(c.id);
    S.view = 'course';
    els.gate.hidden = true;
    els.hub.hidden = true;
    els.course.hidden = false;
    doc.title = c.title + ' | 🎓 운영자 자료실 · 지도자 과정';
    renderStep();
    try { win.scrollTo(0, 0); } catch (e) { /* 무시 */ }
  }

  function stepName(n) {
    return ['', '교재 & 강의', '윤리 서약', '이수 평가', '수료증'][n] || '';
  }

  function renderStep() {
    var c = S.course;
    if (!c) return;
    var html = '';

    /* 머리 */
    html += '<div class="acd-course-head">';
    html += '<button type="button" class="acd-back" data-back>← 과정 목록</button>';
    html += '<div class="acd-course-title"><h1>' + esc(c.title) + '</h1><p>' + esc(c.sub) + '</p></div>';
    html += '<button type="button" class="acd-lock-mini" data-lock>🔒 잠그기</button>';
    html += '</div>';

    /* 단계 탭 */
    html += '<nav class="acd-steps" aria-label="과정 단계">';
    for (var n = 1; n <= 4; n++) {
      var cls = 'acd-step' + (S.step === n ? ' is-on' : '');
      if (n === 4 && S.cert) cls += ' is-done';
      if (n === 2 && S.pledge) cls += ' is-done';
      if (n === 3 && S.submitted && S.result && S.result.pass) cls += ' is-done';
      html += '<button type="button" class="' + cls + '" data-step="' + n + '"' + (S.step === n ? ' aria-current="step"' : '') + '>' +
        '<b>0' + n + '</b>' + esc(stepName(n)) + '</button>';
    }
    html += '</nav>';

    /* 판 1 — 교재 & 강의 */
    html += '<section class="acd-panel" data-panel="1"' + (S.step === 1 ? '' : ' hidden') + '>';
    html += '<h2 class="acd-h2">① 교재와 영상 강의로 먼저 배웁니다</h2>';
    html += '<p class="acd-sub">전자책을 읽고 영상 강의를 들으신 뒤에 시험에 응시하시면 훨씬 수월합니다. 자료는 준비되는 대로 이 자리에서 바로 열립니다.</p>';
    html += '<div class="acd-mat">';

    /* 전자책 */
    html += '<div class="acd-mat-card">';
    html += '<h3><span>📘</span> ' + esc(c.handbookName) + '</h3>';
    html += '<p>과정 전체(1~5장)와 윤리 서약서가 담긴 전자책입니다. 휴대폰에서는 ‘열기’를 누르면 PDF 뷰어로 보입니다.</p>';
    html += '<div class="acd-soon" data-soon="pdf"><span>🕰️</span><span><b>교재 PDF를 준비하고 있습니다</b>준비가 끝나면 이 자리에서 바로 열리고 내려받을 수 있습니다. 잠시 뒤 자동으로 다시 확인합니다.</span></div>';
    html += '<div class="acd-mat-actions" data-has="pdf" hidden>';
    html += '<a class="acd-btn acd-btn--sm" data-pdf-open href="#" target="_blank" rel="noopener">전자책 열기</a>';
    html += '<a class="acd-btn acd-btn--sm acd-btn--ghost" data-pdf-down href="#" download>내려받기</a>';
    html += '</div>';
    html += '<div class="acd-mat-actions"><button type="button" class="acd-btn acd-btn--sm acd-btn--ghost" data-recheck>다시 확인</button></div>';
    html += '</div>';

    /* 영상 */
    html += '<div class="acd-mat-card">';
    html += '<h3><span>🎬</span> ' + esc(c.lectureName) + '</h3>';
    html += '<p>24장 슬라이드로 진행되는 강의입니다. 재생 버튼을 누르면 이 자리에서 바로 시작됩니다.</p>';
    html += '<video class="acd-video" controls playsinline preload="metadata" data-video hidden></video>';
    html += '<div class="acd-soon" data-soon="video"><span>🕰️</span><span><b>영상 강의를 준비하고 있습니다</b>준비가 끝나면 이 자리에서 바로 재생됩니다. 잠시 뒤 자동으로 다시 확인합니다.</span></div>';
    html += '</div>';

    html += '</div>';

    html += '<h3 class="acd-h3">이 과정에서 배우는 것</h3>';
    html += '<ul class="acd-toc">';
    for (var t = 0; t < c.toc.length; t++) {
      html += '<li><b>' + esc(c.toc[t].no) + '</b><span>' + esc(c.toc[t].text) + '</span></li>';
    }
    html += '</ul>';
    html += '<div class="acd-course-actions" style="margin-top:18px">';
    html += '<button type="button" class="acd-btn" data-step="2">서약서 읽고 동의하기 →</button>';
    html += '</div>';
    html += '</section>';

    /* 판 2 — 윤리 서약 */
    html += '<section class="acd-panel" data-panel="2"' + (S.step === 2 ? '' : ' hidden') + '>';
    html += '<h2 class="acd-h2">② 윤리 및 비밀유지 서약</h2>';
    html += '<p class="acd-sub">본부장님으로서 지켜야 할 약속입니다. 끝까지 읽으시고 동의해 주시면 시험에 응시하실 수 있습니다.</p>';
    html += '<div class="acd-pledge">';
    html += '<p class="acd-pledge-title">' + esc(c.pledge.title) + '</p>';
    html += '<p>' + esc(c.pledge.lead) + '</p>';
    html += '<ol>';
    for (var a = 0; a < c.pledge.articles.length; a++) html += '<li>' + esc(c.pledge.articles[a]) + '</li>';
    html += '</ol>';
    html += '<p class="acd-pledge-sign">' + esc(c.pledge.sign) + '</p>';
    html += '</div>';
    html += '<label class="acd-agree' + (S.pledge ? ' is-on' : '') + '">';
    html += '<input type="checkbox" id="acd-agree"' + (S.pledge ? ' checked' : '') + '>';
    html += '<span>위 서약서의 내용을 모두 읽었으며, 지역 본부장으로서 이에 동의합니다.</span>';
    html += '</label>';
    html += '<p class="acd-agree-note" id="acd-agree-note">' + (S.pledge
      ? '동의하셨습니다 · ' + esc(S.pledgeAt || stampNow()) + '. 이제 시험에 응시하실 수 있습니다.'
      : '동의하시면 과정 이수 평가(24문항)가 열립니다.') + '</p>';
    html += '<div class="acd-course-actions" style="margin-top:16px">';
    html += '<button type="button" class="acd-btn" data-step="3">과정 이수 평가 보기 →</button>';
    html += '</div>';
    html += '</section>';

    /* 판 3 — 시험 */
    html += '<section class="acd-panel" data-panel="3"' + (S.step === 3 ? '' : ' hidden') + '>';
    if (!S.pledge) {
      html += '<h2 class="acd-h2">③ 과정 이수 평가</h2>';
      html += '<div class="acd-soon" style="margin-top:12px"><span>✍️</span><span><b>먼저 서약에 동의해 주세요</b>윤리 및 비밀유지 서약서를 읽고 동의하시면 24문항 이수 평가가 열립니다.</span></div>';
      html += '<div class="acd-course-actions" style="margin-top:14px"><button type="button" class="acd-btn" data-step="2">서약서 보기 →</button></div>';
    } else {
      html += examHTML(c);
    }
    html += '</section>';

    /* 판 4 — 수료증 */
    html += '<section class="acd-panel" data-panel="4"' + (S.step === 4 ? '' : ' hidden') + '>';
    html += certPanelHTML(c);
    html += '</section>';

    els.course.innerHTML = html;
    bindCourse();

    if (S.step === 1) startMaterialCheck(c);
    else stopMaterialCheck();
    if (S.step === 4 && S.cert) paintCert();
  }

  /* ── 시험 화면 ────────────────────────────────────────── */
  function examHTML(c) {
    var p1 = c.exam.part1, p2 = c.exam.part2;
    var total = totalQuestions(c);
    var answered = countAnswered(c);
    /* 이 기기에 남은 수료 기록만 있는 경우에는 문항을 채점 표시하지 않습니다 */
    var locked = S.submitted && !(S.result && S.result.restored);
    var html = '';

    html += '<h2 class="acd-h2">③ 과정 이수 평가 · 24문항</h2>';
    html += '<p class="acd-sub">파트 1은 보기에서 고르시고, 파트 2는 가장 알맞은 답 하나를 골라 주세요. 제출하시면 바로 채점되고, 문항별 해설이 함께 열립니다. <b>' + c.exam.pass + '문항 이상</b> 통과하시면 수료증이 발급됩니다.</p>';

    /* 응시자 정보 */
    html += '<h3 class="acd-h3">응시자 정보</h3>';
    html += '<div class="acd-form">';
    html += field('name', '성함', 'text', '예: 김본부', true);
    html += field('region', '소속 지역본부', 'text', '예: 노원지역본부', true);
    html += field('email', '이메일', 'email', '수료증을 받으실 메일', true);
    html += field('phone', '연락처', 'tel', '010-0000-0000', true);
    html += '</div>';
    html += '<p class="acd-agree-note">평가를 통과하시면 이 정보로 수료증이 만들어지고 협회로 자동 접수됩니다. 협회에서 공식 PDF 수료증을 이 메일로 보내 드립니다.</p>';

    /* 채점 결과 */
    if (S.submitted && S.result) html += resultHTML(c);

    /* 진행 막대 */
    html += '<div class="acd-exam-bar">';
    html += '<span class="acd-exam-count">답한 문항 <b id="acd-count">' + answered + '</b> / ' + total + '</span>';
    html += '<button type="button" class="acd-btn acd-btn--sm" id="acd-submit">' + (locked ? '다시 채점하기' : '제출하고 채점받기') + '</button>';
    html += '</div>';
    html += '<p class="acd-err" id="acd-exam-err" role="alert" hidden></p>';

    /* 파트 1 */
    html += '<div class="acd-part"><div class="acd-part-head"><h2>' + esc(p1.title) + '</h2><span>' + esc(p1.note) + '</span></div>';
    for (var i = 0; i < p1.questions.length; i++) {
      var q = p1.questions[i], key = 'p1-' + i;
      var given = S.answers[key];
      var mark = '';
      var cls = 'acd-q';
      if (locked) {
        var ok = given === q.a;
        cls += ok ? ' is-right is-locked' : ' is-wrong is-locked';
        mark = '<span class="acd-mark ' + (ok ? 'acd-mark--ok' : 'acd-mark--no') + '">' + (ok ? '정답' : '오답') + '</span>';
      }
      html += '<div class="' + cls + '" data-q="' + key + '">';
      html += '<div class="acd-q-head"><span class="acd-q-no">' + (i + 1) + '</span>' +
        '<p class="acd-q-text">' + q.q.replace('@@', '<span class="acd-blank" aria-label="빈칸">빈칸</span>') + '</p>' + mark + '</div>';
      html += '<select class="acd-select' + (given == null ? ' is-empty' : '') + '" data-key="' + key + '" aria-label="' + (i + 1) + '번 답 고르기"' + (locked ? ' disabled' : '') + '>';
      html += '<option value="">보기에서 고르세요</option>';
      for (var o = 0; o < q.opts.length; o++) {
        html += '<option value="' + o + '"' + (given === o ? ' selected' : '') + '>' + esc(q.opts[o]) + '</option>';
      }
      html += '</select>';
      if (locked) html += explainHTML(q, given, '(' + (q.a + 1) + '번) ' + q.opts[q.a], given == null ? '고르지 않음' : '(' + (given + 1) + '번) ' + q.opts[given]);
      html += '</div>';
    }
    html += '</div>';

    /* 파트 2 */
    html += '<div class="acd-part"><div class="acd-part-head"><h2>' + esc(p2.title) + '</h2><span>' + esc(p2.note) + '</span></div>';
    var marks = ['①', '②', '③', '④', '⑤'];
    for (var j = 0; j < p2.questions.length; j++) {
      var q2 = p2.questions[j], key2 = 'p2-' + j;
      var g2 = S.answers[key2];
      var mark2 = '';
      var cls2 = 'acd-q';
      if (locked) {
        var ok2 = g2 === q2.a;
        cls2 += ok2 ? ' is-right is-locked' : ' is-wrong is-locked';
        mark2 = '<span class="acd-mark ' + (ok2 ? 'acd-mark--ok' : 'acd-mark--no') + '">' + (ok2 ? '정답' : '오답') + '</span>';
      }
      html += '<div class="' + cls2 + '" data-q="' + key2 + '">';
      html += '<div class="acd-q-head"><span class="acd-q-no">' + (j + 1) + '</span>' +
        '<p class="acd-q-text">' + esc(q2.q) + '</p>' + mark2 + '</div>';
      html += '<div class="acd-opts' + (locked ? ' is-locked' : '') + '" role="radiogroup" aria-label="' + (j + 1) + '번 보기">';
      for (var k = 0; k < q2.opts.length; k++) {
        var on = g2 === k;
        html += '<label class="acd-opt' + (on ? ' is-on' : '') + '">' +
          '<input type="radio" name="' + key2 + '" value="' + k + '" data-key="' + key2 + '"' + (on ? ' checked' : '') + (locked ? ' disabled' : '') + '>' +
          '<span class="acd-opt-mark">' + marks[k] + '</span>' +
          '<span class="acd-opt-txt">' + esc(q2.opts[k]) + '</span></label>';
      }
      html += '</div>';
      if (locked) html += explainHTML(q2, g2, '(' + marks[q2.a] + ') ' + q2.opts[q2.a], g2 == null ? '고르지 않음' : '(' + marks[g2] + ') ' + q2.opts[g2]);
      html += '</div>';
    }
    html += '</div>';

    /* 아래쪽 제출 단추 (긴 화면에서 위로 올라가지 않게) */
    html += '<div class="acd-course-actions" style="margin-top:20px">';
    html += '<button type="button" class="acd-btn acd-btn--lg" id="acd-submit2">' + (locked ? '다시 채점하기' : '제출하고 채점받기') + '</button>';
    html += '</div>';
    return html;
  }

  function field(name, label, type, ph, required) {
    return '<label class="acd-field"><span class="acd-label">' + esc(label) + (required ? ' *' : '') + '</span>' +
      '<input class="acd-input" type="' + type + '" data-field="' + name + '" value="' + esc(S.profile[name] || '') + '"' +
      ' placeholder="' + esc(ph) + '" autocomplete="' + (name === 'email' ? 'email' : (name === 'phone' ? 'tel' : 'off')) + '"' +
      (S.submitted && S.result && S.result.pass ? ' readonly' : '') + '></label>';
  }

  function explainHTML(q, given, ansText, myText) {
    var html = '<div class="acd-explain">';
    html += '정답 <span class="acd-ans">' + esc(ansText) + '</span>';
    if (given !== q.a) html += ' · 내가 고른 답 <span class="acd-myans">' + esc(myText) + '</span>';
    html += '<br>' + esc(q.why || '');
    html += '</div>';
    return html;
  }

  function countAnswered(c) {
    var n = 0, i;
    for (i = 0; i < c.exam.part1.questions.length; i++) if (S.answers['p1-' + i] != null) n++;
    for (i = 0; i < c.exam.part2.questions.length; i++) if (S.answers['p2-' + i] != null) n++;
    return n;
  }

  function resultHTML(c) {
    var r = S.result;
    if (!r || r.restored) return '';
    var html = '<div class="acd-result ' + (r.pass ? 'is-pass' : 'is-fail') + '">';
    html += '<div class="acd-result-top">';
    html += '<div class="acd-score"><b>' + r.score + '</b><span>점</span></div>';
    html += '<div class="acd-result-txt">';
    html += '<span class="acd-verdict ' + (r.pass ? 'acd-verdict--pass' : 'acd-verdict--fail') + '">' + (r.pass ? '🎉 통과 · 수료' : '아직 통과하지 못했습니다') + '</span>';
    html += '<h2>' + (r.pass ? '축하합니다! 과정 이수 평가를 통과하셨습니다.' : '조금만 더 하면 됩니다. 해설을 보고 다시 도전해 주세요.') + '</h2>';
    html += '<p>' + esc(r.total) + '문항 중 <b>' + r.correct + '문항</b> 정답 · 통과 기준 ' + c.exam.pass + '문항 이상 · ' + esc(r.at) + '</p>';
    html += '</div></div>';
    html += '<div class="acd-result-actions">';
    if (r.pass) {
      html += '<button type="button" class="acd-btn acd-btn--sm" data-step="4">🎓 수료증 보기 →</button>';
      if (S.cert) html += '<button type="button" class="acd-btn acd-btn--sm acd-btn--ghost" data-mail-retry>협회 접수 다시 보내기</button>';
    } else {
      html += '<button type="button" class="acd-btn acd-btn--sm" data-retry>다시 응시하기</button>';
    }
    html += '</div></div>';
    return html;
  }

  /* ── 채점 ─────────────────────────────────────────────── */
  function readProfile() {
    ['name', 'region', 'email', 'phone'].forEach(function (k) {
      var el = els.course.querySelector('[data-field="' + k + '"]');
      if (el) S.profile[k] = String(el.value || '').trim();
    });
    set('localStorage', LS_PROFILE, JSON.stringify(S.profile));
  }
  function loadProfile() {
    var p = readJSON('localStorage', LS_PROFILE, null);
    if (p && typeof p === 'object') {
      S.profile = {
        name: String(p.name || ''), region: String(p.region || ''),
        email: String(p.email || ''), phone: String(p.phone || '')
      };
    }
  }

  function validate() {
    readProfile();
    var p = S.profile;
    if (!p.name) return { field: 'name', msg: '성함을 적어 주세요.' };
    if (!p.region) return { field: 'region', msg: '소속 지역본부를 적어 주세요.' };
    if (!p.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email)) return { field: 'email', msg: '수료증을 받으실 이메일을 정확히 적어 주세요.' };
    if (!p.phone || String(p.phone).replace(/[^0-9]/g, '').length < 9) return { field: 'phone', msg: '연락처를 정확히 적어 주세요.' };
    var c = S.course, i;
    for (i = 0; i < c.exam.part1.questions.length; i++) if (S.answers['p1-' + i] == null) return { missing: i + 1, msg: '파트 1의 ' + (i + 1) + '번 문항이 비어 있습니다.' };
    for (i = 0; i < c.exam.part2.questions.length; i++) if (S.answers['p2-' + i] == null) return { missing: 12 + i + 1, msg: '파트 2의 ' + (i + 1) + '번 문항이 비어 있습니다.' };
    return null;
  }

  function submitExam() {
    var bad = validate();
    var err = doc.getElementById('acd-exam-err');
    if (bad) {
      if (err) { err.textContent = bad.msg + ' 모든 문항에 답하시면 채점합니다.'; err.hidden = false; }
      if (bad.field) {
        var f = els.course.querySelector('[data-field="' + bad.field + '"]');
        if (f) { try { f.focus(); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { /* 무시 */ } }
      } else if (bad.missing) {
        var qs = els.course.querySelectorAll('[data-q]');
        var target = qs[bad.missing - 1];
        if (target) { try { target.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e2) { /* 무시 */ } }
      }
      return;
    }
    if (err) err.hidden = true;

    var c = S.course;
    var correct = 0, i;
    for (i = 0; i < c.exam.part1.questions.length; i++) if (S.answers['p1-' + i] === c.exam.part1.questions[i].a) correct++;
    for (i = 0; i < c.exam.part2.questions.length; i++) if (S.answers['p2-' + i] === c.exam.part2.questions[i].a) correct++;
    var total = totalQuestions(c);
    var score = Math.round(correct / total * 100);
    S.result = {
      correct: correct, total: total, score: score,
      pass: correct >= c.exam.pass, at: stampNow()
    };
    S.submitted = true;

    if (S.result.pass) {
      S.cert = makeCert(c);
      saveCert(S.cert);
      sendMail(S.cert);
      S.step = 4;
      renderStep();
      return;
    }
    saveWork();
    renderStep();
    var res = els.course.querySelector('.acd-result');
    if (res) { try { res.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e3) { /* 무시 */ } }
  }

  /* ── 수료증 ───────────────────────────────────────────── */
  function makeCertNo(c) {
    var d = new Date();
    var abc = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    var used = {};
    var all = readJSON('localStorage', LS_CERTS, []);
    if (Object.prototype.toString.call(all) === '[object Array]') {
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].no) used[all[i].no] = 1;
    }
    var no = '';
    for (var t = 0; t < 50; t++) {
      var tail = '';
      for (var k = 0; k < 4; k++) tail += abc.charAt(Math.floor(Math.random() * abc.length));
      no = 'CMJ-LC1-' + d.getFullYear() + '-' + tail;
      if (!used[no]) break;
    }
    return no;
  }

  function makeCert(c) {
    var d = new Date();
    return {
      courseId: c.id,
      course: c.title,
      name: S.profile.name,
      region: S.profile.region,
      email: S.profile.email,
      phone: S.profile.phone,
      no: makeCertNo(c),
      score: S.result ? S.result.score : 0,
      correct: S.result ? S.result.correct : 0,
      total: S.result ? S.result.total : 0,
      issuedAt: d.toISOString(),
      issuedKy: todayKy(),
      issuedStamp: stampNow(),
      pledgeAt: S.pledgeAt || stampNow()
    };
  }

  function saveCert(cert) {
    var all = readJSON('localStorage', LS_CERTS, []);
    if (Object.prototype.toString.call(all) !== '[object Array]') all = [];
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i] && all[i].no === cert.no) continue;
      out.push(all[i]);
    }
    out.unshift(cert);
    set('localStorage', LS_CERTS, JSON.stringify(out.slice(0, 20)));
  }

  function certPanelHTML(c) {
    if (!S.cert) {
      return '<h2 class="acd-h2">④ 수료증</h2>' +
        '<div class="acd-cert-empty"><p>과정 이수 평가를 통과하시면 이곳에 <b>성함·과정명·수료번호·수료일·협회 직인</b>이 담긴 수료증이 바로 나타납니다.<br>인쇄하거나 이미지로 저장해 두실 수 있습니다.</p>' +
        '<div class="acd-course-actions" style="justify-content:center;margin-top:14px"><button type="button" class="acd-btn" data-step="3">과정 이수 평가 보기 →</button></div></div>';
    }
    var cert = S.cert;
    var html = '<h2 class="acd-h2">④ 수료증</h2>';
    html += '<p class="acd-sub">수료를 진심으로 축하합니다. 수료증은 인쇄하거나 이미지로 저장하실 수 있고, 협회에는 자동으로 접수되었습니다.</p>';
    html += '<div class="acd-cert-actions">';
    html += '<button type="button" class="acd-btn acd-btn--sm" id="acd-print">🖨️ 인쇄 · PDF 저장</button>';
    html += '<button type="button" class="acd-btn acd-btn--sm acd-btn--ghost" id="acd-png">🖼️ 이미지로 저장</button>';
    html += '<button type="button" class="acd-btn acd-btn--sm acd-btn--ghost" data-mail-retry>협회 접수 다시 보내기</button>';
    html += '</div>';
    html += '<div class="acd-cert-status" id="acd-mail-status"' + (S.mail === 'idle' ? ' hidden' : '') + '>' + mailStatusHTML() + '</div>';
    html += '<div id="acd-cert-wrap"></div>';
    html += '<p class="acd-cert-note">수료번호 <b>' + esc(cert.no) + '</b> · 이 수료증은 이 기기에 보관되며, 협회에서 공식 PDF 수료증을 ' + esc(cert.email || '응시자 메일') + ' 로 보내 드립니다.</p>';
    html += '<p class="acd-cert-disclaim">※ 본 수료증은 협회 공식 교육 이수 증서입니다. 민간자격 등록 전이므로 우선 수료증으로 먼저 지급하며, 수료 후 3개월 활동 실적을 쌓으신 뒤 정식 자격증을 신청하실 수 있습니다.</p>';
    return html;
  }

  function paintCert() {
    var wrap = doc.getElementById('acd-cert-wrap');
    if (!wrap || !S.cert) return;
    var cert = S.cert;
    var name = cert.name || '응시자';
    var html = '<article class="acd-cert" id="acd-cert" aria-label="수료증">';
    html += '<div class="acd-cert-in">';
    html += '<p class="acd-cert-org">' + esc(ORG) + '</p>';
    html += '<p class="acd-cert-en">CHAMINJAE FUTURE EDUCATION ASSOCIATION</p>';
    html += '<p class="acd-cert-no">제 ' + esc(String(cert.no).replace(/^CMJ-LC1-/, '')) + ' 호</p>';
    html += '<h2 class="acd-cert-title">수 료 증</h2>';
    html += '<p class="acd-cert-en2">CERTIFICATE OF COMPLETION</p>';
    html += '<div class="acd-cert-rule"></div>';
    html += '<p class="acd-cert-name">' + esc(name) + '</p>';
    html += '<p class="acd-cert-region">' + esc(cert.region || '') + '</p>';
    html += '<p class="acd-cert-body">위 사람은 참인재미래교육협회가 시행하는 <em>「' + esc(cert.course) + '」</em> 과정을 성실히 이수하고 소정의 평가를 통과하였으므로 이 수료증을 수여합니다.</p>';
    html += '<div class="acd-cert-bottom">';
    html += '<p class="acd-cert-date">' + esc(cert.issuedKy || todayKy()) + '</p>';
    html += '<p class="acd-cert-issuer">' + esc(ORG) + ' 회장 <b>최금란</b>' +
      '<span class="acd-seal" aria-hidden="true">참인재<br>미래교육<br>협회인</span></p>';
    html += '</div>';
    html += '<p class="acd-cert-code">수료번호 ' + esc(cert.no) + ' · ' + esc(ORG) + '</p>';
    html += '</div></article>';
    wrap.innerHTML = html;
  }

  function mailStatusHTML() {
    if (S.mail === 'sending') return '협회로 접수 중입니다… 잠시만 기다려 주세요.';
    if (S.mail === 'sent') return '✅ <b>협회 접수 완료</b> — 수료 정보가 ' + ORG + ' 메일(<b>chaminjae.office@gmail.com</b>)로 전송되었습니다. 공식 PDF 수료증은 확인 후 보내 드립니다.';
    if (S.mail === 'failed') return '⚠️ 자동 접수가 되지 않았습니다. ' + esc(S.mailMsg || '') + ' 아래 <b>협회 접수 다시 보내기</b>를 눌러 주시거나, 이 화면을 캡처해 협회로 보내 주세요.';
    return '';
  }

  function refreshMailStatus() {
    var box = doc.getElementById('acd-mail-status');
    if (!box) return;
    if (S.mail === 'idle') { box.hidden = true; return; }
    box.hidden = false;
    box.className = 'acd-cert-status' + (S.mail === 'sent' ? ' is-ok' : (S.mail === 'failed' ? ' is-no' : ''));
    box.innerHTML = mailStatusHTML();
  }

  /* ── 협회 메일 접수 (FormSubmit) ──────────────────────── */
  function sendMail(cert) {
    if (!cert) return;
    S.mail = 'sending';
    S.mailMsg = '';
    refreshMailStatus();

    var body = new URLSearchParams();
    body.append('_subject', '[수료 평가 통과 · 수료증 발급] ' + cert.name + ' · ' + cert.course);
    body.append('_template', 'table');
    body.append('성함', cert.name);
    body.append('이메일', cert.email);
    body.append('연락처', cert.phone);
    body.append('소속 지역본부', cert.region);
    body.append('과정명', cert.course);
    body.append('평가 결과', '통과 · ' + cert.total + '문항 중 ' + cert.correct + '문항 정답 (' + cert.score + '점)');
    body.append('수료번호', cert.no);
    body.append('수료일', cert.issuedKy);
    body.append('서약 동의', '동의 (' + cert.pledgeAt + ')');
    body.append('수료 일시', cert.issuedStamp);
    body.append('발급 화면', SITE + '/academy.html');

    var ctrl = null, timer = null;
    if (typeof AbortController === 'function') {
      ctrl = new AbortController();
      timer = win.setTimeout(function () { ctrl.abort(); }, 25000);
    }
    S.mailTries++;

    win.fetch(MAIL_ENDPOINT, {
      method: 'POST', body: body, redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) win.clearTimeout(timer);
      if (!res.ok) throw new Error('http-' + res.status);
      return res.text();
    }).then(function (text) {
      var data = null;
      try { data = JSON.parse(text); } catch (e) { /* 무시 */ }
      var ok = !!data && (data.success === true || data.success === 'true');
      if (!ok) throw new Error((data && (data.message || data.error)) || '전송 결과를 확인하지 못했습니다.');
      S.mail = 'sent';
      refreshMailStatus();
    }).catch(function (err) {
      if (timer) win.clearTimeout(timer);
      S.mail = 'failed';
      S.mailMsg = (err && err.name === 'AbortError') ? '응답이 늦어 전송을 멈췄습니다.' : '';
      refreshMailStatus();
    });
  }

  /* ── 자료(교재·영상) 준비 상태 확인 ──────────────────── */
  var matTimer = null, matEl = null, matCourse = null, matChecks = 0;

  function probe(url) {
    if (!win.fetch) return Promise.resolve(false);
    return win.fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (res) {
      var ct = (res.headers && res.headers.get('content-type')) || '';
      return res.ok && !/text\/html/i.test(ct);
    }).catch(function () { return false; });
  }

  function applyMaterials(course, pdfOk, videoOk) {
    if (!matEl) return;
    var pdfOpen = matEl.querySelector('[data-pdf-open]');
    var pdfDown = matEl.querySelector('[data-pdf-down]');
    var pdfBox = matEl.querySelector('[data-has="pdf"]');
    var pdfSoon = matEl.querySelector('[data-soon="pdf"]');
    if (pdfOk) {
      if (pdfOpen) pdfOpen.href = course.handbook;
      if (pdfDown) pdfDown.href = course.handbook;
      if (pdfBox) pdfBox.hidden = false;
      if (pdfSoon) pdfSoon.hidden = true;
    } else {
      if (pdfBox) pdfBox.hidden = true;
      if (pdfSoon) pdfSoon.hidden = false;
    }
    var video = matEl.querySelector('[data-video]');
    var videoSoon = matEl.querySelector('[data-soon="video"]');
    if (videoOk && video) {
      if (video.getAttribute('src') !== course.lecture) {
        video.setAttribute('src', course.lecture);
        video.hidden = false;
      }
      if (videoSoon) videoSoon.hidden = true;
    } else if (video) {
      video.hidden = true;
      if (videoSoon) videoSoon.hidden = false;
    }
  }

  function checkMaterials(course) {
    if (!course) return;
    Promise.all([probe(course.handbook), probe(course.lecture)]).then(function (r) {
      applyMaterials(course, r[0], r[1]);
      /* 둘 다 아직이면 잠시 뒤 다시 (다른 작업이 파일을 만드는 중일 수 있음) */
      if (!r[0] || !r[1]) {
        matChecks++;
        if (matChecks < 40) {
          matTimer = win.setTimeout(function () {
            if (matCourse && matCourse.id === course.id) checkMaterials(course);
          }, 15000);
        }
      }
    });
  }

  function startMaterialCheck(course) {
    stopMaterialCheck();
    matCourse = course;
    matChecks = 0;
    matEl = els.course;
    checkMaterials(course);
  }
  function stopMaterialCheck() {
    if (matTimer) { win.clearTimeout(matTimer); matTimer = null; }
    matCourse = null;
    matEl = null;
  }

  /* ── 수료증 이미지 저장 (canvas) ──────────────────────── */
  function saveCertImage(cert) {
    var W = 1600, H = 1131;
    var cv = doc.createElement('canvas');
    cv.width = W;
    cv.height = H;
    var x = cv.getContext('2d');
    if (!x) return false;

    x.fillStyle = '#FFFCF5';
    x.fillRect(0, 0, W, H);
    var g = x.createRadialGradient(W / 2, -180, 60, W / 2, -180, 900);
    g.addColorStop(0, 'rgba(243,236,225,.95)');
    g.addColorStop(1, 'rgba(255,252,245,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);

    x.strokeStyle = 'rgba(59,82,73,.55)';
    x.lineWidth = 5;
    x.strokeRect(32, 32, W - 64, H - 64);
    x.strokeStyle = 'rgba(198,125,83,.5)';
    x.lineWidth = 1.5;
    x.strokeRect(50, 50, W - 100, H - 100);

    var serif = '"Noto Serif KR", "Nanum Myeongjo", Georgia, serif';
    var sans = '"Noto Sans KR", "Malgun Gothic", sans-serif';
    x.textAlign = 'center';

    x.fillStyle = '#2C3D35';
    x.font = '600 32px ' + serif;
    x.fillText(ORG, W / 2, 138);
    x.fillStyle = '#9A927F';
    x.font = '14px ' + sans;
    x.fillText('CHAMINJAE FUTURE EDUCATION ASSOCIATION', W / 2, 166);

    x.textAlign = 'right';
    x.fillStyle = '#6E675B';
    x.font = '18px ' + sans;
    x.fillText('제 ' + String(cert.no).replace(/^CMJ-LC1-/, '') + ' 호', W - 96, 214);

    x.textAlign = 'center';
    x.fillStyle = '#2C3D35';
    x.font = '600 76px ' + serif;
    x.fillText('수 료 증', W / 2, 318);
    x.fillStyle = '#9A927F';
    x.font = '13px ' + sans;
    x.fillText('CERTIFICATE OF COMPLETION', W / 2, 348);
    x.fillStyle = '#2C3D35';
    x.font = '600 76px ' + serif;

    x.strokeStyle = 'rgba(150,82,47,.55)';
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(W / 2 - 90, 352);
    x.lineTo(W / 2 + 90, 352);
    x.stroke();

    x.fillStyle = '#2B2A26';
    x.font = '600 56px ' + serif;
    x.fillText(cert.name || '', W / 2, 462);
    x.fillStyle = '#6E675B';
    x.font = '19px ' + sans;
    x.fillText(cert.region || '', W / 2, 500);

    /* 본문 — 과정명이 길면 글자를 줄여 두 줄로 */
    x.fillStyle = '#3A3832';
    var bodyFont = 23;
    x.font = bodyFont + 'px ' + sans;
    var line1 = '위 사람은 참인재미래교육협회가 시행하는';
    var courseText = '「' + (cert.course || '') + '」 과정을 성실히 이수하고 소정의 평가를 통과하였으므로';
    while (x.measureText(courseText).width > W - 320 && bodyFont > 17) {
      bodyFont -= 1;
      x.font = bodyFont + 'px ' + sans;
    }
    var line3 = '이 수료증을 수여합니다.';
    x.fillText(line1, W / 2, 612);
    x.fillText(courseText, W / 2, 612 + bodyFont + 18);
    x.fillText(line3, W / 2, 612 + (bodyFont + 18) * 2);

    /* 날짜 · 발급자 (가운데 정렬) */
    x.textAlign = 'center';
    x.fillStyle = '#3A3832';
    x.font = '24px ' + serif;
    x.fillText(cert.issuedKy || todayKy(), W / 2, H - 196);

    var issuer = ORG + ' 회장 최금란';
    x.font = '26px ' + serif;
    var iw = x.measureText(issuer).width;
    var sealR = 40;
    var shift = (iw / 2 + sealR + 18) / 2;   /* 직인까지 함께 가운데 */
    x.fillStyle = '#2C3D35';
    x.fillText(issuer, W / 2 - shift, H - 140);

    /* 직인 */
    x.save();
    x.translate(W / 2 - shift + iw / 2 + sealR + 34, H - 150);
    x.rotate(-7 * Math.PI / 180);
    x.strokeStyle = 'rgba(180,70,47,.92)';
    x.lineWidth = 3.5;
    x.beginPath();
    x.arc(0, 0, sealR, 0, Math.PI * 2);
    x.stroke();
    x.fillStyle = 'rgba(180,70,47,.92)';
    x.textAlign = 'center';
    x.font = '600 12px ' + serif;
    x.fillText('참인재', 0, -12);
    x.fillText('미래교육', 0, 4);
    x.fillText('협회인', 0, 20);
    x.restore();

    x.textAlign = 'center';
    x.fillStyle = '#8C8578';
    x.font = '14px ui-monospace, Menlo, monospace';
    x.fillText('※ 본 수료증은 협회 공식 교육 이수 증서입니다. 민간자격 등록 전이므로 우선 수료증으로 먼저 지급하며,', W / 2, H - 100);
    x.fillText('수료 후 3개월 활동 실적을 쌓으신 뒤 정식 자격증을 신청하실 수 있습니다.', W / 2, H - 80);
    x.fillStyle = '#8C8578';
    x.font = '13px ui-monospace, Menlo, monospace';
    x.fillText('수료번호 ' + cert.no + ' · ' + ORG, W / 2, H - 54);

    var fname = '수료증_' + String(cert.name || '응시자').replace(/[\\/:*?"<>|\s]/g, '') + '_' + cert.no + '.png';
    function done(url) {
      var a = doc.createElement('a');
      a.href = url;
      a.download = fname;
      doc.body.appendChild(a);
      a.click();
      win.setTimeout(function () { doc.body.removeChild(a); }, 1200);
    }
    if (cv.toBlob) {
      cv.toBlob(function (blob) {
        if (!blob) { done(cv.toDataURL('image/png')); return; }
        var url = URL.createObjectURL(blob);
        done(url);
        win.setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
      }, 'image/png');
    } else {
      done(cv.toDataURL('image/png'));
    }
    return true;
  }

  /* ── 진행 저장 (탭 새로 고침 대비) ────────────────────── */
  function saveWork() {
    if (!S.course) return;
    try {
      set('sessionStorage', SS_WORK + ':' + S.course.id, JSON.stringify({
        answers: S.answers, pledge: S.pledge, pledgeAt: S.pledgeAt,
        submitted: S.submitted, result: S.result, step: S.step
      }));
    } catch (e) { /* 무시 */ }
  }
  function loadWork(courseId) {
    var w = readJSON('sessionStorage', SS_WORK + ':' + courseId, null);
    if (!w || typeof w !== 'object') return;
    if (w.answers && typeof w.answers === 'object') S.answers = w.answers;
    S.pledge = !!w.pledge;
    S.pledgeAt = String(w.pledgeAt || '');
    if (w.result && !S.cert) { S.result = w.result; S.submitted = !!w.submitted; }
  }

  /* ── 과정 화면 동작 ──────────────────────────────────── */
  var courseBound = false;
  function bindCourse() {
    if (!courseBound) {
      courseBound = true;
      els.course.addEventListener('click', onCourseClick);
      els.course.addEventListener('change', onCourseChange);
    }
    /* 영상이 열리지 않으면 준비중 안내로 되돌립니다 (판을 다시 그릴 때마다 새 요소) */
    var v = els.course.querySelector('[data-video]');
    if (v) {
      v.addEventListener('error', function () {
        var soon = els.course.querySelector('[data-soon="video"]');
        v.hidden = true;
        if (soon) soon.hidden = false;
      });
    }
  }

  function onCourseClick(e) {
    var t = e.target;
    while (t && t !== els.course) {
      if (t.getAttribute) {
        if (t.hasAttribute('data-back')) { showHub(); return; }
        if (t.hasAttribute('data-lock')) { forgetAuth(); showGate(); return; }
        var st = t.getAttribute('data-step');
        if (st) { goStep(parseInt(st, 10)); return; }
        if (t.hasAttribute('data-recheck')) { matChecks = 0; checkMaterials(S.course); return; }
        if (t.hasAttribute('data-retry')) { retryExam(); return; }
        if (t.hasAttribute('data-mail-retry')) { if (S.cert && S.mail !== 'sending') sendMail(S.cert); return; }
        if (t.id === 'acd-submit' || t.id === 'acd-submit2') { submitExam(); return; }
        if (t.id === 'acd-print') { win.print(); return; }
        if (t.id === 'acd-png') { if (S.cert && !saveCertImage(S.cert)) alert('이 브라우저에서는 이미지 저장을 지원하지 않습니다. 인쇄로 저장해 주세요.'); return; }
      }
      t = t.parentNode;
    }
  }

  function onCourseChange(e) {
    var t = e.target;
    if (!t) return;
    if (t.hasAttribute && t.hasAttribute('data-field')) readProfile();
    if (t.classList && t.classList.contains('acd-select') && t.hasAttribute('data-key')) {
      var key = t.getAttribute('data-key');
      var v = t.value === '' ? null : parseInt(t.value, 10);
      if (v == null) delete S.answers[key]; else S.answers[key] = v;
      t.classList.toggle('is-empty', v == null);
      var cnt = doc.getElementById('acd-count');
      if (cnt) cnt.textContent = countAnswered(S.course);
      saveWork();
      return;
    }
    if (t.type === 'radio' && t.hasAttribute('data-key')) {
      var k2 = t.getAttribute('data-key');
      S.answers[k2] = parseInt(t.value, 10);
      var group = t.closest ? t.closest('.acd-opts') : null;
      if (group) {
        var opts = group.querySelectorAll('.acd-opt');
        for (var i = 0; i < opts.length; i++) opts[i].classList.remove('is-on');
      }
      var lab = t.closest ? t.closest('.acd-opt') : null;
      if (lab) lab.classList.add('is-on');
      var cnt2 = doc.getElementById('acd-count');
      if (cnt2) cnt2.textContent = countAnswered(S.course);
      saveWork();
      return;
    }
    if (t.id === 'acd-agree') {
      S.pledge = !!t.checked;
      S.pledgeAt = S.pledge ? stampNow() : '';
      var wrap = t.closest ? t.closest('.acd-agree') : null;
      if (wrap) wrap.classList.toggle('is-on', S.pledge);
      var note = doc.getElementById('acd-agree-note');
      if (note) {
        note.textContent = S.pledge
          ? '동의하셨습니다 · ' + S.pledgeAt + '. 이제 시험에 응시하실 수 있습니다.'
          : '동의하시면 과정 이수 평가(24문항)가 열립니다.';
      }
      saveWork();
    }
  }

  function goStep(n) {
    if (n === 3 && !S.pledge) { S.step = 2; renderStep(); return; }
    S.step = n;
    saveWork();
    renderStep();
    try { win.scrollTo(0, 0); } catch (e) { /* 무시 */ }
  }

  function retryExam() {
    S.answers = {};
    S.submitted = false;
    S.result = null;
    S.cert = null;
    S.mail = 'idle';
    S.step = 3;
    saveWork();
    renderStep();
  }

  /* ── 시작 ─────────────────────────────────────────────── */
  function init() {
    els.gate = doc.getElementById('acd-gate');
    els.hub = doc.getElementById('acd-hub');
    els.course = doc.getElementById('acd-course');
    els.gateForm = doc.getElementById('acd-gate-form');
    els.pass = doc.getElementById('acd-pass');
    els.gateErr = doc.getElementById('acd-gate-err');
    if (!els.gate || !els.hub || !els.course) return;

    bindGate();
    loadProfile();

    if (!isUnlocked()) { showGate(); return; }

    /* 주소에 과정이 있으면 바로 그 과정으로 (예: academy.html?course=companion-2&step=2) */
    var q = {};
    try {
      var sp = new URLSearchParams(location.search);
      q.course = sp.get('course') || '';
      q.step = parseInt(sp.get('step') || '1', 10) || 1;
    } catch (e) { /* 무시 */ }
    if (q.course && courseById(q.course)) openCourse(q.course, q.step);
    else showHub();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();

  /* 다른 화면에서 확인할 수 있게 */
  win.CJAcademy = {
    courses: function () { return COURSES.map(function (c) { return { id: c.id, title: c.title }; }); },
    unlock: isUnlocked,
    reset: forgetAuth
  };

})(window);
