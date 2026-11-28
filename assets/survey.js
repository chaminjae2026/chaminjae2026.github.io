/* ============================================================
   참인재 나눔 상담 사전 기초 설문 — survey.js
   · 문항·솔루션 데이터는 counseling-survey/content.py, solutions.py 에서 생성됩니다.
   · 응답은 브라우저 안에서만 계산되며 어디에도 저장되지 않습니다.
   ============================================================ */
(function () {
  'use strict';

  var DATA = {"order": ["elem", "mid", "high"], "scale": ["전혀 아니다", "아니다", "보통", "그렇다", "매우 그렇다"], "levels": {"elem": {"key": "elem", "name": "초등부", "badge": "초등 1학년 ~ 6학년", "lead": "글자를 익히고 공부 습관이 만들어지는 시기입니다. 보호자가 평소에 보아 온 모습을 중심으로 표시해 주세요.", "grades": ["초등 1학년", "초등 2학년", "초등 3학년", "초등 4학년", "초등 5학년", "초등 6학년"], "areas": [{"key": 2, "no": "영역 2", "title": "인지·기초 학습 처리 성향", "intro": "카우프만 아동용 지능검사(K-ABC)의 인지처리·습득도 영역에서 자주 보이는 항목을 참고해, 읽기·말하기·기억·수 개념·집중의 기초를 여쭙습니다. 검사가 아니라 평소 관찰을 적는 곳입니다.", "scaleTitle": "최근 6개월의 우리 아이 모습에 가장 가까운 곳에 표시해 주세요.", "items": [{"id": "elem-a2-1", "q": "글을 읽을 때 글자를 더듬거나 받침·모음을 자주 틀린다.", "pol": "risk"}, {"id": "elem-a2-2", "q": "글을 읽고 나서 무슨 내용이었는지 말로 설명하기 어려워한다.", "pol": "risk"}, {"id": "elem-a2-3", "q": "하고 싶은 말을 문장으로 끝까지 이어서 표현하기 어려워한다.", "pol": "risk"}, {"id": "elem-a2-4", "q": "그림·도형·순서를 보고 그대로 기억해 내는 것은 잘한다.", "pol": "strength"}, {"id": "elem-a2-5", "q": "두세 가지 지시를 한 번에 들으면 중간에 잊어버린다.", "pol": "risk"}, {"id": "elem-a2-6", "q": "손가락으로 세지 않으면 간단한 수 계산도 자주 틀린다.", "pol": "risk"}, {"id": "elem-a2-7", "q": "한 가지 일에 집중을 유지하는 시간이 또래보다 짧다.", "pol": "risk"}, {"id": "elem-a2-8", "q": "받아쓰기·필기 속도가 느리거나 글씨가 흐트러진다.", "pol": "risk"}, {"id": "elem-a2-9", "q": "새로운 것을 배워 익숙해지기까지 시간이 오래 걸린다.", "pol": "risk"}, {"id": "elem-a2-10", "q": "배운 것을 다른 문제에 스스로 적용해 보기 어려워한다.", "pol": "risk"}], "extras": []}, {"key": 3, "no": "영역 3", "title": "부모-자녀 관계 · 정서 · 생활 습관", "intro": "아이의 마음 상태와 가정의 분위기, 생활 습관을 여쭙습니다. 좋지 않은 이야기도 그대로 적어 주시면 상담에 큰 도움이 됩니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "elem-a3-1", "q": "아이와 마음을 나누는 대화를 하루 20~30분 이상 한다.", "pol": "strength"}, {"id": "elem-a3-2", "q": "아이가 속상한 일을 말하지 않고 혼자 삭이는 편이다.", "pol": "risk"}, {"id": "elem-a3-3", "q": "아침에 등교를 싫어하거나 가기 힘들어한다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "elem-a3-4", "q": "“나는 잘하는 게 없어”, “하고 싶은 게 없어” 같은 말을 한다.", "pol": "risk"}, {"id": "elem-a3-5", "q": "스마트폰·태블릿 사용 시간을 정해 두고 지킨다.", "pol": "strength"}, {"id": "elem-a3-6", "q": "아이가 부적절한 영상이나 사이트를 본 적이 있다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "elem-a3-7", "q": "훈육할 때 아이가 떼를 쓰거나 말대꾸를 해 어려움을 겪는다.", "pol": "risk"}, {"id": "elem-a3-8", "q": "잠드는 시간과 일어나는 시간이 규칙적이고 잠이 충분하다.", "pol": "strength"}, {"id": "elem-a3-9", "q": "씻기·식사·정리 같은 기본생활을 스스로 한다.", "pol": "strength"}, {"id": "elem-a3-10", "q": "친구 관계에서 갈등이나 소외를 겪고 있다.", "pol": "risk"}, {"id": "elem-a3-11", "q": "아이가 화·슬픔·불안 같은 감정을 말로 표현한다.", "pol": "strength"}], "extras": []}, {"key": 4, "no": "영역 4", "title": "학습 성향 · 동기 · 목표", "intro": "공부에 대한 태도와 지금 필요한 도움을 여쭙습니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "elem-a4-1", "q": "공부하자고 하면 거부하거나 미루는 편이다.", "pol": "risk"}, {"id": "elem-a4-2", "q": "숙제와 준비물을 스스로 챙긴다.", "pol": "strength"}, {"id": "elem-a4-3", "q": "공부할 때 보호자가 옆에 있어야 한다.", "pol": "risk"}, {"id": "elem-a4-4", "q": "새로운 것을 배우는 일 자체를 즐긴다.", "pol": "strength"}, {"id": "elem-a4-5", "q": "틀리거나 못하면 울거나 쉽게 포기한다.", "pol": "risk"}], "extras": [{"id": "elem-a4-x1", "kind": "single", "multi": false, "q": "학습이 가장 어려운 곳", "opts": ["학교", "학원", "집", "세 곳이 비슷하다"], "note": ""}, {"id": "elem-a4-x2", "kind": "multi", "multi": true, "q": "지금 아이에게 가장 필요한 도움 (복수 선택)", "opts": ["읽기·쓰기 기초", "수 개념", "집중력·학습 습관", "정서 안정", "친구 관계·사회성", "자신감", "재능·진로 탐색", "기타"], "note": ""}, {"id": "elem-a4-x3", "kind": "long", "multi": false, "q": "아이가 좋아하는 것과 잘하는 것", "opts": [], "note": ""}, {"id": "elem-a4-x4", "kind": "long", "multi": false, "q": "상담을 통해 바라는 변화", "opts": [], "note": "아이에게, 또는 가정에 어떤 변화가 생기면 좋겠는지 적어 주세요."}]}], "solutions": {"2": {"calm": {"summary": "읽기·기억·집중의 기초가 또래 흐름 안에서 자라고 있습니다. 지금의 리듬을 지켜 주는 것만으로 충분합니다.", "home": ["짧은 글을 소리 내어 읽고 “무슨 내용이었는지” 세 문장으로 말해 보게 해 주세요(하루 10분).", "배운 것은 다음 날 한 번, 일주일 뒤 한 번 다시 만나면 오래 남습니다.", "블록·계란판처럼 손으로 만지는 것으로 수 세기를 놀이처럼 섞어 주세요."], "counsel": ["아이가 잘하는 것을 어떤 상황에서 쓰는지 함께 확인해 재능·진로 탐색으로 이어 갑니다.", "학교 생활 적응과 지금의 학습 습관을 함께 점검합니다."]}, "watch": {"summary": "읽기의 정확도와 집중 유지에서 조금씩 힘을 쓰는 모습이 보입니다. 지금 방향을 잡으면 초등 고학년의 벽을 훨씬 가볍게 넘을 수 있습니다.", "home": ["지시는 한 번에 하나씩, 두 단계로 나누어 말해 주세요(“가방 두고 → 손 씻고”).", "읽기 전에 그림을 보고 내용을 짐작하게 한 뒤 읽으면 이해가 쉬워집니다.", "20분 학습·5분 쉬기 타이머로 집중하는 힘을 조금씩 길러 주세요."], "counsel": ["읽기 속도와 정확성을 나누어 봅니다(글자를 더듬는지, 뜻을 놓치는지).", "받아쓰기 오류 유형을 함께 정리해 학교 학습을 보완할 방법을 찾습니다."]}, "joint": {"summary": "읽기·기억·집중 가운데 아이가 유난히 힘들어하는 지점이 여러 곳에서 나타납니다. 지능이나 노력의 문제가 아니라, 아직 편한 길을 찾지 못한 상태일 수 있습니다.", "home": ["매일 같은 시간, 딱 한 가지만 10분 합니다(오늘은 글자 카드, 내일은 수 세기).", "“ㅂ+ㅏ=바”처럼 소리를 합쳐 보는 놀이를 짧게 자주 해 주세요.", "결과가 아니라 시도한 순간을 구체적으로 칭찬해 주세요(“끝까지 읽어 봤구나”)."], "counsel": ["K-ABC 같은 정밀 검사가 필요한지 함께 판단하고 전문기관을 안내합니다.", "학교 학습도움반 등 아이가 받을 수 있는 지원 절차를 안내합니다."]}}, "3": {"calm": {"summary": "가정의 대화와 생활 리듬이 아이에게 안전한 바탕이 되고 있습니다.", "home": ["하루 15분, 아이가 말할 때 끊지 않고 듣는 시간을 지켜 주세요.", "아이의 감정에 이름을 붙여 주세요(“속상했구나”, “아쉬웠구나”).", "스마트폰 규칙은 부모가 정해 주기보다 아이와 함께 정하면 지킬 확률이 높아집니다."], "counsel": ["가정의 대화 방식과 아이가 편하게 말하는 주제를 확인합니다.", "친구·형제 관계에서 아이가 쓰는 힘을 함께 살핍니다."]}, "watch": {"summary": "대화의 양이나 감정 표현에서 조금씩 막히는 지점이 보입니다. 아이가 속마음을 꺼내는 문이 좁아지기 전에 손을 잡아 주면 좋습니다.", "home": ["“오늘 뭐 했어” 대신 “오늘 웃긴 일 있었어?”처럼 대답하기 쉬운 질문을 써 보세요.", "힘든 말을 할 때 바로 조언하지 말고 “그랬구나”로 한 번 받아 주세요.", "잠드는 시간을 30분 앞당겨 보세요. 생활 리듬이 감정의 바탕입니다."], "counsel": ["등교를 힘들어한 시점과 그때의 일을 함께 확인합니다.", "훈육 방식이 아이에게 어떻게 닿는지 점검하고 말투를 조정합니다."]}, "joint": {"summary": "정서와 생활에서 보호자님도 이미 힘들게 느끼고 계신 부분이 있습니다. 아이의 문제라기보다 가족이 함께 조정할 지점일 수 있습니다.", "home": ["아이 앞에서 걱정을 쏟아 내기보다, 하루 한 번 함께 웃는 시간을 먼저 만드세요.", "등교를 힘들어할 때 이유를 캐묻기보다 “같이 어떻게 해 볼까”로 물어 주세요.", "부적절한 영상·스마트폰은 통제보다 자리와 시간을 함께 정하는 방식이 오래 갑니다."], "counsel": ["필요하면 아동 상담·놀이치료로 이어질 수 있도록 안내합니다.", "학교 상담 선생님과 아이의 하루를 함께 나눠 보는 방법을 알려 드립니다."]}}, "4": {"calm": {"summary": "배우는 일을 즐기고 스스로 해 보려는 힘이 자라고 있습니다.", "home": ["무엇부터 할지 아이가 고르게 해 주세요. 고른 일은 끝까지 해 보게 합니다.", "잘한 결과보다 시도한 과정을 말로 짚어 주세요.", "일주일에 한 번, 배운 것을 가족에게 자랑하는 시간을 만들어 주세요."], "counsel": ["아이가 재미를 느끼는 분야를 넓혀 재능 탐색으로 이어 갑니다.", "지금의 학습 습관을 유지하며 확장할 방법을 함께 찾습니다."]}, "watch": {"summary": "공부를 대하는 마음에 조금 무거운 기운이 있습니다. 아직은 아이에게 맞는 방법을 찾는 것으로 충분합니다.", "home": ["공부 시작 전 3분 준비(책·연필·물)를 함께 해 주세요. 시작이 쉬워집니다.", "20분 타이머가 울리면 반드시 쉬게 해 주세요. 끝이 보여야 다시 앉습니다.", "틀린 것을 ‘발견’이라고 불러 주세요. 실수가 무섭지 않아야 다시 시도합니다."], "counsel": ["가정·학교·학원에서 아이가 받는 기대와 부담을 함께 정리합니다.", "칭찬과 보상이 아이에게 실제로 닿는 방식을 점검합니다."]}, "joint": {"summary": "공부에 대한 거부가 이미 마음의 방어로 굳어 가고 있습니다. 성적보다 관계를 먼저 회복하는 편이 결국 빠릅니다.", "home": ["공부 이야기는 하루 10분으로 정해 두고, 나머지 시간에는 하지 않습니다.", "아이가 잘하는 것으로 시작해 “나도 할 수 있다”를 한 번 만들어 주세요.", "숙제를 대신해 주지 말고 옆에 앉아 함께 해 주세요."], "counsel": ["학습 격차가 어디서 시작됐는지 확인해 보정 계획을 세웁니다.", "정서 회복을 먼저 두고 학습은 그다음에 놓는 순서로 상담을 설계합니다."]}}}}, "mid": {"key": "mid", "name": "중등부", "badge": "중등 1학년 ~ 3학년", "lead": "사춘기와 학교 생활이 함께 복잡해지는 시기입니다. 학생이 먼저 표시하고 보호자가 함께 확인해 주세요.", "grades": ["중등 1학년", "중등 2학년", "중등 3학년"], "areas": [{"key": 2, "no": "영역 2", "title": "인지·기초 학습 처리 성향", "intro": "읽고 이해하기, 계획하고 끝까지 해내기, 생각을 말과 글로 꺼내기 등 학습의 기초 처리를 여쭙습니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "mid-a2-1", "q": "글을 읽어도 주제나 요지를 파악하기 어려워한다.", "pol": "risk"}, {"id": "mid-a2-2", "q": "모르는 단어의 뜻을 문맥에서 짐작해 읽는다.", "pol": "strength"}, {"id": "mid-a2-3", "q": "배운 내용을 자기 방식으로 정리(노트·표·도식)한다.", "pol": "strength"}, {"id": "mid-a2-4", "q": "이해하기보다 암기로 버티는 편이다.", "pol": "risk"}, {"id": "mid-a2-5", "q": "해야 할 일을 순서대로 계획해 끝까지 해내기 어려워한다.", "pol": "risk"}, {"id": "mid-a2-6", "q": "발표나 말하기에서 하고 싶은 말을 논리적으로 잇기 어려워한다.", "pol": "risk"}, {"id": "mid-a2-7", "q": "시험 문제를 끝까지 읽지 않고 성급하게 푼다.", "pol": "risk"}, {"id": "mid-a2-8", "q": "서술형·수행평가 글쓰기에서 쓸 내용을 만들어 내기 어려워한다.", "pol": "risk"}, {"id": "mid-a2-9", "q": "배운 내용을 다른 과목이나 생활과 연결해 이해한다.", "pol": "strength"}, {"id": "mid-a2-10", "q": "공부하는 중에 집중이 자주 끊긴다(스마트폰·딴짓).", "pol": "risk"}], "extras": [{"id": "mid-a2-x1", "kind": "multi", "multi": true, "q": "특히 이해가 어려운 과목 (복수 선택)", "opts": ["국어", "수학", "영어", "사회·역사", "과학", "예체능", "해당 없음"], "note": ""}]}, {"key": 3, "no": "영역 3", "title": "부모-자녀 관계 · 정서 · 생활 습관", "intro": "이 시기의 정서와 생활은 겉으로 잘 드러나지 않습니다. 걱정되는 부분이 있으면 숨기지 말고 적어 주세요.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "mid-a3-1", "q": "아이와 마음을 나누는 대화를 하루 20~30분 이상 한다.", "pol": "strength"}, {"id": "mid-a3-2", "q": "속마음을 말하지 않고 혼자 삭이는 편이다.", "pol": "risk"}, {"id": "mid-a3-3", "q": "등교를 거부하거나 무기력한 날이 잦다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "mid-a3-4", "q": "“나는 무가치해”, “하고 싶은 게 없어” 같은 말을 한다.", "pol": "risk"}, {"id": "mid-a3-5", "q": "스스로 조절하기 어려울 만큼 스마트폰을 오래 쓴다.", "pol": "risk"}, {"id": "mid-a3-6", "q": "부적절한 영상·도박 사이트·성인 콘텐츠 접촉이 걱정된다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "mid-a3-7", "q": "이성 교제로 인한 걱정이 있다.", "pol": "risk"}, {"id": "mid-a3-8", "q": "친구 관계에서 갈등·따돌림·소외를 겪고 있다.", "pol": "risk"}, {"id": "mid-a3-9", "q": "반항·말대꾸·방문 닫기 등으로 훈육이 어렵다.", "pol": "risk"}, {"id": "mid-a3-10", "q": "수면 시간이 부족하거나 불규칙하다.", "pol": "risk"}, {"id": "mid-a3-11", "q": "최근 스스로를 해치고 싶다는 말이나 극단적인 생각을 한 적이 있다.", "pol": "risk", "urgent": true, "urgentAt": 3}], "extras": []}, {"key": 4, "no": "영역 4", "title": "학습 성향 · 동기 · 목표", "intro": "공부를 대하는 마음과 앞으로의 목표, 지금 필요한 도움을 여쭙습니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "mid-a4-1", "q": "공부를 왜 해야 하는지 모르겠다고 말한다.", "pol": "risk"}, {"id": "mid-a4-2", "q": "스스로 계획을 세워 공부한다.", "pol": "strength"}, {"id": "mid-a4-3", "q": "성적에 대한 불안이 크다.", "pol": "risk"}, {"id": "mid-a4-4", "q": "완벽하지 않으면 시작도 못 하거나 결과에 지나치게 실망한다.", "pol": "risk"}, {"id": "mid-a4-5", "q": "“해도 안 된다”며 포기하는 말을 한다.", "pol": "risk"}], "extras": [{"id": "mid-a4-x1", "kind": "single", "multi": false, "q": "학습이 가장 어려운 곳", "opts": ["학교", "학원", "집", "세 곳이 비슷하다"], "note": ""}, {"id": "mid-a4-x2", "kind": "multi", "multi": true, "q": "지금 가장 필요한 도움 (복수 선택)", "opts": ["읽기·독해", "수학 기초", "영어 기초", "공부 습관·계획", "시험 대비 전략", "정서 안정", "친구 관계", "진로·진학 탐색", "기타"], "note": ""}, {"id": "mid-a4-x3", "kind": "long", "multi": false, "q": "장래 목표나 관심 있는 분야", "opts": [], "note": ""}, {"id": "mid-a4-x4", "kind": "long", "multi": false, "q": "상담을 통해 바라는 변화", "opts": [], "note": ""}]}], "solutions": {"2": {"calm": {"summary": "지문을 이해하고 계획을 실행하는 힘이 자기 나름의 방식으로 자리 잡고 있습니다.", "home": ["읽은 글은 세 문장으로 요약해 말하게 해 주세요. 설명하는 과정에서 이해가 굳습니다.", "주간 계획은 세 가지만 적게 해 주세요. 다 지키는 경험이 쌓여야 계획이 습관이 됩니다.", "오답은 ‘왜 틀렸는지’ 한 줄만 적게 해 주세요."], "counsel": ["강점 과목을 어떻게 더 키울지 함께 설계합니다.", "수행평가·서술형에서 아이가 가진 힘을 점수로 바꾸는 방법을 안내합니다."]}, "watch": {"summary": "읽고 이해하기와 계획 세우기에서 힘을 쓰는 지점이 보입니다. 중학교의 벽은 대체로 여기서 갈립니다.", "home": ["국어 지문은 문단마다 한 문장으로 요약하게 해 주세요. 요지가 보이기 시작합니다.", "외우기 전에 “왜 그럴까”를 한 번 묻게 해 주세요. 암기만으로는 곧 한계가 옵니다.", "하루 할 일은 세 개까지만 적게 해 주세요. 목록이 길면 시작 자체가 무거워집니다."], "counsel": ["아이가 암기형인지 이해형인지 확인해 학습 방법을 맞춥니다.", "서술형 답안의 구조(주장–근거–예)를 함께 연습합니다."]}, "joint": {"summary": "읽기와 정리에서 막히면 모든 과목이 함께 무거워집니다. 지금 기초 처리를 먼저 세우면 회복이 빠릅니다.", "home": ["교과서 한 쪽을 함께 읽고 표로 정리해 보세요. 혼자 하기 어려운 부분입니다.", "계획은 부모가 대신 세우지 말고 5분만 함께 세워 주세요.", "공부하는 동안 휴대폰은 다른 방에 두는 규칙을 함께 정하세요."], "counsel": ["읽기·작업기억 등 학습 처리의 기초를 정밀하게 확인합니다.", "과목별로 어디까지 되돌아가 보정할지 우선순위를 정합니다."]}}, "3": {"calm": {"summary": "대화와 생활 리듬이 사춘기의 파고를 잘 받아 주고 있습니다.", "home": ["말을 걸기 어려운 시기에는 함께 걷기·요리처럼 손을 쓰는 활동이 문을 열어 줍니다.", "방문을 닫는 시간은 존중하되, 식사만은 함께 지켜 주세요.", "잠드는 시간을 지키게 해 주세요. 수면이 감정의 바닥을 받쳐 줍니다."], "counsel": ["아이가 관심을 보이는 진로·활동을 함께 찾아봅니다.", "친구 관계에서 아이가 감당하고 있는 몫을 확인합니다."]}, "watch": {"summary": "말수가 줄고 감정이 안으로만 쌓이는 모습이 보입니다. 지금은 조언보다 자리를 지켜 주는 것이 중요합니다.", "home": ["질문은 하루 두 개까지만 하세요. 나머지는 기다려 주셔도 됩니다.", "대답이 없어도 옆에 있어 주세요. 함께 있는 시간 자체가 신호입니다.", "스마트폰 규칙은 벌이 아니라 가족 회의로 정해 주세요."], "counsel": ["정서 변화의 시작 시점과 학교·친구 상황을 함께 짚어 봅니다.", "집에서 확인할 수 있는 마음 신호 체크리스트를 드립니다."]}, "joint": {"summary": "정서·생활에서 보호자님이 걱정하시는 신호가 여러 개 나타납니다. 혼자 감당하지 마시고 함께 봐야 합니다.", "home": ["자해·도박·등교 거부 같은 신호는 그날 바로 협회나 전문기관에 알려 주세요.", "비난 없이 “네 편이야”를 먼저 말해 주세요. 아이는 그 말 뒤에 이야기를 꺼냅니다.", "하루 세 끼와 수면을 먼저 지켜 주세요. 생활이 무너지면 마음도 함께 무너집니다."], "counsel": ["위험 신호를 가장 먼저 다루는 순서로 상담을 설계합니다.", "청소년상담복지센터·정신건강복지센터 등 지역 기관을 함께 연결합니다."]}}, "4": {"calm": {"summary": "공부의 이유를 스스로 찾아가고 있습니다. 이 힘은 고등학교에서 더 크게 쓰입니다.", "home": ["목표는 학기 단위로 작게 잡아 주세요. 한 달 안에 확인할 수 있어야 합니다.", "성적보다 ‘어떻게 했는지’를 기록하게 해 주세요.", "아이가 세운 계획을 부모가 고치지 말고 물어봐 주세요."], "counsel": ["진로·진학 로드맵을 함께 그려 봅니다.", "지금의 동기를 유지할 환경(시간·장소)을 점검합니다."]}, "watch": {"summary": "성적에 대한 불안과 완벽주의가 힘을 빼앗고 있을 수 있습니다. 노력이 모자란 것이 아닙니다.", "home": ["“초안 먼저, 완성은 나중에” 규칙을 함께 정해 주세요. 시작을 막는 것은 완벽입니다.", "시험 후에는 성적보다 기분을 먼저 물어 주세요.", "잘한 점 세 가지를 아이와 함께 찾아 주세요. 스스로는 잘 안 보입니다."], "counsel": ["시험 불안이 몸과 집중에 어떻게 나타나는지 확인합니다.", "공부의 양보다 효율을 높이는 우선순위 전략을 함께 세웁니다."]}, "joint": {"summary": "“해도 안 된다”는 말이 나온다면 의지의 문제가 아니라 회복이 먼저 필요한 상태입니다.", "home": ["집 안에 공부 이야기를 하지 않는 시간과 장소를 만들어 주세요.", "작은 성공 경험을 일부러 설계해 주세요. 한 페이지, 한 문제로 충분합니다.", "진로 활동(직업 체험·봉사)을 함께 다녀오세요. 말보다 경험이 동기를 만듭니다."], "counsel": ["학습 무기력과 번아웃을 함께 살피고 회복 계획을 세웁니다.", "진로를 다시 설계하며 아이가 가진 것부터 확인합니다."]}}}}, "high": {"key": "high", "name": "고등부", "badge": "고등 1학년 ~ 3학년", "lead": "내신과 수능, 진로가 한꺼번에 걸리는 시기입니다. 학생이 중심이 되어 표시하고 보호자가 함께 확인해 주세요.", "grades": ["고등 1학년", "고등 2학년", "고등 3학년"], "areas": [{"key": 2, "no": "영역 2", "title": "인지·기초 학습 처리 성향", "intro": "장문 독해, 정보를 묶어 구조화하기, 시험 운영과 서술 능력 등 고등 학습의 기초 처리를 여쭙습니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "high-a2-1", "q": "장문의 글에서 핵심 주장과 근거를 구분해 읽기 어려워한다.", "pol": "risk"}, {"id": "high-a2-2", "q": "추상적인 개념(사회·철학·과학 원리)을 이해하기 어려워한다.", "pol": "risk"}, {"id": "high-a2-3", "q": "여러 자료의 정보를 모아 하나로 정리하기 어려워한다.", "pol": "risk"}, {"id": "high-a2-4", "q": "시험 시간 안에 문제를 다 풀지 못한다.", "pol": "risk"}, {"id": "high-a2-5", "q": "문제의 조건을 놓치거나 계산·마킹에서 실수가 반복된다.", "pol": "risk"}, {"id": "high-a2-6", "q": "논술·서술형에서 논리가 이어지지 않는다.", "pol": "risk"}, {"id": "high-a2-7", "q": "이해하기보다 암기로 버티는 편이다.", "pol": "risk"}, {"id": "high-a2-8", "q": "수업 중 집중을 유지하기 어려워한다.", "pol": "risk"}], "extras": [{"id": "high-a2-x1", "kind": "multi", "multi": true, "q": "특히 어려운 영역 (복수 선택)", "opts": ["독서·문학", "화법·작문·언어", "수학", "영어", "탐구(사회·과학)", "해당 없음"], "note": ""}, {"id": "high-a2-x2", "kind": "single", "multi": false, "q": "스스로 계획한 공부를 한 번에 이어 갈 수 있는 시간", "opts": ["30분 미만", "1시간 정도", "2시간 정도", "3시간 이상"], "note": ""}]}, {"key": 3, "no": "영역 3", "title": "부모-자녀 관계 · 정서 · 생활 습관", "intro": "성적과 진로가 걸린 시기라 마음의 신호를 놓치기 쉽습니다. 걱정되는 부분을 그대로 적어 주세요.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "high-a3-1", "q": "아이와 마음을 나누는 대화를 하루 20~30분 이상 한다.", "pol": "strength"}, {"id": "high-a3-2", "q": "속마음을 말하지 않고 혼자 삭이는 편이다.", "pol": "risk"}, {"id": "high-a3-3", "q": "무기력하거나 아무것도 하기 싫어하는 날이 잦다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "high-a3-4", "q": "“나는 무가치해”, “하고 싶은 게 없어” 같은 말을 한다.", "pol": "risk"}, {"id": "high-a3-5", "q": "스마트폰·게임을 스스로 조절하지 못할 만큼 오래 한다.", "pol": "risk"}, {"id": "high-a3-6", "q": "도박 사이트나 부적절한 영상 접촉이 걱정된다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "high-a3-7", "q": "이성 교제로 인한 걱정이 있다.", "pol": "risk"}, {"id": "high-a3-8", "q": "친구 관계에서 갈등·소외를 겪고 있다.", "pol": "risk"}, {"id": "high-a3-9", "q": "성적·진로 문제로 가족 간 갈등이 잦다.", "pol": "risk"}, {"id": "high-a3-10", "q": "수면 시간이 부족하거나 불규칙하다.", "pol": "risk"}, {"id": "high-a3-11", "q": "최근 스스로를 해치고 싶다는 말이나 극단적인 생각을 한 적이 있다.", "pol": "risk", "urgent": true, "urgentAt": 3}], "extras": []}, {"key": 4, "no": "영역 4", "title": "학습 성향 · 동기 · 목표", "intro": "공부의 목표와 실행력, 지금 필요한 도움을 여쭙습니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "high-a4-1", "q": "공부의 목표(진로·진학)가 뚜렷하다.", "pol": "strength"}, {"id": "high-a4-2", "q": "세운 계획을 끝까지 실행한다.", "pol": "strength"}, {"id": "high-a4-3", "q": "성적에 대한 불안이 크다.", "pol": "risk"}, {"id": "high-a4-4", "q": "완벽하지 않으면 시작도 못 하거나 결과에 지나치게 실망한다.", "pol": "risk"}, {"id": "high-a4-5", "q": "“해도 안 된다”며 포기하는 말을 한다.", "pol": "risk"}], "extras": [{"id": "high-a4-x1", "kind": "single", "multi": false, "q": "학습이 가장 어려운 곳", "opts": ["학교", "학원", "집(혼자 공부)", "세 곳이 비슷하다"], "note": ""}, {"id": "high-a4-x2", "kind": "multi", "multi": true, "q": "지금 가장 필요한 도움 (복수 선택)", "opts": ["국어·독서", "수학", "영어", "탐구", "내신 관리", "수능 대비", "공부 습관·시간 관리", "정서 안정", "진로·진학 설계", "기타"], "note": ""}, {"id": "high-a4-x3", "kind": "long", "multi": false, "q": "목표로 하는 진로·진학", "opts": [], "note": ""}, {"id": "high-a4-x4", "kind": "long", "multi": false, "q": "상담을 통해 바라는 변화", "opts": [], "note": ""}]}], "solutions": {"2": {"calm": {"summary": "장문 독해와 시험 운영이 자기 페이스로 돌아가고 있습니다.", "home": ["오답은 유형(조건 놓침·계산·시간)으로 한 줄씩 기록하게 해 주세요.", "주간 시간표는 세 칸만 정해 주세요. 지킬 수 있는 양이 오래 갑니다.", "시험 전날은 새 문제보다 잠을 택하게 해 주세요."], "counsel": ["취약 단원을 좁혀 보정 계획을 세웁니다.", "내신·수능 전략에서 아이에게 맞는 비중을 함께 정합니다."]}, "watch": {"summary": "정보를 묶고 시간을 배분하는 데 힘이 듭니다. 전략을 바꾸면 같은 공부량에서도 점수가 따라옵니다.", "home": ["문제를 풀 때 조건에 밑줄을 긋게 해 주세요. 실수의 절반이 여기서 줄어듭니다.", "시험은 시간을 재고 풀게 해 주세요. 시간 감각은 연습으로만 생깁니다.", "지문은 문단 구조를 표시하며 읽게 해 주세요."], "counsel": ["실수 패턴을 유형별로 분석해 교정 순서를 정합니다.", "서술형·논술의 구조 훈련 방법을 안내합니다."]}, "joint": {"summary": "기초 처리에서 막히면 공부 시간을 늘려도 성적이 따라오지 않습니다. 시간이 아니라 방법을 먼저 바꿔야 합니다.", "home": ["하루 20분 ‘읽고 정리하기’ 훈련을 시작해 주세요. 짧아도 매일이 중요합니다.", "한 과목만 기초부터 다시 잡게 해 주세요. 전 과목 동시에 하면 무너집니다.", "학원 숙제량을 조정해 스스로 정리할 시간을 확보해 주세요."], "counsel": ["학습 효율을 진단해 무엇을 줄이고 무엇을 늘릴지 정합니다.", "기초 보정과 시간 관리를 함께 설계합니다."]}}, "3": {"calm": {"summary": "성적 압박 속에서도 대화와 생활이 아이를 버티게 하고 있습니다.", "home": ["결과보다 과정에 말을 걸어 주세요(“오늘 어디까지 했어”).", "식사만은 함께 하도록 지켜 주세요.", "시험 기간에도 수면 시간은 지키게 해 주세요."], "counsel": ["진로 압박이 아이에게 어떻게 닿는지 확인합니다.", "수험 생활의 리듬과 회복 시간을 함께 설계합니다."]}, "watch": {"summary": "압박이 커지면서 감정을 안으로 삼키는 신호가 보입니다. 성적보다 지금의 상태를 먼저 봐 주세요.", "home": ["시험 기간에도 7시간 수면을 지켜 주세요. 수면은 성적의 일부입니다.", "하루 10분, 성적 이야기가 아닌 대화를 해 주세요.", "다른 아이와 비교하는 표현은 삼가 주세요."], "counsel": ["시험 불안과 수면 문제를 함께 다룹니다.", "가족 갈등의 원인이 되는 기대를 조정하는 자리를 마련합니다."]}, "joint": {"summary": "지금은 성적보다 안전이 먼저입니다. 위험 신호가 있다면 전문 도움을 바로 연결해야 합니다.", "home": ["자해나 극단적인 생각은 혼자 두지 말고 109·1388로 먼저 연락해 주세요.", "도박·부적절한 영상은 아이와 함께 차단 설정을 하세요.", "하루 세 끼와 수면을 최우선으로 지켜 주세요."], "counsel": ["위기 신호를 가장 먼저 다루고 안전 계획을 함께 세웁니다.", "정신건강복지센터·청소년상담복지센터와 학교 상담을 연결합니다."]}}, "4": {"calm": {"summary": "목표와 실행력이 함께 자라고 있습니다. 이 조합이 수험 생활에서 가장 큰 힘입니다.", "home": ["목표를 이번 주 행동으로 쪼개 보게 해 주세요.", "스스로 세운 계획을 지켰을 때 함께 기뻐해 주세요.", "진로 이야기를 평가 없이 들어 주세요."], "counsel": ["진학 전략과 학생부 방향을 함께 정리합니다.", "목표를 유지할 생활 리듬을 점검합니다."]}, "watch": {"summary": "불안과 완벽주의가 효율을 깎고 있습니다. 계획을 더 촘촘히 짜는 것으로는 풀리지 않습니다.", "home": ["‘완벽한 계획’ 대신 ‘오늘 세 가지’로 바꿔 보세요.", "실수는 노트에 한 줄로 남기고 넘어가게 해 주세요.", "결과를 미리 예측해 말하지 마세요. 아이도 이미 하고 있습니다."], "counsel": ["시험 불안을 다루는 구체적인 방법을 안내합니다.", "학습 우선순위를 함께 정해 부담을 줄입니다."]}, "joint": {"summary": "포기감이 굳으면 성적보다 회복이 먼저입니다. 지금은 아이를 다시 세우는 시간이 필요합니다.", "home": ["공부 외에 아이가 잘하는 것을 함께 확인하고 인정해 주세요.", "진로 대화에서 평가하지 말고 궁금한 것을 물어봐 주세요.", "오늘 할 수 있는 작은 목표부터 다시 시작하게 해 주세요."], "counsel": ["무기력·번아웃을 살피고 회복 우선 상담을 설계합니다.", "진로를 다시 설계하며 아이의 현재를 출발점으로 삼습니다."]}}}}}};

  var BANDS = {
    calm:  { name: '안정',            cls: 'calm',  short: '지금의 흐름이 안정적입니다' },
    watch: { name: '관심 필요',        cls: 'watch', short: '조금 더 살펴보면 좋은 지점입니다' },
    joint: { name: '집중 동행 권장',    cls: 'joint', short: '함께 집중해서 도와주면 좋은 지점입니다' }
  };

  var CONSULT_URL = 'https://naver.me/5ulChSaK';
  var PHONE = '02-493-8899';

  var state = { level: 'elem', data: {} };
  DATA.order.forEach(function (k) { state.data[k] = { answers: {}, extras: {}, fields: {} }; });

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }

  function level() { return DATA.levels[state.level]; }
  function store() { return state.data[state.level]; }

  /* ── 탭 ─────────────────────────────────────────────── */
  function selectTab(levelKey, opts) {
    state.level = levelKey;
    $$('.sv-tab').forEach(function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-level') === levelKey));
    });
    renderForm();
    var res = $('#sv-result');
    if (opts && opts.keepResult && res && !res.hidden) {
      renderResult();
    } else {
      if (res) { res.hidden = true; res.innerHTML = ''; }
      $('#sv-form').hidden = false;
      updateProgress();
    }
  }

  /* ── 폼 렌더 ─────────────────────────────────────────── */
  function renderForm() {
    var L = level();
    var host = $('#sv-sections');
    host.innerHTML = '';
    $('#sv-level-lead').textContent = L.lead;

    host.appendChild(basicSection(L));
    L.areas.forEach(function (area) { host.appendChild(areaSection(area)); });
    host.addEventListener('input', clearWarned);
    host.addEventListener('change', clearWarned);
    restoreFields();
    updateProgress();
  }

  function fieldWrap(labelText, required, control, help) {
    var wrap = el('div', 'sv-field');
    var lab = el('label', null, labelText);
    var id = control.getAttribute('id');
    if (id) lab.setAttribute('for', id);
    if (required) {
      var star = el('em', 'sv-req', ' *');
      lab.appendChild(star);
    }
    wrap.appendChild(lab);
    wrap.appendChild(control);
    if (help) wrap.appendChild(el('span', 'sv-help', help));
    return wrap;
  }

  function input(id, placeholder, type) {
    var i = el('input', 'sv-input');
    i.type = type || 'text';
    i.id = id;
    i.name = id;
    if (placeholder) i.placeholder = placeholder;
    i.autocomplete = 'off';
    return i;
  }

  function basicSection(L) {
    var card = el('section', 'sv-card');
    var head = el('div', 'sv-card-head');
    head.appendChild(el('span', 'sv-card-no', '기본 정보'));
    head.appendChild(el('h2', 'sv-h2', '기본 정보와 희망 상담 일시'));
    card.appendChild(head);
    card.appendChild(el('p', 'sv-sec-intro', '상담 안내와 연락을 위해 필요한 최소한의 정보만 받습니다. 학생 이름은 가명으로 적으셔도 됩니다.'));

    var name = input('f-name', '예: 김○○');
    card.appendChild(fieldWrap('학생 이름 (가명 가능)', true, name, '실명을 밝히기 어려우시면 별명이나 ○○로 적으셔도 됩니다.'));

    var grade = el('select', 'sv-select');
    grade.id = 'f-grade';
    var opt0 = el('option', null, '학년을 선택해 주세요');
    opt0.value = '';
    grade.appendChild(opt0);
    L.grades.forEach(function (g) {
      var o = el('option', null, g);
      o.value = g;
      grade.appendChild(o);
    });
    card.appendChild(fieldWrap('학년', true, grade));

    card.appendChild(fieldWrap('학교 (선택)', false, input('f-school', '예: 참인재초등학교')));

    var row = el('div', 'sv-inline');
    row.appendChild(fieldWrap('보호자 성함', true, input('f-guardian', '예: 이○○')));
    var rel = el('select', 'sv-select');
    rel.id = 'f-relation';
    [['', '관계 선택'], ['어머니', '어머니'], ['아버지', '아버지'], ['조부모', '조부모'], ['그 외 보호자', '그 외 보호자']]
      .forEach(function (p) { var o = el('option', null, p[1]); o.value = p[0]; rel.appendChild(o); });
    row.appendChild(fieldWrap('학생과의 관계', true, rel));
    card.appendChild(row);

    var phone = input('f-phone', '010-0000-0000', 'tel');
    phone.setAttribute('inputmode', 'tel');
    card.appendChild(fieldWrap('보호자 연락처', true, phone, '상담 일정 조정에만 사용합니다.'));

    var when = input('f-when', '예: 12월 3일 목요일 오후 2시');
    card.appendChild(fieldWrap('희망 상담 날짜와 시간', true, when,
      '홈페이지(chaminjae2026.github.io/#sos)에서 ‘가능’으로 표시된 날짜·시간 중 편하신 일시를 적어 주세요.'));

    var method = el('div', 'sv-choices');
    method.id = 'f-method';
    ['대면 (협회·학원 방문)', '전화', '화상'].forEach(function (m) {
      var b = el('button', 'sv-choice', m);
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        $$('.sv-choice', method).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        store().fields.method = m;
      });
      method.appendChild(b);
    });
    card.appendChild(fieldWrap('희망 상담 방식', true, method));

    var first = el('textarea', 'sv-textarea');
    first.id = 'f-first';
    first.placeholder = '한두 줄이면 충분합니다.';
    card.appendChild(fieldWrap('이번 상담에서 가장 먼저 다루고 싶은 것', false, first));
    return card;
  }

  function areaSection(area) {
    var card = el('section', 'sv-card');
    card.id = 'area-' + area.key;
    var head = el('div', 'sv-card-head');
    head.appendChild(el('span', 'sv-card-no', area.no));
    head.appendChild(el('h2', 'sv-h2', area.title));
    card.appendChild(head);
    if (area.intro) card.appendChild(el('p', 'sv-sec-intro', area.intro));
    if (area.scaleTitle) card.appendChild(el('p', 'sv-scale-hint', area.scaleTitle + ' · 1 전혀 아니다 ~ 5 매우 그렇다'));

    var list = el('div', 'sv-items');
    area.items.forEach(function (item, idx) {
      list.appendChild(itemRow(item, idx + 1, area));
    });
    card.appendChild(list);

    if (area.extras && area.extras.length) {
      area.extras.forEach(function (ex) { card.appendChild(extraRow(ex)); });
    }
    return card;
  }

  function itemRow(item, no, area) {
    var row = el('div', 'sv-item');
    var q = el('div', 'sv-q');
    q.appendChild(el('span', 'sv-q-no', String(no) + '.'));
    q.appendChild(el('p', 'sv-q-text', item.q));
    row.appendChild(q);

    var scale = el('div', 'sv-scale');
    scale.setAttribute('role', 'radiogroup');
    scale.setAttribute('aria-label', item.q);
    DATA.scale.forEach(function (s, i) {
      var b = el('button', 'sv-opt');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.setAttribute('data-value', String(i + 1));
      b.appendChild(el('span', 'n', String(i + 1)));
      b.appendChild(el('span', 't', s));
      b.addEventListener('click', function () {
        $$('.sv-opt', scale).forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
        store().answers[item.id] = i + 1;
        updateProgress();
      });
      scale.appendChild(b);
    });
    row.appendChild(scale);
    return row;
  }

  function extraRow(ex) {
    var wrap = el('div', 'sv-item');
    var q = el('div', 'sv-q');
    q.appendChild(el('p', 'sv-q-text', ex.q + (ex.multi && ex.q.indexOf('복수 선택') < 0 ? ' (복수 선택)' : '')));
    wrap.appendChild(q);

    if (ex.kind === 'long') {
      var ta = el('textarea', 'sv-textarea');
      ta.id = ex.id;
      ta.value = store().extras[ex.id] || '';
      ta.addEventListener('input', function () { store().extras[ex.id] = ta.value; });
      wrap.appendChild(ta);
      if (ex.note) wrap.appendChild(el('span', 'sv-help', ex.note));
      return wrap;
    }

    var box = el('div', 'sv-choices');
    ex.opts.forEach(function (o) {
      var b = el('button', 'sv-choice', o);
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        var st = store().extras;
        if (ex.multi) {
          var cur = st[ex.id] || [];
          var i = cur.indexOf(o);
          if (i >= 0) cur.splice(i, 1); else cur.push(o);
          st[ex.id] = cur;
          b.setAttribute('aria-pressed', String(cur.indexOf(o) >= 0));
        } else {
          st[ex.id] = o;
          $$('.sv-choice', box).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true');
        }
      });
      box.appendChild(b);
    });
    wrap.appendChild(box);
    return wrap;
  }

  /* ── 입력 복원 ───────────────────────────────────────── */
  function restoreFields() {
    var f = store().fields;
    ['name', 'grade', 'school', 'guardian', 'relation', 'phone', 'when', 'first'].forEach(function (k) {
      var node = $('#f-' + k);
      if (node && f[k]) node.value = f[k];
    });
    if (f.method) {
      $$('#f-method .sv-choice').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.textContent === f.method));
      });
    }
    $$('.sv-items').forEach(function (list) {
      var levelAreas = level().areas;
      levelAreas.forEach(function (area) {
        area.items.forEach(function (item) {
          var v = store().answers[item.id];
          if (!v) return;
          var row = $$('.sv-item', list).find(function (r) {
            var t = $('.sv-q-text', r);
            return t && t.textContent === item.q;
          });
          if (!row) return;
          $$('.sv-opt', row).forEach(function (b) {
            b.setAttribute('aria-checked', String(b.getAttribute('data-value') === String(v)));
          });
        });
      });
    });
    $$('.sv-item').forEach(function (row) {
      var qText = $('.sv-q-text', row);
      if (!qText) return;
      // 선택형(복수·단일) 복원
      level().areas.forEach(function (area) {
        (area.extras || []).forEach(function (ex) {
          if (qText.textContent.indexOf(ex.q) !== 0) return;
          var cur = store().extras[ex.id];
          if (ex.kind === 'long') {
            var ta = $('textarea', row);
            if (ta && cur) ta.value = cur;
            return;
          }
          if (!cur) return;
          $$('.sv-choice', row).forEach(function (b) {
            var on = ex.multi ? (cur || []).indexOf(b.textContent) >= 0 : cur === b.textContent;
            b.setAttribute('aria-pressed', String(!!on));
          });
        });
      });
    });
  }

  function collectFields() {
    var f = store().fields;
    ['name', 'grade', 'school', 'guardian', 'relation', 'phone', 'when', 'first'].forEach(function (k) {
      var node = $('#f-' + k);
      if (node) f[k] = node.value.trim();
    });
  }

  /* ── 진행률 ─────────────────────────────────────────── */
  function clearWarned() {
    var btn = $('#sv-submit');
    if (btn && btn.dataset) delete btn.dataset.warned;
  }

  function updateProgress() {
    clearWarned();
    var bar = $('#sv-progress-bar');
    if (!bar) return;
    var L = level();
    var total = 0, done = 0;
    L.areas.forEach(function (a) {
      a.items.forEach(function (it) { total++; if (store().answers[it.id]) done++; });
    });
    var pct = total ? Math.round(done / total * 100) : 0;
    bar.style.width = pct + '%';
    bar.setAttribute('title', done + '/' + total);
  }

  /* ── 계산 ───────────────────────────────────────────── */
  function bandOf(score) {
    if (score <= 34) return 'calm';
    if (score <= 62) return 'watch';
    return 'joint';
  }

  function computeArea(area) {
    var st = store().answers;
    var sum = 0, n = 0, flagged = [], strengths = [];
    area.items.forEach(function (it) {
      var v = st[it.id];
      if (!v) return;
      n++;
      var risk = it.pol === 'strength' ? (6 - v) : v;
      sum += risk;
      if (it.pol === 'strength' && v >= 4) strengths.push(it);
      if (it.pol !== 'strength' && v >= 4) flagged.push(it);
      if (it.urgent && v >= (it.urgentAt || 4)) flagged.push(it);
    });
    if (!n) return { n: 0, score: null, band: null, flagged: [], strengths: [] };
    var mean = sum / n;
    var score = Math.round((mean - 1) / 4 * 100);
    return { n: n, score: score, band: bandOf(score), flagged: flagged, strengths: strengths };
  }

  function collectUrgent() {
    var hit = [];
    level().areas.forEach(function (area) {
      area.items.forEach(function (it) {
        if (!it.urgent) return;
        var v = store().answers[it.id];
        if (v && v >= (it.urgentAt || 4)) hit.push({ area: area, item: it, value: v });
      });
    });
    return hit;
  }

  /* ── 제출 ───────────────────────────────────────────── */
  function onSubmit(e) {
    if (e) e.preventDefault();
    collectFields();
    var f = store().fields;
    var missing = [];
    if (!f.name) missing.push('학생 이름');
    if (!f.grade) missing.push('학년');
    if (!f.guardian) missing.push('보호자 성함');
    if (!f.relation) missing.push('학생과의 관계');
    if (!f.phone) missing.push('보호자 연락처');
    if (!f.phone || !/^[0-9+\-\s()]{8,}$/.test(f.phone)) {
      if (f.phone) missing.push('연락처 형식');
    }
    if (!f.when) missing.push('희망 상담 날짜와 시간');
    if (!f.method) missing.push('희망 상담 방식');
    var consent = $('#sv-consent');

    var warn = $('#sv-warn');
    warn.hidden = true;
    var msgs = [];
    if (missing.length) msgs.push('확인이 필요한 항목: ' + missing.join(', ') + '.');
    if (!consent.checked) msgs.push('개인정보 수집·이용에 동의해 주세요.');

    var answered = 0, total = 0;
    level().areas.forEach(function (a) {
      a.items.forEach(function (it) { total++; if (store().answers[it.id]) answered++; });
    });
    if (answered < total) {
      var left = total - answered;
      if (!$('#sv-submit').dataset.warned) {
        msgs.push('아직 답하지 않은 문항이 ' + left + '개 있습니다. 답하지 않은 문항은 결과에서 제외됩니다. 한 번 더 누르면 그대로 결과를 보여 드립니다.');
        $('#sv-submit').dataset.warned = '1';
      }
    }
    if (msgs.length) {
      warn.hidden = false;
      warn.innerHTML = msgs.map(esc).join('<br>');
      if (missing.length || !consent.checked) {
        var firstId = !f.name ? 'f-name' : !f.grade ? 'f-grade' : !f.guardian ? 'f-guardian'
          : !f.relation ? 'f-relation' : !f.phone ? 'f-phone' : !f.when ? 'f-when' : null;
        if (firstId) { var n = $('#' + firstId); if (n) { n.focus(); n.scrollIntoView({ block: 'center' }); } }
      }
      return;
    }
    warn.hidden = true;
    delete $('#sv-submit').dataset.warned;
    showResult();
  }

  /* ── 결과 ───────────────────────────────────────────── */
  function showResult() {
    var form = $('#sv-form');
    form.hidden = true;
    var res = $('#sv-result');
    res.hidden = false;
    renderResult();
    res.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderResult() {
    var res = $('#sv-result');
    var L = level();
    var f = store().fields;
    var areas = L.areas.map(function (a) { return { area: a, r: computeArea(a) }; });
    var urgent = collectUrgent();
    var html = '';

    html += '<div class="sv-result-top">' +
      '<p class="sv-eyebrow">기초 현황 결과</p>' +
      '<h2>' + esc(f.name || '학생') + ' 학생의 지금 모습</h2>' +
      '<p>이 결과는 정식 심리검사의 진단이 아니라, 나눔 상담을 준비하기 위한 <strong>기초 현황 체크</strong>입니다. 점수는 ‘아이의 상태를 평가한 성적’이 아니라 <strong>어디를 함께 살펴보면 좋은지</strong>를 보여 주는 표시입니다.</p>' +
      '<div class="sv-result-meta">' +
        '<span class="sv-chip">' + esc(L.name) + '</span>' +
        (f.grade ? '<span class="sv-chip">' + esc(f.grade) + '</span>' : '') +
        (f.school ? '<span class="sv-chip">' + esc(f.school) + '</span>' : '') +
        '<span class="sv-chip">' + today() + '</span>' +
      '</div>' +
    '</div>';

    if (urgent.length) {
      var names = urgent.map(function (u) { return u.item.q.replace(/[.]$/, ''); });
      html += '<div class="sv-alert">' +
        '<h3>먼저 이야기 나누면 좋은 항목이 있습니다</h3>' +
        '<p>' + names.map(esc).join(' · ') + '</p>' +
        '<p>이 항목에 표시하셨다면, 혼자 두지 마시고 <a href="tel:' + PHONE.replace(/-/g, '') + '">' + PHONE + '</a>로 먼저 연락해 주세요. 급박한 위기 상황이라면 <strong>109</strong>(자살예방상담), <strong>1388</strong>(청소년상담), <strong>112</strong>로 바로 연락하시면 됩니다.</p>' +
      '</div>';
    }

    areas.forEach(function (o) {
      html += areaCard(o.area, o.r, L);
    });

    html += '<div class="sv-disclaimer">' +
      '<p><strong>다시 한 번 알려 드립니다.</strong> 이 설문과 결과는 카우프만 아동용 지능검사(K-ABC) 등 정식 검사의 진단·판정을 대신하지 않습니다. 검사 문항 구성과 부모-자녀 관계·학습 성향에서 자주 관찰되는 항목을 참고해 만든 상담 준비용 체크리스트이며, 의학적 진단이나 등급을 내리지 않습니다. 아이의 변화가 걱정되시면 협회 상담에서 함께 살펴보시길 권합니다.</p>' +
    '</div>';

    html += '<div class="sv-next">' +
      '<h3>이제 이렇게 이어가시면 됩니다</h3>' +
      '<ol>' +
        '<li>아래 <strong>결과 요약 복사하기</strong>로 내용을 저장해 두세요.</li>' +
        '<li><strong>나눔 상담을 신청</strong>하시면 담당자가 이 결과를 미리 읽고 상담을 준비합니다.</li>' +
        '<li>상담에서 인지·정서·학습 세 영역을 함께 짚고, 가정에서 할 일을 구체적으로 정합니다.</li>' +
      '</ol>' +
    '</div>';

    html += '<div class="sv-actions">' +
      '<a class="sv-btn sv-btn--primary" href="' + CONSULT_URL + '" target="_blank" rel="noopener">함께 걷는 참인재 나눔 상담 신청하기</a>' +
      '<button type="button" class="sv-btn sv-btn--ghost" id="sv-copy">결과 요약 복사하기</button>' +
      '<button type="button" class="sv-btn sv-btn--ghost" id="sv-edit">설문 수정하기</button>' +
    '</div>' +
    '<p class="sv-copy-msg" id="sv-copy-msg" hidden>결과 요약을 복사했습니다. 상담 신청서에 붙여 넣으시면 됩니다.</p>';

    res.innerHTML = html;

    var copy = $('#sv-copy');
    if (copy) copy.addEventListener('click', function () { copySummary(areas, urgent, L, f); });
    var edit = $('#sv-edit');
    if (edit) edit.addEventListener('click', function () {
      res.hidden = true;
      $('#sv-form').hidden = false;
      $('#sv-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function areaCard(area, r, L) {
    var head, meter = '', body = '';
    var sol = (L.solutions[String(area.key)] || {})[r.band || 'watch'];

    if (r.n === 0) {
      return '<div class="sv-area">' +
        '<div class="sv-area-head"><div><p class="sv-area-title">' + esc(area.title) + '</p>' +
        '<p class="sv-area-sub">' + esc(area.no) + '</p></div></div>' +
        '<p class="sv-area-summary">이 영역에는 아직 응답이 없습니다. 몇 문항만 답하시면 결과를 보여 드릴 수 있습니다.</p>' +
        '</div>';
    }

    var band = BANDS[r.band];
    var width = Math.max(4, Math.min(100, r.score));
    meter = '<div class="sv-meter">' +
      '<div class="sv-meter-track">' +
        '<i></i><i></i><i></i>' +
        '<span class="sv-meter-fill ' + (r.band === 'calm' ? '' : r.band === 'watch' ? 'is-watch' : 'is-joint') + '" style="width:' + width + '%"></span>' +
      '</div>' +
      '<div class="sv-meter-legend"><span>안정</span><span>관심 필요</span><span>집중 동행 권장</span></div>' +
    '</div>';

    var scoreLine = '<div class="sv-score-line">' +
      '<span class="sv-score-num">' + r.score + '</span>' +
      '<span class="sv-score-unit">/ 100 · 다시 살펴볼 필요도</span>' +
    '</div>';

    body = '<div class="sv-area-head"><div>' +
      '<p class="sv-area-title">' + esc(area.title) + '</p>' +
      '<p class="sv-area-sub">' + esc(area.no) + ' · 응답 ' + r.n + '문항</p>' +
      '</div><span class="sv-band sv-band--' + band.cls + '">' + band.name + '</span></div>' +
      scoreLine + meter +
      '<p class="sv-area-summary">' + esc(sol ? sol.summary : '') + '</p>';

    if (r.flagged.length || r.strengths.length) {
      body += '<div class="sv-flags">';
      if (r.flagged.length) {
        body += '<p class="sv-flag-title">상담에서 함께 볼 항목</p>';
        r.flagged.slice(0, 5).forEach(function (it) {
          body += '<span class="sv-flag">' + esc(it.q) + '</span>';
        });
      }
      if (r.strengths.length) {
        body += '<p class="sv-flag-title" style="margin-top:8px">이미 잘 되고 있는 것</p>';
        r.strengths.slice(0, 4).forEach(function (it) {
          body += '<span class="sv-flag sv-flag--good">' + esc(it.q) + '</span>';
        });
      }
      body += '</div>';
    }

    if (sol) {
      body += '<div class="sv-block"><h4><span></span>가정에서 해 볼 수 있는 것</h4><ul>' +
        sol.home.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="sv-block"><h4><span></span>상담에서 함께 볼 지점</h4><ul>' +
        sol.counsel.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    }

    return '<div class="sv-area">' + body + '</div>';
  }

  /* ── 요약 복사 ──────────────────────────────────────── */
  function copySummary(areas, urgent, L, f) {
    var lines = [];
    lines.push('[참인재 나눔 상담] 사전 기초 설문 결과 요약');
    lines.push('- 학생: ' + (f.name || '') + ' (' + (f.grade || '') + ')');
    lines.push('- 작성일: ' + today());
    areas.forEach(function (o) {
      if (o.r.n === 0) { lines.push('- ' + o.area.title + ': 응답 없음'); return; }
      lines.push('- ' + o.area.title + ': ' + o.r.score + '점 · ' + BANDS[o.r.band].name);
    });
    var flagged = [];
    areas.forEach(function (o) { o.r.flagged.forEach(function (it) { flagged.push(it.q); }); });
    if (flagged.length) lines.push('- 눈에 띈 항목: ' + flagged.slice(0, 5).join(' / '));
    if (urgent.length) lines.push('- 먼저 상담이 필요한 항목이 있습니다.');
    lines.push('※ 정식 심리검사가 아닌 상담 준비용 기초 체크리스트입니다.');
    lines.push('- 문의: ' + PHONE);
    lines.push('- 상담 신청: ' + CONSULT_URL);
    var text = lines.join('\n');

    function done() {
      var msg = $('#sv-copy-msg');
      if (msg) { msg.hidden = false; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }

    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { /* 무시 */ }
      document.body.removeChild(ta);
    }
  }

  /* ── 초기화 ─────────────────────────────────────────── */
  function init() {
    DATA.scale = DATA.scale || ['전혀 아니다', '아니다', '보통', '그렇다', '매우 그렇다'];
    $$('.sv-tab').forEach(function (b) {
      b.addEventListener('click', function () { selectTab(b.getAttribute('data-level')); });
    });
    $('#sv-form').addEventListener('submit', onSubmit);
    var params = new URLSearchParams(location.search);
    var lv = params.get('level');
    if (lv && DATA.levels[lv]) state.level = lv;
    selectTab(state.level);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
