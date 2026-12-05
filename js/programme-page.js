/* Renders programme.html for the programme named in the URL (?id=<slug>, or the older ?programme=<slug>),
   from window.LEAFSPIRE_PROGRAMMES (js/programmes.js). Also writes the per-programme SEO tags.
   Each programme has its own composition function (COMPOSE[slug]) so pages differ in structure, not just wording. */
(function () {
  var list = window.LEAFSPIRE_PROGRAMMES || [], causes = window.LEAFSPIRE_CAUSES || {}, site = window.LEAFSPIRE_SITE || {};
  var root = document.getElementById('programme');
  if (!root || !list.length) return;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel) { return document.querySelector(sel); }

  var base = site.url || '';
  if (!base || /YOUR-GITHUB|YOUR-REPOSITORY/.test(base)) base = location.origin + location.pathname.replace(/[^\/]*$/, '');
  if (base.slice(-1) !== '/') base += '/';
  function abs(p) { return /^https?:/.test(p) ? p : base + p.replace(/^\//, ''); }
  function url(p) { return 'programme.html?id=' + p.slug; }

  var q = new URLSearchParams(location.search);
  var slug = (q.get('id') || q.get('programme') || '').toLowerCase().trim();
  var p = list.filter(function (x) { return x.slug === slug; })[0];

  function setMeta(sel, attr, val) {
    var el = $(sel);
    if (!el) { el = document.createElement('meta'); var m = sel.match(/\[(name|property)="([^"]+)"\]/); if (m) el.setAttribute(m[1], m[2]); document.head.appendChild(el); }
    el.setAttribute(attr, val);
  }
  function setCanonical(href) { var el = $('link[rel="canonical"]'); if (!el) { el = document.createElement('link'); el.rel = 'canonical'; document.head.appendChild(el); } el.href = href; }
  function setLD(obj) { var el = document.getElementById('ld-programme'); if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ld-programme'; document.head.appendChild(el); } el.textContent = JSON.stringify(obj); }

  function arrow() { return '<svg class="arr-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true" focusable="false"><path d="M3 12h17M14 6l6 6-6 6"/></svg>'; }
  function allNav(current) {
    var out = '<nav class="p-all" aria-label="All programmes">';
    Object.keys(causes).forEach(function (k) {
      out += '<div class="p-all-group"><h3>' + esc(causes[k].name) + '</h3><ul>';
      list.filter(function (x) { return x.cause === k; }).forEach(function (x) {
        var cur = current && x.slug === current.slug;
        out += '<li><a href="' + url(x) + '"' + (cur ? ' aria-current="page"' : '') + '><span>' + esc(x.name) + '</span>' + arrow() + '</a></li>';
      });
      out += '</ul></div>';
    });
    return out + '</nav>';
  }

  /* ---------- not found ---------- */
  if (!p) {
    document.title = 'Programme not found | Leafspire';
    setMeta('meta[name="robots"]', 'content', 'noindex, follow');
    setCanonical(base + 'service.html');
    root.setAttribute('data-state', 'missing');
    root.innerHTML = '<section class="hx hx-plain" data-cause="environmental-action"><div class="wrap hx-in"><div class="hx-text"><h1 class="hx-title">We could not find that programme</h1><p class="hx-intro">The link may be out of date. Choose one of our eight programmes below.</p></div></div></section><section class="s"><div class="wrap">' + allNav(null) + '</div></section>';
    return;
  }

  var cause = causes[p.cause] || { name: '' };
  var pageUrl = base + url(p), title = p.seo.title, desc = p.seo.description, img = abs(p.image);

  /* ---------- SEO ---------- */
  document.title = title;
  setMeta('meta[name="description"]', 'content', desc);
  setMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large');
  setCanonical(pageUrl);
  setMeta('meta[property="og:type"]', 'content', 'article');
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', desc);
  setMeta('meta[property="og:url"]', 'content', pageUrl);
  setMeta('meta[property="og:image"]', 'content', img);
  setMeta('meta[property="og:image:alt"]', 'content', p.imageAlt);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', desc);
  setMeta('meta[name="twitter:image"]', 'content', img);
  setMeta('meta[name="twitter:image:alt"]', 'content', p.imageAlt);
  setLD({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': pageUrl + '#webpage', url: pageUrl, name: title, description: desc, inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: 'Leafspire', url: base },
        primaryImageOfPage: { '@type': 'ImageObject', url: img, caption: p.imageAlt }, about: { '@id': pageUrl + '#programme' } },
      { '@type': 'Service', '@id': pageUrl + '#programme', name: p.name, description: p.teaser, serviceType: cause.name + ' programme',
        url: pageUrl, image: img, areaServed: { '@type': 'Country', name: 'Kenya' }, provider: { '@type': 'Organization', name: 'Leafspire', url: base } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: base },
        { '@type': 'ListItem', position: 2, name: 'Programmes', item: base + 'service.html' },
        { '@type': 'ListItem', position: 3, name: p.name, item: pageUrl } ] }
    ]
  });

  /* ---------- building blocks ---------- */
  function paras(a) { return (a || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''); }
  function cta(c) { return '<a class="cta" href="' + esc(c.href) + '">' + esc(c.label) + '<span class="arr" aria-hidden="true">&rarr;</span></a>'; }
  function sec(id, cls, inner) { return '<section class="s ' + cls + '" aria-labelledby="' + id + '"><div class="wrap">' + inner + '</div></section>'; }
  function h2(id, t, cls) { return '<h2 id="' + id + '" class="display p-h2' + (cls ? ' ' + cls : '') + '">' + esc(t) + '</h2>'; }

  function photo(cls, shape) {
    return '<figure class="hx-photo ' + (cls || '') + '"><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" width="800" height="1000" decoding="async" style="object-position:' + esc(p.imagePos || '50% 50%') + '" onerror="this.parentNode.classList.add(\'is-empty\');this.style.display=\'none\'"></figure>';
  }
  function crumb() { return '<p class="hx-crumb"><a href="service.html">Programmes</a><span aria-hidden="true"> / </span><span>' + esc(cause.name) + '</span></p>'; }
  function heroText(extra) { return '<div class="hx-text">' + crumb() + '<h1 class="hx-title" id="programme-title">' + esc(p.name) + '</h1><p class="hx-intro">' + esc(p.intro) + '</p>' + (extra || '') + '</div>'; }
  function hero(kind) {
    var inner = '';
    if (kind === 'wide') inner = heroText() ;
    else if (kind === 'plain') inner = heroText();
    else if (kind === 'cover') inner = heroText();
    else if (kind === 'mirror') inner = photo('') + heroText();
    else inner = heroText() + photo('');
    var after = kind === 'wide' ? '<div class="wrap hx-wide-photo">' + photo('') + '</div>' : '';
    var bg = kind === 'cover' ? '<img class="hx-bg" src="' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" width="1600" height="1000" decoding="async" style="object-position:' + esc(p.imagePos || '50% 50%') + '" onerror="this.style.display=\'none\'">' : '';
    return '<section class="hx hx-' + kind + '" data-cause="' + esc(p.cause) + '" aria-labelledby="programme-title">' + bg + '<div class="wrap hx-in">' + inner + '</div>' + after + '</section>';
  }

  /* prose with a heading on the left */
  function twoCol(id, t, body, cls) { return sec(id, 'blk-two ' + (cls || ''), '<div class="p-two"><div class="p-two-head">' + h2(id, t) + '</div><div class="copy p-prose">' + body + '</div></div>'); }

  /* ordered steps: variant row | stair | rail | pipe | ladder */
  function steps(id, t, intro, items, variant, cls, note) {
    var li = items.map(function (s) { return '<li><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p></li>'; }).join('');
    return sec(id, 'blk-steps ' + (cls || ''), '<div class="steps-head">' + h2(id, t) + (intro ? '<p class="steps-intro">' + esc(intro) + '</p>' : '') + '</div><ol class="steps steps-' + variant + '">' + li + '</ol>' + (note ? '<p class="steps-note">' + esc(note) + '</p>' : ''));
  }
  /* definition list: variant rows | grid | cols */
  function defs(id, t, intro, items, variant, cls) {
    var d = items.map(function (s) { return '<div><dt>' + esc(s.t) + '</dt><dd>' + esc(s.d) + '</dd></div>'; }).join('');
    return sec(id, 'blk-defs ' + (cls || ''), '<div class="p-two"><div class="p-two-head">' + h2(id, t) + (intro ? '<p class="defs-intro">' + esc(intro) + '</p>' : '') + '</div><dl class="defs defs-' + variant + '">' + d + '</dl></div>');
  }
  function plainList(items) { return '<ul class="chips">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function contrast(id, t, intro, c, cls) {
    function col(x, k) { return '<div class="vs vs-' + k + '"><h3>' + esc(x.t) + '</h3><ul>' + x.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>'; }
    return sec(id, 'blk-vs ' + (cls || ''), h2(id, t) + (intro ? '<p class="steps-intro">' + esc(intro) + '</p>' : '') + '<div class="vs-grid">' + col(c.left, 'a') + col(c.right, 'b') + '</div>');
  }
  function statement(label, text, cls) { return '<section class="s p-change ' + (cls || 'yellow') + '" aria-labelledby="change-h"><div class="wrap"><h2 id="change-h" class="p-label">' + esc(label || 'What the programme is working towards') + '</h2><p class="p-statement">' + esc(text) + '</p></div></section>'; }
  function examples(items, title, cls) {
    return sec('ex-h', 'blk-ex ' + (cls || ''), '<div class="p-two"><div class="p-two-head">' + h2('ex-h', title || 'What this could look like') + '<p class="defs-intro">Examples of what the programme can undertake. They are possible directions, not a list of current activities.</p></div><ul class="ex-list">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>');
  }
  function boundary(text) { return sec('fit-h', 'blk-fit', '<div class="p-two"><div class="p-two-head"><h2 id="fit-h" class="p-label">Where it sits among the programmes</h2></div><p class="fit-text">' + esc(text) + '</p></div>'); }
  function join() {
    var items = p.join.map(function (j) { return '<li><h3>' + esc(j.who) + '</h3><p>' + esc(j.text) + '</p>' + cta(j.cta) + '</li>'; }).join('');
    return sec('join-h', 'p-join', '<div class="p-two"><div class="p-two-head">' + h2('join-h', 'Take part') + '</div><ul class="p-join-list">' + items + '</ul></div>');
  }
  function projects() {
    if (!p.projects || !p.projects.length) return '';
    return sec('proj-h', 'p-projects', h2('proj-h', 'Projects under this programme') + '<ul class="p-proj-list">' + p.projects.map(function (pr) {
      var inner = (pr.image ? '<img src="' + esc(pr.image) + '" alt="' + esc(pr.alt || '') + '" loading="lazy" decoding="async">' : '') + '<h3>' + esc(pr.title) + '</h3><p>' + esc(pr.summary) + '</p>';
      return '<li>' + (pr.link ? '<a href="' + esc(pr.link) + '">' + inner + '</a>' : inner) + '</li>';
    }).join('') + '</ul>');
  }
  var idx = list.indexOf(p), prev = list[(idx + list.length - 1) % list.length], next = list[(idx + 1) % list.length];
  function more() {
    return '<section class="s p-more yellow" aria-labelledby="more-h"><div class="wrap"><div class="p-more-top"><h2 id="more-h" class="display p-h2">Explore the other programmes</h2>' +
      '<p class="p-stepper"><a href="' + url(prev) + '" rel="prev"><span aria-hidden="true">&larr;</span> ' + esc(prev.name) + '</a><a href="' + url(next) + '" rel="next">' + esc(next.name) + ' <span aria-hidden="true">&rarr;</span></a></p></div>' +
      allNav(p) + '<p class="p-backall"><a class="cta" href="service.html">Back to all programmes<span class="arr" aria-hidden="true">&rarr;</span></a></p></div></section>';
  }
  function tags(id, t, items, note, cls) { return sec(id, 'blk-tags ' + (cls || ''), '<div class="p-two"><div class="p-two-head">' + h2(id, t) + '</div><div>' + plainList(items) + (note ? '<p class="tags-note">' + esc(note) + '</p>' : '') + '</div></div>'); }
  function pairs(id, t, items, cls) {
    return sec(id, 'blk-pairs ' + (cls || ''), h2(id, t) + '<div class="pairs">' + items.map(function (x) { return '<div><h3>' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p></div>'; }).join('') + '</div>');
  }

  /* circular economy ring (decorative; the same terms appear as text beside it) */
  function ring(items) {
    var n = items.length, cx = 200, cy = 200, r = 120, s = '';
    items.forEach(function (it, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), lx = cx + (r + 34) * Math.cos(a), ly = cy + (r + 34) * Math.sin(a);
      var anchor = Math.abs(Math.cos(a)) < .2 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9" fill="#FFEA95"/><text x="' + lx.toFixed(1) + '" y="' + (ly + 5).toFixed(1) + '" text-anchor="' + anchor + '" fill="#fff" font-size="15" font-family="Inter,sans-serif">' + esc(it.t) + '</text>';
    });
    return '<svg class="ring" viewBox="-40 40 480 320" role="img" aria-label="A loop of six circular-economy actions: ' + esc(items.map(function (i) { return i.t; }).join(', ')) + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="3 7"/>' + s + '</svg>';
  }

  /* ---------- one composition per programme ---------- */
  var COMPOSE = {
    'green-schooled': function () {
      return hero('split') +
        twoCol('idea-h', 'A school as a place to practise', paras(p.idea)) +
        steps('path-h', p.pathwayTitle, p.pathwayIntro, p.pathway, 'row', 'gs-path yellow') +
        sec('campus-h', 'blk-defs forest gs-campus', '<div class="p-two"><div class="p-two-head">' + h2('campus-h', p.campusTitle) + '<p class="defs-intro">' + esc(p.campusIntro) + '</p></div><dl class="defs defs-grid">' + p.campus.map(function (c) { return '<div><dt>' + esc(c.t) + '</dt><dd>' + esc(c.d) + '</dd></div>'; }).join('') + '</dl></div>') +
        defs('areas-h', p.areasTitle, '', p.areas, 'rows') +
        pairs('who-h', 'Who makes it work', p.who, 'gs-who') +
        examples(p.examples) + statement('The change it is after', p.change) + boundary(p.boundary) + join();
    },
    'suscomm': function () {
      return hero('wide') +
        twoCol('idea-h', 'Why the community is the starting point', paras(p.idea)) +
        sec('means-h', 'forest sc-means', '<div class="sc-means-in"><h2 id="means-h" class="p-label">' + esc(p.meansTitle) + '</h2><p class="p-statement">' + esc(p.means) + '</p></div>') +
        tags('cond-h', p.conditionsTitle, p.conditions, p.conditionsNote, 'sc-cond') +
        steps('steps-h', p.stepsTitle, '', p.steps, 'rail', 'sc-steps') +
        defs('areas-h', p.areasTitle, '', p.areas, 'rows', 'sc-areas') +
        pairs('who-h', p.whoTitle, p.who, 'sc-who') +
        examples(p.examples) + statement('The change it is after', p.change) + boundary(p.boundary) + join();
    },
    'ecovoice': function () {
      return hero('offset') +
        twoCol('idea-h', 'Innovation does not have to mean high technology', paras(p.idea)) +
        steps('stages-h', p.stagesTitle, p.stagesIntro, p.stages, 'pipe', 'ev-stages', p.stagesNote) +
        sec('circ-h', 'forest ev-circ', '<div class="ev-circ-in"><div>' + h2('circ-h', p.circularTitle) + '<p class="steps-intro">' + esc(p.circular) + '</p><dl class="defs defs-plain">' + p.loop.map(function (c) { return '<div><dt>' + esc(c.t) + '</dt><dd>' + esc(c.d) + '</dd></div>'; }).join('') + '</dl></div>' + ring(p.loop) + '</div>') +
        twoCol('ent-h', p.enterpriseTitle, paras(p.enterprise), 'ev-ent') +
        sec('test-h', 'yellow ev-test', '<div class="p-two"><div class="p-two-head">' + h2('test-h', p.testingTitle) + '</div><div class="copy p-prose">' + paras(p.testing) + '</div></div>') +
        examples(p.examples, 'Ideas it could back') + statement('The change it is after', p.change, 'forest') + boundary(p.boundary) + join();
    },
    'evergreen': function () {
      return hero('cover') +
        twoCol('idea-h', 'A living system, not scenery', paras(p.idea)) +
        sec('three-h', 'eg-three', h2('three-h', p.threeTitle) + '<div class="eg-cols">' + p.three.map(function (c) { return '<div><h3>' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p></div>'; }).join('') + '</div>') +
        contrast('vs-h', p.contrastTitle, p.contrastIntro, p.contrast, 'yellow eg-vs') +
        tags('threat-h', p.threatsTitle, p.threats, '', 'eg-threats') +
        defs('areas-h', p.areasTitle, '', p.areas, 'rows') +
        twoCol('care-h', p.careTitle, paras(p.care), 'forest eg-care') +
        examples(p.examples) + statement('The change it is after', p.change) + boundary(p.boundary) + join();
    },
    'leadership-launchpad': function () {
      return hero('split') +
        twoCol('idea-h', 'Learning leadership by doing it', paras(p.idea)) +
        steps('journey-h', p.journeyTitle, '', p.journey, 'stair', 'll-journey yellow') +
        contrast('vs-h', p.contrastTitle, '', p.contrast, 'll-vs') +
        defs('areas-h', p.areasTitle, '', p.areas, 'grid') +
        steps('path-h', p.pathwayTitle, '', p.pathway, 'row', 'll-path forest', p.pathwayNote) +
        sec('elig-h', 'll-elig', '<div class="p-two"><div class="p-two-head">' + h2('elig-h', p.eligibilityTitle) + '</div><p class="fit-text">' + esc(p.eligibility) + '</p></div>') +
        examples(p.examples) + statement('The change it is after', p.change, 'forest') + boundary(p.boundary) + join();
    },
    'afterhours': function () {
      return hero('collage') +
        sec('forms-h', 'yellow ah-forms', '<h2 id="forms-h" class="p-label">' + esc(p.formsTitle) + '</h2><ul class="ah-forms-list">' + p.forms.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><p class="tags-note">' + esc(p.formsNote) + '</p>') +
        twoCol('idea-h', 'More than entertainment added to serious work', paras(p.idea)) +
        sec('culture-h', 'ah-culture', '<div class="ah-cols"><div>' + h2('culture-h', p.cultureTitle) + '<div class="copy p-prose">' + paras(p.culture) + '</div></div><div>' + h2('issues-h', p.issuesTitle) + '<div class="copy p-prose">' + paras(p.issues) + '</div></div></div>') +
        defs('areas-h', p.areasTitle, '', p.areas, 'grid', 'forest ah-areas') +
        sec('ex-h', 'ah-ex', h2('ex-h', 'Formats it could take') + '<p class="steps-intro">Possible directions, not a list of confirmed events.</p><ul class="ah-ex-list">' + p.examples.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') +
        statement('The change it is after', p.change) + boundary(p.boundary) + join();
    },
    'her-turn': function () {
      return hero('mirror') +
        twoCol('idea-h', 'Being in the room is not the same as shaping it', paras(p.idea)) +
        steps('ladder-h', p.ladderTitle, '', p.ladder, 'ladder', 'ht-ladder yellow') +
        twoCol('part-h', p.participationTitle, paras(p.participation)) +
        defs('barr-h', p.barriersTitle, p.barriersIntro, p.barriers, 'rows', 'ht-barr') +
        pairs('sides-h', p.sidesTitle, p.sides, 'forest ht-sides') +
        defs('areas-h', p.areasTitle, '', p.areas, 'grid') +
        twoCol('allies-h', p.alliesTitle, '<p>' + esc(p.allies) + '</p>') +
        examples(p.examples) + statement('The change it is after', p.change, 'forest') + boundary(p.boundary) + join();
    },
    'incluvision': function () {
      var rows = p.barrierRows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('');
      return hero('plain') +
        twoCol('idea-h', 'An invitation is not the same as inclusion', paras(p.idea)) +
        sec('terms-h', 'iv-terms yellow', '<div class="p-two"><div class="p-two-head">' + h2('terms-h', p.termsTitle) + '</div><div><dl class="defs defs-rows">' + p.terms.map(function (c) { return '<div><dt>' + esc(c.t) + '</dt><dd>' + esc(c.d) + '</dd></div>'; }).join('') + '</dl><p class="tags-note">' + esc(p.termsNote) + '</p></div></div>') +
        sec('barrier-h', 'iv-table', h2('barrier-h', p.barrierTitle) + '<p class="steps-intro">' + esc(p.barrierIntro) + '</p><div class="tbl" tabindex="0" role="region" aria-labelledby="barrier-h"><table><thead><tr><th scope="col">' + esc(p.barrierCols[0]) + '</th><th scope="col">' + esc(p.barrierCols[1]) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>') +
        twoCol('appr-h', p.approachTitle, paras(p.approach)) +
        defs('areas-h', p.areasTitle, '', p.areas, 'rows', 'iv-areas') +
        pairs('who-h', p.whoTitle, p.who, 'iv-who') +
        examples(p.examples) + statement('The change it is after', p.change, 'forest') + boundary(p.boundary) + join();
    }
  };

  var body = (COMPOSE[p.slug] || COMPOSE['green-schooled'])();
  root.innerHTML = body + projects() + more();
  root.setAttribute('data-state', 'ready');
  root.setAttribute('data-programme', p.slug);
})();
