import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['Amazon Textract', 'Reads text and tables from mill certificate PDFs, scans and phone photos, and the heat numbers on bundle tags.'],
  ['Amazon Bedrock', 'Maps each mill\'s field names and layouts to one format, explains findings in plain words, and drafts questions to suppliers for review.'],
  ['Amazon S3', 'Stores the original certificates, tag photos and weigh-test photos, unchanged.'],
  ['AWS Lambda', 'Runs the checks: order and specification limits, heat-number matching, weigh-check tolerance and pattern rules.'],
  ['Amazon DynamoDB', 'Stores deliveries, structured certificate data, weigh tests, findings, decisions and the audit log.'],
  ['Amazon API Gateway', 'Secure API for the web app and site uploads, and for later links to customers\' ERP and procurement systems.'],
  ['AWS Step Functions', 'Runs each delivery through reading, checking and review in order, with retries when a document can\'t be read first time.'],
  ['Amazon SES', 'Receives certificates that suppliers or site staff forward by email. Nothing is sent to suppliers automatically.'],
  ['Amazon Cognito', 'Sign-in for each customer\'s team, with roles for site staff and engineers, and each customer\'s data kept separate.'],
  ['AWS KMS', 'Manages the keys that encrypt stored documents and records.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 6;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to read mill certificates, Amazon Bedrock to normalise fields and explain findings, AWS Lambda for the checks, and S3, DynamoDB and API Gateway behind the web app and integrations. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for checking every delivery.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no certificate is read, no AI runs, and nothing is uploaded or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a delivery would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 500" role="img" aria-labelledby="arch-t arch-d" font-family="IBM Plex Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Site staff upload photos of certificates, bundle tags and weigh tests, and the quality engineer works in the web app, both through Amazon API Gateway with sign-in through Amazon Cognito. Certificates forwarded by email arrive through Amazon SES. AWS Step Functions runs each delivery through its steps, calling AWS Lambda, which applies the checks using the project's orders and specification limits entered by the customer. Lambda uses Amazon Textract to read certificates and tags, and Amazon Bedrock to normalise fields and explain findings. Originals are stored in Amazon S3, encrypted with AWS KMS, and deliveries, certificate data, weigh tests, findings and decisions are kept in Amazon DynamoDB. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5f6672"/></marker></defs>
        <g fill="#fff" stroke="#c9c5b9" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="300" width="160" height="66" rx="10" fill="#e3eaf5"/>
          <rect x="220" y="95" width="170" height="66" rx="10"/><rect x="220" y="230" width="170" height="66" rx="10"/>
          <rect x="425" y="146" width="170" height="80" rx="10"/>
          <rect x="640" y="30" width="320" height="62" rx="10"/><rect x="640" y="122" width="320" height="62" rx="10"/><rect x="640" y="214" width="320" height="62" rx="10"/><rect x="640" y="306" width="320" height="62" rx="10"/>
          <rect x="425" y="420" width="535" height="52" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#141d2b">
          <text x="100" y="70" text-anchor="middle">Site staff</text><text x="100" y="180" text-anchor="middle">Quality engineer</text><text x="100" y="330" text-anchor="middle">Orders &amp; spec</text>
          <text x="305" y="125" text-anchor="middle">API Gateway</text><text x="305" y="260" text-anchor="middle">Amazon SES</text>
          <text x="510" y="176" text-anchor="middle">Step Functions</text><text x="510" y="198" text-anchor="middle">+ AWS Lambda</text>
          <text x="800" y="58" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="150" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="242" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="334" text-anchor="middle">Amazon DynamoDB</text>
          <text x="692" y="451" text-anchor="middle">Cognito · CloudWatch · CloudTrail: sign-in, monitoring, audit</text>
        </g>
        <g font-size="12" fill="#5f6672">
          <text x="100" y="90" text-anchor="middle">certificates, tags, weighs</text>
          <text x="100" y="200" text-anchor="middle">web app, decisions</text>
          <text x="100" y="350" text-anchor="middle">entered by the customer</text>
          <text x="305" y="145" text-anchor="middle">app, uploads, ERP</text>
          <text x="305" y="280" text-anchor="middle">forwarded certificates</text>
          <text x="510" y="216" text-anchor="middle">checks · workflow</text>
          <text x="800" y="78" text-anchor="middle">certificates and tag photos</text>
          <text x="800" y="170" text-anchor="middle">field mapping, explanations</text>
          <text x="800" y="262" text-anchor="middle">original documents</text>
          <text x="800" y="354" text-anchor="middle">deliveries, results, decisions, log</text>
        </g>
        <g stroke="#5f6672" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 122 218 122"/>
          <path d="M180 92 C200 92 200 252 218 252"/>
          <path d="M180 183 C200 183 200 136 218 136"/>
          <path d="M180 333 C470 333 510 300 510 228" stroke-dasharray="5 4"/>
          <path d="M390 128 C408 128 405 172 423 172"/>
          <path d="M390 262 C408 262 405 204 423 204"/>
          <path d="M595 166 C618 166 618 61 638 61"/><path d="M595 178 C620 178 620 153 638 153"/><path d="M595 194 C620 194 620 245 638 245"/><path d="M595 210 C618 210 618 337 638 337"/>
        </g>
        <g fill="#2b4c7e" font-size="11" font-weight="700"><text x="20" y="492">All services: Proposed · Shaded: entered by the customer · Dashed: project limits, not a licensed copy of any standard · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover the workflow, email intake, sign-in, encryption and monitoring. There is no connection to any mill's or regulator's systems: ${esc(c.name)} works from the documents and measurements customers already have.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Rules decide, AI reads</h3><p>Whether a value passes is decided by fixed comparisons with the limits the customer's engineer enters. AI reads documents and writes text; it doesn't decide what passes.</p></div>
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Every value keeps its source</h3><p>Each extracted value links back to the place on the original certificate it came from, so an engineer can check the reading in one click.</p></div>
      <div class="card reveal"><div class="ico">${icon('ruler')}</div><h3>A physical check, too</h3><p>A well-forged certificate can pass every document check. The site weigh check measures the steel itself, so the paperwork is never the only evidence.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Reading accuracy</h3><p class="muted mb-0">Mill certificates have no standard layout, and many arrive as scans or photos. How reliably they can be read hasn't been measured. Pilots will measure it, with every reading checkable against the original.</p></div>
      <div class="card"><h3>Standards and licences</h3><p class="muted mb-0">Specification standards are copyrighted. ${esc(c.name)} will work from the limits each customer's engineer enters, and will not copy a standard's text without a licence.</p></div>
      <div class="card"><h3>Steel with no certificate</h3><p class="muted mb-0">Much reinforcing bar sold in Nigeria may arrive with no certificate at all. If so, the weigh check and lab-test tracking matter more than certificate reading, and the product will shift that way.</p></div>
      <div class="card"><h3>Hosting</h3><p class="muted mb-0">The AWS Region for customer data is not chosen yet.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for contractors and steel dealers in Nigeria willing to compare our findings with their own checks on real deliveries.')}
`
});
