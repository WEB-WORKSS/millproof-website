import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: per active site for contractors, by certificate volume for dealers',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a monthly subscription per active building site for contractors and developers, and a subscription by certificate volume for steel dealers and fabricators. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced per site, <em>or per certificate.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">Core plan</span>
        <h3>Building sites</h3>
        <p class="for">Contractors and developers.</p>
        <p><b>A monthly price for each active site.</b> Price not set.</p>
        <ul>${li('Certificate reading and spec matching')}${li('Heat-number traceability')}${li('Site weigh checks')}${li('A material register per project')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=site">Check steel on your sites</a>
      </article>
      <article class="plan">
        <h3>Certificate volume</h3>
        <p class="for">Steel dealers, distributors and fabricators.</p>
        <p><b>A monthly price by the number of certificates checked.</b> Price not set.</p>
        <ul>${li('Incoming stock checked before sale')}${li('Pattern flags across suppliers')}${li('Records to share with your buyers')}</ul>
        <a class="btn btn-line" href="/contact/?plan=volume">Ask about volume pricing</a>
      </article>
      <article class="plan">
        <h3>ERP links ${badge('roadmap')}</h3>
        <p class="for">Larger customers with procurement systems.</p>
        <p><b>Purchase orders pulled in, results sent back.</b> Price not set.</p>
        <ul>${li('Orders matched without re-typing')}${li('Released steel marked in your system')}${li('Whether to charge for it is a pilot question')}</ul>
        <a class="btn btn-line" href="/contact/?plan=other">Ask about integrations</a>
      </article>
      <article class="plan">
        <h3>Pilot partners</h3>
        <p class="for">The first companies to try ${esc(c.name)}.</p>
        <p><b>Terms agreed in writing</b> with each partner, before any certificates are shared.</p>
        <ul>${li('One site or a month of deliveries')}${li('Our findings compared with your checks or lab results')}${li('Your feedback shapes the product')}</ul>
        <a class="btn btn-line" href="/contact/?plan=pilot">Talk to us about a pilot</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Site subscription</th><td>Contractors and developers</td><td>Per active site, per month</td><td>Not set</td></tr>
          <tr><th scope="row">Volume subscription</th><td>Steel dealers, distributors and fabricators</td><td>Certificates checked per month</td><td>Not set</td></tr>
          <tr><th scope="row">Integrations (later)</th><td>Larger customers</td><td>To be decided</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} takes no money from mills or suppliers, and no supplier can pay to change a finding.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>Cheaper than <em>one rejected batch.</em></h2>
    </div>
    <p class="lede">This is our assumption, and pilots have to test it: a rejected batch, a failed audit or concrete broken out to replace bad steel costs far more than checking every delivery. ${esc(c.name)} also has to be quick enough on site that people actually use it.</p>
  </div>
</section>

${ctaBand()}
`
});
