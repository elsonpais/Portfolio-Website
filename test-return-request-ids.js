const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('D:/Elson Pais/Projects/Indent/return/index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);

function makeEl(tag) {
    const node = {
        tagName: String(tag || 'div').toUpperCase(),
        id: '',
        className: '',
        style: {},
        hidden: false,
        value: '',
        checked: false,
        indeterminate: false,
        disabled: false,
        textContent: '',
        innerHTML: '',
        dataset: {},
        _children: [],
        _parent: null,
        _listeners: {},
    };
    node.classList = {
        add(...names) {
            const set = new Set(node.className.split(/\s+/).filter(Boolean));
            names.forEach(n => set.add(n));
            node.className = [...set].join(' ');
        },
        remove(...names) {
            const set = new Set(node.className.split(/\s+/).filter(Boolean));
            names.forEach(n => set.delete(n));
            node.className = [...set].join(' ');
        },
        toggle(name, force) {
            const set = new Set(node.className.split(/\s+/).filter(Boolean));
            const has = set.has(name);
            const next = force == null ? !has : !!force;
            if (next) set.add(name); else set.delete(name);
            node.className = [...set].join(' ');
            return next;
        },
        contains(name) { return node.className.split(/\s+/).includes(name); },
    };
    node.setAttribute = (k, v) => { node.dataset[k] = String(v); };
    node.getAttribute = (k) => node.dataset[k] || null;
    node.addEventListener = (type, fn) => { (node._listeners[type] || (node._listeners[type] = [])).push(fn); };
    node.removeEventListener = () => {};
    node.appendChild = (child) => { child._parent = node; node._children.push(child); return child; };
    node.contains = (other) => other === node || node._children.some(c => c.contains && c.contains(other));
    node.closest = () => null;
    node._qs = new Map();
    node.querySelector = (sel) => {
        const key = String(sel);
        if (!node._qs.has(key)) {
            const child = makeEl('div');
            child.className = key.replace(/^[.#]/, '').split(/[^\w-]/)[0];
            node._qs.set(key, child);
        }
        return node._qs.get(key);
    };
    node.querySelectorAll = () => [];
    node.focus = () => {};
    node.click = () => {};
    node.getBoundingClientRect = () => ({ top: 0, left: 0, bottom: 0, right: 0, width: 0, height: 0 });
    return node;
}

const elements = new Map();
const document = {
    body: makeEl('body'),
    addEventListener() {},
    removeEventListener() {},
    getElementById(id) {
        if (!elements.has(id)) elements.set(id, makeEl(id));
        return elements.get(id);
    },
    createElement: (tag) => makeEl(tag),
    querySelector(sel) { return document.body.querySelector(sel); },
    querySelectorAll() { return []; },
};

const location = {
    href: 'http://127.0.0.1/return/index.html',
    pathname: '/return/index.html',
    search: '',
    hash: '',
};
const storage = { jwt_token: 'tok', id: '7' };
const sandbox = {
    document,
    location,
    history: {
        replaceState(_s, _t, url) {
            location.pathname = String(url);
            location.search = '';
            location.href = String(url);
        },
    },
    localStorage: {
        getItem: (k) => (k in storage ? storage[k] : null),
        setItem(k, v) { storage[k] = String(v); },
        removeItem(k) { delete storage[k]; },
    },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    fetch: async () => ({ ok: false, status: 401, text: async () => '{"valid":false}' }),
    console,
    setTimeout,
    clearTimeout,
    URL,
    URLSearchParams,
    Map,
    Set,
    WeakMap,
    Promise,
    JSON,
    Date,
    Math,
    Number,
    String,
    Array,
    Object,
    RegExp,
    encodeURIComponent,
    decodeURIComponent,
    isNaN,
    NaN,
    navigator: { userAgent: 'node' },
    matchMedia: () => ({ matches: false }),
};
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.window.addEventListener = () => {};
sandbox.window.matchMedia = () => ({ matches: false });
sandbox.window.location = location;
sandbox.window.scrollTo = () => {};
sandbox.DcCopy = { initMenu() {}, clearUploadedLink() {} };

vm.createContext(sandbox);
vm.runInContext(scripts[0], sandbox);
vm.runInContext(scripts[1], sandbox);

function assert(cond, msg) {
    if (!cond) throw new Error(msg);
}
function page(expr) {
    return vm.runInContext(expr, sandbox);
}

function seed() {
    page(`
        returnPageState.pendingReturns = new Map([
            ['REQ-1', { request_id: 'REQ-1', created_at: '2026-01-01', drop_destination: 'A', pending_parts_count: 2, has_shortfall: true, items: [
                { ipn: 'A', part_name: 'Washer', model_number: 'W', unit: 'Nos', requested_qty: 5, returned_qty: 1, remaining_qty: 4, return_status: 'Partial', has_shortfall: true },
                { ipn: 'B', part_name: 'Bolt', model_number: 'B', unit: 'Nos', requested_qty: 2, returned_qty: 0, remaining_qty: 2, return_status: 'Pending', has_shortfall: false },
            ]}],
            ['REQ-2', { request_id: 'REQ-2', created_at: '2026-02-01', drop_destination: 'B', pending_parts_count: 1, has_shortfall: false, items: [
                { ipn: 'C', part_name: 'Nut', model_number: 'N', unit: 'Kg', requested_qty: 3, returned_qty: 0, remaining_qty: 3, return_status: 'Pending', has_shortfall: false },
            ]}],
        ]);
        returnPageState.returnSelection = new Map();
        returnPageState.status = 'ready';
        returnPageState.searchQuery = '';
        returnPageState.focusRequestIds = null;
        returnPageState.requestListMode = 'all';
        returnPageState.activeRequestId = null;
        returnPageState.highlightMissingReasons = false;
        returnPageState.partDrafts = new Map();
        returnModeByRequest = false;
        pendingDeepLinkNeedsScroll = false;
    `);
}

seed();
page('renderPendingReturns()');
const before = page('returnModeByRequest');
page('applyPendingReturnRequestIds()');
assert(page('returnModeByRequest') === before && before === false, 'no param leaves mode off');
assert(page('returnPageState.focusRequestIds') === null, 'no param leaves focus off');
assert(page('returnPageState.returnSelection.size') === 0, 'no param leaves selection empty');

location.search = '?request_ids=' + encodeURIComponent(' REQ-2, REQ-9, REQ-2 ,REQ-1 ');
page('applyPendingReturnRequestIds()');
assert(page('returnModeByRequest') === true, 'mode turned on');
assert(location.search === '' && location.pathname === '/return/index.html', 'param removed ' + location.href);
assert(page('returnPageState.requestListMode') === 'focused', 'focused mode');
assert(page('returnPageState.activeRequestId') === 'REQ-2', 'active is first handed-off id');
assert(page('returnPageState.focusRequestIds.has("REQ-1") && returnPageState.focusRequestIds.has("REQ-2") && returnPageState.focusRequestIds.size === 2'), 'focus set');
assert(page('returnPageState.returnSelection.get("REQ-1").get("A").qty === 4 && returnPageState.returnSelection.get("REQ-1").get("A").reason === ""'), 'qty remaining reason empty');
assert(page('returnPageState.returnSelection.get("REQ-1").size === 2'), 'all parts of REQ-1');
assert(page('returnPageState.returnSelection.get("REQ-2").get("C").qty === 3'), 'REQ-2 selected');
assert(document.getElementById('pendingReturnsDeepLinkNote').textContent === '1 request no longer has pending parts and was skipped.', 'skip note ' + document.getElementById('pendingReturnsDeepLinkNote').textContent);
assert(!document.getElementById('pendingReturnsDeepLinkNote').classList.contains('hidden'), 'note visible');
const stageHtml = document.getElementById('pendingReturnsStage').innerHTML;
assert(stageHtml.includes('Show all pending (2)'), 'show all label');
assert(stageHtml.includes('role="listbox"'), 'request listbox');
assert(stageHtml.includes('Select all parts of REQ-2'), 'request checkbox label');
assert(stageHtml.includes('is-active') && stageHtml.includes('REQ-2'), 'active row rendered');
assert(document.getElementById('pendingReturnsBulkText').textContent === '2 requests · 3 parts · 9 units', 'summary ' + document.getElementById('pendingReturnsBulkText').textContent);
assert(page('visiblePendingRequests().map(r => r.request_id).join(",")') === 'REQ-1,REQ-2', 'focused order');
assert(!document.getElementById('returnLogisticsSection').classList.contains('hidden'), 'logistics shown');
assert(document.getElementById('returnByRequestPanel').classList.contains('hidden') === false, 'panel open');

page("returnPageState.searchQuery = 'nut'");
page('renderPendingReturns()');
assert(page('visiblePendingRequests().map(r => r.request_id).join(",")') === 'REQ-2', 'search stays inside focused set');

page('showAllPendingReturns()');
assert(page('returnPageState.requestListMode') === 'all', 'show all leaves focused mode');
assert(page('returnPageState.focusRequestIds.size') === 2, 'show all keeps the handed-off ids');
assert(page('returnPageState.returnSelection.get("REQ-1").size === 2'), 'selection kept');
assert(page('visiblePendingRequests().map(r => r.request_id).join(",")') === 'REQ-2', 'search still applies on the full list');
page("returnPageState.searchQuery = ''");
page('renderPendingReturns()');
assert(page('visiblePendingRequests().length') === 2, 'full list');
assert(!document.getElementById('pendingReturnsStage').innerHTML.includes('pendingReturnsShowAll'), 'show all hidden');

page("setPartQty('REQ-1', 'A', 2); setPartReason('REQ-1', 'A', 'Worn'); togglePart('REQ-1', 'A'); togglePart('REQ-1', 'A');");
assert(page('returnPageState.returnSelection.get("REQ-1").get("A").qty === 2 && returnPageState.returnSelection.get("REQ-1").get("A").reason === "Worn"'), 'part re-tick restores qty and reason');
page("togglePart('REQ-1', 'B');");
assert(page('requestCheckState("REQ-1")') === 'indeterminate', 'partial request is indeterminate');
page('returnPageState.highlightMissingReasons = true; renderPendingReturns();');
assert(document.getElementById('pendingReturnsStage').innerHTML.includes('is-missing-reason'), 'missing reason highlighted');
page("applySharedReason('REQ-2', 'Same');");
assert(page('returnPageState.returnSelection.get("REQ-2").get("C").reason') === 'Same', 'shared reason applied');
page("setPartReason('REQ-2', 'C', '');");
sandbox.window.matchMedia = (query) => ({ matches: String(query).includes('900'), addEventListener() {}, addListener() {} });
page('renderPendingReturns()');
const partsHtml = document.getElementById('pendingReturnsParts').innerHTML;
assert(partsHtml.includes('Select Nut') && partsHtml.includes('Same reason for all selected'), 'desktop parts pane');
assert(!document.getElementById('pendingReturnsStage').innerHTML.includes('pending-request-inline'), 'desktop does not duplicate parts');
page('openPendingReturnReview()');
const reviewHtml = document.getElementById('pendingReturnReviewBody').innerHTML;
assert(!document.getElementById('pendingReturnReview').classList.contains('hidden'), 'review open');
assert(reviewHtml.includes('REQ-1') && reviewHtml.includes('Worn'), 'review groups the selection');
assert(document.getElementById('pendingReturnReviewAlert').textContent === '1 part needs a reason', 'review counts missing reasons ' + document.getElementById('pendingReturnReviewAlert').textContent);

seed();
location.search = '?request_ids=GONE,ALSO';
location.pathname = '/return/';
page('applyPendingReturnRequestIds()');
assert(page('returnModeByRequest') === false, 'invalid ids do not turn mode on');
assert(location.search === '?request_ids=GONE,ALSO', 'invalid ids leave the param');
assert(document.getElementById('pendingReturnsDeepLinkNote').textContent === '2 requests no longer have pending parts and were skipped.', 'plural note');

page(`
    const req2 = returnPageState.pendingReturns.get('REQ-2');
    req2.is_overdue = true;
    req2.overdue_parts_count = 1;
    req2.max_days_overdue = 6;
    req2.items[0].due_date = '2020-01-02';
    req2.items[0].days_overdue = 6;
    const req1 = returnPageState.pendingReturns.get('REQ-1');
    req1.is_overdue = false;
    req1.next_due_date = null;
    req1.items[0].due_date = '2026-12-20';
    req1.items[0].days_overdue = null;
    req1.items[1].due_date = '2020-01-01';
    req1.items[1].days_overdue = 12;
    returnPageState.searchQuery = '';
    returnPageState.requestListMode = 'all';
    returnPageState.activeRequestId = 'REQ-1';
    renderPendingReturns();
`);
assert(page('visiblePendingRequests().map(r => r.request_id).join(",")') === 'REQ-1,REQ-2', 'pending list keeps loaded order');
const overdueRow = document.getElementById('pendingReturnsStage').innerHTML;
assert(overdueRow.includes('Overdue returns') && overdueRow.includes('Pending returns'), 'overdue section above pending');
assert((overdueRow.match(/pending-request-id">REQ-2/g) || []).length === 1, 'overdue request appears only in overdue');
assert((overdueRow.match(/pending-request-id">REQ-1/g) || []).length === 1, 'pending request is not repeated');
page("toggleRequest('REQ-2'); renderPendingReturns();");
assert((document.getElementById('pendingReturnsStage').innerHTML.match(/data-check-state="checked"/g) || []).length === 1, 'selecting an overdue request checks one box');
assert(overdueRow.indexOf('Overdue returns') < overdueRow.indexOf('Pending returns'), 'overdue section is first');
assert(overdueRow.includes('Overdue · 1 part · 6 days'), 'request overdue pill');
assert(overdueRow.includes('is-overdue'), 'overdue row class');
const partsOrder = document.getElementById('pendingReturnsParts').innerHTML;
assert(partsOrder.indexOf('Bolt') < partsOrder.indexOf('Washer'), 'overdue part first ' + partsOrder);
assert(partsOrder.includes('12 days overdue') && partsOrder.includes('Due '), 'part due lines');

console.log('return request_ids ok');
