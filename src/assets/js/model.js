// Millproof sample data and checks, shared by the build (page visuals) and the in-browser demo.
// Everything here is fictional: the contractor, the project, the suppliers, purchase orders,
// heat numbers, certificates, test results and weights. The project specification below is a
// sample set by the demo, not the text of NIS 117, BS 4449 or any other standard. Nominal mass
// per metre is calculated from the bar diameter and a steel density of 7,850 kg per cubic metre.
// No certificate is read, no AI runs, nothing is sent to a supplier.

export const CUSTOMER = { name: 'Ridgeline Builders', short: 'Ridgeline' };
export const PROJECT = { name: 'Palmview Court', where: 'Gbagada, Lagos', what: 'six-storey residential block' };
export const TODAY = '18 December 2026';
export const DEFAULTS = { tol: 4.5 };
export const TOLS = [3.5, 4.5, 6];

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const f2 = (n) => n.toFixed(2);
export const f3 = (n) => n.toFixed(3);
export const pct = (n) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toFixed(1)}%`;
export const tonnes = (n) => `${(Math.round(n * 10) / 10).toFixed(1)} t`;

/* ---------------- Sample project specification ---------------- */
// Set by the project's engineer in the product. These values are samples for the demo only.
export const SPEC = { grade: '460', yieldMin: 460, ratioMin: 1.08, elongMin: 12, C: 0.25, S: 0.05, P: 0.05, CEV: 0.50 };
export const DENSITY = 7850; // kg per cubic metre
export const nominalMass = (d) => (DENSITY * Math.PI * d * d) / 4 / 1e6; // kg per metre
export const eqDia = (m) => Math.sqrt((m * 1e6 * 4) / (DENSITY * Math.PI)); // mm, from kg per metre

/* ---------------- Suppliers and deliveries ---------------- */
export const SUPPLIERS = {
  HS: { name: 'Harbourline Steel', kind: 'Rolling mill' },
  ER: { name: 'Eastgate Rolling Mills', kind: 'Rolling mill' },
  NM: { name: 'Northbar Metals', kind: 'Rolling mill' },
  CW: { name: 'Crestway Iron & Steel', kind: 'Dealer' }
};

// cert: what the mill test certificate says (pre-set; in the product, read from the PDF or photo).
// weigh: site weigh tests already logged, as [sample length in m, weight in kg].
export const DELIVERIES = [
  { id: 'D01', size: 12, t: 6.0, sup: 'HS', po: 'PO-2611', tag: 'H24-3317', on: '9 Dec', bundles: 7,
    cert: { no: 'HS-55120', heat: 'H24-3317', grade: '460', size: 12, C: 0.21, Mn: 0.78, S: 0.031, P: 0.027, CEV: 0.41, ys: 512, ts: 618, el: 17 }, weigh: [[1, 0.882], [1, 0.879]] },
  { id: 'D02', size: 16, t: 9.2, sup: 'ER', po: 'PO-2611', tag: 'E5-0942', on: '10 Dec', bundles: 6,
    cert: { no: 'ER-20781', heat: 'E5-0924', grade: '460', size: 16, C: 0.22, Mn: 0.81, S: 0.029, P: 0.025, CEV: 0.43, ys: 498, ts: 601, el: 16 }, weigh: [[1, 1.562]] },
  { id: 'D03', size: 16, t: 5.0, sup: 'CW', po: 'PO-2618', tag: 'none on tag', on: '11 Dec', bundles: 4,
    cert: null, weigh: [[1, 1.214], [1, 1.205]] },
  { id: 'D04', size: 20, t: 8.0, sup: 'NM', po: 'PO-2618', tag: 'N-77812', on: '12 Dec', bundles: 4,
    cert: { no: 'NM-90412', heat: 'N-77812', grade: '460', size: 20, C: 0.23, Mn: 0.74, S: 0.036, P: 0.030, CEV: 0.44, ys: 448, ts: 532, el: 15 }, weigh: [[1, 2.441]] },
  { id: 'D05', size: 25, t: 7.5, sup: 'HS', po: 'PO-2624', tag: 'H24-3402', on: '15 Dec', bundles: 3,
    cert: { no: 'HS-55311', heat: 'H24-3402', grade: '460', size: 25, C: 0.24, Mn: 1.12, S: 0.028, P: 0.022, CEV: 0.53, ys: 527, ts: 640, el: 15 }, weigh: [[1, 3.801]] },
  { id: 'D06', size: 12, t: 4.0, sup: 'NM', po: 'PO-2624', tag: 'N-77840', on: '15 Dec', bundles: 5,
    cert: { no: 'NM-90455', heat: 'N-77840', grade: '460', size: 12, C: 0.20, Mn: 0.76, S: 0.033, P: 0.028, CEV: 0.40, ys: 505, ts: 611, el: 18 }, weigh: [[1, 0.852]] },
  { id: 'D07', size: 10, t: 3.0, sup: 'NM', po: 'PO-2624', tag: 'N-77851', on: '16 Dec', bundles: 5,
    cert: { no: 'NM-90461', heat: 'N-77851', grade: '460', size: 10, C: 0.20, Mn: 0.76, S: 0.033, P: 0.028, CEV: 0.40, ys: 505, ts: 611, el: 18 }, weigh: [[1, 0.601]] },
  { id: 'D08', size: 16, t: 6.4, sup: 'ER', po: 'PO-2630', tag: 'E5-1011', on: '17 Dec', bundles: 4,
    cert: { no: 'ER-20833', heat: 'E5-1011', grade: '250', size: 16, C: 0.17, Mn: 0.55, S: 0.030, P: 0.028, CEV: 0.28, ys: 286, ts: 402, el: 24 }, weigh: [] }
];
export const byId = (id) => DELIVERIES.find((d) => d.id === id);
export const label = (d) => `Y${d.size} · ${tonnes(d.t)} · ${SUPPLIERS[d.sup].name}`;

/* ---------------- State ---------------- */
// decisions: per-finding { reason } when cleared. status: per-delivery { s: 'released' | 'rejected', reason }.
// weighs: extra weigh tests logged in the demo. log: the audit trail.
const SEED_LOG = [
  ['9 Dec 2026, 10:12', 'D01', 'Delivery received: 6.0 t Y12, heat H24-3317 on the tag. Certificate HS-55120 read.'],
  ['10 Dec 2026, 14:40', 'D02', 'Delivery received: 9.2 t Y16, heat E5-0942 on the tag. Certificate ER-20781 read.'],
  ['11 Dec 2026, 09:05', 'D03', 'Delivery received: 5.0 t Y16 from a dealer. No mill certificate came with it.'],
  ['12 Dec 2026, 11:30', 'D04', 'Delivery received: 8.0 t Y20, heat N-77812 on the tag. Certificate NM-90412 read.'],
  ['15 Dec 2026, 08:50', 'D05', 'Delivery received: 7.5 t Y25, heat H24-3402 on the tag. Certificate HS-55311 read.'],
  ['15 Dec 2026, 13:15', 'D06', 'Delivery received: 4.0 t Y12, heat N-77840 on the tag. Certificate NM-90455 read.'],
  ['16 Dec 2026, 09:40', 'D07', 'Delivery received: 3.0 t Y10, heat N-77851 on the tag. Certificate NM-90461 read.'],
  ['17 Dec 2026, 15:20', 'D08', 'Delivery received: 6.4 t Y16, heat E5-1011 on the tag. Certificate ER-20833 read.']
].map(([t, ref, what]) => ({ t, ref, what }));
export const freshState = () => ({ tol: DEFAULTS.tol, decisions: {}, status: {}, weighs: {}, log: SEED_LOG.map((x) => ({ ...x })), clock: 0 });

/* ---------------- Weigh checks ---------------- */
export function weighTests(d, st) { return [...d.weigh, ...((st && st.weighs[d.id]) || [])]; }
export function weigh(d, st) {
  const tests = weighTests(d, st), nom = nominalMass(d.size);
  if (!tests.length) return { tests, nom, n: 0 };
  const m = tests.reduce((a, [l, kg]) => a + kg / l, 0) / tests.length;
  return { tests, nom, n: tests.length, m, dev: (m / nom - 1) * 100, dia: eqDia(m) };
}

/* ---------------- Checks ---------------- */
const RES = ['C', 'Mn', 'S', 'P', 'ys', 'ts', 'el'];
export function twins(d) {
  if (!d.cert) return [];
  return DELIVERIES.filter((o) => o.id !== d.id && o.cert && o.cert.heat !== d.cert.heat && RES.every((k) => o.cert[k] === d.cert[k]));
}

// level: 'fail' (hold the steel until it is resolved) or 'review' (check before release).
export function flags(d, st) {
  const out = [], c = d.cert, tol = st.tol, w = weigh(d, st);
  if (!c) {
    out.push({ key: 'nocert', level: 'fail', title: 'No mill certificate with this delivery',
      basis: 'Project rule: every delivery needs a mill test certificate',
      text: 'Ask the supplier for the certificate that matches the heat number, or send samples to an independent lab before the steel is used.' });
  } else {
    if (c.heat !== d.tag) out.push({ key: 'heat', level: 'fail', title: `Heat number on the certificate (${c.heat}) does not match the tag (${d.tag})`,
      basis: 'Heat-number traceability: certificate must match the bundle tag',
      text: 'The certificate may belong to another batch. Ask the supplier for the certificate for the heat on the tag.' });
    if (c.grade !== SPEC.grade) out.push({ key: 'grade', level: 'fail', title: `Certificate shows grade ${c.grade}; the order is grade ${SPEC.grade}`,
      basis: `Purchase order ${d.po}: grade ${SPEC.grade}`,
      text: `Grade ${c.grade} is a lower-strength steel than the order. Hold the bundles and ask the supplier to replace them.` });
    if (c.size !== d.size) out.push({ key: 'size', level: 'fail', title: `Certificate is for ${c.size} mm bar; the delivery is labelled Y${d.size}`,
      basis: `Purchase order ${d.po}: Y${d.size}`, text: 'The certificate does not describe this delivery.' });
    if (c.ys < SPEC.yieldMin) out.push({ key: 'ys', level: 'fail', title: `Yield strength ${c.ys} MPa, below the ${SPEC.yieldMin} MPa minimum`,
      basis: `Sample project spec: yield at least ${SPEC.yieldMin} MPa`, text: 'The mill\'s own test result is below the specification.' });
    const ratio = c.ts / c.ys;
    if (ratio < SPEC.ratioMin) out.push({ key: 'ratio', level: 'fail', title: `Tensile-to-yield ratio ${f2(ratio)}, below ${f2(SPEC.ratioMin)}`,
      basis: `Sample project spec: ratio at least ${f2(SPEC.ratioMin)}`, text: 'Low ductility reserve.' });
    if (c.el < SPEC.elongMin) out.push({ key: 'el', level: 'fail', title: `Elongation ${c.el}%, below ${SPEC.elongMin}%`,
      basis: `Sample project spec: elongation at least ${SPEC.elongMin}%`, text: 'The bar may be too brittle for bending on site.' });
    for (const [k, name] of [['C', 'Carbon'], ['S', 'Sulphur'], ['P', 'Phosphorus'], ['CEV', 'Carbon equivalent (CEV)']]) {
      if (c[k] > SPEC[k]) out.push({ key: k.toLowerCase(), level: 'fail', title: `${name} ${f2(c[k])}${k === 'CEV' ? '' : '%'}, above the ${f2(SPEC[k])}${k === 'CEV' ? '' : '%'} maximum`,
        basis: `Sample project spec: ${name.toLowerCase()} at most ${f2(SPEC[k])}${k === 'CEV' ? '' : '%'}`,
        text: k === 'CEV' ? 'A high carbon equivalent makes the bar harder to weld safely. Ask the engineer before any welding.' : 'Chemistry outside the specification.' });
    }
    const tw = twins(d);
    if (tw.length) out.push({ key: 'dup', level: 'review', title: `Test results identical to ${tw.map((o) => `${o.id} (heat ${o.cert.heat})`).join(', ')}`,
      basis: 'Pattern check: separate heats rarely give the same results to the last digit',
      text: 'Every chemistry and mechanical figure matches another certificate from a different heat. It may be a copied certificate. Ask the mill to confirm both.' });
  }
  if (!w.n) {
    out.push({ key: 'noweigh', level: 'review', title: 'No site weigh check yet',
      basis: 'Project rule: weigh a sample from every delivery',
      text: 'Cut a sample, measure its length and weigh it. Log it under “Weigh check”.' });
  } else if (w.dev < -tol) {
    out.push({ key: 'light', level: 'fail', title: `Bar weighs ${pct(w.dev)} against nominal Y${d.size} (${f3(w.m)} kg/m)`,
      basis: `Your tolerance: within ±${tol}% of ${f3(w.nom)} kg/m`,
      text: `That weight per metre matches a bar about ${w.dia.toFixed(1)} mm across, not ${d.size} mm. An undersized bar carries less load than the design assumes.` });
  } else if (w.dev > tol) {
    out.push({ key: 'heavy', level: 'review', title: `Bar weighs ${pct(w.dev)} against nominal`,
      basis: `Your tolerance: within ±${tol}% of ${f3(w.nom)} kg/m`,
      text: 'Heavier than nominal. Check the sample length and the scale, then weigh again.' });
  }
  return out.map((f) => ({ ...f, id: `${d.id}-${f.key}` }));
}

export const cleared = (st, fid) => st.decisions[fid] || null; // { reason }
export const openFlags = (d, st) => flags(d, st).filter((f) => !cleared(st, f.id));
export function status(d, st) {
  const s = st.status[d.id];
  if (s) return s.s;
  const open = openFlags(d, st);
  if (open.some((f) => f.level === 'fail')) return 'hold';
  if (open.length) return 'review';
  return 'ready';
}

export function totals(st) {
  let t = 0, released = 0, hold = 0, open = 0;
  for (const d of DELIVERIES) {
    t += d.t;
    const s = status(d, st);
    if (s === 'released') released += d.t;
    if (s === 'hold') hold += 1;
    if (!['released', 'rejected'].includes(s)) open += openFlags(d, st).length;
  }
  return { t, released, hold, open };
}

/* ---------------- Status chips ---------------- */
export const STATUS = {
  ready: ['s-gap', 'Ready to release'],
  review: ['s-watch', 'To review'],
  hold: ['s-under', 'On hold'],
  released: ['s-ok', 'Released to site'],
  rejected: ['s-under', 'Rejected'],
  fail: ['s-under', 'Fail'],
  freview: ['s-watch', 'Review'],
  cleared: ['s-ok', 'Cleared'],
  pass: ['s-ok', 'Pass']
};
export const statusChip = (k) => `<span class="verdict ${STATUS[k][0]}">${STATUS[k][1]}</span>`;

/* ---------------- Visual helpers (HTML strings) ---------------- */
const row = (name, cert, req, ok, unit = '') => `<tr class="${ok === false ? 'flag' : ''}"><th scope="row">${name}${req ? `<span class="reg">${req}</span>` : ''}</th><td${ok === false ? ' class="neg"' : ''}>${cert}${unit}</td></tr>`;
export function certTable(d) {
  const c = d.cert;
  if (!c) return '<p class="small mb-0"><b>No certificate.</b> The dealer delivered this steel without a mill test certificate.</p>';
  return `<table class="ledger cost"><caption class="sr-only">Sample certificate ${esc(c.no)} for delivery ${d.id}, compared with the order and the sample specification</caption><thead><tr><th scope="col">Certificate ${esc(c.no)}</th><th scope="col">Value</th></tr></thead><tbody>
    ${row('Heat number', esc(c.heat), `Tag on the bundles: ${esc(d.tag)}`, c.heat === d.tag)}
    ${row('Grade', c.grade, `Order: ${SPEC.grade}`, c.grade === SPEC.grade)}
    ${row('Bar size', `${c.size} mm`, `Order: Y${d.size}`, c.size === d.size)}
    ${row('Yield strength', c.ys, `Min ${SPEC.yieldMin}`, c.ys >= SPEC.yieldMin, ' MPa')}
    ${row('Tensile strength', c.ts, `Ratio ${f2(c.ts / c.ys)}, min ${f2(SPEC.ratioMin)}`, c.ts / c.ys >= SPEC.ratioMin, ' MPa')}
    ${row('Elongation', c.el, `Min ${SPEC.elongMin}%`, c.el >= SPEC.elongMin, '%')}
    ${row('Carbon · Mn', `${f2(c.C)}% · ${f2(c.Mn)}%`, `C max ${f2(SPEC.C)}%`, c.C <= SPEC.C)}
    ${row('Sulphur · Phosphorus', `${f3(c.S)}% · ${f3(c.P)}%`, `Each max ${f2(SPEC.S)}%`, c.S <= SPEC.S && c.P <= SPEC.P)}
    ${row('Carbon equivalent', f2(c.CEV), `Max ${f2(SPEC.CEV)}`, c.CEV <= SPEC.CEV)}
  </tbody></table>`;
}

export function weighCard(d, st) {
  const w = weigh(d, st), tol = st.tol;
  if (!w.n) return `<p class="small mb-0"><b>Not weighed yet.</b> Nominal Y${d.size}: ${f3(w.nom)} kg per metre.</p>`;
  const lo = w.nom * (1 - tol / 100), hi = w.nom * (1 + tol / 100);
  const min = Math.min(lo, w.m) * 0.9, max = Math.max(hi, w.m) * 1.06, x = (v) => ((v - min) / (max - min)) * 100;
  const bad = w.dev < -tol || w.dev > tol;
  return `<div class="wscale" role="img" aria-label="Weigh check for ${d.id}: measured ${f3(w.m)} kg per metre against nominal ${f3(w.nom)}, ${pct(w.dev)}; tolerance plus or minus ${tol}%.">
      <div class="wtrack"><span class="wband" style="left:${x(lo).toFixed(1)}%;width:${(x(hi) - x(lo)).toFixed(1)}%"></span><span class="wnom" style="left:${x(w.nom).toFixed(1)}%"></span><span class="wdot${bad ? ' bad' : ''}" style="left:${x(w.m).toFixed(1)}%"></span></div>
      <div class="key"><span><i class="k-ok"></i>Within ±${tol}%</span><span><i class="k-cap"></i>Nominal Y${d.size}</span><span><i class="k-over${bad ? ' bad' : ''}"></i>Measured</span></div>
    </div>
    <table class="ledger cost mt-1"><caption class="sr-only">Weigh check figures for ${d.id}</caption><tbody>
      <tr><th scope="row">Nominal Y${d.size}</th><td>${f3(w.nom)} kg/m</td></tr>
      <tr class="${bad ? 'flag' : ''}"><th scope="row">Measured<span class="reg">Average of ${w.n} sample${w.n > 1 ? 's' : ''}</span></th><td${bad ? ' class="neg"' : ''}>${f3(w.m)} kg/m · ${pct(w.dev)}</td></tr>
      <tr><th scope="row">Matches a bar of</th><td>${w.dia.toFixed(1)} mm</td></tr>
    </tbody></table>`;
}

export function flagList(d, st) {
  const fs = flags(d, st);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">All checks pass</b><span class="meta">Certificate, heat number, order and weigh check all match.</span></span>${statusChip('pass')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => { const c = cleared(st, f.id); return `<li class="${c ? 'closed' : f.level === 'fail' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${statusChip(c ? 'cleared' : f.level === 'fail' ? 'fail' : 'freview')}<span class="txt">${esc(f.text)}</span></li>`; }).join('')}</ul>`;
}

export function registerRows(st) {
  return DELIVERIES.map((d) => ({ d, w: weigh(d, st), fs: flags(d, st), status: status(d, st) }));
}
