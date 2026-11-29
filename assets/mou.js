/* ============================================================
   참인재미래교육협회 — 협력기관 업무협약(MOU) 온라인 신청
   · mou.html 의 입력·전자서명·계약서 생성·메일 접수를 맡습니다.
   · 접수 메일: FormSubmit (협회 공식 메일 chaminjae.office@gmail.com, 활성화 완료)
   ============================================================ */
(function () {
  'use strict';

  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';
  var OFFICE_MAIL = 'chaminjae.office@gmail.com';
  var TEST_TAG = /(?:^|[?&])test=1(?:&|$)/.test(location.search) ? '[테스트] ' : '';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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
  function koreanDate() {
    var d = new Date();
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }
  function newRef() {
    var d = new Date();
    var tail = Math.random().toString(36).slice(2, 6).toUpperCase();
    return 'MOU-' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + tail;
  }

  /* ── 전자서명 패드 ───────────────────────────────────── */
  var pad = {
    canvas: null, ctx: null, drawing: false, dirty: false, length: 0, last: null,
    init: function () {
      this.canvas = $('#mou-canvas');
      if (!this.canvas || !this.canvas.getContext) return;
      this.ctx = this.canvas.getContext('2d');
      var self = this;
      this.resize();
      var c = this.canvas;

      function pos(e) {
        var r = c.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      }
      c.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        try { c.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
        self.drawing = true;
        self.last = pos(e);
        self.dot(self.last);
        self.mark();
      });
      c.addEventListener('pointermove', function (e) {
        if (!self.drawing) return;
        e.preventDefault();
        var p = pos(e);
        self.line(self.last, p);
        self.last = p;
      });
      function stop(e) {
        if (!self.drawing) return;
        self.drawing = false;
        self.last = null;
        if (e && e.pointerId !== undefined) {
          try { c.releasePointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
        }
      }
      c.addEventListener('pointerup', stop);
      c.addEventListener('pointercancel', stop);
      c.addEventListener('pointerleave', stop);

      var t = null;
      window.addEventListener('resize', function () {
        if (t) window.clearTimeout(t);
        t = window.setTimeout(function () { self.resize(); }, 160);
      });
    },
    resize: function () {
      var c = this.canvas;
      if (!c) return;
      var rect = c.getBoundingClientRect();
      if (!rect.width) return;
      var keep = this.dirty ? c.toDataURL('image/png') : null;
      var dpr = window.devicePixelRatio || 1;
      c.width = Math.round(rect.width * dpr);
      c.height = Math.round(rect.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.stroke();
      if (keep) {
        var self = this;
        var img = new Image();
        img.onload = function () {
          self.ctx.save();
          self.ctx.setTransform(1, 0, 0, 1, 0, 0);
          self.ctx.drawImage(img, 0, 0, c.width, c.height);
          self.ctx.restore();
        };
        img.src = keep;
      }
    },
    stroke: function () {
      this.ctx.lineWidth = 2.4;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';
      this.ctx.strokeStyle = '#1F2A24';
      this.ctx.fillStyle = '#1F2A24';
    },
    dot: function (p) {
      var r = 1.35;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      this.ctx.fill();
    },
    line: function (a, b) {
      this.ctx.beginPath();
      this.ctx.moveTo(a.x, a.y);
      this.ctx.lineTo(b.x, b.y);
      this.ctx.stroke();
      var dx = b.x - a.x, dy = b.y - a.y;
      this.length += Math.sqrt(dx * dx + dy * dy);
    },
    mark: function () {
      this.dirty = true;
      var wrap = $('#mou-pad');
      if (wrap) wrap.classList.add('is-signed');
    },
    clear: function () {
      var c = this.canvas;
      var rect = c.getBoundingClientRect();
      this.ctx.clearRect(0, 0, rect.width, rect.height);
      this.stroke();
      this.dirty = false;
      this.length = 0;
      var wrap = $('#mou-pad');
      if (wrap) wrap.classList.remove('is-signed');
    },
    data: function () { return this.dirty ? this.canvas.toDataURL('image/png') : ''; },
    enough: function () { return this.dirty && this.length > 55; }
  };

  /* ── 입력 읽기 · 검증 ────────────────────────────────── */
  var LABELS = {
    org: '기관 정식 상호', ceo: '대표자 성함', phone: '연락처',
    email: '결과지·협약서 수신 이메일', sido: '희망 지역(시·도)',
    region: '희망 지역/권역', address: '소재지 주소', kind: '신청 구분'
  };

  function readData() {
    var kind = document.querySelector('input[name="kind"]:checked');
    return {
      org: ($('#f-org').value || '').trim(),
      biz: ($('#f-biz').value || '').trim(),
      ceo: ($('#f-ceo').value || '').trim(),
      phone: ($('#f-phone').value || '').trim(),
      email: ($('#f-email').value || '').trim(),
      blog: ($('#f-blog').value || '').trim(),
      sido: ($('#f-sido').value || '').trim(),
      region: ($('#f-region').value || '').trim(),
      address: ($('#f-address').value || '').trim(),
      kind: kind ? kind.value : '',
      memo: ($('#f-memo').value || '').trim()
    };
  }

  function setInvalid(id, on) {
    var el = $(id);
    if (el && el.classList) el.classList.toggle('is-invalid', !!on);
  }

  function validate(d) {
    var errors = [];
    [['org', '#f-org'], ['ceo', '#f-ceo'], ['phone', '#f-phone'], ['email', '#f-email'],
     ['sido', '#f-sido'], ['region', '#f-region'], ['address', '#f-address'], ['kind', '#f-kind']]
      .forEach(function (pair) {
        var empty = !d[pair[0]];
        setInvalid(pair[1], empty);
        if (empty) errors.push(LABELS[pair[0]] + '을(를) 적어 주세요.');
      });
    var digits = d.phone.replace(/[^0-9]/g, '');
    if (d.phone && (digits.length < 9 || digits.length > 11)) {
      setInvalid('#f-phone', true);
      errors.push('연락처를 전화번호 형식으로 확인해 주세요. (예: 010-0000-0000)');
    }
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) {
      setInvalid('#f-email', true);
      errors.push('이메일 주소 형식을 확인해 주세요.');
    }
    if (d.blog && !/^https?:\/\/.+/.test(d.blog)) {
      setInvalid('#f-blog', true);
      d.blog = 'https://' + d.blog.replace(/^\/+/, '');
      $('#f-blog').value = d.blog;
    }
    if (!$('#c-clause').checked) errors.push('업무협약서 조항에 동의해 주세요.');
    if (!$('#c-privacy').checked) errors.push('개인정보 수집·이용에 동의해 주세요.');
    if (!pad.data()) errors.push('전자서명을 해 주세요.');
    else if (!pad.enough()) errors.push('서명이 너무 짧습니다. 이름을 조금 더 또렷하게 써 주세요.');
    return errors;
  }

  function showError(list) {
    var box = $('#mou-error');
    box.textContent = list.join(' ');
    box.hidden = false;
  }
  function hideError() { var box = $('#mou-error'); if (box) box.hidden = true; }

  /* ── 계약서 본문(텍스트) ─────────────────────────────── */
  function clauseLines() {
    var out = [];
    var list = document.querySelectorAll('#mou-articles .mou-clause');
    Array.prototype.forEach.call(list, function (li) {
      var h = li.querySelector('h3');
      if (h) out.push('' + h.textContent.replace(/\s+/g, ' ').trim());
      var subs = li.querySelectorAll('.mou-sub > li');
      if (subs.length) {
        Array.prototype.forEach.call(subs, function (s, i) {
          out.push('  ' + (i + 1) + '. ' + s.textContent.replace(/\s+/g, ' ').trim());
        });
      } else {
        var p = li.querySelector('p');
        if (p) out.push('  ' + p.textContent.replace(/\s+/g, ' ').trim());
      }
    });
    return out;
  }

  function contractText(d, ref) {
    var L = [];
    L.push('업무협약서 (MEMORANDUM OF UNDERSTANDING) — 협약 승인 요청본');
    L.push('접수번호: ' + ref);
    L.push('신청일: ' + koreanDate());
    L.push('이 문서는 신청 기관(을)이 전자서명한 협약 승인 요청본입니다.');
    L.push('협회(갑)가 확인하고 회장이 승인하면 정식 전자문서 협약서가 이메일로 발송됩니다.');
    L.push('');
    L.push('참인재미래교육협회(이하 "갑")와 ' + d.org + '(이하 "을")은 아이와 가정을 함께 지키는');
    L.push('교육·상담 사업을 지역에서 펼치기 위하여 다음과 같이 업무협약을 체결한다.');
    L.push('');
    L.push('[갑] 비영리단체 참인재미래교육협회');
    L.push('  대표자: 회장 최금란 / 고유번호 505-82-89976');
    L.push('  주소: 서울특별시 중랑구 봉화산로 218, 7층 (신내동, 영창빌딩)');
    L.push('  연락처: 02-493-8899 / ' + OFFICE_MAIL);
    L.push('[을] ' + d.org);
    if (d.biz) L.push('  사업자등록번호: ' + d.biz);
    L.push('  대표자: ' + d.ceo);
    L.push('  주소: ' + d.address);
    L.push('  연락처: ' + d.phone + ' / ' + d.email);
    L.push('  희망 지역: ' + d.sido + ' ' + d.region);
    L.push('  신청 구분: ' + d.kind);
    if (d.blog) L.push('  블로그·홈페이지: ' + d.blog);
    L.push('');
    clauseLines().concat([
      '',
      '본 협약의 성립을 증명하기 위하여 협약서 2부를 작성하고 각 1부씩 보관한다.',
      '온라인으로 신청한 경우에는 전자서명과 접수 기록으로 이를 갈음한다.',
      '',
      '신청일: ' + koreanDate(),
      '갑: 비영리단체 참인재미래교육협회 회장 최금란 (승인 후 직인 날인)',
      '을: ' + d.org + ' 대표자 ' + d.ceo + ' (전자서명 ' + stampNow() + ')'
    ]).forEach(function (t) { L.push(t); });
    return L.join('\n');
  }

  /* ── 접수 메일 ───────────────────────────────────────── */
  function buildPayload(d, ref, sig) {
    var fields = {
      _subject: TEST_TAG + '[협약 승인 요청] ' + d.org + ' · ' + d.sido + ' ' + d.region + ' · ' + d.kind,
      _template: 'table',
      _captcha: 'false',
      '요청구분': '협력기관 업무협약 승인 요청 (전자서명본)',
      '접수종류': '협력기관 업무협약(MOU) 온라인 신청 — ' + d.kind,
      '처리절차': '협회장 확인·승인 후 정식 전자문서 협약서 발송',
      '접수번호': ref,
      '접수일시': stampNow(),
      '기관명': d.org,
      '사업자등록번호': d.biz || '-',
      '대표자': d.ceo,
      '연락처': d.phone,
      '이메일': d.email,
      '희망지역': d.sido + ' ' + d.region,
      '소재지': d.address,
      '블로그·홈페이지': d.blog || '-',
      '신청구분': d.kind,
      '기관소개·메모': d.memo || '-',
      '신청일': koreanDate(),
      '조항동의': '동의 (제1조~제5조 전문 확인)',
      '개인정보동의': '동의',
      '소식수신': $('#c-news').checked ? '동의' : '미동의',
      '전자서명': '완료 · 서명자 ' + d.ceo + ' · ' + stampNow(),
      '서명이미지': sig,
      '계약서본문': contractText(d, ref)
    };
    if (d.email) fields._replyto = d.email;
    return fields;
  }

  function postToBackend(payload) {
    if (!MAIL_ENDPOINT || MAIL_ENDPOINT.indexOf('https://') !== 0) {
      return Promise.reject(new Error('endpoint-not-configured'));
    }
    var ctrl = null, timer = null;
    if (typeof AbortController === 'function') {
      ctrl = new AbortController();
      timer = window.setTimeout(function () { ctrl.abort(); }, 25000);
    }
    var form = new URLSearchParams();
    Object.keys(payload).forEach(function (k) {
      var v = payload[k];
      form.append(k, v === undefined || v === null ? '' : String(v));
    });
    return fetch(MAIL_ENDPOINT, {
      method: 'POST', body: form, redirect: 'follow',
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

  /* ── 접수 상태 표시 ──────────────────────────────────── */
  var state = { ref: '', data: null, sent: null, sending: false };

  function showStatus(kind, html) {
    var box = $('#mou-status');
    box.hidden = false;
    box.className = 'mou-status' + (kind === 'error' ? ' is-error' : '');
    box.innerHTML = html;
  }

  function statusActions(withRetry) {
    var out = '<div class="mou-status-actions">';
    if (withRetry) {
      out += '<button type="button" data-retry>접수 다시 시도</button>' +
        '<a data-mailto href="#">메일 앱으로 보내기</a>';
    }
    out += '<button type="button" data-print>신청서·서명본 인쇄 / PDF 저장</button></div>';
    return out;
  }

  function fillMailto() {
    var a = document.querySelector('[data-mailto]');
    if (!a || !state.data) return;
    var subject = TEST_TAG + '[업무협약 신청] ' + state.data.org + ' · ' + state.data.sido + ' ' + state.data.region;
    var body = contractText(state.data, state.ref);
    a.href = 'mailto:' + OFFICE_MAIL + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body + '\n\n[전자서명은 신청 화면의 계약서에 포함되어 있습니다.]');
  }

  /* 제출 완료 후 — 페이지 맨 위에 큰 안내와 함께 신청서 사본을 이어 보여 줍니다. */
  function showDone() {
    var done = $('#mou-done');
    setText('#mou-done-ref', state.ref);
    setText('#mou-done-email', state.data.email);
    document.body.classList.add('mou-submitted');
    if (done) done.hidden = false;
    var status = $('#mou-status');
    if (status) status.hidden = true;
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    catch (err) { window.scrollTo(0, 0); }
  }

  function send() {
    if (!state.data || state.sending) return;
    state.sending = true;
    var btn = $('#mou-submit');
    if (btn) btn.disabled = true;
    var old = $('#mou-status');
    old.hidden = false;
    old.className = 'mou-status';
    old.innerHTML = '협약서를 접수하고 있습니다… 잠시만 기다려 주세요.';

    var payload = buildPayload(state.data, state.ref, pad.data());
    postToBackend(payload).then(function () {
      state.sending = false;
      state.sent = true;
      if (btn) btn.disabled = false;
      showDone();
      if (btn) btn.textContent = '수정한 내용으로 다시 제출하기';
      fillMailto();
    }, function (err) {
      state.sending = false;
      state.sent = false;
      if (btn) btn.disabled = false;
      var why = (err && err.name === 'AbortError') ? '응답 시간이 길어 전송을 확인하지 못했습니다'
        : (err && err.message ? err.message : '알 수 없는 오류');
      showStatus('error',
        '<b>협약 신청 접수를 확인하지 못했습니다.</b> (' + esc(why) + ')<br>' +
        '신청 내용과 서명은 화면에 그대로 남아 있고, 아래 신청서·서명본도 지금 인쇄·저장하실 수 있습니다. ' +
        '다시 시도하시거나 <b>메일 앱으로 보내기</b>로 같은 내용을 보내 주세요. ' +
        '급하시면 02-493-8899로 연락해 주세요.' + statusActions(true));
      fillMailto();
      var box = $('#mou-status');
      if (box && box.scrollIntoView) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ── 계약서 만들기 ───────────────────────────────────── */
  function setText(id, v) {
    var n = $(id);
    if (n) n.textContent = v;
  }

  function renderDocument(d, ref) {
    setText('#doc-ref', '접수번호 ' + ref);
    setText('#doc-date', '신청일 ' + stampDate());
    setText('#doc-org-inline', d.org);
    setText('#doc-org', d.org);
    setText('#doc-ceo-line', '대표자 ' + d.ceo);
    setText('#doc-address', d.address);
    setText('#doc-contact', d.phone + ' · ' + d.email + (d.biz ? ' · 사업자등록번호 ' + d.biz : ''));
    setText('#doc-org-sign', d.org);
    setText('#doc-ceo-sign', '대표자 ' + d.ceo);
    setText('#doc-date-long', koreanDate());
    setText('#doc-sign-note', '전자서명 · ' + stampNow());

    var dest = $('#doc-articles');
    var src = document.querySelector('#mou-articles .mou-clause-list');
    if (dest && src) {
      dest.innerHTML = '';
      dest.appendChild(src.cloneNode(true));
    }

    var img = $('#doc-signature');
    var data = pad.data();
    if (img && data) {
      img.src = data;
      img.hidden = false;
    }

    var foot = $('#doc-foot-meta');
    if (foot) {
      foot.textContent = '접수번호 ' + ref + ' · 접수 ' + stampNow() +
        ' · 희망 지역 ' + d.sido + ' ' + d.region + ' · 신청 구분 ' + d.kind;
    }

    var wrap = $('#document');
    wrap.hidden = false;
  }

  /* ── 제출 ────────────────────────────────────────────── */
  function onSubmit(e) {
    e.preventDefault();
    hideError();

    var d = readData();
    var errors = validate(d);
    if (errors.length) {
      showError(errors);
      var first = $('#mou-error');
      if (first && first.scrollIntoView) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    state.data = d;
    state.ref = newRef();
    renderDocument(d, state.ref);
    send();
  }

  /* ── 시작 ────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    pad.init();

    var clear = $('#mou-clear');
    if (clear) clear.addEventListener('click', function () {
      pad.clear();
      hideError();
    });

    var form = $('#mou-form');
    if (form) form.addEventListener('submit', onSubmit);

    var print = $('#mou-print');
    if (print) print.addEventListener('click', function () {
      if ($('#document').hidden) return;
      window.print();
    });

    var donePrint = $('#mou-done-print');
    if (donePrint) donePrint.addEventListener('click', function () {
      window.print();
    });

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      /* 접수 완료 후 "신청 내용 고치기" — 신청서와 안내를 닫고 작성 화면으로 돌아갑니다. */
      if ((t.closest('#mou-done-edit') || t.closest('.mou-doc-actions a[href="#apply"]')) &&
          document.body.classList.contains('mou-submitted')) {
        document.body.classList.remove('mou-submitted');
        var done = $('#mou-done');
        if (done) done.hidden = true;
      }
      if (t.closest('[data-retry]')) send();
      if (t.closest('[data-print]')) window.print();
    });

    var signer = $('#mou-signer-name');
    var date = $('#mou-sign-date');
    if (date) date.textContent = stampDate();
    var ceo = $('#f-ceo');
    if (ceo && signer) {
      ceo.addEventListener('input', function () {
        signer.textContent = ceo.value.trim() || '대표자';
      });
    }
    var org = $('#f-org');
    if (org) org.addEventListener('input', function () {
      var t = $('#mou-signer-name');
      if (t) t.textContent = ($('#f-ceo').value || '').trim() || '대표자';
    });

    /* 입력을 고치면 오류 표시를 지웁니다. */
    ['#f-org', '#f-ceo', '#f-phone', '#f-email', '#f-region', '#f-address'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('input', function () {
        el.classList.remove('is-invalid');
        hideError();
      });
    });
    ['#c-clause', '#c-privacy'].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('change', hideError);
    });

    /* 협업 제안서 PDF가 아직 올라가지 않았으면 링크를 안내 문구로 바꿉니다. */
    var pdf = $('[data-pdf]');
    if (pdf) {
      var url = pdf.getAttribute('data-pdf');
      var note = $('#mou-proposal-note');
      var hide = function () {
        pdf.style.display = 'none';
        if (note) note.textContent = '협업 제안서 PDF는 준비 중입니다. 협회(02-493-8899)로 요청하시면 바로 보내 드립니다.';
      };
      if (!/^https?:$/.test(location.protocol)) {
        hide();
      } else {
        fetch(url, { method: 'HEAD' }).then(function (r) {
          if (!r.ok) hide();
        }).catch(hide);
      }
    }

  });
})();
