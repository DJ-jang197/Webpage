# STYLE.md
- Stack: Static HTML + Tailwind CSS Play CDN + vanilla JS (no build step; GitHub Pages with `.nojekyll`).
- Pages: `index.html` (single-page portfolio) and `calculator.html` (`css/Calculator_Styles.css`, `js/Calculator.js`).
- Fonts: Max 2 families: `Space Grotesk` (display/body/mono) and `Material Symbols Outlined` (icons; skip in letter-split).
- Colors: Light `#F5F7FA` / `#D3DCE8` / `#0F172A` / `#B43B09`; Dark `#0B0E14` / `#1C273A` / `#F1F5F9` / `#FB923C`; Projects navy `#142136` / `#1B2C46`.
- Controls: Shared `.ui-btn` (2.75rem tall, 0.375rem radius), `.ui-icon-btn` (2.75rem square), `.ui-card-link`; exceptions are hero CTAs, navbar icons, DJ platters, and hero scroll cue.
- Motion: Subtle CSS/JS scroll reveals, sticky Experience track, mandatory y scroll-snap (`overflow: clip` on sections); honor `prefers-reduced-motion`.
- Breakpoints: Clean down to 375px (`<400px` compact header, `640px` sm, `768px` md nav, `960px` mixer grid, `1280px`/`1536px` shell padding).
- Vibe & copy: Minimal, sharp, crosshair cursor; consistent `text-2xl font-semibold leading-snug` subheaders; use `:` instead of em dashes.
- Security: Zero secrets/API keys in client JS, no `innerHTML`/`eval` sinks, `rel="noopener noreferrer"` on external tabs; sanitize future dynamic HTML and rate-limit/protect any future form.
