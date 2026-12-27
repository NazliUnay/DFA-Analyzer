import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import DFAAnalyzer from '../src/dfa_core.js';

const folder = new URL('../data/', import.meta.url);
const files = readdirSync(folder);
const load = (name) => JSON.parse(readFileSync(new URL(encodeURIComponent(name), folder), 'utf8'));
const accepts = (dfa, word) => DFAAnalyzer.simulateDFA(dfa, word).accepted;

// Uzunluğu en fazla 6 olan bütün kelimeler, kısadan uzuna.
function words(alphabet, longest = 6) {
    const all = [''];
    for (let start = 0, length = 0; length < longest; length += 1) {
        const end = all.length;
        for (; start < end; start += 1) for (const symbol of alphabet) all.push(all[start] + symbol);
    }
    return all;
}

// Algoritmanın sonucu, bütün kısa kelimeleri tek tek denemekle karşılaştırılır.
for (const first of files) {
    for (const second of files) {
        const a = load(first);
        const b = load(second);
        if ([...a.alphabet].sort().join() !== [...b.alphabet].sort().join()) continue;
        test(`${first} ile ${second}`, () => {
            const list = words(a.alphabet);
            const shared = list.find((word) => accepts(a, word) && accepts(b, word));
            const different = list.find((word) => accepts(a, word) !== accepts(b, word));

            const intersection = new DFAAnalyzer(a, b).analyzeIntersection();
            assert.equal(intersection.isEmpty, shared === undefined);
            if (shared) assert.equal(intersection.sampleString.length, shared.length);

            const equivalence = new DFAAnalyzer(a, b).analyzeEquivalence();
            assert.equal(equivalence.isEquivalent, different === undefined);
            if (different) assert.equal(equivalence.counterexample.length, different.length);
        });
    }
}

test('eksik geçiş reddedilir', () => {
    const broken = load(files[0]);
    delete broken.transitions[broken.start_state][broken.alphabet[0]];
    assert.throws(() => new DFAAnalyzer(broken, load(files[0])).analyzeEquivalence(), (error) => /geçişi eksik/.test(error));
});

test('ortak alfabe yoksa kesişim boştur', () => {
    const other = JSON.parse(JSON.stringify(load(files[0])).replaceAll('"a"', '"x"').replaceAll('"b"', '"y"'));
    assert.equal(new DFAAnalyzer(load(files[0]), other).analyzeIntersection().isEmpty, true);
});
