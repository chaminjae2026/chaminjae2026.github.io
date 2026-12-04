/* ============================================================
   🌤️ 오늘의 내 마음 날씨 — 1분 응원 편지
   참인재미래교육협회 (chaminjae.or.kr/weather.html)
   · 서버 없이 브라우저에서만 동작합니다. 이름·답변은 어디로도 전송되지 않습니다.
   · 편지 문장 풀 × 캐릭터 × 말투 × 마음 날씨 × 충전제 조합으로 매번 새 편지를 만듭니다.
   ============================================================ */
(function () {
  'use strict';

  /* ── 캐릭터 3종 ─────────────────────────────────────────── */
  var CHARS = {
    chami: {
      name: '참이',
      role: '다정한 마음 우체부',
      desc: '조용히 앉아 마음을 들어 주고, 꼭 맞는 한마디를 골라 전해요.',
      img: 'assets/char-chami.png',
      sign: '마음을 배달하는 마음 우체부, 참이 드림',
      ps: {
        kid: ['P.S. 답장은 안 해도 돼. 다음 편지도 같은 우체통에 넣어 둘게.'],
        adult: ['P.S. 답장은 안 하셔도 됩니다. 다음 편지도 같은 우체통에 넣어 두겠습니다.']
      }
    },
    jaemi: {
      name: '잼이',
      role: '유쾌한 활력 친구',
      desc: '웃음으로 기운을 톡 올려 주고, 작은 일도 크게 축하해요.',
      img: 'assets/char-jaemi.png',
      sign: '활기를 배달하는 친구, 잼이 드림',
      ps: {
        kid: ['P.S. 오늘 한 번, 크게 웃어 보기! 그거면 충전 완료야.'],
        adult: ['P.S. 오늘 한 번, 소리 내어 웃어 보세요. 그거면 충전 완료입니다.']
      }
    },
    kkongi: {
      name: '꽁이',
      role: '포근한 토닥임 지기',
      desc: '말없이 옆에 앉아 따뜻하게 감싸 주는 친구예요.',
      img: 'assets/char-kkongi.png',
      sign: '포근하게 토닥이는 꽁이 드림',
      ps: {
        kid: ['P.S. 따뜻한 물 한 잔 마시고, 이불 덮고 누워. 내가 옆에 있을게.'],
        adult: ['P.S. 따뜻한 물 한 잔 드시고, 이불 덮고 누우세요. 제가 옆에 있겠습니다.']
      }
    }
  };

  /* ── 답변 톤 4종 ────────────────────────────────────────── */
  var TONES = {
    cute: { label: '귀요미', desc: '발랄하고 애정 가득한 말투' },
    calm: { label: '점잖이', desc: '차분하고 품격 있는 말투' },
    wise: { label: '지혜꾼', desc: '통찰과 따뜻한 비유로 말해요' },
    love: { label: '사랑꾼', desc: '포근하게 감싸 안는 말투' }
  };

  /* ── 마음 날씨 · 충전제 ─────────────────────────────────── */
  var WEATHERS = {
    sun: { emoji: '☀️', label: '햇살 쨍쨍' },
    cloud: { emoji: '⛅', label: '구름 조금' },
    rain: { emoji: '🌧️', label: '보슬비 주룩주룩' },
    wind: { emoji: '🌪️', label: '바람 쌩쌩' }
  };
  /* 대상(어린이·청소년·성인)마다 다른 충전제 4종 — 3단계에서 그 대상의 것만 보입니다. */
  var ENERGY_OPTIONS = {
    child: [
      { value: 'snack', emoji: '🍓', label: '달콤한 간식' },
      { value: 'play', emoji: '🧸', label: '신나는', sub: '놀이 시간' },
      { value: 'praise', emoji: '👏', label: '“최고야!”', sub: '폭풍 칭찬' },
      { value: 'nap', emoji: '🛌', label: '포근한', sub: '낮잠·휴식' }
    ],
    teen: [
      { value: 'drink', emoji: '🥤', label: '좋아하는', sub: '음료·간식' },
      { value: 'music', emoji: '🎧', label: '나만의 음악', sub: '혼자 시간', dot: true },
      { value: 'praise', emoji: '👏', label: '“잘 버텼어”', sub: '한마디' },
      { value: 'walk', emoji: '🌿', label: '바람 쐬기', sub: '가벼운 산책', dot: true }
    ],
    adult: [
      { value: 'coffee', emoji: '☕', label: '따뜻한 커피', sub: '차 한 잔', dot: true },
      { value: 'nap', emoji: '🛌', label: '아무 생각 없는', sub: '꿀잠' },
      { value: 'praise', emoji: '👏', label: '수고했다는', sub: '다정한 한마디' },
      { value: 'walk', emoji: '🌿', label: '잠시 걷는 산책', sub: '맑은 공기', dot: true }
    ]
  };

  /* 한 줄 성취 예시 — 대상에 맞는 문구로 바뀝니다. */
  var MOMENT_PLACEHOLDER = {
    child: '예: 숙제를 미루지 않고 끝낸 것, 동생이랑 사이좋게 논 것',
    teen: '예: 오늘 수업 시간 끝까지 집중한 것, 하기 싫은 일 하나 해낸 것',
    adult: '예: 아침에 물 한 잔 마신 것, 오늘 할 일 하나를 끝낸 것'
  };

  function energyInfo(target, value) {
    var list = ENERGY_OPTIONS[target] || ENERGY_OPTIONS.adult;
    for (var i = 0; i < list.length; i++) {
      if (list[i].value === value) return list[i];
    }
    return list[0];
  }

  function energyLabel(o) { return o.label + (o.sub ? (o.dot ? ' · ' : ' ') + o.sub : ''); }

  /* ── 대상별 한 줄 공감 ──────────────────────────────────── */
  var TARGET_LINES = {
    child: [
      '요즘 학교 다니느라 아침 일찍 일어나고, 숙제하고, 참 바빴지. 그걸 다 해내는 것만으로도 대단한 거야.',
      '어른들은 자꾸 물어보지. 공부는 잘되니, 뭐가 되고 싶니. 그런 질문에 다 대답하지 않아도 괜찮아.',
      '키도 크고 마음도 크는 중이라, 하루에도 기분이 여러 번 바뀌는 게 당연해.'
    ],
    teen: [
      '요즘 하루하루가 시험이고, 친구 사이도 신경 쓰이고, 앞으로 뭘 할지도 걱정되지. 그 나이엔 다 그런 거야.',
      '어른들은 지금이 제일 좋을 때라고 하는데, 지금이 힘들면 그 말은 잠깐 접어 둬도 돼.',
      '혼자 해내야 한다는 생각이 들 때가 있지. 그런데 꼭 혼자 안 해도 돼. 이 편지가 그 증거야.'
    ],
    adult: [
      '아침에 눈을 뜨면 기다리는 일들이 이미 줄 서 있죠. 그 일들을 하나씩 해내고 계신 것만으로도 충분히 애쓰고 계십니다.',
      '누군가의 엄마, 아빠, 선생님, 사장님으로 불리며 하루를 보내다 보면 정작 나를 부르는 시간은 없으실 거예요.',
      '잘 챙기고 계신가요. 남을 챙기느라 자신의 밥과 잠은 뒤로 밀려 있지는 않은지요.'
    ]
  };

  /* ── 문장 풀 ────────────────────────────────────────────────
     VOICE[톤][kid|adult] = { open, weather{}, energy{}, praiseWith, praiseWithout, close }
     kid   = 어린이·청소년에게 건네는 반말
     adult = 성인에게 건네는 존댓말
     ─────────────────────────────────────────────────────────── */
  var VOICE = {

    /* ═══ 귀요미 ═══ */
    cute: {
      kid: {
        open: [
          '안녕, {call}! 오늘 하루도 잘 건너왔구나. 편지 한 통 들고 왔어!',
          '{call_ya}! 여기, 오늘의 너를 위한 편지가 도착했어. 봉투 뜯어 볼까?',
          '짠! {call}한테 주려고 마음 우체부가 편지를 썼어. 읽어 볼래?',
          '{call_ya}, 오늘 마음을 살짝 들여다보러 왔어. 같이 봐도 괜찮지?'
        ],
        weather: {
          sun: [
            '오늘 마음에 햇살이 쨍쨍 내렸구나! 그 기분 그대로 하루를 팡팡 누려 봐.',
            '마음 날씨가 맑음이라니, 네 웃는 얼굴이 그려져. 오늘은 뭐든 잘 될 것 같아!'
          ],
          cloud: [
            '구름이 조금 끼었구나. 나쁘지 않아, 구름 낀 날에도 햇살은 그 뒤에 있어.',
            '마음에 구름 한 점 있구나. 그럴 때는 잠깐 멍하니 있어도 괜찮아.'
          ],
          rain: [
            '보슬비가 주룩주룩 내리는 마음이구나. 비 오는 날엔 천천히 걸어도 돼, 우산은 내가 들고 있을게.',
            '마음에 비가 내리고 있구나. 비는 꼭 그치더라, 그리고 그친 뒤엔 냄새가 좋아져.'
          ],
          wind: [
            '바람이 쌩쌩 부는 마음이구나! 흔들려도 넘어지지 않으면 그걸로 충분해.',
            '오늘 마음에 바람이 세게 불었구나. 바람 부는 날엔 꼭 잡아 줄 손이 하나 있으면 좋아. 내가 여기 있어.'
          ]
        },
        praiseWith: [
          '그리고 오늘 {moment} — 이것도 아주 작지 않아! 그 순간을 알아차린 네가 대단해.',
          '{moment}, 이거 기억해 둬. 잘한 일은 그냥 지나가지 말고 이렇게 한 번씩 꺼내 봐야 해.'
        ],
        praiseWithout: [
          '오늘 딱히 내세울 일이 없었더라도 괜찮아. 그냥 하루를 버텨 낸 것도 엄청난 일이야.',
          '작은 성취를 못 찾았어도 괜찮아. 오늘 네가 여기까지 온 것, 그게 이미 잘한 거야.'
        ],
        close: [
          '내일도 마음 날씨는 바뀔 거야. 어떤 날이든 편지 써 줄게. 오늘 하루, 정말 수고했어!',
          '이 편지 접어서 주머니에 넣어 둬. 힘들 때 한 번씩 꺼내 보면 돼. 응원할게!'
        ]
      },
      adult: {
        open: [
          '안녕하세요, {call}! 오늘도 잘 지나오셨죠? 편지 한 통 들고 왔어요!',
          '{call}! 여기, 오늘 마음을 위한 편지가 도착했어요.',
          '짠! {call}께 드릴 편지를 마음 우체부가 한 통 써 왔어요.',
          '{call}, 오늘 마음은 어땠는지 살짝 들여다봤어요. 같이 볼까요?'
        ],
        weather: {
          sun: [
            '오늘 마음에 햇살이 쨍쨍 내렸군요! 그 기분 그대로 하루를 마음껏 누려 보세요.',
            '마음 날씨가 맑음이라니, {call} 웃는 얼굴이 그려져요. 오늘은 뭐든 잘 풀릴 것 같아요!'
          ],
          cloud: [
            '마음에 구름이 조금 끼었군요. 괜찮아요, 구름 낀 날에도 햇살은 그 뒤에 있으니까요.',
            '구름 조금 낀 하늘처럼, 오늘 마음도 조금은 흐렸겠어요. 그 정도는 참 괜찮은 날이에요.'
          ],
          rain: [
            '마음에 보슬비가 내리고 있군요. 비 오는 날엔 조금 천천히 걸으셔도 괜찮아요. 우산은 제가 들어 드릴게요.',
            '마음에 비가 주룩주룩 내리는 날이군요. 비는 반드시 그칩니다. 그치고 나면 공기가 참 맑아져요.'
          ],
          wind: [
            '마음에 바람이 쌩쌩 불었군요. 흔들리는 것과 무너지는 것은 달라요. 오늘은 흔들린 것뿐이에요.',
            '바람이 세게 부는 날엔 꼭 잡아 줄 손이 하나 있으면 좋죠. 제가 여기 있을게요.'
          ]
        },
        praiseWith: [
          '그리고 오늘 {moment} — 이것도 결코 작지 않아요. 그 순간을 알아차리고 적어 두신 것부터가 대단한 거예요.',
          '{moment}, 이걸 기억해 두세요. 잘한 일은 그냥 지나가지 말고 이렇게 한 번씩 꺼내 봐야 해요.'
        ],
        praiseWithout: [
          '오늘 특별히 내세울 일이 없으셨어도 괜찮아요. 하루를 무사히 건너오신 것만으로도 충분히 잘하신 거예요.',
          '작은 성취가 잘 안 보이는 날도 있어요. 그래도 오늘을 끝까지 지나오신 것, 그게 이미 대단한 일이에요.'
        ],
        close: [
          '내일도 마음 날씨는 바뀔 거예요. 어떤 날이든 편지 써 드릴게요. 오늘 하루, 정말 수고하셨어요!',
          '이 편지 마음 한쪽에 접어 두세요. 힘들 때 한 번씩 꺼내 보시면 돼요. 응원하고 있을게요!'
        ]
      }
    },

    /* ═══ 점잖이 ═══ */
    calm: {
      kid: {
        open: [
          '{call_ya}, 오늘 하루는 어떠했니. 잠시 앉아 이 편지를 읽어 보렴.',
          '{call_ya}, 오늘 네 마음이 어떤지 궁금해서 편지를 한 장 적었다.',
          '{call_ya}. 서두르지 않아도 되는 시간이야. 천천히 읽어 보렴.',
          '{call_ya}, 오늘 하루를 잘 건너왔구나. 잠깐 숨을 고르며 이 글을 읽어 보렴.'
        ],
        weather: {
          sun: [
            '오늘 네 마음에는 햇살이 가득했구나. 좋은 날의 기억은 오래 남는 법이니, 마음에 잘 담아 두렴.',
            '마음 날씨가 맑구나. 맑은 날에는 조금 멀리까지 걸어가 보는 것도 좋단다.'
          ],
          cloud: [
            '구름이 조금 낀 마음이구나. 구름은 하늘을 흐리게 하지만, 햇살을 없애지는 못한단다.',
            '마음에 구름이 한 점 있구나. 그런 날은 무리하지 말고 평소대로만 해도 충분하단다.'
          ],
          rain: [
            '보슬비가 내리는 마음이구나. 비 오는 날에는 서두르지 말고 한 걸음씩 걸어가면 된단다.',
            '마음에 비가 내리고 있구나. 비 그친 뒤의 흙내음을 기억하렴. 그런 날도 지나간단다.'
          ],
          wind: [
            '바람이 센 날의 마음이구나. 바람은 멈추라고 해서 멈추는 것이 아니니, 몸을 낮추고 기다려 보렴.',
            '마음에 바람이 불었구나. 흔들리는 것은 나무도 마찬가지란다. 뿌리만 단단하면 괜찮아.'
          ]
        },
        praiseWith: [
          '그리고 오늘 {moment} — 이것을 기억해 두렴. 스스로 해낸 작은 일은 오래 남는단다.',
          '{moment}, 참 좋은 순간이었구나. 이런 순간을 알아차리는 힘이 네 안에 있단다.'
        ],
        praiseWithout: [
          '오늘 큰 성취가 없었더라도 서운해하지 말렴. 하루를 무사히 보낸 것도 분명한 성과란다.',
          '기록할 만한 일이 없었더라도 괜찮단다. 아무 일 없이 지나간 하루는 사실 가장 좋은 하루 중 하나야.'
        ],
        close: [
          '내일의 마음 날씨는 아직 알 수 없구나. 그래도 어떤 날이든 괜찮단다. 오늘 하루, 수고 많았다.',
          '편지를 여기서 마칠게. 오늘은 일찍 쉬고, 내일 아침에 다시 만나자.'
        ]
      },
      adult: {
        open: [
          '{call}, 오늘 하루는 어떠하셨는지요. 잠시 앉아 이 편지를 읽어 보시기 바랍니다.',
          '{call}, 오늘 마음이 어떤지 여쭙고 싶어 편지를 한 장 적었습니다.',
          '{call}. 서두르지 않아도 되는 시간입니다. 천천히 읽어 보시기 바랍니다.',
          '{call}, 오늘 하루를 무사히 건너오셨군요. 잠시 숨을 고르며 이 글을 읽어 보시기 바랍니다.'
        ],
        weather: {
          sun: [
            '오늘 마음에는 햇살이 가득하셨군요. 좋은 날의 기억은 오래 남는 법이니, 마음에 잘 담아 두시기 바랍니다.',
            '마음 날씨가 맑으시군요. 맑은 날에는 평소보다 조금 멀리까지 걸어가 보시는 것도 좋습니다.'
          ],
          cloud: [
            '마음에 구름이 조금 끼셨군요. 구름은 하늘을 흐리게 하지만 햇살을 없애지는 못합니다.',
            '구름 낀 날에는 무리하지 않으셔도 됩니다. 평소대로 하루를 보내시는 것만으로 충분합니다.'
          ],
          rain: [
            '마음에 보슬비가 내리고 있군요. 비 오는 날에는 서두르지 마시고 한 걸음씩 걸어가시면 됩니다.',
            '비가 내리는 날도 있습니다. 비 그친 뒤의 공기가 더 맑아지듯, 이런 날도 지나갑니다.'
          ],
          wind: [
            '마음에 바람이 세게 불었군요. 바람은 멈추라고 해서 멈추지 않습니다. 잠시 몸을 낮추고 기다려 보시기 바랍니다.',
            '흔들리는 것은 큰 나무도 마찬가지입니다. 뿌리만 단단하면 흔들려도 괜찮습니다.'
          ]
        },
        praiseWith: [
          '그리고 오늘 {moment} — 이것을 기억해 두시기 바랍니다. 스스로 해내신 작은 일은 오래 남습니다.',
          '{moment}, 참 좋은 순간이었군요. 이런 순간을 알아차리는 힘이 이미 그 안에 있으십니다.'
        ],
        praiseWithout: [
          '오늘 큰 성취가 없었더라도 서운해하지 마십시오. 하루를 무사히 보내신 것도 분명한 성과입니다.',
          '기록할 만한 일이 없었더라도 괜찮습니다. 아무 일 없이 지나간 하루는 사실 가장 좋은 하루 중 하나입니다.'
        ],
        close: [
          '내일의 마음 날씨는 아직 알 수 없습니다. 그래도 어떤 날이든 괜찮습니다. 오늘 하루, 수고 많으셨습니다.',
          '편지를 여기서 마칩니다. 오늘은 일찍 쉬시고, 내일 아침에 다시 뵙겠습니다.'
        ]
      }
    },

    /* ═══ 지혜꾼 ═══ */
    wise: {
      kid: {
        open: [
          '{call_ya}, 마음은 날씨와 닮아서 하루에도 몇 번씩 바뀐단다. 오늘은 어떤 하늘이었니?',
          '{call_ya}, 잠깐 앉아. 오늘 네 마음이 남긴 발자국을 같이 들여다보자.',
          '{call_ya}, 답을 찾으러 온 게 아니라면 더 좋아. 그냥 마음을 구경하러 온 거니까.',
          '{call_ya}, 편지 한 장이 네 하루에 작은 등불이 되면 좋겠구나.'
        ],
        weather: {
          sun: [
            '햇살 쨍쨍한 마음이구나. 좋은 날은 그냥 지나가게 두지 말고, 어디에 두고 왔는지 기억해 두렴. 힘든 날 그걸 꺼내 쓸 수 있으니까.',
            '맑은 날의 햇빛은 공짜지만, 마음을 말리는 데는 그만한 게 없단다.'
          ],
          cloud: [
            '구름 조금 낀 마음이구나. 구름은 햇빛을 가리지만, 햇빛이 없다는 뜻은 아니란다. 그 사이로 새어 나오는 빛을 봐.',
            '흐린 날의 하늘이 더 넓어 보이는 이유를 아니? 눈이 부시지 않아서란다.'
          ],
          rain: [
            '비 내리는 마음이구나. 비는 하늘의 눈물이 아니라 목마른 것들을 적시는 일이란다. 오늘 네 마음도 그 비를 맞고 있구나.',
            '비 온 뒤에 땅이 단단해지듯, 마음도 한 번 젖었다 마르면 조금 더 깊어진단다.'
          ],
          wind: [
            '바람 부는 마음이구나. 바람은 보이지 않지만 나뭇잎이 움직이는 걸 보면 알 수 있지. 지금 네 마음도 그렇게 움직이고 있구나.',
            '센 바람에 뿌리 뽑히는 나무보다, 흔들리며 버티는 나무가 더 오래 산단다.'
          ]
        },
        praiseWith: [
          '{moment} — 그거 알아? 네가 그 순간을 기억하고 있다는 게 이미 대단한 거야. 좋은 일은 기억하는 사람에게 더 자주 온단다.',
          '{moment}, 이건 작은 씨앗 같은 거란다. 오늘 심어 둔 게 나중에 네 그늘이 되어 줄 거야.'
        ],
        praiseWithout: [
          '오늘은 기록할 게 없었구나. 괜찮아, 아무 일도 일어나지 않은 하루는 사실 아주 귀한 하루란다.',
          '성취는 꼭 눈에 보이는 것만이 아니야. 오늘 네가 화내지 않고 넘긴 일 하나만으로도 충분해.'
        ],
        close: [
          '오늘 편지는 여기까지야. 마음 날씨는 내일 또 바뀔 거고, 그게 정상이란다. 잘 자, {call}.',
          '기억해. 네 마음은 네 것이고, 네가 제일 잘 돌볼 수 있어. 오늘 하루 참 수고했어.'
        ]
      },
      adult: {
        open: [
          '{call}, 마음은 날씨와 닮아서 하루에도 몇 번씩 바뀝니다. 오늘은 어떤 하늘이셨는지요.',
          '{call}, 잠시 앉으십시오. 오늘 마음이 남긴 발자국을 함께 들여다보면 좋겠습니다.',
          '{call}, 답을 찾으러 오지 않으셔도 좋습니다. 마음을 구경하러 오신 것만으로 충분합니다.',
          '{call}, 이 편지가 오늘 하루에 작은 등불 하나가 되면 좋겠습니다.'
        ],
        weather: {
          sun: [
            '햇살 쨍쨍한 마음이시군요. 좋은 날은 그냥 지나가게 두지 마시고, 어디에 두고 왔는지 기억해 두십시오. 힘든 날 꺼내 쓸 수 있으니까요.',
            '맑은 날의 햇빛은 값이 없지만, 마음을 말리는 데 그만한 것이 없습니다.'
          ],
          cloud: [
            '구름 조금 낀 마음이시군요. 구름은 햇빛을 가리지만 햇빛이 없다는 뜻은 아닙니다. 그 사이로 새어 나오는 빛을 보십시오.',
            '흐린 날의 하늘이 더 넓어 보이는 이유는, 눈이 부시지 않기 때문입니다.'
          ],
          rain: [
            '비 내리는 마음이시군요. 비는 하늘의 눈물이 아니라 목마른 것들을 적시는 일입니다. 오늘 마음도 그 비를 맞고 계신 것이겠지요.',
            '비 온 뒤 땅이 단단해지듯, 마음도 한 번 젖었다 마르면 조금 더 깊어집니다.'
          ],
          wind: [
            '바람 부는 마음이시군요. 바람은 보이지 않지만 나뭇잎이 움직이는 것을 보면 알 수 있습니다. 지금 마음도 그렇게 움직이고 계신 것이겠지요.',
            '센 바람에 뿌리 뽑히는 나무보다, 흔들리며 버티는 나무가 더 오래 삽니다.'
          ]
        },
        praiseWith: [
          '{moment} — 그거 아십니까. 그 순간을 기억하고 계신다는 것 자체가 대단한 일입니다. 좋은 일은 기억하는 사람에게 더 자주 찾아옵니다.',
          '{moment}, 이것은 작은 씨앗과 같습니다. 오늘 심어 둔 것이 나중에 그늘이 되어 줄 것입니다.'
        ],
        praiseWithout: [
          '오늘은 기록할 것이 없으셨군요. 괜찮습니다. 아무 일도 일어나지 않은 하루는 사실 아주 귀한 하루입니다.',
          '성취는 눈에 보이는 것만이 아닙니다. 오늘 화내지 않고 넘기신 일 하나만으로도 충분합니다.'
        ],
        close: [
          '오늘 편지는 여기까지입니다. 마음 날씨는 내일 또 바뀔 것이고, 그것이 정상입니다. 편히 쉬십시오, {call}.',
          '기억하십시오. 마음은 자신의 것이고, 자신이 가장 잘 돌볼 수 있습니다. 오늘 하루 참 수고하셨습니다.'
        ]
      }
    },

    /* ═══ 사랑꾼 ═══ */
    love: {
      kid: {
        open: [
          '{call_ya}, 이리 와. 오늘 하루 동안 네가 얼마나 애썼는지 내가 다 봤어.',
          '{call_ya}, 편지 한 통 왔어. 읽는 동안만큼은 아무것도 안 해도 돼. 내가 안고 있을게.',
          '{call_ya}, 오늘도 잘 지냈니? 잘했는지 못했는지는 묻지 않을게. 그냥 보고 싶었어.',
          '우리 {call}, 오늘 하루도 무사히 지나왔구나. 이 편지가 따뜻한 담요 같았으면 좋겠어.'
        ],
        weather: {
          sun: [
            '오늘 마음에 햇살이 가득했구나. 그 햇살 같은 너를 보니 나까지 기분이 좋아져. 오늘 하루 마음껏 웃어도 돼!',
            '맑은 마음으로 하루를 보냈다니, 정말 다행이야. 좋은 날의 너를 오래 기억해 둘게.'
          ],
          cloud: [
            '구름이 조금 낀 마음이구나. 괜찮아, 흐린 날에도 너는 충분히 빛나. 내가 그 곁에 있을게.',
            '마음이 조금 흐린 날엔, 억지로 맑아지려고 하지 않아도 돼. 그런 날의 너도 내가 좋아해.'
          ],
          rain: [
            '비가 내리는 마음이구나. 그럼 내가 우산이 되어 줄게. 조금 젖어도 괜찮아, 같이 걸어 줄게.',
            '마음에 비가 오는 날엔 따뜻한 것 한 잔이랑, 말없이 옆에 있어 주는 사람이면 충분해. 내가 그럴게.'
          ],
          wind: [
            '바람이 쌩쌩 불었구나. 그런 날엔 꼭 붙잡아 줄 손이 필요하지. 여기, 내 손 잡아.',
            '마음이 흔들린 날엔 넘어질까 봐 무섭지. 괜찮아, 내가 잡고 있을게.'
          ]
        },
        praiseWith: [
          '그리고 오늘 {moment} — 나 그거 정말 자랑스러워. 네가 그걸 해냈다는 게.',
          '{moment}, 이거 나한테 살짝 자랑해도 돼. 아니, 꼭 자랑해 줘. 내가 진짜 좋아할 거야.'
        ],
        praiseWithout: [
          '오늘 딱히 없었어도 괜찮아. 그냥 살아 있는 것, 그걸로 나는 충분히 고마워.',
          '네가 오늘 아무 일 없이 지나왔다는 게 내겐 제일 좋은 소식이야.'
        ],
        close: [
          '이 편지 다 읽었으면 이제 좀 쉬어. 네가 잘 지내는 게 나의 가장 큰 소원이야. 사랑해, {call}.',
          '언제든 마음이 무거우면 다시 와. 편지 또 써 줄게. 오늘 하루 정말 수고했어, 우리 {call}.'
        ]
      },
      adult: {
        open: [
          '{call}, 이리 오세요. 오늘 하루 동안 얼마나 애쓰셨는지 제가 다 보았습니다.',
          '{call}, 편지 한 통 왔어요. 읽는 동안만큼은 아무것도 하지 않으셔도 됩니다. 제가 안고 있을게요.',
          '{call}, 오늘도 잘 지내셨는지요. 잘했는지 못했는지는 묻지 않을게요. 그냥 보고 싶었어요.',
          '우리 {call}, 오늘 하루도 무사히 지나오셨군요. 이 편지가 따뜻한 담요 같았으면 좋겠습니다.'
        ],
        weather: {
          sun: [
            '오늘 마음에 햇살이 가득하셨군요. 그 햇살 같은 모습을 보니 저까지 기분이 좋아집니다. 오늘은 마음껏 웃으셔도 좋아요.',
            '맑은 마음으로 하루를 보내셨다니 정말 다행입니다. 좋은 날의 모습을 오래 기억해 두겠습니다.'
          ],
          cloud: [
            '구름이 조금 낀 마음이시군요. 괜찮습니다. 흐린 날에도 충분히 빛나고 계세요. 제가 곁에 있겠습니다.',
            '마음이 조금 흐린 날엔 억지로 맑아지려 하지 않으셔도 됩니다. 그런 날의 모습도 좋습니다.'
          ],
          rain: [
            '마음에 비가 내리시는군요. 그럼 제가 우산이 되어 드릴게요. 조금 젖어도 괜찮습니다, 함께 걸어 드릴게요.',
            '비 오는 날엔 따뜻한 것 한 잔과 말없이 옆에 있어 주는 사람이면 충분합니다. 제가 그렇게 하겠습니다.'
          ],
          wind: [
            '마음에 바람이 쌩쌩 불었군요. 그런 날엔 꼭 붙잡아 줄 손이 필요하죠. 여기, 제 손을 잡으세요.',
            '마음이 흔들린 날엔 넘어질까 봐 무서우실 거예요. 괜찮습니다, 제가 잡고 있겠습니다.'
          ]
        },
        praiseWith: [
          '그리고 오늘 {moment} — 저는 그게 정말 자랑스럽습니다. 그것을 해내셨다는 것이.',
          '{moment}, 이것은 저에게도 자랑하고 싶은 일입니다. 꼭 이야기해 주세요. 정말 기쁠 겁니다.'
        ],
        praiseWithout: [
          '오늘 딱히 없으셨어도 괜찮습니다. 그냥 오늘을 살아 계신 것, 그것만으로 충분히 고맙습니다.',
          '오늘 아무 일 없이 지나오셨다는 것이 저에게는 가장 좋은 소식입니다.'
        ],
        close: [
          '이 편지 다 읽으셨으면 이제 좀 쉬세요. 잘 지내시는 것이 제 가장 큰 소원입니다. 고맙습니다, {call}.',
          '언제든 마음이 무거우시면 다시 오세요. 편지 또 써 드릴게요. 오늘 하루 정말 수고하셨습니다, {call}.'
        ]
      }
    }
  };

  /* ── 대상별 충전제 문장 풀 ────────────────────────────────────
     TARGET_ENERGY[톤][child|teen|adult][충전제] = [문장 2개]
     충전제 선택지(간식·놀이·음료·음악·커피·꿀잠·칭찬·산책)에 맞춰
     편지 본문이 그 대상의 하루에 자연스럽게 이어지도록 썼습니다.
     ─────────────────────────────────────────────────────────── */
  var TARGET_ENERGY = {

    /* ═══ 귀요미 ═══ */
    cute: {
      child: {
        snack: [
          '지금 필요한 건 달콤한 간식이구나! 한 입 먹고 나면 세상이 조금 더 반짝일지도 몰라. 냉장고 열어 봐!',
          '달콤한 거 하나 먹자! 초콜릿이든 과일이든, 네가 제일 좋아하는 그거. 먹는 동안은 아무 걱정도 데려오지 마!'
        ],
        play: [
          '신나는 놀이 시간이 필요하구나! 숙제는 잠깐 내려 두고 30분만 실컷 놀아 봐. 그게 오늘의 제일 중요한 일이야.',
          '놀이는 마음의 충전기야! 집 앞 놀이터든 집 안에서든, 소리 내서 웃을 수 있는 걸 하나 해 보자!'
        ],
        praise: [
          '“최고야!” 폭풍 칭찬이 필요하구나. 그럼 내가 시작할게 — {call_ya}, 오늘 정말 최고야! 짝짝짝!',
          '칭찬 폭풍 준비 완료! {call_ya}, 너는 오늘도 충분히 잘했고 충분히 멋진 사람이야. 우와~!'
        ],
        nap: [
          '포근한 낮잠이 필요하구나! 이불 덮고 스르르 눈 감아 봐. 잘 때는 아무것도 안 해도 되는 시간이야.',
          '낮잠 한 판 자고 일어나면 마음이 폭신해질 거야. 베개 안고 푹 쉬어 봐!'
        ]
      },
      teen: {
        drink: [
          '좋아하는 음료 한 잔이 필요하구나! 아이스로도 따뜻하게로도 좋아. 한 모금 마시고 길게 한숨 쉬어 봐.',
          '편의점에서 제일 끌리는 그거 하나 사 와. 그거 마시는 5분은 네 시간이야, 아무도 못 뺏어.'
        ],
        music: [
          '나만의 음악이 필요하구나! 이어폰 끼고 좋아하는 노래 세 곡만 들어 봐. 세상이 잠깐 네 편이 될 거야.',
          '혼자만의 시간을 꼭 만들어 봐. 문 닫고 음악 틀고 누워 있는 것, 그게 오늘의 제일 좋은 충전이야!'
        ],
        praise: [
          '“잘 버텼어” 한마디가 필요하구나. 그럼 내가 할게 — {call_ya}, 오늘 진짜 잘 버텼어!',
          '칭찬이 듣고 싶은 날이지? 당당하게 말할게. 힘든 걸 버티는 건 제일 어려운 일인데, 너는 해냈어!'
        ],
        walk: [
          '바람 쐬고 가볍게 걸어 보고 싶구나! 이어폰 끼고 동네 한 바퀴만 돌아 봐. 생각이 조금 가벼워질 거야.',
          '신발 끈 묶고 나가자! 어디 안 가도 돼. 집 앞 한 바퀴, 그거면 충분해.'
        ]
      },
      adult: {
        coffee: [
          '따뜻한 커피 한 잔이 필요하시군요! 향부터 천천히 맡아 보세요. 그 한 모금은 온전히 {call}의 것이에요.',
          '차 한 잔 내려 놓고 창밖 좀 보세요. 아무것도 안 해도 되는 3분, 그게 오늘의 숙제예요!'
        ],
        nap: [
          '아무 생각 없는 꿀잠이 필요하시군요! 오늘 밤엔 휴대폰 살짝 멀리 두고 폭 잠들어 보세요.',
          '꿀잠은 최고의 충전이에요. 내일 아침의 나에게 오늘의 걱정은 맡기지 말고, 먼저 푹 자요!'
        ],
        praise: [
          '수고했다는 다정한 한마디가 고프셨군요. 그럼 제가 먼저 드릴게요 — {call}, 오늘 정말 수고 많으셨어요!',
          '칭찬이 듣고 싶은 날도 있죠. 당당하게 말할게요. 생각보다 훨씬 잘하고 계세요, {call}!'
        ],
        walk: [
          '잠시 걷고 맑은 공기 마시는 게 필요하시군요. 신발 끈 묶고 문을 나서 보세요. 생각보다 잘 맞아요!',
          '동네 한 바퀴만 걸어도 마음이 조금 가벼워져요. 걸으면서 하늘 한 번 올려다보세요!'
        ]
      }
    },

    /* ═══ 점잖이 ═══ */
    calm: {
      child: {
        snack: [
          '달콤한 간식이 필요한 때구나. 한 입 먹고 잠시 앉아 쉬어 보렴. 단것은 하루의 작은 쉼표란다.',
          '좋아하는 간식을 조금 먹어 보렴. 많이 말고, 딱 기분이 좋아질 만큼만. 그 정도 즐거움은 허락해도 된단다.'
        ],
        play: [
          '신나는 놀이 시간이 필요하구나. 오늘은 한 번 실컷 놀아 보렴. 놀이도 아이에게는 공부란다.',
          '몸을 움직이고 소리 내어 웃는 시간을 가져 보렴. 그런 날의 아이는 눈이 다르게 빛난단다.'
        ],
        praise: [
          '“최고야!”라는 말이 듣고 싶었구나. 그렇다면 분명히 말해 두마. {call_ya}, 오늘 참 최고였단다.',
          '칭찬은 남에게만 청하는 것이 아니란다. 오늘의 너에게 네가 먼저 말해 보렴. 최고야, 잘했어.'
        ],
        nap: [
          '포근한 낮잠이 필요하구나. 이불을 덮고 잠시 누워 보렴. 잘 자는 것도 하루를 잘 보내는 방법이란다.',
          '낮잠은 게으름이 아니란다. 자고 나면 마음이 조금 더 부드러워진단다. 편히 쉬어 보렴.'
        ]
      },
      teen: {
        drink: [
          '좋아하는 음료 한 잔이 필요한 때구나. 천천히 마시며 잠시 아무것도 하지 않아도 된단다.',
          '따뜻하든 시원하든, 네가 좋아하는 한 잔을 곁에 두고 잠깐 앉아 보렴. 그 시간이 마음을 식혀 준단다.'
        ],
        music: [
          '나만의 음악이 필요하구나. 이어폰을 끼고 잠시 세상과 거리를 두어도 괜찮단다.',
          '혼자 있는 시간은 외로움이 아니라 정리하는 시간이란다. 좋아하는 노래와 함께 잠시 머물러 보렴.'
        ],
        praise: [
          '“잘 버텼어”라는 말이 필요하구나. 분명히 말해 두마. {call_ya}, 오늘 정말 잘 버텼단다.',
          '버틴다는 것은 쉬운 일이 아니란다. 오늘 하루를 견뎌 낸 것만으로도 충분히 잘한 일이야.'
        ],
        walk: [
          '바람을 쐬고 걷고 싶구나. 발걸음을 조금 느리게 해서 한 바퀴 돌아 보렴. 걷는 동안은 생각도 함께 걸어간단다.',
          '맑은 공기를 마시며 걸어 보렴. 해야 할 일은 걷고 돌아와서 생각해도 늦지 않단다.'
        ]
      },
      adult: {
        coffee: [
          '따뜻한 커피 한 잔이 필요하시군요. 향을 음미하시며 잠시 앉아 계시기 바랍니다. 그 시간은 사치가 아닙니다.',
          '차 한 잔의 시간은 하루의 쉼표입니다. 오늘 한 번은 스스로에게 그 시간을 허락해 주십시오.'
        ],
        nap: [
          '아무 생각 없는 잠이 필요하시군요. 잠은 오늘의 피로를 내일로 넘기지 않는 유일한 방법입니다.',
          '오늘 밤은 조금 일찍 누우시기 바랍니다. 잘 잔 사람은 다음 날 마음도 조금 더 단단합니다.'
        ],
        praise: [
          '수고했다는 한마디가 필요하시군요. 그렇다면 분명히 말씀드리겠습니다. {call}, 오늘 충분히 수고하셨습니다.',
          '칭찬은 남에게만 청하는 것이 아닙니다. 오늘의 자신에게 먼저 말해 주십시오. 참 잘하셨습니다.'
        ],
        walk: [
          '잠시 걷는 시간이 필요하시군요. 걷는 동안은 풀지 못한 생각도 잠시 쉬어 갑니다.',
          '맑은 공기를 마시며 한 바퀴 걸어 보십시오. 발걸음이 느려지면 마음도 함께 느려집니다.'
        ]
      }
    },

    /* ═══ 지혜꾼 ═══ */
    wise: {
      child: {
        snack: [
          '달콤한 간식이 필요하구나. 단것 한 입은 마음의 작은 불씨란다. 다만 불을 크게 키우려면 밥도 챙겨야 한다는 것, 잊지 말렴.',
          '간식은 나쁜 게 아니란다. 기분이 좋아지는 걸 스스로 아는 사람이 자기 마음을 더 잘 돌보는 법이지.'
        ],
        play: [
          '놀이가 필요하구나. 노는 동안 머릿속이 정리되는 걸 아니? 어른들은 그걸 쉼이라고 부른단다.',
          '실컷 노는 하루는 낭비가 아니란다. 웃는 근육을 많이 쓴 날은 마음도 조금 더 튼튼해지거든.'
        ],
        praise: [
          '칭찬이 고프구나. 스스로에게 잘했다고 말하기가 제일 어렵단다. 그래서 내가 대신 말해 줄게. {call_ya}, 오늘 참 최고였어.',
          '“최고야”라는 말은 마법 같아서, 들으면 다음번에도 잘하고 싶어진단다. 지금 내가 그 말을 해 줄게.'
        ],
        nap: [
          '포근한 낮잠이 필요하구나. 잠은 하루를 지우는 게 아니라 정리하는 시간이란다. 자고 나면 마음이 조금 가벼워져.',
          '낮잠 잘 자는 아이가 마음도 크게 자란다더라. 이불 덮고 편히 자 두렴.'
        ]
      },
      teen: {
        drink: [
          '좋아하는 음료 한 잔이 필요하구나. 손에 따뜻한 걸 쥐고 있으면 마음도 조금씩 데워진단다. 그게 사람이란다.',
          '한 잔 마시는 동안만큼은 아무것도 결정하지 마. 쉬는 시간에는 답을 찾지 않아도 된단다.'
        ],
        music: [
          '음악이 필요하구나. 좋은 노래는 말로 다 하지 못한 마음을 대신 말해 준단다. 오늘은 노래에게 맡겨 보렴.',
          '혼자 있는 시간은 마음의 방을 정리하는 시간이란다. 문을 닫고 음악을 틀어 두렴. 그 방은 네 것이야.'
        ],
        praise: [
          '칭찬이 고프구나. 버텼다는 건 아무 일도 안 일어난 게 아니라, 무너지지 않았다는 뜻이란다. {call_ya}, 잘 버텼어.',
          '사람은 누가 알아봐 줄 때 한 걸음 더 걷는단다. 지금 내가 알아봤어. 너 오늘 정말 잘했어.'
        ],
        walk: [
          '걷고 싶은 마음이구나. 걷는 동안에는 머리가 발뒤꿈치를 따라온단다. 그래서 걷고 나면 생각이 조금 정리돼.',
          '바람은 마음의 창문을 여는 일이란다. 한 번 열어 보렴. 닫힌 방에만 있으면 같은 생각만 맴돌거든.'
        ]
      },
      adult: {
        coffee: [
          '따뜻한 차 한 잔이 필요하시군요. 차가 식는 동안 아무것도 하지 마십시오. 아무것도 하지 않는 시간도 마음의 일입니다.',
          '커피 한 잔은 하루의 구두점입니다. 오늘 하루에 쉼표를 하나 찍어 두십시오. 그다음 문장은 조금 다를 것입니다.'
        ],
        nap: [
          '꿀잠이 필요하시군요. 잠은 하루를 지우는 것이 아니라 정리하는 시간입니다. 자고 나면 어제의 일이 조금 작아져 있습니다.',
          '잘 자는 사람이 오래 갑니다. 오늘 밤은 자신의 몫으로 푹 자 두십시오.'
        ],
        praise: [
          '칭찬이 고프시군요. 스스로에게 잘했다고 말하기가 가장 어렵습니다. 그래서 제가 대신 말씀드립니다. {call}, 오늘 참 잘하셨습니다.',
          '수고했다는 말은 남에게 청하려야 받기 어렵습니다. 오늘은 제가 드리겠습니다. 정말 수고 많으셨습니다.'
        ],
        walk: [
          '걷고 싶으시군요. 걷는 동안에는 머리가 발뒤꿈치를 따라옵니다. 그래서 걷고 나면 생각이 조금 정리됩니다.',
          '맑은 공기를 마시는 일은 마음의 창문을 여는 일입니다. 한 번 열어 보십시오.'
        ]
      }
    },

    /* ═══ 사랑꾼 ═══ */
    love: {
      child: {
        snack: [
          '달콤한 간식이 필요하구나. 그럼 오늘은 하나 골라 봐. 네가 제일 좋아하는 그거! 먹을 때 웃는 얼굴 보고 싶어.',
          '맛있는 거 먹자. 내가 옆에서 같이 한 입 먹는 기분으로 볼게. 단 건 나눠 먹으면 더 달아진다는 거 알아?'
        ],
        play: [
          '신나게 놀고 싶구나! 그래, 오늘은 실컷 놀아. 넘어져도 내가 일으켜 줄게. 마음껏 웃어 보자!',
          '놀이 시간을 꼭 만들어 줘. 네가 신나 하는 모습이 나는 제일 좋아. 그게 나한테도 충전이거든.'
        ],
        praise: [
          '칭찬 듣고 싶었구나. 그럼 크게 말할게. {call_ya}, 너는 정말 최고야! 하나도 안 빼고 다 잘하고 있어.',
          '“최고야!” 백 번쯤 말해 주고 싶어. 네가 오늘 여기까지 온 것만으로도 내겐 자랑스러운 일이야.'
        ],
        nap: [
          '포근하게 낮잠 자고 싶구나. 이불 덮어 줄게. 자는 동안 세상은 조용히 기다려 줄 거야.',
          '푹 자렴. 자는 동안엔 아무것도 무너지지 않아. 깨어나면 내가 웃으면서 기다리고 있을게.'
        ]
      },
      teen: {
        drink: [
          '좋아하는 음료 한 잔 하고 싶구나. 오늘은 그거 하나 사 먹자. 그 정도는 마음이 해도 되는 거야.',
          '한 잔 마시면서 잠깐 멍때려도 돼. 아무것도 안 하는 시간에도 나는 네 편이야.'
        ],
        music: [
          '음악 듣고 싶구나. 이어폰 끼고 네 세상에 들어가 있어. 그동안 나는 조용히 옆에 있을게.',
          '혼자만의 시간이 필요하다는 거 알아. 문 닫고 음악 들으렴. 그건 게으름이 아니라 네가 너를 돌보는 일이야.'
        ],
        praise: [
          '“잘 버텼어” 듣고 싶었구나. 진심으로 말할게. {call_ya}, 오늘 정말 잘 버텼어. 나는 알고 있었어.',
          '버티는 게 얼마나 힘든지 알아. 그러니까 오늘은 내가 안아 주는 마음으로 말할게. 정말 잘했어, 우리 {call_ya}.'
        ],
        walk: [
          '바람 쐬러 나가고 싶구나. 같이 걸을까? 말 안 해도 돼. 그냥 옆에 걸어 줄게.',
          '가볍게 한 바퀴 걷자. 걷다가 힘들면 언제든 돌아와도 돼. 나는 네 속도에 맞춰 걸을게.'
        ]
      },
      adult: {
        coffee: [
          '따뜻한 커피 한 잔 드세요. 그 한 잔은 온전히 {call}의 것이니까, 식기 전에 천천히 드세요.',
          '차 한 잔 드시고 창밖 좀 보세요. 세상이 잠깐 조용해질 겁니다. 제가 옆에 앉아 있겠습니다.'
        ],
        nap: [
          '아무 생각 없는 잠이 필요하시군요. 오늘 밤엔 걱정을 제게 맡기세요. 푹 자고 내일 아침에 뵙겠습니다.',
          '잠든 동안엔 아무것도 무너지지 않습니다. 내일 아침의 내가 오늘의 걱정을 정리해 줄 것입니다.'
        ],
        praise: [
          '수고했다는 말, 제가 꼭 해 드리고 싶었어요. {call}, 정말 수고 많으셨어요. 얼마나 애쓰셨는지 저는 알고 있습니다.',
          '칭찬받고 싶은 날이 있다는 건 그만큼 열심히 살아오셨다는 뜻입니다. 충분히 멋진 분이세요.'
        ],
        walk: [
          '맑은 공기를 마시고 싶으시군요. 같이 걸을까요? 한 바퀴만 걸어도 마음이 조금 가벼워질 겁니다.',
          '신발 끈 묶고 나가시죠. 저는 말없이 옆에서 걷겠습니다. 그게 지금 가장 좋은 것 같습니다.'
        ]
      }
    }
  };

  function energyPool(tone, target, value) {
    var t = TARGET_ENERGY[tone] || TARGET_ENERGY.cute;
    var byTarget = t[target] || t.adult;
    return byTarget[value] || byTarget.praise || byTarget.walk || byTarget.snack;
  }

  /* ── 작은 도우미들 ─────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function hasBatchim(word) {
    var t = String(word || '').trim();
    if (!t) return false;
    var code = t.charCodeAt(t.length - 1) - 0xAC00;
    if (code < 0 || code > 11171) return false;
    return code % 28 !== 0;
  }

  function bareName(name) {
    return String(name || '').trim().replace(/\s*님$/, '').trim();
  }

  /* 성인에게는 이름 뒤에 ' 님'을 붙여 부릅니다. (편지 문장이 이미 님을 포함하지 않습니다) */
  function callName(name, target) {
    var n = bareName(name);
    return target === 'adult' ? n + ' 님' : n;
  }

  /* 어린이·청소년에게 부르는 말 — 받침에 따라 아/야 */
  function callVocative(name) {
    var n = bareName(name);
    return n + (hasBatchim(n) ? '아' : '야');
  }

  /* 편지 날짜 줄 — 금란 님께 / 민수에게 */
  function callTo(name, target) {
    var n = bareName(name);
    return target === 'adult' ? n + ' 님께' : n + '에게';
  }

  function quoteMoment(m) {
    var s = String(m || '').trim().replace(/^[‘’'"“”]+|[‘’'"“”]+$/g, '').replace(/[.。!?~]+$/, '').trim();
    return s ? '‘' + s + '’' : '';
  }

  var WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  function todayLine() {
    var d = new Date();
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + WEEKDAYS[d.getDay()];
  }

  /* ── 기억(브라우저 안에서만) ─────────────────────────────── */
  var STORE_LINES = 'cjw.used.lines.v1';
  var STORE_COMBOS = 'cjw.recent.combos.v1';
  var usedLines = [], recentCombos = [];

  function loadStore() {
    try {
      var a = JSON.parse(localStorage.getItem(STORE_LINES) || '[]');
      var b = JSON.parse(localStorage.getItem(STORE_COMBOS) || '[]');
      if (Object.prototype.toString.call(a) === '[object Array]') usedLines = a;
      if (Object.prototype.toString.call(b) === '[object Array]') recentCombos = b;
    } catch (e) { usedLines = []; recentCombos = []; }
  }
  function saveStore() {
    try {
      localStorage.setItem(STORE_LINES, JSON.stringify(usedLines.slice(-500)));
      localStorage.setItem(STORE_COMBOS, JSON.stringify(recentCombos.slice(-16)));
    } catch (e) { /* 저장이 막혀 있어도 편지는 그대로 나옵니다 */ }
  }

  /* ── 문장 고르기 (최근에 쓴 문장은 되도록 피합니다) ───────── */
  function pickLine(pool, key) {
    var fresh = [], all = [];
    for (var i = 0; i < pool.length; i++) {
      all.push(i);
      if (usedLines.indexOf(key + '#' + i) === -1) fresh.push(i);
    }
    var bag = fresh.length ? fresh : all;
    var idx = bag[Math.floor(Math.random() * bag.length)];
    usedLines.push(key + '#' + idx);
    saveStore();
    return pool[idx];
  }

  /* ── 조합 ───────────────────────────────────────────────── */
  function comboSignature(c) { return [c.char, c.tone, c.weather, c.energy].join('|'); }

  /* 한 번 더 받을 때는 마음 날씨·충전제(내가 고른 답)는 그대로 두고,
     캐릭터와 말투만 새로 골라 같은 마음을 다른 목소리로 받아 보게 합니다. */
  function nextVoiceCombo(current) {
    var chars = Object.keys(CHARS);
    var tones = Object.keys(TONES);
    var both = [], either = [];
    chars.forEach(function (ch) {
      tones.forEach(function (tn) {
        if (current && ch === current.char && tn === current.tone) return;
        var cand = { char: ch, tone: tn, weather: current.weather, energy: current.energy };
        var seen = recentCombos.indexOf(comboSignature(cand)) !== -1;
        either.push(cand);
        if (!seen && current && ch !== current.char && tn !== current.tone) both.push(cand);
      });
    });
    var fresh = either.filter(function (c) { return recentCombos.indexOf(comboSignature(c)) === -1; });
    var bag = both.length ? both : (fresh.length ? fresh : either);
    if (!bag.length) return current;
    return bag[Math.floor(Math.random() * bag.length)];
  }

  /* ── 진행 상태 ──────────────────────────────────────────── */
  var state = { name: '', target: '', char: '', tone: '', weather: '', energy: '', moment: '', combo: null, letter: null };

  var stage = $('#w-stage');
  var steps = $$('.w-step', stage);
  var progressItems = $$('.w-progress-item');

  function showStep(n, opts) {
    var doScroll = !(opts && opts.silent);
    if (n !== 4) stopSpeech(true);
    var found = null;
    steps.forEach(function (el) {
      var mine = el.getAttribute('data-step') === String(n);
      el.hidden = !mine;
      el.classList.toggle('is-shown', mine);
      if (mine) found = el;
    });
    progressItems.forEach(function (el) {
      var num = Number(el.getAttribute('data-step'));
      el.classList.toggle('is-current', num === n);
      el.classList.toggle('is-done', num < n);
      if (num === n) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
    });
    if (found && doScroll) {
      var head = $('.w-step-title', found);
      try { window.scrollTo({ top: Math.max(0, stage.getBoundingClientRect().top + window.pageYOffset - 76), behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
      if (head) { head.setAttribute('tabindex', '-1'); try { head.focus({ preventScroll: true }); } catch (e) { head.focus(); } }
    }
  }

  function showError(step, on) {
    var box = $('[data-error="' + step + '"]', stage);
    if (box) box.hidden = !on;
  }

  /* ── 고르기 버튼 ────────────────────────────────────────── */
  function wireChoiceGroup(selector, attr, onPick) {
    $$(selector, stage).forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$(selector, stage).forEach(function (other) { other.setAttribute('aria-pressed', other === btn ? 'true' : 'false'); });
        onPick(btn.getAttribute(attr));
      });
    });
  }

  /* 3단계 충전제 4종과 한 줄 성취 예시를 고른 대상에 맞게 다시 그립니다. */
  function renderEnergyOptions() {
    var wrap = $('[data-q="energy"]', stage);
    if (!wrap) return;
    var list = ENERGY_OPTIONS[state.target] || ENERGY_OPTIONS.adult;
    wrap.textContent = '';
    list.forEach(function (o) {
      var btn = document.createElement('button');
      btn.className = 'w-opt';
      btn.type = 'button';
      btn.setAttribute('data-value', o.value);
      btn.setAttribute('aria-pressed', state.energy === o.value ? 'true' : 'false');
      var emoji = document.createElement('span');
      emoji.className = 'w-opt-emoji';
      emoji.setAttribute('aria-hidden', 'true');
      emoji.textContent = o.emoji;
      var label = document.createElement('span');
      label.className = 'w-opt-label';
      label.textContent = o.label;
      if (o.sub) {
        label.appendChild(document.createElement('br'));
        var sub = document.createElement('small');
        sub.textContent = o.sub;
        label.appendChild(sub);
      }
      btn.appendChild(emoji);
      btn.appendChild(label);
      btn.addEventListener('click', function () {
        $$('[data-q="energy"] .w-opt', stage).forEach(function (other) {
          other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
        });
        state.energy = o.value;
        showError(3, false);
      });
      wrap.appendChild(btn);
    });
    var ph = MOMENT_PLACEHOLDER[state.target] || MOMENT_PLACEHOLDER.adult;
    if (momentInput) momentInput.setAttribute('placeholder', ph);
  }

  wireChoiceGroup('[data-target]', 'data-target', function (v) {
    var changed = state.target !== v;
    state.target = v;
    if (changed) state.energy = '';
    renderEnergyOptions();
    showError(1, false);
  });
  wireChoiceGroup('[data-char]', 'data-char', function (v) { state.char = v; showError(2, false); });
  wireChoiceGroup('[data-tone]', 'data-tone', function (v) { state.tone = v; showError(2, false); });
  wireChoiceGroup('[data-q="weather"] .w-opt', 'data-value', function (v) { state.weather = v; showError(3, false); });

  var nameInput = $('#w-name');
  nameInput.addEventListener('input', function () { state.name = nameInput.value; showError(1, false); });
  nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); tryNext(1); }
  });

  var momentInput = $('#w-moment');
  momentInput.addEventListener('input', function () { state.moment = momentInput.value; });

  /* ── 다음 단계 ──────────────────────────────────────────── */
  function tryNext(step) {
    if (step === 1) {
      state.name = nameInput.value.trim();
      if (!state.name || !state.target) { showError(1, true); if (!state.name) nameInput.focus(); return; }
      showStep(2);
      return;
    }
    if (step === 2) {
      if (!state.char || !state.tone) { showError(2, true); return; }
      showStep(3);
    }
  }

  $$('[data-next]', stage).forEach(function (btn) {
    btn.addEventListener('click', function () { tryNext(Number(btn.getAttribute('data-next')) - 1); });
  });
  $$('[data-back]', stage).forEach(function (btn) {
    btn.addEventListener('click', function () { showStep(Number(btn.getAttribute('data-back'))); });
  });

  /* ── 편지 짓기 ──────────────────────────────────────────── */
  function buildParagraphs(combo) {
    var reg = state.target === 'adult' ? 'adult' : 'kid';
    var v = VOICE[combo.tone][reg];
    var call = callName(state.name, state.target);
    var callYa = callVocative(state.name);
    var withMoment = quoteMoment(state.moment);
    var key = combo.tone + '.' + reg;

    var picked = [
      pickLine(v.open, key + '.open'),
      pickLine(TARGET_LINES[state.target], 'target.' + state.target),
      pickLine(v.weather[combo.weather], key + '.weather.' + combo.weather),
      pickLine(energyPool(combo.tone, state.target, combo.energy), key + '.energy.' + state.target + '.' + combo.energy),
      pickLine(withMoment ? v.praiseWith : v.praiseWithout, key + (withMoment ? '.praiseW' : '.praiseO')),
      pickLine(v.close, key + '.close')
    ];

    return picked.map(function (line) {
      return line
        .replace(/\{call_ya\}/g, callYa)
        .replace(/\{call\}/g, call)
        .replace(/\{moment\}/g, withMoment);
    });
  }

  function renderLetter(combo) {
    var reg = state.target === 'adult' ? 'adult' : 'kid';
    var ch = CHARS[combo.char];
    var paras = buildParagraphs(combo);
    state.combo = combo;
    state.letter = paras;

    /* 머리말 — 누가, 어떤 말투로, 어떤 날씨에 썼는지 */
    var meta = $('#w-letter-meta');
    meta.textContent = '';
    var avatarPic = document.createElement('picture');
    var avatarSrc = document.createElement('source');
    avatarSrc.srcset = ch.img.replace(/\.png$/, '.webp');
    avatarSrc.type = 'image/webp';
    var avatar = document.createElement('img');
    avatar.src = ch.img;
    avatar.alt = ch.role + ' ' + ch.name;
    avatar.width = 64; avatar.height = 64;
    avatar.className = 'w-letter-avatar';
    avatarPic.appendChild(avatarSrc);
    avatarPic.appendChild(avatar);
    var who = document.createElement('span');
    who.className = 'w-letter-who';
    var whoName = document.createElement('b');
    whoName.textContent = ch.name;
    var whoRole = document.createElement('span');
    whoRole.textContent = ch.role;
    who.appendChild(whoName);
    who.appendChild(whoRole);
    var chips = document.createElement('span');
    chips.className = 'w-letter-chips';
    var chosenEnergy = energyInfo(state.target, combo.energy);
    [TONES[combo.tone].label + ' 말투', WEATHERS[combo.weather].emoji + ' ' + WEATHERS[combo.weather].label, chosenEnergy.emoji + ' ' + energyLabel(chosenEnergy)].forEach(function (text) {
      var chip = document.createElement('span');
      chip.className = 'w-chip';
      chip.textContent = text;
      chips.appendChild(chip);
    });
    meta.appendChild(avatarPic);
    meta.appendChild(who);
    meta.appendChild(chips);

    /* 날짜 */
    var dateEl = $('#w-letter-date');
    dateEl.textContent = todayLine() + ' · ' + callTo(state.name, state.target);

    /* 본문 */
    var body = $('#w-letter-body');
    body.textContent = '';
    paras.forEach(function (text) {
      var p = document.createElement('p');
      p.textContent = text;
      body.appendChild(p);
    });

    /* 서명과 덧붙임 — P.S.는 뜨면서 반짝이는 강조 애니메이션을 다시 시작합니다. */
    $('#w-letter-sign').textContent = ch.sign;
    var psEl = $('#w-letter-ps');
    var psText = ch.ps[reg][0];
    var psHead = psText.match(/^P\.S\.\s*/);
    psEl.textContent = '';
    if (psHead) {
      var psMark = document.createElement('b');
      psMark.className = 'w-ps-mark';
      psMark.textContent = 'P.S.';
      psEl.appendChild(psMark);
      psEl.appendChild(document.createTextNode(' ' + psText.slice(psHead[0].length)));
    } else {
      psEl.textContent = psText;
    }
    psEl.classList.remove('is-rising');
    void psEl.offsetWidth;
    psEl.classList.add('is-rising');

    /* 다른 편지로 넘어가면 읽던 목소리는 바로 정리합니다. */
    if (typeof stopSpeech === 'function') stopSpeech(true);

    /* 최근 조합 기억 */
    var sig = comboSignature(combo);
    recentCombos.push(sig);
    if (recentCombos.length > 16) recentCombos = recentCombos.slice(-16);
    saveStore();

    $('#w-copy-note').textContent = '';
    showStep(4);
  }

  $$('[data-generate]', stage).forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.moment = momentInput.value.trim();
      if (!state.weather || !state.energy) { showError(3, true); return; }
      renderLetter({ char: state.char, tone: state.tone, weather: state.weather, energy: state.energy });
    });
  });

  /* 다른 캐릭터·말투로 한 번 더 */
  var againBtn = $('[data-again]', stage);
  if (againBtn) {
    againBtn.addEventListener('click', function () {
      if (!state.combo) return;
      renderLetter(nextVoiceCombo(state.combo));
    });
  }

  /* ── 글 복사 도우미 (복사·링크 보내기가 함께 씁니다) ───────── */
  function copyText(text, note, doneMsg, failMsg) {
    var done = function () { if (note) note.textContent = doneMsg; };
    var fail = function () { if (note) note.textContent = failMsg; };
    var fallback = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '0';
        ta.style.left = '0';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) done(); else fail();
      } catch (e) { fail(); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  /* 편지 복사하기 */
  var copyBtn = $('[data-copy]', stage);
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var combo = state.combo;
      if (!combo) return;
      var ch = CHARS[combo.char];
      var reg = state.target === 'adult' ? 'adult' : 'kid';
      var lines = ['🌤️ 오늘의 내 마음 날씨 — 1분 응원 편지', '', todayLine(), ''];
      (state.letter || []).forEach(function (p) { lines.push(p); lines.push(''); });
      lines.push('— ' + ch.sign);
      lines.push(ch.ps[reg][0]);
      lines.push('');
      lines.push('참인재미래교육협회 · https://chaminjae.or.kr/weather.html');
      var text = lines.join('\n');
      copyText(text, $('#w-copy-note'), '편지를 복사했어요. 카톡이나 문자에 붙여 넣어 보세요.', '복사가 막혀 있어요. 편지를 길게 눌러 직접 선택해 주세요.');
    });
  }

  /* 친구·가족에게 마음 날씨 링크 보내기 */
  var SHARE_TEXT = '잠깐 1분 멈춰서 오늘 내 마음의 날씨 확인해 보세요 🌤️ https://chaminjae.or.kr/weather.html';
  var shareBtn = $('[data-share]', stage);
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      copyText(SHARE_TEXT, $('#w-share-note'), '초대 문구와 링크를 복사했어요. 카톡에 붙여 넣어 보세요.', '복사가 막혀 있어요. 아래 주소를 길게 눌러 복사해 주세요 — chaminjae.or.kr/weather.html');
    });
  }

  /* ── 편지 읽어주기 (🔊 편지 듣기 / ⏹ 멈춤) ───────────────── */
  var listenBtn = $('#w-listen');
  var listenLabel = $('#w-listen-label');
  var listenIcon = $('#w-listen-icon');
  var listenNote = $('#w-listen-note');
  var speechSupported = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);

  /* 대상별 기본 톤 — 어린이 밝고 다정 / 청소년 담백 / 성인 차분 */
  var SPEECH_BASE = {
    child: { pitch: 1.15, rate: 0.96 },
    teen: { pitch: 1.03, rate: 0.98 },
    adult: { pitch: 0.95, rate: 0.91 }
  };
  /* 말투별 미세 조정 — 귀요미는 조금 높게, 점잖이는 낮고 천천히 */
  var SPEECH_TONE = {
    cute: { pitch: 0.06, rate: 0 },
    calm: { pitch: -0.05, rate: -0.04 },
    wise: { pitch: 0, rate: -0.03 },
    love: { pitch: 0.02, rate: -0.03 }
  };

  var speak = { on: false, idx: 0, lines: [], timer: null, voice: null, token: 0 };

  function pickKoVoice() {
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
    var ko = voices.filter(function (v) { return /^ko([-_]|$)/i.test(v.lang || ''); });
    if (!ko.length) return null;
    var kr = ko.filter(function (v) { return /^ko[-_]KR/i.test(v.lang || ''); });
    return (kr.length ? kr : ko)[0];
  }

  function voiceSettings() {
    var base = SPEECH_BASE[state.target] || SPEECH_BASE.adult;
    var tweak = SPEECH_TONE[state.tone] || { pitch: 0, rate: 0 };
    var pitch = Math.min(2, Math.max(0.1, base.pitch + tweak.pitch));
    var rate = Math.min(2, Math.max(0.5, base.rate + tweak.rate));
    return { pitch: Math.round(pitch * 100) / 100, rate: Math.round(rate * 100) / 100 };
  }

  /* 이모지·기호는 읽지 않고, 문장만 남깁니다. */
  function cleanForSpeech(text) {
    return String(text || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function speechLines() {
    var combo = state.combo;
    if (!combo) return [];
    var reg = state.target === 'adult' ? 'adult' : 'kid';
    var ch = CHARS[combo.char];
    if (!ch) return [];
    var list = [todayLine() + ', ' + callTo(state.name, state.target)];
    (state.letter || []).forEach(function (p) { list.push(p); });
    list.push(ch.sign);
    list.push(String(ch.ps[reg][0] || '').replace(/^P\.S\.\s*/, '덧붙여, '));
    return list.map(cleanForSpeech).filter(function (t) { return !!t; });
  }

  function syncListenButton() {
    if (!listenBtn) return;
    listenBtn.setAttribute('aria-pressed', speak.on ? 'true' : 'false');
    if (listenLabel) listenLabel.textContent = speak.on ? '멈춤' : '편지 듣기';
    if (listenIcon) listenIcon.textContent = speak.on ? '⏹' : '🔊';
  }

  /* 읽기를 멈추고 예약된 다음 문장까지 함께 정리합니다. */
  function stopSpeech(quiet) {
    speak.token += 1;
    speak.on = false;
    if (speak.timer) { clearTimeout(speak.timer); speak.timer = null; }
    if (speechSupported) { try { window.speechSynthesis.cancel(); } catch (e) { /* 무시 */ } }
    syncListenButton();
    if (listenNote && quiet !== true) listenNote.textContent = '';
  }

  function speakStep(token) {
    if (!speak.on || token !== speak.token) return;
    if (speak.idx >= speak.lines.length) { stopSpeech(true); return; }
    var text = speak.lines[speak.idx];
    speak.idx += 1;
    var utter = new window.SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    var vs = voiceSettings();
    utter.pitch = vs.pitch;
    utter.rate = vs.rate;
    utter.volume = 1;
    if (!speak.voice) speak.voice = pickKoVoice();
    if (speak.voice) utter.voice = speak.voice;
    utter.onend = function () {
      if (!speak.on || token !== speak.token) return;
      speak.timer = setTimeout(function () { speakStep(token); }, 470);
    };
    utter.onerror = function () {
      if (speak.on && token === speak.token) stopSpeech(true);
    };
    try { window.speechSynthesis.speak(utter); } catch (e) { stopSpeech(true); }
  }

  function startSpeech() {
    if (!speechSupported) return;
    var wasSpeaking = false;
    try { wasSpeaking = window.speechSynthesis.speaking; } catch (e) { wasSpeaking = false; }
    stopSpeech(true);
    speak.lines = speechLines();
    if (!speak.lines.length) return;
    speak.idx = 0;
    speak.on = true;
    speak.voice = pickKoVoice();
    speak.token += 1;
    var token = speak.token;
    syncListenButton();
    if (listenNote) listenNote.textContent = '';
    if (wasSpeaking) speak.timer = setTimeout(function () { speakStep(token); }, 160);
    else speakStep(token);
  }

  if (listenBtn) {
    if (!speechSupported) {
      listenBtn.disabled = true;
      listenBtn.setAttribute('aria-disabled', 'true');
      if (listenNote) listenNote.textContent = '이 브라우저에서는 읽어주기를 지원하지 않아요.';
    } else {
      listenBtn.addEventListener('click', function () {
        if (speak.on) stopSpeech(); else startSpeech();
      });
      if (window.speechSynthesis.addEventListener) {
        window.speechSynthesis.addEventListener('voiceschanged', function () { speak.voice = pickKoVoice(); });
      }
    }
  }
  window.addEventListener('pagehide', function () { stopSpeech(true); });

  /* 처음부터 다시 */
  var restartBtn = $('[data-restart]', stage);
  if (restartBtn) {
    restartBtn.addEventListener('click', function () {
      stopSpeech(true);
      state.moment = '';
      state.char = '';
      state.tone = '';
      state.weather = '';
      state.energy = '';
      momentInput.value = '';
      $$('[data-char],[data-tone],[data-q] .w-opt', stage).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      showStep(1);
      nameInput.focus();
    });
  }

  /* ── 시작 ───────────────────────────────────────────────── */
  loadStore();
  renderEnergyOptions();
  showStep(1, { silent: true });
  window.__weatherReady = true;
})();
