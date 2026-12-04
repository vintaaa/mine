import test from 'node:test';
import assert from 'node:assert/strict';
import { HOOK_CATEGORIES, PROJECTS, W2_HOOK_BANK } from '../data/portfolioData';
import { buildShareUrls, filterCommands, filterHooks, filterProjects, type CommandItem } from './portfolioLogic';

test('filterProjects returns all projects when All Builds is selected', () => {
  const result = filterProjects(PROJECTS, 'All Builds');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjects filters by category and search query accurately', () => {
  const ragProjects = filterProjects(PROJECTS, 'AI & RAG');
  assert.ok(ragProjects.length >= 2);
  assert.ok(ragProjects.every((p) => p.category === 'AI & RAG'));

  const searched = filterProjects(PROJECTS, 'All Builds', 'mediapipe');
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'webpuppet');
});

test('filterHooks filters W2 hook bank by topic', () => {
  assert.equal(filterHooks(W2_HOOK_BANK, 'All').length, W2_HOOK_BANK.length);
  for (const cat of HOOK_CATEGORIES) {
    if (cat === 'All') continue;
    const filtered = filterHooks(W2_HOOK_BANK, cat);
    assert.ok(filtered.length > 0);
    assert.ok(filtered.every((h) => h.category === cat));
  }
});

test('filterCommands finds matching actions and projects', () => {
  const commands: CommandItem[] = [
    { id: '1', label: 'WebPuppet', subtitle: 'Browser face puppet', group: 'AI Projects', href: '#projects' },
    { id: '2', label: 'Copy Email', subtitle: 'vin@whattheweb.co.in', group: 'Actions', actionType: 'copy-email' },
  ];
  assert.equal(filterCommands(commands, '').length, 2);
  assert.equal(filterCommands(commands, 'puppet').length, 1);
  assert.equal(filterCommands(commands, 'whattheweb')[0].id, '2');
});

test('buildShareUrls creates valid encoded share links for all platforms', () => {
  const urls = buildShareUrls('https://example.com/vinita', 'Vinita Mathreja — Portfolio');
  assert.ok(urls.whatsapp.startsWith('https://wa.me/?text='));
  assert.ok(urls.twitter.startsWith('https://twitter.com/intent/tweet?'));
  assert.ok(urls.email.startsWith('mailto:?subject='));
  assert.ok(urls.telegram.startsWith('https://t.me/share/url?'));
  assert.ok(urls.twitter.includes(encodeURIComponent('https://example.com/vinita')));
});
