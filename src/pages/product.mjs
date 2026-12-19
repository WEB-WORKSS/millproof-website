import { icon, esc, badge, ctaBand, certVisual, heatVisual, weighVisual, dupVisual, registerVisual } from '../lib.mjs';
import { URLS, LIMIT_NOTE } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 06</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When you'd use it:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: certificate reading, spec matching, heat traceability, weigh checks, pattern flags and records',
  crumb: 'Product',
  description: `The ${c.name} product in detail: mill certificate reading, order and specification matching, heat-number traceability, site weigh checks for reinforcing bar, pattern flags and an audit-ready material register. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Six checks. <em>One decision on every delivery.</em></h1>
    <p class="lede">${c.name} is software for the engineers, quality managers and buyers who decide whether steel can be used. All six parts below are in development and have not been used by a real company yet. The visuals on this page come from the in-browser demo: a fictional project, fictional suppliers and a sample specification.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0"><b>What ${esc(c.name)} isn't.</b> ${esc(LIMIT_NOTE)} The limits in the demo are samples; in the product, your engineer enters the limits from the project's specification, and ${esc(c.name)} shows which limits each check used.</p></div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container features">
    ${F('certificate-reading', 1, 'Certificate reading', 'dev',
      `<p>Site staff photograph the mill test certificate on delivery, or forward the PDF the supplier sent. ${c.name} reads the certificate number, mill, heat number, grade, bar size, chemistry and mechanical test results, whatever the layout, and turns them into one structured record.</p><p>Every value links back to where it was found on the original, so an engineer can check any reading in one click. Fields that are blank or unreadable are shown as such, never guessed.</p>`,
      'mill certificates have no standard layout, and many arrive as scans or phone photos. Nobody can check what they cannot easily read.',
      'on every delivery, before the bundles are stacked.',
      certVisual())}
    ${F('spec-matching', 2, 'Order &amp; spec matching', 'dev',
      `<p>Each value is compared with the purchase order (grade, size, quantity) and with the limits your engineer enters for the project: minimum yield strength, tensile-to-yield ratio, elongation, maximum carbon, sulphur, phosphorus and carbon equivalent.</p><p>${c.name} does not copy any standard's text. The limits come from your specification, and each finding says which limit it used.</p>`,
      'a low yield strength or a high carbon equivalent can sit on page two of a scanned certificate. Fixed comparisons catch it every time.',
      'as soon as the certificate is read.',
      `<div class="notice neutral">${icon('scale')}<p class="mb-0">The certificate table above, under <a class="text-link" href="#certificate-reading">Certificate reading</a>, shows matching at work: each line compared with the order or the sample specification, with a yield strength below the minimum flagged.</p></div>`)}
    ${F('heat-traceability', 3, 'Heat-number traceability', 'dev',
      `<p>Each bundle of bar carries a tag with the heat number of the steel it was rolled from. ${c.name} reads the tag and the certificate and links them. A certificate with a different heat number, a tag with none, or a delivery with no certificate at all puts the steel on hold.</p><p>Every heat is then traceable to where it was used, for the life of the building.</p>`,
      'a certificate only means something if it describes the steel on site. A mismatched heat number may mean the paperwork belongs to another batch.',
      'on delivery, and whenever a client or inspector asks where a batch went.',
      heatVisual())}
    ${F('weigh-check', 4, 'Site weigh check', 'dev',
      `<p>Cut a sample from a bundle, measure its length and weigh it. ${c.name} divides the weight by the length and compares it with the nominal weight per metre for the size on the label, calculated from the bar's diameter. If the bar is lighter than your tolerance allows, it is thinner than its label says, and ${c.name} shows the diameter it actually matches.</p><p>It needs a tape measure and a scale, and it works even when there is no certificate.</p>`,
      `dealers and regulators in Nigeria have warned publicly about substandard rods (<a class="text-link" href="${URLS.union}" rel="noopener" target="_blank">Sahara Reporters, Feb 2026</a>; <a class="text-link" href="${URLS.son}" rel="noopener" target="_blank">AllAfrica, Sep 2024</a>). A forged certificate can look perfect; a bar's weight can't be forged.`,
      'on every delivery, and again on any batch that looks or feels wrong.',
      weighVisual())}
    ${F('pattern-flags', 5, 'Pattern flags', 'dev',
      `<p>${c.name} compares each certificate with every other it has seen on the project. Identical results on different heats, values that are impossible or suspiciously round, and blank fields that should hold a test result are flagged for a question to the mill.</p><p>A pattern flag is a reason to ask, not proof of fraud. Your engineer decides what to do with it.</p>`,
      `falsified test certifications do happen at real mills, as the 2017 Kobe Steel scandal showed (<a class="text-link" href="${URLS.kobe}" rel="noopener" target="_blank">Steel Market Update</a>). Copied results are one of the few signs a forged certificate leaves.`,
      'automatically, across every certificate on a project.',
      dupVisual())}
    ${F('records', 6, 'Audit-ready records', 'dev',
      `<p>Every delivery, certificate, tag photo, weigh test, finding and decision is kept in one material register per project, with who did what and when. Search it by heat number, supplier, certificate or delivery.</p><p>When an engineer clears a finding, the reason is recorded with it. When steel is released or rejected, that is recorded too.</p>`,
      'when a client, a lender or an investigator asks what went into a building, the answer should take minutes, not a week in the site office.',
      'for client hand-over, audits, and any question after a failure.',
      registerVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Certificate reading</th><td>${badge('dev')}</td><td>Demo, with eight pre-set sample certificates; no document is read</td></tr>
          <tr><th scope="row">Order &amp; spec matching</th><td>${badge('dev')}</td><td>Demo, with a sample specification</td></tr>
          <tr><th scope="row">Heat-number traceability</th><td>${badge('dev')}</td><td>Demo</td></tr>
          <tr><th scope="row">Site weigh check</th><td>${badge('dev')}</td><td>Demo, with a form to log weigh tests</td></tr>
          <tr><th scope="row">Pattern flags</th><td>${badge('dev')}</td><td>Demo, identical-results check only</td></tr>
          <tr><th scope="row">Audit-ready records</th><td>${badge('dev')}</td><td>Demo, with a searchable register and activity log</td></tr>
          <tr><th scope="row">Links to ERP and procurement systems</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Lab-test tracking for deliveries on hold</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Plate, pipe and section steel for fabricators</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
