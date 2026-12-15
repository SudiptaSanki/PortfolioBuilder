/* ============================================================
   Previewer — builds 24 cards from the registry, mounts each one
   lazily, and exposes the three drop-in snippets per card.
   ============================================================ */

import { components, groups } from './src/registry.js';

const host = document.getElementById('groups');
const instances = new Map();
const cards = [];

const pad = (n) => String(n).padStart(2, '0');

function stackName(key) {
  return key === 'htmlCssJs' ? 'HTML + CSS + JS' : key === 'tailwind' ? 'Tailwind' : 'React / JSX';
}

function buildCard(mod, index) {
  const { meta, code } = mod;

  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.slug = meta.slug;

  const stage = document.createElement('div');
  stage.className = 'card__stage';

  const mount = document.createElement('div');
  mount.className = 'card__mount';
  stage.appendChild(mount);

  const body = document.createElement('div');
  body.className = 'card__body';

  const title = document.createElement('h3');
  title.className = 'card__title';
  const num = document.createElement('span');
  num.className = 'card__num';
  num.textContent = pad(index + 1);
  const name = document.createElement('span');
  name.textContent = meta.name;
  const slug = document.createElement('span');
  slug.className = 'card__slug';
  slug.textContent = meta.slug;
  title.append(num, name, slug);

  const blurb = document.createElement('p');
  blurb.className = 'card__blurb';
  blurb.textContent = meta.blurb;

  const tabs = document.createElement('div');
  tabs.className = 'card__tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', meta.name + ' stacks');

  const keys = ['htmlCssJs', 'tailwind', 'reactJsx'];
  const buttons = keys.map((key, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tab';
    button.dataset.stack = key;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', 'false');
    button.setAttribute('aria-controls', 'code-' + meta.slug);
    button.textContent = stackName(key);
    tabs.appendChild(button);
    return button;
  });

  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'tab tab--replay';
  replay.textContent = 'Replay';
  replay.setAttribute('aria-label', 'Replay ' + meta.name);
  tabs.appendChild(replay);

  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'tab tab--copy';
  copy.textContent = 'Copy';
  tabs.appendChild(copy);

  const panel = document.createElement('pre');
  panel.className = 'card__code';
  panel.id = 'code-' + meta.slug;
  panel.tabIndex = 0;
  panel.setAttribute('role', 'tabpanel');
  const codeEl = document.createElement('code');
  panel.appendChild(codeEl);

  body.append(title, blurb, tabs, panel);
  card.append(stage, body);
  host.appendChild(card);

  let active = 'htmlCssJs';
  let open = false;

  const paint = () => {
    buttons.forEach((button) => {
      button.setAttribute('aria-selected', button.dataset.stack === active && open ? 'true' : 'false');
    });
    panel.classList.toggle('is-open', open);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const same = active === button.dataset.stack && open;
      active = button.dataset.stack;
      open = !same;
      codeEl.textContent = code[active];
      panel.scrollTop = 0;
      paint();
    });
  });

  const select = (key, shouldOpen) => {
    active = key;
    open = shouldOpen;
    codeEl.textContent = code[active];
    paint();
  };

  copy.addEventListener('click', async () => {
    if (!open) select('htmlCssJs', true);
    const text = code[active];
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-9999px';
      document.body.appendChild(area);
      area.select();
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      area.remove();
    }
    copy.textContent = ok ? 'Copied' : 'Select above';
    copy.classList.add('is-copied');
    window.setTimeout(() => {
      copy.textContent = 'Copy';
      copy.classList.remove('is-copied');
    }, 1400);
  });

  replay.addEventListener('click', () => {
    const current = instances.get(meta.slug);
    if (current) {
      current.destroy();
      instances.delete(meta.slug);
    }
    mountOne(entry);
  });

  const entry = { card, slug: meta.slug, mount, stage, mod, select, get active() { return active; }, get open() { return open; } };
  cards.push(entry);
  return entry;
}

function mountOne(entry) {
  if (instances.has(entry.slug)) return;
  try {
    const instance = entry.mod.mount(entry.mount, {});
    instances.set(entry.slug, instance);
  } catch (error) {
    console.error('[preview] mount failed for ' + entry.slug, error);
  }
}

function groupComponents(group) {
  return components.filter((mod) => mod.meta.group === group.name);
}

groups.forEach((group, groupIndex) => {
  const section = document.createElement('section');
  section.className = 'group';
  section.id = group.id;

  const head = document.createElement('div');
  head.className = 'group__head';

  const indexEl = document.createElement('span');
  indexEl.className = 'group__index';
  indexEl.textContent = group.index;

  const nameEl = document.createElement('h2');
  nameEl.className = 'group__name';
  nameEl.textContent = group.name;

  const noteEl = document.createElement('p');
  noteEl.className = 'group__note';
  noteEl.textContent = group.note;

  const countEl = document.createElement('span');
  countEl.className = 'group__count';
  const list = groupComponents(group);
  countEl.textContent = pad(list.length) + ' PIECES';

  head.append(indexEl, nameEl, noteEl, countEl);
  section.appendChild(head);

  const grid = document.createElement('div');
  grid.className = 'grid';
  list.forEach((mod) => {
    const globalIndex = components.indexOf(mod);
    grid.appendChild(buildCard(mod, globalIndex).card);
  });
  section.appendChild(grid);

  host.appendChild(section);

  // Lazy mount within a generous margin, so cards are alive before they land.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const found = cards.find((item) => item.card === entry.target);
        if (found) mountOne(found);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '420px 0px' });
    cards.slice(-list.length).forEach((entry) => observer.observe(entry.card));
  } else {
    cards.forEach(mountOne);
  }
});

function mountAll() {
  cards.forEach(mountOne);
}

function mountCard(slug) {
  const entry = cards.find((item) => item.slug === slug);
  if (entry) mountOne(entry);
  return instances.get(slug) || null;
}

function destroyCard(slug) {
  const instance = instances.get(slug);
  if (!instance) return false;
  instance.destroy();
  instances.delete(slug);
  return true;
}

function unmountAll() {
  instances.forEach((instance) => instance.destroy());
  instances.clear();
}

window.__ghostPack = {
  components: components.length,
  groups: groups.length,
  cards,
  instances,
  mountAll,
  mountCard,
  destroyCard,
  unmountAll,
  get mounted() { return instances.size; }
};
