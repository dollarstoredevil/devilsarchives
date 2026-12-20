(() => {
  const D = window.LIBRARY;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const FALLBACK = 'assets/placeholder.svg';

  // Which characters use each lorebook (worked out automatically)
  const usedBy = {};
  Object.keys(D.characters).forEach((id) => {
    (D.characters[id].lorebooks || []).forEach((lb) => {
      (usedBy[lb] = usedBy[lb] || []).push(id);
    });
  });

  const lookup = (id) => D.characters[id] || D.lorebooks[id];
  const kindOf = (id) => (D.characters[id] ? 'character' : 'lorebook');
  const metaLine = (id) =>
    kindOf(id) === 'character'
      ? plural((D.characters[id].lorebooks || []).length, 'lorebook')
      : 'Used by ' + plural((usedBy[id] || []).length, 'character');

  const tagsList = (tags, max) => {
    const ul = el('ul', 'tags');
    (tags || []).slice(0, max || 99).forEach((t) => ul.append(el('li', null, t)));
    return ul;
  };
  const setImg = (img, src) => {
    img.onerror = () => { img.onerror = null; img.src = FALLBACK; };
    img.src = src || FALLBACK;
  };
  const base = () => location.pathname + location.search;

  // Which universe? library.html?u=universe-1
  const content = $('#content');
  const keys = Object.keys(D.universes);
  const key = new URLSearchParams(location.search).get('u') || keys[0];
  const universe = D.universes[key];

  // Universe tabs
  $('#tabs').append(...keys.map((k) => {
    const a = el('a', 'tab', D.universes[k].title);
    a.href = 'library.html?u=' + k;
    if (k === key) a.setAttribute('aria-current', 'page');
    return a;
  }));

  if (!universe) {
    $('#page-title').textContent = 'Not found';
    $('#page-sub').textContent = 'That universe does not exist. Pick one above.';
    $('.search').hidden = true;
    return;
  }

  document.title = universe.title + ' | Devil\u2019s Archives';
  $('#page-title').textContent = universe.title;

  const ids = [...new Set(universe.sections.flatMap((s) => s.items))].filter(lookup);
  const nChars = ids.filter((i) => kindOf(i) === 'character').length;
  const nBooks = ids.length - nChars;
  $('#page-sub').textContent = [
    nChars ? plural(nChars, 'character') : '',
    nBooks ? plural(nBooks, 'lorebook') : ''
  ].filter(Boolean).join('  ·  ');

  // Build sections
  const sections = [];
  let total = 0;
  universe.sections.forEach((sec) => {
    const wrap = el('section', 'section');
    const items = sec.items.filter(lookup);
    const kind = items.length ? kindOf(items[0]) : 'character';

    const head = el('div', 'section-head');
    head.append(
      el('h2', null, sec.title),
      el('span', 'rule'),
      el('span', 'eyebrow', plural(items.length, kind))
    );

    const grid = el('div', 'grid grid--' + kind);
    const tiles = items.map((id) => makeTile(id));
    grid.append(...tiles);
    total += tiles.length;

    wrap.append(head, grid);
    content.append(wrap);
    sections.push({ node: wrap, tiles });
  });

  function makeTile(id) {
    const item = lookup(id);
    const a = el('a', 'tile tile--' + kindOf(id));
    a.href = base() + '#' + id;
    a.dataset.search = [item.name, (item.tags || []).join(' '), item.brief, item.description]
      .join(' ').toLowerCase();

    const img = el('img');
    img.alt = ''; img.loading = 'lazy';
    setImg(img, item.image);

    const ov = el('div', 'tile__overlay');
    ov.append(
      el('p', 'tile__brief', item.brief || ''),
      tagsList(item.tags, 4),
      el('p', 'tile__meta', metaLine(id))
    );

    const media = el('div', 'tile__media');
    media.append(img, ov);
    a.append(media, el('span', 'tile__name', item.name));
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      openItem(id);
    });
    return a;
  }

  // Search
  const search = $('#search');
  const empty = $('#empty');
  const count = $('#result-count');
  search.addEventListener('input', () => {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    sections.forEach(({ node, tiles }) => {
      let visible = 0;
      tiles.forEach((t) => {
        const show = words.every((w) => t.dataset.search.includes(w));
        t.hidden = !show;
        if (show) visible++;
      });
      node.hidden = visible === 0;
      shown += visible;
    });
    empty.hidden = shown > 0;
    count.textContent = words.length ? `Showing ${shown} of ${total}` : '';
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== search && !$('#modal').open) {
      e.preventDefault(); search.focus();
    }
  });

  // Pop-up
  const modal = $('#modal');

  function openItem(id) {
    const item = lookup(id);
    if (!item) return;
    const kind = kindOf(id);

    setImg($('#m-img'), item.image);
    $('#m-img').alt = item.name;
    $('#m-kind').textContent = kind === 'character' ? 'Character card' : 'Lorebook';
    $('#m-name').textContent = item.name;
    $('#m-meta').textContent = metaLine(id);
    $('#m-tags').replaceChildren(...(item.tags || []).map((t) => el('li', null, t)));
    $('#m-desc').replaceChildren(
      ...String(item.description || item.brief || '')
        .split(/\n\s*\n/).filter(Boolean).map((p) => el('p', null, p))
    );

    // Lorebooks a character uses, or characters that use a lorebook
    const relIds = (kind === 'character' ? (item.lorebooks || []) : (usedBy[id] || [])).filter(lookup);
    $('#m-related').hidden = relIds.length === 0;
    $('#m-related-title').textContent = kind === 'character' ? 'Lorebooks used' : 'Used by';
    $('#m-chips').replaceChildren(...relIds.map((rid) => {
      const c = el('button', 'chip', lookup(rid).name);
      c.type = 'button';
      c.addEventListener('click', () => openItem(rid));
      return c;
    }));

    // Buttons: the first download is the main one
    const actions = $('#m-actions');
    actions.replaceChildren();
    const add = (label, href, cls, download) => {
      const a = el('a', 'btn ' + cls, label);
      a.href = href;
      if (download) a.download = href.split('/').pop();
      else { a.target = '_blank'; a.rel = 'noopener'; }
      actions.append(a);
    };
    if (item.cardFile) add('Download card', item.cardFile, 'btn--primary', true);
    if (item.jsonFile) add('Download JSON', item.jsonFile, item.cardFile ? '' : 'btn--primary', true);
    if (item.janitorUrl) add('View on JanitorAI ↗', item.janitorUrl, '', false);

    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    history.replaceState(null, '', base() + '#' + id);
  }

  $('#m-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => history.replaceState(null, '', base()));

  // Open straight from a shared link, e.g. library.html?u=standalone#char-1
  const hash = location.hash.slice(1);
  if (hash && lookup(hash)) openItem(hash);
})();







(() => {
  // Header gets a blurred background once you scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Fade sections in as they appear
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }
})();
