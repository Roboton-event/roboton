# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static HTML sandbox for robota.ua UI built with the **santa** design system. There is no build step, package manager, linter or test suite.

- `index.html` is the start page. It's a static, desktop-only mock of the employer cabinet home. Its only link is the «Аналітика сторінки компанії» tile, which opens `analytics.html`.
- `analytics.html` is the company page analytics: views, interactions, vacancy transitions and seeker demographics (demo data). The «Покращити сторінку» button at the bottom opens `sidebar.html#improve`.
- `ui-kit.html` is a test page of UI items (buttons, fields, alerts, vacancy cards, typography, colors). It was `index.html` until the cabinet page took that name.
- Each page keeps its layout in an inline `<style>`. Shared styles come from `assets/santa-tokens.css`.
- `sidebar.html` is the company cabinet settings page. It has a side menu and the «Покращення сторінки» section. The menu has no analytics item: analytics opens only from the home page tile. Old `sidebar.html#stats` links redirect to `analytics.html`.
- `assets/` contains the files the page loads: `santa-tokens.css` and `logo-mark.png`.
- `.claude/skills/rua-design-system/` is the project skill holding the design-system canon. Load it before any visual work for robota.ua.

## Running

Serve the folder over HTTP. Opening a page file directly from a sandboxed (Flatpak/Snap) browser goes through a `/run/user/.../doc/` portal path, which exposes only that one file, so `assets/` fails to load and the page renders unstyled.

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123/. It serves `index.html`, the cabinet home. `.claude/launch.json` defines the same server as the `static` preview config.

The pages are also published as a claude.ai artifact shared with the organization (https://claude.ai/artifact/JfP9mMhKVyVHw3tCU85hD6). Its main page is `index.html`. To update it, republish `index.html` with these supporting files: `analytics.html`, `sidebar.html`, `assets/santa-tokens.css`, `assets/logo-mark.png` and `assets/cover-wheat.jpg`. Push and republish only after the user confirms.

`assets/cover-wheat.jpg` is «Wheat field sunset (Unsplash)» from Wikimedia Commons, CC0. It's the cover photo on the improved company page mock-up.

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
