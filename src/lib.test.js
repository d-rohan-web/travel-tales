import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ytId, readMins, coffeeOn, upiLink } from './lib.js';

test('ytId', () => {
  const id = 'aBc_12-xYz9';
  for (const s of [id, `https://www.youtube.com/watch?v=${id}&t=30`, `https://youtu.be/${id}?si=x`,
    `https://youtube.com/shorts/${id}`, `https://www.youtube.com/embed/${id}`]) assert.equal(ytId(s), id, s);
  assert.equal(ytId(''), undefined);
  assert.equal(ytId('https://example.com/watch'), undefined);
});

test('readMins', () => {
  assert.equal(readMins(''), 1);
  assert.equal(readMins('word '.repeat(1000)), 5);
});

test('coffeeOn', () => {
  assert.equal(coffeeOn({}), false);
  assert.equal(coffeeOn({}, true), true);
  assert.equal(coffeeOn({ paypalMe: 'someone' }), true);
});

test('upiLink', () => {
  assert.equal(upiLink({ pa: 'name@okicici', pn: 'Andrei Z', am: 300, tn: 'Coffee' }),
    'upi://pay?pa=name@okicici&pn=Andrei%20Z&am=300.00&cu=INR&tn=Coffee');
  assert.equal(upiLink({ pa: 'not a vpa', am: 1 }), null);
  assert.equal(upiLink({ pa: '', am: 1 }), null);
});
