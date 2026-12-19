import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample steel deliveries',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: a fictional Lagos building site with eight steel deliveries. Read the certificates, log a weigh test, clear findings, and release or reject the steel.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check eight steel deliveries. <em>On sample data.</em></h1>
    <p class="lede">A fictional contractor is building a six-storey block in Lagos. Eight deliveries of reinforcing bar have arrived from four fictional suppliers. Open each one to see its certificate checked against the order and a sample specification, log a weigh test, clear findings with a reason, and release or reject the steel.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The contractor, project, suppliers, purchase orders, heat numbers, certificates, test results and weights are all fictional; Lagos is used only for setting. The specification limits and tolerances are samples set for the demo, not the text of NIS 117, BS 4449 or any other standard. Nominal weights are calculated from bar diameter and a steel density of 7,850 kg per cubic metre. No certificate is read and no AI runs: every result comes from fixed rules. Nothing is sent to any supplier. ${c.name} is itself in development. Your changes are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own deliveries?</h2><p>We're looking for contractors, developers and steel dealers in Nigeria for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=site">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=pilot">Become a pilot partner</a></div>
    </div>
  </div>
</section>
`
});
