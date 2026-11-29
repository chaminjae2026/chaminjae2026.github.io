/* ============================================================
   참인재미래교육협회 — 화면 동작
   data/site-data.json 의 내용으로 갤러리·소식·공지·FAQ·연락처를 그립니다.
   ============================================================ */
(function () {
  'use strict';

  var DATA_URL = 'data/site-data.json';
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICONS = {
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4h3l1.5 4.5-2 1.5a12 12 0 0 0 5 5l1.5-2L20 14.5v3A2.5 2.5 0 0 1 17.5 20 14.5 14.5 0 0 1 4 6.5 2.5 2.5 0 0 1 6.5 4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16v11H4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m4.5 7 7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    blog: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h9.5L19 9v10.5H5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 4.5V9h4.5M8 13h8M8 16.5h5.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    building: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V8.5L12 4l8 4.5V20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 20v-4h6v4M8 10h2M14 10h2M8 13.5h2M14 13.5h2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    leaf: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 52c0-14 6.5-22.5 19-26.5C50 40 43 48.5 32 52z" fill="currentColor" opacity=".85"/><path d="M32 52c0-9.5-5.4-17-16-20 1.2 11.5 6.4 17.5 16 20z" fill="currentColor" opacity=".5"/><path d="M32 52V31" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity=".75"/></svg>'
  };

  /* ── helpers ──────────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  function fmtDate(iso) {
    if (!iso) return '';
    var p = String(iso).split('-');
    if (p.length < 3) return iso;
    return p[0] + '. ' + Number(p[1]) + '. ' + Number(p[2]) + '.';
  }
  function telHref(phone) { return 'tel:' + String(phone || '').replace(/[^0-9+]/g, ''); }

  /* ── reveal on scroll ─────────────────────────────────── */
  var observer = null;
  if ('IntersectionObserver' in window && !prefersReduced) {
    /* JS가 확실히 살아 있을 때만 등장 모션을 겁니다 (내용이 영영 숨는 일 없음) */
    document.documentElement.classList.add('js-motion');
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  }
  function observeReveals(scope) {
    var items = (scope || document).querySelectorAll('.reveal:not(.is-in)');
    Array.prototype.forEach.call(items, function (el, i) {
      if (!observer) { el.classList.add('is-in'); return; }
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      observer.observe(el);
    });
    /* 핵심 큰 제목 — 위에서 아래로 천천히 내려오는 등장 */
    var drops = (scope || document).querySelectorAll('.title-drop:not(.is-in)');
    Array.prototype.forEach.call(drops, function (el) {
      if (!observer) { el.classList.add('is-in'); return; }
      observer.observe(el);
    });
  }
  observeReveals(document);

  /* ── header, mobile nav ───────────────────────────────── */
  var header = $('#site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var navToggle = $('#nav-toggle');
  var siteNav = $('#site-nav');
  var navScrim = $('#nav-scrim');
  function setScrim(show) {
    if (!navScrim) return;
    navScrim.hidden = !show;
  }
  function closeNav() {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '메뉴 열기');
    siteNav.classList.remove('is-open');
    setScrim(false);
  }
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      navToggle.setAttribute('aria-label', open ? '메뉴 열기' : '메뉴 닫기');
      siteNav.classList.toggle('is-open', !open);
      setScrim(!open);
    });
    if (navScrim) navScrim.addEventListener('click', closeNav);
    siteNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    document.addEventListener('click', function (e) {
      if (!siteNav.classList.contains('is-open')) return;
      if (siteNav.contains(e.target) || navToggle.contains(e.target)) return;
      closeNav();
    });
  }

  /* ── renderers ────────────────────────────────────────── */
  function renderGallery(items) {
    var grid = $('#gallery-grid');
    if (!grid || !items || !items.length) return;
    grid.innerHTML = '';
    items.forEach(function (item, index) {
      var card = make('figure', 'g-card reveal');
      card.style.margin = '0';

      var media = make('div', 'g-media');
      if (item.image) {
        var picture = document.createElement('picture');
        if (item.webp) {
          var source = document.createElement('source');
          source.srcset = item.webp;
          source.type = 'image/webp';
          picture.appendChild(source);
        }
        var img = document.createElement('img');
        img.src = item.image;
        img.alt = item.alt || item.title || '';
        img.loading = index < 2 ? 'eager' : 'lazy';
        picture.appendChild(img);
        media.appendChild(picture);
      } else {
        var ph = make('div', 'g-placeholder');
        ph.innerHTML = ICONS.leaf;
        ph.setAttribute('role', 'img');
        ph.setAttribute('aria-label', (item.title || '활동') + ' 사진 준비 중');
        media.appendChild(ph);
      }
      var badge = make('span', 'g-badge', item.badge || (item.image ? '' : '사진 준비 중'));
      if (badge.textContent) media.appendChild(badge);
      card.appendChild(media);

      var body = make('figcaption', 'g-body');
      body.appendChild(make('p', 'g-title', item.title));
      if (item.meta) body.appendChild(make('p', 'g-meta', item.meta));
      if (item.description) body.appendChild(make('p', 'g-desc', item.description));
      card.appendChild(body);

      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  function renderPosts(posts) {
    var grid = $('#post-grid');
    if (!grid || !posts || !posts.length) return;
    grid.innerHTML = '';
    posts.forEach(function (post, index) {
      var card = make('article', 'post-card reveal' + (index === 0 ? ' is-featured' : ''));
      var link = document.createElement('a');
      link.className = 'post-link';
      link.href = post.url;
      link.target = '_blank';
      link.rel = 'noopener';

      if (post.image) {
        var thumb = make('span', 'post-thumb');
        var pic = document.createElement('picture');
        if (post.webp) {
          var src = document.createElement('source');
          src.srcset = post.webp;
          src.type = 'image/webp';
          pic.appendChild(src);
        }
        var img = document.createElement('img');
        img.src = post.image;
        img.alt = post.alt || '';
        img.loading = 'lazy';
        img.width = 1200;
        img.height = 750;
        pic.appendChild(img);
        thumb.appendChild(pic);
        link.appendChild(thumb);
      }

      link.appendChild(make('span', 'post-cat', post.category || '협회 소식'));
      link.appendChild(make('h3', 'post-title', post.title));
      if (post.excerpt) link.appendChild(make('p', 'post-excerpt', post.excerpt));

      var foot = make('span', 'post-foot');
      var time = document.createElement('time');
      time.dateTime = post.date || '';
      time.textContent = fmtDate(post.date);
      foot.appendChild(time);
      var arrow = make('span', 'post-arrow');
      arrow.innerHTML = '블로그에서 읽기 ' + ICONS.arrow;
      foot.appendChild(arrow);
      link.appendChild(foot);

      card.appendChild(link);
      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  function renderNotices(notices) {
    var list = $('#notice-list');
    if (!list || !notices) return;
    list.innerHTML = '';
    notices.forEach(function (notice) {
      var li = make('li', 'notice-item');
      var time = document.createElement('time');
      time.className = 'notice-date';
      time.dateTime = notice.date || '';
      time.textContent = fmtDate(notice.date);
      li.appendChild(time);

      var box = make('div', 'notice-content');
      box.appendChild(make('p', 'notice-title', notice.title));
      if (notice.body) box.appendChild(make('p', 'notice-body', notice.body));
      if (notice.items && notice.items.length) {
        var points = make('ul', 'notice-points');
        notice.items.forEach(function (item) {
          var point = document.createElement('li');
          if (item.label) point.appendChild(make('span', 'notice-point-label', item.label + ' '));
          point.appendChild(document.createTextNode(item.text || ''));
          points.appendChild(point);
        });
        box.appendChild(points);
      }
      if (notice.url) {
        var more = document.createElement('a');
        more.className = 'notice-link';
        more.href = notice.url;
        more.target = '_blank';
        more.rel = 'noopener';
        more.appendChild(document.createTextNode((notice.linkLabel || '자세히 보기') + ' '));
        var moreIcon = make('span', 'notice-link-icon');
        moreIcon.innerHTML = ICONS.arrow;
        more.appendChild(moreIcon);
        box.appendChild(more);
      }
      li.appendChild(box);

      if (notice.tag) li.appendChild(make('span', 'notice-tag', notice.tag));
      list.appendChild(li);
    });
  }

  function renderPartners(partners) {
    var grid = $('#partner-grid');
    if (!grid || !partners) return;
    grid.innerHTML = '';
    partners.forEach(function (item) {
      var name = (item.name || '').trim();
      var links = (Array.isArray(item.links) ? item.links : []).filter(function (l) {
        return l && (l.url || '').trim();
      });
      /* 링크가 둘 이상이면 카드 전체를 링크로 묶지 않고, 카드 안에 링크를 나란히 둘니다. */
      var url = links.length ? '' : (item.url || '').trim();
      var card = document.createElement(url ? 'a' : 'article');
      card.className = 'partner-card reveal' + (name ? '' : ' is-placeholder');
      if (url) {
        card.href = url;
        card.target = '_blank';
        card.rel = 'noopener';
      }

      var logo = make('span', 'partner-logo');
      if (item.logo) {
        var img = document.createElement('img');
        img.src = item.logo;
        img.alt = name ? name + ' 로고' : '';
        img.loading = 'lazy';
        logo.appendChild(img);
      } else if (name) {
        logo.textContent = name.slice(0, 1);
      } else {
        logo.innerHTML = ICONS.building;
        logo.setAttribute('aria-hidden', 'true');
      }
      card.appendChild(logo);

      var body = make('div', 'partner-body');
      if (item.category) body.appendChild(make('p', 'partner-cat', item.category));
      body.appendChild(make('h3', 'partner-name', name || '협력 기관 등록 예정'));
      if (item.description) body.appendChild(make('p', 'partner-desc', item.description));
      if (item.region) body.appendChild(make('p', 'partner-region', item.region));

      if (links.length) {
        var box = make('span', 'partner-links');
        links.forEach(function (l) {
          var a = document.createElement('a');
          a.className = 'partner-link';
          a.href = l.url.trim();
          a.target = '_blank';
          a.rel = 'noopener';
          a.textContent = (l.label || item.linkLabel || '활동 보러 가기') + ' ';
          a.insertAdjacentHTML('beforeend', ICONS.arrow);
          box.appendChild(a);
        });
        body.appendChild(box);
      } else if (url) {
        var link = make('span', 'partner-link');
        link.textContent = (item.linkLabel || '활동 보러 가기') + ' ';
        link.insertAdjacentHTML('beforeend', ICONS.arrow);
        body.appendChild(link);
      }
      card.appendChild(body);
      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  function renderFaq(items) {
    var list = $('#faq-list');
    if (!list || !items || !items.length) return;
    list.innerHTML = '';
    items.forEach(function (item, index) {
      var details = document.createElement('details');
      details.className = 'faq-item';
      if (index === 0) details.open = true;

      var summary = document.createElement('summary');
      summary.appendChild(make('span', 'faq-q', 'Q'));
      summary.appendChild(make('span', 'faq-text', item.q));
      var icon = make('span', 'faq-icon');
      icon.setAttribute('aria-hidden', 'true');
      summary.appendChild(icon);
      details.appendChild(summary);

      details.appendChild(make('div', 'faq-a', item.a));
      list.appendChild(details);
    });

    list.addEventListener('toggle', function (e) {
      var target = e.target;
      if (!target || target.tagName !== 'DETAILS' || !target.open) return;
      Array.prototype.forEach.call(list.querySelectorAll('details'), function (other) {
        if (other !== target) other.open = false;
      });
    }, true);
  }

  /* 계좌번호 복사: 클립보드 API가 막힌 환경에서는 선택 후 execCommand 로 대신합니다. */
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

  function bindAccountCopy(button, number) {
    if (!button || !number || button.getAttribute('data-bound') === '1') return;
    button.setAttribute('data-bound', '1');
    var labelEl = document.getElementById(button.getAttribute('data-label-id') || 'account-copy-label') || button;
    var label = labelEl.textContent;
    var timer = null;
    button.addEventListener('click', function () {
      copyText(number, function (ok) {
        labelEl.textContent = ok ? '계좌번호가 복사되었습니다' : '계좌번호를 선택해 주세요';
        button.classList.toggle('is-copied', !!ok);
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          labelEl.textContent = label;
          button.classList.remove('is-copied');
        }, 2400);
      });
    });
  }

  function renderSupport(support) {
    if (!support) return;
    var box = $('#account-box');
    var placeholder = $('#account-placeholder');
    var bankLabel = $('#account-bank');
    var holderLabel = $('#account-holder');
    var note = $('#account-note');
    var copyBtn = $('#account-copy');
    var bank = (support.bank || '').trim();
    var number = (support.accountNumber || '').trim();
    var holder = (support.accountHolder || '').trim();

    if (placeholder) {
      if (bank && number) {
        placeholder.textContent = number;
        placeholder.hidden = false;
        placeholder.classList.remove('account-placeholder');
        placeholder.classList.add('account-number');
        if (box) box.classList.remove('account-box--empty');
        if (bankLabel) {
          bankLabel.textContent = bank;
          bankLabel.hidden = false;
        }
        if (holderLabel) {
          holderLabel.textContent = holder ? '예금주 ' + holder : '';
          holderLabel.hidden = !holder;
        }
      } else {
        placeholder.textContent = support.placeholder || '[협회 후원 계좌 정보 입력 예정]';
        placeholder.hidden = false;
        placeholder.classList.remove('account-number');
        placeholder.classList.add('account-placeholder');
        if (box) box.classList.add('account-box--empty');
        if (bankLabel) bankLabel.hidden = true;
        if (holderLabel) holderLabel.hidden = true;
      }
    }
    if (note && support.note) note.textContent = support.note;
    if (copyBtn) {
      copyBtn.hidden = !(bank && number);
      bindAccountCopy(copyBtn, number);
    }
  }

  function buildContactItem(opts) {
    var node = document.createElement(opts.href ? 'a' : 'div');
    node.className = 'contact-item';
    if (opts.href) {
      node.href = opts.href;
      if (/^https?:/.test(opts.href)) {
        node.target = '_blank';
        node.rel = 'noopener';
      }
    }
    var icon = make('span', 'contact-icon');
    icon.innerHTML = opts.icon;
    node.appendChild(icon);

    var body = make('div', 'contact-body');
    body.appendChild(make('span', 'contact-label', opts.label));
    body.appendChild(make('span', 'contact-value' + (opts.address ? ' is-address' : ''), opts.value));
    if (opts.sub) body.appendChild(make('span', 'contact-sub', opts.sub));
    node.appendChild(body);
    return node;
  }

  function renderContact(contact) {
    var list = $('#contact-list');
    if (!contact) return;
    if (list) {
      list.innerHTML = '';
      list.appendChild(buildContactItem({
        icon: ICONS.phone, label: '전화', value: contact.phone,
        sub: '상담 · 연수 · 회원 문의', href: telHref(contact.phone)
      }));
      list.appendChild(buildContactItem({
        icon: ICONS.mail, label: '이메일', value: contact.email,
        sub: '참스승 표창 추천 · 강연 · 후원 · 협업 문의', href: 'mailto:' + contact.email
      }));
      if (contact.emailAlt) {
        list.appendChild(buildContactItem({
          icon: ICONS.mail, label: '이메일 (대표)', value: contact.emailAlt,
          sub: '회원 · 연수 문의', href: 'mailto:' + contact.emailAlt
        }));
      }
      list.appendChild(buildContactItem({
        icon: ICONS.pin, label: '주소', value: contact.address, address: true,
        sub: contact.postcode ? '(우편번호 ' + contact.postcode + ')' : '',
        href: 'https://map.naver.com/p/search/' + encodeURIComponent(contact.address)
      }));
      list.appendChild(buildContactItem({
        icon: ICONS.blog, label: '네이버 블로그', value: 'blog.naver.com/human_first_kr',
        sub: '협회의 소식과 칼럼', href: contact.blog
      }));
    }

    var address = $('#visit-address');
    if (address && contact.address) address.textContent = contact.address;
    var note = $('#visit-note');
    if (note && contact.note) note.textContent = contact.note;
    var map = $('#map-link');
    if (map && contact.address) {
      map.href = 'https://map.naver.com/p/search/' + encodeURIComponent(contact.address);
    }

    var footer = $('#footer-contact');
    if (footer) {
      footer.innerHTML = '';
      [['tel:' + String(contact.phone || '').replace(/[^0-9]/g, ''), contact.phone],
       ['mailto:' + contact.email, contact.email],
       ['mailto:' + (contact.emailAlt || ''), contact.emailAlt || ''],
       [contact.blog, '네이버 블로그']].forEach(function (pair) {
        if (!pair[1]) return;
        var a = document.createElement('a');
        a.href = pair[0];
        a.textContent = pair[1];
        if (/^https?:/.test(pair[0])) { a.target = '_blank'; a.rel = 'noopener'; }
        footer.appendChild(a);
      });
    }
  }

  function renderError() {
    var grid = $('#post-grid');
    if (grid) {
      grid.innerHTML = '';
      var p = make('p', 'load-error');
      p.innerHTML = '소식 목록을 불러오지 못했습니다. <a href="https://blog.naver.com/human_first_kr" target="_blank" rel="noopener">네이버 블로그</a>에서 확인해 주세요.';
      p.style.gridColumn = '1 / -1';
      p.style.padding = '22px 4px';
      p.style.fontSize = '.92rem';
      p.style.color = 'var(--muted)';
      grid.appendChild(p);
    }
  }

  /* ── 가입 코너 계좌번호 복사 ─────────────────────────── */
  var joinCopyBtn = $('#join-account-copy');
  if (joinCopyBtn) bindAccountCopy(joinCopyBtn, (joinCopyBtn.getAttribute('data-account') || '').trim());

  /* ── 신청 양식 복사 (회원 가입 및 참여 신청서) ───────── */
  var copyBtn = $('#apply-copy');
  if (copyBtn) {
    var copyLabel = copyBtn.textContent;
    var copyTimer = null;
    var copyDone = function (ok) {
      copyBtn.textContent = ok ? '복사되었습니다' : '양식을 선택해 복사해 주세요';
      copyBtn.classList.toggle('is-copied', !!ok);
      if (copyTimer) window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(function () {
        copyBtn.textContent = copyLabel;
        copyBtn.classList.remove('is-copied');
      }, 2200);
    };
    copyBtn.addEventListener('click', function () {
      var tpl = document.getElementById(copyBtn.getAttribute('data-copy-target') || 'apply-template');
      if (!tpl) return;
      var text = tpl.textContent || '';
      var fallback = function () {
        var range = document.createRange();
        range.selectNodeContents(tpl);
        var sel = window.getSelection();
        if (sel) { sel.removeAllRanges(); sel.addRange(range); }
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        copyDone(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { copyDone(true); }, fallback);
      } else {
        fallback();
      }
    });
  }

  /* ── background music (음량 조절 바 + 켜기/끄기) ──────── */
  /* 자동재생을 한 번 시도하고, 브라우저가 막으면 방문자의 첫 제스처에서 시작합니다.
     방문자가 직접 끈 뒤에는 (이 탭이 열려 있는 동안) 다시 저절로 재생하지 않습니다.
     음량은 기본 28% 이고, 슬라이더로 바꾸면 audio.volume 에 바로 반영해 이 탭 세션에 기억합니다. */
  var BGM_VOLUME = 0.28;
  var BGM_OFF_KEY = 'chaminjae.bgmOff';
  var BGM_VOLUME_KEY = 'chaminjae.bgmVolume';
  var bgm = $('#site-bgm');
  var bgmControl = $('#bgm-control');
  var bgmButton = $('#bgm-toggle');
  var bgmSlider = $('#bgm-volume');
  var bgmLabel = $('#bgm-label');
  var bgmIcon = bgmButton ? bgmButton.querySelector('.bgm-icon') : null;
  var bgmRoot = bgmControl || bgmButton;      /* 숨김은 바깥 컨트롤 전체에 겁니다 */
  var BGM_ICON_ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  var BGM_ICON_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"/><path d="m15.4 9.6 4.8 4.8M20.2 9.6l-4.8 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  var bgmStopped = false;      /* 방문자가 직접 껐음 (이 탭에서 자동재생 안 함) */
  var bgmMuted = false;        /* 슬라이더를 0으로 내려 잠시 멈춘 상태 (직접 끈 것과 구분) */
  var bgmArmed = false;
  var bgmLastVolume = BGM_VOLUME;
  var bgmGestureEvents = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'];

  function bgmRemember(off) {
    try {
      if (off) sessionStorage.setItem(BGM_OFF_KEY, '1');
      else sessionStorage.removeItem(BGM_OFF_KEY);
    } catch (e) { /* 사생활 보호 모드 등 저장소를 못 쓰면 무시 */ }
  }
  function bgmWasStopped() {
    try { return sessionStorage.getItem(BGM_OFF_KEY) === '1'; } catch (e) { return false; }
  }
  function bgmSavedVolume() {
    try {
      var raw = sessionStorage.getItem(BGM_VOLUME_KEY);
      if (raw === null) return null;
      var n = parseInt(raw, 10);
      if (isNaN(n)) return null;
      return Math.min(100, Math.max(0, n));
    } catch (e) { return null; }
  }
  function bgmRememberVolume(percent) {
    try { sessionStorage.setItem(BGM_VOLUME_KEY, String(percent)); } catch (e) { /* 무시 */ }
  }

  /* 슬라이더 값·실제 음량·채워진 트랙 표시를 한 곳에서 맞춥니다. */
  function bgmApplyVolume(percent) {
    var p = Math.min(100, Math.max(0, Math.round(percent)));
    if (bgmSlider && String(bgmSlider.value) !== String(p)) bgmSlider.value = String(p);
    if (bgmSlider) bgmSlider.style.setProperty('--fill', p + '%');
    if (bgm) { try { bgm.volume = p / 100; } catch (e) { /* 무시 */ } }
    if (p > 0) bgmLastVolume = p / 100;
  }

  function bgmIsPlaying() {
    return !!bgm && !bgm.paused && !bgm.ended;
  }

  /* 버튼 문구·아이콘·aria-pressed 를 실제 재생 상태와 항상 맞춥니다. */
  function bgmSync() {
    if (!bgmButton) return;
    var playing = bgmIsPlaying();
    bgmButton.classList.toggle('is-playing', playing);
    bgmButton.setAttribute('aria-pressed', playing ? 'true' : 'false');
    bgmButton.setAttribute('aria-label', playing ? '배경음악 끄기' : '배경음악 켜기');
    if (bgmLabel) bgmLabel.textContent = playing ? '음악 끄기' : '배경음악 켜기';
    if (bgmIcon) bgmIcon.innerHTML = playing ? BGM_ICON_ON : BGM_ICON_OFF;
  }

  function bgmDisarmGesture() {
    bgmGestureEvents.forEach(function (type) {
      window.removeEventListener(type, bgmOnGesture, true);
    });
    bgmArmed = false;
  }

  function bgmOnGesture(e) {
    /* 컨트롤(버튼·슬라이더) 안에서의 조작은 각자의 처리에 맡깁니다. */
    if (e && e.target && e.target.closest && e.target.closest('.bgm-control, .bgm-toggle')) return;
    bgmDisarmGesture();
    if (bgmStopped || bgmMuted || bgmIsPlaying()) return;
    bgmPlay();
  }

  /* 자동재생이 막힌 경우를 대비해 첫 클릭·터치·스크롤·키 입력을 한 번만 기다립니다. */
  function bgmArmGesture() {
    if (bgmArmed || bgmStopped || bgmMuted || !bgm) return;
    bgmArmed = true;
    bgmGestureEvents.forEach(function (type) {
      window.addEventListener(type, bgmOnGesture, { capture: true, passive: true, once: false });
    });
  }

  function bgmPlay() {
    if (!bgm) return;
    var attempt = bgm.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(function () { bgmArmGesture(); });
    }
  }

  /* 슬라이더: 0이면 멈추고(직접 끈 것과 구분), 0보다 크면 일시정지 상태일 때 이어서 재생합니다. */
  function bgmOnVolumeInput() {
    if (!bgmSlider) return;
    var p = parseInt(bgmSlider.value, 10);
    if (isNaN(p)) p = 0;
    bgmApplyVolume(p);
    bgmRememberVolume(p);
    if (p === 0) {
      bgmMuted = true;
      bgmDisarmGesture();
      if (bgm && bgmIsPlaying()) bgm.pause();
    } else {
      bgmMuted = false;
      if (bgm && bgm.paused && !bgmStopped) bgmPlay();
    }
    bgmSync();
  }

  if (bgm && bgmButton && bgmRoot) {
    var startPercent = bgmSavedVolume();
    if (startPercent === null) startPercent = Math.round(BGM_VOLUME * 100);
    bgmApplyVolume(startPercent);
    bgmStopped = bgmWasStopped();
    bgmMuted = startPercent === 0;
    /* 스크립트가 붙기 전에 이미 로드에 실패했다면(error) 조절 바를 띄우지 않습니다. */
    var bgmBroken = !!bgm.error;
    bgmRoot.hidden = bgmBroken;
    bgmSync();

    bgm.addEventListener('play', function () {
      bgmStopped = false;
      bgmRemember(false);
      bgmDisarmGesture();
      bgmSync();
    });
    bgm.addEventListener('playing', bgmSync);
    bgm.addEventListener('pause', bgmSync);
    bgm.addEventListener('ended', bgmSync);
    /* 오디오를 불러오지 못하면 조절 바까지 통째로 숨깁니다. */
    bgm.addEventListener('error', function () { bgmRoot.hidden = true; });
    document.addEventListener('visibilitychange', bgmSync);

    if (bgmSlider) bgmSlider.addEventListener('input', bgmOnVolumeInput);

    bgmButton.addEventListener('click', function () {
      if (bgmIsPlaying()) {
        bgmStopped = true;
        bgmRemember(true);
        bgmDisarmGesture();
        bgm.pause();
      } else {
        bgmStopped = false;
        bgmRemember(false);
        /* 0%로 맞춰 둔 채 켜면 무음이 되므로 마지막 음량(기본 28%)으로 되돌립니다. */
        if (bgm && bgm.volume <= 0) {
          var restored = Math.round(bgmLastVolume * 100) || Math.round(BGM_VOLUME * 100);
          bgmApplyVolume(restored);
          bgmRememberVolume(restored);
        }
        bgmMuted = false;
        bgmPlay();
      }
      bgmSync();
    });

    if (bgmBroken) {
      /* 오디오를 불러오지 못한 채로는 조절 바를 숨긴 채 둡니다. */
      bgmRoot.hidden = true;
    } else if (bgmStopped || bgmMuted) {
      bgmSync();
    } else {
      bgmPlay();        /* 페이지가 열릴 때 한 번 시도 */
      bgmArmGesture();  /* 막혔다면 첫 제스처에서 이어서 재생 */
    }
  }

  /* ── boot ─────────────────────────────────────────────── */
  var year = $('#footer-year');
  if (year) year.textContent = String(new Date().getFullYear());

  if (window.fetch && location.protocol !== 'file:') {
    fetch(DATA_URL, { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        renderGallery(data.gallery);
        renderPosts(data.posts);
        renderNotices(data.notices);
        renderPartners(data.partners);
        renderFaq(data.faq);
        renderSupport(data.support);
        renderContact(data.contact);
      })
      .catch(function (err) {
        console.warn('site-data.json을 불러오지 못했습니다.', err);
        renderError();
      });
  }
})();
