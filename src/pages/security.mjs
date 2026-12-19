import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and honest limits',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep each company's certificates, orders and supplier details private, base every finding on a named limit, keep the release decision with your engineer, and never claim to replace a laboratory test, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Your records stay yours. <em>Every finding shows its limit.</em></h1>
    <p class="lede">Companies will trust ${esc(c.name)} with purchase orders, supplier names and the evidence behind what goes into their buildings. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Private to your company</h3><p>Certificates, orders, weigh tests and decisions are visible only to the people you invite, such as a developer or consultant you choose to share a project with.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Never shared or used for training</h3><p>Your data is not shared with suppliers, mills or other customers, not sold, and not used to train AI models.</p></div>
      <div class="card"><div class="ico">${icon('doc')}</div><h3>Every finding names its limit</h3><p>Each finding shows the value on the certificate or the weigh test, the limit it was compared with, and where that limit came from.</p></div>
      <div class="card"><div class="ico c">${icon('user')}</div><h3>Your engineer decides</h3><p>${esc(c.name)} never releases or rejects steel. A named person on your team does, and the reason is recorded.</p></div>
      <div class="card"><div class="ico">${icon('alert')}</div><h3>Not a lab, and says so</h3><p>${esc(c.name)} checks documents and site measurements. It never says steel is safe; only testing and your engineer's judgement can.</p></div>
      <div class="card"><div class="ico c">${icon('scale')}</div><h3>Says when it isn't sure</h3><p>When a certificate can't be read clearly, a field is blank, or a value is unclear, ${esc(c.name)} says so and asks a person to check. It never fills in a value.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read certificates and tags, and Amazon Bedrock to map field names and explain findings. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read certificates, tags and photos.</li><li>Map each mill's field names to one format.</li><li>Explain findings in plain words.</li><li>Draft questions to suppliers for your review.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Decide pass or fail: checks are fixed rules.</li><li>Fill in a value that isn't on the certificate.</li><li>Release or reject steel.</li><li>Contact a supplier on your behalf.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Names, phone numbers and emails of the people who use it</th><td>Sign-in, and recording who made each decision</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Mill certificates and tag photos</th><td>Reading and checking each delivery</td><td>Stored as received, encrypted; private to the company</td></tr>
          <tr><th scope="row">Purchase orders and specification limits</th><td>Matching each certificate</td><td>Private to the company</td></tr>
          <tr><th scope="row">Weigh tests and site photos</th><td>The weigh check</td><td>Private to the company</td></tr>
          <tr><th scope="row">Findings, decisions and the activity log</th><td>The material register and audits</td><td>Kept for the life of the project record; private to the company and anyone it shares the project with</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked a real certificate; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Reading accuracy.</b> How often certificates from different mills, scans and photos are read correctly hasn't been measured.</span></li>
      <li>${icon('clock')}<span><b>Standards.</b> Specification standards are copyrighted. ${esc(c.name)} works from limits the customer enters; any built-in limits would need a licence first.</span></li>
      <li>${icon('clock')}<span><b>Liability.</b> Terms must make clear that the release decision stays with the customer's engineer. They have to be reviewed by lawyers before any pilot.</span></li>
      <li>${icon('clock')}<span><b>Legal review.</b> Data protection obligations under the Nigeria Data Protection Act 2023 still have to be reviewed with advisers.</span></li>
      <li>${icon('clock')}<span><b>Hosting and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
