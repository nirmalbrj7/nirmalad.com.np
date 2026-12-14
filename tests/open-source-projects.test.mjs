import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const projects = JSON.parse(read('src/data/openSourceProjects.json'));
const listing = read('src/pages/OpenSource.tsx');

test('every curated open-source card has a project entry', () => {
    const tools = listing.slice(listing.indexOf('const tools:'), listing.indexOf('const contributions'));
    const others = listing.slice(listing.indexOf('const contributions'), listing.indexOf('interface Repo'));
    const toolIds = Array.from(tools.matchAll(/id: '([^']+)'/g), m => m[1]);
    const otherIds = Array.from(others.matchAll(/name: '([^']+)'/g), m => m[1].toLowerCase());
    assert.deepEqual(Object.keys(projects).sort(), [...toolIds, ...otherIds].sort());
    assert.equal(new Set([...toolIds, ...otherIds]).size, toolIds.length + otherIds.length);
});

test('images and local privacy pages exist, and links use safe URLs', () => {
    for (const [slug, p] of Object.entries(projects)) {
        assert.ok(/^[a-z0-9-]+$/.test(slug) && p.name && p.summary && p.start);
        for (const [label, href] of p.links) assert.ok(label && (/^https:\/\//.test(href) || /^\/research\/[a-z0-9-]+$/.test(href)));
        for (const m of p.media || []) assert.ok(m.alt && existsSync(new URL('../public' + m.src, import.meta.url)), m.src);
        if (p.privacyUrl) assert.ok(existsSync(new URL('../public' + p.privacyUrl + 'index.html', import.meta.url)), p.privacyUrl);
    }
});
