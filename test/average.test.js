const test = require('node:test');
const assert = require('node:assert/strict');
const average = require('../calculateAverage');

test('Средний балл пустой группы равен нулю', () => {
  assert.equal(average([]), 0);
});

test('Нулевой результат учитывается в среднем, дробная часть сохраняется', () => {
  assert.equal(average([{ score: 0 }, { score: 85 }]), 42.5);
});
