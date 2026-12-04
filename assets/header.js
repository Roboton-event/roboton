// Хедер кабінету роботодавця, як на dev.robota.ua — спільний для всіх сторінок.
// Сторінка ставить порожній <header id="site-header"></header>, скрипт його заповнює.
// Працюють лише логотип (веде на головну index.html), меню акаунта і пункт «Налаштування» в ньому
// (веде на sidebar.html#profile).
// Решта пунктів — макет, вони нікуди не ведуть.
// Висота 60px, відступи й ширина меню 320px — з продакшену [prod]; тінь — припущення.
(() => {
  const host = document.getElementById('site-header');
  if (!host) return;

  const CSS = `
  .hdr { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; height: 60px; padding: 0 40px;
    background: var(--rua-bg); box-shadow: 0 2px 8px color-mix(in srgb, var(--rua-black-800) 8%, transparent); }
  .hdr .rua-icon { stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
  .hdr-apps { display: grid; place-items: center; width: 20px; color: var(--rua-black-500); margin-right: 10px; }
  .hdr-logo { display: block; margin-right: 10px; border-radius: 50%; }
  .hdr-logo img { display: block; width: 20px; height: 20px; }
  .hdr-logo:focus-visible { outline: 2px solid var(--rua-text); outline-offset: 2px; }
  .hdr-nav { display: flex; align-items: center; }
  .hdr-nav span { padding: 20px 10px; font-size: 16px; line-height: 20px; color: var(--rua-black-500); }
  .hdr-pub { display: inline-flex; align-items: center; gap: 10px; margin-left: 10px; padding: 10px 20px;
    font-family: var(--rua-font-bold); font-weight: var(--rua-weight-bold); font-size: 16px; line-height: 20px; color: var(--rua-black-500); }
  .hdr-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }
  .hdr-ico { position: relative; display: grid; place-items: center; width: 40px; height: 40px; color: var(--rua-black-500); }
  .hdr-ico b { position: absolute; top: 2px; right: 4px; min-width: 16px; height: 16px; padding: 0 4px; border-radius: var(--rua-radius-pill);
    background: var(--rua-red-600); color: var(--rua-white); font-family: var(--rua-font); font-weight: var(--rua-weight-regular);
    font-size: 10px; line-height: 16px; text-align: center; }
  .hdr-acc { position: relative; }
  .hdr-ava { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border-radius: 50%; cursor: pointer;
    border: 1px solid var(--rua-border); background: var(--rua-bg); color: var(--rua-primary);
    font-family: var(--rua-font-bold); font-weight: var(--rua-weight-bold); font-size: 18px; line-height: 1; }
  .hdr-ava:hover, .hdr-ava[aria-expanded="true"] { box-shadow: 0 0 0 4px var(--rua-red-200); }
  .hdr-ava:focus-visible { outline: 2px solid var(--rua-text); outline-offset: 2px; }
  .hdr-menu { position: absolute; right: 0; top: calc(100% + 16px); width: 320px; padding: 10px; display: flex; flex-direction: column; gap: 10px;
    background: var(--rua-bg); border-radius: var(--rua-radius-lg);
    box-shadow: 0 4px 24px color-mix(in srgb, var(--rua-black-800) 14%, transparent); }
  .hdr-menu[hidden] { display: none; }
  .hdr-card { display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: var(--rua-radius-lg); }
  .hdr-card--user { background: var(--rua-black-100); }
  .hdr-card--co { background: var(--rua-red-200); }
  .hdr-card .pic { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%;
    background: var(--rua-bg); color: var(--rua-black-500); }
  .hdr-card--co .pic { color: var(--rua-primary); font-family: var(--rua-font-bold); font-weight: var(--rua-weight-bold); font-size: 18px; }
  .hdr-card .txt { flex: 1; min-width: 0; }
  .hdr-card b { display: block; font-family: var(--rua-font-bold); font-weight: var(--rua-weight-bold); font-size: 14px; line-height: 18px;
    overflow: hidden; text-overflow: ellipsis; }
  .hdr-card small { display: block; font-size: 14px; line-height: 18px; color: var(--rua-text-secondary);
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .hdr-card--co > .rua-icon { color: var(--rua-black-500); }
  .hdr-links { list-style: none; margin: 0; padding: 0; }
  .hdr-links a, .hdr-links span.it { display: flex; align-items: center; gap: 10px; padding: 10px 10px; border-radius: var(--rua-radius-lg);
    font-size: 16px; line-height: 20px; color: var(--rua-text); text-decoration: none; }
  .hdr-links a:hover { background: var(--rua-black-100); }
  .hdr-links a:focus-visible { outline: 2px solid var(--rua-text); outline-offset: -2px; }
  .hdr-new { padding: 4px 8px; border-radius: var(--rua-radius-pill); border: 1px solid var(--rua-green-400);
    background: var(--rua-green-100); color: var(--rua-green-700); font-size: var(--rua-text-additional-size); line-height: 12px; }
  .hdr-out { border-top: 1px solid var(--rua-border); padding: 10px 0 0; }
  .hdr-out span.it { color: var(--rua-red-600); }
  @media (max-width: 760px) {
    .hdr { padding: 0 16px; }
    .hdr-nav, .hdr-pub { display: none; }
    .hdr-right { gap: 4px; }
  }
  `;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));

  const ic = (d, size = 20) => `<svg class="rua-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    apps: '<circle cx="5" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="5" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="19" r="1.6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    cart: '<path d="M3 4h2l2.4 11h10.8L21 7H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    help: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    cand: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5"/><path d="m15 9 2 2 4-4"/>',
    log: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h5"/><path d="M8 8h6M8 12h3"/><circle cx="17" cy="16" r="4"/><path d="M17 14v2l1.3 1"/>',
    serv: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="m9.5 14 2 2 3.5-3.5"/>',
    orders: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    out: '<path d="M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8"/><path d="M10 12h11M17 8l4 4-4 4"/>',
  };

  // Назва компанії — з профілю, якщо його вже зберігали в налаштуваннях; інакше демо «Колосок»
  let co = 'Колосок';
  try { co = JSON.parse(localStorage.getItem('roboton:company') || '{}').name || co; } catch {}
  const initial = co.trim().charAt(0).toUpperCase() || 'К';
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  host.className = 'hdr';
  host.innerHTML = `
    <span class="hdr-apps" title="Сервіси robota.ua">${ic(I.apps, 18)}</span>
    <a class="hdr-logo" href="index.html" title="На головну"><img src="assets/logo-mark.png" alt="robota.ua — на головну"></a>
    <nav class="hdr-nav" aria-label="Розділи кабінету"><span>Вакансії</span><span>Резюме</span><span>Послуги</span></nav>
    <span class="hdr-pub">${ic(I.plus)}Опублікувати</span>
    <div class="hdr-right">
      <span class="hdr-ico" title="Кошик">${ic(I.cart)}</span>
      <span class="hdr-ico" title="Сповіщення">${ic(I.bell)}<b aria-label="1 нове">1</b></span>
      <span class="hdr-ico" title="Підтримка">${ic(I.help)}</span>
      <div class="hdr-acc">
        <button type="button" class="hdr-ava" id="hdr-ava" aria-haspopup="true" aria-expanded="false" aria-controls="hdr-menu"
          aria-label="Меню акаунта">${esc(initial)}</button>
        <div class="hdr-menu" id="hdr-menu" hidden>
          <div class="hdr-card hdr-card--user"><span class="pic">${ic(I.user)}</span>
            <span class="txt"><b>Коваленко Олена Миколаївна</b></span></div>
          <div class="hdr-card hdr-card--co"><span class="pic">${esc(initial)}</span>
            <span class="txt"><b>${esc(co)}</b><small>hr@kolosok.ua</small></span>${ic(I.chev)}</div>
          <ul class="hdr-links">
            <li><a href="sidebar.html#profile" id="hdr-settings">${ic(I.gear)}Налаштування <span class="hdr-new">Нове</span></a></li>
            <li><span class="it">${ic(I.cand)}Кандидати</span></li>
            <li><span class="it">${ic(I.log)}Історія подій в кабінеті</span></li>
            <li><span class="it">${ic(I.serv)}Керування послугами</span></li>
            <li><span class="it">${ic(I.orders)}Історія замовлень</span></li>
          </ul>
          <ul class="hdr-links hdr-out"><li><span class="it">${ic(I.out)}Вийти з акаунту</span></li></ul>
        </div>
      </div>
    </div>`;

  const ava = host.querySelector('#hdr-ava'), menu = host.querySelector('#hdr-menu'), settings = host.querySelector('#hdr-settings');
  const toggle = (open, refocus) => {
    menu.hidden = !open; ava.setAttribute('aria-expanded', String(open));
    if (open) settings.focus(); else if (refocus) ava.focus();
  };
  ava.addEventListener('click', () => toggle(menu.hidden));
  settings.addEventListener('click', () => toggle(false));   // на sidebar.html змінюється лише хеш — меню треба закрити
  document.addEventListener('pointerdown', e => { if (!menu.hidden && !e.target.closest('.hdr-acc')) toggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) toggle(false, true); });
  // Tab за межі меню закриває його; клік поза меню закриває обробник pointerdown вище
  host.querySelector('.hdr-acc').addEventListener('focusout', e => {
    if (e.relatedTarget && !host.querySelector('.hdr-acc').contains(e.relatedTarget)) toggle(false);
  });
})();
