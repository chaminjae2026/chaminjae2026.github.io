/* ============================================================
   참인재 나눔 상담 사전 기초 설문 — survey.js
   · 문항·솔루션 데이터는 counseling-survey/content.py, solutions.py 에서 생성됩니다.
   · 응답은 브라우저 안에서만 계산되며 어디에도 저장되지 않습니다.
   ============================================================ */
(function () {
  'use strict';

  var DATA = {"order": ["elem", "mid", "high"], "scale": ["전혀 아니다", "아니다", "보통", "그렇다", "매우 그렇다"], "levels": {"elem": {"key": "elem", "name": "초등부", "badge": "초등 1학년 ~ 6학년", "lead": "글자와 공부 습관이 만들어지는 시기입니다. 아이 마음이 어디서 편안하고 어디서 움츠러드는지 보호자가 본 대로 답해 주세요.", "grades": ["초등 1학년", "초등 2학년", "초등 3학년", "초등 4학년", "초등 5학년", "초등 6학년"], "areas": [{"key": 2, "no": "영역 2", "title": "인지·기초 학습 처리 성향", "intro": "읽기·말하기·기억·수 개념·집중의 기초를 여쭙습니다. 카우프만 아동용 지능검사(K-ABC)의 인지처리·습득도 영역에서 자주 관찰되는 항목을 참고했으며, 검사가 아니라 평소 관찰을 적는 곳입니다.", "scaleTitle": "최근 6개월의 우리 아이 모습에 가장 가까운 곳에 표시해 주세요.", "items": [{"id": "elem-a2-1", "q": "글을 읽을 때 글자를 더듬거나 받침·모음을 자주 틀린다.", "pol": "risk"}, {"id": "elem-a2-2", "q": "글을 읽고 나서 무슨 내용이었는지 말로 설명하기 어려워한다.", "pol": "risk"}, {"id": "elem-a2-3", "q": "하고 싶은 말을 문장으로 끝까지 이어서 표현하기 어려워한다.", "pol": "risk"}, {"id": "elem-a2-4", "q": "그림·도형·순서를 보고 그대로 기억해 내는 것은 잘한다.", "pol": "strength"}, {"id": "elem-a2-5", "q": "두세 가지 지시를 한 번에 들으면 중간에 잊어버린다.", "pol": "risk"}, {"id": "elem-a2-6", "q": "손가락으로 세지 않으면 간단한 수 계산도 자주 틀린다.", "pol": "risk"}, {"id": "elem-a2-7", "q": "한 가지 일에 집중을 유지하는 시간이 또래보다 짧다.", "pol": "risk"}, {"id": "elem-a2-8", "q": "받아쓰기·필기 속도가 느리거나 글씨가 흐트러진다.", "pol": "risk"}, {"id": "elem-a2-9", "q": "새로운 것을 배워 익숙해지기까지 시간이 오래 걸린다.", "pol": "risk"}, {"id": "elem-a2-10", "q": "배운 것을 다른 문제에 스스로 적용해 보기 어려워한다.", "pol": "risk"}], "extras": []}, {"key": 3, "no": "영역 3", "title": "마음의 안전감 · 정서 표현 · 관계", "intro": "아이가 어디에서 마음을 편하게 내려놓고 어디에서 움츠러드는지 여쭙습니다. 감정을 말로 꺼내는 힘, 실수한 뒤 다시 일어서는 힘, 보호자와 친구 곁에서의 안전감을 살펴봅니다. 좋지 않은 이야기도 그대로 적어 주시면 상담에 큰 도움이 됩니다.", "scaleTitle": "최근 6개월의 우리 아이 모습에 가장 가까운 곳에 표시해 주세요.", "items": [{"id": "elem-a3-1", "q": "아이와 마음을 나누는 대화를 하루 15분 이상 한다.", "pol": "strength"}, {"id": "elem-a3-2", "q": "아이는 기쁨·슬픔·화·불안을 말이나 표정으로 표현한다.", "pol": "strength"}, {"id": "elem-a3-3", "q": "아이는 속상한 일을 말하지 않고 혼자 삭이는 편이다.", "pol": "risk"}, {"id": "elem-a3-4", "q": "아이는 집에서(보호자 앞에서) 마음을 편하게 내려놓는 모습이 보인다.", "pol": "strength"}, {"id": "elem-a3-5", "q": "기분이 크게 상했을 때 스스로 진정하기까지 시간이 오래 걸리거나 오래 끌린다.", "pol": "risk"}, {"id": "elem-a3-6", "q": "“나는 잘하는 게 없어”, “나는 못해” 같은 말을 자주 한다.", "pol": "risk"}, {"id": "elem-a3-7", "q": "틀리거나 못해도 “다시 해 볼래” 하며 스스로 다시 시도한다.", "pol": "strength"}, {"id": "elem-a3-8", "q": "실수한 일을 숨기거나 거짓말로 덮으려 한다.", "pol": "risk"}, {"id": "elem-a3-9", "q": "칭찬이나 인정을 받아도 “내가 잘한 거 아니야” 하며 받아들이지 못한다.", "pol": "risk"}, {"id": "elem-a3-10", "q": "마음을 털어놓을 수 있는 친구가 한 명 이상 있다.", "pol": "strength"}, {"id": "elem-a3-11", "q": "친구 관계에서 갈등·따돌림·소외를 겪고 있다.", "pol": "risk"}, {"id": "elem-a3-12", "q": "학교 생활(친구·선생님·수업)을 즐기고, 학교에 내 자리가 있다고 느낀다.", "pol": "strength"}, {"id": "elem-a3-13", "q": "걱정이 많아 배가 아프다·머리가 아프다처럼 몸으로 나타나는 일이 잦다.", "pol": "risk"}, {"id": "elem-a3-14", "q": "아침에 등교를 싫어하거나 가기 힘들어한다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "elem-a3-15", "q": "잠드는 시간과 일어나는 시간이 규칙적이고 잠이 충분하다.", "pol": "strength"}, {"id": "elem-a3-16", "q": "스마트폰·태블릿 사용 시간을 정해 두고 지킨다.", "pol": "strength"}, {"id": "elem-a3-17", "q": "최근 스스로를 해치고 싶다는 말을 하거나 몸을 다치게 하는 행동을 한 적이 있다.", "pol": "risk", "urgent": true, "urgentAt": 3}], "extras": []}, {"key": 4, "no": "영역 4", "title": "학습 성향 · 동기 · 자신감", "intro": "공부를 대하는 마음과 지금 필요한 도움을 여쭙습니다. 특히 틀렸을 때 다시 해 보는 힘과 스스로를 인정하는 마음을 함께 봅니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "elem-a4-1", "q": "공부하자고 하면 거부하거나 미루는 편이다.", "pol": "risk"}, {"id": "elem-a4-2", "q": "숙제와 준비물을 스스로 챙긴다.", "pol": "strength"}, {"id": "elem-a4-3", "q": "공부할 때 보호자가 옆에 있어야 한다.", "pol": "risk"}, {"id": "elem-a4-4", "q": "새로운 것을 배우는 일 자체를 즐긴다.", "pol": "strength"}, {"id": "elem-a4-5", "q": "틀리거나 못하면 울거나 쉽게 포기한다.", "pol": "risk"}, {"id": "elem-a4-6", "q": "틀린 문제를 다시 보면 “이건 내가 풀 수 있어” 하며 스스로 고쳐 본다.", "pol": "strength"}], "extras": [{"id": "elem-a4-x1", "kind": "single", "multi": false, "q": "학습이 가장 어려운 곳", "opts": ["학교", "학원", "집", "세 곳이 비슷하다"], "note": ""}, {"id": "elem-a4-x2", "kind": "multi", "multi": true, "q": "지금 아이에게 가장 필요한 도움 (복수 선택)", "opts": ["읽기·쓰기 기초", "수 개념", "집중력·학습 습관", "정서 안정", "친구 관계·사회성", "자신감", "재능·진로 탐색", "기타"], "note": ""}, {"id": "elem-a4-x3", "kind": "long", "multi": false, "q": "아이가 좋아하는 것과 잘하는 것", "opts": [], "note": ""}, {"id": "elem-a4-x4", "kind": "long", "multi": false, "q": "상담을 통해 바라는 변화", "opts": [], "note": "아이에게, 또는 가정에 어떤 변화가 생기면 좋겠는지 적어 주세요."}]}], "solutions": {"2": {"calm": {"summary": "읽기·기억·집중의 기초가 또래 흐름 안에서 자라고 있습니다. 지금의 리듬을 지켜 주는 것만으로 충분합니다.", "home": ["짧은 글을 소리 내어 읽고 “무슨 내용이었는지” 세 문장으로 말해 보게 해 주세요(하루 10분).", "배운 것은 다음 날 한 번, 일주일 뒤 한 번 다시 만나면 오래 남습니다.", "블록·계란판처럼 손으로 만지는 것으로 수 세기를 놀이처럼 섞어 주세요."], "counsel": ["아이가 잘하는 것을 어떤 상황에서 쓰는지 함께 확인해 재능·진로 탐색으로 이어 갑니다.", "학교 생활 적응과 지금의 학습 습관을 함께 점검합니다."]}, "watch": {"summary": "읽기의 정확도와 집중 유지에서 조금씩 힘을 쓰는 모습이 보입니다. 지금 방향을 잡으면 초등 고학년의 벽을 훨씬 가볍게 넘을 수 있습니다.", "home": ["지시는 한 번에 하나씩, 두 단계로 나누어 말해 주세요(“가방 두고 → 손 씻고”).", "읽기 전에 그림을 보고 내용을 짐작하게 한 뒤 읽으면 이해가 쉬워집니다.", "20분 학습·5분 쉬기 타이머로 집중하는 힘을 조금씩 길러 주세요."], "counsel": ["읽기 속도와 정확성을 나누어 봅니다(글자를 더듬는지, 뜻을 놓치는지).", "받아쓰기 오류 유형을 함께 정리해 학교 학습을 보완할 방법을 찾습니다."]}, "joint": {"summary": "읽기·기억·집중 가운데 아이가 유난히 힘들어하는 지점이 여러 곳에서 나타납니다. 지능이나 노력의 문제가 아니라, 아직 편한 길을 찾지 못한 상태일 수 있습니다.", "home": ["매일 같은 시간, 딱 한 가지만 10분 합니다(오늘은 글자 카드, 내일은 수 세기).", "“ㅂ+ㅏ=바”처럼 소리를 합쳐 보는 놀이를 짧게 자주 해 주세요.", "결과가 아니라 시도한 순간을 구체적으로 칭찬해 주세요(“끝까지 읽어 봤구나”)."], "counsel": ["K-ABC 같은 정밀 검사가 필요한지 함께 판단하고 전문기관을 안내합니다.", "학교 학습도움반 등 아이가 받을 수 있는 지원 절차를 안내합니다."]}}, "3": {"calm": {"summary": "가정의 대화와 생활 리듬이 아이에게 안전한 바탕이 되고 있습니다.", "home": ["하루 15분, 아이가 말할 때 끊지 않고 듣는 시간을 지켜 주세요.", "아이의 감정에 이름을 붙여 주세요(“속상했구나”, “아쉬웠구나”).", "스마트폰 규칙은 부모가 정해 주기보다 아이와 함께 정하면 지킬 확률이 높아집니다."], "counsel": ["가정의 대화 방식과 아이가 편하게 말하는 주제를 확인합니다.", "친구·형제 관계에서 아이가 쓰는 힘을 함께 살핍니다."]}, "watch": {"summary": "대화의 양이나 감정 표현에서 조금씩 막히는 지점이 보입니다. 아이가 속마음을 꺼내는 문이 좁아지기 전에 손을 잡아 주면 좋습니다.", "home": ["“오늘 뭐 했어” 대신 “오늘 웃긴 일 있었어?”처럼 대답하기 쉬운 질문을 써 보세요.", "힘든 말을 할 때 바로 조언하지 말고 “그랬구나”로 한 번 받아 주세요.", "잠드는 시간을 30분 앞당겨 보세요. 생활 리듬이 감정의 바탕입니다."], "counsel": ["등교를 힘들어한 시점과 그때의 일을 함께 확인합니다.", "훈육 방식이 아이에게 어떻게 닿는지 점검하고 말투를 조정합니다."]}, "joint": {"summary": "정서와 생활에서 보호자님도 이미 힘들게 느끼고 계신 부분이 있습니다. 아이의 문제라기보다 가족이 함께 조정할 지점일 수 있습니다.", "home": ["아이 앞에서 걱정을 쏟아 내기보다, 하루 한 번 함께 웃는 시간을 먼저 만드세요.", "등교를 힘들어할 때 이유를 캐묻기보다 “같이 어떻게 해 볼까”로 물어 주세요.", "부적절한 영상·스마트폰은 통제보다 자리와 시간을 함께 정하는 방식이 오래 갑니다."], "counsel": ["필요하면 아동 상담·놀이치료로 이어질 수 있도록 안내합니다.", "학교 상담 선생님과 아이의 하루를 함께 나눠 보는 방법을 알려 드립니다."]}}, "4": {"calm": {"summary": "배우는 일을 즐기고 스스로 해 보려는 힘이 자라고 있습니다.", "home": ["무엇부터 할지 아이가 고르게 해 주세요. 고른 일은 끝까지 해 보게 합니다.", "잘한 결과보다 시도한 과정을 말로 짚어 주세요.", "일주일에 한 번, 배운 것을 가족에게 자랑하는 시간을 만들어 주세요."], "counsel": ["아이가 재미를 느끼는 분야를 넓혀 재능 탐색으로 이어 갑니다.", "지금의 학습 습관을 유지하며 확장할 방법을 함께 찾습니다."]}, "watch": {"summary": "공부를 대하는 마음에 조금 무거운 기운이 있습니다. 아직은 아이에게 맞는 방법을 찾는 것으로 충분합니다.", "home": ["공부 시작 전 3분 준비(책·연필·물)를 함께 해 주세요. 시작이 쉬워집니다.", "20분 타이머가 울리면 반드시 쉬게 해 주세요. 끝이 보여야 다시 앉습니다.", "틀린 것을 ‘발견’이라고 불러 주세요. 실수가 무섭지 않아야 다시 시도합니다."], "counsel": ["가정·학교·학원에서 아이가 받는 기대와 부담을 함께 정리합니다.", "칭찬과 보상이 아이에게 실제로 닿는 방식을 점검합니다."]}, "joint": {"summary": "공부에 대한 거부가 이미 마음의 방어로 굳어 가고 있습니다. 성적보다 관계를 먼저 회복하는 편이 결국 빠릅니다.", "home": ["공부 이야기는 하루 10분으로 정해 두고, 나머지 시간에는 하지 않습니다.", "아이가 잘하는 것으로 시작해 “나도 할 수 있다”를 한 번 만들어 주세요.", "숙제를 대신해 주지 말고 옆에 앉아 함께 해 주세요."], "counsel": ["학습 격차가 어디서 시작됐는지 확인해 보정 계획을 세웁니다.", "정서 회복을 먼저 두고 학습은 그다음에 놓는 순서로 상담을 설계합니다."]}}}}, "mid": {"key": "mid", "name": "중등부", "badge": "중등 1학년 ~ 3학년", "lead": "사춘기라 마음이 복잡한 시기입니다. 학생이 먼저 표시하고, 보호자는 다르게 느낀 부분을 함께 이야기해 주세요.", "grades": ["중등 1학년", "중등 2학년", "중등 3학년"], "areas": [{"key": 2, "no": "영역 2", "title": "인지·기초 학습 처리 성향", "intro": "읽고 이해하기, 계획하고 끝까지 해내기, 생각을 말과 글로 꺼내기 등 학습의 기초 처리를 여쭙습니다. 정답을 가리는 검사가 아니라 요즘의 모습을 적는 곳입니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "mid-a2-1", "q": "글을 읽어도 주제나 요지를 파악하기 어렵다.", "pol": "risk"}, {"id": "mid-a2-2", "q": "모르는 단어의 뜻을 문맥에서 짐작해 읽는다.", "pol": "strength"}, {"id": "mid-a2-3", "q": "배운 내용을 자기 방식으로 정리(노트·표·도식)한다.", "pol": "strength"}, {"id": "mid-a2-4", "q": "이해하기보다 암기로 버티는 편이다.", "pol": "risk"}, {"id": "mid-a2-5", "q": "해야 할 일을 순서대로 계획해 끝까지 해내기 어렵다.", "pol": "risk"}, {"id": "mid-a2-6", "q": "발표나 말하기에서 하고 싶은 말을 논리로 잇기 어렵다.", "pol": "risk"}, {"id": "mid-a2-7", "q": "시험 문제를 끝까지 읽지 않고 성급하게 푼다.", "pol": "risk"}, {"id": "mid-a2-8", "q": "서술형·수행평가 글쓰기에서 쓸 내용을 만들어 내기 어렵다.", "pol": "risk"}, {"id": "mid-a2-9", "q": "공부하는 중에 집중이 자주 끊긴다(스마트폰·딴짓).", "pol": "risk"}], "extras": [{"id": "mid-a2-x1", "kind": "multi", "multi": true, "q": "특히 이해가 어려운 과목 (복수 선택)", "opts": ["국어", "수학", "영어", "사회·역사", "과학", "예체능", "해당 없음"], "note": ""}]}, {"key": 3, "no": "영역 3", "title": "마음의 안전감 · 정서 표현 · 관계", "intro": "요즘 마음이 어디에서 무거워지고 어디에서 쉬는지 여쭙습니다. 감정을 말로 꺼내는 힘, 실수한 뒤 다시 일어서는 힘, 친구와 가족 곁에서의 안전감을 살펴봅니다. 겉으로 드러나지 않는 이야기도 그대로 적어 주시면 상담에 큰 도움이 됩니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "mid-a3-1", "q": "보호자와 마음을 나누는 대화를 하루 15분 이상 한다.", "pol": "strength"}, {"id": "mid-a3-2", "q": "기쁨·슬픔·화·불안을 말로 표현한다.", "pol": "strength"}, {"id": "mid-a3-3", "q": "속상한 일을 말하지 않고 혼자 삭이는 편이다.", "pol": "risk"}, {"id": "mid-a3-4", "q": "집에서 마음을 편하게 내려놓는다.", "pol": "strength"}, {"id": "mid-a3-5", "q": "화가 나거나 속상할 때 스스로 진정하기까지 시간이 오래 걸린다.", "pol": "risk"}, {"id": "mid-a3-6", "q": "“나는 별로인 것 같아”, “나는 잘하는 게 없어” 같은 생각이 자주 든다.", "pol": "risk"}, {"id": "mid-a3-7", "q": "잘 안 되어도 다시 해 볼 마음이 생긴다.", "pol": "strength"}, {"id": "mid-a3-8", "q": "실수한 일을 숨기거나 덮으려 한다.", "pol": "risk"}, {"id": "mid-a3-9", "q": "칭찬이나 인정을 받아도 받아들이기 어렵다.", "pol": "risk"}, {"id": "mid-a3-10", "q": "속마음을 나눌 수 있는 친구가 있다.", "pol": "strength"}, {"id": "mid-a3-11", "q": "친구 관계에서 갈등·따돌림·소외를 겪고 있다.", "pol": "risk"}, {"id": "mid-a3-12", "q": "단체 대화방이나 SNS를 보다 보면 나만 뒤처진 것 같은 기분이 든다.", "pol": "risk"}, {"id": "mid-a3-13", "q": "잠드는 시간과 일어나는 시간이 규칙적이고 잠이 충분하다.", "pol": "strength"}, {"id": "mid-a3-14", "q": "스스로 조절하기 어려울 만큼 스마트폰을 오래 쓴다.", "pol": "risk"}, {"id": "mid-a3-15", "q": "등교를 거부하거나 무기력한 날이 잦다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "mid-a3-16", "q": "최근 스스로를 해치고 싶다는 말이나 극단적인 생각을 한 적이 있다.", "pol": "risk", "urgent": true, "urgentAt": 3}], "extras": []}, {"key": 4, "no": "영역 4", "title": "학습 성향 · 동기 · 자신감", "intro": "공부를 대하는 마음과 앞으로의 목표, 지금 필요한 도움을 여쭙습니다. 틀렸을 때 다시 해 보는 힘과 스스로를 인정하는 마음도 함께 봅니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "mid-a4-1", "q": "공부를 왜 해야 하는지 모르겠다는 말을 한다.", "pol": "risk"}, {"id": "mid-a4-2", "q": "스스로 계획을 세워 공부한다.", "pol": "strength"}, {"id": "mid-a4-3", "q": "성적에 대한 불안이 크다.", "pol": "risk"}, {"id": "mid-a4-4", "q": "완벽하지 않으면 시작도 못 하거나 결과에 지나치게 실망한다.", "pol": "risk"}, {"id": "mid-a4-5", "q": "“해도 안 된다”며 포기하는 말을 한다.", "pol": "risk"}, {"id": "mid-a4-6", "q": "잘한 과목이나 해낸 일을 스스로 인정한다.", "pol": "strength"}], "extras": [{"id": "mid-a4-x1", "kind": "single", "multi": false, "q": "학습이 가장 어려운 곳", "opts": ["학교", "학원", "집", "세 곳이 비슷하다"], "note": ""}, {"id": "mid-a4-x2", "kind": "multi", "multi": true, "q": "지금 가장 필요한 도움 (복수 선택)", "opts": ["읽기·독해", "수학 기초", "영어 기초", "공부 습관·계획", "시험 대비 전략", "정서 안정", "자신감·자기효능", "친구 관계", "진로·진학 탐색", "기타"], "note": ""}, {"id": "mid-a4-x3", "kind": "long", "multi": false, "q": "장래 목표나 관심 있는 분야", "opts": [], "note": ""}, {"id": "mid-a4-x4", "kind": "long", "multi": false, "q": "상담을 통해 바라는 변화", "opts": [], "note": ""}]}], "solutions": {"2": {"calm": {"summary": "지문을 이해하고 계획을 실행하는 힘이 자기 나름의 방식으로 자리 잡고 있습니다.", "home": ["읽은 글은 세 문장으로 요약해 말하게 해 주세요. 설명하는 과정에서 이해가 굳습니다.", "주간 계획은 세 가지만 적게 해 주세요. 다 지키는 경험이 쌓여야 계획이 습관이 됩니다.", "오답은 ‘왜 틀렸는지’ 한 줄만 적게 해 주세요."], "counsel": ["강점 과목을 어떻게 더 키울지 함께 설계합니다.", "수행평가·서술형에서 아이가 가진 힘을 점수로 바꾸는 방법을 안내합니다."]}, "watch": {"summary": "읽고 이해하기와 계획 세우기에서 힘을 쓰는 지점이 보입니다. 중학교의 벽은 대체로 여기서 갈립니다.", "home": ["국어 지문은 문단마다 한 문장으로 요약하게 해 주세요. 요지가 보이기 시작합니다.", "외우기 전에 “왜 그럴까”를 한 번 묻게 해 주세요. 암기만으로는 곧 한계가 옵니다.", "하루 할 일은 세 개까지만 적게 해 주세요. 목록이 길면 시작 자체가 무거워집니다."], "counsel": ["아이가 암기형인지 이해형인지 확인해 학습 방법을 맞춥니다.", "서술형 답안의 구조(주장–근거–예)를 함께 연습합니다."]}, "joint": {"summary": "읽기와 정리에서 막히면 모든 과목이 함께 무거워집니다. 지금 기초 처리를 먼저 세우면 회복이 빠릅니다.", "home": ["교과서 한 쪽을 함께 읽고 표로 정리해 보세요. 혼자 하기 어려운 부분입니다.", "계획은 부모가 대신 세우지 말고 5분만 함께 세워 주세요.", "공부하는 동안 휴대폰은 다른 방에 두는 규칙을 함께 정하세요."], "counsel": ["읽기·작업기억 등 학습 처리의 기초를 정밀하게 확인합니다.", "과목별로 어디까지 되돌아가 보정할지 우선순위를 정합니다."]}}, "3": {"calm": {"summary": "대화와 생활 리듬이 사춘기의 파고를 잘 받아 주고 있습니다.", "home": ["말을 걸기 어려운 시기에는 함께 걷기·요리처럼 손을 쓰는 활동이 문을 열어 줍니다.", "방문을 닫는 시간은 존중하되, 식사만은 함께 지켜 주세요.", "잠드는 시간을 지키게 해 주세요. 수면이 감정의 바닥을 받쳐 줍니다."], "counsel": ["아이가 관심을 보이는 진로·활동을 함께 찾아봅니다.", "친구 관계에서 아이가 감당하고 있는 몫을 확인합니다."]}, "watch": {"summary": "말수가 줄고 감정이 안으로만 쌓이는 모습이 보입니다. 지금은 조언보다 자리를 지켜 주는 것이 중요합니다.", "home": ["질문은 하루 두 개까지만 하세요. 나머지는 기다려 주셔도 됩니다.", "대답이 없어도 옆에 있어 주세요. 함께 있는 시간 자체가 신호입니다.", "스마트폰 규칙은 벌이 아니라 가족 회의로 정해 주세요."], "counsel": ["정서 변화의 시작 시점과 학교·친구 상황을 함께 짚어 봅니다.", "집에서 확인할 수 있는 마음 신호 체크리스트를 드립니다."]}, "joint": {"summary": "정서·생활에서 보호자님이 걱정하시는 신호가 여러 개 나타납니다. 혼자 감당하지 마시고 함께 봐야 합니다.", "home": ["자해·도박·등교 거부 같은 신호는 그날 바로 협회나 전문기관에 알려 주세요.", "비난 없이 “네 편이야”를 먼저 말해 주세요. 아이는 그 말 뒤에 이야기를 꺼냅니다.", "하루 세 끼와 수면을 먼저 지켜 주세요. 생활이 무너지면 마음도 함께 무너집니다."], "counsel": ["위험 신호를 가장 먼저 다루는 순서로 상담을 설계합니다.", "청소년상담복지센터·정신건강복지센터 등 지역 기관을 함께 연결합니다."]}}, "4": {"calm": {"summary": "공부의 이유를 스스로 찾아가고 있습니다. 이 힘은 고등학교에서 더 크게 쓰입니다.", "home": ["목표는 학기 단위로 작게 잡아 주세요. 한 달 안에 확인할 수 있어야 합니다.", "성적보다 ‘어떻게 했는지’를 기록하게 해 주세요.", "아이가 세운 계획을 부모가 고치지 말고 물어봐 주세요."], "counsel": ["진로·진학 로드맵을 함께 그려 봅니다.", "지금의 동기를 유지할 환경(시간·장소)을 점검합니다."]}, "watch": {"summary": "성적에 대한 불안과 완벽주의가 힘을 빼앗고 있을 수 있습니다. 노력이 모자란 것이 아닙니다.", "home": ["“초안 먼저, 완성은 나중에” 규칙을 함께 정해 주세요. 시작을 막는 것은 완벽입니다.", "시험 후에는 성적보다 기분을 먼저 물어 주세요.", "잘한 점 세 가지를 아이와 함께 찾아 주세요. 스스로는 잘 안 보입니다."], "counsel": ["시험 불안이 몸과 집중에 어떻게 나타나는지 확인합니다.", "공부의 양보다 효율을 높이는 우선순위 전략을 함께 세웁니다."]}, "joint": {"summary": "“해도 안 된다”는 말이 나온다면 의지의 문제가 아니라 회복이 먼저 필요한 상태입니다.", "home": ["집 안에 공부 이야기를 하지 않는 시간과 장소를 만들어 주세요.", "작은 성공 경험을 일부러 설계해 주세요. 한 페이지, 한 문제로 충분합니다.", "진로 활동(직업 체험·봉사)을 함께 다녀오세요. 말보다 경험이 동기를 만듭니다."], "counsel": ["학습 무기력과 번아웃을 함께 살피고 회복 계획을 세웁니다.", "진로를 다시 설계하며 아이가 가진 것부터 확인합니다."]}}}}, "high": {"key": "high", "name": "고등부", "badge": "고등 1학년 ~ 3학년", "lead": "내신과 진로가 걸린 시기입니다. 학생이 먼저 표시하고, 보호자는 함께 보며 지금 마음이 어디서 무거운지 이야기해 주세요.", "grades": ["고등 1학년", "고등 2학년", "고등 3학년"], "areas": [{"key": 2, "no": "영역 2", "title": "인지·기초 학습 처리 성향", "intro": "장문 독해, 정보를 묶어 구조화하기, 시험 운영과 서술 능력 등 고등 학습의 기초 처리를 여쭙습니다. 점수를 내는 검사가 아니라 지금의 모습을 적는 곳입니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "high-a2-1", "q": "장문의 글에서 핵심 주장과 근거를 구분해 읽기 어려워한다.", "pol": "risk"}, {"id": "high-a2-2", "q": "추상적인 개념(사회·철학·과학 원리)을 이해하기 어려워한다.", "pol": "risk"}, {"id": "high-a2-3", "q": "여러 자료의 정보를 모아 하나로 정리하기 어려워한다.", "pol": "risk"}, {"id": "high-a2-4", "q": "시험 시간 안에 문제를 다 풀지 못한다.", "pol": "risk"}, {"id": "high-a2-5", "q": "문제의 조건을 놓치거나 계산·마킹에서 실수가 반복된다.", "pol": "risk"}, {"id": "high-a2-6", "q": "논술·서술형에서 논리가 이어지지 않는다.", "pol": "risk"}, {"id": "high-a2-7", "q": "이해하기보다 암기로 버티는 편이다.", "pol": "risk"}, {"id": "high-a2-8", "q": "수업 중 집중을 유지하기 어려워한다.", "pol": "risk"}], "extras": [{"id": "high-a2-x1", "kind": "multi", "multi": true, "q": "특히 어려운 영역 (복수 선택)", "opts": ["독서·문학", "화법·작문·언어", "수학", "영어", "탐구(사회·과학)", "해당 없음"], "note": ""}, {"id": "high-a2-x2", "kind": "single", "multi": false, "q": "스스로 계획한 공부를 한 번에 이어 갈 수 있는 시간", "opts": ["30분 미만", "1시간 정도", "2시간 정도", "3시간 이상"], "note": ""}]}, {"key": 3, "no": "영역 3", "title": "마음의 안전감 · 정서 표현 · 관계", "intro": "성적과 진로가 걸린 시기라 마음의 신호를 놓치기 쉽습니다. 감정을 말로 꺼내는 힘, 실수한 뒤 다시 일어서는 힘, 가족과 친구 곁에서의 안전감을 살펴봅니다. 힘든 부분을 그대로 적어 주시면 상담에 큰 도움이 됩니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "high-a3-1", "q": "보호자와 마음을 나누는 대화를 하루 10분 이상 한다.", "pol": "strength"}, {"id": "high-a3-2", "q": "기쁨·슬픔·화·불안을 말로 표현한다.", "pol": "strength"}, {"id": "high-a3-3", "q": "속상한 일을 말하지 않고 혼자 삭이는 편이다.", "pol": "risk"}, {"id": "high-a3-4", "q": "집에서 마음을 편하게 내려놓는다.", "pol": "strength"}, {"id": "high-a3-5", "q": "화가 나거나 속상할 때 스스로 진정하기까지 시간이 오래 걸린다.", "pol": "risk"}, {"id": "high-a3-6", "q": "“성적이 곧 나”라는 생각이 들어, 잘 못하면 나까지 작아지는 느낌이 든다.", "pol": "risk"}, {"id": "high-a3-7", "q": "잘 안 되어도 다시 해 볼 마음이 생긴다.", "pol": "strength"}, {"id": "high-a3-8", "q": "실수한 일을 숨기거나 덮으려 한다.", "pol": "risk"}, {"id": "high-a3-9", "q": "칭찬이나 인정을 받아도 받아들이기 어렵다.", "pol": "risk"}, {"id": "high-a3-10", "q": "속마음을 나눌 수 있는 사람이 한 명은 있다.", "pol": "strength"}, {"id": "high-a3-11", "q": "친구 관계에서 갈등·소외를 겪고 있다.", "pol": "risk"}, {"id": "high-a3-12", "q": "다른 사람과 나를 자꾸 비교하게 된다.", "pol": "risk"}, {"id": "high-a3-13", "q": "성적·진로 생각만 해도 가슴이 답답하거나 잠이 안 온다.", "pol": "risk"}, {"id": "high-a3-14", "q": "잠드는 시간과 일어나는 시간이 규칙적이고 잠이 충분하다.", "pol": "strength"}, {"id": "high-a3-15", "q": "아무것도 하기 싫고 무기력한 날이 잦다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "high-a3-16", "q": "도박 사이트나 부적절한 영상 접촉이 걱정된다.", "pol": "risk", "urgent": true, "urgentAt": 4}, {"id": "high-a3-17", "q": "최근 스스로를 해치고 싶다는 말이나 극단적인 생각을 한 적이 있다.", "pol": "risk", "urgent": true, "urgentAt": 3}], "extras": []}, {"key": 4, "no": "영역 4", "title": "학습 성향 · 동기 · 자신감", "intro": "공부의 목표와 실행력, 지금 필요한 도움을 여쭙습니다. 실수와 실패를 어떻게 받아들이고 다시 일어서는지도 함께 봅니다.", "scaleTitle": "최근 6개월을 기준으로 표시해 주세요.", "items": [{"id": "high-a4-1", "q": "공부의 목표(진로·진학)가 뚜렷하다.", "pol": "strength"}, {"id": "high-a4-2", "q": "세운 계획을 끝까지 실행한다.", "pol": "strength"}, {"id": "high-a4-3", "q": "성적에 대한 불안이 크다.", "pol": "risk"}, {"id": "high-a4-4", "q": "완벽하지 않으면 시작도 못 하거나 결과에 지나치게 실망한다.", "pol": "risk"}, {"id": "high-a4-5", "q": "“해도 안 된다”며 포기하는 말을 한다.", "pol": "risk"}, {"id": "high-a4-6", "q": "실수나 실패를 “다음에 어떻게 할지”로 바꿔 생각한다.", "pol": "strength"}], "extras": [{"id": "high-a4-x1", "kind": "single", "multi": false, "q": "학습이 가장 어려운 곳", "opts": ["학교", "학원", "집(혼자 공부)", "세 곳이 비슷하다"], "note": ""}, {"id": "high-a4-x2", "kind": "multi", "multi": true, "q": "지금 가장 필요한 도움 (복수 선택)", "opts": ["국어·독서", "수학", "영어", "탐구", "내신 관리", "수능 대비", "공부 습관·시간 관리", "정서 안정", "자신감·자기효능", "진로·진학 설계", "기타"], "note": ""}, {"id": "high-a4-x3", "kind": "long", "multi": false, "q": "목표로 하는 진로·진학", "opts": [], "note": ""}, {"id": "high-a4-x4", "kind": "long", "multi": false, "q": "상담을 통해 바라는 변화", "opts": [], "note": ""}]}], "solutions": {"2": {"calm": {"summary": "장문 독해와 시험 운영이 자기 페이스로 돌아가고 있습니다.", "home": ["오답은 유형(조건 놓침·계산·시간)으로 한 줄씩 기록하게 해 주세요.", "주간 시간표는 세 칸만 정해 주세요. 지킬 수 있는 양이 오래 갑니다.", "시험 전날은 새 문제보다 잠을 택하게 해 주세요."], "counsel": ["취약 단원을 좁혀 보정 계획을 세웁니다.", "내신·수능 전략에서 아이에게 맞는 비중을 함께 정합니다."]}, "watch": {"summary": "정보를 묶고 시간을 배분하는 데 힘이 듭니다. 전략을 바꾸면 같은 공부량에서도 점수가 따라옵니다.", "home": ["문제를 풀 때 조건에 밑줄을 긋게 해 주세요. 실수의 절반이 여기서 줄어듭니다.", "시험은 시간을 재고 풀게 해 주세요. 시간 감각은 연습으로만 생깁니다.", "지문은 문단 구조를 표시하며 읽게 해 주세요."], "counsel": ["실수 패턴을 유형별로 분석해 교정 순서를 정합니다.", "서술형·논술의 구조 훈련 방법을 안내합니다."]}, "joint": {"summary": "기초 처리에서 막히면 공부 시간을 늘려도 성적이 따라오지 않습니다. 시간이 아니라 방법을 먼저 바꿔야 합니다.", "home": ["하루 20분 ‘읽고 정리하기’ 훈련을 시작해 주세요. 짧아도 매일이 중요합니다.", "한 과목만 기초부터 다시 잡게 해 주세요. 전 과목 동시에 하면 무너집니다.", "학원 숙제량을 조정해 스스로 정리할 시간을 확보해 주세요."], "counsel": ["학습 효율을 진단해 무엇을 줄이고 무엇을 늘릴지 정합니다.", "기초 보정과 시간 관리를 함께 설계합니다."]}}, "3": {"calm": {"summary": "성적 압박 속에서도 대화와 생활이 아이를 버티게 하고 있습니다.", "home": ["결과보다 과정에 말을 걸어 주세요(“오늘 어디까지 했어”).", "식사만은 함께 하도록 지켜 주세요.", "시험 기간에도 수면 시간은 지키게 해 주세요."], "counsel": ["진로 압박이 아이에게 어떻게 닿는지 확인합니다.", "수험 생활의 리듬과 회복 시간을 함께 설계합니다."]}, "watch": {"summary": "압박이 커지면서 감정을 안으로 삼키는 신호가 보입니다. 성적보다 지금의 상태를 먼저 봐 주세요.", "home": ["시험 기간에도 7시간 수면을 지켜 주세요. 수면은 성적의 일부입니다.", "하루 10분, 성적 이야기가 아닌 대화를 해 주세요.", "다른 아이와 비교하는 표현은 삼가 주세요."], "counsel": ["시험 불안과 수면 문제를 함께 다룹니다.", "가족 갈등의 원인이 되는 기대를 조정하는 자리를 마련합니다."]}, "joint": {"summary": "지금은 성적보다 안전이 먼저입니다. 위험 신호가 있다면 전문 도움을 바로 연결해야 합니다.", "home": ["자해나 극단적인 생각은 혼자 두지 말고 109·1388로 먼저 연락해 주세요.", "도박·부적절한 영상은 아이와 함께 차단 설정을 하세요.", "하루 세 끼와 수면을 최우선으로 지켜 주세요."], "counsel": ["위기 신호를 가장 먼저 다루고 안전 계획을 함께 세웁니다.", "정신건강복지센터·청소년상담복지센터와 학교 상담을 연결합니다."]}}, "4": {"calm": {"summary": "목표와 실행력이 함께 자라고 있습니다. 이 조합이 수험 생활에서 가장 큰 힘입니다.", "home": ["목표를 이번 주 행동으로 쪼개 보게 해 주세요.", "스스로 세운 계획을 지켰을 때 함께 기뻐해 주세요.", "진로 이야기를 평가 없이 들어 주세요."], "counsel": ["진학 전략과 학생부 방향을 함께 정리합니다.", "목표를 유지할 생활 리듬을 점검합니다."]}, "watch": {"summary": "불안과 완벽주의가 효율을 깎고 있습니다. 계획을 더 촘촘히 짜는 것으로는 풀리지 않습니다.", "home": ["‘완벽한 계획’ 대신 ‘오늘 세 가지’로 바꿔 보세요.", "실수는 노트에 한 줄로 남기고 넘어가게 해 주세요.", "결과를 미리 예측해 말하지 마세요. 아이도 이미 하고 있습니다."], "counsel": ["시험 불안을 다루는 구체적인 방법을 안내합니다.", "학습 우선순위를 함께 정해 부담을 줄입니다."]}, "joint": {"summary": "포기감이 굳으면 성적보다 회복이 먼저입니다. 지금은 아이를 다시 세우는 시간이 필요합니다.", "home": ["공부 외에 아이가 잘하는 것을 함께 확인하고 인정해 주세요.", "진로 대화에서 평가하지 말고 궁금한 것을 물어봐 주세요.", "오늘 할 수 있는 작은 목표부터 다시 시작하게 해 주세요."], "counsel": ["무기력·번아웃을 살피고 회복 우선 상담을 설계합니다.", "진로를 다시 설계하며 아이의 현재를 출발점으로 삼습니다."]}}}}}};

  var BANDS = {
    calm:  { name: '안정',            cls: 'calm',  short: '지금의 흐름이 안정적입니다' },
    watch: { name: '관심 필요',        cls: 'watch', short: '조금 더 살펴보면 좋은 지점입니다' },
    joint: { name: '집중 동행 권장',    cls: 'joint', short: '함께 집중해서 도와주면 좋은 지점입니다' }
  };

  var PHONE = '02-493-8899';

  /* ── 회차 기록 (2026-11-29 · 2026-12-03 개편) ─────────
     한 이름(연락처)당 온라인 편지글은 기본 2회. 1회차는 현재 상태와 기본 실천,
     2회차는 1회차 대비 변화와 심화 실천을 담습니다. 3회차부터는 ‘2회 신청 제한’이
     적용되어, 신청자가 [편지글 2회 추가 신청하기]를 누르면 2회를 더 받습니다(한도 +2).
     기록은 이 브라우저의 localStorage에만 남고 협회 서버로 보내지 않습니다. */
  var LIMIT = 2;        /* 기본 제공 회차 */
  var EXTRA_STEP = 2;   /* 추가 신청 1회당 더해 주는 회차 */
  var ROUND_KEY = 'chaminjaeSurveyRoundsV1';

  /* 네 지수(불안·안정·학습집중·자신감)를 이루는 문항 — DATA의 문항 id로 묶습니다.
     안정·자신감 문항은 강점 문항과 위험 문항을 함께 넣고, 위험 쪽으로 계산한 값을 뒤집어 씁니다. */
  var INDEX_SETS = {
    elem: {
      stability:  ['elem-a3-1', 'elem-a3-2', 'elem-a3-4', 'elem-a3-12', 'elem-a3-15', 'elem-a3-16'],
      anxiety:    ['elem-a3-3', 'elem-a3-5', 'elem-a3-11', 'elem-a3-13', 'elem-a3-14', 'elem-a3-17'],
      confidence: ['elem-a3-6', 'elem-a3-7', 'elem-a3-8', 'elem-a3-9', 'elem-a4-4', 'elem-a4-5', 'elem-a4-6']
    },
    mid: {
      stability:  ['mid-a3-1', 'mid-a3-2', 'mid-a3-4', 'mid-a3-13'],
      anxiety:    ['mid-a3-3', 'mid-a3-5', 'mid-a3-11', 'mid-a3-12', 'mid-a3-15', 'mid-a3-16'],
      confidence: ['mid-a3-6', 'mid-a3-7', 'mid-a3-8', 'mid-a3-9', 'mid-a4-4', 'mid-a4-5', 'mid-a4-6']
    },
    high: {
      stability:  ['high-a3-1', 'high-a3-2', 'high-a3-4', 'high-a3-14'],
      anxiety:    ['high-a3-3', 'high-a3-5', 'high-a3-11', 'high-a3-12', 'high-a3-13', 'high-a3-15', 'high-a3-17'],
      confidence: ['high-a3-6', 'high-a3-7', 'high-a3-8', 'high-a3-9', 'high-a3-12', 'high-a4-4', 'high-a4-5', 'high-a4-6']
    }
  };

  /* ═══════════════════════════════════════════════════════
     네 번째 대상 — 성인·부모 (2026-11-30)
     -------------------------------------------------------
     자녀를 키우는 보호자이면서 한 사람의 성인으로서의 ‘나의 지금’을 여쭙습니다.
     영역은 셋 — ① 일상 에너지·마음 돌봄 ② 마음의 안전감·정서·가족/부부 관계
     ③ 삶의 방향·자기효능감·회복탄력성. 지수는 기존 네 지수 틀을 그대로 씁니다.
     ======================================================= */
  DATA.order.push('adult');
  DATA.levels.adult = {
    key: 'adult',
    name: '성인·부모',
    badge: '성인 · 부모 · 가족',
    lead: '자녀를 키우며 내 삶도 함께 감당하는 시기입니다. 잠과 피로, 마음의 안전감, 가족 사이의 온도를 나의 지금으로 답해 주세요.',
    grades: [],
    areas: [
      {
        key: 1, no: '영역 1', title: '일상 에너지 · 마음 돌봄',
        intro: '잠과 피로, 하루를 버티는 힘을 여쭙습니다. 번아웃과 집중, 쉼을 얻는 방식처럼 몸과 마음의 연료가 되는 것들을 살펴봅니다. 요즘의 나를 기준으로 표시해 주세요.',
        scaleTitle: '최근 한 달의 나를 떠올리며 표시해 주세요.',
        items: [
          { id: 'adult-a1-1', q: '요즘은 잠을 자고 나면 개운한 편이다.', pol: 'strength' },
          { id: 'adult-a1-2', q: '하루를 시작하기 전부터 몸이 무겁고 피로하다.', pol: 'risk' },
          { id: 'adult-a1-3', q: '자는 시간과 일어나는 시간이 일정하다.', pol: 'strength' },
          { id: 'adult-a1-4', q: '잠들기 전 생각이 많아 잠이 늦게 든다.', pol: 'risk' },
          { id: 'adult-a1-5', q: '하루 중 잠깐이라도 온전히 쉬는 시간을 만든다.', pol: 'strength' },
          { id: 'adult-a1-6', q: '쉬어도 피로가 풀리지 않는다.', pol: 'risk' },
          { id: 'adult-a1-7', q: '해야 할 일이 많아 스스로를 몰아붙이는 편이다.', pol: 'risk' },
          { id: 'adult-a1-8', q: '집중해야 할 때 집중이 잘 된다.', pol: 'strength' },
          { id: 'adult-a1-9', q: '일하는 동안 자주 멍해지거나 집중이 끊긴다.', pol: 'risk' },
          { id: 'adult-a1-10', q: '휴대폰이나 영상으로 쉬는 시간이 길다.', pol: 'risk' },
          { id: 'adult-a1-11', q: '물 마시기·식사·짧은 산책 같은 기본 돌봄을 챙긴다.', pol: 'strength' },
          { id: 'adult-a1-12', q: '두통·소화·어깨 결림 같은 몸의 신호를 무시하고 넘긴다.', pol: 'risk' }
        ],
        extras: []
      },
      {
        key: 2, no: '영역 2', title: '마음의 안전감 · 정서 · 가족/부부 관계',
        intro: '혼자 버티는 느낌, 감정을 꺼내는 일, 배우자·자녀·가족 곁에서의 안전감을 여쭙습니다. 좋지 않은 이야기도 그대로 적어 주시면 상담에 큰 도움이 됩니다. 이 자리는 나를 평가하는 곳이 아닙니다.',
        scaleTitle: '최근 한 달의 나를 떠올리며 표시해 주세요.',
        items: [
          { id: 'adult-a2-1', q: '힘든 일이 생겼을 때 이야기 나눌 사람이 한 명 이상 있다.', pol: 'strength' },
          { id: 'adult-a2-2', q: '속상한 일을 말하지 않고 혼자 삭이는 편이다.', pol: 'risk' },
          { id: 'adult-a2-3', q: '배우자(또는 가족)와 마음을 나누는 대화를 한다.', pol: 'strength' },
          { id: 'adult-a2-4', q: '집 안에서 내 이야기를 들어 주는 사람이 있다고 느낀다.', pol: 'strength' },
          { id: 'adult-a2-5', q: '가족 사이에서 나만 혼자 버티고 있다는 느낌이 든다.', pol: 'risk' },
          { id: 'adult-a2-6', q: '기쁨·서운함·화를 말로 표현한다.', pol: 'strength' },
          { id: 'adult-a2-7', q: '감정이 올라오면 참다가 한 번에 크게 터지는 편이다.', pol: 'risk' },
          { id: 'adult-a2-8', q: '자녀와 대화할 때 조언이나 훈계가 먼저 나온다.', pol: 'risk' },
          { id: 'adult-a2-9', q: '배우자와 역할·돈·육아 이야기로 자주 부딪힌다.', pol: 'risk' },
          { id: 'adult-a2-10', q: '나(또는 가족)를 향한 폭력·위협·모욕이 있다.', pol: 'risk', urgent: true, urgentAt: 3 },
          { id: 'adult-a2-11', q: '스스로를 해치고 싶다는 생각이 든 적이 있다.', pol: 'risk', urgent: true, urgentAt: 3 },
          { id: 'adult-a2-12', q: '술·약·게임 등으로 마음을 달래는 일이 늘었다.', pol: 'risk', urgent: true, urgentAt: 4 },
          { id: 'adult-a2-13', q: '누구와도 이야기하지 않고 하루를 보내는 날이 잦다.', pol: 'risk' },
          { id: 'adult-a2-14', q: '하루 중 누군가에게 고마움을 말하거나 받는 순간이 있다.', pol: 'strength' }
        ],
        extras: []
      },
      {
        key: 3, no: '영역 3', title: '삶의 방향 · 자기효능감 · 회복탄력성',
        intro: '‘나’라는 사람으로서의 자존감과 앞으로의 방향을 여쭙습니다. 목표, 작은 성취, 다시 시작하는 힘을 살펴봅니다.',
        scaleTitle: '최근 한 달의 나를 떠올리며 표시해 주세요.',
        items: [
          { id: 'adult-a3-1', q: '내가 원하는 것이 무엇인지 말할 수 있다.', pol: 'strength' },
          { id: 'adult-a3-2', q: '내가 해 온 일을 스스로 인정하고 뿌듯해한다.', pol: 'strength' },
          { id: 'adult-a3-3', q: '다른 사람과 나를 자주 비교하며 초라해진다.', pol: 'risk' },
          { id: 'adult-a3-4', q: '앞으로 해 보고 싶은 일이나 계획이 있다.', pol: 'strength' },
          { id: 'adult-a3-5', q: '시작하려다 “지금은 아닌 것 같아” 하며 미룬다.', pol: 'risk' },
          { id: 'adult-a3-6', q: '잘 안 되어도 다시 해 볼 마음이 생긴다.', pol: 'strength' },
          { id: 'adult-a3-7', q: '내 의견보다 다른 사람의 눈치를 먼저 살핀다.', pol: 'risk' },
          { id: 'adult-a3-8', q: '하루에 하나라도 내가 해낸 일을 떠올린다.', pol: 'strength' },
          { id: 'adult-a3-9', q: '“이 나이에 무슨” 같은 생각으로 스스로를 막는다.', pol: 'risk' },
          { id: 'adult-a3-10', q: '도움이 필요할 때 누군가에게 요청할 수 있다.', pol: 'strength' },
          { id: 'adult-a3-11', q: '내가 좋아하는 것과 잘하는 것이 무엇인지 알고 있다.', pol: 'strength' }
        ],
        extras: [
          { id: 'adult-a3-x1', kind: 'single', multi: false, q: '지금 가장 마음에 걸리는 곳', opts: ['나의 건강·마음', '자녀와의 관계', '배우자·가족 관계', '일·진로·돈', '잘 모르겠다'], note: '' },
          { id: 'adult-a3-x2', kind: 'multi', multi: true, q: '지금 가장 필요한 도움 (복수 선택)', opts: ['마음 돌봄·휴식', '부부·가족 대화', '자녀와의 관계', '양육 부담 나누기', '일·진로 방향', '자존감·자신감', '기타'], note: '' },
          { id: 'adult-a3-x3', kind: 'long', multi: false, q: '요즘 나를 가장 힘들게 하는 일', opts: [], note: '' },
          { id: 'adult-a3-x4', kind: 'long', multi: false, q: '상담을 통해 바라는 변화', opts: [], note: '나에게, 또는 가정에 어떤 변화가 생기면 좋겠는지 적어 주세요.' }
        ]
      }
    ],
    solutions: {
      '1': {
        calm: {
          summary: '잠과 쉼, 하루의 리듬이 나를 지켜 주고 있습니다. 이 리듬이 있으면 바쁜 날도 무너지지 않습니다.',
          home: ['잠드는 시간과 일어나는 시간을 지금처럼 지켜 주세요. 리듬이 회복의 바탕입니다.', '쉬는 시간에는 다른 일을 겸하지 말고 10분이라도 온전히 쉬어 보세요.', '물 한 잔, 따뜻한 한 끼처럼 기본 돌봄을 의식적으로 챙겨 주세요.'],
          counsel: ['지금의 리듬을 유지하면서 무리하게 더하지 않도록 일정을 함께 정리합니다.', '내가 실제로 감당하고 있는 일의 양을 함께 확인합니다.']
        },
        watch: {
          summary: '피로가 쌓여 쉬어도 개운하지 않은 상태로 보입니다. 몸이 먼저 보내는 신호입니다.',
          home: ['잠들기 한 시간 전에는 휴대폰을 내려놓고 방의 불을 낮춰 주세요.', '하루에 한 번, 10분이라도 아무것도 하지 않는 시간을 정해 두세요.', '오늘 할 일은 세 개만 적고 나머지는 내일로 넘겨 보세요.'],
          counsel: ['피로가 시작된 시점과 수면·식사·일의 양을 함께 짚어 봅니다.', '번아웃이 의심되는 지점을 확인하고 회복 순서를 정합니다.']
        },
        joint: {
          summary: '몸과 마음이 이미 오래 버티고 있습니다. 의지의 문제가 아니라, 쉼이 부족한 상태입니다.',
          home: ['오늘은 할 일을 하나만 남기고 나머지는 미뤄 주세요. 미루는 연습도 필요합니다.', '잠은 어떤 일보다 먼저 두세요. 자는 시간을 30분 앞당기는 것부터 시작해 주세요.', '가족에게 “오늘은 좀 도와줄래”라고 한 번 말해 보세요.'],
          counsel: ['번아웃과 우울감을 함께 살피고, 필요하면 의료기관 진료를 안내합니다.', '가사·돌봄 부담을 가족과 나누는 방법을 구체적으로 정리합니다.']
        }
      },
      '2': {
        calm: {
          summary: '힘들 때 기댈 사람과 대화가 있습니다. 이 온기가 나와 가정의 바탕이 되고 있습니다.',
          home: ['지금처럼 마음을 꺼내는 시간을 지켜 주세요.', '고마운 일은 그날 한 번 말로 표현해 보세요.', '서운한 일은 쌓아 두지 말고 가볍게 꺼내 보세요.'],
          counsel: ['가족 안에서 내가 편하게 말할 수 있는 주제와 시간을 확인합니다.', '역할과 기대가 어떻게 조율되는지 함께 살펴봅니다.']
        },
        watch: {
          summary: '혼자 버티는 느낌과 감정을 삼키는 습관이 함께 보입니다. 지금은 조언보다 내 마음을 먼저 꺼내야 할 때입니다.',
          home: ['서운한 일은 “나는 그때 서운했어”처럼 사실과 감정을 나누어 말해 보세요.', '자녀에게는 조언보다 “그랬구나”를 먼저 말해 보세요.', '하루 10분, 배우자와 안부를 묻는 시간을 정해 두세요.'],
          counsel: ['갈등이 반복되는 지점과 그 앞의 사건을 함께 짚어 봅니다.', '감정을 말로 꺼내는 연습을 상담에서 함께 해 봅니다.']
        },
        joint: {
          summary: '혼자 감당하기 어려운 신호가 여러 개 보입니다. 이 상태는 참는다고 해결되지 않습니다.',
          home: ['폭력이나 위협이 있다면 그날 바로 112·1366으로 도움을 요청해 주세요.', '오늘 하루, 나에게 하는 말을 한 번만 부드럽게 바꿔 보세요.', '혼자 있는 시간이 길다면 하루 한 번 누군가에게 연락해 보세요.'],
          counsel: ['안전을 먼저 확인하고, 필요한 지원 기관을 함께 연결합니다.', '부부 상담·가족 상담으로 이어 갈 수 있는 길을 안내합니다.']
        }
      },
      '3': {
        calm: {
          summary: '내가 원하는 것과 잘하는 것을 알고, 다시 일어서는 힘도 있습니다. 이 힘으로 앞으로의 방향을 그려 갈 수 있습니다.',
          home: ['잘해낸 일을 하루에 하나씩 적어 보세요. 스스로를 인정하는 기록이 됩니다.', '해 보고 싶은 일은 이번 주 안에 끝낼 수 있는 크기로 쪼개 보세요.', '비교가 올라올 때는 “나는 내 속도로 간다”를 한 번 말해 보세요.'],
          counsel: ['해 보고 싶은 일과 현실의 시간을 함께 놓고 우선순위를 정합니다.', '내 강점이 어디에서 쓰일 수 있는지 함께 찾아봅니다.']
        },
        watch: {
          summary: '스스로를 낮추는 말과 미루는 습관이 번갈아 나타납니다. 의지가 약해서가 아니라, 안전한 첫 걸음이 없어서입니다.',
          home: ['시작은 10분으로 정하세요. 10분만 하고 멈춰도 성공입니다.', '눈치를 살피느라 삼킨 말이 있었다면, 그날 한 번은 꺼내 보세요.', '잘한 일을 스스로 칭찬하는 말을 소리 내어 해 보세요.'],
          counsel: ['스스로를 막는 말이 언제 생겼는지 함께 짚어 봅니다.', '작은 성취를 쌓는 계획을 함께 세웁니다.']
        },
        joint: {
          summary: '지금은 새로운 방향을 세우기보다 나를 다시 세우는 시간이 먼저 필요합니다.',
          home: ['오늘 할 수 있는 아주 작은 일 하나를 정하고, 해낸 뒤 스스로를 칭찬해 주세요.', '도움을 청하는 것은 실패가 아닙니다. 한 사람에게 오늘 한 번 말해 보세요.', '하루 중 나를 위한 10분을 먼저 달력에 적어 두세요.'],
          counsel: ['자존감이 무너진 지점과 오래된 경험을 함께 살펴봅니다.', '회복을 먼저 두고, 일과 관계의 계획은 그다음에 세웁니다.']
        }
      }
    }
  };
  /* 성인·부모는 ‘집중·에너지’ 지수를 영역 1의 문항으로 셉니다(지정하면 그 문항을 사용). */
  INDEX_SETS.adult = {
    stability: ['adult-a2-1', 'adult-a2-3', 'adult-a2-4', 'adult-a2-6', 'adult-a1-1', 'adult-a1-3', 'adult-a1-5'],
    anxiety: ['adult-a2-2', 'adult-a2-5', 'adult-a2-7', 'adult-a2-10', 'adult-a2-11', 'adult-a2-12', 'adult-a2-13', 'adult-a1-2', 'adult-a1-6'],
    confidence: ['adult-a3-2', 'adult-a3-3', 'adult-a3-5', 'adult-a3-6', 'adult-a3-7', 'adult-a3-9', 'adult-a3-10'],
    focus: ['adult-a1-8', 'adult-a1-2', 'adult-a1-4', 'adult-a1-6', 'adult-a1-7', 'adult-a1-9', 'adult-a1-10', 'adult-a1-12']
  };

  /* ═══════════════════════════════════════════════════════
     성인 유형 — 기혼·부모 / 미혼 성인 / 청년 (2026-12-03)
     -------------------------------------------------------
     `성인·부모` 탭 안에서 유형을 고르면 문항·조언·편지 문구가 바뀝니다.
     · 기혼·부모 : 지금까지의 성인·부모 자료를 그대로 씁니다(base).
     · 미혼 성인 / 청년 : assets/survey-adult-types-*.js 의 자료로 갈아 끼웁니다.
     · 고른 유형은 이 브라우저(localStorage)에 남겨, 1차에서 고른 유형이
       2차 심층(?stage=2)에서도 그대로 이어집니다. 주소의 ?type= 으로도 지정됩니다.
     ======================================================= */
  var ADULT_TYPES = (window.CJ_ADULT_TYPES && window.CJ_ADULT_TYPES.types) || null;
  var ADULT_TYPE_KEY = 'cjAdultTypeV1';
  var ADULT_BASE = null;

  function adultTypesOn() {
    return !!(ADULT_TYPES && ADULT_TYPES.married && ADULT_TYPES.single && ADULT_TYPES.youth);
  }
  function adultTypeOf(k) { return (ADULT_TYPES && ADULT_TYPES[k]) || null; }
  function currentAdultType() {
    return adultTypeOf(state.adultType) || adultTypeOf('married') || null;
  }
  function adultTypeList() {
    var order = (window.CJ_ADULT_TYPES && window.CJ_ADULT_TYPES.order) || ['married', 'single', 'youth'];
    return order.map(adultTypeOf).filter(Boolean);
  }
  function adultMailLabel() {
    var t = currentAdultType();
    return (t && t.mail) || '성인(기혼·부모)';
  }
  function adultTypeChip() {
    var t = currentAdultType();
    return (t && t.chip) || '기혼 · 부모';
  }
  function adultLine1() {
    var t = currentAdultType();
    return (t && t.line1) || '성인·부모님을 위한 설문입니다. 자녀 이야기도, 나의 이야기도 지금 마음에 있는 그대로 답해 주시면 됩니다.';
  }

  /* 기혼·부모(기존 자료)로 되돌릴 수 있도록 처음 상태를 담아 둡니다. */
  function adultBaseSnapshot() {
    var L = DATA.levels.adult;
    if (!L) return null;
    return {
      areas: L.areas, solutions: L.solutions, lead: L.lead,
      name: L.name, badge: L.badge, deep: L.deep || null, indexes: INDEX_SETS.adult
    };
  }

  function applyAdultType(key, opts) {
    if (!adultTypesOn()) return;
    var L = DATA.levels.adult;
    if (!L || !ADULT_BASE) return;
    var t = adultTypeOf(key) || adultTypeOf('married');
    var stage = STAGE2 ? 'stage2' : 'stage1';
    state.adultType = t.key;
    try { localStorage.setItem(ADULT_TYPE_KEY, t.key); } catch (e) { /* 저장할 수 없으면 이번 화면에서만 */ }

    if (t.key === 'married' || !t[stage]) {
      L.areas = ADULT_BASE.areas;
      L.solutions = ADULT_BASE.solutions;
      L.lead = ADULT_BASE.lead;
      L.name = ADULT_BASE.name;
      L.badge = ADULT_BASE.badge;
      if (STAGE2) L.deep = ADULT_BASE.deep;
      INDEX_SETS.adult = ADULT_BASE.indexes;
    } else {
      var D = t[stage];
      L.areas = D.areas;
      L.solutions = D.solutions;
      L.lead = D.lead || t.line1 || ADULT_BASE.lead;
      L.name = t.name || '성인·부모';
      L.badge = t.badge || ADULT_BASE.badge;
      if (STAGE2) L.deep = D;
      INDEX_SETS.adult = (t.indexes && t.indexes[STAGE2 ? '2' : '1']) || ADULT_BASE.indexes;
    }
    L._map = null;   /* 문항 id → 문항 캐시를 비웁니다 */

    if (opts && opts.reset) {
      var slot = state.data.adult;
      if (slot) {
        slot.answers = {};
        slot.extras = {};
        /* 유형을 바꾸면 그 유형에 없는 ‘관심 주제’ 선택은 지웁니다. */
        var fld = slot.fields;
        if (fld && fld.interest && t.interests && !t.interests.some(function (o) { return o[0] === fld.interest; })) fld.interest = '';
      }
    }
  }

  function initAdultTypes() {
    if (!adultTypesOn()) return;
    ADULT_BASE = adultBaseSnapshot();
    var k = '';
    try { k = new URLSearchParams(location.search).get('type') || ''; } catch (e) { k = ''; }
    if (!adultTypeOf(k)) {
      try { k = localStorage.getItem(ADULT_TYPE_KEY) || ''; } catch (e2) { k = ''; }
    }
    applyAdultType(adultTypeOf(k) ? k : 'married');
  }

  /* 유형 선택 카드 — `성인·부모` 탭에서 문항 바로 위에 놓입니다. */
  function adultTypeSection() {
    var card = el('section', 'sv-card sv-card--adult-types');
    card.id = 'sv-adult-types';
    var head = el('div', 'sv-card-head');
    head.appendChild(el('span', 'sv-card-no', '성인 유형'));
    head.appendChild(el('h2', 'sv-h2', '어느 자리의 이야기를 나눌까요?'));
    card.appendChild(head);
    card.appendChild(el('p', 'sv-sec-intro', '지금의 나와 가까운 쪽을 골라 주세요. 문항과 결과지의 조언이 그 자리에 맞게 바뀝니다.'));
    var box = el('div', 'sv-type-chips');
    box.setAttribute('role', 'radiogroup');
    box.setAttribute('aria-label', '성인 유형 선택');
    adultTypeList().forEach(function (t) {
      var b = el('button', 'sv-type-chip', t.chip);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('data-adult-type', t.key);
      b.setAttribute('aria-checked', t.key === state.adultType ? 'true' : 'false');
      b.addEventListener('click', function () { pickAdultType(t.key); });
      box.appendChild(b);
    });
    card.appendChild(box);
    var cur = currentAdultType();
    card.appendChild(el('p', 'sv-type-desc', (cur && cur.desc) || ''));
    if (cur && cur.line1) card.appendChild(el('p', 'sv-type-note', cur.line1));
    return card;
  }

  function pickAdultType(key) {
    if (!adultTypesOn() || key === state.adultType) return;
    applyAdultType(key, { reset: true });
    renderForm();
    var res = $('#sv-result');
    if (res) { res.hidden = true; res.innerHTML = ''; }
    $('#sv-form').hidden = false;
    var card = document.getElementById('sv-adult-types');
    if (card && card.scrollIntoView) {
      try { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { card.scrollIntoView(); }
    }
  }

  var state = { level: 'elem', data: {}, reservation: null, bundle: null, payload: null, mailStatus: null, method: '', round: 1, used: 0, cap: LIMIT, profile: null, prevRound: null, roundKey: '', extraPayload: null, adultType: 'married' }; 
  DATA.order.forEach(function (k) { state.data[k] = { answers: {}, extras: {}, fields: {} }; });

  /* ── 2차 심화 모드 (2026-11-30) ────────────────────────
     survey.html?stage=2&code=CMJ2026… 로 들어오면 assets/survey-deep.js 의
     심화 영역 4개(가정·정서·관계·자기효능감)로 문항을 바꿔 끼웁니다.
     1차(사전 기초 설문)의 문항·결과지·회차 기록은 그대로 둡니다. */
  var DEEP = (window.CJ_DEEP && window.CJ_DEEP.levels) || null;
  var STAGE = (function () {
    try { return String(new URLSearchParams(location.search).get('stage') || '') === '2' ? 2 : 1; }
    catch (e) { return 1; }
  })();
  var STAGE2 = STAGE === 2 && !!DEEP && !!DEEP.elem;
  if (STAGE2) {
    DATA.order.forEach(function (k) {
      var D = DEEP[k];
      if (!D) return;
      DATA.levels[k].areas = D.areas;
      DATA.levels[k].solutions = D.solutions;
      DATA.levels[k].lead = D.lead;
      DATA.levels[k].deep = D;
    });
  }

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

  /* ── 지수 계산 ───────────────────────────────────────── */
  function itemMapOf(L) {
    if (L._map) return L._map;
    var m = {};
    L.areas.forEach(function (a) { a.items.forEach(function (it) { m[it.id] = it; }); });
    L._map = m;
    return m;
  }

  /* 위험 쪽으로 계산한 0~100 점수. 강점 문항은 뒤집어 셉니다. */
  function indexScore(items, answers) {
    var sum = 0, n = 0;
    items.forEach(function (it) {
      var v = answers[it.id];
      if (!v) return;
      n++;
      sum += (it.pol === 'strength' ? (6 - v) : v);
    });
    if (!n) return null;
    return Math.round((sum / n - 1) / 4 * 100);
  }

  /* 불안 = 높을수록 불안, 안정·자신감 = 높을수록 좋음, 학습집중 = 높을수록 집중이 잘 됨. */
  function computeIndexes(levelKey, answers) {
    var L = DATA.levels[levelKey];
    var map = itemMapOf(L);
    var set = INDEX_SETS[levelKey] || INDEX_SETS.elem;
    function pick(ids) { return ids.map(function (id) { return map[id]; }).filter(Boolean); }

    var anxiety = indexScore(pick(set.anxiety), answers);
    var stabRisk = indexScore(pick(set.stability), answers);
    var stability = stabRisk === null ? null : 100 - stabRisk;

    var focusItems = [];
    if (set.focus) {
      /* 성인·부모처럼 집중·에너지를 따로 정의한 대상은 지정 문항으로 셉니다. */
      focusItems = pick(set.focus);
    } else {
      L.areas.forEach(function (a) {
        if (a.key === 2 || a.key === 4) focusItems = focusItems.concat(a.items);
      });
    }
    var focusRisk = indexScore(focusItems, answers);
    var focus = focusRisk === null ? null : 100 - focusRisk;

    /* 자신감 = 실수·실패를 받아들이고 다시 일어서는 힘. 위험 쪽 점수를 뒤집습니다. */
    var confRisk = indexScore(pick(set.confidence), answers);
    var confidence = confRisk === null ? null : 100 - confRisk;

    return { anxiety: anxiety, stability: stability, focus: focus, confidence: confidence };
  }

  /* ── 회차 저장소 (localStorage) ──────────────────────── */
  function roundStore() {
    try {
      var raw = localStorage.getItem(ROUND_KEY);
      if (!raw) return { profiles: {} };
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object' || !o.profiles) return { profiles: {} };
      return o;
    } catch (e) { return { profiles: {} }; }
  }
  function saveRoundStore(o) {
    try { localStorage.setItem(ROUND_KEY, JSON.stringify(o)); } catch (e) { /* 저장할 수 없으면 회차 없이 진행 */ }
  }
  function keyOfName(s) { return String(s || '').replace(/\s+/g, '').toLowerCase(); }
  function keyOfPhone(s) { return String(s || '').replace(/[^0-9]/g, ''); }

  function identityOf() {
    var f = store().fields;
    return { name: (f.name || f.guardian || '').trim(), phone: (f.phone || '').trim() };
  }

  function isUnlimitedTester(id) {
    var nk = keyOfName(id && id.name);
    var pk = keyOfPhone(id && id.phone);
    if (nk === '최금란' || nk.indexOf('테스트') !== -1 || pk === '01022555841') return true;
    try {
      if (localStorage.getItem('cjAdminUnlockedV1') === '1') return true;
      if (sessionStorage.getItem('cjIssueUnlockedV1') === '1') return true;
    } catch (e) { /* 무시 */ }
    return false;
  }

  /* ── 추가 신청으로 늘어난 회차 (2026-12-03) ─────────────
     프로필의 extra 에 신청자가 직접 늘린 회차가 쌓입니다. 최종 한도 = 기본 2 + extra. */
  function extraOfProfile(p) {
    var n = p ? parseInt(p.extra, 10) : 0;
    return (isFinite(n) && n > 0) ? n : 0;
  }
  function profileExtra() { return extraOfProfile(state.profile); }
  function maxRounds() { return LIMIT + profileExtra(); }

  function lookupProfile(id) {
    var st = roundStore();
    var keys = Object.keys(st.profiles);
    var pk = keyOfPhone(id.phone);
    if (pk) {
      for (var i = 0; i < keys.length; i++) {
        var p = st.profiles[keys[i]];
        if (p && p.phone && keyOfPhone(p.phone) === pk) return { key: keys[i], profile: p };
      }
    }
    var nk = keyOfName(id.name);
    if (nk && st.profiles[nk]) return { key: nk, profile: st.profiles[nk] };
    return null;
  }

  function profileRounds() {
    return (state.profile && state.profile.rounds) ? state.profile.rounds : [];
  }

  /* 지금 입력된 이름·연락처로 회차를 다시 셉니다. */
  function syncRound() {
    var id = identityOf();
    var hit = lookupProfile(id);
    state.roundKey = hit ? hit.key : keyOfName(id.name);
    state.profile = hit ? hit.profile : null;
    var rounds = profileRounds();
    state.prevRound = rounds.length ? rounds[rounds.length - 1] : null;
    state.used = rounds.length;
    state.round = rounds.length + 1;
    state.cap = maxRounds();
    return state.round;
  }

  function recordRound(b) {
    if (!state.roundKey) return;
    var id = identityOf();
    var st = roundStore();
    var p = st.profiles[state.roundKey] || { name: id.name, phone: id.phone, rounds: [] };
    if (id.name) p.name = id.name;
    if (id.phone) p.phone = id.phone;
    if (!p.rounds) p.rounds = [];
    p.rounds.push({
      at: b.at, date: b.date, level: b.L.key, ref: b.ref,
      method: b.f.method || '',
      anxiety: b.indexes.anxiety, stability: b.indexes.stability, focus: b.indexes.focus,
      confidence: b.indexes.confidence
    });
    /* 기본 2회 + 추가 신청 회차까지는 지난 기록을 그대로 남겨 두고,
       한도를 넘는 옛 기록만 정리합니다(2회차 비교가 늘 직전 회차와 이어지도록). */
    var cap = LIMIT + extraOfProfile(p);
    if (p.rounds.length > cap) p.rounds = p.rounds.slice(-cap);
    st.profiles[state.roundKey] = p;
    saveRoundStore(st);
  }

  function paintRoundStatus() {
    var n = $('#sv-round-status');
    if (!n) return;
    var extra = profileExtra();
    var cap = LIMIT + extra;
    if (isUnlimitedTester(identityOf())) {
      n.className = 'sv-round-status';
      n.textContent = '테스트·운영자 모드 — 회차 제한 없이 계속 확인하실 수 있습니다 (' + (state.used + 1) + '회차)';
      return;
    }
    if (state.used >= cap) {
      n.className = 'sv-round-status is-full';
      n.textContent = extra > 0
        ? '추가 신청 ' + (state.used + 1) + '회차 / 총 ' + cap + '회 — 이번 한도까지 모두 사용하셨습니다'
        : '이 이름으로는 온라인 편지글 기본 2회를 모두 받으셨습니다';
      return;
    }
    if (extra > 0) {
      n.className = 'sv-round-status';
      n.textContent = '추가 신청 ' + (state.used + 1) + '회차 / 총 ' + cap + '회 — 기본 2회 + 추가 ' + extra + '회';
    } else {
      n.className = 'sv-round-status';
      n.textContent = (state.used + 1) + '회차로 기록됩니다';
    }
  }

  /* 한도 안내 문구 — 기본 2회 / 추가 신청 뒤에는 총 회차를 함께 알려 줍니다. */
  function limitBodyHtml(adult) {
    var extra = profileExtra();
    var cap = LIMIT + extra;
    var whose = adult ? '나의 지금' : '아이의 지금';
    var base = '온라인 편지글은 기본 2회까지 제공되며, 3회차부터는 2회 신청 제한이 적용됩니다. ';
    if (extra > 0) {
      return base + '지금까지 추가 신청으로 ' + extra + '회를 더 받으셔서 총 ' + cap + '회까지 보실 수 있었고, 이번에 모두 사용하셨습니다. '
        + whose + '을 한 번 더 이어서 살펴보고 싶으시면 아래 <strong>[편지글 2회 추가 신청하기]</strong>를 눌러 주세요. 2회를 더 보내 드리고, 협회에서도 신청하신 상황을 함께 살펴봅니다.';
    }
    return base + '2회의 기록은 그대로 남아 있으니, ' + whose + '을 조금 더 이어서 살펴보고 싶으시면 아래 <strong>[편지글 2회 추가 신청하기]</strong>를 눌러 주세요. '
      + '추가 신청하시면 2회를 더 보내 드리고, 협회에서 그 사이의 상황을 함께 보며 관심과 완급을 조절해 드립니다. 2회를 다 받으신 뒤에는 직접 만나 함께 들여다보는 대면상담으로 이어 가실 수 있습니다.';
  }

  function showLimit() {
    var form = $('#sv-form');
    if (form) form.hidden = true;
    var res = $('#sv-result');
    if (res) { res.hidden = true; res.innerHTML = ''; }
    var box = $('#sv-limit');
    if (!box) return;
    var extra = profileExtra();
    var cap = LIMIT + extra;
    var id = identityOf();
    var title = $('#sv-limit-title');
    if (title) {
      title.textContent = extra > 0
        ? '온라인 편지글 ' + cap + '회를 모두 받으셨습니다.'
        : '온라인 편지글 기본 2회를 모두 받으셨습니다.';
    }
    var who = $('#sv-limit-who');
    if (who) {
      who.textContent = (id.name ? '‘' + id.name + '’ 이름으로 ' : '이 이름으로 ') +
        '온라인 편지글 ' + cap + '회를 이미 받으셨습니다' +
        (extra > 0 ? ' (기본 2회 + 추가 ' + extra + '회)' : '') + '.';
    }
    var body = $('#sv-limit-body');
    if (body) body.innerHTML = limitBodyHtml(level().key === 'adult');

    /* 추가 신청 버튼은 매번 새 신청을 받을 수 있도록 눌린 상태를 되돌립니다. */
    var btn = $('#sv-extra-btn');
    if (btn) {
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
      btn.innerHTML = '편지글 ' + EXTRA_STEP + '회 추가 신청하기 <span aria-hidden="true">+' + EXTRA_STEP + '회</span>';
    }
    box.hidden = false;
    try { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { box.scrollIntoView(); }
  }

  /* ── 편지글 2회 추가 신청 (2026-12-03) ─────────────────
     기본 2회를 다 쓴 신청자가 스스로 2회를 더 받아 이어 갈 수 있게 합니다.
     ① 협회 메일로 추가 신청 사실을 보내고(지역본부에서 왔으면 본부장 메일 참조)
     ② 이 브라우저의 회차 한도를 +2 늘린 뒤 바로 설문 화면으로 돌려보냅니다.
     알림 전송이 실패해도 추가 2회는 열어 두고, 다시 보내기 버튼을 보여 줍니다. */
  function grantExtraRounds() {
    syncRound();
    var id = identityOf();
    var st = roundStore();
    var key = state.roundKey || keyOfName(id.name);
    if (!key) return null;
    var p = st.profiles[key];
    if (!p) p = { name: id.name, phone: id.phone, rounds: [] };
    if (id.name) p.name = id.name;
    if (id.phone) p.phone = id.phone;
    if (!p.rounds) p.rounds = [];
    p.extra = extraOfProfile(p) + EXTRA_STEP;
    if (!p.extraLog) p.extraLog = [];
    p.extraLog.push({
      at: stampNow(), used: p.rounds.length, add: EXTRA_STEP,
      cap: LIMIT + p.extra, level: level().key
    });
    st.profiles[key] = p;
    saveRoundStore(st);
    syncRound();
    paintRoundStatus();
    return { key: key, used: state.used, extra: extraOfProfile(p), cap: LIMIT + extraOfProfile(p) };
  }

  function extraPayloadFor(g) {
    var id = identityOf();
    var L = level();
    var f = store().fields;
    var rounds = profileRounds();
    var seen = rounds.map(function (r, i) { return (i + 1) + '회차 ' + (r.date || '') + (r.level ? ' · ' + (DATA.levels[r.level] ? DATA.levels[r.level].name : r.level) : ''); });
    var fields = {
      _subject: '[편지글 2회 추가 신청] ' + (id.name || f.guardian || '이름 미입력') + ' (' + L.name + ')',
      _template: 'table',
      _captcha: 'false',
      '신청종류': '온라인 편지글 2회 추가 신청',
      '신청자': (f.guardian || id.name || '-') + (f.relation ? ' (' + f.relation + ')' : ''),
      '연락처': (f.phone || id.phone || '-'),
      '구분': L.name,
      '지역본부': BRANCH
        ? BRANCH.name + (BRANCH.org ? ' (' + BRANCH.org + ')' : '') + (BRANCH.head ? ' · ' + BRANCH.head + ' 본부장' : '')
        : '협회 본점 (지역본부 없음)',
      '기존 회차': g.used + '회 사용 / 기존 한도 ' + (g.cap - EXTRA_STEP) + '회',
      '지난 회차 기록': seen.length ? seen.join(' / ') : '(기록 없음)',
      '추가 신청': EXTRA_STEP + '회 (총 ' + g.cap + '회로 확장)',
      '신청 시각': stampNow(),
      '접수경로': location.href
    };
    if (BRANCH_CC) {
      fields['참조수신'] = (BRANCH ? BRANCH.name + ' ' : '') + BRANCH_CC;
      fields._cc = BRANCH_CC;
    }
    return fields;
  }

  function sendExtraMail(payload, g) {
    var banner = $('#sv-extra-banner');
    if (banner) {
      banner.hidden = false;
      banner.className = 'sv-extra-banner';
      banner.innerHTML = '<strong>편지글 ' + EXTRA_STEP + '회 추가 신청이 접수되었습니다.</strong><br>이제 총 ' + g.cap +
        '회까지 받아 보실 수 있습니다. ' + (g.used + 1) + '회차부터 이어서 답해 주세요. 협회로 추가 신청 알림을 보내고 있습니다…';
    }
    postToBackend(payload).then(function () {
      if (!banner) return;
      banner.className = 'sv-extra-banner';
      banner.innerHTML = '<strong>편지글 ' + EXTRA_STEP + '회 추가 신청이 접수되었습니다.</strong><br>이제 총 ' + g.cap +
        '회까지 받아 보실 수 있습니다. ' + (g.used + 1) + '회차부터 이어서 답해 주세요. 협회에서도 신청하신 상황을 함께 살펴보겠습니다.';
    }, function () {
      if (!banner) return;
      banner.className = 'sv-extra-banner is-error';
      banner.innerHTML = '<strong>추가 ' + EXTRA_STEP + '회는 바로 열어 두었습니다.</strong> 다만 추가 신청 알림을 협회로 보내지 못했습니다. ' +
        '<button type="button" class="sv-extra-retry" data-extra-retry>알림 다시 보내기</button> 또는 협회(' + PHONE + ')로 알려 주세요.';
    });
  }

  function requestExtraRounds() {
    var btn = $('#sv-extra-btn');
    if (btn && btn.disabled) return;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    var g = grantExtraRounds();
    if (!g) { if (btn) btn.disabled = false; return; }
    var payload = extraPayloadFor(g);
    state.extraPayload = payload;

    /* 바로 설문 화면으로 돌아가 3회차를 이어서 쓸 수 있게 합니다. */
    var box = $('#sv-limit');
    if (box) box.hidden = true;
    var form = $('#sv-form');
    if (form) form.hidden = false;
    var res = $('#sv-result');
    if (res) { res.hidden = true; res.innerHTML = ''; }
    paintRoundStatus();
    updateProgress();
    sendExtraMail(payload, g);
    try { (form || box).scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { (form || box).scrollIntoView(); }
  }

  /* ── 탭 ─────────────────────────────────────────────── */
  function selectTab(levelKey, opts) {
    state.level = levelKey;
    $$('.sv-tab').forEach(function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-level') === levelKey));
    });
    renderForm();
    var res = $('#sv-result');
    if (opts && opts.keepResult && res && !res.hidden) {
      if (state.bundle) renderReport(state.bundle);
    } else {
      if (res) { res.hidden = true; res.innerHTML = ''; }
      $('#sv-form').hidden = false;
      updateProgress();
    }
  }

  /* ── 탭에 따라 대문 문구·안내·회차 한도를 성인 기준으로 바꿉니다 ──
     아이 대상 설문의 원래 문구는 data 속성에 한 번만 담아 두고 되살립니다. */
  var ADULT_NOTICE_HTML = '<p><strong>이 설문은 정식 심리검사가 아닙니다.</strong> 병원의 정신건강 검사와 달리 상담을 준비하는 <em>기초 현황 체크리스트</em>이며, 진단·판정·등급을 내리지 않습니다.</p>';
  function paintLevelHero(L) {
    var adult = !!L && L.key === 'adult';
    if (!STAGE2) {
      var title = $('.sv-title');
      if (title) {
        if (!title.dataset.defaultHtml) title.dataset.defaultHtml = title.innerHTML;
        title.innerHTML = adult
          ? '나의 지금을 함께 돌아보는<br>첫 번째 질문'
          : title.dataset.defaultHtml;
      }
      var notice = $('#sv-notice');
      if (notice) {
        if (!notice.dataset.defaultHtml) notice.dataset.defaultHtml = notice.innerHTML;
        notice.innerHTML = adult ? ADULT_NOTICE_HTML : notice.dataset.defaultHtml;
      }
    }
    var footSmall = $('#sv-footer-small');
    if (footSmall) {
      footSmall.textContent = adult
        ? '이 설문의 결과는 나와 가정을 돌아보기 위한 참고 자료이며, 의학적 진단이 아닙니다. 급박한 위기 상황에서는 109(자살예방상담) · 1577-0199(정신건강상담) · 112로 연락해 주세요.'
        : '이 설문의 결과는 교육·가정 내 안내를 위한 참고 자료이며, 의학적 진단이 아닙니다. 급박한 위기 상황에서는 109(자살예방상담) · 1388(청소년상담) · 112로 연락해 주세요.';
    }
    var limitBody = $('#sv-limit-body');
    if (limitBody) limitBody.innerHTML = limitBodyHtml(adult);
  }

  /* ── 폼 렌더 ─────────────────────────────────────────── */
  function renderForm() {
    var L = level();
    var host = $('#sv-sections');
    host.innerHTML = '';
    $('#sv-level-lead').textContent = L.lead;
    paintLevelHero(L);

    if (L.key === 'adult') host.appendChild(adultTypeSection());
    host.appendChild(basicSection(L));
    L.areas.forEach(function (area) { host.appendChild(areaSection(area)); });
    host.addEventListener('input', clearWarned);
    host.addEventListener('change', clearWarned);
    restoreFields();
    updateProgress();
    syncRound();
    paintRoundStatus();
    ['#f-name', '#f-guardian', '#f-phone'].forEach(function (sel) {
      var n = $(sel);
      if (!n) return;
      n.addEventListener('change', function () {
        collectFields();
        syncRound();
        paintRoundStatus();
      });
    });
    var emailInput = $('#f-email');
    if (emailInput) emailInput.addEventListener('input', clearWarned);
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
    var r = state.reservation;
    var card = el('section', 'sv-card sv-card--basic');
    var head = el('div', 'sv-card-head');
    head.appendChild(el('span', 'sv-card-no', '기본 정보'));
    head.appendChild(el('h2', 'sv-h2', !r ? '기본 정보'
      : (r.mode === 'letter' || r.mode === 'deep' || !r.date) ? '1차 서면 만남 신청 정보' : '예약하신 상담 정보'));
    card.appendChild(head);

    /* 예약 연동 모드 — #sos에서 이미 받은 일시·성함·연락처·구분을 그대로 보여 주고,
       희망 상담 방식(대면상담 / 설문만 참여 · 결과지 받아보기)만 고르게 합니다. */
    if (r) {
      var letterMode = (r.mode === 'letter' || r.mode === 'deep' || !r.date);
      card.appendChild(el('p', 'sv-sec-intro', letterMode
        ? '1차 서면 만남(편지형 결과지)으로 남겨 주신 정보입니다. 상담 방식만 골라 주세요.'
        : '홈페이지에서 고르신 상담 일시와 신청 정보입니다. 상담 방식만 골라 주세요.'));
      var list = el('dl', 'sv-summary-list');
      var rows = [];
      if (!letterMode) rows.push(['예약 희망 일시', ((r.dateLabel || r.date || '') + (r.time ? ' ' + r.time : '')) || '-']);
      rows.push(['신청자', r.name || '-']);
      rows.push(['연락처', r.phone || '-']);
      if (r.email) rows.push(['이메일', r.email]);
      rows.push(['구분', r.category || L.name]);
      rows.forEach(function (row) {
        var div = el('div', 'sv-summary-row');
        div.appendChild(el('dt', null, row[0]));
        div.appendChild(el('dd', null, row[1]));
        list.appendChild(div);
      });
      card.appendChild(list);
      if (r.category === '부모·가족·성인') {
        card.appendChild(el('p', 'sv-sec-intro', adultLine1()));
      }

      if (!STAGE2) {
        var bNotice = el('p', 'sv-name-notice');
        bNotice.innerHTML = '<strong>회차 확인을 위해 가급적 실명으로 입력해 주세요.</strong>' +
          '<span>예약하실 때 적으신 성함으로 회차를 기록합니다. 편지글은 기본 2회까지이고, 다 받으신 뒤 [편지글 2회 추가 신청하기]로 2회를 더 받으실 수 있습니다.</span>';
        card.appendChild(bNotice);
        var bRound = el('p', 'sv-round-status');
        bRound.id = 'sv-round-status';
        card.appendChild(bRound);
      }

      if (L.key === 'adult') card.appendChild(interestField());
      card.appendChild(methodField(true, letterMode ? 'letter' : 'booking'));
      return card;
    }

    /* 인증 코드로 들어오신 분은 이 설문이 협회로 접수됩니다. */
    card.appendChild(el('p', 'sv-sec-intro', L.key === 'adult'
      ? '성함과 관심 주제만 적으시면 됩니다.'
      : '이름과 학년만 적으시면 됩니다.'));
    var name = input('f-name', L.key === 'adult' ? '예: 김○○ (또는 별명)' : '예: 김○○');
    card.appendChild(fieldWrap(L.key === 'adult' ? '성함(또는 별명)' : '학생 이름', true, name,
      '실명을 밝히기 어려우시면 별명이나 ○○으로 적으셔도 됩니다.'));
    var nameNotice = el('p', 'sv-name-notice');
    nameNotice.innerHTML = STAGE2
      ? '<strong>1차에서 적으신 것과 같은 이름으로 적어 주세요.</strong>' +
        '<span>입력하신 이름으로 1차 편지와 2차 편지를 이어서 봅니다.</span>'
      : '<strong>회차 확인을 위해 가급적 실명으로 입력해 주세요.</strong>' +
        '<span>입력하신 이름으로 회차를 기록합니다. 편지글은 기본 2회까지이고, 다 받으신 뒤 [편지글 2회 추가 신청하기]로 2회를 더 받으실 수 있습니다.</span>';
    card.appendChild(nameNotice);
    /* 2차 심층은 1차 회차 기록과 별개라 ‘1회차로 기록됩니다’ 배지를 두지 않습니다. */
    if (!STAGE2) {
      var roundStatus = el('p', 'sv-round-status');
      roundStatus.id = 'sv-round-status';
      card.appendChild(roundStatus);
    }

    if (STAGE2) {
      /* 2차 심화는 결과지를 협회로 접수하므로 연락처를 함께 받습니다.
         성인·부모는 위의 ‘성함’ 한 칸으로 접수되므로 신청자 칸을 따로 두지 않습니다. */
      if (L.key !== 'adult') {
        var gInput = input('f-guardian', '예: 홍길동');
        card.appendChild(fieldWrap('신청자(보호자) 성함', true, gInput));
      }
      var pInput = input('f-phone', '010-0000-0000', 'tel');
      card.appendChild(fieldWrap('연락처', true, pInput, '결과지와 상담 안내에만 쓰입니다.'));
    }

    if (L.key === 'adult') {
      card.appendChild(interestField());
    } else {
      var grade = el('select', 'sv-select');
      grade.id = 'f-grade';
      var opt0 = el('option', null, '학년 선택 안 함');
      opt0.value = '';
      grade.appendChild(opt0);
      L.grades.forEach(function (g) {
        var o = el('option', null, g);
        o.value = g;
        grade.appendChild(o);
      });
      card.appendChild(fieldWrap('학년 (선택)', false, grade));
    }
    card.appendChild(methodField(false, 'self'));
    return card;
  }

  /* 관심 주제 (성인·부모) — 상담에서 먼저 나누고 싶은 주제. 고르지 않아도 됩니다. */
  function interestField() {
    var wrap = el('div', 'sv-field');
    var lab = el('label', null, '관심 주제 (선택)');
    lab.setAttribute('for', 'f-interest');
    wrap.appendChild(lab);
    var sel = el('select', 'sv-select');
    sel.id = 'f-interest';
    var cur = currentAdultType();
    var list = [['', '선택 안 함']].concat((cur && cur.interests) || [['부모·양육', '부모·양육'], ['부부·가족', '부부·가족'], ['나의 진로·마음 돌봄', '나의 진로·마음 돌봄']]);
    list.forEach(function (o) {
      var opt = el('option', null, o[1]);
      opt.value = o[0];
      sel.appendChild(opt);
    });
    wrap.appendChild(sel);
    wrap.appendChild(el('span', 'sv-help', '상담에서 먼저 나누고 싶은 주제입니다. 고르지 않으셔도 됩니다.'));
    return wrap;
  }

  /* 희망 상담 방식 — 두 길을 설명과 함께 카드로 나란히 보여 줍니다.
     · 대면상담            : 예약한 일시에 직접 만나 이야기 나누기
     · 설문만 참여 · 결과지 : 아직 방문이 망설여질 때 결과지부터 받아 보기 */
  var METHOD_OPTIONS = [
    {
      value: '대면상담',
      title: '대면상담',
      desc: '직접 만나 이야기를 나누며 맞춤 상담으로 이어집니다.'
    },
    {
      value: '설문만 참여 · 결과지 받아보기',
      title: '설문만 참여 · 결과지 받아보기',
      desc: '아직 방문이 망설여지신다면, 온라인으로 먼저 결과지와 기본 솔루션을 받아 보세요. 나중에 마음이 열릴 때 이 결과지를 가지고 대면상담으로 이어가실 수 있습니다.'
    }
  ];

  function methodField(required, mode) {
    var wrap = el('div', 'sv-field sv-field--method');
    var lab = el('span', 'sv-label', '희망 상담 방식');
    if (required) lab.appendChild(el('em', 'sv-req', ' *'));
    wrap.appendChild(lab);
    wrap.appendChild(el('p', 'sv-method-hint', mode === 'letter'
      ? '1차 서면 만남은 편지형 결과지로 먼저 만나는 방식입니다. 지금은 ‘설문만 참여’ 그대로 두시면 되고, 편지를 읽으신 뒤 2차에서 대면상담을 고르실 수 있습니다.'
      : mode === 'booking'
      ? '예약하신 일시로 직접 만나기를 바라시면 ‘대면상담’ 그대로 두시고, 지금은 결과지부터 받아 보시려면 ‘설문만 참여’를 골라 주세요.'
      : BRANCH
        ? '온라인으로 편지형 결과지를 먼저 받아 보시는 가벼운 시작입니다. 대면상담은 원하는 기관이나 본부와 연계할 때 선택하시면 됩니다. (선택)'
        : '지금은 결과지만 받아 보시고 싶으시면 ‘설문만 참여’를, 바로 만나 이야기하고 싶으시면 ‘대면상담’을 골라 주세요. (선택)'));

    var box = el('div', 'sv-method');
    box.id = 'f-method';
    box.setAttribute('role', 'radiogroup');
    box.setAttribute('aria-label', '희망 상담 방식');
    /* 지역본부 화면에서는 온라인 결과지를 첫 자리에 두고, 대면상담은 뒤에 선택으로 둡니다. */
    var options = BRANCH ? [METHOD_OPTIONS[1], METHOD_OPTIONS[0]] : METHOD_OPTIONS;
    options.forEach(function (opt) {
      var row = el('label', 'sv-method-opt');
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'f-method';
      input.value = opt.value;
      row.appendChild(input);
      row.appendChild(el('span', 'sv-method-mark'));
      var body = el('span', 'sv-method-body');
      body.appendChild(el('strong', 'sv-method-title', opt.title));
      /* 지역본부 화면에서는 대면상담을 ‘연계 시 선택’으로 낮추고, 온라인 결과지를 기본으로 둡니다. */
      var desc = (BRANCH && opt.value === '대면상담')
        ? '원하는 기관이나 지역본부와 연계해 직접 만나 이야기 나눕니다. (선택)'
        : opt.desc;
      body.appendChild(el('span', 'sv-method-desc', desc));
      row.appendChild(body);
      input.checked = (opt.value === (state.method || store().fields.method || (BRANCH ? '설문만 참여 · 결과지 받아보기' : '')));
      row.classList.toggle('is-on', input.checked);
      input.addEventListener('change', function () {
        state.method = opt.value;
        store().fields.method = opt.value;
        $$('.sv-method-opt', box).forEach(function (x) {
          x.classList.toggle('is-on', x.querySelector('input').checked);
        });
        clearWarned();
      });
      box.appendChild(row);
    });
    wrap.appendChild(box);
    return wrap;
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
    ['name', 'grade', 'school', 'guardian', 'relation', 'phone', 'when', 'first', 'interest', 'email'].forEach(function (k) {
      var node = $('#f-' + k);
      if (node && f[k]) node.value = f[k];
    });
    var currentMethod = state.method || f.method || (BRANCH ? '설문만 참여 · 결과지 받아보기' : '');
    $$('#f-method input[type="radio"]').forEach(function (i) {
      var on = !!currentMethod && i.value === currentMethod;
      i.checked = on;
      var row = i.closest('.sv-method-opt');
      if (row) row.classList.toggle('is-on', on);
    });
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
    if (state.method) f.method = state.method;
    /* 화면에서 실제로 골라 둔 희망 상담 방식(라디오)을 그대로 담습니다. */
    var picked = document.querySelector('#f-method input[type="radio"]:checked');
    if (picked && picked.value) f.method = picked.value;
    ['name', 'grade', 'school', 'guardian', 'relation', 'phone', 'when', 'first', 'interest', 'email'].forEach(function (k) {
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
      /* 급한 항목은 위에서 이미 담겼을 수 있으므로 한 번만 넣습니다. */
      if (it.urgent && v >= (it.urgentAt || 4) && flagged.indexOf(it) < 0) flagged.push(it);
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

  /* ── 접수·메일 전송 ─────────────────────────────────── */
  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';  /* 회원가입 없는 폼 전송 */
  var OFFICE_MAIL = 'chaminjae.office@gmail.com';
  var RESERVATION_KEY = 'chaminjaeReservation';

  /* ── 지역본부(협력기관) 전용 화면 ────────────────────
     ?branch=gwanak 처럼 지역본부 코드가 붙으면 그 지역 이름과 수신 메일(예시)을
     화면에 보여 줍니다. 예시 데모이므로 실제 전송은 하지 않습니다. */
  var BRANCHES = {
    gwanak: {
      key: 'gwanak',
      name: '관악지역본부',
      org: '쏘윌아이',
      email: 'soowill.gwanak@example.com',
      page: 'gwanak/',
      demo: true,
      line: '관악지역 아이들의 하루를 떠올리며 편하게 답해 주세요. 대면 일정을 잡지 않고 온라인으로 편지형 결과지를 먼저 받아 보시는 가벼운 시작입니다. 실제 운영에서는 관악지역본부(쏘윌아이) 선생님이 이 결과지를 함께 읽습니다.'
    },
    /* 경기 부천 · 제3호 협력기관 정직수학보습학원 — 정식 지역본부.
       협회 공식 메일(FormSubmit 활성화 완료)을 기본 수신으로 두고,
       본부장 메일(studyroom777@naver.com)은 _cc(참조)로 함께 받습니다. */
    bucheon: {
      key: 'bucheon',
      name: '부천지역본부',
      org: '정직수학보습학원',
      head: '임유정',
      email: 'studyroom777@naver.com',
      page: 'branch/?id=bucheon',
      demo: false,
      line: '부천지역 아이들의 하루를 떠올리며 편하게 답해 주세요. 대면 일정을 잡지 않고 온라인으로 편지형 결과지를 먼저 받아 보시는 가벼운 시작입니다. 나눔 상담으로 이어지면 이 결과지를 부천지역본부(정직수학보습학원) 임유정 본부장님과 협회가 함께 읽습니다.'
    },
    /* 서울 노원 · 참인재미래교육협회 노원지역본부 — 정식 지역본부(김건희 본부장).
       별도 교육기관 없이 협회가 직접 여는 거점이라 기관명은 협회 이름을 그대로 씁니다. */
    nowon: {
      key: 'nowon',
      name: '노원지역본부',
      org: '참인재미래교육협회 노원지역본부',
      head: '김건희',
      email: 'na700101@naver.com',
      page: 'branch/?id=nowon',
      demo: false,
      line: '노원지역 아이들의 하루를 떠올리며 편하게 답해 주세요. 대면 일정을 잡지 않고 온라인으로 편지형 결과지를 먼저 받아 보시는 가벼운 시작입니다. 나눔 상담으로 이어지면 이 결과지를 노원지역본부 김건희 본부장님과 협회가 함께 읽습니다.'
    }
  };

  /* ── 전국 지역본부 예시 미리보기 ────────────────────
     branch/?id=gangnam 의 ‘첫 상담 설문 미리보기’는
     survey.html?branch=demo&region=gangnam 으로 들어옵니다.
     지역 이름은 assets/branch.js 의 BRANCH_REGISTRY 한 곳에서만 가져오고,
     예시 화면이므로 실제 전송은 하지 않습니다. */
  function demoBranch(key) {
    var reg = window.BRANCH_REGISTRY || {};
    var regions = window.BRANCH_REGIONS || {};
    var b = reg[key] || null;
    var label = b ? b.label : '지역';
    var hq = b && regions[b.region] ? regions[b.region].hq : '';
    return {
      key: key || 'demo',
      name: b ? label + ' 지역본부' : '지역본부',
      org: b ? (b.org || '') : '',
      email: b ? (b.email || '') : '',
      page: 'branch/?id=' + encodeURIComponent(key || ''),
      demo: true,
      role: (b && b.tier === 'district') ? '지역장' : '본부장',
      hq: hq,
      line: label + ' 아이들의 하루를 떠올리며 편하게 답해 주세요. 대면 일정을 잡지 않고 온라인으로 ' +
        '편지형 결과지를 먼저 받아 보시는 가벼운 시작입니다. 실제 운영에서는 ' +
        (b ? label + ' 지역본부 선생님이' : '지역본부 담당 선생님이') +
        ' 이 결과지를 함께 읽습니다.'
    };
  }
  var BRANCH = (function () {
    try {
      var q = new URLSearchParams(location.search);
      var key = (q.get('branch') || '').trim().toLowerCase();
      var region = (q.get('region') || '').trim().toLowerCase();
      if (key === 'demo' || (!key && region)) return demoBranch(region || key);
      return BRANCHES[key] || null;
    } catch (e) { return null; }
  })();
  /* 시험 전송 표시 — 주소에 ?test=1 을 붙였을 때만 메일 제목 앞에 [테스트]를 답니다. */
  var TEST_TAG = /(?:^|[?&])test=1(?:&|$)/.test(location.search) ? '[테스트] ' : '';

  /* ── 지역본부 본부장 메일 (FormSubmit _cc) ─────────────
     FormSubmit은 협회 공식 메일(활성화 완료)로 먼저 보내고, 본부장 메일은 참조로 함께 보냅니다.
     별도 활성화가 끝나지 않은 주소라도 협회 접수는 막히지 않습니다. */
  var BRANCH_CC = (function () {
    if (!BRANCH || BRANCH.demo !== false) return '';
    var m = String(BRANCH.email || '').trim();
    if (!m || m.toLowerCase() === OFFICE_MAIL.toLowerCase()) return '';
    if (/@example\.(com|net|org)$/i.test(m)) return '';
    return m;
  })();

  /* 결과지가 어디로 접수되는지 — 본부장 메일이 연결된 지역본부면 두 곳을 함께 적습니다. */
  function mailRoute(html) {
    var office = html ? '<b>' + OFFICE_MAIL + '</b>' : OFFICE_MAIL;
    if (!BRANCH_CC) return html ? '<strong>협회 메일(' + office + ')</strong>' : '협회 메일(' + office + ')';
    var cc = html ? '<b>' + BRANCH_CC + '</b>' : BRANCH_CC;
    var name = BRANCH ? BRANCH.name : '지역본부';
    return html
      ? '<strong>협회 메일(' + office + ')</strong>과 <strong>' + name + ' 메일(' + cc + ')</strong>'
      : '협회 메일(' + office + ')과 ' + name + ' 메일(' + cc + ')';
  }

  /* 지역본부 페이지에서 바로 작성한 설문도 본부장님께 접수되는지 */
  function branchSends() { return !!BRANCH_CC; }

  /* 2026-12-03 — 결과지를 실제로 접수하거나 주간 편지를 보내는 화면에서는 이메일을 꼭 받습니다.
     예시 지역(아무 곳으로도 전송하지 않는 화면)에서는 이메일 없이도 결과지를 볼 수 있게 둡니다. */
  function emailRequired() {
    return !!state.reservation || branchSends() || !!gateCodeNow() || (STAGE2 && !(BRANCH && BRANCH.demo));
  }

  /* 대면상담·결과지 안내로 돌아갈 때 지역본부를 함께 들고 갑니다.
     (index.html 의 #sos 위젯이 ?branch= 를 읽어 본부장님 메일을 참조로 겁니다) */
  function consultUrl(hash) {
    var h = hash || 'sos';
    var key = (BRANCH && BRANCH.demo === false && BRANCH.key) ? BRANCH.key : '';
    return 'index.html' + (key ? '?branch=' + encodeURIComponent(key) : '') + '#' + h;
  }

  /* 결과지에서 다음 단계 설문으로 넘길 주소 (2026-12-03)
     ─ 1·2차 서면상담 → 2차 심층 서면상담 흐름에서 쓰입니다.
     인증 코드(?code=)와 지역본부(?branch=)를 잃지 않고 그대로 들고 갑니다. */
  function surveyHref(stage) {
    var q = [];
    if (Number(stage) === 2) q.push('stage=2');
    var code = gateCodeNow();
    if (code) q.push('code=' + encodeURIComponent(code));
    if (BRANCH && BRANCH.demo === false && BRANCH.key) q.push('branch=' + encodeURIComponent(BRANCH.key));
    if (TEST_TAG) q.push('test=1');
    if (state.level === 'adult' && state.adultType && state.adultType !== 'married') q.push('type=' + encodeURIComponent(state.adultType));
    return 'survey.html' + (q.length ? '?' + q.join('&') : '');
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function stampNow() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
      pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function stampDate() {
    var d = new Date();
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }
  function newRef() { return 'CJ' + Date.now().toString(36).toUpperCase(); }

  function postToBackend(payload) {
    if (!MAIL_ENDPOINT || MAIL_ENDPOINT.indexOf('https://') !== 0) {
      return Promise.reject(new Error('endpoint-not-configured'));
    }
    var ctrl = null;
    var timer = null;
    if (typeof AbortController === 'function') {
      ctrl = new AbortController();
      timer = window.setTimeout(function () { ctrl.abort(); }, 25000);
    }
    var form = new URLSearchParams();
    Object.keys(payload).forEach(function (key) {
      var v = payload[key];
      form.append(key, v === undefined || v === null ? '' : String(v));
    });
    return fetch(MAIL_ENDPOINT, {
      method: 'POST',
      body: form,
      redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) window.clearTimeout(timer);
      if (!res.ok) throw new Error('http-' + res.status);
      return res.text();
    }).then(function (text) {
      var data;
      try { data = JSON.parse(text); } catch (e) { throw new Error('bad-response'); }
      var ok = !!data && (data.success === true || data.success === 'true');
      if (!ok) throw new Error((data && (data.message || data.error)) || 'send-failed');
      return data;
    }, function (err) {
      if (timer) window.clearTimeout(timer);
      throw err;
    });
  }

  /* ── 예약 연동 정보 읽기 (sessionStorage → URL 파라미터) ── */
  function readReservation() {
    var raw = null;
    try { raw = sessionStorage.getItem(RESERVATION_KEY); } catch (e) { raw = null; }
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.reservation && (parsed.reservation.date || parsed.reservation.mode)) return parsed.reservation;
      } catch (e2) { /* 무시하고 URL 파라미터를 봅니다 */ }
    }
    var params = new URLSearchParams(location.search);
    var from = params.get('from') || '';
    if ((from === 'booking' && params.get('d')) || from === 'letter' || from === 'deep') {
      var isLetter = from !== 'booking';
      /* 성함·연락처가 함께 넘어오지 않으면 신청 정보로 보지 않고
         셀프 확인 모드(기본 정보 직접 입력)로 엽니다. */
      if (isLetter && !(params.get('n') && params.get('p'))) return null;
      return {
        mode: isLetter ? from : 'meeting',
        date: params.get('d') || '',
        time: params.get('t') || '',
        dateLabel: (params.get('d') || '').replace(/-/g, '.'),
        name: params.get('n') || '',
        phone: params.get('p') || '',
        email: params.get('e') || '',
        category: params.get('c') || '',
        memo: params.get('m') || '',
        ref: params.get('ref') || '',
        surveyMode: 'now'
      };
    }
    return null;
  }

  function levelFromCategory(cat) {
    if (cat === '중등부') return 'mid';
    if (cat === '고등부') return 'high';
    if (cat === '부모·가족·성인' || cat === '성인·부모' || cat === '성인' || cat === 'adult') return 'adult';
    return 'elem';
  }

  /* 주소의 ?level= · ?cat= 은 학교급 키(adult 포함)와 한글 구분을 모두 받아 줍니다.
     #sos 에서 ‘구분: 부모·가족·성인’으로 신청한 분이 reserve 없이 들어와도 성인 탭이 열립니다. */
  function levelFromParam(v) {
    var s = String(v || '').trim();
    if (!s) return '';
    if (DATA.levels[s]) return s;
    if (s === 'elem' || s === '초등부') return 'elem';
    if (s === 'mid' || s === '중등부') return 'mid';
    if (s === 'high' || s === '고등부') return 'high';
    var byCat = levelFromCategory(s);
    return byCat;
  }

  /* 예약 연동 모드: 넘겨받은 일시·성함·연락처·부서를 기본 정보란에 채웁니다. */
  function applyReservation(r) {
    if (!r) return;
    state.level = levelFromCategory(r.category);
    var f = state.data[state.level].fields;
    f.guardian = r.name || '';
    f.phone = r.phone || '';
    f.when = (r.dateLabel || '') + (r.time ? ' ' + r.time : '');
    if (r.email) f.email = r.email;
    /* 예약한 일시로 만나기를 바라고 오셨으므로 ‘대면상담’을 미리 골라 두고,
       결과지부터 받아 보기를 원하시면 ‘설문만 참여’로 바꾸실 수 있게 합니다.
       1차 서면 만남(편지형 결과지)으로 들어오셨으면 ‘설문만 참여’가 기본입니다. */
    if (r.mode === 'letter' || r.mode === 'deep') {
      f.method = '설문만 참여 · 결과지 받아보기';
      state.method = f.method;
    } else {
      f.method = '대면상담';
      state.method = '대면상담';
    }
    /* 성인·부모는 신청자 본인이므로 ‘그 외 보호자’ 관계 표시를 붙이지 않습니다. */
    if (r.category && r.category !== '부모·가족·성인') f.relation = f.relation || '';
  }

  /* 모드 안내 — 셀프 확인(전송 없음) / 예약 연동(협회 메일 전송) */
  function paintMode(r) {
    var box = $('#sv-booking');
    if (box) {
      box.hidden = !r;
      if (r) {
        var whenEl = $('#sv-booking-when');
        var whoEl = $('#sv-booking-who');
        var whenRow = whenEl ? whenEl.parentNode : null;
        var labelEl = box.querySelector('.sv-booking-label');
        if (r.mode === 'letter' || r.mode === 'deep' || !(r.date || r.dateLabel)) {
          /* display:flex 가 hidden 을 덮어쓰므로 style 로 감춥니다. */
          if (whenRow) whenRow.style.display = 'none';
          if (labelEl) labelEl.textContent = r.mode === 'letter' ? '1차 서면 만남' : '신청 정보';
        } else if (whenEl) {
          if (whenRow) whenRow.style.display = '';
          if (labelEl) labelEl.textContent = '예약 희망 일시';
          whenEl.textContent = (r.dateLabel || r.date || '') + (r.time ? ' ' + r.time : '');
        }
        if (whoEl) {
          var who = '신청자 ' + (r.name || '이름 미기재') + (r.category ? ' · ' + r.category : '');
          if (r.ref) who += ' · 접수번호 ' + r.ref;
          whoEl.textContent = who;
        }
        if (r.category === '부모·가족·성인' && !$('.sv-booking-note')) {
          var note = document.createElement('p');
          note.className = 'sv-booking-note';
          note.textContent = adultLine1();
          box.appendChild(note);
        }
      }
    }

    /* 2026-12-03 — 인증 코드는 본부장님이 학부모님 한 분께 발급하는 개인 코드입니다.
       코드로 들어오셨다면 상담 신청자로 보고, 결과지를 협회 메일로 남깁니다. */
    var codeSends = !!gateCodeNow();
    var mode = $('#sv-mode');
    if (mode) {
      if (STAGE2) {
        mode.className = 'sv-mode is-booking';
        mode.innerHTML = '<strong>2차 심층 서면상담</strong> — 1차보다 조금 더 예민한 이야기를 다룹니다. 제출하시면 2차 심층 편지가 만들어져 ' + mailRoute(false) + '로 접수됩니다.';
      } else if (r && r.mode === 'letter') {
        mode.className = 'sv-mode is-booking';
        mode.innerHTML = '<strong>1차 · 서면 만남</strong> — 날짜를 고르지 않아도 됩니다. 제출하시면 편지형 결과지를 바로 보여 드리고 ' + mailRoute(false) + '로도 접수합니다. 읽으신 뒤 2차 다음 걸음을 고르시면 됩니다.';
      } else if (r && r.mode === 'deep') {
        mode.className = 'sv-mode is-booking';
        mode.innerHTML = '<strong>2차 · 심층 서면상담</strong> — 1차 편지에 이어 더 깊은 이야기를 나눕니다. 제출하시면 2차 심층 편지가 만들어져 ' + mailRoute(false) + '로 접수됩니다.';
      } else if (r) {
        mode.className = 'sv-mode is-booking';
        mode.innerHTML = '<strong>예약 연동 모드</strong> — 제출하시면 결과지가 예약 일시·연락처와 함께 ' + mailRoute(false) + '로 전송됩니다. ‘설문만 참여’를 고르시면 예약 일시는 사무국에서 다시 맞춰 드립니다.';
      } else if (STAGE2) {
        mode.className = 'sv-mode is-booking';
        mode.innerHTML = '<strong>2차 심층 서면상담</strong> — 1차보다 조금 더 예민한 이야기를 다룹니다. 제출하시면 2차 심층 편지가 만들어져 ' + mailRoute(false) + '로 접수됩니다.';
      } else if (codeSends) {
        mode.className = 'sv-mode is-booking';
        mode.innerHTML = '<strong>상담 신청자 전용 설문</strong> — 제출하면 편지형 결과지가 바로 보이고 ' + mailRoute(false) + '로 접수됩니다.';
      } else {
        mode.className = 'sv-mode is-self';
        mode.innerHTML = '<strong>셀프 확인 모드</strong> — 협회로 전송되지 않고, 내 화면에서만 결과지 편지를 보실 수 있습니다. 마음이 열릴 때 이 결과지로 대면상담을 이어가실 수 있습니다.';
      }
    }

    /* 셀프 확인 모드에서는 협회로 보내는 정보가 없으므로 동의란을 감춥니다.
       다만 본부장님 메일이 연결된 지역본부 페이지에서는 제출한 결과지가 접수되므로 동의를 받습니다. */
    var consentCard = $('.sv-consent-card');
    var needConsent = r || branchSends() || codeSends || (STAGE2 && !(BRANCH && BRANCH.demo));
    if (consentCard) consentCard.hidden = !needConsent;
    var emailCard = $('#sv-email-card');
    if (emailCard) emailCard.hidden = !emailRequired();
    var consentBody = $('#sv-consent-body');
    if (consentBody && r) {
      consentBody.innerHTML = '수집 항목: 신청자 성함·연락처·이메일·구분, 예약한 상담 일시, 이 설문의 응답 내용.<br>' +
        '이용 목적: 나눔 상담 진행과 상담 기록 관리, 후속 안내.<br>' +
        '보유 기간: 상담 종료 후 1년(보호자 요청 시 즉시 파기).<br>' +
        '동의를 거부하실 수 있으나, 이 경우 상담 접수가 어렵습니다.';
    } else if (consentBody && codeSends) {
      consentBody.innerHTML = '수집 항목: 신청자 성함·연락처·이메일, 이 설문의 응답 내용.<br>' +
        '이용 목적: 나눔 상담 준비와 상담 기록 관리, 후속 안내.<br>' +
        '보유 기간: 상담 종료 후 1년(보호자 요청 시 즉시 파기).<br>' +
        '동의를 거부하실 수 있으나, 이 경우 결과지 접수가 어렵습니다.';
    } else if (consentBody && branchSends()) {
      consentBody.innerHTML = '수집 항목: 학생 이름(가명 가능)·학년, 보호자 이메일, 이 설문의 응답 내용.<br>' +
        '이용 목적: 나눔 상담 준비와 상담 기록 관리, 후속 안내.<br>' +
        '보유 기간: 상담 종료 후 1년(보호자 요청 시 즉시 파기).<br>' +
        '동의를 거부하실 수 있으나, 이 경우 협회·지역본부 접수가 어렵습니다.';
    }

    var privacy = $('#sv-privacy');
    if (privacy) {
      privacy.innerHTML = (r || codeSends || (STAGE2 && !(BRANCH && BRANCH.demo)))
        ? '응답은 <strong>이 브라우저 안에서 계산됩니다.</strong> 결과지 접수와 상담 준비에만 쓰며, 별도 서버에 저장하지 않습니다.'
        : '응답은 <strong>이 브라우저 안에서만 계산되고 전송되지 않습니다.</strong> 결과지는 이 화면에서 확인·인쇄하실 수 있습니다.';
    }

    var submit = $('#sv-submit');
    if (submit) submit.textContent = STAGE2
      ? '2차 심층 서면상담 편지 보기'
      : (r ? '제출하고 결과지 편지 보기' : '결과지 편지 바로 보기');
    var note2 = $('#sv-submit-note');
    if (note2) {
      note2.textContent = STAGE2
        ? '제출하시면 2차 심층 서면상담 편지형 결과지가 만들어지고, 신청 정보와 함께 ' + mailRoute(false) + '로 접수됩니다.'
        : (r
          ? '제출하시면 편지 형식의 결과지가 만들어지고, 신청 일시·개인정보와 함께 ' + mailRoute(false) + '로 전송됩니다.'
          : (codeSends || branchSends()
            ? '제출하시면 편지 형식의 결과지가 만들어지고, 적어 주신 이메일과 함께 ' + mailRoute(false) + '로 접수됩니다.'
            : '제출하시면 세 영역의 결과를 편지로 정리해 바로 보여 드립니다. 이 응답은 협회로 전송되지 않습니다.'));
    }

    /* 지역본부 화면에서는 안내 문구와 수신 메일을 지역 것으로 바꿔 보여 줍니다.
       예시 지역은 ‘아무 곳으로도 전송되지 않는다’고, 정식 지역은 ‘협회 공식 메일로 접수된다’고 안내합니다. */
    if (BRANCH && !r) {
      var demoBranchOn = BRANCH.demo !== false;
      var roleName = BRANCH.role || '본부장';
      var headName = BRANCH.head ? BRANCH.head + ' ' + roleName + '님' : (BRANCH.org ? BRANCH.org + ' 원장님' : '지역본부 선생님');
      if (mode) {
        mode.className = 'sv-mode is-self';
        mode.innerHTML = demoBranchOn
          ? '<strong>' + BRANCH.name + ' 온라인 결과지 · 가벼운 시작</strong> — ' +
            '대면 일정을 잡지 않아도 됩니다. 답을 고르시면 인지·정서·학습 세 영역을 편지로 정리해 바로 보여 드립니다. ' +
            (BRANCH.org ? BRANCH.org + ' 원장님' : '지역본부 선생님') +
            '과 함께 보는 지역 설문이고, 예시 화면이라 답하신 내용은 이 브라우저 안에서만 계산됩니다.'
          : '<strong>' + BRANCH.name + ' 온라인 결과지 · 가벼운 시작</strong> — ' +
            '대면 일정을 잡지 않아도 됩니다. 답을 고르시면 인지·정서·학습 세 영역을 편지로 정리해 바로 보여 드립니다. ' +
            '답하신 내용은 이 브라우저 안에서 계산되고, ' + (branchSends()
              ? '결과지 편지를 제출하시면 ' + mailRoute(false) + '로 함께 접수되어 ' + headName + '과 협회가 함께 읽습니다.'
              : '나눔 상담을 신청하시면 협회 공식 메일(' + OFFICE_MAIL + ')로 접수되어 ' + headName + '과 협회가 함께 읽습니다.');
      }
      if (privacy) {
        privacy.innerHTML = demoBranchOn
          ? '예시 화면이라 <strong>아무 곳으로도 전송되지 않습니다.</strong> 실제 운영에서는 결과지가 ' +
            BRANCH.name + ' 원장님께 함께 접수되어, 원하실 때 이어지는 대면상담을 준비하는 데 쓰입니다.'
          : (branchSends()
            ? '응답은 <strong>이 브라우저 안에서 계산됩니다.</strong> 결과지 편지를 제출하시면 ' +
              mailRoute(true) + '로 한 번 접수되어 ' + BRANCH.name + '와 협회가 함께 검토합니다. 별도 서버에 저장되지 않습니다.'
            : '응답은 <strong>이 브라우저 안에서 계산됩니다.</strong> 나눔 상담을 신청하시면 결과지가 <strong>협회 공식 메일(' + OFFICE_MAIL + ')</strong>로 접수되어 ' + BRANCH.name + '와 함께 검토합니다.');
      }
      if (note2) {
        note2.textContent = demoBranchOn
          ? '제출하시면 세 영역의 결과를 편지로 정리해 바로 보여 드립니다. 온라인으로 먼저 받아 보시는 가벼운 시작입니다. (예시 화면 · 실제 전송 없음)'
          : '제출하시면 세 영역의 결과를 편지로 정리해 바로 보여 드립니다. ' + (branchSends()
            ? '결과지는 ' + mailRoute(false) + '로 접수됩니다.'
            : '온라인으로 먼저 받아 보시는 가벼운 시작입니다.');
      }
    }
  }

  /* ── 2차 심화 화면 준비 ──────────────────── */
  function setupStage2() {
    try { document.title = '2차 심층 서면상담 · 나눔 상담 | 참인재미래교육협회'; } catch (e) { /* 무시 */ }
    /* 2차 화면에서는 ‘이미 1차를 마쳤다면’ 안내를 감춥니다 — 이미 그 자리이기 때문입니다. */
    var skip = document.getElementById('sv-skip-deep');
    if (skip) skip.style.display = 'none';
    var eb = $('.sv-eyebrow');
    if (eb) eb.textContent = 'CHAMINJAE · 나눔 상담 2차 심층';
    var title = $('.sv-title');
    if (title) title.innerHTML = '조금 더 가까이,<br>마음의 바탕을 살펴봅니다';
    var notice = $('#sv-notice');
    if (notice) {
      notice.innerHTML = state.level === 'adult'
        ? '<p><strong>2차 심층 서면상담은 정식 심리검사가 아닙니다.</strong> ' + esc((currentAdultType() && currentAdultType().stage2Notice) || '가정 안에서의 역할·배우자·자녀와의 소통·나의 시간 같은 예민한 이야기를 다룹니다.') + ' 진단·판정을 내리지 않으며, 답하기 어려운 문항은 비워 두셔도 됩니다.</p>'
        : '<p><strong>2차 심층 서면상담은 정식 심리검사가 아닙니다.</strong> 가정의 분위기·정서·관계·자기효능감 같은 예민한 이야기를 다룹니다. 진단·판정을 내리지 않으며, 답하기 어려운 문항은 비워 두셔도 됩니다.</p>';
    }
    var sub = $('#sv-form .sv-consent-card h2');
    if (sub) sub.textContent = '개인정보 수집·이용 동의 (2차 심층 서면상담)';
  }

  /* 지역본부 띠 — ?branch=gwanak · ?branch=demo&region=gangnam 로 들어왔을 때만 보입니다. */
  function paintBranch() {
    if (!BRANCH) return;
    var title = BRANCH.name + (BRANCH.org ? ' × ' + BRANCH.org : '');
    var isDemo = BRANCH.demo !== false;
    var tagEl = $('#sv-branch-tag');
    if (tagEl) tagEl.textContent = isDemo ? '예시 데모' : '지역본부';
    var mailWhere = BRANCH.email
      ? BRANCH.name + ' 원장님 메일(예시 <b>' + BRANCH.email + '</b>)'
      : '지역본부 본부장님 메일(협약 시 연결)';
    var bar = $('#sv-branch');
    if (bar) {
      var text = $('#sv-branch-text');
      if (text) {
        text.innerHTML = '<b>' + title + '</b> ' + (isDemo
          ? '전용 온라인 결과지 화면입니다. 대면상담 없이도 온라인으로 편지형 결과지를 먼저 받아 보시는 가벼운 시작이고, 실제 운영에서는 결과지가 협회 메일과 함께 ' +
            mailWhere + '로 접수됩니다. 지금은 아무것도 전송되지 않습니다.'
          : '온라인 결과지 화면입니다. 대면상담 없이도 온라인으로 편지형 결과지를 먼저 받아 보실 수 있고, ' + (branchSends()
              ? '결과지 편지를 제출하시면 ' + mailRoute(true) + '로 접수되어 ' + (BRANCH.head ? BRANCH.head + ' 본부장님' : '지역본부') + '과 협회가 함께 검토합니다.'
              : '나눔 상담을 신청하시면 협회 공식 메일(<b>' + OFFICE_MAIL + '</b>)로 접수되어 ' + (BRANCH.head ? BRANCH.head + ' 본부장님' : '지역본부') + '과 함께 검토합니다.'));
      }
      var link = $('#sv-branch-link');
      if (link) {
        link.href = BRANCH.page;
        link.textContent = BRANCH.name + ' 페이지';
      }
      bar.hidden = false;
    }
    var line = $('#sv-branch-line');
    if (line) {
      line.innerHTML = '<strong>' + title + '</strong> — ' + BRANCH.line;
      line.hidden = false;
    }
    var eb = $('.sv-eyebrow');
    if (eb) eb.textContent = 'CHAMINJAE · ' + BRANCH.name + ' 나눔 상담';
    document.title = BRANCH.name + ' · ' + document.title;
  }

  /* ── 제출 ───────────────────────────────────────────── */
  function onSubmit(e) {
    if (e) e.preventDefault();
    collectFields();
    /* 성인·부모는 ‘성함’ 한 칸으로 받으므로 신청자 성함을 그대로 채워 둡니다. */
    if (level().key === 'adult') {
      var fa = store().fields;
      if (!fa.guardian && fa.name) fa.guardian = fa.name;
    }
    if (!STAGE2) {
      syncRound();
      if (!isUnlimitedTester(identityOf()) && state.round > state.cap) { showLimit(); return; }
    }
    var f = store().fields;
    var booked = !!state.reservation;
    var missing = [];
    /* 2026-12-03 — 처음 신청할 때부터 이메일을 꼭 받습니다. 결과지와 주간 편지는 이 주소로 보냅니다. */
    if (emailRequired()) {
      if (!f.email) missing.push('이메일');
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(f.email).trim())) missing.push('이메일 형식');
    }
    if (booked) {
      if (!f.guardian) missing.push('신청자 성함');
      if (!f.phone) missing.push('연락처');
      if (f.phone && !/^[0-9+\-\s()]{8,}$/.test(f.phone)) missing.push('연락처 형식');
      if (!f.method) missing.push('희망 상담 방식');
    } else {
      if (level().key === 'adult') { if (!f.guardian) missing.push('성함'); }
      else if (!f.name) missing.push('학생 이름');
      if (STAGE2 && !f.guardian) missing.push('신청자 성함');
      if (STAGE2 && !f.phone) missing.push('연락처');
      if (STAGE2 && f.phone && !/^[0-9+\-\s()]{8,}$/.test(f.phone)) missing.push('연락처 형식');
    }
    var consent = $('#sv-consent');
    var needsConsent = booked || branchSends() || (STAGE2 && !(BRANCH && BRANCH.demo));

    var warn = $('#sv-warn');
    warn.hidden = true;
    var msgs = [];
    if (missing.length) msgs.push('확인이 필요한 항목: ' + missing.join(', ') + '.');
    if (needsConsent && consent && !consent.checked) msgs.push('개인정보 수집·이용에 동의해 주세요.');

    var answered = 0, total = 0;
    level().areas.forEach(function (a) {
      a.items.forEach(function (it) { total++; if (store().answers[it.id]) answered++; });
    });
    if (answered < total) {
      var left = total - answered;
      if (!$('#sv-submit').dataset.warned) {
        msgs.push('아직 답하지 않은 문항이 ' + left + '개 있습니다. 답하지 않은 문항은 결과에서 제외됩니다. 한 번 더 누르면 그대로 결과지를 보여 드립니다.');
        $('#sv-submit').dataset.warned = '1';
      }
    }
    if (msgs.length) {
      warn.hidden = false;
      warn.innerHTML = msgs.map(esc).join('<br>');
      if (missing.indexOf('희망 상담 방식') >= 0) {
        var mBox = $('#f-method');
        if (mBox) {
          mBox.scrollIntoView({ block: 'center' });
          var firstRadio = $('input[type="radio"]', mBox);
          if (firstRadio) firstRadio.focus({ preventScroll: true });
        }
      } else if (missing.length || (needsConsent && consent && !consent.checked)) {
        if (missing.indexOf('이메일') >= 0 || missing.indexOf('이메일 형식') >= 0) {
          var em = $('#f-email');
          if (em) { em.focus(); em.scrollIntoView({ block: 'center' }); }
        } else {
          var firstId = !booked && !f.name ? 'f-name' : !booked ? 'f-name' : null;
          if (firstId) { var n = $('#' + firstId); if (n) { n.focus(); n.scrollIntoView({ block: 'center' }); } }
        }
      } else if (needsConsent && consent && !consent.checked) {
        consent.focus();
        consent.scrollIntoView({ block: 'center' });
      }
      return;
    }
    warn.hidden = true;
    delete $('#sv-submit').dataset.warned;
    showResult();
  }

  /* ── 결과지 ─────────────────────────────────────────── */
  function showResult() {
    var b = buildBundle();
    state.bundle = b;
    if (!STAGE2) recordRound(b);
    var form = $('#sv-form');
    form.hidden = true;
    var res = $('#sv-result');
    res.hidden = false;
    if (STAGE2) renderDeepReport(b);
    else renderReport(b);
    res.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if ((state.reservation && !(BRANCH && BRANCH.demo)) || branchSends() || gateCodeNow() ||
        (STAGE2 && !(BRANCH && BRANCH.demo))) sendReport(b);
    else if (BRANCH) setMailStatus('self', (BRANCH.demo === false
      ? '결과지는 이 화면에서만 확인하실 수 있습니다. 결과지를 가지고 협회(' + OFFICE_MAIL + ')로 보내 주시면 ' +
        BRANCH.name + (BRANCH.head ? ' ' + BRANCH.head + ' 본부장님' : '') + '과 함께 검토합니다.'
      : '예시 화면입니다. 이 결과지는 실제 운영에서 ' + BRANCH.name +
        (BRANCH.email ? ' 원장님 메일(예시 ' + BRANCH.email + ')' : ' 본부장님 메일(협약 시 연결)') +
        '과 협회 메일로 접수될 자리이며, 지금은 이 브라우저에서만 계산되어 아무 곳으로도 전송되지 않았습니다.'));
    else setMailStatus('self', '이 응답은 협회로 전송되지 않았습니다. 결과지는 이 화면에서만 보실 수 있습니다. 이 결과지를 가지고 나중에 대면상담으로 이어가실 수 있습니다.');
  }

  function collectExtras() {
    var out = [];
    level().areas.forEach(function (area) {
      (area.extras || []).forEach(function (ex) {
        var v = store().extras[ex.id];
        if (!v) return;
        if (ex.kind === 'multi') {
          if (!v.length) return;
          out.push({ area: area.title, q: ex.q, a: v.join(', ') });
        } else {
          out.push({ area: area.title, q: ex.q, a: String(v) });
        }
      });
    });
    return out;
  }

  function buildBundle() {
    var L = level();
    var f = store().fields;
    var areas = L.areas.map(function (a) { return { area: a, r: computeArea(a) }; });
    return {
      L: L, f: f, areas: areas, urgent: collectUrgent(), extras: collectExtras(),
      indexes: computeIndexes(state.level, store().answers),
      round: state.round, used: state.used, cap: state.cap, extra: profileExtra(), prev: state.prevRound,
      ref: (state.reservation && state.reservation.ref) || newRef(),
      at: stampNow(), date: stampDate()
    };
  }

  function bandNameOf(band) { return band ? BANDS[band].name : '응답 없음'; }

  /* 메일에서 대면상담과 설문만 참여가 한눈에 구분되도록 짧은 표지를 만듭니다. */
  function methodTagOf(method) {
    if (method === '대면상담') return '대면상담';
    if (method === METHOD_MAIL_ONLY) return '설문만·결과지';
    return '방식 미선택';
  }
  function methodKindOf(method) {
    if (method === '대면상담') return '나눔 상담 사전 설문 결과지 — 대면상담 희망';
    if (method === METHOD_MAIL_ONLY) return '나눔 상담 사전 설문 결과지 — 설문만 참여 · 결과지 받아보기';
    return '나눔 상담 사전 설문 결과지 — 상담 방식 미선택';
  }

  function buildPayload(b) {
    var r = state.reservation;
    var f = b.f;
    var method = f.method || '';
    var who = f.guardian || f.name || '신청자';
    var whenLine = r ? (r.dateLabel || '') + ' ' + (r.time || '') : (f.when || '일시 미정');
    var fields = {
      _subject: STAGE2
        ? TEST_TAG + '[2차 심층 서면상담] ' + whenLine + ' · ' + who + ' (' + b.L.name + ')'
        : TEST_TAG + '[나눔상담 · ' + methodTagOf(method) + '] ' + whenLine + ' · ' + who + ' (' + b.L.name + ')',
      _template: 'table',
      _captcha: 'false',
      '접수종류': methodKindOf(method),
      '접수번호': b.ref,
      '상담일시': (r ? ((r.dateLabel || '') + ' ' + (r.time || '')) : (f.when || '미정')),
      '신청자': (f.guardian || '-') + (f.relation ? ' (' + f.relation + ')' : ''),
      '연락처': f.phone || '-',
      '구분': b.L.name,
      '희망상담방식': method || '미선택',
      '학생': [f.name, f.grade, f.school].filter(Boolean).join(' · ') || '-',
      '회차': (b.round || 1) + '회차 / 총 ' + (b.cap || LIMIT) + '회' +
        ((b.extra || 0) > 0 ? ' (기본 2회 + 추가 ' + b.extra + '회)' : '') +
        (b.prev && b.prev.date ? ' (전회 ' + b.prev.date + ')' : ''),
      '지수': '불안 ' + fmtIndex(b.indexes && b.indexes.anxiety) +
        ' / 안정 ' + fmtIndex(b.indexes && b.indexes.stability) +
        ' / 학습집중 ' + fmtIndex(b.indexes && b.indexes.focus) +
        ' / 자신감·회복 ' + fmtIndex(b.indexes && b.indexes.confidence) + ' (50=보통)',
      '작성일': b.date
    };
    if (b.L.key === 'adult') {
      fields['성함'] = [f.name || f.guardian, f.interest].filter(Boolean).join(' · ') || '-';
      fields['구분'] = adultMailLabel();
      fields['성인유형'] = adultTypeChip();
      delete fields['학생'];
    }

    b.areas.forEach(function (o) {
      var sol = (b.L.solutions[String(o.area.key)] || {})[o.r.band || 'watch'] || null;
      var lines = [];
      if (o.r.n) {
        lines.push(o.r.score + '점 / 100 · ' + bandNameOf(o.r.band) + ' (응답 ' + o.r.n + '문항)');
        if (o.r.flagged.length) {
          lines.push('· 상담에서 함께 볼 항목: ' + o.r.flagged.slice(0, 6).map(function (it) { return it.q; }).join(' / '));
        }
        if (o.r.strengths.length) {
          lines.push('· 잘 되고 있는 것: ' + o.r.strengths.slice(0, 5).map(function (it) { return it.q; }).join(' / '));
        }
        if (sol) {
          lines.push('· ' + (b.L.key === 'adult' && state.adultType !== 'married' ? '일상에서: ' : '가정에서: ') + sol.home.join(' '));
          lines.push('· 상담에서: ' + sol.counsel.join(' '));
        }
      } else {
        lines.push('응답 없음');
      }
      fields[String(o.area.no || ('영역' + o.area.key)).replace(/\s+/g, '') + '·' + o.area.title.replace(/\s*·\s*/g, '·').replace(/\s+/g, '')] = lines.join('\n');
    });

    if (b.urgent.length) {
      fields['먼저볼항목'] = b.urgent.map(function (u) { return u.item.q; }).join('\n');
    }
    if (b.extras.length) {
      fields['적어주신내용'] = b.extras.map(function (ex) { return ex.q + ': ' + ex.a; }).join('\n');
    }
    if (r && r.memo) fields['신청메모'] = r.memo;
    if (f.email) fields['수신이메일'] = f.email;
    else if (r && r.email) fields['수신이메일'] = r.email;
    /* 2026-12-03 — 매주 한 번 좋은 글 받아보기 (편지 신청 시 기본 신청) */
    fields['주간좋은글수신'] = weeklyLetterOn() ? '신청 (매주 1회)' : '신청 안 함';
    fields['좋은글수신이메일'] = f.email || (r && r.email) || '-';
    fields['좋은글수신연락처'] = f.phone || (r && r.phone) || '-';
    if (STAGE2) {
      fields['접수종류'] = '나눔 상담 2차 심층 서면상담 결과지';
      fields['설문단계'] = '2차 심층 서면상담 (' + (b.L.key === 'adult' ? adultMailLabel() : '가정·정서·관계·자기효능감') + ')';
      fields['영역요약'] = b.areas.map(function (o) {
        return o.area.no + ' ' + o.area.title + ': ' + (o.r.n ? o.r.score + '점 · ' + bandNameOf(o.r.band) : '응답 없음');
      }).join('\n');
    }
    fields['접수시각'] = b.at;
    fields['접수경로'] = location.href;
    /* 사전 설문 인증 코드 — 어느 본부에서 누구에게 발급했는지 메일에서 바로 보이게 */
    fields['인증코드'] = gateCodeNow() || '(미기록)';

    /* 협회 공식 메일(활성화 완료)을 기본 수신으로 두고,
       지역본부 본부장님 메일은 FormSubmit _cc(참조)로 함께 보냅니다. */
    if (BRANCH_CC) {
      fields['참조수신'] = (BRANCH ? BRANCH.name + ' ' : '') + BRANCH_CC;
      fields._cc = BRANCH_CC;
    }
    return fields;
  }

  function setMailStatus(kind, text) {
    state.mailStatus = kind;
    ['#report-mail-top', '#report-mail-bottom'].forEach(function (sel) {
      var n = $(sel);
      if (!n) return;
      n.hidden = false;
      n.className = 'rp-mail is-' + kind;
      var retry = kind === 'error'
        ? '<button type="button" class="rp-mail-retry" data-mail-retry>다시 보내기</button>'
        : '';
      n.innerHTML = '<span class="rp-mail-dot" aria-hidden="true"></span><span class="rp-mail-text">' + text + '</span>' + retry;
    });
  }

  function sendReport(b) {
    var payload = buildPayload(b);
    state.payload = payload;
    setMailStatus('sending', '결과지 편지를 ' + mailRoute(false) + '로 보내고 있습니다…');
    postToBackend(payload).then(function () {
      var ref = b.ref;
      setMailStatus('sent', '결과지 편지가 ' + mailRoute(false) + '로 전송되었습니다. ' + stampNow() + ' 전송 · 접수번호 ' + esc(ref));
      /* 1차를 마친 뒤 2차 심화로 이어 갈 때 성함·연락처를 다시 묻지 않도록 신청 정보는 남겨 둡니다.
         같은 탭에서 새 신청서를 쓰면 #sos 가 덮어씁니다. */
    }, function (err) {
      var reason = err && err.message === 'endpoint-not-configured'
        ? '협회 메일 접수 창구가 아직 연결되지 않았습니다.'
        : '지금은 메일을 보내지 못했습니다.';
      setMailStatus('error', esc(reason) + ' 결과지는 이 화면에 그대로 있으니 인쇄·PDF로 저장해 두시고, 협회(' + PHONE + ')로 알려 주세요.');
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-mail-retry]') : null;
    if (!t || !state.bundle) return;
    sendReport(state.bundle);
  });

  /* 추가 신청 알림을 보내지 못했을 때의 다시 보내기 */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-extra-retry]') : null;
    if (!t || !state.extraPayload) return;
    t.disabled = true;
    sendExtraMail(state.extraPayload, { used: state.used, cap: state.cap });
  });

  /* ── 결과지 (따뜻한 편지 형식, 2026-11-29 개편) ─────── */
  var AREA_LEADS = {
    '2': '아이가 세상을 받아들이는 힘 — 읽고, 기억하고, 집중하는 기초 이야기입니다.',
    '3': '아이 마음의 안전감 — 감정을 꺼내는 힘, 실수한 뒤 다시 일어서는 힘, 가정과 친구 곁의 온도에 대한 이야기입니다.',
    '4': '아이가 공부와 어떤 마음으로 마주하고 있는지에 대한 이야기입니다.'
  };
  /* 성인·부모의 세 영역은 아이가 아니라 ‘나’의 이야기로 읽습니다. */
  var ADULT_AREA_LEADS = {
    '1': '하루를 버티는 힘 — 잠과 피로, 집중과 쉼에 대한 이야기입니다.',
    '2': '마음의 안전감 — 혼자 버티는 감각, 감정을 꺼내는 일, 가족·부부 곁의 온도에 대한 이야기입니다.',
    '3': '삶의 방향과 다시 일어서는 힘 — 자존감, 목표, 작은 성취에 대한 이야기입니다.'
  };
  function areaLead(L, key) {
    if (L && L.key === 'adult') {
      var t = currentAdultType();
      if (t && t.leads && t.leads[String(key)]) return t.leads[String(key)];
      return ADULT_AREA_LEADS[String(key)] || '이 영역에서 떠올리신 나의 모습을 이야기로 정리해 보았습니다.';
    }
    return AREA_LEADS[String(key)] || '이 영역에서 보아 오신 모습을 이야기로 정리해 보았습니다.';
  }
  var STORY_ORDINALS = ['첫 번째 이야기', '두 번째 이야기', '세 번째 이야기', '네 번째 이야기'];
  var METHOD_MAIL_ONLY = '설문만 참여 · 결과지 받아보기';

  /* 2회차 심화 실천 — 영역·흐름별로 2회차에 한 걸음 더 나아가는 실천을 제안합니다. */
  var DEEP_TIPS = {
    '2': {
      calm: [
        '이번 주에는 아이가 스스로 설명한 순간을 한 번 적어 두세요. 설명은 이해를 굳히는 가장 좋은 연습입니다.',
        '잘하는 과목에서 조금 어려운 문제를 한 개 골라 함께 풀어 보세요.',
        '배운 것을 가족에게 5분 가르치는 시간을 주 1회 만들어 주세요.'
      ],
      watch: [
        '읽기 전에 제목과 그림으로 내용을 짐작하는 습관을 2주 더 이어 가 주세요.',
        '오답은 ‘왜 틀렸는지’ 한 줄로 적고, 같은 유형을 일주일 뒤 한 번 더 풀게 해 주세요.',
        '학습 시간을 20분에서 25분으로 아주 조금만 늘려 보세요. 한 번에 많이 늘리지 않습니다.'
      ],
      joint: [
        '하루 10분, 한 가지만 같은 시간에 합니다. 이번 주에는 ‘무엇을 했는지’만 확인해 주세요.',
        '읽기와 수 개념 가운데 아이가 덜 힘들어하는 쪽부터 순서를 정해 한 달 계획을 세워 주세요.',
        '협회 상담에서 정밀 검사가 필요한지 함께 판단하고, 다음 단계를 문서로 정리해 드립니다.'
      ]
    },
    '3': {
      calm: [
        '대화 시간을 지키는 것에 더해, 아이가 먼저 말을 꺼낸 순간을 놓치지 말고 그 자리에서 들어 주세요.',
        '가족이 하루 한 가지 고마운 일을 말하는 짧은 시간을 만들어 보세요.',
        '아이의 감정에 이름을 붙여 주는 연습을 이번 주에는 하루 두 번 해 보세요.'
      ],
      watch: [
        '질문을 ‘왜’ 대신 ‘어땠어’로 바꿔 보세요. 대답의 문이 조금 넓어집니다.',
        '잠드는 시간을 30분 앞당기는 일을 2주 더 이어 가 주세요.',
        '힘든 이야기가 나올 때 조언을 3초 미루고 ‘그랬구나’를 먼저 말해 보세요.'
      ],
      joint: [
        '자해·등교 거부·극단적인 표현이 다시 나오면 그날 바로 02-493-8899로 알려 주세요.',
        '아이와 함께 ‘안전한 사람 세 명’을 정해 적어 두세요. 위기에 누구를 찾을지 미리 정해 두는 일입니다.',
        '가정에서 혼자 감당하지 마시고, 협회 상담에서 가족이 함께 조정할 지점을 정리해 드립니다.'
      ]
    },
    '4': {
      calm: [
        '아이가 세운 계획을 지켰을 때, 결과가 아니라 ‘지킨 것’을 칭찬해 주세요.',
        '이번 주에는 아이가 좋아하는 분야로 30분 자유 탐색 시간을 주세요.',
        '한 달 목표를 아이와 함께 한 문장으로 적어 눈에 보이는 곳에 붙여 보세요.'
      ],
      watch: [
        '공부 시작 전 3분 준비를 계속 함께 해 주세요. 시작이 빨라지면 하루가 가벼워집니다.',
        '‘오늘 세 가지’ 목록을 아이가 직접 쓰게 해 주세요. 부모가 쓰면 남의 일이 됩니다.',
        '틀린 것을 ‘발견’이라고 부르는 말을 이번 주에도 계속 써 주세요.'
      ],
      joint: [
        '공부 이야기를 하지 않는 시간을 하루 30분 정해 두세요.',
        '아이가 잘하는 것으로 10분 성공 경험을 만들고, 그것을 곧바로 공부와 연결하지 마세요.',
        '협회 상담에서 학습 격차가 시작된 지점과 회복 순서를 함께 정리합니다.'
      ]
    }
  };

  /* 성인·부모의 2회차 심화 실천 — 아이가 아니라 나를 위해 한 걸음 더. */
  var ADULT_DEEP_TIPS = {
    '1': {
      calm: [
        '이번 주에는 잘 잔 날의 다음 날 컨디션을 한 줄 적어 보세요. 리듬이 눈에 보이면 지키기 쉬워집니다.',
        '쉬는 시간에 함께 하던 일을 하나씩 줄여 보세요. 비워야 회복됩니다.',
        '주말에는 30분 걷기로 몸을 깨워 주세요.'
      ],
      watch: [
        '잠들기 한 시간 전 휴대폰을 다른 방에 두는 일을 2주 더 이어 가 주세요.',
        '할 일 목록을 세 개로 줄이고, 못 한 일은 내일로 옮기세요.',
        '피로가 심한 날은 20분 낮잠을 일부러 넣어 보세요.'
      ],
      joint: [
        '이번 주는 “덜 하기”를 목표로 삼아 보세요. 하나를 비우는 것이 회복입니다.',
        '가족에게 부탁할 일 하나를 구체적으로 정해 말해 보세요.',
        '협회 상담에서 번아웃 회복 순서를 함께 정리합니다.'
      ]
    },
    '2': {
      calm: [
        '대화 시간을 지키는 것에 더해, 서운한 일을 그날 한 번 꺼내는 연습을 해 보세요.',
        '배우자와 역할을 한 번 점검해 보세요. 바뀐 형편은 말해야 반영됩니다.',
        '가족에게 고마운 말을 하루 한 번 전해 보세요.'
      ],
      watch: [
        '듣기와 조언을 나눠 달라고 말해 보세요. 대화의 온도가 달라집니다.',
        '자녀에게 조언을 3초 미루고 “그랬구나”를 먼저 말해 보세요.',
        '갈등이 반복되는 주제를 적어 보고, 이번 주에 하나만 차분히 꺼내 보세요.'
      ],
      joint: [
        '폭력·위협이 다시 있으면 그날 바로 112·1366에 알려 주세요.',
        '안전한 장소와 연락할 사람 세 명을 적어 두세요.',
        '가족·부부 상담으로 이어 갈 자리를 협회 상담에서 함께 정리합니다.'
      ]
    },
    '3': {
      calm: [
        '해낸 일 기록을 이번 주에도 이어 가 주세요.',
        '해 보고 싶은 일 하나를 이번 달 안에 끝낼 크기로 쪼개 보세요.',
        '잘하는 것을 누군가에게 보여 줄 자리를 한 번 만들어 보세요.'
      ],
      watch: [
        '10분 시작 규칙을 2주 더 이어 가세요.',
        '눈치 보며 삼킨 말을 이번 주에 한 번은 꺼내 보세요.',
        '스스로 칭찬하는 말을 하루 한 번 소리 내어 해 보세요.'
      ],
      joint: [
        '오늘 해낸 작은 일 하나를 적고 스스로 칭찬해 주세요.',
        '도움을 청하는 연습을 이번 주에 한 번 해 보세요.',
        '협회 상담에서 자존감 회복 순서를 함께 세웁니다.'
      ]
    }
  };

  function deepTipsOf(levelKey, areaKey) {
    if (levelKey === 'adult') {
      var t = currentAdultType();
      if (t && t.tips && t.tips[String(areaKey)]) return t.tips[String(areaKey)];
      return ADULT_DEEP_TIPS[String(areaKey)] || {};
    }
    return DEEP_TIPS[String(areaKey)] || {};
  }

  var INDEX_ROWS = [
    { key: 'anxiety', name: '불안지수', sub: '낮을수록 편안', good: 'low' },
    { key: 'stability', name: '마음 안정지수', sub: '높을수록 안정', good: 'high' },
    { key: 'focus', name: '학습·집중지수', sub: '높을수록 집중 잘 됨', good: 'high' },
    { key: 'confidence', name: '자신감·회복지수', sub: '높을수록 다시 일어서는 힘', good: 'high' }
  ];
  var ADULT_INDEX_ROWS = [
    { key: 'anxiety', name: '불안지수', sub: '낮을수록 편안', good: 'low' },
    { key: 'stability', name: '마음 안정지수', sub: '높을수록 안정', good: 'high' },
    { key: 'focus', name: '집중·에너지지수', sub: '높을수록 힘이 있음', good: 'high' },
    { key: 'confidence', name: '자신감·회복지수', sub: '높을수록 다시 일어서는 힘', good: 'high' }
  ];
  function idxRows(L) { return (L && L.key === 'adult') ? ADULT_INDEX_ROWS : INDEX_ROWS; }

  function fmtIndex(v) { return (v === null || v === undefined) ? '—' : String(v); }

  function barClass(score, good) {
    if (score === null || score === undefined) return 'is-none';
    if (score === 50) return 'is-even';
    var goodSide = good === 'low' ? (score < 50) : (score > 50);
    return goodSide ? 'is-good' : 'is-warn';
  }

  /* 보통(50점) 기준선 막대 그래프 */
  function indexChart(b) {
    var cur = b.indexes || {};
    var prev = b.prev || null;
    var rows = '', aria = [];
    idxRows(b.L).forEach(function (r) {
      var v = cur[r.key];
      var pv = prev ? prev[r.key] : null;
      var has = v !== null && v !== undefined;
      var width = has ? Math.max(v, 2) : 0;
      var diff = '';
      if (has) diff = v === 50 ? '보통' : (v > 50 ? '평균보다 ' + (v - 50) + '점 높음' : '평균보다 ' + (50 - v) + '점 낮음');
      rows += '<div class="idx-row">' +
        '<div class="idx-name">' + r.name + '<small>' + r.sub + '</small></div>' +
        '<div class="idx-track">' +
          '<span class="idx-mid" aria-hidden="true"></span>' +
          (has ? '<span class="idx-bar ' + barClass(v, r.good) + '" style="width:' + width + '%"></span>' : '') +
          ((pv !== null && pv !== undefined) ? '<span class="idx-prev" style="left:' + pv + '%" title="지난 회차 ' + pv + '점"></span>' : '') +
        '</div>' +
        '<div class="idx-value"><strong>' + fmtIndex(v) + '</strong><span>' + diff + '</span></div>' +
      '</div>';
      aria.push(r.name + ' ' + (has ? v + '점' : '응답 없음') + ((pv !== null && pv !== undefined) ? ', 지난 회차 ' + pv + '점' : ''));
    });
    return '<section class="idx-chart" role="img" aria-label="보통 50점 기준 네 지수: ' + esc(aria.join(' / ')) + '">' +
      '<div class="idx-chart-head">' +
        '<p class="idx-chart-title">네 가지 지수, 보통(50점)과 견주어 보기</p>' +
        '<p class="idx-chart-note">가운데 굵은 선 = 보통(50점)</p>' +
      '</div>' +
      rows +
      '<div class="idx-legend">' +
        '<span><i class="lg-bar"></i>지금 점수</span>' +
        ((prev && prev.at) ? '<span><i class="lg-prev"></i>지난 회차</span>' : '') +
        '<span>50점을 넘으면 그 지수가 평균보다 큽니다</span>' +
      '</div>' +
    '</section>';
  }

  /* 1회차 대비 변화 */
  function compareHtml(b) {
    var prev = b.prev, cur = b.indexes || {};
    if (!prev) return '';
    var items = [], improved = 0, worsened = 0, flat = 0;
    idxRows(b.L).forEach(function (r) {
      var now = cur[r.key], then = prev[r.key];
      if (now === null || now === undefined || then === null || then === undefined) return;
      var d = now - then;
      var better = r.good === 'low' ? d < 0 : d > 0;
      var cls = d === 0 ? 'is-flat' : (better ? 'is-good' : 'is-warn');
      if (d === 0) flat++; else if (better) improved++; else worsened++;
      var dText = d === 0 ? '변화 없음' : ((d > 0 ? '+' : '−') + Math.abs(d) + '점');
      items.push('<li><span class="cl-name">' + r.name + '</span>' +
        '<span class="cl-num">' + then + ' → <strong>' + now + '</strong></span>' +
        '<span class="cl-delta ' + cls + '">' + dText + '</span></li>');
    });
    if (!items.length) return '';
    var para;
    if (improved && !worsened) {
      para = '좋아진 지수가 ' + improved + '가지입니다. 작은 실천이 이어진 결과로 보입니다. 이 흐름을 끊지 않도록 이번 주에는 한 가지만 더해 보세요.';
    } else if (improved > worsened) {
      para = '좋아진 지수가 ' + improved + '가지, 조금 더 살펴볼 지수가 ' + worsened + '가지입니다. 좋아진 곳을 먼저 인정해 주시고, 힘든 곳은 서두르지 않고 함께 보겠습니다.';
    } else if (worsened && !improved) {
      para = '이번 주는 지난 회차보다 아이가 더 힘들었던 것으로 보입니다. 점수가 오른 것은 아이의 문제가 아니라, 그만큼 이번 주의 모습을 솔직하게 적어 주셨다는 뜻이기도 합니다. 혼자 감당하지 마시고 대면상담으로 이어 가시길 권합니다.';
    } else {
      para = '지난 회차와 비슷한 흐름입니다. 변화가 더디게 느껴져도, 같은 자리를 지키고 있다는 것 자체가 아이에게는 안전한 바탕이 됩니다.';
    }
    return '<section class="letter-compare">' +
      '<p class="lc-compare-eyebrow">지난 회차와 견주어 보면</p>' +
      '<h2>' + (prev.date ? esc(prev.date) + ' 1회차 대비 이번 회차' : '1회차 대비 이번 회차') + '</h2>' +
      '<ul class="compare-list">' + items.join('') + '</ul>' +
      '<p>' + esc(para) + '</p>' +
    '</section>';
  }

  /* ── 회차별 변화 그래프 (2026-12-03) ─────────────────────
     저장된 회차 기록(localStorage)을 모두 읽어 지수마다
     1회차 → 2회차 → … 로 어떻게 달라졌는지 순수 SVG로 그립니다.
     인쇄·PDF에서도 그래프가 깨지지 않도록 이미지 대신 SVG 요소와 글자로만 그립니다. */
  var TREND_MAX = 6;
  var TREND_GOOD = '#2F6B4F';
  var TREND_WARN = '#C0603A';
  var TREND_FLAT = '#9A8574';
  var TREND_LINE = '#7E9688';

  function trendRounds(b) {
    if (!b || !b.L) return [];
    var st = roundStore();
    var p = state.roundKey ? st.profiles[state.roundKey] : null;
    var list = (p && p.rounds) ? p.rounds.slice(0) : [];
    /* 대상(초·중·고·성인)이 섞이면 지수의 뜻이 달라지므로 같은 구분끼리만 잇습니다. */
    list = list.filter(function (r) { return r && r.level === b.L.key; });
    if (list.length > TREND_MAX) list = list.slice(-TREND_MAX);
    return list;
  }

  function shortDate(d) { return String(d || '').replace(/-/g, '.'); }

  /* 0~100 지수를 그래프 높이(24~64)로 옮깁니다. */
  function trendY(v) {
    var n = Math.max(0, Math.min(100, Number(v)));
    return 64 - n * 0.4;
  }
  function trendX(i, n) {
    return n <= 1 ? 150 : 16 + i * (268 / (n - 1));
  }

  function trendCardHtml(row, rounds) {
    var n = rounds.length;
    var pts = [], last = null;
    rounds.forEach(function (r, i) {
      var v = r[row.key];
      if (v === null || v === undefined || isNaN(v)) { pts.push(null); return; }
      v = Number(v);
      pts.push({ i: i, v: v, step: (last === null ? null : v - last) });
      last = v;
    });
    var have = pts.filter(Boolean);
    if (!have.length) return '';
    var now = have[have.length - 1].v;
    var prev = have.length > 1 ? have[have.length - 2].v : null;
    var lastIdx = have[have.length - 1].i;
    var d = prev === null ? null : now - prev;
    var better = d === null ? null : (row.good === 'low' ? d < 0 : d > 0);
    var badgeCls = (d === null || d === 0) ? 'is-flat' : (better ? 'is-good' : 'is-warn');
    var badge = d === null ? '첫 기록'
      : d === 0 ? '변화 없음'
        : ((d > 0 ? '▲' : '▼') + ' ' + Math.abs(d) + ' · ' + (better ? '좋아짐' : '살펴봄'));

    var segs = [], cur = [];
    pts.forEach(function (p) {
      if (!p) { if (cur.length) segs.push(cur); cur = []; return; }
      cur.push(p);
    });
    if (cur.length) segs.push(cur);

    var aria = row.name + ' 회차별 추이: ' + rounds.map(function (r, i) {
      var v = r[row.key];
      return (i + 1) + '회차 ' + ((v === null || v === undefined) ? '응답 없음' : v + '점');
    }).join(', ');

    var svg = '<svg class="it-svg" viewBox="0 0 300 88" role="img" aria-label="' + esc(aria) + '">' +
      '<line x1="14" y1="64" x2="286" y2="64" stroke="rgba(70,54,42,.16)" stroke-width="1"/>' +
      '<line x1="14" y1="24" x2="286" y2="24" stroke="rgba(70,54,42,.07)" stroke-width="1"/>' +
      '<line x1="14" y1="44" x2="286" y2="44" stroke="rgba(59,82,73,.26)" stroke-width="1" stroke-dasharray="3 4"/>';

    segs.forEach(function (seg) {
      if (seg.length < 2) return;
      var line = seg.map(function (p) { return trendX(p.i, n).toFixed(1) + ',' + trendY(p.v).toFixed(1); });
      svg += '<path d="M' + line.join(' L') + ' L' + trendX(seg[seg.length - 1].i, n).toFixed(1) +
        ',64 L' + trendX(seg[0].i, n).toFixed(1) + ',64 Z" fill="rgba(126,150,136,.13)" stroke="none"/>';
      svg += '<polyline fill="none" stroke="' + TREND_LINE + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="' +
        line.join(' ') + '"/>';
    });

    pts.forEach(function (p) {
      if (!p) return;
      var x = trendX(p.i, n), y = trendY(p.v);
      var col = (p.step === null || p.step === 0) ? TREND_FLAT
        : ((row.good === 'low' ? p.step < 0 : p.step > 0) ? TREND_GOOD : TREND_WARN);
      var isLast = p.i === lastIdx;
      svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (isLast ? 4.4 : 3.1) +
        '" fill="' + col + '" stroke="#FFFCF7" stroke-width="1.4"/>';
      var anchor = p.i === 0 ? 'start' : (p.i === n - 1 ? 'end' : 'middle');
      var tx = p.i === 0 ? Math.max(10, x - 1) : (p.i === n - 1 ? Math.min(292, x + 1) : x);
      svg += '<text x="' + tx.toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" text-anchor="' + anchor +
        '" font-size="9.5" font-weight="' + (isLast ? '700' : '600') + '" fill="#3A3A34">' + p.v + '</text>';
      svg += '<text x="' + x.toFixed(1) + '" y="79" text-anchor="' + anchor +
        '" font-size="8.2" fill="#8A7A6C">' + (p.i + 1) + '회차</text>';
    });

    return '<div class="it-card">' +
      '<div class="it-head">' +
        '<span class="it-name">' + esc(row.name) + '<small>' + esc(row.sub) + '</small></span>' +
        '<span class="it-now">' + now + '</span>' +
        '<span class="it-badge ' + badgeCls + '">' + badge + '</span>' +
      '</div>' + svg + '</div>';
  }

  function trendChartHtml(b, rounds) {
    var cards = '';
    idxRows(b.L).forEach(function (row) {
      var c = trendCardHtml(row, rounds);
      if (c) cards += c;
    });
    if (!cards) return '';
    var first = rounds[0] || {}, last = rounds[rounds.length - 1] || {};
    var when = [shortDate(first.date), shortDate(last.date)].filter(Boolean).join(' → ');
    return '<section class="idx-trend">' +
      '<div class="idx-trend-head">' +
        '<p class="idx-trend-title">회차별 변화, 한눈에 보기</p>' +
        '<p class="idx-trend-note">' + esc(when) + ' · ' + rounds.length + '회 기록</p>' +
      '</div>' +
      '<div class="it-grid">' + cards + '</div>' +
      '<div class="it-legend">' +
        '<span><i class="lg-dot is-good"></i>좋아진 회차</span>' +
        '<span><i class="lg-dot is-warn"></i>더 살펴볼 회차</span>' +
        '<span><i class="lg-dot is-flat"></i>변화 없음</span>' +
        '<span>불안지수는 내려갈 때, 나머지는 올라갈 때 초록색입니다</span>' +
      '</div>' +
    '</section>';
  }

  /* ── 성장 흐름 카드 — 회차가 쌓인 만큼 ‘지금 흐름 → 대화 → 작은 실천’ ── */
  var GROW_TALK = {
    kid: {
      anxiety: ['요즘 마음이 제일 무거워지는 게 언제인지 살짝 알려 줄래?',
        '걱정되는 일이 있을 때 몸이 먼저 아픈 적은 없었어?'],
      stability: ['요즘 집에서 마음이 제일 편한 순간은 언제야?',
        '엄마·아빠랑 이야기할 때 어떤 때가 제일 좋아?'],
      focus: ['공부하다가 머리에 잘 안 들어오는 날은 어떤 날이야?',
        '집중이 잘 되는 자리나 시간이 따로 있어?'],
      confidence: ['잘 안 됐을 때 “그래도 다시 해 볼래” 하는 마음이 든 때가 있었어?',
        '요즘 스스로 “이건 내가 잘했어” 싶은 게 뭐가 있어?']
    },
    adult: {
      anxiety: ['요즘 나를 가장 지치게 하는 건 무엇인지, 오늘 한 줄로 적어 볼까요?',
        '마음이 무거울 때 나는 누구에게, 어떻게 이야기하고 있나요?'],
      stability: ['요즘 나를 편안하게 해 주는 사람이나 장소는 어디인가요?',
        '하루 중 온전히 쉬었다고 느끼는 순간은 언제였나요?'],
      focus: ['내 에너지가 가장 올라오는 시간은 언제인지 살펴보셨나요?',
        '해야 할 일이 많을 때 무엇부터 손에 잡히는 편인가요?'],
      confidence: ['최근에 “내가 해냈다”고 느낀 일은 무엇이었나요?',
        '스스로를 칭찬해 본 게 언제였는지 기억나시나요?']
    }
  };
  var GROW_AREA_TALK = {
    kid: {
      '2': ['숙제하다가 막힐 때 어떤 기분이 드는지 들려줄래?', '요즘 가장 재미있게 하는 공부는 뭐야?'],
      '3': ['오늘 속상한 일이 있었으면, 어떻게 풀었는지 들려줄래?', '기분이 크게 상했을 때 어떻게 하면 좀 나아지는지 알아?'],
      '4': ['요즘 네가 제일 잘하고 싶은 건 뭐야?', '“한번 해 볼래” 하는 마음이 드는 건 어떤 때야?']
    },
    adult: {
      '1': ['요즘 잠은 어떤지, 아침에 일어날 때 몸이 어떤지 이야기해 볼까요?', '오늘 나를 위해 10분을 낸다면 무엇을 하고 싶나요?'],
      '2': ['요즘 가족과의 대화에서 서운했던 순간이 있었나요?', '집 안에서 내 이야기를 들어 주는 사람이 있다고 느끼나요?'],
      '3': ['요즘 “이 나이에 무슨” 하고 접어 둔 일이 있나요?', '내가 잘하는 것과 좋아하는 것을 한 가지씩 적어 볼까요?']
    }
  };

  function growthCardHtml(b, rounds) {
    var adult = b.L && b.L.key === 'adult';
    var rows = idxRows(b.L);
    var cur = b.indexes || {};
    var first = rounds[0] || {};
    var spanN = rounds.length;
    var moved = [];
    rows.forEach(function (r) {
      var a = first[r.key], z = cur[r.key];
      if (a === null || a === undefined || z === null || z === undefined) return;
      var d = z - a;
      if (!d) return;
      moved.push({ row: r, from: a, to: z, d: d, good: (r.good === 'low' ? d < 0 : d > 0) });
    });
    function mv(m) {
      return '<strong>' + esc(m.row.name) + ' ' + m.from + '점 → ' + m.to + '점</strong>';
    }
    function top(list) {
      return list.slice(0).sort(function (a, c) { return Math.abs(c.d) - Math.abs(a.d); }).slice(0, 2).map(mv).join(', ');
    }
    var ups = moved.filter(function (m) { return m.good; });
    var downs = moved.filter(function (m) { return !m.good; });
    var lead = (spanN > 2
      ? '1회차부터 지금까지 ' + spanN + '번의 기록을 나란히 놓고 보면, '
      : '1회차와 이번 회차를 나란히 놓고 보면, ');
    var upText = ups.length ? top(ups) + '처럼 좋아진 흐름이 있습니다.' : '';
    var downText = downs.length ? top(downs) + '은 아직 마음이 더 필요한 대목입니다.' : '';
    var summary;
    if (ups.length && !downs.length) {
      summary = lead + upText + ' 지금의 작은 실천이 ' + (adult ? '나에게' : '아이에게') +
        ' 닿고 있다는 뜻입니다. 무리하게 더하지 말고 이 리듬을 지켜 주세요.';
    } else if (ups.length && downs.length) {
      summary = lead + upText + ' ' + downText + ' 좋아진 곳을 먼저 인정해 주시고, 남은 곳은 서두르지 않고 함께 보겠습니다.';
    } else if (downs.length) {
      summary = lead + downText + ' 지난 기록보다 힘든 시기를 지나고 있을 수 있습니다. 점수는 ' +
        (adult ? '나를' : '아이를') + ' 평가한 것이 아니라 그만큼 솔직하게 적어 주셨다는 뜻이기도 합니다. 오늘은 아래 대화 하나부터 가볍게 꺼내 보세요.';
    } else {
      summary = lead + '지수가 크게 흔들리지 않고 같은 자리를 지키고 있습니다. 변화가 더디게 느껴져도, 이 자체가 안전한 바탕이 됩니다.';
    }

    var watch = b.areas.filter(function (o) { return o.r.n > 0 && o.r.band && o.r.band !== 'calm'; });
    watch.sort(function (a, c) { return (a.r.band === 'joint' ? 0 : 1) - (c.r.band === 'joint' ? 0 : 1); });
    var points = watch.slice(0, 2).map(function (o) {
      var f = (o.r.flagged && o.r.flagged.length) ? String(o.r.flagged[0].q || '').replace(/[.]$/, '') : '';
      var short = BANDS[o.r.band].short;
      var tail = f ? ((/[.!?]$/.test(short) ? ' ' : '. ') + '“' + f + '”') : '';
      return '<li><strong>' + esc(o.area.title) + '</strong> — <span>' + esc(short) + esc(tail) + '</span></li>';
    });
    if (!points.length) {
      points = ['<li><strong>지금의 좋은 흐름</strong> — <span>세 영역 모두 편안한 자리에 있습니다. 이 리듬을 지켜 주세요.</span></li>'];
    }

    var weakest = null;
    rows.forEach(function (r) {
      var v = cur[r.key];
      if (v === null || v === undefined) return;
      var well = r.good === 'low' ? 100 - v : v;
      if (!weakest || well < weakest.well) weakest = { row: r, well: well };
    });
    var bank = adult ? GROW_TALK.adult : GROW_TALK.kid;
    var areaBank = adult ? GROW_AREA_TALK.adult : GROW_AREA_TALK.kid;
    var areaKey = watch.length ? String(watch[0].area.key) : '';
    var q1 = (weakest && bank[weakest.row.key]) ? bank[weakest.row.key][0] : '';
    var why1 = weakest ? (weakest.row.name + '가 지금 가장 먼저 돌봄이 필요한 자리라서') : '';
    var q2 = (areaKey && areaBank[areaKey]) ? areaBank[areaKey][0] : '';
    var why2 = watch.length ? (watch[0].area.title + '에서 함께 들여다볼 대목이 보여서') : '지금의 좋은 흐름을 이어 가려고';
    if (!q2) {
      q2 = (weakest && bank[weakest.row.key]) ? bank[weakest.row.key][1] : '';
      why2 = '이번 기록에서 함께 살펴볼 지수라서';
    }
    var qHtml = '';
    if (q1) qHtml += '<li><p class="gc-quote">“' + esc(q1) + '”</p><span class="gc-why">' + esc(why1) + '</span></li>';
    if (q2) qHtml += '<li><p class="gc-quote">“' + esc(q2) + '”</p><span class="gc-why">' + esc(why2) + '</span></li>';

    var sols = [];
    var order = watch.concat(b.areas.filter(function (o) { return o.r.n > 0 && watch.indexOf(o) === -1; }));
    order.forEach(function (o) {
      if (sols.length >= 2) return;
      var band = o.r.n ? (o.r.band || 'watch') : 'watch';
      var deep = deepTipsOf(b.L.key, o.area.key)[band] || [];
      var home = ((b.L.solutions[String(o.area.key)] || {})[band] || {}).home || [];
      var tip = deep[0] || home[0];
      if (!tip) return;
      if (sols.some(function (s) { return s.text === tip; })) return;
      sols.push({ area: o.area.title, text: tip });
    });
    if (!sols.length) {
      sols.push({ area: '오늘의 작은 실천', text: '잠들기 전, 오늘 ' + (adult ? '나' : '아이') + '가 잘한 일 한 가지를 함께 떠올려 보세요.' });
    }
    var solHtml = sols.map(function (s) {
      return '<li><span class="gc-area">' + esc(s.area) + '</span><p>' + esc(s.text) + '</p></li>';
    }).join('');

    return '<section class="grow-card">' +
      '<p class="gc-eyebrow">🌱 성장 흐름으로 미리 가늠해 보는 지금</p>' +
      '<h2 class="gc-title">' + (adult ? '나와 나누는 대화 &amp; 작은 솔루션' : '부모님 대화 &amp; 작은 솔루션') + '</h2>' +
      '<div class="gc-block">' +
        '<h3>지금 흐름 미리 가늠</h3>' +
        '<p class="gc-summary">' + summary + '</p>' +
        '<p class="gc-sub">앞으로 살필 포인트</p>' +
        '<ul class="gc-points">' + points.join('') + '</ul>' +
      '</div>' +
      '<div class="gc-block gc-talk">' +
        '<h3>' + (adult ? '스스로에게 건네는 질문' : '부모님과 나눌 대화 질문') + '</h3>' +
        '<ol class="gc-qlist">' + qHtml + '</ol>' +
      '</div>' +
      '<div class="gc-block gc-sol">' +
        '<h3>오늘부터 해볼 작은 솔루션</h3>' +
        '<ul class="gc-slist">' + solHtml + '</ul>' +
      '</div>' +
      '<p class="gc-note">지금의 표시는 ' + (adult ? '나를' : '아이를') + ' 평가한 점수가 아니라, 어디를 함께 살펴보면 좋을지 알려 주는 작은 이정표입니다.</p>' +
    '</section>';
  }

  function listHtml(items) {
    return items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
  }

  /* ── 편지 본문 심화 문구 (assets/survey-letter.js) ─────── */
  var INK = (typeof window !== 'undefined' && window.CJ_LETTER) || {};
  function inkIntro(levelKey) {
    if (levelKey === 'adult') {
      var t = currentAdultType();
      if (t && t.ink && t.ink.intro) return t.ink.intro;
    }
    return ((INK.intro || {})[levelKey]) || [];
  }
  function inkDepth(levelKey, areaKey, band) {
    if (levelKey === 'adult') {
      var at = currentAdultType();
      var own = at && at.ink && at.ink.depth && at.ink.depth[String(areaKey)];
      if (own) return own[band] || null;
    }
    var lv = (INK.depth || {})[levelKey] || {};
    var ar = lv[String(areaKey)] || {};
    return ar[band] || null;
  }
  function inkRound2(levelKey) {
    if (levelKey === 'adult') {
      var t = currentAdultType();
      if (t && t.ink && t.ink.round2) return t.ink.round2;
    }
    return ((INK.round2 || {})[levelKey]) || {};
  }
  function paraHtml(list) {
    return (list || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
  }

  /* 2회차 편지: 좋아진 지수를 먼저 구체적으로 칭찬하고, 남은 지점은 한 단계 깊게 */
  function round2Html(b) {
    var prev = b.prev, cur = b.indexes || {};
    if (!prev) return '';
    var ink = inkRound2(b.L && b.L.key);
    var praise = [], hold = [], flat = false;
    idxRows(b.L).forEach(function (r) {
      var now = cur[r.key], then = prev[r.key];
      if (now === null || now === undefined || then === null || then === undefined) return;
      var d = now - then;
      var better = r.good === 'low' ? d < 0 : d > 0;
      var num = '<span class="lr2-num">' + then + '점 → <strong>' + now + '점</strong>' +
        '<em class="' + (d === 0 ? 'is-flat' : better ? 'is-good' : 'is-warn') + '">' +
        (d === 0 ? '변화 없음' : (d > 0 ? '+' : '−') + Math.abs(d) + '점') + '</em></span>';
      if (d !== 0 && better) {
        praise.push('<li><span class="lr2-name">' + r.name + '</span>' + num +
          '<p>' + esc((ink.praise || {})[r.key] || '좋아진 흐름이 이어지고 있습니다.') + '</p></li>');
      } else {
        if (d === 0) flat = true;
        var holdText = d === 0 ? (ink.flat || {})[r.key] : (ink.hold || {})[r.key];
        hold.push('<li><span class="lr2-name">' + r.name + '</span>' + num +
          '<p>' + esc(holdText || '이번 주에는 이 지수를 조금 더 살펴보면 좋겠습니다.') + '</p></li>');
      }
    });
    if (!praise.length && !hold.length) return '';
    var remain = [];
    b.areas.forEach(function (o) {
      if (!o.r.n || o.r.band === 'calm') return;
      var deep = deepTipsOf(b.L && b.L.key, o.area.key)[o.r.band] || [];
      remain.push('<li><strong>' + esc(o.area.title) + '</strong>' +
        (deep[0] ? '<span>' + esc(deep[0]) + '</span>' : '') + '</li>');
    });
    var html = '<section class="letter-round2">' +
      '<p class="lr2-eyebrow">' + ((b.round && b.round > LIMIT) ? '이어지는 편지' : '두 번째 편지') + ' · 지난 회차와 견주어</p>' +
      '<h2>' + (praise.length ? '좋아진 곳부터 먼저 말씀드립니다' : '이번에는 같은 자리를 지키고 있습니다') + '</h2>';
    if (praise.length) {
      html += '<ul class="lr2-list">' + praise.join('') + '</ul>';
    } else {
      html += '<p class="lr2-plain">이번 회차에는 지수가 크게 오르내리지 않았습니다. 변화가 더디게 느껴지셔도, 같은 자리를 지키고 있다는 것 자체가 ' + (b.L && b.L.key === 'adult' ? '버티는 힘입니다.' : '아이에게는 안전한 바탕이 됩니다.') +
        (flat ? '' : ' 이번 주에는 아래 남은 지점부터 천천히 함께 보겠습니다.') + '</p>';
    }
    if (hold.length) html += '<h3 class="lr2-sub">아직 마음을 더 써 볼 지수</h3><ul class="lr2-list lr2-list--hold">' + hold.join('') + '</ul>';
    if (remain.length) html += '<h3 class="lr2-sub">남은 지점, 한 걸음 더</h3><ul class="lr2-deep">' + remain.join('') + '</ul>';
    if (ink.deeper) html += '<p class="lr2-close">' + esc(ink.deeper) + '</p>';
    html += '</section>';
    return html;
  }

  /* 편지·결과지가 어떤 연구와 현장 경험을 바탕으로 만들어졌는지 밝히는 안내 (2026-12-03) */
  function letterSourceHtml(adult) {
    return '<p class="letter-src">' + (adult
      ? '이 편지는 실행기능·사회정서학습(SEL)·회복탄력성 등 교육·심리 발달 연구와 상담 경험을 바탕으로 구성되었습니다. 의학적 진단이 아닌 나와 가정의 이해와 동행을 위한 성장 안내입니다.'
      : '이 편지는 실행기능·사회정서학습(SEL)·회복탄력성 등 교육·발달심리 연구와 현장 상담 경험을 바탕으로 구성되었습니다. 의학적 진단이 아닌 가정 내 이해와 동행을 위한 성장 안내입니다.') + '</p>';
  }

  function renderReport(b) {
    var res = $('#sv-result');
    var L = b.L;
    var f = b.f;
    var r = state.reservation;
    var method = f.method || '';
    var round = b.round || 1;
    var cap = b.cap || LIMIT;
    var extra = b.extra || 0;
    var adult = L.key === 'adult';
    var toLine = f.guardian
      ? esc(f.guardian) + ' 님께'
      : (f.name ? esc(f.name) + (adult ? ' 님께' : ' 학생의 보호자님께') : (adult ? '나를 돌보는 분께' : '보호자님께'));
    var whenText = (r && r.dateLabel) ? (r.dateLabel + (r.time ? ' ' + r.time : '')) : (f.when || '');

    var html = '';
    html += '<article class="report-sheet" id="report-sheet">';

    /* 머리 */
    html += '<header class="rp-head">' +
      '<div class="rp-brand">' +
        '<svg class="rp-brand-mark" viewBox="0 0 64 64" aria-hidden="true">' +
          '<path d="M32 50c0-13 6-21 18-25-1 14-7 22-18 25z" fill="#4E6B5E"/>' +
          '<path d="M32 50c0-9-5-16-15-19 1 11 6 17 15 19z" fill="#C67D53"/>' +
          '<path d="M32 50V30" stroke="#3B5249" stroke-width="2.4" stroke-linecap="round"/>' +
        '</svg>' +
        '<span><strong>참인재미래교육협회</strong><small>CHAMINJAE FUTURE EDUCATION ASSOCIATION</small></span>' +
      '</div>' +
      '<div class="rp-doc">' +
        '<strong>나눔 상담 · 결과지 편지</strong>' +
        '<span>접수번호 ' + esc(b.ref) + '</span>' +
      '</div>' +
    '</header>';

    /* 메일 전송 상태 (상단) */
    html += '<p class="rp-mail" id="report-mail-top" hidden></p>';

    /* 편지지 위쪽의 작은 정보 */
    html += '<dl class="letter-meta">';
    if (adult) {
      var adultName = [f.name || f.guardian, f.interest].filter(Boolean).join(' · ');
      if (adultName) html += '<div><dt>성함</dt><dd>' + esc(adultName) + '</dd></div>';
    } else {
      if (f.guardian) {
        html += '<div><dt>신청자</dt><dd>' + esc(f.guardian) + (f.relation ? ' (' + esc(f.relation) + ')' : '') + '</dd></div>';
      }
      if (f.name) {
        html += '<div><dt>학생</dt><dd>' + esc([f.name, f.grade, f.school].filter(Boolean).join(' · ')) + '</dd></div>';
      }
    }
    if (whenText) html += '<div><dt>예약 일시</dt><dd>' + esc(whenText) + '</dd></div>';
    html += '<div><dt>구분</dt><dd>' + esc(L.name) + '</dd></div>';
    if (method) html += '<div><dt>희망 상담 방식</dt><dd>' + esc(method) + '</dd></div>';
    html += '<div><dt>회차</dt><dd>' + round + '회차 / 총 ' + cap + '회' +
      (extra > 0 ? ' · 기본 2회 + 추가 ' + extra + '회' : '') +
      (b.prev && b.prev.date ? ' · 전회 ' + esc(b.prev.date) : '') + '</dd></div>';
    html += '<div><dt>작성일</dt><dd>' + esc(b.date) + '</dd></div>';
    html += '</dl>';

    if (round >= cap) {
      html += '<p class="letter-round">마지막 온라인 회차 · ' + cap + '회 중 ' + round + '회</p>';
    } else {
      html += '<p class="letter-round">' + round + '회차 · 온라인 편지글 총 ' + cap + '회 중 ' + round + '회</p>';
    }

    /* ── 편지 ─────────────────────────────────────────── */
    html += '<div class="letter">';
    html += '<p class="letter-date">' + esc(b.date) + '</p>';
    html += '<p class="letter-to">' + toLine + '</p>';
    var repeatTitle = (round > LIMIT) ? '이어지는 편지' : '두 번째 편지';
    html += '<h1 class="letter-title">' + (adult
      ? (round >= LIMIT ? '한 걸음 더 가까이,<br>나를 돌보는 ' + repeatTitle : '나의 지금을 함께 돌아보는<br>첫 번째 편지')
      : (round >= LIMIT ? '한 걸음 더 가까워진 마음,<br>' + repeatTitle : '아이의 지금을 함께 이해하는<br>첫 번째 편지')) + '</h1>';
    html += '<p class="letter-kicker">' + esc(L.name) + ' · 나눔 상담 사전 기초 설문 · ' + round + '회차' +
      (round >= cap ? ' (마지막 온라인 회차)' : '') + '</p>';

    html += '<div class="letter-prose">' +
      '<p>안녕하세요. 참인재미래교육협회입니다.</p>' +
      (round >= LIMIT
        ? (adult
          ? '<p>지난 회차에 보내 주신 편지, 잘 읽었습니다. 다시 마음을 내어 주신 것만으로도 나를 잘 돌보고 있다는 뜻입니다.</p>' +
            '<p>이번 답변을 지난 회차와 나란히 놓고 읽어 보았습니다. 좋아진 곳은 그대로 짚어 드리고, 아직 더 살펴볼 곳은 서두르지 않고 함께 보겠습니다.</p>'
          : '<p>지난 회차에 보내 주신 편지, 잘 읽어 주셨습니다. 오늘 다시 마음을 내어 주신 것만으로도 아이에게는 큰 힘이 됩니다.</p>' +
            '<p>이번 답변을 지난 회차와 나란히 놓고 읽어 보았습니다. 좋아진 곳은 그대로 짚어 드리고, 아직 더 살펴볼 곳은 서두르지 않고 함께 보겠습니다.</p>')
        : (adult
          ? '<p>오늘 이 설문에 마음을 내어 주신 것만으로도 이미 큰 걸음이었습니다. 하루하루를 챙기며 살아온 시간 속에서 잠시 나를 돌아볼 자리를 내어 주셨습니다. 답을 고르시는 동안 마음이 무거워지는 순간도 있으셨을 것입니다. 그 마음까지 함께 받아 두었습니다.</p>'
          : '<p>오늘 이 설문에 마음을 내어 주신 것만으로도 이미 큰 걸음이었습니다. 아이의 하루를 하나씩 떠올리며 답을 고르시는 동안, 마음이 무거워지는 순간도 있으셨을 것입니다. 그 마음까지 함께 받아 두었습니다.</p>')) +
      paraHtml(inkIntro(b.L.key)) +
      (adult
        ? '<p>보내 주신 답을 하나하나 읽으며, 나의 지금을 세 가지 이야기로 정리해 보았습니다. 점수는 나를 평가하려고 매긴 것이 아니라, 어디를 함께 살펴보면 좋을지 알려 드리기 위한 작은 표시입니다. 편안한 마음으로 읽어 주세요.</p>'
        : '<p>보내 주신 답을 하나하나 읽으며, 아이의 지금을 세 가지 이야기로 정리해 보았습니다. 점수는 아이를 평가하려고 매긴 것이 아니라, 어디를 함께 살펴보면 좋을지 알려 드리기 위한 작은 표시입니다. 편안한 마음으로 읽어 주세요.</p>') +
    '</div>';

    /* 2회차: 좋아진 지수에 대한 구체적인 칭찬과 남은 지점의 심화 조언 */
    if (round >= LIMIT) html += round2Html(b);

    /* 회차가 쌓였을 때: 비교 인사말 아래에 지수 추이 그래프와 성장 흐름 카드 */
    if (round >= LIMIT) {
      var tRounds = trendRounds(b);
      if (tRounds.length >= 2) {
        html += trendChartHtml(b, tRounds);
        html += growthCardHtml(b, tRounds);
      }
    }

    /* 세 이야기 한눈에 */
    html += '<section class="letter-overview">' +
      '<p class="letter-overview-title">오늘은 세 가지 이야기로 정리해 보았습니다</p>' +
      '<ul class="letter-overview-list">';
    b.areas.forEach(function (o) {
      var band = o.r.band;
      html += '<li class="is-' + (band || 'none') + '">' +
        '<span class="lo-dot" aria-hidden="true"></span>' +
        '<span class="lo-title">' + esc(o.area.title) + '</span>' +
        '<span class="lo-band">' + (o.r.n ? esc(BANDS[band].short) : '아직 답하지 않으신 영역입니다') + '</span>' +
      '</li>';
    });
    html += '</ul></section>';

    /* 보통(50점) 기준선 그래프 */
    html += indexChart(b);

    /* 2회차 비교는 편지 위쪽의 round2Html()이 맡고, 여기서는 지수 그래프만 보여 줍니다. */

    /* 먼저 마음을 기울일 이야기 */
    if (b.urgent.length) {
      html += '<section class="letter-urgent">' +
        '<p class="lu-eyebrow">먼저 마음을 기울여 주세요</p>' +
        '<h2>혼자 두기 어려운 이야기가 있습니다</h2>' +
        '<ul>' + listHtml(b.urgent.map(function (u) { return u.item.q.replace(/[.]$/, ''); })) + '</ul>' +
        '<p>이 대목에 표시해 주셨다면, 편지를 다 읽으신 뒤 <a href="tel:' + PHONE.replace(/-/g, '') + '">' + PHONE +
          '</a>로 먼저 연락 주세요. 오늘 바로 이야기를 나누실 수 있습니다.</p>' +
        '<p>급박한 위기 상황이라면 <strong>109</strong>(자살예방상담) · ' +
          (adult ? '<strong>1577-0199</strong>(정신건강상담) · <strong>1366</strong>(여성긴급전화) · ' : '<strong>1388</strong>(청소년상담) · ') +
          '<strong>112</strong>로 연락하시면 됩니다.</p>' +
      '</section>';
    }

    /* 영역별 이야기 */
    b.areas.forEach(function (o, i) {
      var area = o.area;
      var rr = o.r;
      var sol = (L.solutions[String(area.key)] || {})[rr.band || 'watch'];
      html += '<section class="letter-story">';
      html += '<p class="story-eyebrow">' + esc(STORY_ORDINALS[i] || area.no) + '</p>';
      html += '<h2 class="story-title">' + esc(area.title) + '</h2>';
      if (rr.n === 0) {
        html += '<p class="story-body">이 이야기에는 아직 답해 주신 내용이 없습니다. 다음에 천천히 들려주셔도 좋습니다.</p></section>';
        return;
      }
      html += '<p class="story-lead">' + esc(areaLead(b.L, area.key)) + '</p>';
      var dpt = inkDepth(b.L.key, area.key, rr.band || 'watch');
      html += '<div class="story-mind"><h3>' + (adult ? '지금 내 마음속에서 일어나는 일' : '지금 아이 마음속에서 일어나는 일') + '</h3>' +
        (sol ? '<p class="story-mind-lead">' + esc(sol.summary) + '</p>' : '') +
        paraHtml(dpt ? dpt.mind : []) + '</div>';
      if (rr.strengths.length) {
        html += '<div class="story-block story-block--good"><h3>' + (b.L.key === 'adult' ? '이미 잘 되고 있는 것' : '이미 잘 자라고 있는 힘') + '</h3><ul>' +
          listHtml(rr.strengths.slice(0, 5).map(function (it) { return it.q; })) + '</ul></div>';
      }
      if (rr.flagged.length) {
        html += '<div class="story-block"><h3>함께 조금 더 들여다볼 대목</h3><ul>' +
          listHtml(rr.flagged.slice(0, 6).map(function (it) { return it.q; })) + '</ul></div>';
      }
      /* 오늘 저녁 건넬 말 — 대화 예시 두 가지와 피할 말 한 가지 */
      if (dpt && dpt.talk && dpt.talk.length) {
        html += '<div class="story-talk"><h3>' + (adult ? '오늘 나에게 건네 볼 말 한마디' : '오늘 저녁, 아이에게 건네 볼 말 한마디') + '</h3><ul class="talk-list">';
        dpt.talk.slice(0, 2).forEach(function (t) {
          html += '<li><p class="talk-say">“' + esc(t.say) + '”</p>' +
            (t.note ? '<p class="talk-note">' + esc(t.note) + '</p>' : '') + '</li>';
        });
        html += '</ul>';
        if (dpt.avoid) {
          html += '<p class="talk-avoid"><span>피하면 좋은 말</span>“' + esc(dpt.avoid.say) + '”' +
            (dpt.avoid.note ? '<em>' + esc(dpt.avoid.note) + '</em>' : '') + '</p>';
        }
        html += '</div>';
      }
      if (sol) {
        html += '<div class="story-tips"><h3>' + (adult
          ? ((dpt && dpt.week) ? '이번 주 루틴 · 나를 위해 해 볼 작은 실천' : '오늘부터 해 볼 수 있는 작은 실천')
          : ((dpt && dpt.week) ? '이번 주 루틴 · 가정에서 바로 해 볼 수 있는 작은 실천' : '가정에서 바로 해 볼 수 있는 작은 실천')) + '</h3><ol>' +
          listHtml((dpt && dpt.week && dpt.week.length) ? dpt.week : sol.home) + '</ol></div>';
        if (round >= LIMIT) {
          var deep = deepTipsOf(b.L.key, area.key)[rr.band || 'watch'];
          if (deep) html += '<div class="story-deep"><h3>심화 실천 · 한 걸음 더</h3><ol>' +
            listHtml(deep) + '</ol></div>';
        }
        html += '<div class="story-counsel"><h3>상담에서 함께 나눌 이야기</h3><ul>' +
          listHtml(sol.counsel) + '</ul></div>';
      }
      html += '<p class="story-mark">이 영역의 표시 <strong>' + rr.score + '</strong> / 100' +
        '<span>' + esc(BANDS[rr.band].short) + '</span></p>';
      html += '</section>';
    });

    /* 직접 적어 주신 이야기 */
    if (b.extras.length) {
      html += '<section class="letter-echo"><h2>직접 적어 주신 이야기</h2>';
      b.extras.forEach(function (ex) {
        html += '<div class="echo-item"><p class="echo-q">' + esc(ex.q) + '</p>' +
          '<p class="echo-a">' + esc(ex.a).replace(/\n/g, '<br>') + '</p></div>';
      });
      html += '</section>';
    }

    /* 다음 회차 안내 (1회차) */
    if (round < LIMIT) {
      html += '<section class="letter-next"><p><strong>2차 서면상담 안내</strong> — 이 편지는 1차 서면상담(첫 번째 편지)입니다. 시간이 지나 다시 이 설문에 오시면, 이번 기록과 견주어 달라진 점을 두 번째 편지로 짚어 드립니다. 편지글은 기본 2회까지이고, 2회를 다 받으신 뒤에도 더 이어 가고 싶으시면 [편지글 2회 추가 신청하기]로 2회를 더 받으실 수 있습니다.</p></section>';
    }

    /* 맺음말 — 1·2차는 편지글로 나누는 서면상담 단계 (2026-12-03 개편)
       ① 1차 결과지: 대면상담은 뒤로 물리고 2차 서면상담 · 2차 심층 서면상담을 앞세웁니다.
       ② 마음이 더 무거운 대목(불안 55점 이상 · 집중 동행 권장 · 먼저 볼 항목)이 있으면
          결과지 하단에 2차 심층 서면상담을 따뜻하게 권합니다. */
    if (round >= cap) {
      html += '<section class="letter-closing letter-closing--final">' +
        '<p>이번이 마지막 온라인 회차입니다. 지난 기록을 나란히 놓고 보니, 숫자보다 중요한 것은 이 시간을 함께 견뎌 오셨다는 사실입니다.</p>' +
        '<p>1차·2차 서면상담으로 편지글을 충분히 나누셨습니다. 이제는 직접 만나 아이의 하루를 함께 들여다보는 시간이 필요합니다. 이 결과지를 가지고 오시면, 지난 기록을 바탕으로 다음 한 달의 계획을 함께 세워 드립니다.</p>' +
        '<div class="lc-actions">' +
          '<a class="lc-btn" href="' + consultUrl('sos-meeting') + '">대면상담 약속 잡기 <span aria-hidden="true">→</span></a>' +
          '<a class="lc-btn lc-btn--ghost" href="' + surveyHref(2) + '">2차 심층 서면상담 더 받기</a>' +
        '</div>' +
        '<p class="lc-note">전화로 편하게 이야기 나누고 싶으시면 <a href="tel:' + PHONE.replace(/-/g, '') + '">' + PHONE + '</a>로 연락 주세요.</p>' +
      '</section>';
    } else {
    /* 2차 심층 서면상담을 권할 조건 — 불안 55점 이상 · 집중 동행 권장 · 먼저 볼 항목 1건 이상 */
    var deepInvite = !!(b.indexes && b.indexes.anxiety !== null && b.indexes.anxiety !== undefined && b.indexes.anxiety >= 55) ||
      (b.urgent && b.urgent.length > 0) ||
      b.areas.some(function (o) { return o.r && o.r.band === 'joint'; });

    /* 일반 2차 서면상담 카드 — 1~4주 뒤 예약 (2026-12-03)
       이름·연락처는 이 설문에서 이미 받은 값으로 미리 채워 두고, 마음에 맞는 주만 고르면 되게 합니다. */
    var bookName = esc(f.guardian || f.name || '');
    var bookContact = esc(f.email || f.phone || '');
    var letterCard = '<div class="lc-choice lc-choice--book">' +
      '<p class="lc-choice-tag">시간을 두고</p>' +
      '<strong class="lc-choice-title">2차 서면상담</strong>' +
      '<span class="lc-choice-desc">며칠 지난 뒤 같은 설문으로 다시 만나, 그사이 달라진 점을 두 번째 편지로 짚어 드립니다.</span>' +
      '<div class="lc-week" data-lc-week-box>' +
        '<p class="lc-week-q">다음 2차 서면상담은 언제 하시겠어요?</p>' +
        '<div class="lc-week-opts" role="group" aria-label="2차 서면상담 시기">' +
          [1, 2, 3, 4].map(function (w) {
            return '<button class="lc-week-btn" type="button" data-lc-week="' + w + '" aria-pressed="false">' + w + '주 뒤</button>';
          }).join('') +
        '</div>' +
        '<p class="lc-week-when" data-lc-when hidden></p>' +
        '<div class="lc-week-form" data-lc-form hidden>' +
          '<label class="lc-week-field">성함' +
            '<input class="lc-week-input" type="text" data-lc-name autocomplete="name" value="' + bookName + '" placeholder="예: 홍길동">' +
          '</label>' +
          '<label class="lc-week-field">이메일 또는 연락처' +
            '<input class="lc-week-input" type="text" data-lc-contact autocomplete="email" value="' + bookContact + '" placeholder="example@mail.com 또는 010-0000-0000">' +
          '</label>' +
          '<label class="lc-week-consent"><input type="checkbox" data-lc-consent>' +
            '<span>예약 접수에 필요한 개인정보(성함·연락처) 이용에 동의합니다.</span></label>' +
          '<button class="lc-btn" type="button" data-lc-submit disabled>예약 남기기</button>' +
        '</div>' +
        '<div class="lc-week-done" data-lc-done hidden>' +
          '<p class="lc-week-done-title">2차 서면상담 일정이 예약되었습니다</p>' +
          '<p data-lc-done-text></p>' +
          '<a class="lc-week-ics" data-lc-ics download="chaminjae-2nd-letter.ics">📅 휴대폰 달력에 넣기 (.ics)</a>' +
        '</div>' +
        '<p class="lc-week-status" data-lc-status hidden role="status" aria-live="polite"></p>' +
      '</div>' +
      '<a class="lc-btn lc-btn--ghost" href="' + surveyHref() + '">지금 바로 2차 서면상담 이어가기</a>' +
    '</div>';
    var deepCard = null; /* 숫자가 안정 수준일 때는 2차 심층 카드를 보이지 않습니다 (2026-12-03) */

    html += '<section class="letter-closing lc-next">' +
      '<p>이 편지가 작은 길잡이가 되었기를 바랍니다. 1차와 2차는 편지글로 마음을 충분히 나누는 <strong>서면상담</strong> 단계입니다. 서두르지 않으셔도 됩니다. 편지로 몇 번 더 이야기 나누며 마음을 정리하신 뒤에, 직접 만나는 자리를 잡으셔도 늦지 않습니다.</p>';

    if (deepInvite) {
      html += '<div class="lc-deep">' +
        '<p class="lc-deep-lead">마음이 조금 더 무겁게 느껴지는 대목이 보여요.<br>2차 심층 서면상담으로 이어가 보시겠어요?</p>' +
        '<p class="lc-deep-sub">가정·정서·관계·자기효능감 네 가지를 한 번 더 천천히 여쭙고, 그에 맞춘 두 번째 편지를 드립니다. 지금 꼭 하셔야 하는 것은 아닙니다. 마음이 내키실 때 이어가셔도 좋습니다.</p>' +
        '<a class="lc-btn lc-btn--deep" href="' + surveyHref(2) + '">2차 심층 서면상담 이어가기 <span aria-hidden="true">→</span></a>' +
      '</div>' +
      '<div class="lc-choices lc-choices--one">' + letterCard + '</div>';
    } else {
      /* 숫자가 보통·안정 수준일 때는 2차 심층 카드를 숨기고, 시간을 두고 이어가는 일반 2차 서면상담만 보입니다. */
      html += '<p class="lc-choice-lead">지금은 마음이 안정적인 편이라, 시간을 두고 2차 서면상담으로 이어가시면 좋겠습니다. 다음 편지까지의 간격을 미리 잡아 두실 수 있어요.</p>' +
        '<div class="lc-choices lc-choices--one">' + letterCard + '</div>';
    }

    if (r) {
      html += '<p class="lc-note">' +
        (whenText
          ? ('예약하신 <strong>' + esc(whenText) + '</strong>' +
             (method === METHOD_MAIL_ONLY ? '은 사무국에서 확인한 뒤 편하게 다시 맞춰 드리겠습니다.' : '에 뵙겠습니다.'))
          : '') +
        ' 결과지는 ' + mailRoute(false) + '로도 전해 드리니, 담당 선생님이 상담 전에 미리 읽어 두겠습니다.</p>';
    }
    html += '<p class="lc-defer">지금 바로 얼굴을 보고 이야기하고 싶으시면 <a href="' + consultUrl('sos-meeting') + '">대면상담 약속 잡기</a>' +
      (r ? ' · <a href="' + consultUrl('sos-meeting') + '">예약 일정 다시 보기</a>' : '') + '로 넘어가셔도 됩니다.</p>' +
      '<p class="lc-phone">전화로 편하게 이야기 나누고 싶으시면 <a href="tel:' + PHONE.replace(/-/g, '') + '">' + PHONE + '</a>로 연락 주세요.</p>';
    html += '</section>';
    }

    html += '<p class="letter-sign">따뜻한 마음을 담아,<br><strong>참인재미래교육협회</strong> 드림</p>';

    html += letterSourceHtml(adult);

    html += adult
      ? '<p class="letter-ps"><strong>한 가지만 덧붙여 드립니다.</strong> 이 편지와 결과지는 정식 심리검사의 진단·판정을 대신하지 않습니다. 수면·피로·정서·관계·자기효능감에서 자주 관찰되는 항목을 참고해 만든 상담 준비용 체크리스트이며, 점수는 나를 평가한 성적이 아니라 어디를 함께 살펴보면 좋을지 알려 드리는 표시입니다.</p>'
      : '<p class="letter-ps"><strong>한 가지만 덧붙여 드립니다.</strong> 이 편지와 결과지는 K-ABC 등 정식 심리검사의 진단·판정을 대신하지 않습니다. 검사 문항 구성과 부모-자녀 관계·학습 성향에서 자주 관찰되는 항목을 참고해 만든 상담 준비용 체크리스트이며, 점수는 아이를 평가한 성적이 아니라 어디를 함께 살펴보면 좋을지 알려 드리는 표시입니다.</p>';

    html += '</div>';  /* /.letter */

    /* 메일 전송 상태 (하단) */
    html += '<p class="rp-mail" id="report-mail-bottom" hidden></p>';

    html += '<footer class="rp-foot">' +
      '<p><strong>사단법인 참인재미래교육협회</strong> · 대표 최금란 · 고유번호 505-82-89976</p>' +
      '<p>서울시 중랑구 봉화산로 218, 7층(영창빌딩) · 상담 ' + PHONE + ' · ' + OFFICE_MAIL + '</p>' +
      '<p class="rp-foot-small">' + (L.key === 'adult'
        ? '이 결과지는 나와 가정을 돌아보기 위한 참고 자료이며 의학적 진단이 아닙니다. 급박한 위기 상황에서는 109(자살예방상담) · 1577-0199(정신건강상담) · 112로 연락해 주세요.'
        : '이 결과지는 교육·가정 내 안내를 위한 참고 자료이며 의학적 진단이 아닙니다. 급박한 위기 상황에서는 109(자살예방상담) · 1388(청소년상담) · 112로 연락해 주세요.') + '</p>' +
    '</footer>';

    html += '</article>';

    html += '<div class="rp-toolbar">' +
      '<button type="button" class="rp-btn rp-btn--primary" id="rp-print">인쇄 · PDF로 저장</button>' +
      '<button type="button" class="rp-btn" id="sv-archive">📬 나의 편지 보기</button>' +
      '<button type="button" class="rp-btn" id="sv-copy">결과 요약 복사</button>' +
      '<button type="button" class="rp-btn" id="sv-edit">설문 수정하기</button>' +
      '<a class="rp-btn rp-btn--ghost" href="' + consultUrl('sos') + '">나눔 상담 안내로</a>' +
    '</div>' +
    '<p class="sv-copy-msg" id="sv-copy-msg" hidden>결과 요약을 복사했습니다.</p>';

    res.innerHTML = html;
    saveLetter(b, STAGE2 ? '2차' : '1차');

    var archiveBtn = $('#sv-archive');
    if (archiveBtn && window.CJLetterArchive) archiveBtn.addEventListener('click', function () { window.CJLetterArchive.open(); });
    var printBtn = $('#rp-print');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    var copy = $('#sv-copy');
    if (copy) copy.addEventListener('click', function () { copySummary(b); });
    var edit = $('#sv-edit');
    if (edit) edit.addEventListener('click', function () {
      res.hidden = true;
      $('#sv-form').hidden = false;
      $('#sv-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    initLetterBooking(b);
  }

  /* ── 일반 2차 서면상담 · 1~4주 뒤 예약 (2026-12-03) ─────────
     결과지 하단 카드에서 ‘1주 뒤 ~ 4주 뒤’를 고르면 그 주 같은 요일의 날짜를 계산해
     보여 주고, 성함·이메일 또는 연락처를 확인한 뒤 [예약 남기기]로 협회 메일
     (FormSubmit)에 접수합니다. 휴대폰 달력에 넣을 .ics 파일도 함께 만들어 드립니다. */
  var BOOK_WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

  function bookingDate(weeks) {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + (7 * weeks));
  }
  function bookingDateLabel(d) {
    var y = String(d.getFullYear()).slice(2);
    var now = new Date();
    var head = (d.getFullYear() === now.getFullYear()) ? '' : y + '년 ';
    return head + (d.getMonth() + 1) + '월 ' + d.getDate() + '일(' + BOOK_WEEKDAYS[d.getDay()] + ')';
  }
  function bookingDateIso(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function bookingContactOk(v) {
    var s = String(v || '').trim();
    if (!s) return false;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return true;
    return /^0\d{8,10}$/.test(s.replace(/[^0-9]/g, ''));
  }
  /* 휴대폰 달력에 넣을 .ics — 둘째 편지를 다시 여는 날을 종일 일정으로 담습니다. */
  function bookingIcsHref(d, name) {
    function escIcs(s) {
      return String(s == null ? '' : s)
        .replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
    }
    var start = bookingDateIso(d).replace(/-/g, '');
    var nx = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    var end = bookingDateIso(nx).replace(/-/g, '');
    var now = new Date();
    var stamp = now.getUTCFullYear() + pad2(now.getUTCMonth() + 1) + pad2(now.getUTCDate()) + 'T' +
      pad2(now.getUTCHours()) + pad2(now.getUTCMinutes()) + pad2(now.getUTCSeconds()) + 'Z';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//CHAMINJAE//Narum counseling//KO',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:' + stamp + '-' + Date.now().toString(36) + '@chaminjae.or.kr',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + start,
      'DTEND;VALUE=DATE:' + end,
      'SUMMARY:' + escIcs('2차 서면상담 · 참인재미래교육협회' + (name ? ' (' + name + ')' : '')),
      'DESCRIPTION:' + escIcs('1차 편지형 결과지에 이어 2차 서면상담을 이어가는 날입니다. 그날 survey.html 을 열어 답해 주시면 두 번째 편지를 드립니다.'),
      'LOCATION:' + escIcs('온라인 · 참인재미래교육협회 나눔 상담 설문'),
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
      'END:VCALENDAR',
      ''
    ];
    try {
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      return URL.createObjectURL(blob);
    } catch (e) { return '#'; }
  }

  function initLetterBooking(b) {
    var box = document.querySelector('[data-lc-week-box]');
    if (!box) return;
    var opts = Array.prototype.slice.call(box.querySelectorAll('[data-lc-week]'));
    var whenEl = box.querySelector('[data-lc-when]');
    var formEl = box.querySelector('[data-lc-form]');
    var nameEl = box.querySelector('[data-lc-name]');
    var contactEl = box.querySelector('[data-lc-contact]');
    var consentEl = box.querySelector('[data-lc-consent]');
    var submitEl = box.querySelector('[data-lc-submit]');
    var doneEl = box.querySelector('[data-lc-done]');
    var doneText = box.querySelector('[data-lc-done-text]');
    var icsEl = box.querySelector('[data-lc-ics]');
    var statusEl = box.querySelector('[data-lc-status]');
    var chosen = 0, busy = false;

    function say(msg, kind) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.className = 'lc-week-status' + (kind ? ' is-' + kind : '');
      statusEl.textContent = msg;
    }
    function sync() {
      if (!submitEl) return;
      var ready = !!chosen && !!String(nameEl.value || '').trim() &&
        bookingContactOk(contactEl.value) && !!(consentEl && consentEl.checked);
      submitEl.disabled = !ready || busy;
      submitEl.setAttribute('aria-disabled', ready && !busy ? 'false' : 'true');
    }

    opts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        chosen = Number(btn.getAttribute('data-lc-week')) || 0;
        if (!chosen) return;
        opts.forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); });
        var d = bookingDate(chosen);
        var label = bookingDateLabel(d);
        if (whenEl) {
          whenEl.hidden = false;
          whenEl.innerHTML = '2차 서면상담 예정일은 <strong>' + esc(label) + '</strong>입니다. 그날 이 설문을 다시 열어 주시면 됩니다.';
        }
        if (formEl) formEl.hidden = false;
        if (doneEl) doneEl.hidden = true;
        if (icsEl) icsEl.href = bookingIcsHref(d, String(nameEl && nameEl.value || '').trim());
        if (statusEl) { statusEl.hidden = true; statusEl.textContent = ''; }
        sync();
      });
    });
    [nameEl, contactEl].forEach(function (el) { if (el) el.addEventListener('input', sync); });
    if (consentEl) consentEl.addEventListener('change', sync);

    if (!submitEl) return;
    submitEl.addEventListener('click', function () {
      if (busy || !chosen) return;
      var name = String(nameEl.value || '').trim();
      var contact = String(contactEl.value || '').trim();
      if (!name) { say('성함을 적어 주세요.', 'error'); try { nameEl.focus(); } catch (e) { /* 무시 */ } return; }
      if (!bookingContactOk(contact)) { say('이메일 또는 연락처를 다시 확인해 주세요.', 'error'); try { contactEl.focus(); } catch (e) { /* 무시 */ } return; }
      if (!consentEl || !consentEl.checked) { say('개인정보 이용에 동의해 주세요.', 'error'); return; }

      var d = bookingDate(chosen);
      var label = bookingDateLabel(d);
      var ref = newRef();

      busy = true;
      submitEl.textContent = '예약을 보내고 있습니다…';
      sync();

      function finish(example) {
        busy = false;
        if (formEl) formEl.hidden = true;
        if (doneEl) doneEl.hidden = false;
        if (doneText) {
          doneText.innerHTML = '<strong>' + esc(label) + '</strong>로 예약을 남겼습니다. 그날 이 설문을 열어 2차 서면상담을 이어가시면 됩니다.' +
            (example ? ' (예시 화면이라 실제로는 전송되지 않았습니다)' : '');
        }
        if (icsEl) icsEl.href = bookingIcsHref(d, name);
        say(example
          ? '예시 화면입니다. 실제 운영에서는 협회 메일(' + OFFICE_MAIL + ')로 예약이 접수됩니다.'
          : '예약이 협회 메일(' + OFFICE_MAIL + ')로 접수되었습니다. 접수번호 ' + ref, 'sent');
      }

      /* 예시 지역본부 화면에서는 아무것도 전송하지 않습니다. */
      if (BRANCH && BRANCH.demo !== false) { finish(true); return; }

      var payload = {
        _subject: TEST_TAG + '[2차 서면상담 일정 예약] ' + label + ' · ' + name +
          (BRANCH && BRANCH.demo === false ? ' · ' + BRANCH.name : ''),
        _template: 'table',
        _captcha: 'false',
        '접수종류': '나눔 상담 2차 서면상담 일정 예약',
        '예약일': label + ' (' + bookingDateIso(d) + ')',
        '예정간격': chosen + '주 뒤',
        '성함': name,
        '이메일또는연락처': contact,
        '구분': b.L.key === 'adult' ? adultMailLabel() : b.L.name,
        '인증코드': gateCodeNow() || '(미기록)',
        '접수번호': ref,
        '접수시각': stampNow(),
        '접수경로': location.href
      };
      if (BRANCH_CC) { payload._cc = BRANCH_CC; payload['참조수신'] = (BRANCH ? BRANCH.name + ' ' : '') + BRANCH_CC; }

      postToBackend(payload).then(function () {
        finish(false);
      }, function () {
        busy = false;
        submitEl.textContent = '예약 남기기';
        sync();
        say('지금은 예약을 보내지 못했습니다. 잠시 후 다시 시도하시거나 협회(' + PHONE + ')로 알려 주세요. 예정일은 위 .ics 버튼으로 휴대폰 달력에 먼저 담아 두실 수 있습니다.', 'error');
      });
    });

    sync();
  }

  /* ═══════════════════════════════════════════════════════
     2차 심화 편지형 결과지 (2026-11-30)
     -------------------------------------------------------
     1차 결과지의 틀(report-sheet · letter · story-*)을 그대로 쓰되,
     심화 영역 4개와 그에 맞는 편지 문장(survey-deep.js)으로 따로 씁니다.
     ======================================================= */
  function deepOf(levelKey) {
    return (DATA.levels[levelKey] && DATA.levels[levelKey].deep) || null;
  }

  function deepChart(b) {
    var rows = '', aria = [];
    b.areas.forEach(function (o) {
      var rr = o.r;
      var has = rr.n > 0 && rr.score !== null && rr.score !== undefined;
      var cls = !has ? 'is-none' : (rr.band === 'calm' ? 'is-good' : rr.band === 'joint' ? 'is-warn' : 'is-even');
      rows += '<div class="idx-row">' +
        '<div class="idx-name">' + esc(o.area.chartTitle || o.area.title) + '<small>' + (has ? esc(BANDS[rr.band].short) : '아직 답하지 않음') + '</small></div>' +
        '<div class="idx-track"><span class="idx-mid" aria-hidden="true"></span>' +
          (has ? '<span class="idx-bar ' + cls + '" style="width:' + Math.max(rr.score, 2) + '%"></span>' : '') +
        '</div>' +
        '<div class="idx-value"><strong>' + (has ? rr.score : '—') + '</strong><span>' + (has ? '살펴볼 정도' : '') + '</span></div>' +
      '</div>';
      aria.push(o.area.title + ' ' + (has ? rr.score + '점' : '응답 없음'));
    });
    return '<section class="idx-chart" role="img" aria-label="심화 영역별로 함께 살펴볼 정도: ' + esc(aria.join(' / ')) + '">' +
      '<div class="idx-chart-head">' +
        '<p class="idx-chart-title">영역별로 함께 살펴볼 정도</p>' +
        '<p class="idx-chart-note">표시가 오른쪽일수록 함께 볼 지점이 많습니다</p>' +
      '</div>' + rows +
      '<div class="idx-legend"><span><i class="lg-bar"></i>오른쪽일수록 함께 살펴볼 지점</span><span>아이를 평가한 점수가 아닙니다</span></div>' +
    '</section>';
  }

  function renderDeepReport(b) {
    var res = $('#sv-result');
    var L = b.L;
    var f = b.f;
    var D = deepOf(L.key);
    var r = state.reservation;
    var adult = L.key === 'adult';
    var toLine = f.guardian
      ? esc(f.guardian) + ' 님께'
      : (f.name ? esc(f.name) + (adult ? ' 님께' : ' 학생의 보호자님께') : (adult ? '나를 돌보는 분께' : '보호자님께'));
    var whenText = (r && r.dateLabel) ? (r.dateLabel + (r.time ? ' ' + r.time : '')) : (f.when || '');

    var html = '';
    html += '<article class="report-sheet" id="report-sheet">';

    html += '<header class="rp-head">' +
      '<div class="rp-brand">' +
        '<svg class="rp-brand-mark" viewBox="0 0 64 64" aria-hidden="true">' +
          '<path d="M32 50c0-13 6-21 18-25-1 14-7 22-18 25z" fill="#4E6B5E"/>' +
          '<path d="M32 50c0-9-5-16-15-19 1 11 6 17 15 19z" fill="#C67D53"/>' +
          '<path d="M32 50V30" stroke="#3B5249" stroke-width="2.4" stroke-linecap="round"/>' +
        '</svg>' +
        '<span><strong>참인재미래교육협회</strong><small>CHAMINJAE FUTURE EDUCATION ASSOCIATION</small></span>' +
      '</div>' +
      '<div class="rp-doc"><strong>나눔 상담 · 2차 심층 서면상담 편지</strong><span>접수번호 ' + esc(b.ref) + '</span></div>' +
    '</header>';

    html += '<p class="rp-mail" id="report-mail-top" hidden></p>';

    html += '<dl class="letter-meta">';
    if (L.key === 'adult') {
      var adultName2 = [f.name || f.guardian, f.interest].filter(Boolean).join(' · ');
      if (adultName2) html += '<div><dt>성함</dt><dd>' + esc(adultName2) + '</dd></div>';
    } else {
      if (f.guardian) html += '<div><dt>신청자</dt><dd>' + esc(f.guardian) + (f.relation ? ' (' + esc(f.relation) + ')' : '') + '</dd></div>';
      if (f.name) html += '<div><dt>학생</dt><dd>' + esc([f.name, f.grade, f.school].filter(Boolean).join(' · ')) + '</dd></div>';
    }
    if (whenText) html += '<div><dt>상담 희망 일시</dt><dd>' + esc(whenText) + '</dd></div>';
    html += '<div><dt>구분</dt><dd>' + esc(L.name) + ' · 2차 심층 서면상담</dd></div>';
    html += '<div><dt>작성일</dt><dd>' + esc(b.date) + '</dd></div>';
    html += '</dl>';

    html += '<div class="letter">';
    html += '<p class="letter-date">' + esc(b.date) + '</p>';
    html += '<p class="letter-to">' + toLine + '</p>';
    html += '<h1 class="letter-title">' + (D ? esc(D.title) : '두 번째 편지') + '</h1>';
    html += '<p class="letter-kicker">' + esc(L.name) + ' · 나눔 상담 2차 심층 서면상담</p>';

    html += '<div class="letter-prose">' +
      '<p>안녕하세요. 참인재미래교육협회입니다.</p>' +
      paraHtml(D ? D.intro : []) +
      '<p>' + (D && D.overview ? esc(D.overview) : '이번 편지에서는 네 가지 이야기 — 가정의 온기, 정서를 다루는 방식, 사람 곁에서의 안전감, 스스로 해 보는 힘 — 을 나누어 보았습니다. 점수는 아이를 평가하려고 매긴 것이 아니라, 어디를 함께 살펴보면 좋을지 알려 드리기 위한 작은 표시입니다.') + '</p>' +
    '</div>';

    /* 네 가지 이야기 한눈에 */
    html += '<section class="letter-overview">' +
      '<p class="letter-overview-title">오늘은 네 가지 이야기로 정리해 보았습니다</p>' +
      '<ul class="letter-overview-list">';
    b.areas.forEach(function (o) {
      html += '<li class="is-' + (o.r.band || 'none') + '">' +
        '<span class="lo-dot" aria-hidden="true"></span>' +
        '<span class="lo-title">' + esc(o.area.title) + '</span>' +
        '<span class="lo-band">' + (o.r.n ? esc(BANDS[o.r.band].short) : '아직 답하지 않으신 영역입니다') + '</span>' +
      '</li>';
    });
    html += '</ul></section>';

    html += deepChart(b);

    /* 먼저 마음을 기울일 이야기 */
    if (b.urgent.length) {
      html += '<section class="letter-urgent">' +
        '<p class="lu-eyebrow">먼저 마음을 기울여 주세요</p>' +
        '<h2>혼자 두기 어려운 이야기가 있습니다</h2>' +
        '<ul>' + listHtml(b.urgent.map(function (u) { return u.item.q.replace(/[.]$/, ''); })) + '</ul>' +
        '<p>이 대목에 표시해 주셨다면, 편지를 다 읽으신 뒤 <a href="tel:' + PHONE.replace(/-/g, '') + '">' + PHONE +
          '</a>로 먼저 연락 주세요. 오늘 바로 이야기를 나누실 수 있습니다.</p>' +
        '<p>급박한 위기 상황이라면 <strong>109</strong>(자살예방상담) · ' +
          (adult ? '<strong>1577-0199</strong>(정신건강상담) · <strong>1366</strong>(여성긴급전화) · ' : '<strong>1388</strong>(청소년상담) · ') +
          '<strong>112</strong>로 연락하시면 됩니다.</p>' +
      '</section>';
    }

    /* 영역별 심화 이야기 */
    b.areas.forEach(function (o) {
      var area = o.area;
      var rr = o.r;
      var sol = (L.solutions[String(area.key)] || {})[rr.band || 'watch'];
      var deepText = (D && D.letter && D.letter[area.key] ? D.letter[area.key][rr.band || 'watch'] : null) || [];
      html += '<section class="letter-story">';
      html += '<p class="story-eyebrow">' + esc(area.no) + '</p>';
      html += '<h2 class="story-title">' + esc(area.title) + '</h2>';
      if (rr.n === 0) {
        html += '<p class="story-body">이 이야기에는 아직 답해 주신 내용이 없습니다. 다음에 천천히 들려주셔도 좋습니다.</p></section>';
        return;
      }
      /* 요약 문장이 편지 문단과 겹치면 한 번만 보여 줍니다. */
      var paras = deepText.filter(function (t) { return !sol || t !== sol.summary; });
      html += '<div class="story-mind"><h3>이 영역에서 보이신 것</h3>' +
        (sol ? '<p class="story-mind-lead">' + esc(sol.summary) + '</p>' : '') +
        paraHtml(paras) + '</div>';
      if (rr.strengths.length) {
        html += '<div class="story-block story-block--good"><h3>' + (b.L.key === 'adult' ? '이미 잘 되고 있는 것' : '이미 잘 자라고 있는 힘') + '</h3><ul>' +
          listHtml(rr.strengths.slice(0, 6).map(function (it) { return it.q; })) + '</ul></div>';
      }
      if (rr.flagged.length) {
        html += '<div class="story-block"><h3>함께 조금 더 들여다볼 대목</h3><ul>' +
          listHtml(rr.flagged.slice(0, 6).map(function (it) { return it.q; })) + '</ul></div>';
      }
      if (D && D.letter && D.letter[area.key] && D.letter[area.key].talk) {
        html += '<div class="story-talk"><h3>' + (b.L.key === 'adult' ? '오늘 나에게 건네 볼 말 한마디' : '오늘 저녁, 건네 볼 말 한마디') + '</h3>' +
          '<ul class="talk-list"><li><p class="talk-say">' + esc(D.letter[area.key].talk) + '</p></li></ul></div>';
      }
      if (sol) {
        html += '<div class="story-tips"><h3>' + (b.L.key === 'adult' ? '이번 주, 나를 위해 해 볼 작은 실천' : '이번 주, 가정에서 해 볼 작은 실천') + '</h3><ol>' + listHtml(sol.home) + '</ol></div>';
        html += '<div class="story-counsel"><h3>상담에서 함께 나눌 이야기</h3><ul>' + listHtml(sol.counsel) + '</ul></div>';
      }
      html += '<p class="story-mark">이 영역의 표시 <strong>' + rr.score + '</strong> / 100' +
        '<span>' + esc(BANDS[rr.band].short) + '</span></p>';
      html += '</section>';
    });

    /* 직접 적어 주신 이야기 */
    if (b.extras.length) {
      html += '<section class="letter-echo"><h2>직접 적어 주신 이야기</h2>';
      b.extras.forEach(function (ex) {
        html += '<div class="echo-item"><p class="echo-q">' + esc(ex.q) + '</p>' +
          '<p class="echo-a">' + esc(ex.a).replace(/\n/g, '<br>') + '</p></div>';
      });
      html += '</section>';
    }

    /* 맺음말 + 다음 걸음 — 2차 심층 서면상담 뒤에는 ‘대면상담 약속 잡기’가 중심입니다 (2026-12-03) */
    html += '<section class="letter-closing letter-closing--final lc-meet-final">' +
      paraHtml(D ? D.closing : []) +
      '<p class="lc-stage-line">1차·2차 서면상담으로 편지글을 충분히 나누셨습니다. 이제는 직접 만나 ' +
        (adult ? '나의 지금을 함께 들여다볼 시간입니다.' : '아이의 하루를 함께 들여다볼 시간입니다.') +
        '</p>' +
      '<div class="lc-meet">' +
        '<a class="lc-btn lc-btn--wide" href="' + consultUrl('sos-meeting') + '">대면상담 약속 잡기 <span aria-hidden="true">→</span></a>' +
      '</div>' +
      '<p class="lc-defer">아직은 편지로 더 머물고 싶으시면 <a href="' + consultUrl('sos-encourage') + '">잠시 멈추기 · 응원 안부 편지</a>를 이어 받으실 수 있습니다. 1차 편지는 <a href="' + surveyHref() + '">사전 설문</a>에서 다시 보실 수 있고, 전화로 이야기 나누고 싶으시면 <a href="tel:' + PHONE.replace(/-/g, '') + '">' + PHONE + '</a>로 연락 주세요.</p>' +
    '</section>';

    html += '<p class="letter-sign">따뜻한 마음을 담아,<br><strong>참인재미래교육협회</strong> 드림</p>';
    html += letterSourceHtml(L.key === 'adult');
    html += (L.key === 'adult')
      ? '<p class="letter-ps"><strong>한 가지만 덧붙여 드립니다.</strong> 이 편지와 결과지는 정식 심리검사의 진단·판정을 대신하지 않습니다. 상담을 준비하기 위한 체크리스트이며, 점수는 나를 평가한 성적이 아니라 어디를 함께 살펴보면 좋을지 알려 드리는 표시입니다.</p>'
      : '<p class="letter-ps"><strong>한 가지만 덧붙여 드립니다.</strong> 이 편지와 결과지는 정식 심리검사의 진단·판정을 대신하지 않습니다. 상담을 준비하기 위한 체크리스트이며, 점수는 아이를 평가한 성적이 아니라 어디를 함께 살펴보면 좋을지 알려 드리는 표시입니다.</p>';
    html += '</div>';  /* /.letter */

    html += '<p class="rp-mail" id="report-mail-bottom" hidden></p>';

    html += '<footer class="rp-foot">' +
      '<p><strong>사단법인 참인재미래교육협회</strong> · 대표 최금란 · 고유번호 505-82-89976</p>' +
      '<p>서울시 중랑구 봉화산로 218, 7층(영창빌딩) · 상담 ' + PHONE + ' · ' + OFFICE_MAIL + '</p>' +
      '<p class="rp-foot-small">' + (L.key === 'adult'
        ? '이 결과지는 나와 가정을 돌아보기 위한 참고 자료이며 의학적 진단이 아닙니다. 급박한 위기 상황에서는 109(자살예방상담) · 1577-0199(정신건강상담) · 112로 연락해 주세요.'
        : '이 결과지는 교육·가정 내 안내를 위한 참고 자료이며 의학적 진단이 아닙니다. 급박한 위기 상황에서는 109(자살예방상담) · 1388(청소년상담) · 112로 연락해 주세요.') + '</p>' +
    '</footer>';

    html += '</article>';

    html += '<div class="rp-toolbar">' +
      '<button type="button" class="rp-btn rp-btn--primary" id="rp-print">인쇄 · PDF로 저장</button>' +
      '<button type="button" class="rp-btn" id="sv-archive">📬 나의 편지 보기</button>' +
      '<button type="button" class="rp-btn" id="sv-copy">결과 요약 복사</button>' +
      '<button type="button" class="rp-btn" id="sv-edit">설문 수정하기</button>' +
      '<a class="rp-btn rp-btn--ghost" href="' + consultUrl('sos') + '">나눔 상담 안내로</a>' +
    '</div>' +
    '<p class="sv-copy-msg" id="sv-copy-msg" hidden>결과 요약을 복사했습니다.</p>';

    res.innerHTML = html;
    saveLetter(b, STAGE2 ? '2차' : '1차');

    var archiveBtn = $('#sv-archive');
    if (archiveBtn && window.CJLetterArchive) archiveBtn.addEventListener('click', function () { window.CJLetterArchive.open(); });
    var printBtn = $('#rp-print');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    var copy = $('#sv-copy');
    if (copy) copy.addEventListener('click', function () { copySummary(b); });
    var edit = $('#sv-edit');
    if (edit) edit.addEventListener('click', function () {
      res.hidden = true;
      $('#sv-form').hidden = false;
      $('#sv-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* 매주 좋은 글 받아보기 — 편지 신청 시 기본으로 켜 두고, 끄실 수 있습니다. */
  function weeklyLetterOn() {
    var cb = document.getElementById('sv-weekly');
    return !cb || cb.checked;
  }

  /* 이 기기에 편지를 한 통 남깁니다 (assets/letter-archive.js). */
  function saveLetter(b, stage) {
    var A = window.CJLetterArchive;
    var sheet = $('#report-sheet');
    if (!A || !sheet) return;
    var titleEl = sheet.querySelector('.letter-title');
    var title = titleEl
      ? String(titleEl.innerHTML || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      : '';
    var who = (b.f && (b.f.guardian || b.f.name)) || '';
    A.save({
      ref: b.ref,
      title: title || (stage + ' 편지형 결과지'),
      date: b.date,
      round: STAGE2 ? null : (b.round || 1),
      stage: stage,
      name: who,
      html: sheet.outerHTML,
      text: sheet.innerText,
      /* 「나의 편지 보기」의 회차별 추이 요약에 쓰는 값 */
      indexes: STAGE2 ? null : (b.indexes || null),
      level: (b.L && b.L.key) || '',
      person: state.roundKey || keyOfName(b.f && (b.f.name || b.f.guardian)),
      personName: (b.f && (b.f.name || b.f.guardian)) || ''
    });
  }

  /* ── 요약 복사 ──────────────────────────────────────── */
  function copySummary(b) {
    var f = b.f;
    var lines = [];
    lines.push(STAGE2 ? '[참인재 나눔 상담] 2차 심층 서면상담 결과 요약' : '[참인재 나눔 상담] 사전 기초 설문 결과 요약');
    lines.push('- 접수번호: ' + b.ref);
    if (state.reservation) lines.push('- 예약 희망 일시: ' + (state.reservation.dateLabel || '') + ' ' + (state.reservation.time || ''));
    lines.push((b.L && b.L.key === 'adult' ? '- 성함: ' : '- 학생: ') + (f.name || f.guardian || '') + (f.grade ? ' (' + f.grade + ')' : ''));
    if (f.method) lines.push('- 희망 상담 방식: ' + f.method);
    lines.push('- 작성일: ' + b.date);
    if (!STAGE2) lines.push('- 회차: ' + (b.round || 1) + '회차 / 총 ' + (b.cap || LIMIT) + '회' + ((b.extra || 0) > 0 ? ' (기본 2회 + 추가 ' + b.extra + '회)' : ''));
    if (!STAGE2 && b.indexes) {
      lines.push('- 지수(50=보통): 불안 ' + fmtIndex(b.indexes.anxiety) +
        ' / 안정 ' + fmtIndex(b.indexes.stability) +
        ' / 학습집중 ' + fmtIndex(b.indexes.focus) +
        ' / 자신감·회복 ' + fmtIndex(b.indexes.confidence));
    }
    b.areas.forEach(function (o) {
      if (o.r.n === 0) { lines.push('- ' + o.area.title + ': 응답 없음'); return; }
      lines.push('- ' + o.area.title + ': ' + o.r.score + '점 · ' + BANDS[o.r.band].short);
    });
    var flagged = [];
    b.areas.forEach(function (o) { o.r.flagged.forEach(function (it) { flagged.push(it.q); }); });
    if (flagged.length) lines.push('- 눈에 띈 항목: ' + flagged.slice(0, 5).join(' / '));
    if (b.urgent.length) lines.push('- 먼저 상담이 필요한 항목이 있습니다.');
    lines.push('※ 정식 심리검사가 아닌 상담 준비용 기초 체크리스트입니다.');
    lines.push('- 문의: ' + PHONE);
    var text = lines.join('\n');

    function done() {
      var msg = $('#sv-copy-msg');
      if (msg) msg.hidden = false;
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

  /* ═══════════════════════════════════════════════════════
     상담 신청자 전용 잠금(게이트) — 2026-11-30
     -------------------------------------------------------
     · 지역 코드 NW-XXXX-CC 꼴 (code-issue.html 발급기에서 만든 무작위 코드)
     · 주소의 ?code=… 또는 이 브라우저 세션의 인증 기록이 있을 때만
       설문을 엽니다. 그 밖에는 안내·인증 화면만 보입니다.
     · 잠긴 상태에서는 init() 을 부르지 않아 문항을 그리지도 않습니다.
     ======================================================= */
  var GATE_KEY = 'chaminjaeSurveyGateCodeV1';

  /* 2026-12-03 — 고정 공용 코드(CMJ2026)를 없앴습니다.
     이제 code-issue.html 발급기가 만든 무작위 코드(NW-7K3Q-9C 꼴)만 통과합니다.
     형식과 체크섬 검사는 assets/gate-code.js 가 맡고, 그 파일을 읽지 못하면
     아무 코드도 통과시키지 않습니다(잠기는 쪽으로 실패). */
  function gateNormalize(raw) {
    var g = window.CJGateCode;
    if (!g) return '';
    return g.normalize(raw);
  }

  /* 인증 화면에서 실제로 통과한 코드 — 접수 메일에 함께 남깁니다. */
  var GATE_CURRENT = '';
  function gateCodeNow() {
    return GATE_CURRENT || gateFromSession();
  }
  function gateFromUrl() {
    try {
      return gateNormalize(new URLSearchParams(location.search).get('code'));
    } catch (e) { return ''; }
  }
  function gateFromSession() {
    try { return gateNormalize(sessionStorage.getItem(GATE_KEY)); } catch (e) { return ''; }
  }
  function gateRemember(code) {
    try { sessionStorage.setItem(GATE_KEY, code); } catch (e) { /* 무시 */ }
  }
  function gateUnlock() {
    document.body.classList.remove('sv-locked');
  }
  function gateError(msg) {
    var box = document.getElementById('sv-gate-error');
    if (!box) return;
    if (msg) { box.textContent = msg; box.hidden = false; }
    else { box.textContent = ''; box.hidden = true; }
  }
  function gateStartSurvey() {
    gateUnlock();
    init();
    try { window.scrollTo(0, 0); } catch (e) { /* 무시 */ }
  }
  function initGate() {
    var form = document.getElementById('sv-gate-form');
    var input = document.getElementById('sv-gate-code');
    if (!form || !input) return;

    form.addEventListener('submit', function (e) {
      if (e) e.preventDefault();
      var code = gateNormalize(input.value);
      if (!code) {
        gateError('인증 코드가 맞지 않습니다. 안내받으신 전용 링크나 코드를 다시 확인해 주세요.');
        try { input.focus(); } catch (e2) { /* 무시 */ }
        return;
      }
      gateRemember(code);
      GATE_CURRENT = code;
      gateStartSurvey();
    });

    input.addEventListener('input', function () { gateError(''); });

    /* 주소에 코드가 있었는데 형식이 맞지 않는 경우 */
    var raw = '';
    try { raw = (new URLSearchParams(location.search).get('code') || '').trim(); } catch (e3) { raw = ''; }
    if (raw) {
      gateError('링크의 인증 코드를 확인하지 못했습니다. 안내받으신 코드를 직접 입력해 주세요.');
      try { input.value = raw; } catch (e4) { /* 무시 */ }
    }
  }

  /* ── 초기화 ─────────────────────────────────────────── */
  function init() {
    DATA.scale = DATA.scale || ['전혀 아니다', '아니다', '보통', '그렇다', '매우 그렇다'];
    $$('.sv-tab').forEach(function (b) {
      b.addEventListener('click', function () { selectTab(b.getAttribute('data-level')); });
    });
    $('#sv-form').addEventListener('submit', onSubmit);
    var extraBtn = $('#sv-extra-btn');
    if (extraBtn) extraBtn.addEventListener('click', requestExtraRounds);

    /* 예약 연동 모드인지 먼저 확인합니다 (#sos 위젯에서 넘어온 경우). */
    state.reservation = readReservation();
    if (state.reservation) {
      applyReservation(state.reservation);
    } else {
      var params = new URLSearchParams(location.search);
      var lv = levelFromParam(params.get('level') || params.get('cat'));
      if (lv && DATA.levels[lv]) state.level = lv;
    }
    initAdultTypes();
    if (STAGE2) setupStage2();
    else {
      /* 이미 1차를 마친 분이 1차 문항을 다시 거치지 않도록, 2차 심층으로 바로 가는 링크에
         인증 코드·지역본부를 그대로 실어 둡니다. */
      var skipLink = document.getElementById('sv-skip-deep-link');
      if (skipLink) skipLink.href = surveyHref(2);
    }
    paintMode(state.reservation);
    paintBranch();
    selectTab(state.level);

    /* 예약 연동 모드: 신청자 성함이 이미 있으므로 두 회차를 다 쓴 경우 바로 안내합니다.
       2차 심화 설문은 1차 회차 기록과 별개라 회차 제한을 두지 않습니다. */
    if (!STAGE2) {
      syncRound();
      paintRoundStatus();
      if (state.reservation && !isUnlimitedTester(identityOf()) && state.round > state.cap) showLimit();
    }
  }

  /* 정적 HTML 에 적힌 대면상담 링크에도 지역본부를 붙입니다.
     (잠금 화면에서도 지역본부를 잃지 않도록 init 보다 먼저 실행합니다) */
  function applyConsultLinks() {
    $$('a[href^="index.html#sos"]').forEach(function (a) {
      var hash = String(a.getAttribute('href') || '').split('#')[1] || 'sos';
      a.setAttribute('href', consultUrl(hash));
    });
  }

  /* ── 시작: 잠금 확인 → 통과하면 설문, 아니면 인증 화면 ── */
  function start() {
    applyConsultLinks();
    var code = gateFromUrl() || gateFromSession();
    if (code) {
      gateRemember(code);
      GATE_CURRENT = code;
      gateUnlock();
      init();
      return;
    }
    initGate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
