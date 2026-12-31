function calculateAverage(students) {
  if (!students.length) return 0;

  const total = students.reduce((sum, student) => sum + student.score, 0);
  return total / students.length;
}

module.exports = calculateAverage;
