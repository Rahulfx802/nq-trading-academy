const keys = /^(nq_cockpit_(done_v[23]|chk_v2|best_v2)|nq_lab_(bookmarks|recent|quiz|days)|nq_p3_(notes|quiz_history|flashcards|fc_history|goals|flash_reset_backup))$/
export async function profile(db,email,change) {
  await db.prepare('CREATE TABLE IF NOT EXISTS learning (email TEXT PRIMARY KEY, rev INTEGER, data TEXT, previous TEXT)').run()
  if (change === undefined) {
    const row = await db.prepare('SELECT rev,data FROM learning WHERE email=?').bind(email).first()
    return {email,rev:row?.rev ?? 0,data:JSON.parse(row?.data ?? '{}')}
  }
  const {rev,data} = change
  if (change.email !== email) return {status:403}
  if (!Number.isSafeInteger(rev) || rev<0 || !data || typeof data !== 'object' || Array.isArray(data) ||
      Object.keys(data).some(k=>!keys.test(k))) return {status:400}
  const json = JSON.stringify(data)
  const query = rev === 0
    ? db.prepare('INSERT OR IGNORE INTO learning(email,rev,data) VALUES(?,1,?)').bind(email,json)
    : db.prepare('UPDATE learning SET previous=data,data=?,rev=rev+1 WHERE email=? AND rev=?').bind(json,email,rev)
  const result = await query.run()
  return result.meta.changes === 1 ? {status:200,rev:rev+1} : {status:409}
}
