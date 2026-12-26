// تُرجمان الزائر: الكلمات والمحادثات والأماكن والعادات ودليل السفر والتدريب. المحتوى في data.js و talks.js
(function(){
  // أدوات صغيرة: اللغة من وسم الصفحة، والنجوم محفوظة في جهاز الزائر
  var AR = document.documentElement.lang === 'ar';
  var S = {
    t: function(en, ar){ return AR ? ar : en; }, bi: function(en, ar){ return AR ? ar : en; },
    esc: function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); },
    getStars: function(k){ try { return +localStorage.getItem('tj-stars-' + k) || 0; } catch(e) { return 0; } },
    saveStars: function(k, n){ try { if (n > S.getStars(k)) localStorage.setItem('tj-stars-' + k, n); } catch(e) {} },
    starsFor: function(a, b){ var p = b ? a / b : 0; return p >= .9 ? 3 : p >= .6 ? 2 : p > 0 ? 1 : 0; },
    stars: function(n){ return '<span class="stars" role="img" aria-label="' + n + ' / 3">' + '★★★'.slice(0, n) + '<i>' + '★★★'.slice(n) + '</i></span>'; },
    shuffle: function(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  };
  var bi = S.bi, esc = S.esc, view = document.getElementById('view'), big = document.getElementById('big');
  var TABS = [['words', 'cards', 'Words', 'الكلمات'], ['talks', 'dallah', 'Conversations', 'المحادثات'], ['places', 'pin', 'Places', 'الأماكن'],
    ['customs', 'heart', 'Customs', 'العادات'], ['travel', 'scroll', 'Travel notes', 'دليل السفر'], ['practice', 'star', 'Practice', 'تدرّب']];
  var tab = 'words', pack = VISIT_PACKS[0].id, place = 'alula', quiz = null;

  // no vowel marks in titles, but keep the tanween on the alif (كثيراً)
  function plain(s){ return String(s).replace(/[ٌٍَُِّْٰ]/g, ''); }
  function showBtn(d, tr, e){ return '<button type="button" class="show" data-d="' + esc(d) + '" data-t="' + esc(tr) + '" data-e="' + esc(e) + '" title="' + S.t('Show in large letters', 'اعرضها بخط كبير') + '">' + S.t('Show', 'اعرض') + '</button>'; }
  function say(s){ return '<div class="say"><div><div class="d">' + s[0] + '</div><div class="tr">' + esc(s[1]) + '</div><div class="en-l">' + esc(s[2]) + '</div></div>' + showBtn(s[0], s[1], s[2]) + '</div>'; }
  function kw(w){ return '<div class="kw">' + w.map(function(x){ return '<span><b>' + x[0] + '</b><small>' + esc(x[1]) + '</small></span>'; }).join('') + '</div>'; }

  var draw = {
    words: function(){
      var p = VISIT_PACKS.filter(function(x){ return x.id === pack; })[0];
      return '<p class="say-lead">' + bi('The bold line is what you will hear and say in Saudi Arabia. The green line is Standard Arabic (Fusha). Tap “Show” to put a phrase in large letters for a driver or a shopkeeper.',
          'السطر العريض هو ما ستسمعه وتقوله في السعودية، والسطر الأخضر بالفصحى. المس «اعرض» لتظهر العبارة بخط كبير للسائق أو البائع.') + '</p>' +
        '<div class="chips" id="packs">' + VISIT_PACKS.map(function(x){ return '<button type="button" data-p="' + x.id + '" aria-pressed="' + (x.id === pack) + '">' + bi(x.en, plain(x.ar)) + '</button>'; }).join('') + '</div>' +
        '<div class="pk-h"><h2>' + bi(p.en, plain(p.ar)) + '</h2><button type="button" class="btn line" data-quiz="' + p.id + '">' + bi('Test yourself', 'اختبر نفسك') + '</button></div>' +
        '<div class="phr">' + p.words.map(function(w, i){
          return '<div class="ph"><div><div class="d">' + w.d + '</div><div class="tr">' + esc(w.tr) + '</div><div class="en-l">' + esc(w.e) + '</div>' +
            '<div class="f"><span class="lab">' + S.t('Fusha', 'فصحى') + '</span> ' + w.f + '</div></div>' + showBtn(w.d, w.tr, w.e) + '</div>'; }).join('') + '</div>';
    },
    talks: function(){
      var ST = [['Arriving', 'الوصول', ['greet', 'airport', 'sim', 'hotel']], ['Moving around', 'التنقّل', ['taxi', 'train', 'car', 'way']], ['Eating and shopping', 'الطعام والسوق', ['food', 'souq', 'prayer']],
        ['Seeing the country', 'التعرّف على البلد', ['guide', 'photo', 'alula', 'dhiain', 'desert']], ['As a guest', 'في الضيافة', ['coffee', 'invite']], ['Umrah and Madinah', 'العمرة والمدينة', ['makkah', 'madinah', 'quba']], ['When you need help', 'عند الحاجة', ['pharmacy', 'lost']]];
      var T = {}; TALKS.forEach(function(t){ T[t.id] = t; });
      return '<p class="say-lead">' + bi('Conversations in the order of your trip, each in Fusha and in the Saudi dialect.', 'محادثات مرتّبة على مراحل رحلتك، كل واحدة بالفصحى وباللهجة السعودية.') + '</p>' + ST.map(function(s){
        return '<div class="stage"><h2>' + bi(s[0], s[1]) + '</h2><div class="tl">' + s[2].filter(function(i){ return T[i]; }).map(function(i){
          var t = T[i];
          return '<details><summary>' + (AR ? plain(t.ar) : t.en + ' <span lang="ar" dir="rtl">' + plain(t.ar) + '</span>') + '</summary>' + t.lines.map(function(x){
            return '<div class="ln ' + x.who + '"><span class="who">' + bi(t.roles[x.who][1], t.roles[x.who][0]) + '</span><p class="d" lang="ar" dir="rtl">' + x.d + '</p><p class="tr">' + esc(x.tr) + '</p><p class="en-l">' + esc(x.en) + '</p><p class="f" lang="ar" dir="rtl"><span class="lab">' + S.t('Fusha', 'فصحى') + '</span> ' + x.f + '</p></div>'; }).join('') +
            (t.tip ? '<p class="tip">' + bi(esc(t.tip.en), t.tip.ar) + '</p>' : '') + '</details>'; }).join('') + '</div></div>'; }).join('');
    },
    places: function(){
      return '<p class="say-lead">' + bi('Tap a place on the map and read about it in easy Arabic.', 'المس مكاناً على الخريطة واقرأ عنه بعربية سهلة.') + '</p><div class="vmap" id="vmap"></div><div id="pl"></div>';
    },
    customs: function(){
      return '<p class="say-lead">' + bi('Small things that open doors. Each one comes with something to say.', 'أمور صغيرة تفتح لك الأبواب، ومع كل واحدة عبارة تقولها.') + '</p><div class="cul">' + VISIT_CULTURE.map(function(c, i){
        return '<article class="cu"><h3>' + bi(c.en, c.ar) + '</h3><p>' + bi(c.t[0], c.t[1]) + '</p>' + say(c.s) + '</article>'; }).join('') + '</div>' +
        '<div class="stage"><h2>' + bi('One country, many accents', 'بلد واحد ولهجات كثيرة') + '</h2><p class="say-lead">' + bi('This page uses the widely understood dialect. A few words change from region to region, and people everywhere will understand you.', 'تستعمل هذه الصفحة اللهجة المفهومة في كل مكان. وتختلف كلمات قليلة من منطقة إلى أخرى، وسيفهمك الناس أينما كنت.') + '</p>' +
        '<div class="dia"><table><tr>' + [['Meaning', 'المعنى'], ['Fusha', 'الفصحى'], ['Centre', 'الوسط'], ['West', 'الغرب'], ['South', 'الجنوب'], ['East', 'الشرق']].map(function(h){ return '<th>' + bi(h[0], h[1]) + '</th>'; }).join('') + '</tr>' +
        VISIT_DIALECTS.map(function(r){ return '<tr>' + r.map(function(x, i){ return i ? '<td>' + x + '</td>' : '<td class="en-l">' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div></div>';
    },
    travel: function(){
      return '<p class="say-lead">' + bi('Numbers to save in your phone, then the main points from the Ministry of Tourism in plain words.', 'أرقام احفظها في جوالك، ثم أهم ما في موقع وزارة السياحة بكلمات سهلة.') + '</p>' +
        '<div class="nums">' + VISIT_NUMBERS.map(function(n){ return '<a href="tel:' + n[0] + '"><b>' + n[0] + '</b><span class="n-ar">' + n[2] + '</span>' + (AR ? '' : '<small>' + n[1] + '</small>') + '</a>'; }).join('') + '</div>' +
        VISIT_INFO.map(function(x){
          return '<article class="inf"><h2>' + bi(x.en, x.ar) + '</h2><ul>' + x.l.map(function(l){ return '<li>' + bi(l[0], l[1]) + '</li>'; }).join('') + '</ul>' + kw(x.w) +
            '<div class="srcs">' + bi('Source: ', 'المصدر: ') + x.src.map(function(s){ return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + bi(s[1], s[2]) + '</a>'; }).join(' · ') + '</div></article>'; }).join('') +
        '<div class="note">' + bi('This is a learning page, not an official one. Last checked on ' + VISIT_CHECKED.en + '. Rules and fees can change, so confirm on ', 'هذه صفحة تعليمية وليست رسمية. آخر مراجعة: ' + VISIT_CHECKED.ar + '. قد تتغيّر الأنظمة والرسوم، فتأكّد من ') +
        '<a href="https://mt.gov.sa/en" target="_blank" rel="noopener">mt.gov.sa</a> ' + bi('and', 'و') + ' <a href="https://www.visitsaudi.com/en" target="_blank" rel="noopener">visitsaudi.com</a></div>';
    },
    practice: function(){
      if (quiz) return '<div class="panel" id="qz"></div>';
      return '<p class="say-lead">' + bi('Start with the situations: what would you say or do? Then test yourself on each group of words.', 'ابدأ بالمواقف: ماذا تقول أو تفعل؟ ثم اختبر نفسك في كل مجموعة كلمات.') + '</p><div class="sets">' +
        '<button type="button" class="main" data-quiz="sit">' + '<span class="nm">' + bi('Ten situations: what do you say?', 'عشرة مواقف: ماذا تقول؟') + '</span>' + S.stars(S.getStars('vis-sit')) + '</button>' +
        VISIT_PACKS.map(function(p){ return '<button type="button" data-quiz="' + p.id + '">' + '<span class="nm">' + bi(p.en, plain(p.ar)) + '</span>' + S.stars(S.getStars('vis-' + p.id)) + '</button>'; }).join('') + '</div>';
    }
  };

  // ---------- map of the Kingdom's places ----------
  function drawMap(){
    var el = document.getElementById('vmap'); if (!el) return;
    var L = LAND, X = function(lon){ return (lon - L.w0) * L.sc; }, Y = function(lat){ return (L.n0 - lat) * L.sc; };
    var x0 = X(33.6), y0 = Y(31.6), w = X(56.2) - x0, h = Y(15.2) - y0, u = w / Math.max(el.clientWidth, 280), fs = el.clientWidth < 560 ? 14.5 : 18;
    var sea = [['البحر الأحمر', 36.35, 24.9, 57], ['الخليج العربي', 51.3, 27.3, 38]].map(function(s){ return '<text transform="translate(' + X(s[1]) + ' ' + Y(s[2]) + ') rotate(' + s[3] + ')" text-anchor="middle" style="font-family:var(--ui);font-size:' + (fs - 1) * u + 'px;fill:#2F6E88">' + s[0] + '</text>'; }).join('');
    el.innerHTML = '<svg viewBox="' + [x0, y0, w, h].join(' ') + '" role="group" aria-label="' + S.t('Map of the places', 'خريطة الأماكن') + '"><path class="ld" stroke-width="' + 1.4 * u + '" d="' + L.d + '"/>' + sea +
      VISIT_PLACES.map(function(p){ var l = p.lb === 'l';
        return '<g class="pin' + (p.id === place ? ' on' : '') + '" data-pl="' + p.id + '" tabindex="0" role="button" aria-label="' + p.en + '" transform="translate(' + X(p.lon) + ' ' + Y(p.lat) + ')"><circle class="hit" r="' + 17 * u + '"/><circle class="o" r="' + 6.5 * u + '" stroke-width="' + 3 * u + '"/>' +
          '<text x="' + (l ? -11 : 11) * u + '" y="' + 5 * u + '" text-anchor="' + (l ? 'end' : 'start') + '" style="font-size:' + fs * u + 'px;stroke-width:' + 4 * u + 'px">' + (p.map || plain(p.ar)) + '</text></g>'; }).join('') + '</svg>';
  }
  function drawPlace(){
    var el = document.getElementById('pl'); if (!el) return;
    var i = VISIT_PLACES.findIndex(function(p){ return p.id === place; }), p = VISIT_PLACES[i];
    el.innerHTML = '<article class="panel pl"><h2>' + bi(p.en, plain(p.ar)) + '</h2><div class="meta2"><span>' + bi(p.reg[0], p.reg[1]) + '</span>' + (p.y ? '<span>' + bi('UNESCO World Heritage, ' + p.y, 'تراث عالمي في اليونسكو، ' + String(p.y).replace(/, /, ' و').replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; })) + '</span>' : '') + '</div>' +
      '<p class="rd">' + p.t + '</p>' + (AR ? '' : '<p class="ren">' + esc(p.e) + '</p>') + kw(p.w) + say(p.s) +
      '<div class="pnav"><button type="button" class="btn line" data-go="-1">' + bi('Previous', 'السابق') + '</button><button type="button" class="btn line" data-go="1">' + bi('Next', 'التالي') + '</button></div></article>';
    document.querySelectorAll('.vmap .pin').forEach(function(g){ g.classList.toggle('on', g.dataset.pl === place); });
  }
  function pick(id, scroll){ place = id; drawPlace(); if (scroll) document.getElementById('pl').firstChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }

  // ---------- practice ----------
  function startQuiz(id){
    var items;
    if (id === 'sit') items = S.shuffle(VISIT_SITS).map(function(s){ return { sit: s, opts: S.shuffle(s.o.map(function(o, i){ return { a: o[0], s: o[1], why: [o[2], o[3]], ok: i === 0 }; })) }; });
    else { var P = VISIT_PACKS.filter(function(p){ return p.id === id; })[0].words;
      items = S.shuffle(P).slice(0, 8).map(function(w){ return { w: w, opts: S.shuffle([w].concat(S.shuffle(P.filter(function(x){ return x !== w; })).slice(0, 3))).map(function(x){ return { a: x.d, s: x.tr, e: x.e, ok: x === w }; }) }; }); }
    quiz = { id: id, items: items, i: 0, score: 0, done: null };
    if (tab === 'practice') render(); else location.hash = 'practice';
    view.scrollIntoView({ block: 'start' });
  }
  function drawQuiz(){
    var el = document.getElementById('qz'); if (!el) return;
    var n = quiz.items.length;
    if (quiz.i >= n) {
      var st = S.starsFor(quiz.score, n); S.saveStars('vis-' + quiz.id, st);
      el.innerHTML = '<div class="score"><div class="big"><bdi dir="ltr">' + quiz.score + ' / ' + n + '</bdi></div><div>' + S.stars(st) + '</div></div>' +
        '<div class="btn-row"><button type="button" class="btn" data-quiz="' + quiz.id + '">' + bi('Try again', 'أعد المحاولة') + '</button><button type="button" class="btn line" data-end="1">' + bi('All practice', 'كل التدريبات') + '</button></div>';
      return;
    }
    var q = quiz.items[quiz.i], dn = quiz.done;
    el.innerHTML = '<div class="q-meta"><span><bdi dir="ltr">' + (quiz.i + 1) + ' / ' + n + '</bdi></span><button type="button" class="link" data-end="1">' + bi('Stop', 'إنهاء') + '</button></div><div class="q-progress"><i style="width:' + 100 * quiz.i / n + '%"></i></div>' +
      (q.sit ? '<div class="q-sit">' + bi(esc(q.sit.q[0]), q.sit.q[1]) + '</div>' : '<p class="q-hint">' + bi('How do you say this in Saudi Arabia?', 'كيف تقول هذا في السعودية؟') + '</p><div class="q-sit">' + (AR ? q.w.f : esc(q.w.e)) + '</div>') +
      '<div class="opts">' + q.opts.map(function(o, i){ return '<button type="button" class="opt' + (dn !== null ? (o.ok ? ' ok' : i === dn ? ' no' : '') : '') + '" data-o="' + i + '"' + (dn !== null ? ' disabled' : '') + '>' + o.a + '<small>' + esc(o.s) + '</small></button>'; }).join('') + '</div>' +
      (dn === null ? '' : '<div class="whys" aria-live="polite">' + (q.sit
        ? q.opts.slice().sort(function(a, b){ return b.ok - a.ok; }).map(function(o){ return '<div class="wy' + (o.ok ? ' ok' : '') + '"><b>' + o.a + '</b><p>' + bi(esc(o.why[0]), o.why[1]) + '</p></div>'; }).join('')
        : q.opts.filter(function(o, i){ return o.ok || i === dn; }).sort(function(a, b){ return b.ok - a.ok; }).map(function(o){ return '<div class="wy' + (o.ok ? ' ok' : '') + '"><b>' + o.a + '</b><p>' + esc(o.e) + '</p></div>'; }).join('')) + '</div>' +
        '<div class="btn-row"><button type="button" class="btn" data-nx="1">' + bi('Next', 'التالي') + '</button></div>');
  }

  function render(){
    document.getElementById('doors').innerHTML = TABS.map(function(t){ return '<a href="#' + t[0] + '" aria-current="' + (t[0] === tab) + '">' + bi(t[2], t[3]) + '</a>'; }).join('');
    view.innerHTML = draw[tab]();
    if (tab === 'places') { drawMap(); drawPlace(); }
    if (quiz && tab === 'practice') drawQuiz();
  }
  function route(){ var h = location.hash.slice(1); if (VISIT_PLACES.some(function(p){ return p.id === h; })) { tab = 'places'; place = h; } else if (draw[h]) tab = h; else tab = 'words'; if (tab !== 'practice') quiz = null; render(); }

  document.addEventListener('click', function(e){
    var b = e.target.closest('button,.pin'); if (!b) return; var d = b.dataset;
    if (b.classList.contains('show')) { document.getElementById('bigIn').innerHTML = '<div class="w">' + esc(d.d) + '</div><div class="tr">' + esc(d.t) + '</div><div class="en-l">' + esc(d.e) + '</div><div class="btn-row"><button type="button" class="btn" data-close="1">' + bi('Close', 'إغلاق') + '</button></div>'; big.showModal(); }
    else if (d.close) big.close();
    else if (d.p) { pack = d.p; render(); }
    else if (d.quiz) startQuiz(d.quiz);
    else if (d.end) { quiz = null; render(); }
    else if (d.o !== undefined) { quiz.done = +d.o; if (quiz.items[quiz.i].opts[quiz.done].ok) quiz.score++; drawQuiz(); }
    else if (d.nx) { quiz.i++; quiz.done = null; drawQuiz(); view.scrollIntoView({ block: 'start' }); }
    else if (d.pl) pick(d.pl, true);
    else if (d.go) { var i = VISIT_PLACES.findIndex(function(p){ return p.id === place; }), n = VISIT_PLACES.length; pick(VISIT_PLACES[(i + +d.go + n) % n].id); }
  });
  document.addEventListener('keydown', function(e){ var g = e.target.closest && e.target.closest('.pin'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g.dataset.pl, true); } });
  big.addEventListener('click', function(e){ if (e.target === big) big.close(); });
  var rt = 0; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(drawMap, 150); });
  window.addEventListener('hashchange', route);
    route();
})();
