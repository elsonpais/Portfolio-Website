const fs = require('fs');
const vm = require('vm');

function makeEl(tag) {
    const node = {
        tagName: String(tag || 'div').toUpperCase(),
        id: '',
        className: '',
        textContent: '',
        disabled: false,
        innerHTML: '',
        dataset: {},
        files: [],
        type: '',
        href: '',
        download: '',
        _children: [],
        _parent: null,
        _listeners: {},
    };
    node.classList = {
        _set: new Set(),
        add(...names) { names.forEach(n => node.classList._set.add(n)); node.className = [...node.classList._set].join(' '); },
        remove(...names) { names.forEach(n => node.classList._set.delete(n)); node.className = [...node.classList._set].join(' '); },
        toggle(name) {
            if (node.classList._set.has(name)) node.classList.remove(name);
            else node.classList.add(name);
        },
        contains(name) { return node.classList._set.has(name); },
    };
    node.setAttribute = (k, v) => {
        if (k === 'class') node.className = String(v);
        if (k === 'data-copy') node.dataset.copy = String(v);
        if (k === 'data-dc-action') node.dataset.dcAction = String(v);
        node._attr = node._attr || {};
        node._attr[k] = String(v);
    };
    node.getAttribute = (k) => (node._attr && node._attr[k]) || null;
    node.addEventListener = (type, fn) => { (node._listeners[type] || (node._listeners[type] = [])).push(fn); };
    node.appendChild = (child) => { child._parent = node; node._children.push(child); return child; };
    node.removeChild = (child) => { node._children = node._children.filter(item => item !== child); child._parent = null; return child; };
    node.contains = (other) => {
        if (other === node) return true;
        return node._children.some(child => child.contains && child.contains(other));
    };
    node.closest = (sel) => {
        let cur = node;
        while (cur) {
            if (sel === '[data-dc-action]' && cur.dataset && cur.dataset.dcAction) return cur;
            if (sel === '.dc-btn-wrap' && cur.classList.contains('dc-btn-wrap')) return cur;
            cur = cur._parent;
        }
        return null;
    };
    node.click = function () {
        const event = { target: node, preventDefault() {} };
        let cur = node;
        while (cur) {
            (cur._listeners.click || []).forEach(fn => fn(event));
            cur = cur._parent;
        }
    };
    return node;
}

const elements = new Map();
const document = {
    head: makeEl('head'),
    body: makeEl('body'),
    getElementById(id) { return elements.get(id) || null; },
    createElement: (tag) => makeEl(tag),
    addEventListener(type, fn) { (document.body._listeners[type] || (document.body._listeners[type] = [])).push(fn); },
};
const downloads = [];
const sandbox = {
    window: null,
    document,
    console,
    setTimeout,
    clearTimeout,
    URL: {
        createObjectURL: () => 'blob:dc',
        revokeObjectURL() {},
    },
    File: class File { constructor(parts, name) { this.parts = parts; this.name = name; } },
    DataTransfer: class DataTransfer {
        constructor() { this.items = { add: (file) => { this.files = [file]; } }; this.files = []; }
    },
    WeakMap,
    confirm: () => true,
    fetch: async () => { throw new Error('template should not load'); },
};
sandbox.window = sandbox;
sandbox.global = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('D:/Elson Pais/Projects/Indent/js/dc-generator.js', 'utf8'), sandbox);

function assert(cond, msg) {
    if (!cond) throw new Error(msg);
}

const button = makeEl('button');
button.innerHTML = 'Generate DC';
const menu = makeEl('div');
menu.classList.add('hidden');
const wrap = makeEl('div');
wrap.classList.add('dc-btn-wrap');
wrap.appendChild(button);
wrap.appendChild(menu);
const input = makeEl('input');
input.files = [];
Object.defineProperty(input, 'files', { writable: true, value: [] });
const link = makeEl('p');
link.classList.add('hidden');
elements.set('dc-copy-action-styles', null);

const generated = [];
sandbox.generateDC = async (data) => {
    generated.push(data.copyType);
    return new sandbox.File(['x'], 'DC-9.xlsx');
};
sandbox.document.body.appendChild = (child) => {
    if (child.download) downloads.push(child.download);
    return child;
};

sandbox.DcCopy.initMenu({
    button,
    menu,
    fileInput: input,
    linkEl: link,
    validate: () => true,
    buildData: async (copy) => ({ dcNumber: 'DC-9', copyType: copy }),
    hasExistingUpload: () => input.files.length > 0,
    onError: (err) => { throw err; },
});

const rows = menu._children;
assert(rows.length === 3, 'three copy rows');
assert(rows[0]._children[0].textContent === 'Original', 'original label');
assert(!rows[0]._children[1].className.includes('primary') && rows[0]._children[2].className.includes('primary'), 'original upload is primary');
assert(rows[1]._children[1].className.includes('primary') && !rows[1]._children[2].className.includes('primary'), 'duplicate download is primary');
assert(rows[2]._children[1].className.includes('primary') && !rows[2]._children[2].className.includes('primary'), 'triplicate download is primary');
assert(rows[0]._children[1].textContent === 'Download' && rows[0]._children[2].textContent === 'Upload & Download', 'button labels');

(async () => {
    button.click();
    assert(!menu.classList.contains('hidden'), 'menu opens');
    rows[1]._children[1].click();
    await new Promise(r => setTimeout(r, 0));
    assert(generated.join() === 'Duplicate', 'download generates that copy');
    assert(downloads.join() === 'DC-9.xlsx', 'download saves the file');
    assert(input.files.length === 0, 'download does not fill the field');
    assert(link.classList.contains('hidden'), 'download does not show the link');

    sandbox.confirm = () => false;
    input.files = [new sandbox.File(['old'], 'DC-9.xlsx')];
    sandbox.DcCopy.rememberCopy(input, 'Original');
    rows[2]._children[2].click();
    await new Promise(r => setTimeout(r, 0));
    assert(generated.join() === 'Duplicate', 'cancel does not generate');
    assert(sandbox.DcCopy.storedCopy(input) === 'Original', 'cancel keeps the uploaded copy');

    sandbox.confirm = (message) => {
        assert(message === 'Replace the uploaded Original?', 'replace prompt ' + message);
        return true;
    };
    rows[2]._children[2].click();
    await new Promise(r => setTimeout(r, 0));
    assert(generated.join() === 'Duplicate,Triplicate', 'upload generates after confirm');
    assert(input.files.length === 1, 'upload fills the field');
    assert(!link.classList.contains('hidden'), 'upload shows the link');
    const linkText = link._children.map(child => child.textContent).join(' ');
    assert(linkText.includes('DC-9.xlsx'), 'link uses the filename');
    assert(linkText.includes('Uploaded: Triplicate'), 'uploaded label ' + linkText);
    assert(sandbox.DcCopy.copyFromText('challan-duplicate-final.xlsx') === 'Duplicate', 'copy from filename');
    assert(downloads.length === 2, 'upload also downloads');
    console.log('dc copy actions ok');
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
