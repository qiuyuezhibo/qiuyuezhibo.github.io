(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const menu = document.querySelector('.menu');
  const links = byId('links');
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.hidden = false;
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  const showSection = () => {
    for (const link of links.querySelectorAll('a')) {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    const target = byId(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  };
  showSection();
  window.addEventListener('hashchange', showSection);

  const papers = Array.from(byId('papers').children);
  const filter = byId('filter');
  const expand = byId('expand');
  const visible = 5;
  let expanded = false;
  function filterPapers() {
    const keywords = filter.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const entry of papers) {
      const text = entry.textContent.toLowerCase();
      entry.hidden = !keywords.every(word => text.includes(word)) ||
        (!keywords.length && !expanded && count >= visible);
      if (!entry.hidden) count++;
    }
    expand.hidden = keywords.length > 0 || papers.length <= visible;
    expand.textContent = expanded ? 'Show fewer publications' : 'Show all ' + papers.length + ' publications';
    expand.setAttribute('aria-expanded', String(expanded));
    byId('matches').textContent = count ? count + ' of ' + papers.length + ' papers' : 'No matching papers. Try a different title, venue or year.';
  }
  expand.addEventListener('click', () => {
    expanded = !expanded;
    filterPapers();
    if (!expanded) byId('publications').scrollIntoView();
  });
  filter.hidden = false;
  filter.addEventListener('input', filterPapers);
  filterPapers();

  const section = byId('visitors');
  if (!section) return;
  const endpoint = section.dataset.service + '/api/map';
  const key = 'exclude-page-views';
  const optOut = byId('opt-out');
  const preference = byId('preference');
  const signalled = navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' || window.doNotTrack === '1';
  try {
    optOut.checked = signalled || localStorage.getItem(key) === 'yes';
  } catch {
    optOut.checked = true;
  }
  if (signalled) {
    optOut.disabled = true;
    preference.textContent = 'Your browser has requested exclusion.';
  }
  optOut.addEventListener('change', () => {
    try {
      if (optOut.checked) localStorage.setItem(key, 'yes');
      else localStorage.removeItem(key);
      preference.textContent = 'Preference saved.';
    } catch {
      preference.textContent = 'Storage is disabled. Visits are excluded while this setting is unavailable.';
    }
  });

  const state = byId('map-state');
  const globe = byId('world');
  const tip = byId('tooltip');
  const ranking = byId('countries');
  const svg = (tag, attrs) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
    return element;
  };
  function drawMap(shapes, entries) {
    const labels = typeof Intl.DisplayNames === 'function'
      ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
    const paths = new Map();
    for (const [code, shape] of Object.entries(shapes)) {
      if (!shape.d) continue;
      const path = svg('path', { d: shape.d });
      paths.set(code, path);
      globe.append(path);
    }
    const peak = Math.max(1, ...entries.map(row => row.views));
    const total = entries.reduce((sum, row) => sum + row.views, 0);
    byId('summary').textContent = total.toLocaleString('en') + (total === 1 ? ' page view' : ' page views') +
      ' · ' + entries.length + (entries.length === 1 ? ' location' : ' locations');
    state.hidden = entries.length > 0;
    state.textContent = 'No location data for this period yet.';

    let active = null;
    function clear() {
      if (active) active.forEach(el => el.classList.remove('chosen'));
      tip.hidden = true;
      active = null;
    }
    const dots = [];
    for (const { country: code, views } of entries) {
      const name = labels?.of(code) || code;
      const item = document.createElement('li');
      const button = document.createElement('button');
      const number = document.createElement('b');
      button.type = 'button';
      number.textContent = views.toLocaleString('en');
      button.append(name + ' ', number);
      item.append(button);
      ranking.append(item);
      const shape = shapes[code];
      if (!shape) { button.disabled = true; continue; }
      const path = paths.get(code);
      path?.classList.add('visited');
      const dot = svg('circle', { class: 'marker', cx: shape.x, cy: shape.y, r: 5 + 6 * Math.sqrt(views / peak) });
      dots.push(dot);
      const elements = [button, dot, path].filter(Boolean);
      function highlight() {
        clear();
        active = elements;
        elements.forEach(el => el.classList.add('chosen'));
        tip.textContent = name + ' · ' + number.textContent;
        tip.hidden = false;
        const width = globe.clientWidth;
        const margin = tip.offsetWidth / 2;
        tip.style.left = Math.max(margin, Math.min(width - margin, shape.x * width / 960)) + 'px';
        tip.style.top = (shape.y * globe.clientHeight / 470 - 10) + 'px';
      }
      for (const el of elements) {
        el.addEventListener('pointerenter', highlight);
        el.addEventListener('pointerleave', clear);
        el.addEventListener('click', highlight);
      }
      button.addEventListener('focus', highlight);
      button.addEventListener('blur', clear);
    }
    globe.append(...dots);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') clear(); });
    document.addEventListener('pointerdown', e => { if (!active?.some(el => el.contains(e.target))) clear(); });
  }

  async function readJSON(url, timeout, init = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, {
        ...init, credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      if (!response.ok) throw new Error('Request failed');
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function pageViews() {
    const count = location.origin === section.dataset.site && !optOut.checked &&
      !/bot\b|spider|crawler|preview/i.test(navigator.userAgent);
    if (count) {
      let hint = '';
      try {
        const geo = await readJSON('https://get.geojs.io/v1/ip/geo.json', 2500);
        if (/^[A-Z]{2}$/.test(geo.country_code) && typeof geo.city === 'string' && geo.city !== 'Unknown') {
          hint = geo.country_code + '\n' + geo.city.slice(0, 96);
        }
      } catch { /* Cloudflare can still count the country when GeoJS is blocked. */ }
      if (!optOut.checked) {
        try {
          return await readJSON(endpoint, 5500, { method: 'POST', body: hint, keepalive: true });
        } catch { /* Only retry the read, never a write. */ }
      }
    }
    return readJSON(endpoint, 5500);
  }

  async function startMap() {
    const [shapes, data] = await Promise.allSettled([
      readJSON('/assets/geo/world.json', 8000), pageViews()
    ]);
    const valid = data.status === 'fulfilled' && Array.isArray(data.value?.countries);
    const entries = valid ? data.value.countries.filter(row =>
      /^[A-Z]{2}$/.test(row.country) && Number.isSafeInteger(row.views) && row.views > 0
    ) : [];
    drawMap(shapes.status === 'fulfilled' ? shapes.value : {}, entries);
    if (!valid) {
      byId('summary').textContent = 'Page views by country or region';
      state.textContent = 'Visitor statistics are temporarily unavailable.';
    }
    if (shapes.status === 'rejected') globe.parentElement.hidden = true;
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', startMap, { once: true });
  else startMap();
})();
