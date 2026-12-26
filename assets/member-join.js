/* ============================================================
   참인재미래교육협회 — 참인재 회원 (연 10,000원) 카드 (2026-12-26)
   - 회비 입금 계좌 원클릭 복사 + "복사되었어요" 토스트
   - 인라인 가입 신청서 전송 (FormSubmit AJAX → chaminjae.office@gmail.com)
     · 실제 응답이 성공일 때만 접수 안내를 보여 줍니다. 실패하면 안내 문구와 함께
       입력한 내용을 그대로 두고 다시 보낼 수 있게 합니다.
     · 자바스크립트가 없으면 <form action="https://formsubmit.co/..."> 기본 전송으로 이어집니다.
   ============================================================ */
(function () {
  'use strict';

  var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/chaminjae.office@gmail.com';
  var ACCOUNT_NUMBER = '575701-01-461459';

  /* ── 복사 토스트 ──────────────────────────────────────── */
  var toastEl = document.getElementById('copy-toast');
  var toastTimer = null;
  var toastHideTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text || '복사되었어요';
    toastEl.hidden = false;
    window.clearTimeout(toastHideTimer);
    window.requestAnimationFrame(function () { toastEl.classList.add('is-on'); });
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-on');
      toastHideTimer = window.setTimeout(function () { toastEl.hidden = true; }, 280);
    }, 2000);
  }

  /* ── 계좌번호 복사 (클립보드 API → 막히면 선택 복사로 대신) ── */
  function copyText(text, done) {
    var fallback = function () {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', 'readonly');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      var ok = false;
      try {
        area.select();
        ok = document.execCommand('copy');
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(area);
      done(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  function initCopy() {
    var btn = document.getElementById('member-account-copy');
    if (!btn || btn.getAttribute('data-bound') === '1') return;
    btn.setAttribute('data-bound', '1');
    var label = document.getElementById('member-account-copy-label');
    var labelText = label ? label.textContent : '';
    var timer = null;
    btn.addEventListener('click', function () {
      var number = (btn.getAttribute('data-account') || ACCOUNT_NUMBER).trim();
      copyText(number, function (ok) {
        if (ok) {
          showToast('복사되었어요');
          if (label) label.textContent = '복사되었어요';
        } else {
          showToast('계좌번호를 길게 눌러 복사해 주세요');
          if (label) label.textContent = '계좌번호를 선택해 주세요';
        }
        btn.classList.toggle('is-copied', !!ok);
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          if (label) label.textContent = labelText;
          btn.classList.remove('is-copied');
        }, 2400);
      });
    });
  }

  /* ── 참인재 회원 가입 신청서 ───────────────────────────── */
  function initForm() {
    var form = document.getElementById('member-form');
    if (!form) return;
    var done = document.getElementById('member-done');
    var submit = document.getElementById('member-submit');
    var head = form.parentNode ? form.parentNode.querySelector('.member-apply-head') : null;
    var errBox = null;

    function showError(msg) {
      if (!errBox) {
        errBox = document.createElement('p');
        errBox.className = 'member-error';
        errBox.setAttribute('role', 'alert');
        form.appendChild(errBox);
      }
      errBox.textContent = msg;
      if (errBox.scrollIntoView) {
        try { errBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* noop */ }
      }
    }
    function clearError() {
      if (errBox) { errBox.remove(); errBox = null; }
    }

    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) return; /* 브라우저 기본 검증에 맡깁니다 */
      if (!window.fetch) return;         /* 아주 오래된 브라우저: 기본 전송으로 */
      e.preventDefault();
      clearError();

      var payload = new FormData(form);
      /* 관심 분야 체크박스는 고른 것만 한 줄로 모아 보냅니다 */
      var picks = [];
      Array.prototype.forEach.call(form.querySelectorAll('input[name="관심분야"]:checked'), function (cb) {
        picks.push(cb.value);
      });
      payload.set('관심분야', picks.length ? picks.join(', ') : '선택 없음');
      payload.set('보낸곳', '홈페이지 참인재 회원 가입 신청서');

      if (submit) {
        submit.disabled = true;
        submit.dataset.label = submit.textContent;
        submit.textContent = '보내는 중…';
      }
      fetch(MAIL_ENDPOINT, { method: 'POST', body: payload, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('http-' + res.status);
          return res.json().catch(function () { return { success: true }; });
        })
        .then(function (json) {
          if (json && (json.success === false || json.success === 'false')) {
            throw new Error(json.message || 'send-failed');
          }
          form.hidden = true;
          if (head) head.hidden = true;
          if (done) {
            done.hidden = false;
            /* 신청서가 사라진 만큼 화면이 줄어들어도 접수 안내가 바로 보이게 */
            try { done.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2) { done.scrollIntoView(); }
          }
        })
        .catch(function () {
          if (submit) {
            submit.disabled = false;
            submit.textContent = submit.dataset.label || '참인재 회원 가입 신청하기';
          }
          showError('지금은 접수가 되지 않았습니다. 잠시 뒤 다시 시도하시거나, 협회 메일(chaminjae.office@gmail.com)이나 전화(02-493-8899)로 알려 주세요.');
        });
    });
  }

  function init() { initCopy(); initForm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
