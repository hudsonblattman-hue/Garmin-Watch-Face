'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(
    path.join(__dirname, '..', 'source', 'Watch_FaceView.mc'), 'utf8'
);

// These two calendar functions contain ordinary arithmetic and conditionals.
// Execute their actual source rather than maintaining a second calendar formula.
function extractCalendarFunction(name) {
    const start = source.indexOf(`function ${name}(`);
    assert.notEqual(start, -1, `${name} is present in the watch-face source`);
    const open = source.indexOf('{', start);
    let depth = 0;
    for (let i = open; i < source.length; i++) {
        if (source[i] === '{') depth++;
        if (source[i] === '}' && --depth === 0) {
            return source.slice(start, i + 1).replace(/ as (?:Void|Number)\b/g, '');
        }
    }
    throw new Error(`Unclosed calendar function: ${name}`);
}

const context = vm.createContext({});
vm.runInContext(`
    var _seasonFrom, _seasonTo, _seasonMix, _seasonSnow;
    var _seasonLeaves, _seasonAutumn, _seasonBloom;
    ${extractCalendarFunction('getSeason')}
    ${extractCalendarFunction('updateSeasonTransition')}
`, context, { timeout: 1000 });

function appearance(year, month, day) {
    context.updateSeasonTransition(year, month, day);
    const weights = [0, 0, 0, 0];
    weights[context._seasonFrom] += 1 - context._seasonMix;
    weights[context._seasonTo] += context._seasonMix;
    return {
        weights,
        snow: context._seasonSnow,
        leaves: context._seasonLeaves,
        bloom: context._seasonBloom,
        autumn: context._seasonAutumn,
    };
}

function visibleBoundaryState(date) {
    const value = appearance(...date);
    // Autumn color is irrelevant when the canopy has no leaves.
    return {
        weights: value.weights,
        snow: value.snow,
        leaves: value.leaves,
        bloom: value.bloom,
    };
}

test('transition months connect without an abrupt visible month-boundary switch', () => {
    const boundaries = [
        [[2027, 1, 31], [2027, 2, 1]],
        [[2027, 2, 28], [2027, 3, 1]],
        [[2028, 2, 29], [2028, 3, 1]],
        [[2027, 3, 31], [2027, 4, 1]],
        [[2027, 5, 31], [2027, 6, 1]],
        [[2027, 6, 30], [2027, 7, 1]],
        [[2027, 8, 31], [2027, 9, 1]],
        [[2027, 9, 30], [2027, 10, 1]],
        [[2027, 10, 31], [2027, 11, 1]],
        [[2027, 11, 30], [2027, 12, 1]],
    ];
    for (const [last, first] of boundaries) {
        assert.deepEqual(visibleBoundaryState(last), visibleBoundaryState(first),
            `${last.join('-')} -> ${first.join('-')}`);
    }
});

test('February honors ordinary, leap, and century-year month lengths', () => {
    for (const [year, days] of [[2027, 28], [2028, 29], [2100, 28], [2400, 29]]) {
        assert.equal(appearance(year, 2, 1).snow, 1);
        assert.equal(appearance(year, 2, days).snow, 0);
        assert.ok(appearance(year, 2, days - 1).snow > 0,
            `snow should remain before the final day in ${year}`);
    }
});

test('all dates produce bounded coverage and normalized texture weights', () => {
    for (const year of [2027, 2028, 2100, 2400]) {
        for (let month = 1; month <= 12; month++) {
            const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
            for (let day = 1; day <= days; day++) {
                const value = appearance(year, month, day);
                for (const amount of [
                    ...value.weights, value.snow, value.leaves, value.bloom, value.autumn,
                ]) {
                    assert.ok(amount >= 0 && amount <= 1, `${year}-${month}-${day}`);
                }
                assert.ok(Math.abs(value.weights.reduce((a, b) => a + b, 0) - 1) < 1e-8);
            }
        }
    }
});

test('leaf growth, leaf loss, autumn color and snow move in the intended direction', () => {
    const scenarios = [
        [3, 31, 'leaves', 1], [3, 31, 'bloom', 1],
        [9, 30, 'autumn', 1], [11, 30, 'snow', 1],
        [11, 30, 'leaves', -1], [2, 28, 'snow', -1],
    ];
    for (const [month, days, key, direction] of scenarios) {
        let previous = appearance(2027, month, 1)[key];
        for (let day = 2; day <= days; day++) {
            const current = appearance(2027, month, day)[key];
            assert.ok((current - previous) * direction >= 0, `${month}/${day}: ${key}`);
            previous = current;
        }
    }
});

test('preview days outside a month clamp coverage to its endpoints', () => {
    assert.deepEqual(appearance(2027, 9, 0), appearance(2027, 9, 1));
    assert.deepEqual(appearance(2027, 9, 99), appearance(2027, 9, 30));
});
