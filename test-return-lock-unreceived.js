const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('D:/Elson Pais/Projects/Indent/request/index.html', 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])[1];
const start = script.indexOf('function emptyReturnOverdueState');
const end = script.indexOf('function showReturnLock');
if (start < 0 || end < 0) throw new Error('markers missing');
const slice = script.slice(start, end);
const sandbox = {
    escapeAttr: (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;'),
    MATERIAL_REQUEST_DASHBOARD_URL: '/dashboard/',
};
vm.createContext(sandbox);
vm.runInContext(slice, sandbox);

function assert(cond, msg) {
    if (!cond) throw new Error(msg);
}

assert(script.includes('const RETURN_LOCK_ENFORCED = true'), 'lock enforced');
assert(!script.includes('lockpreview') && !script.includes('sampleReturnLockState'), 'preview toggle removed');

const overdueOnly = sandbox.normalizeReturnOverdueState({
    blocked: true,
    block_reasons: ['overdue'],
    overdue_request_ids: ['REQ-1'],
    requests: [{ request_id: 'REQ-1', part_name: 'Washer', model_number: 'W-1', remaining_qty: 2, due_date: '2026-11-01', days_overdue: 4 }],
});
assert(overdueOnly.blocked && overdueOnly.block_reasons.join() === 'overdue', 'overdue reason ' + overdueOnly.block_reasons);
const overdueHtml = sandbox.returnLockHtml(overdueOnly);
assert(overdueHtml.includes('past the 15-day return limit'), 'overdue copy unchanged');
assert(!overdueHtml.includes('Returns not yet received'), 'no purple section');
assert(!overdueHtml.includes('return-lock-section--overdue'), 'overdue-only table is not wrapped');
assert(overdueHtml.includes('Return now'), 'return button for overdue');
assert(overdueHtml.includes('id="returnLockRecheck"'), 'check again on overdue');
assert(!overdueHtml.includes('Sample data'), 'no sample note');

const waiting = sandbox.normalizeReturnOverdueState({
    blocked: true,
    block_reasons: ['unreceived'],
    unreceived_contact: '',
    unreceived_count: 1,
    unreceived: [{
        return_id: 'RET-9',
        request_ids: ['REQ-8'],
        parts_count: 2,
        returned_on: '2026-11-02',
        receive_by_date: '2026-11-09',
        days_waiting: 6,
    }],
});
assert(waiting.unreceived_contact === 'Instago Warehouse Mumbai', 'contact fallback');
assert(waiting.unreceived[0].days_waiting === 6, 'days waiting');
const waitingHtml = sandbox.returnLockHtml(waiting);
assert(waitingHtml.includes('Returns not yet received'), 'unreceived section');
assert(waitingHtml.includes('RET-9') && waitingHtml.includes('Days waiting'), 'unreceived table');
assert(!waitingHtml.includes('id="returnLockGo"'), 'no return button');
assert(waitingHtml.includes('id="returnLockRecheck"'), 'check again without overdue');
assert(waitingHtml.includes('Back to dashboard'), 'back link remains');

const both = sandbox.normalizeReturnOverdueState({
    blocked: true,
    block_reasons: '["overdue","unreceived"]',
    requests: [{ request_id: 'REQ-2', part_name: 'Bolt', remaining_qty: 1, days_overdue: 3 }],
    unreceived: [{ return_id: 'RET-3', request_ids: 'REQ-2, REQ-4', parts_count: 1, days_waiting: 2, returned_on: '2026-10-01', receive_by_date: '2026-10-08' }],
});
assert(both.block_reasons.join() === 'overdue,unreceived', 'parsed string reasons ' + both.block_reasons);
assert(both.unreceived[0].request_ids.join() === 'REQ-2,REQ-4', 'string request ids');
const bothHtml = sandbox.returnLockHtml(both);
assert(bothHtml.includes('return-lock-section--overdue') && bothHtml.includes('return-lock-section--unreceived'), 'both sections');
assert(bothHtml.includes('id="returnLockGo"'), 'return button when both');
assert(bothHtml.includes('Returns not yet received') && bothHtml.includes('Please contact Instago Warehouse Mumbai'), 'unreceived contact');

const legacy = sandbox.normalizeReturnOverdueState({
    blocked: true,
    requests: [{ request_id: 'REQ-7', part_name: 'Nut', remaining_qty: 1, days_overdue: 2 }],
});
assert(legacy.block_reasons.join() === 'overdue', 'legacy overdue still a reason');

console.log('return lock unreceived ok');

const liveStart = script.indexOf('function emptyReturnOverdueState');
const liveEnd = script.indexOf('function isReturnOverdueBlockedError');
if (liveStart < 0 || liveEnd < 0) throw new Error('live markers missing');
const calls = [];
const warnings = [];
const els = new Map();
function makeEl(id) {
    return {
        id,
        hidden: false,
        innerHTML: '',
        disabled: false,
        dataset: {},
        classList: { add() {}, remove() {}, toggle() {} },
        setAttribute() {},
        addEventListener() {},
        querySelector() { return { hidden: true }; },
    };
}
const live = {
    RETURN_LOCK_ENFORCED: true,
    CHECK_RETURN_OVERDUE_URL: 'https://autoflow.iril.in/webhook/check_return_overdue',
    MATERIAL_REQUEST_DASHBOARD_URL: '/dashboard/',
    returnOverdueState: { blocked: false },
    escapeAttr: (v) => String(v ?? ''),
    materialRequestUserIdForPayload: () => 7,
    localStorage: { getItem: () => 'tok' },
    console: { warn: (...args) => warnings.push(args.join(' ')) },
    fetch: async (url) => {
        calls.push(String(url));
        const next = liveQueue.shift();
        if (next instanceof Error) throw next;
        return next;
    },
    document: {
        getElementById(id) {
            if (!els.has(id)) els.set(id, makeEl(id));
            return els.get(id);
        },
    },
    window: {
        __tokenVerifyResult: null,
        MaterialRequestAuth: {
            roleIdAllowedForPage(result, allowed) {
                const role = result && result.role;
                return allowed.includes(role);
            },
        },
        location: { href: '' },
    },
};
let liveQueue = [];
vm.createContext(live);
vm.runInContext(script.slice(liveStart, liveEnd), live);

function jsonResponse(body, ok = true, status = 200) {
    return { ok, status, text: async () => JSON.stringify(body) };
}

(async () => {
    live.window.__tokenVerifyResult = { role: 2 };
    await live.refreshReturnLock();
    assert(calls.length === 0, 'admin is not checked');
    assert(live.document.getElementById('materialForm').hidden === false, 'admin form stays open');

    live.window.__tokenVerifyResult = { role: 3 };
    liveQueue.push(jsonResponse({
        blocked: true,
        block_reasons: ['overdue'],
        overdue_request_ids: ['REQ-1'],
        requests: [{ request_id: 'REQ-1', part_name: 'Washer', remaining_qty: 1, days_overdue: 4 }],
    }));
    await live.refreshReturnLock();
    assert(calls.length === 1 && calls[0].includes('user_id=7'), 'requester check url');
    assert(live.document.getElementById('materialForm').hidden === true, 'blocked form hidden');
    assert(live.document.getElementById('returnLockScreen').hidden === false, 'lock screen shown');
    assert(live.document.getElementById('returnLockScreen').innerHTML.includes('REQ-1'), 'fresh overdue data');

    liveQueue.push(jsonResponse({ ok: false }, false, 503));
    await live.refreshReturnLock({ manual: true });
    assert(warnings.some(line => line.includes('check_return_overdue failed')), 'failure warns');
    assert(live.document.getElementById('materialForm').hidden === false, 'outage does not keep the lock');

    liveQueue.push(new Error('offline'));
    await live.refreshReturnLock();
    assert(live.document.getElementById('materialForm').hidden === false, 'network error stays open');

    console.log('return lock enforcement ok');
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
