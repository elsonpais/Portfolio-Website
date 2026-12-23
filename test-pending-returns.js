const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('D:/Elson Pais/Projects/Indent/return/index.html', 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][1][1] + `
this.__api = {
  normalizePendingReturnRequest,
  pendingReturnListFromResponse,
  coerceJsonArray,
  returnPageState,
  togglePart,
  toggleRequest,
  selectAll,
  clearSelection,
  clearVisibleSelection,
  setPartQty,
  setPartReason,
  visiblePendingRequests,
  requestCheckState,
  renderPendingReturns,
  loadPendingReturns,
  pendingReturnSelectionCount,
  partQtyBounds,
};
`;

const elements = new Map();
function makeEl(id) {
  const el = {
    id: id || '',
    nodeType: 1,
    className: '',
    value: '',
    textContent: '',
    _html: '',
    hidden: false,
    disabled: false,
    checked: false,
    indeterminate: false,
    dataset: {},
    style: {},
    files: [],
    attributes: {},
    parentElement: null,
    addEventListener() {},
    removeEventListener() {},
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k]; },
    removeAttribute(k) { delete this.attributes[k]; },
    appendChild(child) { return child; },
    querySelector() { return makeEl(); },
    querySelectorAll() { return []; },
    closest() { return null; },
    focus() {},
    contains() { return false; },
    classList: {
      toggle(name, on) {
        const has = this._set.has(name);
        const next = on == null ? !has : !!on;
        if (next) this._set.add(name); else this._set.delete(name);
        return next;
      },
      add(name) { this._set.add(name); },
      remove(name) { this._set.delete(name); },
      contains(name) { return this._set.has(name); },
      _set: new Set(),
    },
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return this._html; },
    set(v) { this._html = String(v); },
  });
  return el;
}

function getEl(id) {
  if (!elements.has(id)) elements.set(id, makeEl(id));
  return elements.get(id);
}

const store = new Map();
const sandbox = {
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  URL,
  URLSearchParams,
  Number,
  String,
  Math,
  Date,
  Map,
  Set,
  JSON,
  encodeURIComponent,
  decodeURIComponent,
  localStorage: {
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
  },
  document: {
    body: makeEl('body'),
    addEventListener() {},
    removeEventListener() {},
    createElement() { return makeEl(); },
    getElementById(id) { return getEl(id); },
    querySelector() { return makeEl(); },
    querySelectorAll() { return []; },
  },
  window: {},
  location: { href: 'http://localhost/return/', pathname: '/return/', search: '', hash: '' },
  navigator: { clipboard: { writeText: async () => {} } },
  fetch: async () => ({ ok: true, status: 200, text: async () => '[]' }),
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.MaterialRequestAuth = {
  verifyJwtBeforeInit: async () => ({ ok: false, status: 401, parsed: null }),
  isVerificationSuccessful: () => false,
  roleIdAllowedForPage: () => false,
  redirectToUnauthorizedClearingSession() {},
};
sandbox.window.MaterialRequestAuth = sandbox.MaterialRequestAuth;

vm.createContext(sandbox);
vm.runInContext(script, sandbox, { filename: 'return-page.js' });
const api = sandbox.__api;

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

const wrapped = [
  {
    json: {
      request_id: 'REQ-NEW',
      created_at: '2026-11-20 09:15:00',
      drop_destination: 'Mumbai Hub',
      pending_parts_count: 2,
      has_shortfall: false,
      items: JSON.stringify([
        { ipn: 'IPN-1', part_name: 'Brake Pad', model_number: 'BP-9', unit: 'Nos', requested_qty: 5, returned_qty: 2, remaining_qty: 3, return_status: 'partial', has_shortfall: true },
        { ipn: 'IPN-2', part_name: 'Cable', model_number: 'C-1', unit: 'mtr', requested_qty: 10, returned_qty: 0, remaining_qty: 10, return_status: 'pending', has_shortfall: false },
      ]),
    },
  },
  {
    json: {
      request_id: 'REQ-OLD',
      created_at: '2026-01-02 08:00:00',
      drop_destination: 'Pune Warehouse',
      pending_parts_count: '1',
      has_shortfall: 'false',
      items: [
        { json: { ipn: 'IPN-9', part_name: 'Filter', model_number: 'F-2', unit: 'kg', requested_qty: 4, returned_qty: 1, remaining_qty: 3, return_status: 'pending', has_shortfall: false } },
      ],
    },
  },
];

const rows = api.pendingReturnListFromResponse(wrapped).map(api.normalizePendingReturnRequest).filter(Boolean);
assert(rows.length === 2, 'expected 2 requests');
const newer = rows.find(r => r.request_id === 'REQ-NEW');
assert(newer.items.length === 2, 'string items coerced');
assert(newer.items[0].ipn === 'IPN-1', 'ipn');
assert(newer.items[0].remaining_qty === 3, 'remaining');
assert(newer.has_shortfall === true, 'shortfall bubbles from item');
assert(newer.items[0].unit === 'Nos', 'unit normalized');
const older = rows.find(r => r.request_id === 'REQ-OLD');
assert(older.items[0].part_name === 'Filter', 'unwrapped item json');
assert(older.items[0].unit === 'Kg', 'kg unit');
assert(api.pendingReturnListFromResponse([]).length === 0, 'empty array');
assert(api.pendingReturnListFromResponse({ json: [] }).length === 0, 'empty json wrap');
assert(api.coerceJsonArray('[{"ipn":"A"}]')[0].ipn === 'A', 'coerce string');

rows.sort((a, b) => {
  const ta = a.created_at;
  return String(a.created_at).localeCompare(String(b.created_at));
});
api.returnPageState.pendingReturns = new Map();
rows.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
rows.forEach(r => api.returnPageState.pendingReturns.set(r.request_id, r));
api.returnPageState.status = 'ready';
api.returnPageState.searchQuery = '';
api.renderPendingReturns();
const htmlOut = getEl('pendingReturnsStage').innerHTML;
const oldAt = htmlOut.indexOf('REQ-OLD');
const newAt = htmlOut.indexOf('REQ-NEW');
assert(oldAt !== -1 && newAt !== -1 && oldAt < newAt, 'oldest card first, got ' + oldAt + ' ' + newAt);
assert(htmlOut.includes('Shortfall'), 'shortfall badge');
assert(htmlOut.includes('card-badges') && htmlOut.includes('card-actions'), 'empty slots');
assert(htmlOut.includes('3 of 5 Nos left'), 'remaining label');
assert(htmlOut.includes('disabled'), 'stepper disabled until ticked');
assert(htmlOut.includes('2 parts pending'), 'chip');
assert(htmlOut.includes('1 part pending'), 'singular chip');
assert(getEl('pendingReturnsCount').textContent === '2 requests', 'count ' + getEl('pendingReturnsCount').textContent);
assert(getEl('pendingReturnsSelectAllLabel').classList.contains('hidden') === false, 'select all visible');

api.returnPageState.searchQuery = 'brake';
api.renderPendingReturns();
const filtered = getEl('pendingReturnsStage').innerHTML;
assert(filtered.includes('REQ-NEW') && !filtered.includes('REQ-OLD'), 'search by part name');
assert(getEl('pendingReturnsCount').textContent === 'Showing 1 of 2', getEl('pendingReturnsCount').textContent);

api.returnPageState.searchQuery = 'ipn-9';
api.renderPendingReturns();
const byIpn = getEl('pendingReturnsStage').innerHTML;
assert(byIpn.includes('REQ-OLD') && !byIpn.includes('REQ-NEW'), 'search by ipn');

api.returnPageState.searchQuery = '';
api.renderPendingReturns();
api.togglePart('REQ-OLD', 'IPN-9');
assert(api.pendingReturnSelectionCount() === 1, 'one part selected');
assert(api.requestCheckState('REQ-OLD') === 'checked', 'request fully checked');
const afterToggle = getEl('pendingReturnsStage').innerHTML;
assert(afterToggle.includes('data-request-id="REQ-OLD"') && /pending-return-part-check[^>]*checked/.test(afterToggle), 'part checkbox checked in render');
assert(!/pending-return-reason[^>]*disabled/.test(afterToggle.split('REQ-OLD')[1].split('REQ-NEW')[0]), 'reason enabled on ticked part');
assert(getEl('pendingReturnsBulkBar').classList.contains('hidden') === false, 'bulk bar shown');
assert(getEl('pendingReturnsBulkText').textContent.includes('1 part selected'), getEl('pendingReturnsBulkText').textContent);

api.toggleRequest('REQ-NEW');
assert(api.requestCheckState('REQ-NEW') === 'checked', 'header selects all parts');
assert(api.partQtyBounds(newer.items[0]).max === 3, 'max remaining');
const sel = api.returnPageState.returnSelection.get('REQ-NEW').get('IPN-1');
assert(sel.qty === 3, 'default qty is remaining');
api.setPartQty('REQ-NEW', 'IPN-1', 99);
assert(api.returnPageState.returnSelection.get('REQ-NEW').get('IPN-1').qty === 3, 'qty clamped');
api.setPartQty('REQ-NEW', 'IPN-1', 2);
assert(api.returnPageState.returnSelection.get('REQ-NEW').get('IPN-1').qty === 2, 'qty updated');
api.setPartReason('REQ-NEW', 'IPN-1', 'Worn');
assert(api.returnPageState.returnSelection.get('REQ-NEW').get('IPN-1').reason === 'Worn', 'reason stored');

api.returnPageState.searchQuery = 'filter';
api.selectAll();
assert(api.returnPageState.returnSelection.has('REQ-OLD'), 'select all visible');
assert(api.returnPageState.returnSelection.has('REQ-NEW'), 'select all keeps hidden selection');
api.clearVisibleSelection();
assert(!api.returnPageState.returnSelection.has('REQ-OLD'), 'clear visible only');
assert(api.returnPageState.returnSelection.has('REQ-NEW'), 'hidden selection remains');
api.clearSelection();
assert(api.pendingReturnSelectionCount() === 0, 'clear all');

api.returnPageState.status = 'empty';
api.returnPageState.pendingReturns = new Map();
api.renderPendingReturns();
assert(getEl('pendingReturnsStage').innerHTML.includes('Nothing pending to return'), 'empty copy');

api.returnPageState.status = 'error';
api.returnPageState.errorMessage = 'HTTP 500';
api.renderPendingReturns();
assert(getEl('pendingReturnsStage').innerHTML.includes('HTTP 500'), 'error message');
assert(getEl('pendingReturnsStage').innerHTML.includes('pendingReturnsRetry'), 'retry button');

store.set('id', '42');
store.set('jwt_token', 'tok');
let fetchedUrl = '';
let auth = '';
sandbox.fetch = async (url, opts) => {
  fetchedUrl = String(url);
  auth = (opts && opts.headers && opts.headers.Authorization) || '';
  return { ok: true, status: 200, text: async () => '[]' };
};
api.loadPendingReturns().then(() => {
  assert(fetchedUrl.includes('fetch_pending_returns_for_user?user_id=42'), fetchedUrl);
  assert(auth === 'Bearer tok', auth);
  assert(api.returnPageState.status === 'empty', api.returnPageState.status);
  console.log('pending returns logic ok');
}).catch((err) => {
  console.error(err);
  process.exit(1);
});
