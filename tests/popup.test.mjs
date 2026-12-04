import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../popup.js', import.meta.url), 'utf8');

function harness(writeText = async () => {}) {
  const elements = new Map();
  let progress;
  const timers = [];
  function element() {
    const listeners = new Map();
    return {
      classList: { add() {}, remove() {}, toggle() {} },
      addEventListener(name, fn) { listeners.set(name, fn); },
      dispatch(name) { return listeners.get(name)?.(); },
      value: '', checked: false, textContent: '', disabled: false, style: {},
      append() {}
    };
  }
  const context = vm.createContext({
    document: { querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, element());
      return elements.get(selector);
    } },
    navigator: { clipboard: { writeText } },
    chrome: {
      runtime: { getManifest: () => ({ version: '1' }), onMessage: { addListener(fn) { progress = fn; } } },
      storage: { local: { get: async () => ({}), set: async () => {} } },
      tabs: { query: async () => [] }
    },
    setTimeout(fn) { timers.push(fn); }, URL, Blob, console
  });
  vm.runInContext(source, context);
  return { context, elements, progress, runTimers() { timers.splice(0).forEach(fn => fn()); } };
}

const scan = { groups: [
  { videoId: 'later', positions: [8, 9], count: 2 },
  { videoId: 'unselected', positions: [2, 4], count: 2 },
  { videoId: 'first', positions: [1, 3, 6], count: 3 }
], duplicateCount: 4 };

test('copies one link per selected group in playlist order including filtered groups', async () => {
  let copied;
  const h = harness(async text => { copied = text; });
  h.context.scan = scan;
  vm.runInContext("lastScan = scan; selectedIds = new Set(['later', 'first']); updateSelectionSummary()", h.context);
  h.elements.get('#filterInput').value = 'later';
  assert.equal(h.elements.get('#copyLinksBtn').disabled, false);
  await h.elements.get('#copyLinksBtn').dispatch('click');
  assert.equal(copied, 'https://www.youtube.com/watch?v=first\nhttps://www.youtube.com/watch?v=later');
  vm.runInContext('setWorking(true)', h.context);
  assert.equal(h.elements.get('#copyLinksBtn').disabled, true);
  vm.runInContext('setWorking(false); selectedIds.clear(); updateSelectionSummary()', h.context);
  assert.equal(h.elements.get('#copyLinksBtn').disabled, true);
});

test('clipboard rejection is handled with a visible CSV fallback for both actions', async () => {
  const h = harness(async () => { throw new Error('denied'); });
  h.context.scan = { ...scan, playlistTitle: 'Test', totalCount: 5, uniqueCount: 2, duplicateGroupCount: 3 };
  vm.runInContext("lastScan = scan; selectedIds = new Set(['first'])", h.context);
  for (const [id, description] of [['#copyLinksBtn', 'selected duplicate links'], ['#copyBtn', 'report']]) {
    h.elements.get('#reportStatus').textContent = '';
    await h.elements.get(id).dispatch('click');
    assert.equal(h.elements.get('#reportStatus').textContent, `Could not copy ${description}; use Export CSV instead.`);
  }
});

test('successful clipboard actions announce success and restore each button label', async () => {
  const h = harness();
  h.context.scan = { ...scan, playlistTitle: 'Test', totalCount: 5, uniqueCount: 2, duplicateGroupCount: 3 };
  vm.runInContext("lastScan = scan; selectedIds = new Set(['first'])", h.context);
  for (const [id, description, label] of [
    ['#copyLinksBtn', 'selected duplicate links', 'Copy selected links'],
    ['#copyBtn', 'report', 'Copy report']
  ]) {
    h.elements.get('#reportStatus').textContent = '';
    await h.elements.get(id).dispatch('click');
    assert.equal(h.elements.get('#reportStatus').textContent, `Copied ${description}.`);
    assert.equal(h.elements.get(id).textContent, 'Copied ✓');
    h.runTimers();
    assert.equal(h.elements.get(id).textContent, label);
  }
});

test('progress updates only from the active tab', () => {
  const h = harness();
  vm.runInContext('activeTabId = 42', h.context);
  h.progress({ type: 'YTPD_PROGRESS', text: 'Wrong', current: 1, total: 2 }, { tab: { id: 43 } });
  h.progress({ type: 'YTPD_PROGRESS', text: 'Missing' }, {});
  assert.notEqual(h.elements.get('#progressText').textContent, 'Wrong');
  assert.notEqual(h.elements.get('#progressText').textContent, 'Missing');
  h.progress({ type: 'YTPD_PROGRESS', text: 'Correct', current: 1, total: 2 }, { tab: { id: 42 } });
  assert.equal(h.elements.get('#progressText').textContent, 'Correct');
  assert.equal(h.elements.get('#progressBar').style.width, '50%');
});
