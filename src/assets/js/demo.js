// Millproof in-browser demo. Runs entirely on sample data from model.js.
// No certificate is read, no AI runs, nothing is sent to a supplier. State lives in localStorage only.
import { CUSTOMER, PROJECT, TODAY, TOLS, SUPPLIERS, DELIVERIES, byId, label, freshState, weigh, weighTests, flags, cleared, openFlags, status, totals, statusChip, certTable, weighCard, nominalMass, f3, pct, tonnes } from './model.js';

const KEY = 'millproof-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICON = {
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  doc: sv('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'),
  scale: sv('<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>'),
  alert: sv('<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>'),
  truck: sv('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>')
};
const REASONS = ['Supplier sent the correct certificate', 'Independent lab retest passed', 'Engineer accepted it in writing'];
const REASONS_BY = {
  nocert: ['Supplier sent the certificate', 'Independent lab test passed', 'Engineer accepted it in writing'],
  light: ['Re-weighed: the first sample was cut short', 'Independent lab test passed', 'Engineer accepted it in writing'],
  heavy: ['Re-weighed: the scale was not zeroed', 'Engineer accepted it in writing'],
  noweigh: ['Engineer waived the weigh check in writing'],
  dup: ['Mill confirmed both certificates in writing', 'Independent lab retest passed', 'Engineer accepted it in writing']
};
const reasonsFor = (fid) => REASONS_BY[fid.split('-').slice(1).join('-')] || REASONS;
const REJECT = ['Return to supplier for replacement', 'Failed independent lab test', 'Wrong material delivered'];

/* ---------------- State ---------------- */
let st = load();
let flash = null;
let wSel = 'D08';
let wErr = '';
let query = '';
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...freshState(), ...s }; } catch (e) { /* ignore */ }
  return { v: 1, ...freshState() };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
function say(msg, bad = false) { flash = { msg, bad }; }
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');
function record(ref, what) {
  st.clock = (st.clock || 0) + 1;
  const m = 9 * 60 + st.clock * 4, hh = String(Math.floor(m / 60) % 24).padStart(2, '0'), mm = String(m % 60).padStart(2, '0');
  st.log.push({ t: `18 Dec 2026, ${hh}:${mm}`, ref, what: `${what} (Quality engineer, demo)` });
}

/* ---------------- Routing ---------------- */
function route() {
  const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (view === 'delivery' && byId(id)) return { view: 'delivery', id };
  if (['weigh', 'records'].includes(view)) return { view };
  return { view: 'deliveries' };
}

/* ---------------- Shared pieces ---------------- */
function tabs(r) {
  const hold = DELIVERIES.filter((d) => status(d, st) === 'hold').length;
  const t = (hash, text, on, n, what) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${text}${n ? `<span class="count" aria-label="${n} ${what}">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/deliveries', 'Deliveries', r.view === 'deliveries' || r.view === 'delivery', hold, 'on hold')}${t('#/weigh', 'Weigh check', r.view === 'weigh', 0)}${t('#/records', 'Records', r.view === 'records', 0)}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
function settings() {
  return `<div class="card settings" aria-label="Your settings">
    <div class="set"><span class="lbl" id="s-tol-l">Weigh-check tolerance</span><div class="seg-btns" role="group" aria-labelledby="s-tol-l">${TOLS.map((v) => `<button type="button" class="btn btn-line btn-sm" data-tol="${v}" aria-pressed="${st.tol === v}">±${v}%</button>`).join('')}</div></div>
    <p class="small muted set-note">A sample setting. In the product, the engineer enters the tolerance from the project's specification. Today in the demo is ${TODAY}.</p>
  </div>`;
}

/* ---------------- Views ---------------- */
function viewDeliveries() {
  const tt = totals(st);
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">${PROJECT.name} · reinforcing steel</h2><p class="muted">${CUSTOMER.name} (fictional) is building a ${PROJECT.what} in ${PROJECT.where}. Eight steel deliveries from four fictional suppliers are waiting to be released to site.</p></div></div>
    ${flashHtml()}
    ${settings()}
    <div class="kpis"><div class="kpi"><span class="k">Received</span><b>${tonnes(tt.t)}</b><span>${DELIVERIES.length} deliveries</span></div><div class="kpi alert"><span class="k">On hold</span><b>${tt.hold}</b><span>a check failed</span></div><div class="kpi warn"><span class="k">Open findings</span><b>${tt.open}</b><span>clear, or reject the steel</span></div><div class="kpi good"><span class="k">Released to site</span><b>${tonnes(tt.released)}</b><span>signed off in the demo</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Deliveries</h3><p class="small muted mb-0">Open a delivery to see its certificate, weigh check and findings.</p></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample steel deliveries with their status</caption>
      <thead><tr><th scope="col">Delivery</th><th scope="col">Supplier</th><th scope="col">Heat on tag</th><th scope="col" class="num">Weight</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${DELIVERIES.map((d) => { const s = status(d, st); return `<tr${s === 'hold' ? ' class="on"' : ''}><th scope="row">${d.id} · Y${d.size}<span class="reg">${d.po} · ${d.on}</span></th><td>${esc(SUPPLIERS[d.sup].name)}<span class="reg">${SUPPLIERS[d.sup].kind}</span></td><td class="mono">${esc(d.tag)}</td><td class="num">${tonnes(d.t)}</td><td>${statusChip(s)}</td><td><a class="btn btn-line btn-sm" href="#/delivery/${d.id}">Open<span class="sr-only"> ${d.id}</span></a></td></tr>`; }).join('')}</tbody></table></div></div>`;
}

function findingActions(d) {
  const fs = flags(d, st), done = ['released', 'rejected'].includes(status(d, st));
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">All checks pass</b><span class="meta">Certificate, heat number, order and weigh check all match.</span></span>${statusChip('pass')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => {
    const c = cleared(st, f.id);
    let act;
    if (c) act = `<span class="txt"><span class="done">${ICON.check}Cleared: ${esc(c.reason)}.</span>${done ? '' : ` <button class="btn btn-line btn-sm" type="button" data-undo="${f.id}">Undo</button>`}</span>`;
    else if (done) act = '';
    else act = `<span class="txt"><span class="btn-row"><label class="sr-only" for="r-${f.id}">Reason for clearing</label><select class="btn btn-line btn-sm" id="r-${f.id}">${reasonsFor(f.id).map((r) => `<option>${esc(r)}</option>`).join('')}</select><button class="btn btn-line btn-sm" type="button" data-clear="${f.id}">Clear with this reason</button></span></span>`;
    return `<li class="${c ? 'closed' : f.level === 'fail' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${statusChip(c ? 'cleared' : f.level === 'fail' ? 'fail' : 'freview')}<span class="txt">${esc(f.text)}</span>${act}</li>`;
  }).join('')}</ul>`;
}

function decisionCard(d) {
  const s = status(d, st), saved = st.status[d.id];
  if (s === 'released') return `<p class="small"><span class="done">${ICON.check}Released to site.</span> The heat number and certificate are kept with the record.</p><button class="btn btn-line btn-sm" type="button" data-reopen="${d.id}">Undo release</button>`;
  if (s === 'rejected') return `<p class="small"><span class="done">${ICON.check}Rejected: ${esc(saved.reason)}.</span> In the product, Millproof drafts the note to the supplier for you to send.</p><button class="btn btn-line btn-sm" type="button" data-reopen="${d.id}">Undo rejection</button>`;
  const open = openFlags(d, st);
  const rej = `<div class="btn-row mt-1"><label class="sr-only" for="x-${d.id}">Reason for rejecting</label><select class="btn btn-line btn-sm" id="x-${d.id}">${REJECT.map((r) => `<option>${esc(r)}</option>`).join('')}</select><button class="btn btn-line btn-sm" type="button" data-reject="${d.id}">Reject delivery</button></div>`;
  if (open.length) return `<p class="small">${open.length} open finding${open.length > 1 ? 's' : ''}. Clear ${open.length > 1 ? 'them' : 'it'} with a reason, or reject the delivery. The steel cannot be released while a finding is open.</p>${rej}`;
  return `<p class="small">Every check passes or has been cleared with a reason. Release the steel for use on site.</p><div class="btn-row"><button class="btn btn-primary btn-sm" type="button" data-release="${d.id}">Release to site</button></div>${rej}`;
}

function viewDelivery(id) {
  const d = byId(id), i = DELIVERIES.indexOf(d), s = status(d, st);
  const prev = DELIVERIES[(i + DELIVERIES.length - 1) % DELIVERIES.length], next = DELIVERIES[(i + 1) % DELIVERIES.length];
  return `<div class="demo-head"><a class="arrow-back" href="#/deliveries">${ICON.back}Deliveries</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/delivery/${prev.id}">Previous delivery</a><a class="btn btn-line btn-sm" href="#/delivery/${next.id}">Next delivery</a></div></div>
    ${flashHtml()}
    <div class="site-title"><span class="site-no">${d.id}</span><div><h2 class="demo-h" tabindex="-1">Y${d.size} reinforcing bar, ${tonnes(d.t)}</h2><p class="muted">${esc(SUPPLIERS[d.sup].name)} (${SUPPLIERS[d.sup].kind.toLowerCase()}) · ${d.po} · ${d.bundles} bundles · received ${d.on} · heat on tag <span class="mono">${esc(d.tag)}</span></p></div>${statusChip(s)}</div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.doc} Mill certificate</h3><p class="small muted">Pre-set for the demo. In the product, read from the supplier's PDF or a photo, then checked against the order and the project's specification.</p>${certTable(d)}</div>
        <div class="card"><h3>${ICON.scale} Site weigh check</h3>${weighCard(d, st)}<p class="small mt-1 mb-0"><a class="arrow-link" href="#/weigh" data-wsel="${d.id}">Log a weigh test</a></p></div>
      </div>
      <div class="col">
        <div class="card"><h3>${ICON.alert} Findings</h3><p class="small muted">Fixed rules on a sample specification. Clear a finding only with a reason; it stays on the record.</p>${findingActions(d)}</div>
        <div class="card"><h3>${ICON.truck} Decision</h3>${decisionCard(d)}</div>
      </div>
    </div>`;
}

function viewWeigh() {
  const d = byId(wSel), w = weigh(d, st);
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Weigh check</h2><p class="muted">On site, cut a sample from a bundle, measure its length and weigh it. Millproof compares the weight per metre with the nominal weight for the size on the label. A bar that is too light is thinner than its label says.</p></div></div>
    ${flashHtml()}
    <div class="card"><form class="log-form" id="weigh-form" novalidate>
      <label>Delivery<select name="del">${DELIVERIES.map((x) => `<option value="${x.id}"${x.id === wSel ? ' selected' : ''}>${x.id} · Y${x.size} · ${esc(SUPPLIERS[x.sup].name)}</option>`).join('')}</select></label>
      <label>Sample length (m)<input name="len" type="number" inputmode="decimal" min="0.3" max="12" step="0.01" value="1.00"${wErr ? ' aria-invalid="true" aria-describedby="w-err"' : ''}></label>
      <label>Weight (kg)<input name="kg" type="number" inputmode="decimal" min="0.05" max="200" step="0.001" value="${f3(nominalMass(d.size))}"${wErr ? ' aria-invalid="true" aria-describedby="w-err"' : ''}></label>
      <button class="btn btn-primary" type="submit">Log weigh test</button>
      ${wErr ? `<p class="err" id="w-err">${esc(wErr)}</p>` : ''}
    </form></div>
    <div class="demo-grid">
      <div class="col"><div class="card"><h3>${ICON.scale} ${d.id}: Y${d.size} from ${esc(SUPPLIERS[d.sup].name)}</h3>${weighCard(d, st)}<p class="small mt-1 mb-0"><a class="arrow-link" href="#/delivery/${d.id}">See this delivery's findings</a></p></div></div>
      <div class="col"><div class="card"><h3>${ICON.doc} Tests for ${d.id}</h3>${w.n ? `<ul class="checklist">${weighTests(d, st).map(([l, kg], j) => { const mine = j >= d.weigh.length; return `<li><span><b>${f3(kg)} kg over ${l.toFixed(2)} m</b>${f3(kg / l)} kg/m · ${pct((kg / l / w.nom - 1) * 100)}${mine ? ' · logged in the demo' : ' · pre-set'}</span>${mine ? `<button class="btn btn-line btn-sm" type="button" data-unweigh="${d.id}:${j - d.weigh.length}">Remove</button>` : ''}</li>`; }).join('')}</ul>` : '<p class="small muted mb-0">No tests yet. The form is filled in with the nominal weight for 1 m; change the weight to see what happens.</p>'}</div></div>
    </div>`;
}

function viewRecords() {
  const rows = DELIVERIES.map((d) => { const w = weigh(d, st), s = status(d, st); return { d, w, s, text: `${d.id} Y${d.size} ${SUPPLIERS[d.sup].name} ${d.po} ${d.tag} ${d.cert ? d.cert.no + ' ' + d.cert.heat : 'no certificate'} ${s}`.toLowerCase() }; });
  const log = st.log.slice().reverse();
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Records</h2><p class="muted">Every delivery, certificate, weigh test and decision, kept together for client and audit questions. Search by heat number, supplier, certificate or delivery.</p></div></div>
    ${flashHtml()}
    <div class="card"><label class="search-l" for="rec-q">Search the records</label><input class="search-in" id="rec-q" type="search" placeholder="For example N-77840 or Northbar" value="${esc(query)}" autocomplete="off"><p class="small muted mb-0" id="rec-n" aria-live="polite"></p></div>
    <div class="card flush"><div class="card-h"><h3>Material register</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample material register for ${PROJECT.name}</caption>
      <thead><tr><th scope="col">Delivery</th><th scope="col">Heat on tag</th><th scope="col">Certificate</th><th scope="col" class="num">Weigh check</th><th scope="col">Status</th></tr></thead>
      <tbody>${rows.map(({ d, w, s, text }) => `<tr data-q="${esc(text)}"><th scope="row">${d.id} · Y${d.size}<span class="reg">${esc(SUPPLIERS[d.sup].name)} · ${tonnes(d.t)}</span></th><td class="mono">${esc(d.tag)}</td><td>${d.cert ? `<span class="mono">${esc(d.cert.no)}</span><span class="reg">heat ${esc(d.cert.heat)}</span>` : 'None'}</td><td class="num">${w.n ? pct(w.dev) : 'Not done'}</td><td>${statusChip(s)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><h3>${ICON.doc} Activity</h3><ul class="checklist acts">${log.map((x) => `<li data-q="${esc(`${x.ref} ${x.what} ${byId(x.ref) ? byId(x.ref).tag + ' ' + SUPPLIERS[byId(x.ref).sup].name : ''}`.toLowerCase())}"><span><b>${esc(x.t)} · ${esc(x.ref)}</b>${esc(x.what)}</span></li>`).join('')}</ul></div>`;
}

function applySearch() {
  const box = app.querySelector('#rec-q');
  if (!box) return;
  const q = box.value.trim().toLowerCase();
  let n = 0;
  app.querySelectorAll('[data-q]').forEach((el) => { const hit = !q || el.dataset.q.includes(q); el.hidden = !hit; if (hit && el.tagName === 'TR') n += 1; });
  const out = app.querySelector('#rec-n');
  if (out) out.textContent = q ? `${n} of ${DELIVERIES.length} deliveries match “${box.value.trim()}”.` : '';
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'delivery' ? viewDelivery(r.id) : r.view === 'weigh' ? viewWeigh() : r.view === 'records' ? viewRecords() : viewDeliveries();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  applySearch();
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}
const keepFocus = (sel) => { const el = app.querySelector(sel); if (el) el.focus(); };
const delOf = (fid) => byId(fid.split('-')[0]);

app.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-wsel]');
  if (a) { wSel = a.dataset.wsel; wErr = ''; return; }
  const t = e.target.closest('button');
  if (!t) return;
  const ds = t.dataset;
  if (ds.act === 'reset') { st = { v: 1, ...freshState() }; wSel = 'D08'; wErr = ''; query = ''; save(); say('Demo reset. Findings, decisions, weigh tests and settings are back to the start.'); render(true); return; }
  if (ds.tol) { st.tol = Number(ds.tol); save(); say(`Weigh checks now allow ±${st.tol}% from nominal.`); render(); keepFocus(`[data-tol="${ds.tol}"]`); return; }
  if (ds.clear) {
    const sel = app.querySelector(`#r-${CSS.escape(ds.clear)}`), reason = sel ? sel.value : reasonsFor(ds.clear)[0], d = delOf(ds.clear);
    const f = flags(d, st).find((x) => x.id === ds.clear);
    st.decisions[ds.clear] = { reason }; record(d.id, `Finding cleared: ${f ? f.title : ds.clear}. Reason: ${reason}`); save();
    say(`Finding cleared on ${d.id}. The reason is kept on the record.`); render(true); return;
  }
  if (ds.undo) { const d = delOf(ds.undo); delete st.decisions[ds.undo]; record(d.id, 'Clearing undone; the finding is open again'); save(); say('Undone. The finding is open again.'); render(true); return; }
  if (ds.release) { const d = byId(ds.release); st.status[d.id] = { s: 'released' }; record(d.id, `Released to site: ${label(d)}`); save(); say(`${d.id} released to site.`); render(true); return; }
  if (ds.reject) {
    const d = byId(ds.reject), sel = app.querySelector(`#x-${CSS.escape(d.id)}`), reason = sel ? sel.value : REJECT[0];
    st.status[d.id] = { s: 'rejected', reason }; record(d.id, `Delivery rejected: ${reason}`); save(); say(`${d.id} rejected. Nothing was sent to the supplier from the demo.`); render(true); return;
  }
  if (ds.reopen) { const d = byId(ds.reopen); delete st.status[d.id]; record(d.id, 'Decision undone; delivery reopened'); save(); say(`${d.id} reopened.`); render(true); return; }
  if (ds.unweigh) {
    const [id, j] = ds.unweigh.split(':');
    if (st.weighs[id]) { st.weighs[id].splice(Number(j), 1); if (!st.weighs[id].length) delete st.weighs[id]; }
    wSel = id; record(id, 'Weigh test removed'); save(); say('Weigh test removed.'); render(true);
  }
});

app.addEventListener('submit', (e) => {
  if (e.target.id !== 'weigh-form') return;
  e.preventDefault();
  const fd = new FormData(e.target);
  const id = String(fd.get('del')), len = Number(fd.get('len')), kg = Number(fd.get('kg'));
  wSel = id;
  if (!(len >= 0.3 && len <= 12)) { wErr = 'Enter the sample length in metres, from 0.3 to 12.'; render(); keepFocus('[name="len"]'); return; }
  if (!(kg > 0 && kg <= 200)) { wErr = 'Enter the weight in kilograms, more than 0 and up to 200.'; render(); keepFocus('[name="kg"]'); return; }
  const d = byId(id), per = kg / len, nom = nominalMass(d.size);
  if (per < nom * 0.4 || per > nom * 1.8) { wErr = `${f3(per)} kg per metre is not plausible for a Y${d.size} bar (nominal ${f3(nom)}). Check the length and the weight.`; render(); keepFocus('[name="kg"]'); return; }
  wErr = '';
  (st.weighs[id] = st.weighs[id] || []).push([len, kg]);
  record(id, `Weigh test logged: ${f3(kg)} kg over ${len.toFixed(2)} m (${f3(per)} kg/m)`);
  save();
  const w = weigh(d, st);
  say(`Logged on ${id}: ${f3(per)} kg/m. The average of ${w.n} test${w.n > 1 ? 's' : ''} is ${pct(w.dev)} from nominal Y${d.size}.`);
  render(true);
});

app.addEventListener('change', (e) => {
  if (e.target.name === 'del' && e.target.closest('#weigh-form')) { wSel = e.target.value; wErr = ''; render(); keepFocus('[name="del"]'); }
});
app.addEventListener('input', (e) => { if (e.target.id === 'rec-q') { query = e.target.value; applySearch(); } });

window.addEventListener('hashchange', () => render(true));
render(false);
