const test = require('node:test');
const assert = require('node:assert/strict');
const retakes = require('../filterFailed');

const group = [
  { name: 'Кира', score: 59 },
  { name: 'Егор', score: 60 },
  { name: 'София', score: 70 }
];

test('Ровно 60 баллов достаточно для зачёта', () => {
  assert.deepEqual(retakes(group), ['Кира']);
});

test('Можно изменить порог, сохранив порядок студентов', () => {
  assert.deepEqual(retakes(group, 70), ['Кира', 'Егор']);
  assert.deepEqual(retakes(group, 0), []);
});
