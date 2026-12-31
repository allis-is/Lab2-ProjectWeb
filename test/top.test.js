const test = require('node:test');
const assert = require('node:assert/strict');
const top = require('../findTopStudent');

test('Для пустой ведомости нет лучшего студента', () => {
  assert.equal(top([]), null);
});

test('При одинаковых максимальных баллах учитывается порядок записей', () => {
  const group = [
    { name: 'София', score: 72 },
    { name: 'Кира', score: 94 },
    { name: 'Егор', score: 94 }
  ];
  assert.equal(top(group), 'Кира');
});
