/* Helpers for lesson files.
   L(id, level, difficulty, [prerequisites], navLabel, title, {fields})
   Fields: what, how[], why, math[], eg, nq, use, myth, limits, fails, ex, ans,
   quiz[[question, [options], answerIndex, explanation]], read[], fig, table, demo */
window.TUTORS = Object.create(null);
window.NEW_LESSONS = [];
window.L = (id, lv, diff, pre, short, title, o) => window.NEW_LESSONS.push(Object.assign({
  id, lv, level: diff, pre, short, title,
  quiz: o.quiz.map(q => ({ t: q[0], o: q[1], a: q[2], e: q[3] }))
}, Object.assign({}, o, { quiz: o.quiz.map(q => ({ t: q[0], o: q[1], a: q[2], e: q[3] })) })));
