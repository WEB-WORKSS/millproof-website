import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, certVisual, weighVisual, dupVisual, registerVisual } from '../lib.mjs';
import { STATS, SIGNALS, SOURCE_NOTE, LIMIT_NOTE } from './shared.mjs';

export const statLinks = (s) => (s.url ? `Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>` : esc(s.source));

export default (c) => ({
  path: '/',
  title: `${c.name}: know your material before it hits the floor`,
  description: `${c.name} is building software that checks reinforcing steel before it is used: mill certificates against the order and the specification, heat numbers against the bundle tags, and site weigh checks against the bar size. Starting with construction in Nigeria. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Know your material <em>before it hits the floor.</em></h1>
      <p class="lede">${c.name} checks every steel delivery before it goes into a building. It reads the supplier's mill certificate, compares it with your order and your engineer's specification, matches the heat number to the bundle tags, and records a site weigh check that shows whether a bar is as thick as its label says. Your engineer reviews only what fails.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional Lagos building site with eight steel deliveries.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('building')}Contractors</li>
      <li>${icon('layers')}Developers</li>
      <li>${icon('ruler')}Engineers &amp; quantity surveyors</li>
      <li>${icon('truck')}Steel dealers</li>
      <li>${icon('factory')}Fabricators</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Every certificate read</b><p>PDFs, scans and phone photos. ${badge('dev')}</p></div>
      <div class="hl"><b>Every value checked</b><p>Against the order and the specification. ${badge('dev')}</p></div>
      <div class="hl"><b>Every heat traced</b><p>From certificate to bundle tag. ${badge('dev')}</p></div>
      <div class="hl"><b>Every bar weighed</b><p>A sample from each delivery, on site. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>Steel arrives with paperwork. <em>Nobody has time to check it.</em></h2>
      <p class="lede">A site takes delivery after delivery of reinforcing bar. Some come with a mill certificate, some don't. Reading each certificate against the order takes an engineer's time, and a bar that is thinner than its label looks the same as one that isn't.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">${statLinks(s)}</span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Why now</span><h2>The warnings are public. <em>The checks are still manual.</em></h2><p class="lede">Dealers, regulators and buyers have all said substandard and mislabelled steel is a problem. ${esc(c.name)} turns that concern into a routine check on every delivery.</p></div>
    <div class="grid g-2">
      ${SIGNALS.map((r) => `<div class="card reveal"><h3>${esc(r.title)}</h3><p class="muted">${esc(r.text)}</p><p class="small mb-0">${statLinks(r)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From trusting the paperwork <em>to checking it.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Certificates are filed, not read.</span></li>
        <li>${icon('x')}<span>Heat numbers are rarely matched to the bundles.</span></li>
        <li>${icon('x')}<span>Steel with no certificate goes in anyway.</span></li>
        <li>${icon('x')}<span>Nobody weighs a sample to check the size.</span></li>
        <li>${icon('x')}<span>When a client asks, the records are hard to find.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Every certificate read and checked within minutes.</span></li>
        <li>${icon('check')}<span>Heat numbers matched to the tags on delivery.</span></li>
        <li>${icon('check')}<span>Missing certificates put the steel on hold.</span></li>
        <li>${icon('check')}<span>A weigh check logged for every delivery.</span></li>
        <li>${icon('check')}<span>One searchable record per project.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Six checks, one release decision.</h2><p class="lede">All six are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#certificate-reading"><div class="ico">${icon('doc')}</div><h3>Certificate reading</h3><p class="muted">Mill test certificates in any layout turned into structured data: heat, grade, size, chemistry, strength.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#spec-matching"><div class="ico c">${icon('scale')}</div><h3>Order &amp; spec matching</h3><p class="muted">Each value compared with the purchase order and the limits your engineer sets.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#heat-traceability"><div class="ico">${icon('tag')}</div><h3>Heat-number traceability</h3><p class="muted">Each certificate linked to the bundles it covers; missing or mismatched heats flagged.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#weigh-check"><div class="ico c">${icon('ruler')}</div><h3>Site weigh check</h3><p class="muted">Weigh a measured sample; ${esc(c.name)} compares its weight per metre with the size on the label.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#pattern-flags"><div class="ico">${icon('copy')}</div><h3>Pattern flags</h3><p class="muted">Blank fields, impossible values and identical results across different heats.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#records"><div class="ico c">${icon('folder')}</div><h3>Audit-ready records</h3><p class="muted">Every delivery, certificate, weigh test and decision in one searchable register.</p><span class="arrow-link">More</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From the truck <em>to the formwork.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Receive</h3><p>Photo the certificate and the bundle tags.</p></li>
      <li><h3>Read</h3><p>The certificate becomes structured data.</p></li>
      <li><h3>Weigh</h3><p>A measured sample, weighed on site.</p></li>
      <li><h3>Check</h3><p>Order, spec, heat, weight and patterns.</p></li>
      <li><h3>Release</h3><p>Your engineer clears findings, then releases or rejects.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Site weigh check</span>
      <h2>Labelled Y16. <em>Weighs like 14 mm.</em></h2>
      <p class="lede">A bar's weight per metre is fixed by its diameter. Cut a sample, measure it, weigh it: if it is lighter than the size on the label allows, it is thinner too. It is the one check that works even when the paperwork is missing or forged.</p>
      <a class="arrow-link" href="/demo/#/delivery/D03">See a weigh check in the demo</a>
    </div>
    <div class="reveal">${weighVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${certVisual()}</div>
    <div>
      <span class="label">Order &amp; spec matching</span>
      <h2>Every value on the certificate, <em>against the order.</em></h2>
      <p class="lede">Grade, size, yield and tensile strength, elongation and chemistry, each compared with the purchase order and the limits your engineer enters for the project. A low yield strength on page two of a scanned certificate is easy to miss by eye.</p>
      <a class="arrow-link" href="/product/#spec-matching">How matching will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Pattern flags</span>
      <h2>Two heats, <em>one set of results.</em></h2>
      <p class="lede">Separate heats of steel do not give identical test results to the last digit. When two certificates do, one may have been copied. ${esc(c.name)} compares every certificate it has seen on a project and flags the pattern for a question to the mill.</p>
      <a class="arrow-link" href="/demo/#/delivery/D06">See the pattern in the demo</a>
    </div>
    <div class="reveal">${dupVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How sites check steel today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of checking reinforcing steel</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">File the paperwork</th><th scope="col">Lab tests on samples</th><th scope="col">General document-AI tools</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Reads every certificate on every delivery</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Checks values against your order and spec</th><td>${no()}</td><td>${part('For the samples tested')}</td><td>${part('Needs setting up')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Matches heat numbers to bundle tags</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Catches undersized bar with no certificate</th><td>${no()}</td><td>${yes()}</td><td>${no()}</td><td class="col-us">${yes('By weigh check')}</td></tr>
          <tr><th scope="row">Tests the steel itself</th><td>${no()}</td><td>${yes()}</td><td>${no()}</td><td class="col-us">${no()}</td></tr>
          <tr><th scope="row">Keeps one searchable record per project</th><td>${part('On paper')}</td><td>${part('Lab reports')}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. Laboratory testing is the definitive check and ${esc(c.name)} is meant to sit alongside it: it tells you which deliveries to send for testing. ${esc(c.name)}'s column describes the product being built. ${esc(LIMIT_NOTE)}</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads. <em>Your engineer decides.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads certificates in any layout, including scans and photos.</li><li>Maps each mill's field names to one format.</li><li>Explains each finding in plain words.</li><li>Drafts the question to the supplier for your review.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Decide pass or fail: fixed rules on your spec do.</li><li>Invent a value that is not on the certificate.</li><li>Release or reject steel: your engineer does.</li><li>Replace a laboratory test.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${registerVisual()}<p class="mock-caption">Every status traces back to a certificate line, a weigh test or a decision.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Your project records stay yours.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your company</h3><p class="muted">Certificates, orders and supplier names are visible only to the people you invite.</p></div>
      <div class="card reveal"><div class="ico c">${icon('ban')}</div><h3>Never sold or shared</h3><p class="muted">Your data is not shared with suppliers or other customers, or used to train AI models.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">Data protection under the Nigeria Data Protection Act 2023 will be reviewed with advisers before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Not decided yet</h3><p class="for">Pilots will test a monthly price per active site for contractors, and a price by certificate volume for dealers and fabricators.</p><p class="small muted mb-0">${icon('info')} No prices are set. Nothing is charged today.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Cheaper than <em>one rejected column.</em></h2>
      <p class="lede">Breaking out and recasting concrete, or replacing a batch of steel, costs far more than checking every delivery. Whether that holds at a price sites will pay is what the pilots will test.</p>
      <a class="arrow-link" href="/pricing/">See the pricing page</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
