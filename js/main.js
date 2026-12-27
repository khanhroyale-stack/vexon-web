/* VEXON site script: language (vi / en / zh), leadership cards + drawer, fastener filter,
   quote form (Web3Forms, else mailto + WhatsApp/Zalo), mobile menu, header shadow, back-to-top. */
(function () {
  'use strict';
  const LANGS = ['vi', 'en', 'zh'];
  const KEY = 'vexon-lang';
  const HTML_LANG = { vi: 'vi', en: 'en', zh: 'zh-Hant' };
  const META = {
    vi: 'VEXON – Chuỗi cung ứng, đóng gói & giao nhận cho ngành Fastener',
    en: 'VEXON – Supply chain, packaging & freight for the fastener industry',
    zh: 'VEXON – 扣件產業供應鏈、包裝與貨運物流'
  };
  const MAIL = 'vexoncompany68@gmail.com';
  /* Web3Forms access key (https://web3forms.com). Requests are emailed to the address the key was created for.
     While empty, the form opens the visitor's email app instead. */
  const FORM_KEY = 'ce022dc4-b933-448e-9bba-d60b7aecd9be';
  const WA = 'https://wa.me/qr/5HLLGOSC5FNHI1';

  /* Each language has its own page: / (vi), /en, /zh. The page's <html lang> says which one this is. */
  const URLS = { vi: '/', en: '/en', zh: '/zh' };
  const lang = LANGS.find(l => HTML_LANG[l] === document.documentElement.lang) || 'vi';
  if (lang === 'vi') {
    // old links (/?lang=en) and visitors who chose a language before go to that language's page
    let want = null;
    try {
      const q = new URLSearchParams(location.search).get('lang');
      want = LANGS.includes(q) ? q : localStorage.getItem(KEY);
    } catch (e) { /* private mode */ }
    if (want === 'en' || want === 'zh') { location.replace(URLS[want] + location.hash); return; }
  }

  const pick = o => (o && typeof o === 'object') ? (o[lang] || o.vi || '') : (o || '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = (vi, en, zh) => ({ vi, en, zh });

  /* ---------- language ---------- */
  function applyLang() {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = META[lang];
    document.querySelectorAll('[data-en]').forEach(el => {
      if (el.dataset.vi === undefined) el.dataset.vi = el.innerHTML;
      const v = lang === 'vi' ? el.dataset.vi : (el.dataset[lang] || el.dataset.vi);
      if (el.innerHTML !== v) el.innerHTML = v;
    });
    document.querySelectorAll('[data-ph-en]').forEach(el => {
      if (el.dataset.phVi === undefined) el.dataset.phVi = el.placeholder;
      el.placeholder = lang === 'vi' ? el.dataset.phVi : (el.dataset['ph' + lang[0].toUpperCase() + lang.slice(1)] || el.dataset.phVi);
    });
    renderLeaders();
    const open = document.getElementById('drawer');
    if (open && !open.hidden && open.dataset.id) fillDrawer(open.dataset.id);
  }
  // language switcher: remember the choice and keep the section the visitor is reading
  document.querySelectorAll('.lang a').forEach(a => a.addEventListener('click', () => {
    try { localStorage.setItem(KEY, a.dataset.lang); } catch (e) {}
    const h = location.hash;
    if (h && !(window.VX_TEAM || []).some(p => '#' + p.id === h)) a.href = URLS[a.dataset.lang] + h;
  }));

  /* ---------- leadership ---------- */
  const L = {
    more: T('Xem hồ sơ', 'View profile', '查看簡歷'),
    motto: T('Phương châm', 'Guiding principle', '座右銘'),
    contact: T('Liên hệ hợp tác', 'Contact for partnership', '洽談合作')
  };
  function renderLeaders() {
    const box = document.getElementById('leaders');
    if (!box || !window.VX_TEAM) return;
    box.innerHTML = window.VX_TEAM.map(p => `
      <article class="leader">
        <button type="button" class="leader__photo" data-person="${p.id}" aria-label="${esc(pick(L.more))}: ${esc(pick(p.name))}">
          <img src="/img/team/${p.id}.jpg?v=1" alt="${esc(pick(p.name))}" loading="lazy">
          <span class="leader__tag">${esc(pick(p.tag))}</span>
        </button>
        <div class="leader__body">
          <p class="leader__area">${esc(pick(p.area))}</p>
          <h3>${esc(pick(p.name))}</h3>
          <p class="leader__title">${esc(pick(p.title))}</p>
          <p class="leader__short">${esc(pick(p.short))}</p>
          <button type="button" class="leader__more" data-person="${p.id}">${esc(pick(L.more))}<svg><use href="#i-arrow"/></svg></button>
        </div>
      </article>`).join('');
  }
  function fillDrawer(id) {
    const p = (window.VX_TEAM || []).find(x => x.id === id);
    if (!p) return;
    document.getElementById('drawer-body').innerHTML = `
      <div class="dr-head">
        <img src="/img/team/${p.id}.jpg?v=1" alt="${esc(pick(p.name))}">
        <div>
          <p class="leader__area">${esc(pick(p.area))}</p>
          <h3 id="dr-name">${esc(pick(p.name))}</h3>
          <p class="leader__title">${esc(pick(p.title))}</p>
        </div>
      </div>
      ${pick(p.bio).map(t => `<p>${esc(t)}</p>`).join('')}
      <h4>${esc(pick(L.motto))}</h4>
      <blockquote>${esc(pick(p.motto))}</blockquote>
      <a href="#contact" class="btn btn--blue" data-close>${esc(pick(L.contact))}<svg><use href="#i-arrow"/></svg></a>`;
  }
  const drawer = document.getElementById('drawer');
  let lastFocus = null;
  function openDrawer(id, push) {
    drawer.dataset.id = id;
    fillDrawer(id);
    lastFocus = document.activeElement;
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add('is-open'));
    document.body.classList.add('no-scroll');
    drawer.querySelector('.drawer__x').focus();
    if (push !== false) history.replaceState(null, '', '#' + id);
  }
  function closeDrawer() {
    drawer.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { drawer.hidden = true; }, 250);
    if (location.hash.slice(1) === drawer.dataset.id) history.replaceState(null, '', '#leadership');
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-person]');
    if (b) { openDrawer(b.dataset.person); return; }
    if (e.target.closest('[data-close]') && !drawer.hidden) closeDrawer();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) closeDrawer(); });

  /* ---------- fastener filter ---------- */
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f;
    document.querySelectorAll('.fxc').forEach(c => { c.hidden = f !== 'all' && c.dataset.cat !== f; });
  }));

  /* ---------- quote form (Web3Forms, else mailto + WhatsApp/Zalo) ---------- */
  const form = document.getElementById('quote-form');
  const M = {
    need: T('Vui lòng điền Họ tên, Tên doanh nghiệp và Email hợp lệ.', 'Please fill in your name, company and a valid email.', '請填寫姓名、公司名稱與有效的電子郵件。'),
    subj: T('Yêu cầu báo giá VEXON', 'VEXON quote request', 'VEXON 報價需求')
  };
  if (form) {
    const btn = form.querySelector('button[type=submit]');
    const showDone = how => {
      form.querySelectorAll('[data-done]').forEach(el => { el.hidden = el.dataset.done !== how; });
      document.getElementById('done-wa').href = WA;
      form.classList.add('is-done');
      form.querySelector('.form__done').hidden = false;
    };
    const send = async (d, svc) => {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY, subject: pick(M.subj) + ' – ' + d.company, from_name: 'vexon.vn',
          name: d.name, company: d.company, email: d.email, phone: d.phone || '-', service: svc, message: d.message || '-'
        })
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || r.status);
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      if (d.website2) return; // bot
      const err = form.querySelector('.form__err');
      const okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '');
      if (!d.name || !d.company || !okMail) { err.textContent = pick(M.need); err.hidden = false; return; }
      err.hidden = true;
      const sel = form.querySelector('select[name=service]');
      const svc = sel.options[sel.selectedIndex].text;
      const body = [
        'Họ tên / Name: ' + d.name,
        'Doanh nghiệp / Company: ' + d.company,
        'Email: ' + d.email,
        'Điện thoại / Phone: ' + (d.phone || '-'),
        'Dịch vụ / Service: ' + svc,
        '',
        d.message || ''
      ].join('\n');
      try { navigator.clipboard && navigator.clipboard.writeText(body); } catch (x) {}
      if (FORM_KEY) {
        btn.disabled = true;
        try { await send(d, svc); showDone('sent'); return; }
        catch (x) { console.error('Web3Forms:', x); } // fall through to the email app
        finally { btn.disabled = false; }
      }
      location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(pick(M.subj) + ' – ' + d.company) + '&body=' + encodeURIComponent(body);
      showDone('mail');
    });
    document.getElementById('done-again').addEventListener('click', () => {
      form.reset();
      form.classList.remove('is-done');
      form.querySelector('.form__done').hidden = true;
    });
  }

  /* ---------- menu, header, back-to-top ---------- */
  const burger = document.querySelector('.burger');
  const header = document.querySelector('.header');
  burger.addEventListener('click', () => {
    const on = header.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', on);
  });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
    header.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
  }));
  const totop = document.querySelector('.totop');
  const navLinks = [...document.querySelectorAll('.nav a')];
  const secs = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-stuck', y > 40);
    totop.classList.toggle('is-on', y > 700);
    let cur = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = '#' + s.id; });
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === cur));
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.head, .stat, .sol, .fxc, .g, .road li, .value, .esg, .contact > *').forEach(el => { el.classList.add('rv'); io.observe(el); });
  }

  applyLang();
  onScroll();
  const h = location.hash.slice(1);
  if (h && (window.VX_TEAM || []).some(p => p.id === h)) openDrawer(h, false);
})();
