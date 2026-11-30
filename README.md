# 참인재미래교육협회 홈페이지

무료 호스팅(GitHub Pages)으로 운영하는 정적 홈페이지입니다.
첫 화면의 카페 창가 사진과 같은 결로, 영역마다 **따뜻한 라떼 베이지 · 웜 샌드 · 세이지 올리브** 톤이
리듬감 있게 바뀌고, 출범선언·세 가지 힘처럼 잠시 쉬어 가는 자리는 **깊은 에스프레소 띠 + 크림 글씨**로
대비를 줍니다. 색이 깔린 바탕 위에서는 카드가 웜 아이보리(`#FAF7F2`) 판으로 또렷이 떠오릅니다.
협회 블로그(`human_first_kr`)의 소식과 칼럼을 그대로 이어 받습니다.

- 주소(도메인 연결 후): **https://chaminjae.or.kr**
- 네이버 블로그: https://blog.naver.com/human_first_kr
- 문의: 02-493-8899 · kimchitouch@gmail.com

## 화면 구성

> **2026-11-30 개편 — 카테고리 접기(아코디언) + 18 → 9 통합.** 첫 화면의 간판(대문 · 6칸 빠른 메뉴)만 펼쳐 두고,
> 그 아래 안내는 모두 **제목 + 한 줄 요약 + `펼치기`** 막대로 접어 두었습니다. 막대를 누르면 부드럽게 펼쳐지고 다시 누르면 접히며,
> 한 번에 한 칸만 열립니다. 같은 날 회장님 요청으로 **겹치던 카테고리를 9개로 합쳤습니다** —
> 고민 띠는 나눔 상담 안으로, 세 가지 힘·회장 인사말·정관은 협회 소개 안으로, 조직도와 전국 지역본부는 한 칸으로,
> 개소 축하 게시판은 소식 안으로, 응원 파트너는 협력 기관 안으로, 회원 가입·회원이 되는 방법·후원 안내는 한 칸으로,
> FAQ는 문의 안으로 들어갔습니다. 예전 해시 주소(`#about` · `#organization` · `#governance` · `#regions` · `#village` ·
> `#board` · `#faq` · `#membership` · `#support` · `#sos` 등)로 들어오면 그 칸(또는 그 안의 접이식 블록)이 자동으로 펼쳐진 채
> 그 자리로 이동합니다(`assets/accordion.js`). 접힌 내용도 HTML 안에 그대로 있어 검색·인용에는 남습니다.
>
> **2026-11-30 두 번째 다듬기 — 카테고리 카드형 목록.** 「홈페이지 안내 / 궁금한 항목만 펼쳐 보세요」 머리 블록을 걷어
> 빠른 메뉴 아래에서 바로 본론이 나오게 했습니다. **나눔 상담(`#sos`)은 맨 위의 따뜻한 전용 카드**로 따로 세워
> 웜 크림 바탕 · 골드 테두리 · 위쪽 골드 라인 · `먼저 만나 보세요` 네이비 배지 · 살짝 띄운 그림자를 주었고,
> 나머지 **8개 구역은 둥근 카드**로 바꿔 구역마다 아이보리 · 세이지 · 샌드 · 블루그레이 톤을 번갈아 깔고
> 왼쪽 얇은 컬러 악센트와 `01`~`08` 번호 배지를 붙였습니다(카드 사이 간격을 두어 흰 줄이 이어지지 않습니다).
> 접힘·펼침 동작, `#sos`·`#regions` 등 해시 이동, 모바일 17.5px 제목 글씨는 그대로입니다.
>
> **2026-11-30 세 번째 다듬기 — 2열 네모 사각형 타일 · 나눔 상담 딥 네이비 · 마무리 문구.** 01~08 안내를 세로 막대 여덟 개 대신
> **좌우 2열 정사각형 타일**로 깔았습니다(모바일 390px 2열 → 700px부터 4열, `grid-template-columns:repeat(2,1fr)` · `aspect-ratio:1`).
> 타일을 누르면 그 타일이 활성 표시(`접기`·× 표시, 아래 카테고리 색 띠)되고 **본문 패널이 그 줄 바로 아래 두 칸 폭 전체
> (`grid-column:1/-1`)로 펼쳐지며**, 다시 누르거나 다른 타일을 누르면 접히고 바뀝니다(한 번에 한 칸 · 해시 `#about`…`#contact`
> 및 안쪽 `#regions`·`#village`·`#faq`·`#board`·`#governance` 이동 그대로). 구현은 카드를 `display:contents` 로 풀어
> 타일(막대)과 패널을 그리드 항목으로 두고 `order` 로 줄 아래에 놓는 방식이고, 접힌 패널은 `display:none` 이라 빈 줄이 남지 않습니다
> (접히는 동안은 `is-closing` 으로 잠깐 남겨 둡니다). **나눔 상담 카드는 딥 네이비**(#1B3455→#0F2038 + 골드 라인·골드 배지)로 바꿔
> 아래 크림톤 타일과 한눈에 구별되고, 펼친 안쪽은 밝은 종이색(#FFFDF8→#FBF5E9)을 유지합니다. 마무리 띠는
> **「한 사람의 마음을 세우는 일, 우리가 하겠습니다.」 + `평생동행 프로젝트` 작은 알약 + `함께하기 · 회원 가입 안내`** 로 바뀌었습니다.

| 순서 | 섹션 | 내용 |
| --- | --- | --- |
| – | 공지 배너 | 가장 최근 공지가 상단에 한 줄로 표시 |
| – | 첫 화면 | 대표 인사말, 핵심 철학, 노을 사진(손을 맞잡은 여섯 사람) |
| – | 빠른 바로가기 | 협회 소개 · 주요 사업 · 활동 갤러리 · 네이버 블로그 · 가입하기 |
| 01 | **나눔 상담** (`#sos`, `#worry` · `#sos-time`) | 「☀️ 함께 걷는 참인재 나눔 상담」 — **기본은 접힘**이고, 빠른 메뉴·대문 단추·`#sos` 해시로 들어오면 펼쳐집니다. 안에 ① 학부모님이 전해 주신 **고민 15가지 띠** ② **심플한 1차 → 2차 구조** — **1차 · 서면 만남**(성함·연락처·이메일(선택)·구분·나누고 싶은 이야기(선택)·동의 → `1차 편지형 결과지 받기` → `survey.html?from=letter&code=…`)과 **2차 · 다음 걸음** 세 갈래(2차 심화 설문 / 응원 안부 편지(주기 1주·2주·1달·6개월) / 대면 상담 — 평일 10:00~19:00·토 10:00~17:00, 30분 단위, 화·목 15:30·16:00 · 수·금 14:30·15:00 고정 마감, 오늘은 3시간 뒤부터, 겨울방학 휴강 12/31~1/3) |
| 02 | **협회 소개** (`#about`, `#values` · `#greeting` · `#governance`) | 철학·소개 글과 출범 사진, **세 가지 힘**(회복탄력성·공감·자존감 남색 띠), **회장 인사말**, 비전 로드맵 4단계, 그리고 맨 아래 **정관 · 규정**(작은 접이식 — 누르면 정관 요약 카드·정관 전문 제1~21조·임원 선임과 전문강사 위촉 규정이 열립니다). 협회 개요 박스는 소개 글로 합쳐 중복을 없앴습니다 |
| 03 | **조직도 · 전국 지역본부** (`#organization`, `#regions`) | 조직을 **깔끔한 표**로 — 전국회장 · 총괄이사 · 시·도·거점 본부장 · 구·군 지역장 · 전문강사진 · 지역별 협업기관 · 전국 지역본부. **각 줄을 누르면** 그 자리의 프로필 사진·역할·지역 페이지 링크가 그 자리에서 펼쳐지고, 전국 지역본부 줄을 누르면 9개 탭 **전국 80곳 거점**(서울 25개 자치구 · 경기 13 · 인천 10 · 강원 4 · 충청 6 · 전라 5 · 경상 7 · 부산 8 · 제주 2)이 표 아래에 열립니다. 지역 이름을 누르면 **지역본부 예시 페이지**(`branch/?id=…`)로 이동합니다 |
| 04 | 주요 사업 (`#programs`, `#award` · `#companion` · `#curriculum`) | **핵심 추진사업 인포그래픽** + 4대 핵심 프로그램 + 보드게임 지도사 24시간 커리큘럼 + 「필사 365」 캠페인 노트 + 참스승 표창 + 느린학습자 평생동행 프로젝트, 출범선언 띠와 가치 흐르는 띠 |
| 05 | 활동 갤러리 (`#gallery`) | 활동 사진 카드(사진이 준비되지 않은 자리는 ‘사진 준비 중’ 카드) |
| 06 | **소식 · 블로그** (`#news`, `#board`) | 네이버 블로그 글 카드 + 공지사항 목록 + **🎉 개소 축하 · 협회 소식 게시판**(새 지부·협력기관·응원 파트너 소식과 **축하 한마디 · 새 소식 남기기** 폼 — `chaminjae.office@gmail.com`, FormSubmit) |
| 07 | **협력 기관 · 응원 파트너** (`#partners`, `#village`) | 공인 협력 학원·기관 카드(카드 하단에 `블로그 가기` + `지역본부 페이지 보기`) + 공식 인증 교육관 5대 혜택 + 협약 3단계 + 「한 아이를 키우려면, 온 마을이 필요합니다」 응원 파트너 카드(린스튜디오 · 싱플러스잉글리쉬 화성동탄지사 · 외대HS어학원 도봉브랜치 · 이화학원) |
| 08 | **회원 가입 · 후원** (`#join`, `#membership` · `#support`) | 네 가지 참여 유형 **회비표**(연간 회비·역할·혜택, 모바일은 카드로) + 회비 안내 문구 + **가입 3단계** + 온라인 신청서 3종(회원 가입 · 협업 기관·인증관 · 일시·특별 후원) + **후원 안내**(정기 · 일시·특별 · 재능·교육 나눔을 한 장의 후원·참여 신청서로 — 신청서 3번 ‘후원 구분’에서 고름) + 입금 계좌. 이메일·출력용 신청서 양식은 넣지 않았습니다 |
| 09 | **문의 · 자주 묻는 질문** (`#contact`, `#faq`) | 나눔 상담 카드 + 전화·이메일·블로그·주소·약도 링크·홈페이지 QR + 자주 묻는 질문 아코디언 |
| – | 마무리 띠 · 바닥글 | 「한 사람의 마음을 세우는 일, 우리가 하겠습니다」 + `평생동행 프로젝트` + `함께하기 · 회원 가입 안내`와 메뉴·연락처 |

### 회비와 후원 (요약)
일반회원 월 3,000원(연 36,000원) · 정회원 월 1만 원(연 12만 원) · 공식 인증 교육관 연 36만 원(2027-06-30까지 정회원 회비만, 현판 제작비 협회 부담) · 임원 위촉 + 인증 교육관 연 50만 원.
**정기회비는 투명하게 차세대와 어려운 이웃들의 마음건강 회복프로그램에 쓰입니다** — 회비표 아래에 이 문구가 늘 함께 보입니다.

## 폴더 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 홈페이지 첫 화면 (모든 섹션) |
| `assets/style.css` | 색·글꼴·레이아웃 |
| `assets/app.js` | 갤러리·소식·공지·FAQ·협력 기관·연락처를 JSON에서 그리는 스크립트 |
| `assets/sos.js` | 나눔 상담 위젯 v2 — 1차 서면 만남 + 2차 세 갈래(심화 설문·응원 편지·대면). 대면 일정은 `HOURS`·`FIXED_BLOCKED`·`BOOKED_SLOTS`·`LEAD_MINUTES`(180분)·`CLOSED_DATES` 로 조정 |
| `assets/survey.js` | 1차 사전 기초 설문 — **초등부 · 중등부 · 고등부 · 성인·부모** 네 탭. 대상별 3영역 문항·네 지수(불안·안정·집중·자신감)·편지형 결과지·회차(한 이름 2회) 기록 |
| `assets/survey-letter.js` | 결과지 편지 본문 — 대상별 도입 4문단, 영역·단계별 심화 해설·오늘 건넬 말·주간 루틴, 2회차 칭찬·심화 문구 |
| `assets/survey-deep.js` | 2차 심화 설문 문항·심화 편지 문장(초·중·고 4영역: 가정·정서·관계·자기효능감 / **성인·부모 4영역: 역할 부담·부부·자녀 소통·나만의 시간과 자존감·위기 체크**) |
| `assets/village-partners.js` | 지역본부 페이지가 읽는 후원·응원 파트너 데이터(`site-data.json` 에서 생성) |
| `assets/accordion.js` | 카테고리 접기(아코디언) 동작 — 한 칸씩 열기·접기, 해시(`#regions` 등)로 들어올 때 그 칸 펼치기, 접힌 본문은 `inert` |
| `assets/news-board.js` | 개소 축하 · 협회 소식 게시판 — 지역본부 페이지에 카드를 그리고(`data-news-board`), `#board` 축하 글 폼 전송(FormSubmit)을 맡음 |
| `assets/news-board-data.js` | 게시판 글 데이터(`site-data.json` 의 `newsBoard` 에서 생성) |
| `assets/hero-hands.jpg` · `.webp` | 첫 화면 사진 – 노을 아래 손을 맞잡은 여섯 사람 |
| `assets/greeting-together.jpg` · `.webp` | 인사말 사진 – 노을을 바라보는 두 사람 |
| `assets/campaign-writing365.jpg` · `.webp` | 주요 사업 캠페인 패널 – 「필사 365」 노트 |
| `assets/gallery-hands.jpg` · `.webp` | 갤러리 – 손을 맞잡은 노을 (4:3) |
| `assets/gallery-together.jpg` · `.webp` | 갤러리 – 노을 아래 두 사람 (4:3) |
| `assets/gallery-writing365.jpg` · `.webp` | 갤러리 – 「필사 365」 노트 (3:4) |
| `assets/gallery-reading.jpg` · `.webp` | 갤러리 – 노란 책과 함께한 아침 (4:3, 흰 여백 제거) |
| `assets/hero-warmth.*` · `program-empathy.*` · `gallery-*.png` | 이전에 쓰던 수채화 일러스트 (지금은 화면에 쓰지 않고 보관만 함) |
| `assets/og-image.jpg` | 카카오톡·SNS 공유 미리보기 이미지 |
| `assets/post-1-hands.jpg` · `post-2-study` · `post-3-boardgame` · `post-4-reading` | 소식·블로그 카드 사진 – 캔바 무료 실제 사진(가을 산책길 손잡은 손, 책상에서 공부하는 아이, 나무 보드게임 교구, 함께 책 읽는 어머니와 아이). 같은 이름의 `.webp` 동반 |
| `assets/qr-chaminjae.svg` | 홈페이지 QR 코드 (chaminjae.or.kr) |
| `data/site-data.json` | **공지 · 블로그 글 · 갤러리 · 비전 로드맵 · 정관·내부 규정 · 핵심 추진사업 인포그래픽 · 4대 프로그램 · 보드게임 커리큘럼 · 인증 교육관 혜택·절차 · 회원 유형/회비·신청서 · 협력 기관 · FAQ · 후원 계좌 · 연락처** |
| `CNAME` | 사용자 도메인 `chaminjae.or.kr` |
| `404.html` | 없는 주소로 들어왔을 때 보이는 화면 |
| `robots.txt` · `sitemap.xml` | 검색엔진 안내 |
| `tools/prepare-photos.py` | 제공받은 사진을 다듬어 `assets/` 에 저장 (여백 자르기·비율 맞추기·webp 생성) |
| `tools/preview.py` | 로컬 서버로 띄워 콘솔 오류·깨진 이미지·가로 넘침을 점검하고 미리보기 PNG 를 만듦 |
| `tools/sync-static.py` | JSON 내용을 `index.html` 기본 마크업에도 반영하는 도우미(비전·정관/규정·프로그램·핵심 추진사업 인포그래픽·보드게임 커리큘럼·인증 교육관·회비표·신청서 포함) |
| `gwanak/index.html` | **제2호 협력기관·지역본부 예시 페이지** (관악지역본부 · 쏘윌아이). 예시 데모이며 메인 상단 메뉴에는 올리지 않습니다. `noindex` |
| `branch/index.html` | **전국 지역본부 예시 템플릿** — 주소에 `?id=gangnam` 처럼 지역 코드만 바꾸면 어느 지역이든 같은 화면이 열립니다(서울 25개 구 · 경기 10개 권역 · 부산 8개 권역). `noindex` |
| `assets/branch.js` | 지역본부 설정 한 곳 — `BRANCH_REGISTRY`(지역 목록 · 기관명 `org` · 본부장 `head` · 이메일 `email`)와 `BRANCH_REGIONS`(서울·경기·부산 묶음). 정식 협약 시 세 값만 채우면 실운영으로 바뀝니다 |
| `assets/regions.css` · `assets/regions.js` | 본점 「전국 지역본부」 섹션 스타일과 서울·경기·부산 탭 |
| `assets/branch.css` | 지역본부 예시 페이지 전용 스타일 (예시 데모 띠·대문·확장 모델 비교표·상담 카드·개통 안내). `style.css` 위에 얹습니다 |
| `assets/survey.js` · `weekly.js` | `?branch=gwanak` 이 붙으면 지역본부 예시 모드 — 지역 이름·수신 메일(예시)을 화면에 보여 주고 **실제 전송은 하지 않습니다**. 주간 기록은 `?code=youngi`(별칭 ‘영이’) 로 1~5주차 예시를 열 수 있습니다 |
| `survey.html` 탭 | 네 대상 — `초등부` · `중등부` · `고등부` · **`성인·부모`**. `#sos` 에서 구분을 `부모·가족·성인` 으로 고르고 넘어오면 성인·부모 탭이 자동 선택되고, 기본 정보도 `성함(또는 별명)`·`관심 주제`(부모·양육 / 부부·가족 / 나의 진로·마음 돌봄)로 바뀝니다. 주소의 `?cat=adult`·`?level=adult` 로도 열립니다 |
| `survey.html` 인증 코드 | **상담 신청자 전용 잠금**. 코드가 없으면 안내·인증 화면만 보이고 문항은 그리지 않습니다. 본부 공용 `CMJ2026`, 지부 코드 `CMJ-CLS`·`CMJ-GWANAK`·`CMJ-BUCHEON`·`CMJ-NOWON`·`CMJ-BUSAN` 등 `CMJ-`로 시작하는 코드(대소문자 무시). `?code=…` 전용 링크로 들어오면 바로 열립니다 |

## 지역본부(협력기관) 예시 페이지 — `gwanak/`

2호점(관악지역본부 · 쏘윌아이)처럼 지역본부로 협약하는 기관에 **협약하면 어떤 전용 화면과 상담·설문을 갖게 되는지** 미리 보여 주는 예시 페이지입니다.

- 주소: **https://chaminjae2026.github.io/gwanak/** (메인 메뉴에는 노출하지 않음 · `noindex,nofollow`)
- 구성: 예시 데모 띠 + 협회 홈페이지 링크 → 지역본부 소개 → 4대 프로그램·평생동행의 관악 적용 예시 → **확장 모델 비교표(유형 A 전용 미니 홈페이지 / 유형 B 기존 블로그·홈페이지 연계)** → 관악 전용 나눔 상담·설문 예시 → 시작 3단계 → **온 마을 후원·응원 파트너 코너(첫 파트너를 기다리는 안내 카드·동참 안내)** → 문의 띠. 대문에 `우리 지역 응원 파트너 ↓`, 머리글 메뉴에 `응원 파트너`(`#village`) 바로가기가 있습니다.
- 연결된 예시 화면
  - 첫 상담 사전 설문: `survey.html?branch=gwanak` — 상담 신청 후 받은 전용 코드(`CMJ-GWANAK`)로 입장합니다. 입장하면 상단 지역 띠, 지역 인사말, 관악지역본부 원장님 메일(예시) 안내가 붙습니다.
  - 주간 변화 기록: `weekly.html?code=youngi&week=1` (1~5주차) — 별칭 ‘영이’, 원장님·담당 선생님께 전달된다는 안내로 바뀝니다.
- **예시 모드에서는 아무것도 전송되지 않습니다.** 예시 이메일은 `soowill.gwanak@example.com`(example.com)이며 어떤 메일도 발송하지 않습니다. 셀프 확인 모드와 같게 브라우저 안에서만 계산됩니다.
- 실제 협약 뒤 바꿀 곳: `assets/survey.js`·`assets/weekly.js` 의 `BRANCHES.gwanak`(지역명·기관명·**실제 수신 메일**·인사말), `assets/weekly.js` 의 `PEOPLE`(학생 별칭·코드). 주간 기록은 `demo: true` 를 `false` 로 바꾸면 실제 전송으로 동작합니다.
- 지역을 늘릴 때는 `assets/branch.js` 의 `BRANCH_REGISTRY` 에 한 줄 추가하고, `index.html` 의 `#regions` 지역 칩에 한 줄을 더하면 됩니다(폴더 복제 불필요).

## 전국 지역본부 — `branch/?id=…`

예비 협력기관과 본부장님께 “협약하면 어떤 전용 페이지를 갖게 되는지” 한 번에 보여 드리는 **공용 템플릿**입니다.

- 주소: **https://chaminjae2026.github.io/branch/?id=gangnam** (메인 상단 메뉴에는 노출하지 않음 · `noindex,nofollow`)
- 본점 홈페이지의 **「전국 지역본부」**(`index.html#regions`)에서 9개 탭(서울·경기·인천·강원·충청·전라·경상·부산·제주)을 골라 열 수 있습니다. 관악구 칩은 기존 `gwanak/`(쏘윌아이) 예시로 연결되고, 부산 권역은 최금옥 부산본부장님이 지역 사업을 총괄한다는 안내가 붙습니다.
- **조직 위계(2026-11-30)** — 전국회장 → 총괄이사 → **시·도/거점 본부장** → **구·군 지역장**. 인천은 기존 5개 권역을 **8구·2군 10개 지역장 거점**(`incheon-junggu`·`incheon-donggu`·`michuhol`·`yeonsu`·`namdong`·`bupyeong`·`gyeyang`·`incheon-seo`·`ganghwa`·`ongjin`)으로 나눴고, 예전 주소(`incheon_namdong` 등 5개)는 alias 로 새 거점으로 넘어갑니다. 경기 부천은 임유정 본부장 체제 위에 **원미구·소사구·오정구 지역장 거점**(`bucheon-wonmi`·`bucheon-sosa`·`bucheon-ojeong`)을 두었습니다.
- **`tier: 'district'`** — 레지스트리의 지역에 이 값을 넣으면 그 페이지의 호칭이 `본부장` 대신 **`지역장`** 으로 바뀌고(카드·메일 안내·개통 안내), 값이 비어 있을 때 `협약 시 지역장 등록` 으로 표시됩니다. `children: ['bucheon-wonmi', …]` 를 넣은 본부는 대문 리드와 카드에 ‘구·군 지역장 거점’ 목록이 함께 나옵니다.
- 화면 구성: 예시 미리보기 띠 + 본점 홈페이지로 → 지역본부 대문 → 지역본부 소개(협력기관명·본부장·전용 이메일 카드) → 4대 프로그램·평생동행의 지역 적용 예시 → 첫 상담 설문·주간 변화 설문 미리보기 → 개통 안내(세 값만 등록하면 같은 날 개통) → **온 마을 후원·응원 파트너(`#village`)** → 문의 띠.
  - 대문(`.branch-hero-actions`)의 `사전 설문 · 전용 코드로 입장` 바로 옆에 **`우리 지역 응원 파트너 ↓`**(`#village`), 머리글 메뉴(`.branch-nav`)에 **`응원 파트너`**(`#village`)를 두어 첫 화면에서 한 번에 내려갈 수 있습니다. 두 버튼은 정식 지역본부·예시 데모 모두에 보이며(`branch.js` 에서 감추지 않음), 손바닥 화면(≤560px)에서는 대문 버튼이 같은 너비로 한 줄씩 쌓입니다.
  - `#village` 는 등록된 지역 파트너가 없어도 감추지 않고, 「지역 후원 · 응원 파트너 모집 중 / {지역}의 첫 번째 응원 파트너」 안내 카드를 한 장 세웁니다(정식 지역본부는 본부장 성함이 리드에 들어가고, 예시 화면에는 ‘예시 안내’ 한 줄). 본부장님이 지역 학원·가게를 섭외할 때 그 화면을 그대로 보여 줄 수 있습니다. 정식 페이지는 개통 안내를 감추므로 상담·결과지 다음, 곧바로 이 코너가 이어집니다.
- 지역본부 미리보기의 설문은 `survey.html?branch=demo&region=gangnam`, 주간 기록은 `weekly.html?branch=demo&region=gangnam&week=1` 로 열리며, 지역 이름만 바뀌고 **아무 것도 전송되지 않습니다**.
- **브랜드 운영 원칙** — 디자인·컨셉·공통 문구·화면 구성의 수정 권한은 **협회 본부(회장)**에게만 있습니다. 지역본부는 정식 협약 시 **기관명·본부장 성함·이메일**만 연결되어 일관된 브랜드로 운영됩니다. 주소의 지역 코드(`?id=…`)는 어느 지역을 보여 줄지만 정하고, 디자인·컨셉·공통 문구는 바꾸지 못합니다(화면에 고정 문구로도 안내합니다).
- 정식 협약 시: `assets/branch.js` 의 그 지역 줄에서 `org` · `head` · `email` 세 값을 채우면 예시 띠가 사라지고 실운영 화면이 됩니다. 별도 도메인을 붙이려면 `CNAME`·DNS 만 연결하면 같은 화면이 그 주소로 열립니다.

---

## 1. 자주 고치는 곳 — `data/site-data.json`

글자만 바꾸면 홈페이지에 바로 반영됩니다. 저장 후 새로고침하면 됩니다.

### 개소 축하 · 협회 소식 게시판 (`newsBoard`)

```json
"newsBoard": {
  "posts": [
    { "date": "2026-11-30", "tag": "협약", "title": "제3호 협력기관 — …",
      "body": "카드에 보일 두세 문장", "meta": "경기 부천 · 임유정 본부장",
      "link": { "label": "부천지역본부 보기", "href": "branch/?id=bucheon" } }
  ]
}
```

- 새 글은 `posts` 맨 위에 한 덩어리만 더하면 됩니다. 화면은 날짜 내림차순으로 정렬합니다(`date` 는 `YYYY-MM-DD`).
- `href` 는 본점 기준 주소(`branch/?id=…`, `gwanak/`, `#village`)로 적습니다. 지역본부 페이지에서는 스크립트가 `../` 를 붙여 풀어 줍니다.
- 고친 뒤 `python3 tools/sync-static.py` 를 실행하면 `index.html` 카드와 `assets/news-board-data.js` 가 함께 갱신됩니다.
- 방문자가 보낸 축하 글은 사이트에 바로 올라가지 않고 협회 메일(`chaminjae.office@gmail.com`)로만 접수됩니다. 확인 후 위 `posts` 에 옮겨 적습니다.

### 공지사항 · 블로그 글
```json
"notices": [
  { "tag": "공지", "date": "2026-11-27", "title": "제목", "body": "내용" }
],
"posts": [
  { "category": "칼럼", "date": "2026-11-20", "title": "글 제목",
    "excerpt": "미리보기 한두 문장", "url": "https://blog.naver.com/human_first_kr/글번호" }
]
```
- `posts`의 첫 번째 글이 큰 카드로 보입니다.
- `date`는 `YYYY-MM-DD` 형식으로 적어 주세요.
- `notices`의 첫 항목이 화면 맨 위 공지 배너에 표시됩니다.

### 활동 갤러리
```json
"gallery": [
  { "image": "assets/활동사진.jpg", "webp": "", "badge": "2026 워크숍",
    "title": "참부모 감정코칭 워크숍", "meta": "2026. 11. 12.",
    "description": "사진 설명", "alt": "사진을 설명하는 한 문장" }
]
```
- 사진 파일을 `assets/` 폴더에 넣고 `image` 경로만 적으면 됩니다.
- `image`를 비워 두면 “사진 준비 중” 카드로 표시됩니다.
- `webp`가 비어 있으면 PNG/JPG를 그대로 사용합니다. (용량을 줄이고 싶을 때만 사용)

### 공인 협력 기관
```json
"partners": [
  { "name": "○○학원", "logo": "assets/partner-○○.png", "category": "학원 · 교육 기관",
    "region": "서울 중랑구", "description": "기관 소개 한두 문장",
    "url": "https://blog.naver.com/기관블로그" }
]
```
- `name`과 `url`을 채우면 카드를 누를 때 기관 블로그·홈페이지로 이동합니다.
- `logo`를 비우면 기관 이름의 첫 글자가 표시됩니다.
- `name`을 비워 두면 “협력 기관 등록 예정” 안내 카드로 남습니다.

### 비전 로드맵 · 4대 핵심 프로그램 · 인증 교육관 · 회원 유형
```json
"vision": { "label": "비전 로드맵", "title": "제목", "lead": "설명",
            "steps": [ { "num": "01", "state": "완료", "title": "제목", "desc": "설명" } ] },
"programs": [ { "num": "01", "icon": "writing", "title": "프로그램 이름",
                "desc": "설명", "tags": ["태그"] } ],
"certification": { "label": "공식 인증 교육관", "title": "제목", "lead": "설명",
                   "benefits": [ { "num": "01", "title": "혜택", "desc": "설명" } ],
                   "processLabel": "협약 및 시작 절차", "processTitle": "제목", "processLead": "설명",
                   "process": [ { "num": "1단계", "title": "제목", "desc": "설명" } ] },
"membership": { "types": [ { "name": "일반회원", "sub": "후원회원", "fee": "월 3,000원",
                             "feeYear": "연 36,000원", "roles": ["역할"], "benefits": ["혜택"] } ],
                "notes": ["안내 문구"], "apply": { "fields": ["신청 항목"], "form": "신청 양식",
                             "email": "chaminjae.office@gmail.com", "phone": "02-493-8899" } }
```
- `programs[].icon`은 `writing` · `dice` · `chat` · `hand` 중 하나입니다.
- 회비표의 `fee`(월 환산)와 `feeYear`(연간) 자리에 금액이 그대로 들어갑니다.
- `membership.apply.form`은 화면의 신청 양식과 ‘신청서 이메일로 보내기’ 메일 본문에 함께 쓰입니다.
- 이 네 가지는 `python3 tools/sync-static.py`를 실행해야 `index.html`에도 반영됩니다.

### 협회 조직도 (`organization`)
```json
"organization": { "label": "협회 조직도", "title": "제목", "lead": "설명", "note": "하단 안내 문구",
                  "linkLabel": "지역별 협업기관 함께하기", "linkHref": "#partners",
                  "levels": [
                    { "id": "chair", "label": "대표", "layout": "single",
                      "members": [ { "role": "회장", "name": "최금란", "desc": "역할 설명",
                                     "photo": "assets/org-chair-choi.jpg",
                                     "photoWebp": "assets/org-chair-choi.webp", "accent": true } ] },
                    { "id": "divisions", "label": "지역본부 · 전문강사진", "layout": "pair",
                      "groups": [ { "label": "지역본부", "note": "권역 안내",
                                    "members": [ { "role": "부산본부장", "name": "최금옥" } ],
                                    "pending": "권역 본부 순차 개설" } ] },
                    { "id": "partners", "label": "지역별 협업기관", "layout": "wide", "note": "안내",
                      "members": [ { "role": "지역", "name": "기관명", "desc": "설명",
                                     "href": "#partners", "linkLabel": "보기" },
                                   { "role": "추가 예정", "name": "지역 협업기관", "pending": true } ] }
                  ] }
```
- `levels[].layout`은 `single`(한 사람 카드) · `pair`(두 묶음 나란히) · `band`(라벨이 붙은 가로 띠 — 구성원 카드를 3열 그리드로) · `wide`(협업기관 카드 묶음) 중 하나이고, 순서대로 위에서 아래로 연결선이 그려집니다. 지금은 `single`(총괄이사) → `band`(시·도·거점 본부장) → `band`(구·군 지역장) → `band`(전문강사진) → `wide`(지역별 협업기관) 순서입니다.
- 구성원 사진은 `photo`(jpg) · `photoWebp`(webp)에 경로를 넣으면 카드 왼쪽에 표시되고, 없으면 이름 첫 글자 이니셜 배지가 나옵니다. 사진은 4:5(720×900)로 잘라 `assets/`에 두고, 얼굴이 잘리지 않도록 CSS가 `object-fit: cover; object-position: 50% 18%`로 채웁니다.
- `accent: true`는 회장 카드처럼 진한 초록 강조 카드, `pending: true`는 점선 ‘추가 예정’ 카드입니다.
- 조직도도 정적으로 그려지므로 `python3 tools/sync-static.py`를 실행해 `index.html`에 반영합니다(자바스크립트가 꺼져 있어도 보입니다).

### 온라인 신청서(네이버 폼) 링크
```json
"membership": { "apply": { "onlineLabel": "온라인 신청서 (네이버 폼)", "onlineNote": "안내 문구",
  "online": [ { "label": "회원 가입 신청서 작성하기", "url": "https://naver.me/5su7RoTT",
                 "desc": "일반·정회원, 임원 위촉, 후원인", "primary": true } ],
  "offlineLabel": "이메일·출력 접수" } },
"certification": { "cta": { "label": "공식 인증 교육관 · 협업 기관 신청하기",
                             "url": "https://naver.me/GvWI7PFZ", "note": "안내 문구" } },
"support": { "donationForm": { "label": "일시 · 특별 후원 신청서 작성하기", "url": "https://naver.me/xzH1pb1u",
                                "desc": "안내 문구" } }
```
- 세 신청서는 모두 `target="_blank" rel="noopener"`로 새 창에서 열립니다. 가입 코너(`#join`)의 버튼 3종과 `#partners` 모집 CTA(기관), `#support`(후원)에 각각 연결됩니다.
- 가입 코너(`#join`)는 `membership.join`에서 고칩니다. `join.forms` 배열(없으면 `apply.online`을 씀)의 항목이 `#join`의 온라인 신청 버튼이 되고, `feesLabel`·`feesNote`·`earlyBadge`·`formsLabel`·`formsNote`·`accountLabel`·`accountNote`로 문구를 바꿉니다. 회비 카드는 `membership.types`를 그대로 씁니다.
- `#apply`의 온라인 신청 버튼은 가입 코너로 옮겼고, `#apply`에는 이메일·출력용 신청서 양식만 남겼습니다. `membership.apply.online` 배열은 가입 코너의 버튼 순서·문구를 고칠 때 함께 쓰입니다.
- `JOIN-FEES`·`JOIN-FORMS`·`JOIN-ACCOUNT`·`MEMBERSHIP-TABLE`·`APPLY`·`PARTNER-CTA`·`SUPPORT-APPLY` 표식이 `index.html`에 있으므로 `python3 tools/sync-static.py`로 정적 반영합니다.

### 정관 · 내부 규정 · 보드게임 커리큘럼
```json
"governance": { "num": "02", "label": "정관과 규정", "title": "섹션 제목", "lead": "섹션 설명",
                "cards": [ { "num": "01", "title": "카드 제목", "items": ["항목"], "foot": "각주(선택)" } ],
                "charter": { "summary": "정관 전문 보기", "meta": "제1조 ~ 제21조 · 7개 장",
                             "chapters": [ { "title": "제1장 총칙",
                                            "articles": [ { "no": "제1조", "name": "명칭", "body": ["본문 문단"] } ] } ] },
                "rules": { "label": "내부 규정", "title": "규정 이름", "meta": "제정일",
                           "principles": ["기본 원칙"], "qualifications": ["임원 자격"],
                           "tiers": [ { "name": "회장", "desc": "기준" } ],
                           "procedure": [ { "num": "01", "title": "단계", "desc": "설명" } ],
                           "termNote": "임기 안내", "fields": [ { "name": "분야", "desc": "설명" } ],
                           "detail": { "summary": "규정 전문 보기", "chapters": [ … ] } } },
"curriculum": { "label": "보드게임 지도사 24시간 교육과정", "title": "제목", "lead": "설명",
                "totalLabel": "총 24시간",
                "modules": [ { "num": "모듈 1", "hours": "4시간", "title": "제목", "items": ["내용"] },
                             { "num": "모듈 2", "hours": "12시간", "title": "제목",
                               "areas": [ { "name": "수리·논리력", "desc": "대표 게임" } ] } ],
                "synergy": [ { "num": "01", "title": "연계", "desc": "설명" } ] }
```
- 정관·규정 본문(`body`)의 문단이 숫자로 시작하면 번호 항목으로, `·`로 시작하면 하위 목록으로 보입니다.
- 두 블록도 `python3 tools/sync-static.py`를 실행해야 `index.html`에 반영됩니다.

### 자주 묻는 질문(FAQ)
```json
"faq": [ { "q": "질문", "a": "답변" } ]
```
첫 번째 항목은 펼쳐진 상태로 시작합니다.

### 후원 계좌
```json
"support": {
  "bank": "○○은행", "accountNumber": "000-000-000000", "accountHolder": "참인재미래교육협회",
  "placeholder": "[협회 후원 계좌 정보 입력 예정]", "note": "안내 문구"
}
```
`bank`와 `accountNumber`를 채우면 `[협회 후원 계좌 정보 입력 예정]` 자리에
실제 계좌가 표시됩니다. 비워 두면 준비 중 안내가 그대로 보입니다.

### 연락처 · 주소 · 이메일
`contact`의 `phone` · `email` · `address` · `blog`를 고치면
문의 섹션과 화면 맨 아래에 함께 반영됩니다.
(나중에 `@chaminjae.or.kr` 메일로 바꾸실 때도 이곳만 고치면 됩니다.)

> `index.html` 안에도 같은 내용의 기본 마크업이 들어 있습니다. 자바스크립트가 꺼졌거나
> 파일을 직접 열었을 때를 위한 것입니다. JSON을 고친 뒤
> `python3 tools/sync-static.py`를 실행하면 두 곳이 함께 맞춰집니다.

---

## 2. 미리보기

```bash
cd chaminjae-site
python3 -m http.server 8000
```
브라우저에서 `http://localhost:8000` 을 엽니다.
(GitHub Pages에 올리면 이 과정 없이 바로 동작합니다.)

화면 점검과 미리보기 이미지는 아래 한 줄로 한 번에 할 수 있습니다.
(데스크톱 1280px·태블릿 768px·모바일 390px에서 깨진 이미지, 콘솔 오류, 가로 넘침을 확인하고
`preview-desktop.png` · `preview-mobile.png` · 섹션별 PNG를 새로 만듭니다. playwright 필요)

```bash
python3 tools/preview.py
```

---

## 3. GitHub Pages 에 올리기

1. GitHub에서 새 저장소를 만듭니다. (예: `chaminjae-site`, Public)
2. 이 폴더의 파일을 모두 올립니다. `CNAME` 파일도 꼭 포함하세요.
3. 저장소 **Settings → Pages** 에서 Source를 `Deploy from a branch`,
   Branch를 `main` / `/ (root)` 로 지정하고 Save.
4. 1~2분 뒤 `https://<아이디>.github.io/<저장소>/` 에서 화면을 확인합니다.
5. 같은 화면의 **Custom domain** 에 `chaminjae.or.kr` 을 입력하고 Save.
6. 도메인 관리(아이네임즈)에서 DNS를 아래처럼 설정합니다.

   | 종류 | 이름 | 값 |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `<아이디>.github.io` |

7. **Enforce HTTPS** 를 체크합니다. 인증서 발급까지 몇 시간이 걸릴 수 있습니다.

> 아이네임즈의 비영리법인 서류 심사가 끝나 `chaminjae.or.kr` 이 활성화된 뒤에
> DNS를 설정해 주세요. 그전에는 위 4번 주소로 미리 확인하실 수 있습니다.

---

## 4. 색과 움직임

### 카페톤 팔레트 (`assets/style.css` 맨 위 `:root`)
| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `--latte` / `--latte-deep` | `#EFE8DC` / `#E9DFD0` | 협회 소개, 협력 기관, 후원 / 인사말, 회원 가입 |
| `--sand` | `#F3ECE1` | 주요 사업, 소식, 회원이 되는 방법, 나눔 상담 띠 |
| `--sage-tint` | `#E3E8DF` | 정관과 규정, 활동 갤러리, FAQ, 문의 |
| `--espresso` / `--espresso-warm` | `#2B3028` / `#3A2F28` | 세 가지 힘 띠·출범선언 띠·가치 띠 / 바닥글 |
| `--ivory` · `--surface` | `#FAF7F2` | 색 위에 놓이는 카드 판 |

영역별 톤 배정은 `.section` 아래 `#about{--tone:var(--latte)}` 처럼 12줄로 모여 있습니다.
이웃한 영역끼리 같은 톤이 붙지 않게만 지키면 자유롭게 바꿀 수 있습니다.
작은 글씨용 진한 테라코타는 `--terra-ink`(`#96522F`)이고, 장식용 `--terra`(`#C67D53`)와 구분해 씁니다.

### 모바일 글씨 크기 (2026-11-30)
회장 요청으로 휴대폰에서 읽기 편하게 글씨를 한 단계 키웠습니다.
각 CSS 파일 **맨 끝**의 `@media (max-width:760px)` 블록이 그 역할을 합니다 —
위쪽 규칙을 덮어쓰는 방식이라, 나중에 위쪽에서 글씨 크기를 바꾸면 이 블록도 함께 봐야 합니다.

| 파일 | 대상 | 기준 |
| --- | --- | --- |
| `assets/style.css` | 첫 화면 전체(대문·아코디언·상담 위젯·문의·바닥글) | 본문 16.5px · 요약·안내 14.5~15px · 작은 메타 13.5px · 줄간격 1.65~1.8 |
| `assets/regions.css` | 전국 지역본부 띠·탭·칩 | 탭 15px · 칩 14.5px |
| `assets/branch.css` | 지역본부 페이지(템플릿·관악 예시) | 본문 15.5px · 안내 14.5px |
| `assets/survey.css` + `survey.html` 안쪽 `<style>` | 설문 입장·문항·척도·결과지 | 문항 16px · 척도 이름표 12.5px · 결과지 15px |
| `assets/mou.css` | 협약 신청서(화면) | 입력 16px · 도움말 14px |

글씨를 더 키우거나 줄일 때는 390px·360px·320px에서 가로 스크롤이 생기지 않는지,
버튼 글씨가 두 줄로 넘어가도 어색하지 않은지 함께 확인합니다.
`assets/*.css` 를 고치면 `index.html` 등의 `?v=` 값을 하루 단위로 올려 브라우저 캐시를 비웁니다.

### 움직임 (같은 파일 맨 아래)
| 이름 | 내용 |
| --- | --- |
| `heroBreathe` | 대문 사진이 24초 주기로 아주 천천히 다가갔다 물러나기(Ken Burns) |
| `heroIn` | 첫 화면 카피가 한 줄씩 0.1초 간격으로 떠오름 |
| `bandGlow` | 출범선언 띠의 따뜻한 빛과 세이지 그림자가 32초 주기로 천천히 흐름 |
| `titleWave` | 섹션 제목 밑줄의 색이 천천히 흐름 |
| `marqueeFlow` | 가치 띠가 54초에 한 바퀴 (마우스를 올리면 잠시 멈춤) |

스크롤 등장(`.reveal`)은 `assets/app.js`가 `html.js-motion` 클래스를 붙일 때만 감춥니다.
JS가 꺼졌거나 스크립트가 실패하면 내용은 그대로 보입니다(고정 `opacity:0` 없음).
`prefers-reduced-motion: reduce` 에서는 위 모션이 모두 멈춥니다.

---

## 5. 참고

- QR 코드(`assets/qr-chaminjae.svg`)는 `https://chaminjae.or.kr` 로 연결됩니다.
  주소가 바뀌면 아래처럼 새로 만들 수 있습니다.
  ```bash
  pip install segno
  python3 -c "import segno; segno.make('https://새주소').save('assets/qr-chaminjae.svg', scale=12, border=2, dark='#3B5249', light='#FFFDF9', xmldecl=False)"
  ```
- 글꼴은 Google Fonts(Noto Serif KR)와 Pretendard(무료 CDN)를 사용합니다.
- 모든 내용은 협회 블로그와 고유번호증에 기재된 사실만 담았습니다.
  확인되지 않은 수치·경력·계좌는 넣지 않았고, 준비 중인 항목은 안내 문구와
  플레이스홀더로 두었습니다.
