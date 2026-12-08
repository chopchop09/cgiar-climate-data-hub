/* CGIAR Climate Hub - themes, places, impact and community
 * ============================================================================
 * Draws the pages that follow the nav bar agreed with the Lexicon: the two
 * thematic channels, the feature channel, Where we work, Impact and Community.
 * Like app.js, each block looks for its own place on the page and does nothing
 * if the page does not have it.
 *
 * Nothing is typed into these pages by hand. Channels and places are matched
 * from catalogue.js and archive.js when a page loads; stories, results and
 * people come from content.js and stay empty until someone adds them there.
 * ========================================================================== */
(function () {
  'use strict';
  const H = window.HUB, U = window.HUB_UI, C = window.HUB_CONTENT, M = window.HUB_MAP;
  if (!H || !U || !C) return;
  const $ = U.$, esc = U.esc, plural = U.plural;
  const ALL = H.all.concat(U.ARCHIVE);
  const nCountries = function (n) { return n + (n === 1 ? ' country' : ' countries'); };

  /* ---------- Places ----------
   * A record's place field mixes countries with regions ("Kenya, Africa, Eastern
   * Africa"). Only names that are a country on the map, or in OFF_MAP, count as a
   * country; regions and "Global" do not put an item on any country's page. */
  const LONG_NAMES = [
    [/Congo, (the )?Democratic Republic of( the)?/g, 'DR Congo'],
    [/Tanzania, United Republic( of)?/g, 'Tanzania']
  ];
  const RENAME = {
    'The Socialist Republic of Viet Nam': 'Viet Nam', 'Vietnam': 'Viet Nam',
    'Bolivia (Plurinational State of)': 'Bolivia', "Lao People's Democratic Republic": 'Laos',
    'Venezuela (Bolivarian Republic of)': 'Venezuela'
  };
  const OFF_MAP = ['Barbados', 'Bermuda'];   // named on records, too small for the map's outlines
  const SHAPES = (M && M.shapes) || {};
  function countriesOf(geo) {
    let s = String(geo || '');
    LONG_NAMES.forEach(function (p) { s = s.replace(p[0], p[1]); });
    const seen = {};
    return s.split(', ').map(function (x) { x = x.trim(); return RENAME[x] || x; })
      .filter(function (x) {
        if (!x || seen[x] || !(SHAPES[x] || OFF_MAP.indexOf(x) > -1)) return false;
        seen[x] = true; return true;
      });
  }
  const PLACES = {};
  ALL.forEach(function (i) {
    i.countries = countriesOf(i.geo);
    i.countries.forEach(function (c) { (PLACES[c] = PLACES[c] || []).push(i); });
  });
  const PLACE_NAMES = Object.keys(PLACES).sort(function (a, b) {
    return PLACES[b].length - PLACES[a].length || a.localeCompare(b);
  });
  const placeHref = function (name) { return 'where-we-work.html?c=' + encodeURIComponent(name); };
  const tierOf = function (name) {
    return (C.TIERS[1] || []).indexOf(name) > -1 ? 1 : (C.TIERS[2] || []).indexOf(name) > -1 ? 2 : 0;
  };

  /* ---------- Themes and the feature channel ---------- */
  const inTheme = function (key) { return function (i) { return (i.themes || []).indexOf(key) > -1; }; };
  const picked = function (i) { return !i.fromCGSpace; };
  const fromCGSpace = function (i) { return !!i.fromCGSpace; };
  const newestFirst = function (a, b) {
    const x = a.issued || '', y = b.issued || '';
    return x < y ? 1 : x > y ? -1 : 0;
  };
  function inFeature(i) {
    const hay = [i.title, i.blurb || '', (i.tags || []).join(' ')].join(' ').toLowerCase();
    return C.FEATURE.terms.some(function (t) { return hay.indexOf(t) > -1; });
  }

  function chipsHTML(names, limit) {
    const shown = limit ? names.slice(0, limit) : names;
    return '<div class="chips">' + shown.map(function (n) {
      return '<a class="chip" href="' + esc(placeHref(n.name)) + '">' + esc(n.name) +
        ' <span class="chip-n">' + n.count + '</span></a>';
    }).join('') + (limit && names.length > limit
      ? '<a class="chip chip-more" href="where-we-work.html">All ' + names.length + ' countries &rarr;</a>' : '') + '</div>';
  }
  /* The countries a set of items names, most items first. */
  function countriesIn(items) {
    const n = {};
    items.forEach(function (i) { i.countries.forEach(function (c) { n[c] = (n[c] || 0) + 1; }); });
    return Object.keys(n).map(function (c) { return { name: c, count: n[c] }; })
      .sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
  }
  /* A list that shows its first few items and opens in full on request. */
  function listHTML(items, first, render, cls) {
    const head = items.slice(0, first).map(render).join('');
    const rest = items.slice(first).map(render).join('');
    return '<div class="' + cls + '">' + head + '</div>' +
      (rest ? '<div class="' + cls + ' list-rest" hidden>' + rest + '</div>' +
        '<p class="showall"><button type="button" class="btn ghost js-showall">Show all ' + items.length + '</button></p>' : '');
  }
  function archiveListHTML(items, first) { return listHTML(items, first, U.archiveRowHTML, 'rows'); }
  document.addEventListener('click', function (e) {
    const b = e.target.closest ? e.target.closest('.js-showall') : null;
    if (!b) return;
    const rest = b.parentNode.previousElementSibling;
    if (rest && rest.classList.contains('list-rest')) rest.hidden = false;
    b.parentNode.parentNode.removeChild(b.parentNode);
  });

  /* ---------- Home: start with a theme ---------- */
  (function themeDoors() {
    const host = $('#themeDoors');
    if (!host) return;
    const doors = Object.keys(C.CHANNELS).map(function (k) {
      const ch = C.CHANNELS[k], items = ALL.filter(inTheme(k));
      return '<a class="door" href="' + esc(ch.page) + '">' +
        '<div class="door-kind">Thematic channel</div>' +
        '<div class="door-name">' + esc(ch.name) + '</div>' +
        '<div class="door-desc">' + esc(ch.lead) + '</div>' +
        '<div class="door-n">' + plural(items.filter(picked).length, 'hand-picked item') + ', ' +
          items.filter(fromCGSpace).length + ' from CGSpace</div>' +
        '<span class="door-go">Open the channel &rarr;</span></a>';
    });
    const f = ALL.filter(inFeature);
    doors.push('<a class="door door-feature" href="' + esc(C.FEATURE.page) + '">' +
      '<div class="door-kind">In focus</div>' +
      '<div class="door-name">' + esc(C.FEATURE.label) + '</div>' +
      '<div class="door-desc">The feature channel: what the site lists on ' + esc(C.FEATURE.label) +
        ', drawn from the two channels.</div>' +
      '<div class="door-n">' + plural(f.length, 'item') + ' in ' + nCountries(countriesIn(f).length) + '</div>' +
      '<span class="door-go">Open the feature &rarr;</span></a>');
    host.innerHTML = doors.join('');
  })();

  /* ---------- The map: Home and Where we work ----------
   * Countries with work listed are links, shaded by how much is listed. On Where we
   * work a click opens the country below the map without leaving the page. */
  function shade(n) { return n >= 15 ? 3 : n >= 5 ? 2 : 1; }
  function mapHTML() {
    if (!M) return '';
    let off = '', on = '';
    Object.keys(SHAPES).forEach(function (name) {
      const items = PLACES[name];
      if (!items) { off += SHAPES[name]; return; }
      on += '<a href="' + esc(placeHref(name)) + '" class="wm-link" data-n="' + esc(name) + '" data-c="' + items.length +
        '" aria-label="' + esc(name + ', ' + plural(items.length, 'item')) + '">' +
        '<path class="wm-on wm-' + shade(items.length) + '" d="' + SHAPES[name] + '"/></a>';
    });
    return '<svg class="worldmap" viewBox="0 0 ' + M.w + ' ' + M.h + '" xmlns="http://www.w3.org/2000/svg" role="group" ' +
      'aria-label="World map. Countries with work listed on this site are shaded, and each is a link.">' +
      '<path class="wm-off" d="' + off + '"/>' + on + '</svg>';
  }
  function mapTips(wrap) {
    const tip = document.createElement('div');
    tip.className = 'maptip'; tip.setAttribute('aria-hidden', 'true'); tip.hidden = true; wrap.appendChild(tip);
    const hide = function () { tip.hidden = true; };
    wrap.addEventListener('pointermove', function (e) {
      const el = e.target.closest ? e.target.closest('.wm-link') : null;
      if (!el) { hide(); return; }
      tip.innerHTML = '<strong>' + esc(el.getAttribute('data-n')) + '</strong>' +
        plural(Number(el.getAttribute('data-c')), 'item') + ' listed';
      tip.hidden = false;
      const r = wrap.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      const x = Math.min(Math.max(e.clientX - r.left - w / 2, 0), r.width - w);
      let y = e.clientY - r.top - h - 14; if (y < 0) y = e.clientY - r.top + 20;
      tip.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    });
    wrap.addEventListener('pointerleave', hide);
  }
  const LEGEND = '<div class="maplegend" aria-hidden="true">' +
    '<span><i class="sw sw-w1"></i>1 to 4 items</span><span><i class="sw sw-w2"></i>5 to 14</span>' +
    '<span><i class="sw sw-w3"></i>15 or more</span><span><i class="sw sw-w0"></i>Nothing listed yet</span></div>';

  (function homeMap() {
    const host = $('#homeMap');
    if (!host) return;
    host.innerHTML = '<div class="mapbox">' + mapHTML() + '</div>' + LEGEND;
    mapTips(host.querySelector('.mapbox'));
    const top = $('#homePlaces');
    if (top) {
      top.innerHTML = chipsHTML(PLACE_NAMES.map(function (n) { return { name: n, count: PLACES[n].length }; }), 12);
    }
  })();

  /* ---------- Where we work ---------- */
  (function places() {
    const mapHost = $('#placeMap');
    if (!mapHost) return;
    const listHost = $('#placeList'), out = $('#placeProfile'), countEl = $('#placeCount');
    mapHost.innerHTML = '<div class="mapbox">' + mapHTML() + '</div>' + LEGEND;
    mapTips(mapHost.querySelector('.mapbox'));
    if (countEl) {
      countEl.textContent = nCountries(PLACE_NAMES.length) + ' have work listed on this site.';
    }
    listHost.innerHTML = PLACE_NAMES.map(function (n) {
      return '<a class="placerow" href="' + esc(placeHref(n)) + '" data-n="' + esc(n) + '"><span>' + esc(n) +
        '</span><span class="placerow-n">' + PLACES[n].length + '</span></a>';
    }).join('');

    function section(title, body, note) {
      return '<div class="profile-sec"><h3>' + title + '</h3>' + (note ? '<p class="profile-note">' + note + '</p>' : '') + body + '</div>';
    }
    function show(name, scroll) {
      const items = PLACES[name];
      if (!items) return;
      const tools = items.filter(picked).filter(function (i) { return i.type !== 'publication'; });
      const pubs = items.filter(picked).filter(function (i) { return i.type === 'publication'; }).sort(newestFirst);
      const more = items.filter(fromCGSpace).sort(newestFirst);
      const stories = (C.STORIES || []).filter(function (s) { return s.country === name; });
      const tier = tierOf(name);
      const facts = [plural(items.length, 'item') + ' listed'];
      Object.keys(C.CHANNELS).forEach(function (k) {
        const n = items.filter(inTheme(k)).length;
        if (n) facts.push(n + ' on ' + C.CHANNELS[k].name.toLowerCase());
      });
      if (tier) facts.push('Climate Action Tier ' + tier + ' country');
      let html = '<div class="profile-head"><div class="section-label">Country page</div><h2>' + esc(name) + '</h2>' +
        '<p class="profile-facts">' + facts.map(esc).join(' &middot; ') + '</p></div>';
      if (tools.length) html += section('Tools and methods', '<div class="cards">' + tools.map(U.cardHTML).join('') + '</div>');
      if (pubs.length) html += section('Hand-picked publications', '<div class="rows">' + pubs.map(U.rowHTML).join('') + '</div>');
      if (more.length) {
        html += section('Research outputs on CGSpace', archiveListHTML(more, 8),
          'Open-access outputs filed under climate adaptation and mitigation whose CGSpace record names ' + esc(name) + ', newest first.');
      }
      if (stories.length) {
        html += section('Stories', '<div class="cards">' + stories.map(storyHTML).join('') + '</div>');
      }
      html += section('People', '<p class="profile-note">No one is listed for ' + esc(name) +
        ' yet. <a href="community.html">Join the community</a> to be listed here.</p>');
      out.innerHTML = html;
      out.hidden = false;
      Array.prototype.forEach.call(document.querySelectorAll('.placerow, .wm-link'), function (el) {
        el.classList.toggle('on', el.getAttribute('data-n') === name);
      });
      document.title = name + ' | Where we work | CGIAR Climate Hub';
      if (scroll) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function pick(e) {
      const el = e.target.closest ? e.target.closest('.placerow, .wm-link') : null;
      if (!el) return;
      e.preventDefault();
      const name = el.getAttribute('data-n');
      try { history.replaceState(null, '', placeHref(name)); } catch (err) { /* opened from a file: the address stays as it is */ }
      show(name, true);
    }
    mapHost.addEventListener('click', pick);
    listHost.addEventListener('click', pick);

    const asked = new URLSearchParams(location.search).get('c');
    if (asked && PLACES[asked]) show(asked, false);

    const reg = $('#placeRegional');
    if (reg) {
      const wide = H.all.filter(function (i) { return !i.countries.length; });
      reg.innerHTML = listHTML(wide, 8, U.cardHTML, 'cards');
      const n = $('#placeRegionalN');
      if (n) n.textContent = wide.length;
    }
  })();

  /* ---------- A thematic channel ---------- */
  (function channel() {
    const main = document.querySelector('main[data-channel]');
    if (!main) return;
    const key = main.getAttribute('data-channel'), ch = C.CHANNELS[key];
    if (!ch) return;
    const items = ALL.filter(inTheme(key));
    const tools = items.filter(picked).filter(function (i) { return i.type !== 'publication'; });
    const pubs = items.filter(picked).filter(function (i) { return i.type === 'publication'; }).sort(newestFirst);
    const more = items.filter(fromCGSpace).sort(newestFirst);
    const set = function (id, html) { const el = $(id); if (el) el.innerHTML = html; };

    set('#chCount', '<strong>' + tools.length + '</strong> tools and methods, <strong>' + pubs.length +
      '</strong> hand-picked publications and <strong>' + more.length + '</strong> recent outputs from CGSpace, across <strong>' +
      countriesIn(items).length + '</strong> countries.');
    set('#chTools', '<div class="cards">' + tools.map(U.cardHTML).join('') + '</div>');
    set('#chPubs', '<div class="rows">' + pubs.map(U.rowHTML).join('') + '</div>');
    set('#chArchive', archiveListHTML(more, 6));
    set('#chArchiveN', String(more.length));
    set('#chPlaces', chipsHTML(countriesIn(items), 14));
    const stories = (C.STORIES || []).filter(function (s) { return s.theme === key; });
    if (stories.length) set('#chStories', '<div class="cards">' + stories.map(storyHTML).join('') + '</div>');
  })();

  /* ---------- The feature channel ---------- */
  (function feature() {
    const host = $('#ftItems');
    if (!host) return;
    const items = ALL.filter(inFeature).sort(newestFirst);
    const tools = items.filter(picked).filter(function (i) { return i.type !== 'publication'; });
    const pubs = items.filter(function (i) { return i.type === 'publication'; });
    const count = $('#ftCount');
    if (count) {
      count.innerHTML = '<strong>' + items.length + '</strong> ' + (items.length === 1 ? 'item' : 'items') +
        ' on this site name ' + esc(C.FEATURE.label) + ', across <strong>' + countriesIn(items).length + '</strong> countries.';
    }
    host.innerHTML = (tools.length ? '<div class="cards" style="margin-bottom:18px">' + tools.map(U.cardHTML).join('') + '</div>' : '') +
      '<div class="rows">' + pubs.map(function (i) {
        return i.fromCGSpace ? featureRowHTML(i) : U.rowHTML(i);
      }).join('') + '</div>';
    const pl = $('#ftPlaces');
    if (pl) pl.innerHTML = chipsHTML(countriesIn(items));
  })();
  /* A CGSpace row that also says which channels the item sits in. */
  function featureRowHTML(item) {
    const chips = (item.themes || []).map(function (t) { return U.lensChip(t); }).join('');
    const meta = [item.kind, item.provider, item.year, item.countries.join(', ')].filter(Boolean).map(esc).join(' &middot; ');
    return '<a class="row" href="' + esc(item.url) + '" target="_blank" rel="noopener"><div class="row-main">' +
      '<div class="row-title">' + esc(item.title) + '</div><div class="row-meta">' + meta + '</div></div>' +
      (chips ? '<div class="row-side">' + chips + '</div>' : '') + '</a>';
  }

  /* ---------- Impact: stories and measured results ---------- */
  function storyHTML(s) {
    const meta = [s.centre, s.country].filter(Boolean).map(esc).join(' &middot; ');
    return '<a class="card" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
      '<div class="card-top">' + U.lensChip(s.theme) + '<span class="card-kind">Story</span></div>' +
      '<div class="card-title">' + esc(s.title) + '</div>' +
      '<div class="card-blurb">' + esc(s.summary) + '</div>' +
      '<div class="card-foot"><span>' + meta + '</span><span class="go">Read &#8599;</span></div></a>';
  }
  (function impact() {
    const st = $('#stories');
    if (st && (C.STORIES || []).length) {
      st.innerHTML = '<div class="cards">' + C.STORIES.map(storyHTML).join('') + '</div>';
    }
    const rs = $('#results');
    if (rs && (C.RESULTS || []).length) {
      rs.innerHTML = '<div class="resultgrid">' + C.RESULTS.map(function (r) {
        return '<div class="result"><span class="result-n">' + esc(r.figure) + '</span><span class="result-l">' + esc(r.label) +
          '</span><span class="result-src">' + (r.url ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.source) + '</a>' : esc(r.source)) +
          (r.date ? ', ' + esc(U.dmy(r.date)) : '') + '</span></div>';
      }).join('') + '</div>';
    }
  })();

  /* ---------- Community ---------- */
  (function community() {
    const ppl = $('#people');
    if (ppl && (C.PEOPLE || []).length) {
      ppl.innerHTML = '<div class="cards">' + C.PEOPLE.map(function (p) {
        return '<div class="card"><div class="card-top">' + (p.themes || []).map(U.lensChip).join('') + '</div>' +
          '<div class="card-title">' + esc(p.name) + '</div>' +
          '<div class="card-blurb">' + esc((p.topics || []).join(', ')) + '</div>' +
          '<div class="card-foot"><span>' + [p.centre, p.country].filter(Boolean).map(esc).join(' &middot; ') + '</span></div></div>';
      }).join('') + '</div>';
    }
    const centres = $('#centreLinks');
    if (centres) {
      centres.innerHTML = C.CENTRES.map(function (c) {
        return '<a class="centrelink" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.name) + ' <span aria-hidden="true">&#8599;</span></a>';
      }).join('');
    }
    /* The form keeps nothing: it writes an email in the visitor's own mail program. */
    const form = $('#joinForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const v = function (n) { return (form.elements[n] && form.elements[n].value || '').trim(); };
        const themes = Array.prototype.filter.call(form.querySelectorAll('input[name="theme"]'), function (c) { return c.checked; })
          .map(function (c) { return c.value; });
        const body = ['Name: ' + v('name'), 'Centre or organisation: ' + v('org'), 'Country: ' + v('country'),
          'Themes: ' + (themes.join(', ') || 'not given'), 'What I work on: ' + v('work'),
          'List me on the Community page: ' + (form.elements.listed.checked ? 'yes' : 'no')].join('\n');
        location.href = 'mailto:' + C.CONTACT + '?subject=' + encodeURIComponent('Join the CGIAR climate community') +
          '&body=' + encodeURIComponent(body);
        const done = $('#joinDone'); if (done) done.hidden = false;
      });
    }
  })();
})();
