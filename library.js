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

  // Work out which characters use each lorebook (automatic)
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

  // Which universe? library.html?u=universe-1
  const content = $('#content');
  const key = new URLSearchParams(location.search).get('u') || Object.keys(D.universes)[0];
  const universe = D.universes[key];

  if (!universe) {
    content.append(el('p', 'empty', 'That universe does not exist.'));
    return;
  }
  document.title = universe.title + ' | Devil\u2019s Archives';

  // Build the page
  const sections = [];
  universe.sections.forEach((sec) => {
    const wrap = el('section', 'section');
    const head = el('div', 'heading heading--' + (sec.align === 'right' ? 'right' : 'left'));
    const h2 = el('h2', 'script', sec.title);
    const hr = el('hr');
    if (sec.align === 'right') head.append(hr, h2); else head.append(h2, hr);

    const row = el('div', 'row');
    const tiles = [];
    sec.items.forEach((id) => {
      const t = makeTile(id);
      if (t) { row.append(t); tiles.push(t); }
    });
    wrap.append(head, row);
    content.append(wrap);
    sections.push({ node: wrap, tiles });
  });

  function makeTile(id) {
    const item = lookup(id);
    if (!item) { console.warn('data.js: no character or lorebook with id', id); return null; }
    const kind = kindOf(id);
    const b = el('button', 'tile tile--' + kind);
    b.type = 'button';
    b.setAttribute('aria-label', item.name);
    b.dataset.search = [item.name, (item.tags || []).join(' '), item.brief, item.description]
      .join(' ').toLowerCase();

    const img = el('img');
    img.alt = ''; img.loading = 'lazy';
    setImg(img, item.image);

    const ov = el('div', 'tile__overlay');
    ov.append(
      el('h3', 'script tile__title', item.name),
      el('p', 'tile__brief', item.brief || ''),
      tagsList(item.tags, 4),
      el('p', 'caps tile__meta', metaLine(id))
    );
    b.append(img, ov, el('span', 'tile__caption caps', item.name));
    b.addEventListener('click', () => openItem(id));
    return b;
  }

  // Search
  const search = $('#search');
  const empty = $('#empty');
  search.addEventListener('input', () => {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    document.body.classList.toggle('searching', words.length > 0);
    let any = false;
    sections.forEach(({ node, tiles }) => {
      let visible = 0;
      tiles.forEach((t) => {
        const show = words.every((w) => t.dataset.search.includes(w));
        t.hidden = !show;
        if (show) visible++;
      });
      node.hidden = visible === 0;
      if (visible) any = true;
    });
    empty.hidden = any;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== search && !$('#modal').open) {
      e.preventDefault(); search.focus();
    }
  });

  // Pop-up
  const modal = $('#modal');
  const base = () => location.pathname + location.search;

  function openItem(id) {
    const item = lookup(id);
    if (!item) return;
    const kind = kindOf(id);

    setImg($('#m-img'), item.image);
    $('#m-img').alt = item.name;
    $('#m-kind').textContent = kind === 'character' ? 'Character card' : 'Lorebook';
    $('#m-name').textContent = item.name;
    $('#m-meta').textContent = metaLine(id);

    const tags = $('#m-tags');
    tags.replaceChildren(...(item.tags || []).map((t) => el('li', null, t)));

    const desc = $('#m-desc');
    desc.replaceChildren(
      ...String(item.description || item.brief || '')
        .split(/\n\s*\n/).filter(Boolean).map((p) => el('p', null, p))
    );

    // Related: lorebooks a character uses, or characters that use a lorebook
    const relIds = kind === 'character' ? (item.lorebooks || []) : (usedBy[id] || []);
    const related = $('#m-related');
    related.hidden = relIds.length === 0;
    $('#m-related-title').textContent = kind === 'character' ? 'Lorebooks used' : 'Used by';
    $('#m-chips').replaceChildren(
      ...relIds.filter(lookup).map((rid) => {
        const c = el('button', 'chip', lookup(rid).name);
        c.type = 'button';
        c.addEventListener('click', () => openItem(rid));
        return c;
      })
    );

    // Buttons
    const actions = $('#m-actions');
    actions.replaceChildren();
    const link = (label, href, cls, download) => {
      const a = el('a', 'btn ' + cls, label);
      a.href = href;
      if (download) a.download = href.split('/').pop();
      else { a.target = '_blank'; a.rel = 'noopener'; }
      actions.append(a);
    };
    if (item.janitorUrl) link('View on JanitorAI', item.janitorUrl, '', false);
    if (item.cardFile)   link('Download card', item.cardFile, 'btn--solid', true);
    if (item.jsonFile)   link('Download JSON', item.jsonFile, 'btn--solid', true);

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
