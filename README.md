# Millproof website

A static multi-page site, plus an in-browser demo that runs on a fictional building project, fictional suppliers and sample certificates. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4338 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The fictional project, suppliers, eight deliveries and their certificates and weigh tests, the sample specification, and the checks: order and spec limits, heat-number match, weigh-check tolerance, identical-results pattern. No document is read and no AI runs: each certificate's contents are pre-set. |
| `src/assets/js/demo.js` | The `/demo` app, with three views:<ul><li>deliveries (`#/deliveries`, and `#/delivery/D01` to `D08`)</li><li>weigh check (`#/weigh`)</li><li>records (`#/records`), with search</li></ul>State is kept in `localStorage` under `millproof-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#certificate-reading`, `#spec-matching`, `#heat-traceability`, `#weigh-check`, `#pattern-flags`, `#records` |
| `/how-it-works/` | |
| `/solutions/` | `#contractors`, `#developers`, `#engineers`, `#dealers`, `#fabricators` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/deliveries`, `#/delivery/D01`…`D08`, `#/weigh`, `#/records` |
| `/contact/` | `?plan=site`, `volume`, `pilot` or `other` preselects "Interested in" |
| `/privacy/`, `/terms/` | |
| `/404.html` | Branded not-found page |

## The demo's numbers

- Nominal weight per metre is calculated, not looked up: `7850 × π × d² / 4 / 1,000,000` kg per metre for a bar of diameter `d` mm. A 16 mm bar is 1.578 kg/m; a 14 mm bar is 1.208 kg/m.
- The specification limits in `SPEC` (yield 460 MPa, ratio 1.08, elongation 12%, C 0.25%, S and P 0.05%, CEV 0.50) and the tolerances (±3.5, 4.5 or 6%) are samples for the demo. They are not copied from NIS 117, BS 4449 or any other standard, and the site says so.

## Rebuilding the share image

Edit `tools/og.html`, then render it with Edge or Chrome in headless mode:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 --screenshot=src/assets/img/og-image.png file:///<full path>/tools/og.html
```

The figures on the card match the demo's starting state; update both together.

## Deploying

`vercel.json` is set up for Vercel (`node build.mjs`, output `dist/`, trailing slashes). Any static host works: upload `dist/` and serve `404.html` for missing pages.
