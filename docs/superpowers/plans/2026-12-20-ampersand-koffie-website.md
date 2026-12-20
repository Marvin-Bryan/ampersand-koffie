# Ampersand Koffie Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Static website for Ampersand Koffie: menu, a separate Manual Brew section with story page, a cart that sends the order to WhatsApp, and light/dark modes in the logo's colors.

**Architecture:** Plain HTML/CSS/vanilla JS ES modules, no build step. Pure logic (cart, validation, WhatsApp message) lives in `js/order.js`, which has no DOM access and is unit-tested with `node --test`. DOM wiring lives in `js/app.js`. Data and settings live in `js/menu.js` and `js/config.js`, so the owner can edit them.

**Tech Stack:** HTML5, CSS custom properties, ES modules, Node 18+ `node:test` for tests, Google Fonts (Patrick Hand + Nunito).

**Spec:** `docs/PRD-ampersand-koffie.md`

## Global Constraints

- Light: bg `#FEF2BD`, surface `#FFFFFF`, text `#694828`, primary button bg `#694828` / text `#FEF2BD`, accent `#694828`.
- Dark: bg `#000000`, surface `#111111` with a thin white border, text `#FFFFFF`, primary button bg `#FFFFFF` / text `#000000`, accent `#FEF2BD`.
- Logo: `assets/logo-light.webp` in light mode, `assets/logo-dark.webp` in dark mode.
- First visit uses `prefers-color-scheme`. The user's choice is saved in `localStorage` key `ak-theme`.
- Cart is saved in `localStorage` key `ak-cart`.
- The "Pesan Disini" link is `https://wa.me/<CONFIG.waNumber>?text=` + encoded `Halo Ampersand Koffie, saya mau pesan`.
- All UI copy is in Bahasa Indonesia. Prices are formatted as `Rp 25.000` (dot as thousands separator).
- Mobile-first. The layout must not scroll horizontally at 360px.
- Images are placeholders: a CSS block with a ☕ or bean icon and the product name.

## Review Focus

1. Delivery chosen but address empty → send is blocked and an error shows next to the address field.
2. Special characters in notes/name (`&`, `#`, newline, emoji) → arrive intact in WhatsApp (`encodeURIComponent`).
3. Same item with different variants (Latte Es vs Latte Panas) → shown as separate lines and never merged.
4. Corrupt or old `ak-cart` in localStorage (bad JSON, item id no longer in menu) → the cart loads as empty or drops the stale item, with no crash.
5. Qty reduced to 0 → the line is removed, and the total and floating badge update.

---

### Task 1: Data, config, order logic (tested)

**Files:**
- Create: `site/js/config.js`, `site/js/menu.js`, `site/js/order.js`, `site/tests/order.test.mjs`, `site/package.json` (`{"type":"module","scripts":{"test":"node --test tests/"}}`)

**Interfaces:**
- Produces `config.js`: `export const CONFIG = { waNumber: '6281234567890', address, hours, instagram, mapsEmbedUrl }` (placeholders).
- Produces `menu.js`: `export const MENU = [{ id, name, category: 'utama'|'manual', desc, price, variants: string[], origin?, process?, notes? }]`. Utama: `latte`, `honey-latte`, `kopi-susu` (variants `['Es - Gula normal','Es - Gula kurang']`), `americano`, each with variants `['Panas','Es']` unless stated otherwise. Manual: `gayo-wine`, `puntang-fullwash`, `cikuray-semiwash`, variants `['V60 Panas','Japanese Iced']`. Placeholder prices are 25000 for utama and 35000 for manual.
- Produces `order.js`:
  - `formatRupiah(n: number) -> string`
  - `addItem(cart, id, variant) -> cart` (increments if same id+variant)
  - `setQty(cart, id, variant, qty) -> cart` (qty ≤ 0 removes the line)
  - `cartTotal(cart, menu) -> number`
  - `loadCart(raw: string|null, menu) -> cart` (handles bad JSON and unknown ids)
  - `validate(cart, form) -> { ok: boolean, errors: { [field]: string } }`. `form = { name, method: 'ambil'|'antar', address, time, notes }`
  - `buildMessage(cart, form, menu) -> string` (exact format in PRD §4.4)
  - `waLink(number, text) -> string`
  - cart shape: `[{ id, variant, qty }]`

- [ ] **Step 1: Write failing tests** in `tests/order.test.mjs`:
  - `formatRupiah(125000) === 'Rp 125.000'`
  - addItem twice with the same id+variant → qty 2. Different variant → 2 lines.
  - setQty to 0 → line removed.
  - cartTotal of 2×latte + 1×gayo-wine === 85000
  - `loadCart('not json', MENU)` → `[]`. `loadCart('[{"id":"ghost","variant":"Es","qty":1}]', MENU)` → `[]`
  - validate: empty cart → `errors.cart`. Missing name → `errors.name`. method `antar` + empty address → `errors.address`. Missing time → `errors.time`. A valid form → `ok: true`
  - buildMessage contains `'1. Latte (Es) x2 — Rp 50.000'`, `'Total: Rp 85.000'`, `'Nama: Budi'`, `'Cara: Diantar'`, and ends with `'(Dikirim dari website Ampersand Koffie)'`. The address line is omitted when method is `ambil`.
  - `waLink('628', 'A & B #1\nok')` === `'https://wa.me/628?text=' + encodeURIComponent('A & B #1\nok')`
- [ ] **Step 2:** Run `cd site && npm test`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement `config.js`, `menu.js` (with descriptions from PRD §4.2 and short origin/process/notes from PRD §5), and `order.js`.
- [ ] **Step 4:** Run `npm test`. Expected: all pass.
- [ ] **Step 5:** Commit.

### Task 2: Theme + layout shell + styles

**Files:**
- Create: `site/index.html`, `site/css/style.css`, `site/js/theme.js`, `site/assets/logo-light.webp`, `site/assets/logo-dark.webp` (copied from the user's uploads)

**Interfaces:**
- Produces `theme.js`: `initTheme(): void`. It sets `document.documentElement.dataset.theme = 'light'|'dark'`, wires `#theme-toggle`, and swaps `img.logo` src.
- Produces section ids used by Task 3: `#beranda`, `#menu`, `#manual-brew`, `#pesan`, `#lokasi`. Containers `#menu-grid`, `#manual-grid`, `#cart-list`, `#cart-total`, `#order-form`, `#cart-fab`.
- Produces CSS classes `.card`, `.placeholder-img`, `.btn`, `.btn-primary`, `.btn-wa` and CSS variables `--bg --surface --text --primary --primary-text --accent --border`.

- [ ] **Step 1:** Build the index.html skeleton following PRD §4: header nav, "Pesan Disini" links (header, hero, footer), hero, sections, the visible WA number in the footer, and meta/OG tags.
- [ ] **Step 2:** Write style.css with theme variables for `[data-theme=light|dark]` (Global Constraints). Fonts are Patrick Hand for headings and Nunito for body. The manual-brew section gets an inverted/darker band so it reads as separate.
- [ ] **Step 3:** Write theme.js and add an inline `<head>` snippet that sets data-theme before paint to avoid a flash.
- [ ] **Step 4: Verify:** use Playwright to screenshot 360px and 1280px in both themes. Expected: no horizontal scroll (`scrollWidth <= innerWidth`), the logo swaps, and the toggle persists after reload.
- [ ] **Step 5:** Commit.

### Task 3: Menu rendering, cart UI, WhatsApp send

**Files:**
- Create: `site/js/app.js`
- Modify: `site/index.html` (script tag)

**Interfaces:**
- Consumes: everything in Task 1, plus ids/classes from Task 2.

- [ ] **Step 1:** Render MENU into `#menu-grid` and `#manual-grid`. Each card has a variant `<select>` and a `+ Tambah` button. Manual cards also show origin, process, notes, and a "Baca ceritanya" link to `manual-brew.html#<id>`.
- [ ] **Step 2:** Render the cart (−/+ and remove buttons, total), persist it to `ak-cart`, and keep the `#cart-fab` count badge visible only when the cart is non-empty.
- [ ] **Step 3:** Build the form with radio ambil/antar (the address field shows only for antar), a time select ("Secepatnya" + 30-minute slots 08:00–21:00), and notes. On submit, run `validate`, show inline errors, or on success `window.open(waLink(...))`, then show the success notice with a "Kosongkan keranjang" button. Add the note "Ongkir dikonfirmasi via WhatsApp".
- [ ] **Step 4: Verify with Playwright:** add Latte Es ×2 and Gayo V60, choose antar without an address → error visible. Fill the address → the intercepted `window.open` URL decodes to a message containing the expected lines. Reload → the cart persists.
- [ ] **Step 5:** Commit.

### Task 4: Manual brew story page

**Files:**
- Create: `site/manual-brew.html`

- [ ] **Step 1:** Create the page with the same header, footer, and theme. It has three sections with ids `gayo-wine`, `puntang-fullwash`, `cikuray-semiwash`, each using the story copy from PRD §5 (Asal → Proses/Prestasi → Rasa → Kenapa kami memilihnya). Remove the ⚠️ markers in the public copy and keep the owner-verification items as HTML comments. Each section has a "Pesan biji ini" button linking to `index.html#manual-brew`.
- [ ] **Step 2: Verify:** screenshot both themes at 360px. Anchor links from index cards land on the correct section.
- [ ] **Step 3:** Commit. Add `site/README.md` explaining how to edit `config.js`/`menu.js` and deploy (Netlify drag-and-drop / GitHub Pages).
