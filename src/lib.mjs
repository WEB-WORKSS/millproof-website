// Shared layout, icons and product visuals for the Millproof site build.
import { CUSTOMER, PROJECT, TODAY, SPEC, SUPPLIERS, DELIVERIES, byId, freshState, weigh, flags, status, totals, statusChip, certTable, weighCard, flagList, registerRows, nominalMass, twins, f2, f3, pct, tonnes } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
  factory: '<path d="M3 21V10l6 4V10l6 4V6l6-3v18z"/><path d="M7 17h2M12 17h2M17 17h2"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a ribbed bar with a check ---------------- */
export const LOGO_SVG = '<rect width="32" height="32" rx="8" fill="#141d2b"/><path d="M6 21 21 6" stroke="#c9d6ea" stroke-width="4.4" stroke-linecap="round"/><path d="M8.5 15.1l3.4 3.4M11.7 11.9l3.4 3.4M14.9 8.7l3.4 3.4" stroke="#141d2b" stroke-width="1.3"/><path d="M17.5 22.5l3.2 3.2 6-7" fill="none" stroke="#f26b1d" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>';
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${LOGO_SVG}</svg>`;
}
const wordmark = '<span class="wordmark">Mill<b>proof</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Know your material before it hits the floor. ${esc(c.name)} checks steel mill certificates, heat numbers and site weigh tests before reinforcing bar is used, starting with construction in ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? (c.founders.some((f) => /founder/i.test(f.title)) ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : `<p>Led by ${founderLine(c)}.</p>`) : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#certificate-reading">Certificate reading</a></li><li><a href="/product/#spec-matching">Order &amp; spec matching</a></li><li><a href="/product/#heat-traceability">Heat-number traceability</a></li><li><a href="/product/#weigh-check">Site weigh check</a></li><li><a href="/product/#pattern-flags">Pattern flags</a></li><li><a href="/product/#records">Audit-ready records</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#contractors">Contractors</a></li><li><a href="/solutions/#developers">Developers</a></li><li><a href="/solutions/#engineers">Engineers &amp; quantity surveyors</a></li><li><a href="/solutions/#dealers">Steel dealers</a></li><li><a href="/solutions/#fabricators">Fabricators</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. It is not a standards body or a testing laboratory and is not connected to or endorsed by SON, COREN or any steel mill. Its findings are for your engineer to review; the decision to use any steel stays with your team. The demo runs on a fictional project, suppliers, certificates and a sample specification.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Know your material before it hits the floor.',
    description: 'Millproof is building software that checks steel before it is used: it reads supplier mill test certificates, compares chemistry, strength and heat numbers with the purchase order and the project specification, records site weigh checks of reinforcing bar against its nominal weight per metre, and keeps a searchable record of every delivery and decision. It is starting with construction steel in Nigeria.',
    ...(c.founders.length ? { [c.founders.some((f) => /founder/i.test(f.title)) ? 'founder' : 'employee']: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#141d2b">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Check your next steel delivery with us', text = 'We are looking for contractors, developers and steel dealers in Nigeria to run our checks on real deliveries and certificates, and tell us what we miss.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-accent" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const ST = freshState();
const mock = (title, lbl, body) => `<div class="mock" role="img" aria-label="${esc(lbl)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const delHead = (d) => `<div class="site-head"><span class="site-no">${d.id}</span><div><b>Y${d.size} bar, ${tonnes(d.t)}</b><span class="reg">${esc(SUPPLIERS[d.sup].name)} · ${d.po} · heat on tag ${esc(d.tag)}</span></div></div>`;

export function counts() {
  const rows = registerRows(ST);
  const n = (k) => rows.filter((x) => x.status === k).length;
  return { rows, t: totals(ST), hold: n('hold'), review: n('review'), ready: n('ready') };
}

export function heroCard() {
  const { rows, t, hold } = counts();
  const top = rows.filter((r) => r.status === 'hold').slice(0, 5);
  return mock(`${PROJECT.name} · steel deliveries`, `Sample check of ${DELIVERIES.length} fictional reinforcing-steel deliveries, ${tonnes(t.t)} in total: ${hold} on hold because a check failed, ${t.open} findings open.`,
    `<div class="counts"><div class="c-n"><b>${tonnes(t.t)}</b><span>${DELIVERIES.length} deliveries</span></div><div class="c-r"><b>${hold}</b><span>on hold</span></div><div class="c-g"><b>${t.open}</b><span>findings open</span></div></div>
    <ul class="site-list">${top.map(({ d, fs, status: s }) => `<li><span><b>${d.id} · Y${d.size} · ${esc(SUPPLIERS[d.sup].name)}</b><span class="meta">${esc(fs.find((f) => f.level === 'fail').title)}</span></span><span class="num">${tonnes(d.t)}</span>${statusChip(s)}</li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">Fictional project, suppliers and certificates; sample specification.</p>`);
}

export function certVisual() {
  const d = byId('D04');
  return mock('Certificate vs. order &amp; spec', `Sample certificate for fictional delivery D04: yield strength ${d.cert.ys} MPa against a sample minimum of ${SPEC.yieldMin} MPa.`,
    `${delHead(d)}${certTable(d)}`);
}

export function heatVisual() {
  const d = byId('D02');
  return mock('Heat-number traceability', `Sample delivery D02: the bundle tag shows heat ${d.tag} but the certificate shows heat ${d.cert.heat}.`,
    `${delHead(d)}<div class="twin"><div class="card-mini"><span class="reg">Tag on the bundles</span><b class="mono">${esc(d.tag)}</b></div><div class="card-mini bad"><span class="reg">Certificate ${esc(d.cert.no)}</span><b class="mono">${esc(d.cert.heat)}</b></div></div><div class="mt-1">${flagList(d, ST)}</div>`);
}

export function weighVisual() {
  const d = byId('D03'), w = weigh(d, ST);
  return mock('Site weigh check', `Sample weigh check on fictional delivery D03, labelled Y16: ${f3(w.m)} kg per metre against a nominal ${f3(w.nom)}, ${pct(w.dev)}, which matches a bar about ${w.dia.toFixed(1)} mm across.`,
    `${delHead(d)}${weighCard(d, ST)}`);
}

export function dupVisual() {
  const a = byId('D06'), b = twins(a)[0];
  const tbl = (d) => `<table class="ledger cost"><caption class="sr-only">Results on certificate ${esc(d.cert.no)}</caption><thead><tr><th scope="col">${d.id} · Y${d.size}</th><th scope="col">${esc(d.cert.heat)}</th></tr></thead><tbody>
    <tr><th scope="row">C · Mn</th><td>${f2(d.cert.C)} · ${f2(d.cert.Mn)}</td></tr><tr><th scope="row">S · P</th><td>${f3(d.cert.S)} · ${f3(d.cert.P)}</td></tr><tr><th scope="row">Yield · tensile</th><td>${d.cert.ys} · ${d.cert.ts}</td></tr><tr><th scope="row">Elongation</th><td>${d.cert.el}%</td></tr></tbody></table>`;
  return mock('Pattern check', `Two fictional certificates from different heats, ${a.cert.heat} and ${b.cert.heat}, with identical chemistry and test results.`,
    `<div class="twin">${tbl(a)}${tbl(b)}</div><div class="mt-1">${flagList(a, ST)}</div>`);
}

export function registerVisual() {
  const { rows } = counts();
  return mock('Material register', `Sample material register for ${DELIVERIES.length} fictional deliveries: heat number, certificate, weigh check and status for each.`,
    `<table class="ledger cost"><caption class="sr-only">Sample material register</caption><thead><tr><th scope="col">Delivery · heat</th><th scope="col">Status</th></tr></thead><tbody>${rows.map(({ d, w, status: s }) => `<tr class="${s === 'hold' ? 'flag' : ''}"><th scope="row">${d.id} · Y${d.size}<span class="reg">${esc(d.tag)} · ${d.cert ? esc(d.cert.no) : 'no certificate'} · ${w.n ? pct(w.dev) : 'not weighed'}</span></th><td>${statusChip(s)}</td></tr>`).join('')}</tbody></table>`);
}

export { CUSTOMER, PROJECT, TODAY, SPEC, SUPPLIERS, DELIVERIES, nominalMass, f3, tonnes };
