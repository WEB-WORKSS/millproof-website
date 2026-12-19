import { icon, esc, ctaBand, heroCard, certVisual, heatVisual, weighVisual, dupVisual, registerVisual } from '../lib.mjs';
import { STATS, URLS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>)`;

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: contractors, developers, engineers, steel dealers and fabricators',
  crumb: 'Who it\'s for',
  description: `${c.name} is for the people who decide whether steel is used: building contractors, developers, engineering and quantity-surveying consultancies, steel dealers and distributors, and fabricators. Starting with construction steel in Nigeria.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For everyone who <em>signs for the steel.</em></h1>
    <p class="lede">${esc(c.name)} starts with reinforcing bar on Nigerian building sites, where the paperwork is thin and the stakes are high. Jump to: <a class="text-link" href="#contractors">contractors</a>, <a class="text-link" href="#developers">developers</a>, <a class="text-link" href="#engineers">engineers &amp; quantity surveyors</a>, <a class="text-link" href="#dealers">steel dealers</a>, <a class="text-link" href="#fabricators">fabricators</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'contractors', 'building', 'Building contractors',
      'Contractors running one or more building sites, taking steel from mills and dealers every week.',
      'Steel arrives faster than anyone can check it, some with no certificate, and an undersized bar looks the same as a good one. Nigeria recorded about 145 building collapses between 2022 and September 2025 ' + src(STATS[0]) + '.',
      'Site staff photograph certificates and tags and weigh a sample on each delivery; the site engineer reviews findings and releases the steel from a phone.',
      'Bad steel stopped at the gate, and a record that shows every delivery was checked.',
      weighVisual(), `<a class="arrow-link" href="/contact/?plan=site">Check steel on your sites</a>`)}
    ${seg(c, 'developers', 'layers', 'Developers',
      'Developers who hire contractors and answer to buyers, lenders and regulators for what gets built.',
      'They rarely see the steel. They have to trust that the contractor checked it.',
      'A read-only view of each project\'s material register: what came in, what was checked, what was rejected.',
      'Evidence of material quality, project by project, for buyers, lenders and hand-over.',
      registerVisual(), `<a class="arrow-link" href="/contact/?plan=site">See your projects' steel</a>`)}
    ${seg(c, 'engineers', 'ruler', 'Engineers &amp; quantity surveyors',
      'Structural engineers, consultants and quantity surveyors who specify steel and sign off on site.',
      'Reading every certificate against the specification takes hours they don\'t have, and a value on page two is easy to miss.',
      'They enter the project\'s limits once; every certificate is checked against them and only failures reach their desk.',
      'Time spent on the deliveries that need it, and a reason recorded for every decision.',
      certVisual(), `<a class="arrow-link" href="/contact/?plan=site">Set your limits once</a>`)}
    ${seg(c, 'dealers', 'truck', 'Steel dealers &amp; distributors',
      'Dealers and distributors who buy from several mills and sell to contractors.',
      'Their customers increasingly ask for proof. Nigeria\'s iron rod dealers\' union itself has warned about substandard rods in circulation ' + `(<a class="text-link" href="${URLS.union}" rel="noopener" target="_blank">Sahara Reporters</a>)` + '.',
      'Every incoming batch checked against its certificate and heat number, and a weigh check logged, before it goes on sale.',
      'A way to show buyers that their stock is what the label says, and to push back on mills when it isn\'t.',
      heatVisual(), `<a class="arrow-link" href="/contact/?plan=volume">Check your incoming stock</a>`)}
    ${seg(c, 'fabricators', 'factory', 'Fabricators &amp; machine shops',
      'Fabricators and machine shops that work from plate, pipe and sections and must trace material for their customers.',
      'Certificates from many mills, in many layouts, and a customer audit that can ask for any of them.',
      'Certificates read and checked against each order, with pattern flags across suppliers and a searchable record.',
      'Faster incoming inspection and audits answered in minutes. Plate, pipe and section steel are on the roadmap, after reinforcing bar.',
      dupVisual(), `<a class="arrow-link" href="/contact/?plan=volume">Ask about certificate checks</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The figures on this page describe the construction and steel industry, not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional project, suppliers and certificates, with a sample specification. ${esc(c.name)} works alongside laboratory testing, not instead of it.</p></div>
  </div>
</section>

${ctaBand()}
`
});
