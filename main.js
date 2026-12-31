const students = require('./students.json');
const average = require('./calculateAverage');
const leader = require('./findTopStudent');
const retakes = require('./filterFailed');
const grades = require('./addLetterGrade');

const passScore = 60;
const names = retakes(students, passScore);

console.log('Результаты контрольной работы');
console.table(grades(students).map(row => ({
  Студент: row.name,
  Баллы: row.score,
  Оценка: row.letter
})));

console.log('Средний балл группы:', average(students).toFixed(2));
console.log('Лучший результат:', leader(students) ?? 'нет данных');
console.log('На пересдачу:', names.length ? names.join(', ') : 'никто');
