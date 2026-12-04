// Кастомні дропдауни замість нативних <select> — спільні для sidebar.html і company.html.
// Нативний <select> лишається в DOM (прихований): форма, .value і подія change працюють як раніше.
// Вигляд — як на robota.ua [prod]: поле з радіусом 20px, список відкривається під ним в одній рамці.
// Тінь, висота пункту і максимальна висота списку — припущення, у дизайн-системі їх немає.
(() => {
  const CSS = `
  .dd { position: relative; display: block; width: 100%; }
  .dd > select { display: none !important; }
  .dd-btn { width: 100%; display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer;
    font-family: var(--rua-font); font-size: 16px; line-height: 20px; color: var(--rua-text); background: var(--rua-bg);
    border: 1px solid var(--rua-black-500); border-radius: var(--rua-radius-lg); padding: 13px 16px; }
  .dd-btn:focus-visible { outline: none; border-color: var(--rua-text); box-shadow: 0 0 0 1px var(--rua-text); }
  .dd-val { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .dd.is-ph .dd-val { color: var(--rua-text-secondary); }
  .dd-chev { flex: none; width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.5;
    stroke-linecap: round; stroke-linejoin: round; transition: rotate .15s; }
  .dd.open .dd-chev { rotate: 180deg; }
  .dd-list { position: absolute; left: 0; right: 0; top: 100%; z-index: 20; margin: 0; padding: 8px 0; list-style: none;
    max-height: 336px; overflow-y: auto; background: var(--rua-bg); border: 1px solid var(--rua-black-500); border-top: 0;
    border-radius: 0 0 var(--rua-radius-lg) var(--rua-radius-lg);
    box-shadow: 0 8px 16px color-mix(in srgb, var(--rua-black-800) 8%, transparent); }
  .dd-list:focus { outline: none; }                          /* фокус показує підсвічений пункт */
  .dd.open .dd-btn { border-color: var(--rua-black-500); box-shadow: none;
    border-radius: var(--rua-radius-lg) var(--rua-radius-lg) 0 0; border-bottom-color: var(--rua-black-200); }
  .dd-opt { padding: 10px 16px; font-size: 16px; line-height: 20px; color: var(--rua-text); cursor: pointer; }
  .dd-opt.is-active { background: var(--rua-black-100); }
  .dd-opt[aria-selected="true"] { font-family: var(--rua-font-bold); font-weight: var(--rua-weight-bold); }
  .dd-opt[aria-disabled="true"] { color: var(--rua-black-400); cursor: default; background: none; }

  /* Компактний варіант — фільтри-пігулки на сторінці компанії */
  .dd--pill { display: inline-block; width: auto; }
  .dd--pill .dd-btn { font-size: 14px; border-color: var(--rua-border); border-radius: var(--rua-radius-pill);
    padding: 8px 12px 8px 40px; gap: 6px; }
  .dd--pill .dd-chev { width: 16px; height: 16px; }
  .dd--pill .dd-list { top: calc(100% + 4px); right: auto; min-width: 100%; width: max-content; max-width: 320px;
    border-top: 1px solid var(--rua-black-500); border-radius: var(--rua-radius-lg); }
  .dd--pill.open .dd-btn { border-radius: var(--rua-radius-pill); border-color: var(--rua-text); }
  .dd--pill .dd-opt { font-size: 14px; padding: 8px 16px; }
  .dd--bare .dd-btn { background: transparent; border-color: transparent; }
  `;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));

  const CHEV = '<svg class="dd-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const proto = HTMLSelectElement.prototype;
  const desc = n => Object.getOwnPropertyDescriptor(proto, n);
  let uid = 0, openDd = null;

  function enhance(sel) {
    if (sel.closest('.dd')) return;
    const id = 'dd' + ++uid;
    const ph = sel.hasAttribute('data-placeholder');           // перший пункт — підказка, у списку його немає
    const name = sel.getAttribute('aria-label') || sel.closest('label')?.querySelector('.lbl')?.textContent.replace('*', '').trim() || '';

    const dd = document.createElement('div');
    dd.className = 'dd' + (sel.dataset.dd ? ' ' + sel.dataset.dd.split(' ').map(v => 'dd--' + v).join(' ') : '');
    sel.before(dd); dd.appendChild(sel);
    dd.insertAdjacentHTML('beforeend',
      `<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}">` +
      `<span class="dd-val"></span>${CHEV}</button><ul class="dd-list" role="listbox" id="${id}" tabindex="-1" hidden></ul>`);
    const btn = dd.querySelector('.dd-btn'), val = dd.querySelector('.dd-val'), list = dd.querySelector('.dd-list');
    if (name) list.setAttribute('aria-label', name);
    let active = -1;

    const sync = () => {
      const o = sel.options[sel.selectedIndex];
      const isPh = ph && sel.selectedIndex <= 0;
      val.textContent = o ? o.text : '';
      dd.classList.toggle('is-ph', isPh);
      btn.setAttribute('aria-label', isPh || !name ? (o?.text || name) : `${name}: ${o.text}`);
    };
    // Програмна зміна (sel.value = '') теж оновлює підпис
    for (const p of ['value', 'selectedIndex']) {
      const d = desc(p);
      Object.defineProperty(sel, p, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); sync(); } });
    }
    sel.focus = o => btn.focus(o);                               // переходи з «Покращення сторінки» фокусують поле

    const items = () => [...list.children];
    const enabled = i => items()[i] && items()[i].getAttribute('aria-disabled') !== 'true';
    function setActive(i) {
      items().forEach((li, k) => li.classList.toggle('is-active', k === i));
      active = i;
      if (i >= 0) { list.setAttribute('aria-activedescendant', items()[i].id); items()[i].scrollIntoView({ block: 'nearest' }); }
      else list.removeAttribute('aria-activedescendant');
    }
    function move(step) {
      const n = items().length; let i = active;
      for (let k = 0; k < n; k++) { i = (i + step + n) % n; if (enabled(i)) return setActive(i); }
    }
    function build() {
      list.innerHTML = '';
      [...sel.options].forEach((o, i) => {
        if (ph && i === 0) return;
        const li = document.createElement('li');
        li.className = 'dd-opt'; li.setAttribute('role', 'option'); li.id = `${id}-${i}`; li.dataset.i = i; li.textContent = o.text;
        li.setAttribute('aria-selected', String(i === sel.selectedIndex && !(ph && i === 0)));
        if (o.disabled) li.setAttribute('aria-disabled', 'true');
        list.appendChild(li);
      });
    }
    function open() {
      if (openDd && openDd !== close) openDd();
      build(); list.hidden = false; dd.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
      const cur = items().findIndex(li => li.getAttribute('aria-selected') === 'true');
      setActive(cur >= 0 ? cur : -1); if (active < 0) move(1);
      list.focus({ preventScroll: true }); openDd = close;
    }
    function close(refocus) {
      list.hidden = true; dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
      if (openDd === close) openDd = null;
      if (refocus) btn.focus();
    }
    function choose(i) {
      const li = items()[i]; if (!li || !enabled(i)) return;
      const idx = +li.dataset.i, changed = idx !== sel.selectedIndex;
      desc('selectedIndex').set.call(sel, idx);
      close(true); sync();
      if (changed) { sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); }
      sync();                                                    // обробник міг скинути значення
    }

    btn.addEventListener('click', e => { e.preventDefault(); list.hidden ? open() : close(true); });
    btn.addEventListener('keydown', e => { if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); open(); } });
    list.addEventListener('mousedown', e => e.preventDefault()); // фокус лишається на списку
    list.addEventListener('click', e => { e.preventDefault(); const li = e.target.closest('.dd-opt'); if (li) choose(items().indexOf(li)); });
    list.addEventListener('mousemove', e => { const li = e.target.closest('.dd-opt'); const i = items().indexOf(li); if (li && i !== active && enabled(i)) setActive(i); });
    list.addEventListener('keydown', e => {
      const k = e.key;
      if (k === 'ArrowDown') move(1);
      else if (k === 'ArrowUp') move(-1);
      else if (k === 'Home') { setActive(-1); move(1); }
      else if (k === 'End') { setActive(items().length); move(-1); }
      else if (k === 'Enter' || k === ' ') choose(active);
      else if (k === 'Escape') close(true);
      else if (k === 'Tab') { close(); return; }
      else if (k.length === 1) {                                 // перехід за першою літерою
        const n = items().length;
        for (let s = 1; s <= n; s++) { const i = (active + s) % n;
          if (enabled(i) && items()[i].textContent.toLowerCase().startsWith(k.toLowerCase())) { setActive(i); break; } }
      } else return;
      e.preventDefault();
    });
    list.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) close(); });
    sync();
  }

  document.addEventListener('pointerdown', e => { if (openDd && !e.target.closest('.dd.open')) openDd(); });
  const run = () => document.querySelectorAll('select:not([multiple])').forEach(enhance);
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
  window.enhanceSelect = enhance;
})();
