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
    '.pub-tools{display:flex;flex-wrap:wrap;gap:14px 20px;align-items:center;justify-content:space-between;margin:0 0 22px;padding:12px;border:1px solid #DDDBD3;border-radius:16px;background:#F6F5F1}',
    '.pub-filter{display:flex;flex-wrap:wrap;gap:6px;padding:4px;border-radius:999px;background:#ECEAE3}',
    '.pub-filter button{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:999px;border:0;background:transparent;color:#2C3038;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;transition:background-color .18s ease,color .18s ease,box-shadow .18s ease}',
    '.pub-filter button:hover{background:#FFFFFF;color:#0B5F63}',
    '.pub-filter button .n{min-width:24px;height:22px;padding:0 7px;border-radius:999px;background:#FFFFFF;color:#0B5F63;font:600 12.5px/22px "IBM Plex Mono",monospace;text-align:center;transition:inherit}',
    '.pub-filter button:hover .n{background:#E4F2ED}',
    '.pub-filter button[aria-pressed="true"]{background:#0B5F63;color:#fff;box-shadow:0 4px 12px rgba(11,95,99,.25)}',
    '.pub-filter button[aria-pressed="true"] .n{background:rgba(255,255,255,.2);color:#fff}',
    '.pub-searchbox{position:relative;flex:1 1 300px;max-width:480px;display:flex;align-items:center}',
    '.pub-searchbox svg{position:absolute;left:16px;width:18px;height:18px;stroke:#0B5F63;pointer-events:none}',
    '.pub-search{width:100%;min-height:48px;padding:0 18px 0 46px;border-radius:999px;border:1px solid #CFCDC4;background:#fff;font:16px Inter,system-ui,sans-serif;color:#16181D;transition:border-color .18s ease,box-shadow .18s ease}',
    '.pub-search::placeholder{color:#7A808A}',
    '.pub-search:hover{border-color:#0B5F63}',
    '.pub-tools .pub-search:focus{outline:none;border-color:#0B5F63;box-shadow:0 0 0 4px rgba(11,95,99,.16)}',
    '@media (max-width:640px){.pub-tools{padding:10px}.pub-filter{width:100%;flex-wrap:nowrap;gap:4px}.pub-filter button{flex:1 1 auto;min-width:0;justify-content:center;gap:6px;padding:0 8px;font-size:14px}.pub-filter button .n{min-width:20px;padding:0 5px;font-size:11.5px}.pub-searchbox{max-width:none}}',
    '@media (max-width:400px){.pub-filter button{gap:4px;padding:0 4px;font-size:13.5px}.pub-filter button .n{min-width:18px;padding:0 4px;font-size:11px}}',
    '@media (max-width:374px){.pub-filter button{font-size:13px}.pub-filter button .n{display:none}}',
    '.pub-count{flex-basis:100%;font-size:14px;color:#4A4F5A}',
    '.pub-empty{padding:22px 0;color:#4A4F5A;border-top:1px solid #DDDBD3}',
    '.reveal{opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .6s ease}',
    '.reveal.in{opacity:1;transform:none}',
    '@media print{.to-top,.copy-email,.pub-tools{display:none!important}.reveal{opacity:1!important;transform:none!important}}'
  ].join('\n');
  var st = doc.createElement('style'); st.textContent = css; doc.head.appendChild(st);

  var LANG = (document.documentElement.lang || 'en').slice(0, 2);
  var TX = {
    hi: { top: 'ऊपर जाएँ', copy: 'ईमेल कॉपी करें', copied: 'कॉपी हो गया ✓' },
    bn: { top: 'উপরে যান', copy: 'ইমেল কপি করুন', copied: 'কপি হয়েছে ✓' },
    ja: { top: 'ページの先頭へ', copy: 'メールアドレスをコピー', copied: 'コピーしました ✓' }
  }[LANG] || { top: 'Back to top', copy: 'Copy email', copied: 'Copied ✓' };
  /* 0. Touch screens: give small standalone links a 44px tap area without changing how they look */
  function tapAreas() {
    if (!window.matchMedia || !matchMedia('(pointer: coarse)').matches) return;
    Array.prototype.forEach.call(doc.querySelectorAll('a[href], button'), function (el) {
      if (el.dataset.tap) return;
      if (el.closest('#saha-research, #saha-teaching')) return;
      var cs = getComputedStyle(el);
      if (cs.display === 'inline' && el.closest('p, li, dd, td')) return;
      if (cs.display === 'none' || cs.position === 'absolute' || cs.position === 'fixed') return;
      var bg = cs.backgroundColor, bordered = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0;
      if ((bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') || bordered) return;
      var h = el.getBoundingClientRect().height;
      if (!h || h >= 40) return;
      var d = Math.ceil((44 - h) / 2);
      el.style.paddingTop = (parseFloat(cs.paddingTop) + d) + 'px';
      el.style.paddingBottom = (parseFloat(cs.paddingBottom) + d) + 'px';
      el.style.marginTop = (parseFloat(cs.marginTop) - d) + 'px';
      el.style.marginBottom = (parseFloat(cs.marginBottom) - d) + 'px';
      el.dataset.tap = '1';
    });
  }
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(tapAreas); else window.addEventListener('load', tapAreas);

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
    top.className = 'to-top'; top.type = 'button'; top.setAttribute('aria-label', TX.top); top.textContent = '↑';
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
    btn.type = 'button'; btn.className = 'copy-email'; btn.textContent = TX.copy;
    btn.setAttribute('aria-live', 'polite');
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(address).then(function () {
        btn.textContent = TX.copied;
        setTimeout(function () { btn.textContent = TX.copy; }, 2000);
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
      '<button type="button" data-t="" aria-pressed="true">All <span class="n">' + items.length + '</span></button>' +
      '<button type="button" data-t="journal" aria-pressed="false">Journals <span class="n">' + count('journal') + '</span></button>' +
      '<button type="button" data-t="conference" aria-pressed="false">Conferences <span class="n">' + count('conference') + '</span></button></div>' +
      '<label class="pub-searchbox"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>' +
      '<input class="pub-search" type="search" placeholder="Search titles, authors or venues" aria-label="Search publications"></label>' +
      '<div class="pub-count" aria-live="polite"></div>';
    list.parentNode.insertBefore(tools, list);
    var empty = doc.createElement('div'); empty.className = 'pub-empty'; empty.hidden = true;
    empty.textContent = 'No publications match your search.';
    list.parentNode.insertBefore(empty, list.nextSibling);
    var type = '', input = tools.querySelector('.pub-search'), out = tools.querySelector('.pub-count');
    if (window.matchMedia && matchMedia('(max-width: 420px)').matches) input.placeholder = 'Search publications';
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

  /* 4b. Teaching labs: play Wi-Fi security, then Network security, then Cryptography, in turn */
  var labs = doc.getElementById('sst-labs');
  if (labs && !reduceMotion && 'IntersectionObserver' in window) {
    var order = ['sst-pick1', 'sst-pick0', 'sst-pick2'].map(function (id) { return doc.getElementById(id); }).filter(Boolean);
    var still = doc.getElementById('sst-still');
    var CYCLE = 18000, timer = null, startedAt = 0, left = CYCLE, user = false, seen = false;
    var current = function () { for (var i = 0; i < order.length; i++) if (order[i].checked) return i; return 0; };
    var restart = function (r) {
      var v = doc.getElementById(r.getAttribute('aria-controls')); if (!v) return;
      var first = v.querySelector('.row input[type="radio"]'); if (first) first.checked = true;
      var l = v.querySelector('.lesson');
      if (l) { l.style.animationName = 'none'; void l.offsetWidth; l.style.animationName = ''; }
      left = CYCLE;
    };
    var halt = function () { if (timer) { clearTimeout(timer); timer = null; left = Math.max(0, left - (Date.now() - startedAt)); } };
    var run = function () {
      if (timer || user || !seen || (still && still.checked)) return;
      startedAt = Date.now();
      timer = setTimeout(function () {
        timer = null;
        var next = order[(current() + 1) % order.length];
        next.checked = true; restart(next); run();
      }, left);
    };
    new IntersectionObserver(function (es) {
      var on = es[0].isIntersecting;
      if (on && !seen) { seen = true; restart(order[current()]); run(); }
      else if (!on && seen) { halt(); seen = false; }
    }, { rootMargin: '-20% 0px -20% 0px' }).observe(labs.querySelector('.lessons') || labs);
    labs.addEventListener('change', function (e) {
      if (e.target === still) { if (still.checked) halt(); else run(); return; }
      user = true; halt();
    });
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

/* Animated cyber network: drifting nodes plus a rotating 3D globe of connected points */
(function(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var N=110,G=[],E=[],ga=2.399963;
 for(var i=0;i<N;i++){var y=1-2*(i+.5)/N,rr=Math.sqrt(1-y*y),t=ga*i;G.push([Math.cos(t)*rr,y,Math.sin(t)*rr,i%9===0])}
 for(var a=0;a<N;a++)for(var b=a+1;b<N;b++){var dx=G[a][0]-G[b][0],dy=G[a][1]-G[b][1],dz=G[a][2]-G[b][2];if(dx*dx+dy*dy+dz*dz<0.11)E.push([a,b])}
 document.querySelectorAll('.net-band>canvas.net').forEach(function(c){
  var x=c.getContext('2d'),P=[],W,H,r=window.devicePixelRatio||1,on=true,ang=Math.random()*6,d=c.dataset;
  var gcx,gcy,gR,gA;
  function union(sel){var R=null,band=c.parentNode;if(!sel)return null;band.querySelectorAll(sel).forEach(function(el){var rg=document.createRange();rg.selectNodeContents(el);var q=rg.getBoundingClientRect();if(!q.width)q=el.getBoundingClientRect();if(!q.width)return;
    R=R?{l:Math.min(R.l,q.left),t:Math.min(R.t,q.top),r:Math.max(R.r,q.right),b:Math.max(R.b,q.bottom)}:{l:q.left,t:q.top,r:q.right,b:q.bottom}});return R}
  function corner(){gcx=W-(+d.mx||40);gcy=+d.my||70;gR=+d.mr||105;gA=+d.ma||.45}
  function size(){W=c.offsetWidth;H=c.offsetHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);
   var B=c.getBoundingClientRect(),max=+d.gmax||200,ga0=parseFloat(d.ga)||.9;
   if(W<640){corner();return}
   if(d.avoid){var A=union(d.avoid);if(!A){corner();return}
     var x0=A.r-B.left+28,fw=W-16-x0,R=Math.min(max,H*(parseFloat(d.gr)||.42),fw/2.6);
     if(R<70){corner();return}gR=R;gcx=x0+fw/2;gcy=H*(parseFloat(d.gy)||.5);gA=ga0;return}
   if(d.gap){var g=d.gap.split('|'),L=union(g[0]),Rr=union(g[1]),Bl=union(g[2]);if(!L||!Rr){corner();return}
     var gx0=L.r-B.left+24,gx1=Rr.l-B.left-24,gy0=12,gy1=(Bl?Bl.t-B.top:H)-12,R2=Math.min(max,(gx1-gx0)/2.6,(gy1-gy0)/2.2);
     if(R2<55){corner();return}gR=R2;gcx=(gx0+gx1)/2;gcy=(gy0+gy1)/2;gA=ga0;return}
   if(W<1240){corner();return}
   gcx=d.gx?(d.gx.slice(-2)==='px'?W-parseFloat(d.gx):W*parseFloat(d.gx)):W*.78;gcy=H*(parseFloat(d.gy)||.5);
   gR=Math.min(H*(parseFloat(d.gr)||.42),W*.22,max);gA=ga0}
  size();addEventListener('resize',size);addEventListener('load',size);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);
  var n=Math.round(Math.min(60,Math.max(16,W*H/8000)));
  for(var k=0;k<n;k++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5});
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){var was=on;on=e[0].isIntersecting;if(on&&!was)requestAnimationFrame(draw)}).observe(c);
  function draw(){if(!on)return;x.clearRect(0,0,W,H);
   /* drifting network */
   for(var a=0;a<P.length;a++){var p=P[a];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    for(var b=a+1;b<P.length;b++){var q=P[b],dx=p.x-q.x,dy=p.y-q.y,dd=dx*dx+dy*dy;if(dd<14000){x.strokeStyle='rgba(120,220,210,'+(0.38*(1-dd/14000))+')';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
    x.fillStyle='rgba(170,240,230,.8)';x.beginPath();x.arc(p.x,p.y,1.7,0,6.283);x.fill()}
   /* rotating globe */
   ang+=0.0045;var ca=Math.cos(ang),sa=Math.sin(ang),tl=0.38,ct=Math.cos(tl),st=Math.sin(tl),S=[];
   for(var i=0;i<N;i++){var g=G[i],X=g[0]*ca+g[2]*sa,Z=-g[0]*sa+g[2]*ca,Y=g[1]*ct-Z*st;Z=g[1]*st+Z*ct;
    var f=2.6/(2.6-Z);S.push([gcx+X*gR*f,gcy+Y*gR*f,Z,g[3]])}
   x.lineWidth=1;
   for(var e=0;e<E.length;e++){var A=S[E[e][0]],B=S[E[e][1]],z=(A[2]+B[2])/2,al=(0.12+0.5*(z+1)/2)*gA;
    x.strokeStyle='rgba(140,230,220,'+al+')';x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke()}
   for(var i=0;i<N;i++){var s=S[i],dep=(s[2]+1)/2,rad=0.8+1.9*dep;
    x.fillStyle=s[3]?'rgba(218,120,222,'+(0.35+0.65*dep)*gA+')':'rgba(190,245,238,'+(0.25+0.75*dep)*gA+')';
    x.beginPath();x.arc(s[0],s[1],s[3]?rad+1:rad,0,6.283);x.fill()}
   /* soft orbit ring */
   x.strokeStyle='rgba(166,38,170,'+0.35*gA+')';x.lineWidth=1.2;x.beginPath();x.ellipse(gcx,gcy,gR*1.22,gR*0.34,-0.32,0,6.283);x.stroke();
   var oa=ang*2.2;x.fillStyle='rgba(230,150,232,'+0.9*gA+')';x.beginPath();
   var ox=Math.cos(oa)*gR*1.22,oy=Math.sin(oa)*gR*0.34,rc=Math.cos(-0.32),rs=Math.sin(-0.32);x.arc(gcx+ox*rc-oy*rs,gcy+ox*rs+oy*rc,3.2,0,6.283);x.fill();
   requestAnimationFrame(draw)}
  requestAnimationFrame(draw);
 });
})();

/* Research page: illustrated examples (step-through animations) */
(() => {
  const root = document.getElementById('saha-research');
  if (!root) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const ramp = (value, start, duration) => Math.max(0, Math.min(1, (value-start)/duration));

  function initialise(section) {
    const find = selector => section.querySelector(selector);
    const layout = find('.a2a-layout');
    const panels = [...section.querySelectorAll('.explanation')];
    const steps = [...section.querySelectorAll('.steps button')];
    const modes = [...section.querySelectorAll('.methods button')];
    const auto = find('.auto-option input');
    const live = find('.step-status');
    const keys = panels.map(p => p.id.replace('ssr-case-', ''));
    const durations = {ask:7,compare:9,noise:10,estimate:9,future:11,protect:11,verify:11,imposter:9,replay:9,tamper:9,access:10,safe:9};
    let index = 0, visible = false, frame = null, start = 0, elapsed = 0;
    const key = () => keys[index];
    const fade = (selector, value) => { find(selector).style.opacity = value; };
    function travel(path, letter, fraction) {
      const route = find(path);
      const point = route.getPointAtLength(route.getTotalLength() * fraction);
      find(letter).setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ')');
    }
    function draw(t, still = false) {
      steps[index].style.setProperty('--elapsed',t);
      const x = still ? .5 : .14 + .72 * (1-Math.cos(Math.PI*ramp(t,.02,.61)))/2;
      if (still) t=1;
      switch (key()) {
        case 'ask': travel('#ssr-outbound','#ssr-query-letter',x); break;
        case 'compare': fade('#ssr-difference',ramp(t,.24,.1)); break;
        case 'noise':
          fade('#ssr-sampled-noise',ramp(t,.16,.1));
          fade('#ssr-private-estimate',ramp(t,.39,.1));
          break;
        case 'estimate':
          travel('#ssr-inbound','#ssr-result-letter',still ? .78 : x);
          travel('#ssr-copy-route','#ssr-copied-letter',ramp(t,.33,.28));
          fade('#ssr-copied-letter',ramp(t,.31,.055));
          fade('#ssr-recorded',ramp(t,.56,.1));
          break;
        case 'future': {
          const exposed = ramp(t,.36,.12);
          find('#ssr-future-orbit').setAttribute('transform','rotate('+(still ? 0 : t*180)+')');
          fade('#ssr-stored-message',1-exposed);
          fade('#ssr-possible-exposure',exposed);
          break;
        }
        case 'protect':
          travel('#ssr-protected-route','#ssr-protected-letter',x);
          fade('#ssr-received',ramp(t,.53,.11));
          break;
        case 'verify':
          travel('#ssr-proof-a','#ssr-signed-a',x);
          travel('#ssr-proof-b','#ssr-signed-b',x);
          find('#ssr-verified-tick').style.strokeDashoffset = 1-ramp(t,.31,.14);
          fade('#ssr-both-checked',ramp(t,.48,.08));
          break;
        case 'imposter':
        case 'replay':
        case 'tamper':
          travel('#ssr-c-route','#ssr-c-message',.83*ramp(t,.04,.34));
          fade('#ssr-blocked',ramp(t,.35,.08));
          fade('.'+key()+' .verdict',ramp(t,.41,.1));
          break;
        case 'access': fade('#ssr-denied',ramp(t,.22,.09)); break;
        case 'safe': travel('#ssr-status-route','#ssr-status-letter',x); break;
      }
    }
    function select(n, announce = false) {
      index = n;
      elapsed = 0;
      start = performance.now();
      layout.dataset.stage = key();
      panels.forEach((panel,i) => {
        steps[i].setAttribute('aria-pressed', String(i===index));
        panel.setAttribute('aria-hidden', String(i!==index));
      });
      draw(0,!auto.checked || motion.matches);
      if (announce) live.textContent = panels[index].innerText;
    }
    function switchMode(mode, announce = false) {
      section.dataset.era = mode;
      modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
      const scheme = mode==='classical' ? 'Ed25519' : 'ML-DSA';
      section.querySelectorAll('.signature-label, .scheme-name').forEach(label=>label.textContent=scheme);
      if (announce) live.textContent = find('.comparison .'+mode).textContent;
    }
    function tick(now) {
      const fraction = Math.max(0,now-start)/(1000*durations[key()]);
      if (fraction>=1) {
        const next = (index+1)%steps.length;
        if (next===0 && modes.length) {
          switchMode(section.dataset.era==='classical' ? 'quantum' : 'classical');
        }
        select(next);
      } else draw(fraction,motion.matches);
      frame = requestAnimationFrame(tick);
    }
    function update() {
      const running = auto.checked && visible && !document.hidden;
      find('.steps').classList.toggle('timed', auto.checked);
      if (running && frame===null) {
        start=performance.now()-elapsed;
        frame=requestAnimationFrame(tick);
      } else if (!running && frame!==null) {
        cancelAnimationFrame(frame);
        frame=null;
        elapsed=Math.max(0,performance.now()-start);
      }
    }
    steps.forEach((button,i)=>button.addEventListener('click',()=>{
      auto.checked=false;
      update();
      select(i,true);
    }));
    modes.forEach(button=>button.addEventListener('click',()=>{
      switchMode(button.dataset.mode,true);
      select(index);
    }));
    motion.addEventListener('change',()=>{
      if (motion.matches) {
        auto.checked=false;
        update();
        select(index);
      }
    });
    layout.classList.add('enhanced');
    find('.a2a-controls').hidden=false;
    if (modes.length) {
      find('.methods').hidden=false;
      switchMode('classical');
    }
    auto.checked=!motion.matches;
    auto.addEventListener('change',update);
    document.addEventListener('visibilitychange',update);
    function followLink() {
      if (location.hash==='#'+section.id) select(0);
      else if (section.id==='example' && location.hash==='#quantum-risk') {
        select(keys.indexOf('estimate'));
        section.scrollIntoView();
      }
      else if (modes.length && ['#ssr-case-access','#ssr-case-tamper'].includes(location.hash)) {
        select(keys.indexOf(location.hash.split('-').pop()));
        section.scrollIntoView();
      }
    }
    const jump = find('.risk-link');
    if (jump) {
      jump.addEventListener('click',event=>{
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        select(keys.indexOf('estimate'));
        section.scrollIntoView();
        steps[index].focus({preventScroll:true});
      });
    }
    select(0);
    followLink();
    window.addEventListener('hashchange',followLink);
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries=>{
        const entry = entries[entries.length-1];
        visible=entry.isIntersecting && entry.intersectionRatio>=.35;
        update();
      },{threshold:[0,.35]});
      observer.observe(layout);
    } else {visible=true;update();}
  }
  root.querySelectorAll('.worked-example').forEach(initialise);
})();
