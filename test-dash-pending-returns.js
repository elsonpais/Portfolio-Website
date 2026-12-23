const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('D:/Elson Pais/Projects/Indent/dashboard/index.html', 'utf8');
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
        _html: '',
        _children: [],
        _parent: null,
        _aria: {},
        _listeners: {},
        dataset: {},
        selectedIndex: 0,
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
        contains(name) {
            return node.className.split(/\s+/).includes(name);
        },
    };
    node.setAttribute = (k, v) => {
        if (k === 'class') node.className = String(v);
        if (k === 'aria-label') node._aria.label = String(v);
        if (k === 'aria-expanded') node._aria.expanded = String(v);
        if (k === 'id') node.id = String(v);
    };
    node.getAttribute = (k) => (k === 'aria-label' ? node._aria.label || null : null);
    node.addEventListener = (type, fn) => {
        (node._listeners[type] || (node._listeners[type] = [])).push(fn);
    };
    node.removeEventListener = () => {};
    node.appendChild = (child) => {
        child._parent = node;
        node._children.push(child);
        return child;
    };
    node.contains = (other) => {
        if (other === node) return true;
        return node._children.some(child => child.contains && child.contains(other));
    };
    node.closest = (sel) => {
        let cur = node;
        while (cur) {
            if (matches(cur, sel)) return cur;
            cur = cur._parent;
        }
        return null;
    };
    node.querySelector = (sel) => queryDeep(node, sel);
    node.querySelectorAll = (sel) => {
        const all = [];
        walk(node, all);
        return all.filter(el => el !== node && matches(el, sel));
    };
    node.focus = () => {};
    node.click = () => {};
    node.getBoundingClientRect = () => ({ top: 100, left: 20, bottom: 130, right: 160, width: 140, height: 30 });
    Object.defineProperty(node, 'innerHTML', {
        get() { return node._html; },
        set(v) {
            node._html = String(v);
            node._children = [];
            parseHtml(node, node._html);
        },
    });
    return node;
}

function walk(node, out) {
    out.push(node);
    (node._children || []).forEach(child => walk(child, out));
}

function matchesSimple(el, sel) {
    sel = sel.trim();
    if (!sel) return false;
    if (sel.startsWith('.')) return el.className.split(/\s+/).includes(sel.slice(1));
    if (/^[a-z0-9-]+$/i.test(sel)) return el.tagName.toLowerCase() === sel.toLowerCase();
    return false;
}

function matches(el, sel) {
    if (!sel) return false;
    if (sel.includes(',')) return sel.split(',').some(part => matches(el, part.trim()));
    return matchesSimple(el, sel);
}

function queryDeep(node, sel) {
    const parts = sel.trim().split(/\s+/).filter(Boolean);
    function search(start, partIndex) {
        const all = [];
        walk(start, all);
        for (const el of all) {
            if (el === start) continue;
            if (!matchesSimple(el, parts[partIndex])) continue;
            if (partIndex === parts.length - 1) return el;
            const nested = search(el, partIndex + 1);
            if (nested) return nested;
        }
        return null;
    }
    return parts.length ? search(node, 0) : null;
}

function parseHtml(parent, html) {
    const re = /<(\/?)([a-zA-Z0-9-]+)([^>]*)>/g;
    const stack = [parent];
    let m;
    while ((m = re.exec(html))) {
        const closing = m[1] === '/';
        const tag = m[2].toLowerCase();
        const attrs = m[3] || '';
        if (closing) {
            if (stack.length > 1) stack.pop();
            continue;
        }
        const child = makeEl(tag);
        const classM = /class="([^"]*)"/.exec(attrs);
        if (classM) child.className = classM[1];
        const aria = /aria-label="([^"]*)"/.exec(attrs);
        if (aria) child._aria.label = aria[1];
        const idM = /\sid="([^"]*)"/.exec(attrs);
        if (idM) child.id = idM[1];
        if (/(^|\s)checked(\s|=|$)/.test(attrs)) child.checked = true;
        if (/(^|\s)hidden(\s|=|>|$)/.test(attrs)) child.hidden = true;
        if (/(^|\s)disabled(\s|=|>|$)/.test(attrs)) child.disabled = true;
        child._parent = stack[stack.length - 1];
        stack[stack.length - 1]._children.push(child);
        const selfClose = /\/\s*$/.test(attrs) || tag === 'input' || tag === 'br' || tag === 'hr' || tag === 'img';
        if (!selfClose) stack.push(child);
    }
}

const elements = new Map();
const documentListeners = {};
const windowListeners = {};
const storage = { jwt_token: 'tok', id: '7', name: 'Ada' };

const document = {
    body: makeEl('body'),
    addEventListener(type, fn) { (documentListeners[type] || (documentListeners[type] = [])).push(fn); },
    removeEventListener() {},
    getElementById(id) {
        if (!elements.has(id)) elements.set(id, makeEl(id));
        return elements.get(id);
    },
    createElement: (tag) => makeEl(tag),
    querySelector() { return null; },
    querySelectorAll() { return []; },
};

const location = { href: 'http://127.0.0.1/dashboard/index.html', pathname: '/dashboard/index.html', search: '', hash: '' };
const calls = [];
const pendingPayload = [
    {
        json: {
            request_id: 'REQ-2',
            created_at: '2026-03-02 10:00:00',
            drop_destination: 'Hub B',
            pending_parts_count: 1,
            has_shortfall: false,
            items: JSON.stringify([{
                ipn: 'IPN-2',
                part_name: 'Bolt',
                model_number: 'B-2',
                unit: 'Nos',
                requested_qty: 4,
                returned_qty: 1,
                remaining_qty: 3,
                return_status: 'Partial',
                has_shortfall: false,
            }]),
        },
    },
    {
        request_id: 'REQ-1',
        created_at: '2026-01-01 09:00:00',
        drop_destination: 'Hub A',
        pending_parts_count: 2,
        has_shortfall: true,
        items: [{
            json: {
                ipn: 'IPN-1',
                part_name: 'Washer',
                model_number: 'W-1',
                unit: 'Kg',
                requested_qty: 5,
                returned_qty: 2,
                remaining_qty: 3,
                return_status: 'Partial',
                has_shortfall: true,
            },
        }],
    },
];

function jsonResponse(body, ok = true, status = 200) {
    const text = JSON.stringify(body);
    return { ok, status, text: async () => text };
}

const fetch = async (url) => {
    calls.push(String(url));
    const u = String(url);
    if (u.includes('/webhook/verify')) return jsonResponse({ ok: false }, false, 401);
    if (u.includes('fetch_pending_returns_for_user')) return jsonResponse(pendingPayload);
    if (u.includes('check_return_overdue')) {
        return jsonResponse({
            blocked: true,
            block_reasons: ['unreceived'],
            unreceived_count: 2,
            unreceived_contact: 'Instago Warehouse Mumbai',
        });
    }
    if (u.includes('get_requests_by_user_id')) return jsonResponse([{ request_id: 'REQ-9', status: 'Approved', created_at: '2026-02-01' }]);
    if (u.includes('fetch_returns_by_user_id')) return jsonResponse([]);
    if (u.includes('get-cities') || u.includes('get_cities')) return jsonResponse([]);
    return jsonResponse([]);
};

const sandbox = {
    window: null,
    document,
    location,
    localStorage: {
        getItem: (k) => (k in storage ? storage[k] : null),
        setItem: (k, v) => { storage[k] = String(v); },
        removeItem: (k) => { delete storage[k]; },
    },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    fetch,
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
    matchMedia: () => ({ matches: true }),
    getComputedStyle: () => ({}),
    requestAnimationFrame: (fn) => setTimeout(fn, 0),
    navigator: { userAgent: 'node' },
    history: { pushState() {}, replaceState() {} },
};
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.window.addEventListener = (type, fn) => { (windowListeners[type] || (windowListeners[type] = [])).push(fn); };
sandbox.window.removeEventListener = () => {};
sandbox.window.matchMedia = () => ({ matches: true });
sandbox.window.location = location;
sandbox.window.innerHeight = 800;
sandbox.window.innerWidth = 1200;

vm.createContext(sandbox);
vm.runInContext(scripts[0], sandbox);
vm.runInContext(scripts[1], sandbox);

function assert(cond, msg) {
    if (!cond) throw new Error(msg);
}

function page(expr) {
    return vm.runInContext(expr, sandbox);
}

(async () => {
    page("reqActiveTab = 'returns'");
    await page('loadRequesterPanel()');
    const pendingCall = calls.find(u => u.includes('fetch_pending_returns_for_user'));
    assert(pendingCall && pendingCall.includes('user_id=7'), 'pending url ' + pendingCall);
    const blockCall = calls.find(u => u.includes('check_return_overdue'));
    assert(blockCall && blockCall.includes('user_id=7'), 'overdue check url ' + blockCall);
    const rows = page('reqPendingReturnsData');
    assert(rows.length === 2, 'normalized count ' + rows.length);
    const first = rows.find(r => r.request_id === 'REQ-1');
    assert(first && first.items[0].part_name === 'Washer' && first.items[0].has_shortfall, 'unwrapped shortfall item');
    const second = rows.find(r => r.request_id === 'REQ-2');
    assert(second && second.items[0].part_name === 'Bolt', 'parsed string items');

    page('renderRequesterPanel()');
    const list = document.getElementById('req-listReturnsPending');
    assert(list._children.length === 2, 'rendered cards ' + list._children.length);
    const html0 = list._children[0].innerHTML;
    assert(html0.includes('REQ-2'), 'newest first');
    assert(list._children[1].innerHTML.includes('REQ-1'), 'older pending return follows');
    assert(html0.includes('1 part pending'), 'singular parts label');
    assert(html0.includes('aria-label="Select REQ-2"'), 'checkbox label');
    assert(html0.includes('Show pending parts'), 'quick view button');
    assert(html0.includes('Preview details'), 'eye button');
    const shortfallCard = list._children.find(el => el.innerHTML.includes('REQ-1'));
    assert(shortfallCard.innerHTML.includes('Shortfall'), 'shortfall pill');
    assert(String(document.getElementById('req-countReturnsPending').textContent) === '2', 'section count');
    assert(document.getElementById('req-sectionReturnsPending').style.display === '', 'section shown');
    assert(String(document.getElementById('req-tabReturnsBadge').textContent) === '2', 'badge ' + document.getElementById('req-tabReturnsBadge').textContent);
    const unreceivedBanner = document.getElementById('req-returnUnreceivedBanner');
    assert(unreceivedBanner.hidden === false, 'unreceived banner shown');
    assert(unreceivedBanner.className.includes('return-due-banner--unreceived'), 'purple banner');
    assert(!unreceivedBanner.innerHTML.includes('button') && unreceivedBanner.querySelector('button') == null, 'unreceived banner has no button');
    assert(document.getElementById('req-returnUnreceivedBannerText').textContent === '2 returns not yet received by the dispatcher. Your request form will be blocked soon. Please contact Instago Warehouse Mumbai.', 'unreceived banner copy');

    const card = list._children[0];
    const check = card.querySelector('input');
    card._listeners.click[0]({ target: card, preventDefault() {}, stopPropagation() {} });
    assert(page('reqPendingReturnSelection.has("REQ-2")'), 'row click selects');
    assert(card.classList.contains('request-row--selected'), 'selected border class');
    assert(check.checked, 'checkbox follows row');
    assert(document.getElementById('req-pendingReturnSelectedCount').textContent === '1 selected', 'selected count');
    assert(document.getElementById('req-pendingReturnGo').disabled === false, 'return button enabled');

    const all = document.getElementById('req-pendingReturnSelectAll');
    all.checked = true;
    all._listeners.change[0].call(all);
    assert(page('reqPendingReturnSelection.has("REQ-1") && reqPendingReturnSelection.has("REQ-2")'), 'select all filtered');

    page("reqState.search = 'REQ-1'");
    page('renderRequesterPanel()');
    assert(document.getElementById('req-listReturnsPending')._children.length === 1, 'search filters request id');
    assert(page('reqPendingReturnSelection.has("REQ-2")'), 'selection kept across filter');
    document.getElementById('req-pendingReturnClear')._listeners.click[0]();
    assert(page('reqPendingReturnSelection.size === 0'), 'clear');

    page("reqState.search = ''");
    page("currentRequesterUserId = '99'");
    page('renderRequesterPanel()');
    const adminCard = document.getElementById('req-listReturnsPending')._children[0].innerHTML;
    assert(!adminCard.includes('type="checkbox"'), 'admin view hides checkbox');
    assert(document.getElementById('req-pendingReturnSelectBar').style.display === 'none', 'admin view hides bar');
    assert(adminCard.includes('Show pending parts') && adminCard.includes('Preview details'), 'quick view and eye remain');

    const partsBtn = document.getElementById('req-listReturnsPending')._children.find(el => el.innerHTML.includes('REQ-2')).querySelector('.pending-parts-btn');
    partsBtn._listeners.click.forEach(fn => fn({
        pointerType: 'touch', preventDefault() {}, stopPropagation() {}, target: partsBtn,
    }));
    const pop = document.body._children.find(el => el.id === 'pendingPartsPopover');
    assert(pop && pop.hidden === false, 'popover opens on tap');
    assert(pop.innerHTML.includes('REQ-2') && pop.innerHTML.includes('Bolt') && pop.innerHTML.includes('3 of 4 left'), 'popover content ' + pop.innerHTML);

    page("currentRequesterUserId = ''");
    page('reqPendingReturnSelection.add("REQ-1")');
    page('reqPendingReturnSelection.add("REQ-2")');
    document.getElementById('req-pendingReturnGo').disabled = false;
    document.getElementById('req-pendingReturnGo')._listeners.click[0]();
    assert(location.href === '/return/?request_ids=' + encodeURIComponent('REQ-1,REQ-2'), 'return form url ' + location.href);

    page(`
        const plus = (days) => {
            const base = pendingReturnKolkataDayNumber(Date.now()) + days * 86400000;
            const d = new Date(base);
            const y = d.getUTCFullYear();
            const m = String(d.getUTCMonth() + 1).padStart(2, '0');
            const day = String(d.getUTCDate()).padStart(2, '0');
            return y + '-' + m + '-' + day;
        };
        reqPendingReturnsData = reqPendingReturnsData.map(row => {
            if (row.request_id === 'REQ-2') {
                return Object.assign({}, row, {
                    is_overdue: true,
                    overdue_parts_count: 1,
                    max_days_overdue: 4,
                    next_due_date: null,
                    items: row.items.map(item => Object.assign({}, item, { due_date: '2020-01-01' })),
                });
            }
            return Object.assign({}, row, { is_overdue: false, next_due_date: null, items: row.items.map(item => Object.assign({}, item, { due_date: null })) });
        });
        currentRequesterUserId = '';
        renderRequesterPanel();
    `);
    const overdueList = document.getElementById('req-listReturnsOverdue');
    assert(document.getElementById('req-sectionReturnsOverdue').style.display === '', 'overdue section shown');
    assert(overdueList._children.length === 1 && overdueList._children[0].innerHTML.includes('REQ-2'), 'overdue section lists the overdue request');
    const pendingList = document.getElementById('req-listReturnsPending');
    assert(pendingList._children[0].innerHTML.includes('REQ-2') && pendingList._children[1].innerHTML.includes('REQ-1'), 'pending list keeps date order');
    const overdueCard = pendingList._children.find(el => el.innerHTML.includes('REQ-2'));
    assert(overdueCard.classList.contains('request-row--overdue'), 'overdue left border');
    assert(overdueCard.innerHTML.includes('Overdue · 1 part · 4 days'), 'overdue pill ' + overdueCard.innerHTML);
    const quietCard = document.getElementById('req-listReturnsPending')._children.find(el => el.innerHTML.includes('REQ-1'));
    assert(!quietCard.innerHTML.includes('pending-return-due-pill'), 'no pill before the clock starts');
    const banner = document.getElementById('req-returnDueBanner');
    assert(banner.hidden === false && banner.className.includes('return-due-banner--overdue'), 'overdue banner');
    assert(document.getElementById('req-returnDueBannerText').textContent === 'You have 1 overdue part across 1 request. Return them to raise new requests.', 'overdue banner copy');
    location.href = 'http://127.0.0.1/dashboard/index.html';
    document.getElementById('req-returnDueBannerGo')._listeners.click[0].call(document.getElementById('req-returnDueBannerGo'));
    assert(location.href === '/return/?request_ids=' + encodeURIComponent('REQ-2'), 'overdue banner url ' + location.href);

    const overdueBtn = overdueCard.querySelector('.pending-parts-btn');
    overdueBtn._listeners.click.forEach(fn => fn({
        pointerType: 'touch', preventDefault() {}, stopPropagation() {}, target: overdueBtn,
    }));
    const overduePop = document.body._children.find(el => el.id === 'pendingPartsPopover');
    assert(overduePop.innerHTML.includes('days overdue'), 'popover overdue ' + overduePop.innerHTML);

    page("currentRequesterUserId = '99'; renderRequesterPanel();");
    assert(document.getElementById('req-returnDueBanner').hidden === true, 'admin view hides banner');
    assert(document.getElementById('req-returnUnreceivedBanner').hidden === true, 'admin view hides unreceived banner');

    page(`
        const soon = plus(3);
        const later = plus(12);
        reqPendingReturnsData = reqPendingReturnsData.map(row => {
            if (row.request_id === 'REQ-2') {
                return Object.assign({}, row, {
                    is_overdue: false,
                    overdue_parts_count: null,
                    max_days_overdue: null,
                    next_due_date: soon,
                    items: row.items.map(item => Object.assign({}, item, { due_date: soon })),
                });
            }
            return Object.assign({}, row, {
                is_overdue: false,
                next_due_date: later,
                items: row.items.map(item => Object.assign({}, item, { due_date: later })),
            });
        });
        currentRequesterUserId = '';
        renderRequesterPanel();
    `);
    const soonCard = document.getElementById('req-listReturnsPending')._children.find(el => el.innerHTML.includes('REQ-2'));
    assert(soonCard.innerHTML.includes('Due in 3 days') && soonCard.innerHTML.includes('pending-return-due-pill--soon'), 'amber due pill');
    assert(!soonCard.classList.contains('request-row--overdue'), 'due soon is not a red border');
    const laterCard = document.getElementById('req-listReturnsPending')._children.find(el => el.innerHTML.includes('REQ-1'));
    assert(laterCard.innerHTML.includes('Due in 12 days') && laterCard.innerHTML.includes('pending-return-due-pill--later'), 'grey due pill');
    assert(document.getElementById('req-returnDueBanner').className.includes('return-due-banner--soon'), 'amber banner');
    assert(document.getElementById('req-returnDueBannerText').textContent === '1 part due for return within 5 days.', 'soon banner copy');
    assert(document.getElementById('req-returnDueBannerGo').dataset.requestIds === 'REQ-2', 'soon banner ids');

    page(`
        const today = (() => {
            const base = pendingReturnKolkataDayNumber(Date.now());
            const d = new Date(base);
            const y = d.getUTCFullYear();
            const m = String(d.getUTCMonth() + 1).padStart(2, '0');
            const day = String(d.getUTCDate()).padStart(2, '0');
            return y + '-' + m + '-' + day;
        })();
        reqPendingReturnsData = [Object.assign({}, reqPendingReturnsData[0], { is_overdue: false, next_due_date: today, items: [] })];
        renderRequesterPanel();
    `);
    assert(document.getElementById('req-listReturnsPending')._children[0].innerHTML.includes('Due today'), 'due today');

    page(`
        const source = [
            { request_id: 'C', is_overdue: false, next_due_date: null, created_at: '2026-01-03', max_days_overdue: null },
            { request_id: 'A', is_overdue: true, max_days_overdue: 2, next_due_date: '2026-01-01', created_at: '2026-06-01' },
            { request_id: 'B', is_overdue: true, max_days_overdue: 9, next_due_date: null, created_at: '2026-01-01' },
            { request_id: 'D', is_overdue: false, next_due_date: '2026-12-20', created_at: '2026-01-01' },
            { request_id: 'E', is_overdue: false, next_due_date: '2026-12-01', created_at: '2026-08-01' },
            { request_id: 'F', is_overdue: false, next_due_date: null, created_at: '2026-01-02' },
            { request_id: 'G', is_overdue: true, max_days_overdue: 9, created_at: '2026-01-01' },
        ];
        global.__pendingSortIds = sortPendingReturns(source).map(row => row.request_id).join(',');
        global.__pendingSortUntouched = source.map(row => row.request_id).join(',');
        const parts = [
            { part_name: 'Later', due_date: '2026-12-20', days_overdue: null },
            { part_name: 'NoDate', due_date: null, days_overdue: null },
            { part_name: 'Most', due_date: '2026-01-01', days_overdue: 20 },
            { part_name: 'Soon', due_date: '2026-12-01', days_overdue: 0 },
            { part_name: 'Less', due_date: '2026-02-01', days_overdue: 4 },
        ];
        global.__partSort = sortPendingReturnParts(parts).map(item => item.part_name).join(',');
        global.__partSortUntouched = parts.map(item => item.part_name).join(',');
    `);
    assert(page('global.__pendingSortIds') === 'B,G,A,E,D,F,C', 'overdue then due then undated ' + page('global.__pendingSortIds'));
    assert(page('global.__pendingSortUntouched') === 'C,A,B,D,E,F,G', 'sort leaves the original list');
    assert(page('global.__partSort') === 'Most,Less,Soon,Later,NoDate', 'parts overdue then due date ' + page('global.__partSort'));
    assert(page('global.__partSortUntouched') === 'Later,NoDate,Most,Soon,Less', 'part sort leaves the original list');

    page(`
        currentRequesterUserId = '';
        reqReturnBlockState = { block_reasons: ['overdue'], unreceived_count: 4, unreceived_contact: 'Desk' };
        renderRequesterPanel();
    `);
    assert(document.getElementById('req-returnUnreceivedBanner').hidden === true, 'overdue reason alone does not show the purple banner');
    assert(document.getElementById('req-returnDueBanner').hidden === false, 'overdue banner still comes from pending returns');
    page(`
        reqReturnBlockState = { block_reasons: ['unreceived'], unreceived_count: 1, unreceived_contact: 'North Warehouse' };
        renderRequesterPanel();
    `);
    assert(document.getElementById('req-returnUnreceivedBannerText').textContent === '1 return not yet received by the dispatcher. Your request form will be blocked soon. Please contact North Warehouse.', 'singular contact copy');
    page(`
        reqReturnBlockState = normalizeReturnBlockState([{ json: { block_reasons: '["unreceived"]', unreceived_count: '3' } }]);
        renderRequesterPanel();
    `);
    assert(page('reqReturnBlockState.unreceived_contact') === 'Instago Warehouse Mumbai', 'contact fallback');
    assert(document.getElementById('req-returnUnreceivedBannerText').textContent.startsWith('3 returns not yet received'), 'parsed wrapped payload');

    console.log('dashboard pending returns ok');

    // ── Staff panels (Approver + Dispatcher read-only pending returns) ───────

    const staffPendingPayload = [
        {
            request_id: 'REQ-10',
            created_at: '2026-03-01 08:00:00',
            drop_destination: 'City A',
            requester_id: '5',
            requester_name: 'John Doe',
            city_id: 'C1',
            pending_parts_count: 2,
            has_shortfall: false,
            is_overdue: true,
            overdue_parts_count: 2,
            max_days_overdue: 7,
            next_due_date: null,
            items: [],
        },
        {
            request_id: 'REQ-11',
            created_at: '2026-03-02 08:00:00',
            drop_destination: 'City B',
            requester_id: '6',
            requester_name: 'Jane Smith',
            city_id: 'C2',
            pending_parts_count: 1,
            has_shortfall: false,
            is_overdue: false,
            overdue_parts_count: null,
            max_days_overdue: null,
            next_due_date: '2026-12-01',
            items: [],
        },
    ];

    // Manually set aprPendingReturnsData and dspPendingReturnsData
    page(`
        aprPendingReturnsData = ${JSON.stringify(staffPendingPayload)}.map(normalizePendingReturnRequest).filter(Boolean);
        dspPendingReturnsData = aprPendingReturnsData.slice();
    `);

    const aprPending = page('aprPendingReturnsData');
    assert(aprPending.length === 2, 'apr pending rows normalized ' + aprPending.length);
    assert(aprPending[0].requester_name === 'John Doe', 'requester_name preserved on apr row');

    // Test renderAprReturnsTab with pending data
    page(`
        aprActiveTab = 'returns';
        aprReturnAllData = [];
        renderAprPanel();
    `);

    const aprOverdueSec = document.getElementById('apr-sectionReturnsOverdue');
    const aprPendingSec = document.getElementById('apr-sectionReturnsPending');
    assert(aprOverdueSec.style.display === '', 'apr overdue section shown');
    assert(aprPendingSec.style.display === '', 'apr pending section shown');

    const aprOverdueList = document.getElementById('apr-listReturnsOverdue');
    const aprPendingList = document.getElementById('apr-listReturnsPending');
    assert(aprOverdueList._children.length === 1, 'apr overdue list has 1 card ' + aprOverdueList._children.length);
    assert(aprPendingList._children.length === 2, 'apr pending list has 2 cards ' + aprPendingList._children.length);

    // Cards are read-only: no checkbox, but show requester_name
    const aprOverdueCard = aprOverdueList._children[0];
    assert(!aprOverdueCard.innerHTML.includes('type="checkbox"'), 'apr overdue card has no checkbox (readOnly)');
    assert(aprOverdueCard.innerHTML.includes('John Doe'), 'apr overdue card shows requester_name');
    assert(aprOverdueCard.innerHTML.includes('REQ-10'), 'apr overdue card shows request id');

    const aprPendingCard0 = aprPendingList._children[0];
    assert(!aprPendingCard0.innerHTML.includes('type="checkbox"'), 'apr pending card has no checkbox (readOnly)');

    // section count badge
    assert(String(document.getElementById('apr-countReturnsOverdue').textContent) === '1', 'apr overdue count badge');
    assert(String(document.getElementById('apr-countReturnsPending').textContent) === '2', 'apr pending count badge');

    // Now test dsp panel
    page(`
        dspActiveTab = 'returns';
        dspAllData = [];
        dspReturnAllData = [];
        dspAdhocAllData = [];
        renderDspPanel();
    `);

    const dspOverdueSec = document.getElementById('dsp-sectionReturnsOverdue');
    const dspPendingSec = document.getElementById('dsp-sectionReturnsPending');
    assert(dspOverdueSec.style.display === '', 'dsp overdue section shown');
    assert(dspPendingSec.style.display === '', 'dsp pending section shown');

    const dspOverdueList = document.getElementById('dsp-listReturnsOverdue');
    assert(dspOverdueList._children.length === 1, 'dsp overdue list has 1 card ' + dspOverdueList._children.length);

    const dspPendingCard0 = document.getElementById('dsp-listReturnsPending')._children[0];
    assert(!dspPendingCard0.innerHTML.includes('type="checkbox"'), 'dsp pending card has no checkbox (readOnly)');
    assert(dspPendingCard0.innerHTML.includes('John Doe'), 'dsp pending card shows requester_name');

    assert(String(document.getElementById('dsp-countReturnsOverdue').textContent) === '1', 'dsp overdue count badge');
    assert(String(document.getElementById('dsp-countReturnsPending').textContent) === '2', 'dsp pending count badge');

    page(`
        global.__returnIds = returnRequestIdList({ request_id: '{REQ-9,REQ-10}' }).join(',');
        global.__joinedIds = returnRequestIdList({ request_ids: '["REQ-9","REQ-11"]' }).join(',');
        const logs = [
            { return_id: 'RET-1', request_id: 'REQ-9, REQ-2', created_at: '2026-03-01 10:00:00', returner_name: 'Ada', dispatch_mode: 'Courier', tracking_number: 'TRK-1' },
            { return_id: 'RET-2', request_id: '{REQ-8}', created_at: '2026-03-02 10:00:00', returner_name: 'Bea' },
            { return_id: 'RET-3', request_id: null, created_at: '2026-03-03 10:00:00', returner_name: 'Cara', dispatch_mode: 'Hand' },
        ];
        const details = [
            { return_id: 'RET-1', request_id: 'REQ-9', ipn: 'IPN-1', part_name: 'Bolt', model_number: 'B-1', quantity: 2, unit: 'Nos', received_quantity: 1, receiver_comments: 'Short' },
            { id: 2, return_id: 'RET-3', request_id: 'req-9', ipn: 'IPN-2', part_name: 'Nut', quantity: 1 },
        ];
        const linked = returnsLinkedToRequest(logs, details, 'REQ-9');
        global.__linkedIds = linked.logs.map(row => row.return_id).join(',');
        global.__returnCards = buildModalReturnDispatchCards(linked.logs, linked.details, null);
    `);
    const returnCards = page('global.__returnCards');
    assert(page('global.__returnIds') === 'REQ-9,REQ-10', 'postgres array request ids ' + page('global.__returnIds'));
    assert(page('global.__joinedIds') === 'REQ-9,REQ-11', 'json request id list ' + page('global.__joinedIds'));
    assert(page('global.__linkedIds') === 'RET-1,RET-3', 'linked return logs ' + page('global.__linkedIds'));
    assert(returnCards.length === 2 && returnCards.some(card => card.returnId === 'RET-1'), 'return dispatches for this request');
    const ret1 = returnCards.find(card => card.returnId === 'RET-1');
    assert(ret1.lines.length === 1 && ret1.lines[0].partName === 'Bolt', 'return dispatch line');
    assert(ret1.lines[0].shortfall === true, 'short received qty');
    page('renderModalReturnDispatches(global.__returnCards)');
    const returnList = document.getElementById('modalReturnDispatchesList');
    assert(document.getElementById('modalReturnDispatchesSection').style.display === '', 'return dispatches section shown');
    assert(returnList.innerHTML.includes('Return ID') && returnList.innerHTML.includes('RET-1'), 'return id bar');
    assert(returnList.innerHTML.includes('Bolt') && returnList.innerHTML.includes('Ada') && returnList.innerHTML.includes('TRK-1'), 'return dispatch body');
    assert(!returnList.innerHTML.includes('textarea'), 'return dispatch is read only');
    page('renderModalReturnDispatches([])');
    assert(document.getElementById('modalReturnDispatchesSection').style.display === 'none', 'section hidden when none');

    const dspPanel = html.slice(html.indexOf('id="dsp-tabPanelReturns"'), html.indexOf('id="dsp-tabPanelAdhoc"'));
    const dspSectionOrder = [...dspPanel.matchAll(/id="(dsp-sectionReturns[^"]+)"/g)].map(m => m[1]);
    assert(dspSectionOrder.join(',') === 'dsp-sectionReturnsReview,dsp-sectionReturnsPartial,dsp-sectionReturnsOverdue,dsp-sectionReturnsPending,dsp-sectionReturnsCompleted', 'dsp returns section order ' + dspSectionOrder.join(','));
    const reqPanel = html.slice(html.indexOf('id="req-tabPanelReturns"'), html.indexOf('id="req-tabPanel', html.indexOf('id="req-tabPanelReturns"') + 10));
    assert(reqPanel.includes('id="req-sectionReturnsOverdue"') && reqPanel.indexOf('req-sectionReturnsOverdue') < reqPanel.indexOf('req-sectionReturnsReview'), 'requester returns order unchanged');

    page(`
        const noon = new Date(2026, 11, 1, 12, 0, 0).getTime();
        const stamp = (month, day, hour) => new Date(2026, month, day, hour, 30, 0).toISOString();
        global.__waitDays = {
            same: returnReviewWaitingDays(stamp(11, 1, 8), noon),
            three: returnReviewWaitingDays(stamp(10, 28, 23), noon),
            four: returnReviewWaitingDays(stamp(10, 27, 1), noon),
            five: returnReviewWaitingDays(stamp(10, 26, 23), noon),
            six: returnReviewWaitingDays(stamp(10, 25, 0), noon),
            late: returnReviewWaitingDays(new Date(2026, 10, 30, 23, 30).toISOString(), new Date(2026, 11, 1, 0, 30).getTime()),
        };
        global.__receiveBy = returnReviewReceiveByLabel(stamp(10, 27, 1));
        function daysAgoStamp(n) {
            const d = new Date();
            d.setHours(12, 0, 0, 0);
            d.setDate(d.getDate() - n);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return y + '-' + m + '-' + day + ' 12:00:00';
        }
        dspState.sort = 'date-desc';
        dspState.returnsReview.page = 1;
        dspState.returnsPartial.page = 1;
        dspState.returnsCompleted.page = 1;
        dspPendingReturnsData = [];
        dspAllData = [];
        dspAdhocAllData = [];
        dspReturnAllData = [
            { return_id: 'RET-NEW', receiver_status: 'Pending', status: 'Pending', created_at: daysAgoStamp(1) },
            { return_id: 'RET-OLD', receiver_status: 'Pending', status: 'Pending', created_at: daysAgoStamp(8) },
            { return_id: 'RET-MID', receiver_status: 'Pending', status: 'Pending', created_at: daysAgoStamp(4) },
            { return_id: 'RET-PART', receiver_status: 'Shortfall', status: 'Pending', created_at: daysAgoStamp(20) },
            { return_id: 'RET-DONE-NEW', receiver_status: 'Received', created_at: daysAgoStamp(1) },
            { return_id: 'RET-DONE-OLD', receiver_status: 'Received', created_at: daysAgoStamp(10) },
        ];
        dspActiveTab = 'returns';
        renderDspPanel();
        const review = document.getElementById('dsp-listReturnsReview')._children;
        global.__reviewIds = review.map(el => (el.innerHTML.match(/RET-[A-Z]+/) || [''])[0]).join(',');
        global.__reviewHtml = review.map(el => el.innerHTML);
        global.__reviewClass = review.map(el => el.className);
        global.__partialHtml = document.getElementById('dsp-listReturnsPartial')._children.map(el => el.innerHTML).join('\\n');
        global.__doneIds = document.getElementById('dsp-listReturnsCompleted')._children.map(el => (el.innerHTML.match(/RET-[A-Z0-9-]+/) || [''])[0]).join(',');
        global.__plain = buildReturnReviewCard({ return_id: 'RET-PLAIN', receiver_status: 'Pending', created_at: daysAgoStamp(8) }).innerHTML;
        global.__midLabel = returnReviewReceiveByLabel(daysAgoStamp(4));
    `);
    const waitDays = page('global.__waitDays');
    assert(waitDays.same === 0 && waitDays.three === 3 && waitDays.four === 4 && waitDays.five === 5 && waitDays.six === 6 && waitDays.late === 1, 'calendar waiting days ' + JSON.stringify(waitDays));
    assert(page('global.__receiveBy') === '03 Dec', 'receive by is created plus 6 days ' + page('global.__receiveBy'));
    assert(page('global.__reviewIds') === 'RET-OLD,RET-MID,RET-NEW', 'review queue oldest first ' + page('global.__reviewIds'));
    const reviewHtml = page('global.__reviewHtml');
    const reviewClass = page('global.__reviewClass');
    assert(reviewHtml[0].includes('Requester blocked · 8 days') && reviewClass[0].includes('request-row--review-blocked'), 'blocked review pill');
    assert(reviewHtml[1].includes('Waiting 4 days · receive by ' + page('global.__midLabel')) && reviewHtml[1].includes('pending-return-due-pill--soon'), 'amber review pill');
    assert(reviewHtml[2].includes('Waiting 1 day') && reviewHtml[2].includes('pending-return-due-pill--later') && !reviewClass[2].includes('request-row--review-blocked'), 'grey review pill');
    assert(!page('global.__partialHtml').includes('Waiting') && !page('global.__partialHtml').includes('Requester blocked'), 'partial cards have no waiting pill');
    assert(page('global.__doneIds') === 'RET-DONE-NEW,RET-DONE-OLD', 'completed returns keep date sort ' + page('global.__doneIds'));
    assert(!page('global.__plain').includes('Waiting') && !page('global.__plain').includes('Requester blocked'), 'pill stays off other review cards');

    console.log('staff pending returns ok');
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
