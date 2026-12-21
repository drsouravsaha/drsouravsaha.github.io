/* Dr Sourav Saha website: small enhancements. The site works fully without this file. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  var css = [
    '.to-top{position:fixed;right:18px;bottom:18px;z-index:60;width:46px;height:46px;border-radius:50%;border:0;background:#0B5F63;color:#fff;font-size:20px;line-height:46px;text-align:center;cursor:pointer;box-shadow:0 6px 18px rgba(22,24,29,.22);opacity:0;transform:translateY(10px);pointer-events:none;transition:opacity .25s,transform .25s}',
    '.to-top.show{opacity:1;transform:none;pointer-events:auto}',
    '.to-top:focus-visible,.copy-email:focus-visible,.pub-filter button:focus-visible,.pub-search:focus-visible{outline:2px solid #6FD0C8;outline-offset:2px}',
    '.copy-email{align-self:flex-start;margin:4px 0 0;vertical-align:middle;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid #3A3F49;background:transparent;color:#E6E8EC;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}',
    '.copy-email:hover{border-color:#6FD0C8;color:#6FD0C8}',
    '.pub-tools{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;margin:0 0 18px}',
    '.pub-filter{display:flex;flex-wrap:wrap;gap:8px}',
    '.pub-filter button{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid #DDDBD3;background:#fff;color:#16181D;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}',
    '.pub-filter button[aria-pressed="true"]{background:#0B5F63;border-color:#0B5F63;color:#fff}',
    '.pub-search{flex:1 1 260px;min-height:42px;padding:0 14px;border-radius:10px;border:1px solid #DDDBD3;background:#fff;font:16px Inter,system-ui,sans-serif;color:#16181D}',
    '.pub-count{flex-basis:100%;font-size:14px;color:#4A4F5A}',
    '.pub-empty{padding:22px 0;color:#4A4F5A;border-top:1px solid #DDDBD3}',
    '.reveal{opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .6s ease}',
    '.reveal.in{opacity:1;transform:none}',
    '@media print{.to-top,.copy-email,.pub-tools{display:none!important}.reveal{opacity:1!important;transform:none!important}}'
  ].join('\n');
  var st = doc.createElement('style'); st.textContent = css; doc.head.appendChild(st);

  /* 1. Menu: close after choosing a page, or with the Escape key */
  var toggle = doc.querySelector('.nav-toggle');
  if (toggle) {
    doc.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { toggle.checked = false; });
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && toggle.checked) toggle.checked = false; });
  }

  /* 2. Back-to-top button on long pages */
  if (doc.body.scrollHeight > window.innerHeight * 2.5) {
    var top = doc.createElement('button');
    top.className = 'to-top'; top.type = 'button'; top.setAttribute('aria-label', 'Back to top'); top.textContent = '↑';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
    doc.body.appendChild(top);
    var onScroll = function () { top.classList.toggle('show', window.scrollY > 900); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* 3. Copy-email button beside the protected address in the footer */
  var mail = doc.querySelector('footer a[href^="mailto:"]');
  if (mail && navigator.clipboard) {
    var address = mail.getAttribute('href').replace('mailto:', '').split('?')[0];
    var btn = doc.createElement('button');
    btn.type = 'button'; btn.className = 'copy-email'; btn.textContent = 'Copy email';
    btn.setAttribute('aria-live', 'polite');
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(address).then(function () {
        btn.textContent = 'Copied ✓';
        setTimeout(function () { btn.textContent = 'Copy email'; }, 2000);
      });
    });
    mail.insertAdjacentElement('afterend', btn);
  }

  /* 4. Publications: filter by type and search */
  var list = null;
  doc.querySelectorAll('main ol').forEach(function (ol) {
    if (!list && ol.querySelector('a[href*="doi.org"]')) list = ol;
  });
  var norm = function (x) { return x.toLowerCase().replace(/[\u2010-\u2015\-]+/g, ' ').replace(/\s+/g, ' '); };
  if (list) {
    var items = Array.prototype.slice.call(list.children);
    var year = '';
    items.forEach(function (li) {
      var y = li.firstElementChild;
      if (y && y.textContent.trim()) year = y.textContent.trim();
      li.dataset.year = year;
      var badge = li.querySelector('span[style*="uppercase"]');
      li.dataset.type = badge ? badge.textContent.trim().toLowerCase() : '';
      li.dataset.text = norm(li.textContent);
      li.dataset.disp = li.style.display || '';
    });
    var count = function (t) { return items.filter(function (li) { return !t || li.dataset.type === t; }).length; };
    var tools = doc.createElement('div'); tools.className = 'pub-tools';
    tools.innerHTML =
      '<div class="pub-filter" role="group" aria-label="Filter publications by type">' +
      '<button type="button" data-t="" aria-pressed="true">All (' + items.length + ')</button>' +
      '<button type="button" data-t="journal" aria-pressed="false">Journals (' + count('journal') + ')</button>' +
      '<button type="button" data-t="conference" aria-pressed="false">Conferences (' + count('conference') + ')</button></div>' +
      '<input class="pub-search" type="search" placeholder="Search titles, authors or venues" aria-label="Search publications">' +
      '<div class="pub-count" aria-live="polite"></div>';
    list.parentNode.insertBefore(tools, list);
    var empty = doc.createElement('div'); empty.className = 'pub-empty'; empty.hidden = true;
    empty.textContent = 'No publications match your search.';
    list.parentNode.insertBefore(empty, list.nextSibling);
    var type = '', input = tools.querySelector('.pub-search'), out = tools.querySelector('.pub-count');
    var apply = function () {
      var q = norm(input.value).trim(), shown = 0, lastYear = null;
      items.forEach(function (li) {
        var ok = (!type || li.dataset.type === type) && (!q || li.dataset.text.indexOf(q) !== -1);
        li.style.display = ok ? li.dataset.disp : 'none';
        if (ok) {
          shown++;
          li.firstElementChild.textContent = li.dataset.year !== lastYear ? li.dataset.year : '';
          lastYear = li.dataset.year;
        }
      });
      out.textContent = shown === items.length ? '' : 'Showing ' + shown + ' of ' + items.length + ' publications';
      empty.hidden = shown !== 0;
    };
    tools.querySelectorAll('.pub-filter button').forEach(function (b) {
      b.addEventListener('click', function () {
        type = b.dataset.t;
        tools.querySelectorAll('.pub-filter button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        apply();
      });
    });
    input.addEventListener('input', apply);
  }

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  /* 5. Gentle fade-in of sections as they scroll into view */
  var sections = Array.prototype.slice.call(doc.querySelectorAll('main > section, main > div > section'));
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  sections.forEach(function (s) {
    if (s.getBoundingClientRect().top > window.innerHeight) { s.classList.add('reveal'); io.observe(s); }
  });

  /* 6. Figures count up once when they come into view */
  var numRe = /^([£€]?)(\d{1,3}(?:,\d{3})*|\d+)(\.\d+)?([MK]?\+?)$/;
  var figures = Array.prototype.slice.call(doc.querySelectorAll('main div, main strong')).filter(function (el) {
    if (el.children.length) return false;
    var fs = parseFloat(getComputedStyle(el).fontSize);
    var t = el.textContent.trim();
    return fs >= 20 && numRe.test(t) && t.charAt(0) !== '0' && parseFloat(t.replace(/[^\d.]/g, '')) >= 10;
  });
  var co = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      co.unobserve(en.target);
      var el = en.target, txt = el.textContent.trim(), m = txt.match(numRe);
      var target = parseFloat((m[2] + (m[3] || '')).replace(/,/g, '')), dec = m[3] ? m[3].length - 1 : 0, comma = m[2].indexOf(',') !== -1;
      var t0 = null, dur = 900;
      var fmt = function (v) {
        var s = v.toFixed(dec);
        if (comma) s = Number(s).toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });
        return m[1] + s + m[4];
      };
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = p < 1 ? fmt(target * e) : txt;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  figures.forEach(function (f) { co.observe(f); });
})();
