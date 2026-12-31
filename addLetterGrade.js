function gradeFor(score) {
  if (score < 75) return 'C';
  if (score < 90) return 'B';
  return 'A';
}

function addLetterGrade(students) {
  const results = [];
  for (const student of students) {
    results.push({ ...student, letter: gradeFor(student.score) });
  }
  return results;
}

module.exports = addLetterGrade;
