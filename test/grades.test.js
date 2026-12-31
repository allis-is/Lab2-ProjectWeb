const test = require('node:test');
const assert = require('node:assert/strict');
const grade = require('../addLetterGrade');

test('Переходы между буквенными оценками происходят на 75 и 90 баллах', () => {
  const rows = [0, 74, 75, 89, 90, 100].map(score => ({ score }));
  const letters = grade(rows).map(row => row.letter);
  assert.deepEqual(letters, ['C', 'C', 'B', 'B', 'A', 'A']);
});

test('Букву получает новая запись, исходные данные остаются прежними', () => {
  const original = Object.freeze({ name: 'Михаил', score: 75 });
  const [result] = grade([original]);
  assert.deepEqual(result, { name: 'Михаил', score: 75, letter: 'B' });
  assert.equal(original.letter, undefined);
});
