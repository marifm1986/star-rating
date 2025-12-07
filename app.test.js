import test from 'node:test'
import assert from 'node:assert'
import {getFullName} from './app.js';



test('getFullName function test', () => {
    const result = getFullName("John Doe");
    const expected = 'John Doe';
    assert.strictEqual(result, expected);
});

test('if fullname empty return blank string', () => {
    const result = getFullName();
    if(!result) return '';
    const expected = '';
    assert.strictEqual(result, expected);
});

test('remove extra spaces', () => {
    const result = getFullName(" Kamal  Hassan ");
        const expected = 'Kamal Hassan';
    assert.strictEqual(result, expected);
});

test('input should be titleCase', () => {
    const result = getFullName("kamal  hassan");
        const expected = 'Kamal Hassan';
    assert.strictEqual(result, expected);
});