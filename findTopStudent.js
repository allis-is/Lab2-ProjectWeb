function findTopStudent(students) {
  if (!students.length) return null;

  // При равенстве баллов оставляем первого в ведомости.
  const best = students.reduce((first, next) =>
    first.score >= next.score ? first : next
  );
  return best.name;
}

module.exports = findTopStudent;
