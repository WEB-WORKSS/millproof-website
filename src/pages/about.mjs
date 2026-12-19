import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, URLS } from './shared.mjs';

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>)`;

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian startup building software that checks steel mill certificates, heat numbers and site weigh tests before reinforcing bar is used.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Steel holds buildings up. <em>Someone should check it.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian company building software that checks every steel delivery against its certificate, its order and the project's specification, and weighs a sample to check the bar is the size its label says.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Nigeria recorded about 145 building collapses between 2022 and September 2025, about half of them in Lagos ${src(STATS[0])}. Steel is not the only cause, but substandard and mislabelled rods are a public concern: the dealers' own union raised it again in February 2026 (<a class="text-link" href="${URLS.union}" rel="noopener" target="_blank">Sahara Reporters</a>), and the Standards Organisation of Nigeria has threatened to prosecute makers and sellers of substandard steel (<a class="text-link" href="${URLS.son}" rel="noopener" target="_blank">AllAfrica</a>).</p>
      <p>On site, the checks are manual. Certificates, when they come, are filed rather than read. Heat numbers are rarely matched to the bundles. Few sites weigh a sample to check the size.</p>
      <p class="mb-0">${c.name} isn't a regulator or a laboratory, and it can't say a building is safe. What it can do is make the basic checks fast enough to happen on every delivery, and keep the evidence. That's what we're building, and it has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make sure every bar of steel in a building is the steel that was ordered.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Certificate reading, order and spec matching, heat-number traceability, the site weigh check and the material register; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Check real deliveries with contractors and steel dealers in Nigeria; measure reading accuracy across mills; learn how often steel arrives with no certificate at all.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Lab-test tracking for steel on hold, links to procurement systems, and plate, pipe and section steel for fabricators.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Show the evidence</h3><p>Every finding names the value, the limit and where each came from.</p></div>
      <div class="card reveal"><div class="ico">${icon('alert')}</div><h3>Never say "safe"</h3><p>We check paperwork and weights. Only testing and an engineer can judge safety.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>Your engineer decides</h3><p>No steel is released or rejected without a person agreeing.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for contractors, developers and steel dealers in Nigeria to pilot with.')}
`
});
