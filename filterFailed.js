function filterFailed(students, passScore = 60) {
  return students
    .filter(student => student.score < passScore)
    .map(student => student.name);
}

module.exports = filterFailed;
