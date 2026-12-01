# Editable site copy

Edit these files to change texts. You do **not** need to touch `.ts` / `.astro` for normal updates.

## Pages (Markdown)

| Page | Files |
|------|--------|
| **Sobre mí / About** | `pages/about.de.md` · `.en.md` · `.es.md` |
| **Contacto** (intro) | `pages/contact.de.md` · `.en.md` · `.es.md` |
| **Precios** (intro) | `pages/pricing.*.md` |
| **Gracias** | `pages/danke.*.md` |
| **Impressum / Legal notice** | `pages/legal.*.md` |
| **AGB / Terms** | `pages/terms.*.md` |
| **Datenschutz / Privacy** | `pages/privacy.*.md` |

## Structured JSON

| What | File |
|------|------|
| Nav, home, form labels, gallery, reviews badge | `ui.json` |
| SEO titles + descriptions + visible H1s | `meta.json` |
| Price packages + FAQ | `pricing.json` |
| English LinkedIn landing page (`/en/linkedin-headshots-bern/`) | `landing-linkedin.json` |

## Prices

Every package price on the site (pricing page, home, contact form, landing page, structured data) comes from `price` in `pricing.json`. In `pages/*.md`, the FAQ answers, `meta.json` descriptions and `landing-linkedin.json` → `description`, write `{chf:professional-portrait}`, `{chf:personal-branding}` or `{chf:teams}` instead of typing the amount; it becomes e.g. `CHF 150`. `priceFrom: true` shows the price as "Ab / From / Desde".

## Not here (on purpose)

| What | Where |
|------|--------|
| Address, phone, email, CHE | `src/data/contact.json` (business data) |
| About portrait | `src/assets/contact/javi.webp` |
| Contact portrait | `src/assets/contact/portrait.webp` |
| Photos | `src/content/projects/*/images/` |

## Languages

Every text has three values: `de`, `en`, `es`. Change all three when you edit.

When a text lists languages, always use the order German, English, Spanish (e.g. "Deutsch, Englisch & Spanisch" · "German, English & Spanish" · "alemán, inglés y español").

## Markdown tips

- Use `## Heading` for section titles
- Use `- item` for lists
- Links: `[text]({{contact}})` or `[Eventos]({{events}})`
- Buttons: `<a href="{{contact}}" class="button">…</a>`

Link tokens: `{{home}}` `{{portraits}}` `{{portfolio}}` `{{pricing}}` `{{about}}` `{{contact}}` `{{events}}` `{{privacy}}` `{{terms}}` `{{legal}}`

Business tokens (from `src/data/contact.json`): `{{business_name}}` `{{owner}}` `{{address}}` `{{email}}` `{{phone}}` `{{che}}` `{{legal_form}}` `{{mwst}}`

## After editing

```bash
git add .
git commit -m "Update copy"
git push
```

GitHub Actions rebuilds the site.
