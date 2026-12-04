# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static HTML sandbox for robota.ua UI built with the **santa** design system. There is no build step, package manager, linter or test suite.

- `index.html` is the start page. It's a static mock of the employer cabinet home. Like the real one, it adapts to the window: 4 tile columns on wide screens, 2 on narrow ones. Two tiles are links: «Аналітика сторінки компанії» opens `analytics.html`, and «Інформація про компанію» opens `sidebar.html#profile`. Under the greeting, a grey «Сторінка компанії заповнена на 50%» banner has a «Покращити сторінку» button that opens `sidebar.html#improve`, and «Більше не показувати», which hides it until the page is reloaded.
- `analytics.html` is the company page analytics: views, interactions, vacancy transitions and seeker demographics (demo data). A period picker under the title (presets plus two date fields) limits the range to 1 January — 31 December of the current year. Demo numbers are generated per day from a fixed seed, days from today onward have no data, and the chart groups by day, week or month depending on the range length. The «Покращити сторінку» button at the bottom opens `sidebar.html#improve`.
- `ui-kit.html` is a test page of UI items (buttons, fields, alerts, vacancy cards, typography, colors). It was `index.html` until the cabinet page took that name.
- Each page keeps its layout in an inline `<style>`. Shared styles come from `assets/santa-tokens.css`.
- `sidebar.html` is the company cabinet settings page. It has a side menu and two sections, picked by the URL hash: `#profile` is «Інформація про компанію», and any other hash shows «Покращення сторінки». The profile section follows the real cabinet page (dev.robota.ua/my/settings/profile). Each block also has a «Вплив на перегляди» note, and those ratings are demo assumptions. The menu has no analytics item: analytics opens from the home page tile and from the «Аналітика сторінки компанії» button at the bottom of «Рекомендації щодо покращення». Old `sidebar.html#stats` links redirect to `analytics.html`.
- `company.html` is the public company page, modelled on dev.robota.ua/company8396910: cover, logo, benefits, awards, description, photos, contacts, vacancies with filters, and a vacancy subscription card (demo, sends nothing). The button-link next to «Профіль компанії на сайті» in `sidebar.html#profile` opens it in a new tab. Before that, the form fields are saved to `localStorage` under `roboton:company`. Images are passed as `blob:` URLs, which work only while the settings tab is open. Without saved data the page shows the «Колосок» demo. Empty blocks are hidden, as on the real site.
- `brand.html` is a simplified desktop-only copy of dev.robota.ua/my/services/brand («Розвиток бренду»): texts, prices and «Купити» buttons without illustrations. The buttons are a demo and order nothing. The «Дізнатися про брендування» button in the banner on `sidebar.html#profile` opens it.
- `assets/` contains the files the pages load: `santa-tokens.css`, `logo-mark.png`, `benefit-icons.js`, `dropdown.js` and `header.js`. `benefit-icons.js` holds the benefit icons and the storage key. `dropdown.js` replaces every `<select>` with a custom dropdown styled like robota.ua; the native select stays hidden in the DOM, so `.value` and `change` keep working. Mark a select whose first option is a hint with `data-placeholder`, and pick a compact variant with `data-dd="pill"` (add `bare` for no border). `sidebar.html` and `company.html` load both scripts; `analytics.html` loads only `dropdown.js`. `header.js` draws the cabinet header from dev.robota.ua on every page into an empty `<header id="site-header">`. Only the logo, which opens `index.html`, and the account menu with its «Налаштування» item, which opens `sidebar.html#profile`, work. The other header items are a static mock.
- `.claude/skills/rua-design-system/` is the project skill holding the design-system canon. Load it before any visual work for robota.ua.

## Running

Serve the folder over HTTP. Opening a page file directly from a sandboxed (Flatpak/Snap) browser goes through a `/run/user/.../doc/` portal path, which exposes only that one file, so `assets/` fails to load and the page renders unstyled.

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123/. It serves `index.html`, the cabinet home. `.claude/launch.json` defines the same server as the `static` preview config.

The pages are also published as a claude.ai artifact shared with the organization (https://claude.ai/artifact/JfP9mMhKVyVHw3tCU85hD6). Its main page is `index.html`. To update it, republish `index.html` with these supporting files: `analytics.html`, `sidebar.html`, `company.html`, `brand.html`, `assets/santa-tokens.css`, `assets/logo-mark.png`, `assets/benefit-icons.js`, `assets/dropdown.js`, `assets/header.js` and `assets/cover-wheat.jpg`. Push and republish only after the user confirms.

`assets/cover-wheat.jpg` is «Wheat field sunset (Unsplash)» from Wikimedia Commons, CC0. No page uses it any more. The «Покращена сторінка» tab is now built from the «Інформація про компанію» fields: empty fields get sample text marked «Приклад», and missing images are replaced by SVG illustrations in the token colours: team, office, meeting and workplace scenes, a city-skyline cover, and the first letter of the name as the logo.

## Design-system source of truth

- **Canonical tokens are the CSS code block inside `.claude/skills/rua-design-system/SKILL.md`.** `assets/santa-tokens.css` is extracted from that block. The skill's own `assets/santa-tokens.css` and `reference/santa-design-system.md` are older snapshots: they lack the `rua-h*` / `rua-t-*` classes and some variables. Don't copy them into the project.
- To regenerate the project stylesheet from the skill:
  ```bash
  awk '/^```css$/{f=1;next} /^```$/{if(f){exit}} f' .claude/skills/rua-design-system/SKILL.md > assets/santa-tokens.css
  ```
- Use `--rua-*` variables and `rua-*` classes. Don't hardcode hex values.
- SKILL.md marks some values `[prod]`: radii and button/card/input components were observed on the live robota.ua site and aren't official. Spacing, grids, shadows and dark theme aren't defined by the design system at all. Mark any such value as an assumption.
- Graphik isn't bundled, so pages fall back to Arial unless the font is installed locally.
- UI copy is in Ukrainian and follows the spelling and typography rules in SKILL.md §10–11: `«»` quotes, ` — ` dashes, `40 грн`, `+380 67 123 45 67`.

## Repo notes

- `.claude/settings.local.json` is personal and gitignored.
- Remote: `git@github.com:antypenko-petro/roboton.git`, default branch `main`. Clone and push over SSH, because HTTPS has no stored credentials on this machine.
