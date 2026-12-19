import { icon, esc, ctaBand, heroCard, certVisual, heatVisual, weighVisual, dupVisual, registerVisual } from '../lib.mjs';
import { LIMIT_NOTE } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from the delivery truck to the formwork',
  crumb: 'How it works',
  description: `How ${c.name} will work: capture the mill certificate and bundle tags on delivery, weigh a sample on site, check everything against the order and the project specification, and let the engineer release or reject the steel, with every step recorded.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>from the truck to the formwork.</em></h1>
    <p class="lede">This is how a steel delivery will move through ${esc(c.name)}, from the gate to the engineer's sign-off. Everything shown is in development; the visuals come from the demo, with a fictional project, suppliers and a sample specification.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Capture on delivery', 'At the gate, site staff photograph the mill certificate and the tags on the bundles, or forward the certificate the supplier emailed. The delivery is linked to its purchase order.', ['A few photos per delivery.', 'Deliveries with no certificate recorded as such.', 'Originals kept unchanged as evidence.'], heroCard())}
    ${step(2, 'Weigh a sample', 'Cut a sample from a bundle, measure it and weigh it. The weight per metre shows whether the bar is as thick as its label says.', ['A tape measure and a scale.', 'Compared with the nominal weight for the size.', 'Works with or without a certificate.'], weighVisual())}
    ${step(3, 'Check everything', 'Fixed rules compare the certificate with the order and the limits your engineer set, match the heat number to the tags, and look for patterns across certificates.', ['Each finding names the value and the limit.', 'Failures put the steel on hold.', 'Pattern flags ask a question; they don\'t accuse.'], `${certVisual()}<div class="mt-2">${heatVisual()}</div>`)}
    ${step(4, 'The engineer reviews', 'Every finding goes to a named engineer. Clear it with a reason, such as a corrected certificate or a passed lab test, or keep it open.', ['Nothing is cleared without a person.', 'Each reason is kept on the record.', 'Open findings block release.'], dupVisual())}
    ${step(5, 'Release or reject', `When every finding is cleared, the engineer releases the steel for use. Otherwise it is rejected and returned. ${esc(c.name)} keeps the whole history in the project's material register.`, ['Release and rejection recorded with who and when.', 'Searchable by heat, supplier or certificate.', 'Ready for client hand-over and audits.'], registerVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What document checks can't settle.</h2>
      <p class="lede">${esc(c.name)} is designed around the limits of checking paperwork, and says so.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>It isn't a lab.</b> ${esc(LIMIT_NOTE)}</span></li>
      <li>${icon('check')}<span><b>Forgeries can be consistent.</b> A well-forged certificate can pass every document check. That is why the weigh check is part of the product, and why steel on hold should go to a lab.</span></li>
      <li>${icon('check')}<span><b>Certificates differ.</b> Each mill lays out its certificate differently. Reading them reliably will take ongoing work, and uncertain readings go to a person.</span></li>
      <li>${icon('check')}<span><b>Specifications are yours.</b> ${esc(c.name)} checks against the limits your engineer enters. It doesn't decide what the right specification is.</span></li>
      <li>${icon('check')}<span><b>The decision stays on site.</b> Whether steel is used is the engineer's call, not ${esc(c.name)}'s. The software makes the evidence complete; it doesn't sign the release.</span></li>
    </ul>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo has eight fictional deliveries: read the certificates, log a weigh test, clear findings and release or reject the steel.')}
`
});
