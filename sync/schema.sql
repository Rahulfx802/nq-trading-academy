-- Apply once before deploying. Provision the owner explicitly from the owner-only Access policy.
CREATE TABLE IF NOT EXISTS skew_members (
  uid TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, subject TEXT UNIQUE,
  status TEXT NOT NULL CHECK(status IN ('pending','active','rejected','suspended','revoked')),
  created INTEGER DEFAULT (unixepoch()), seen INTEGER DEFAULT 0, views INTEGER DEFAULT 0,
  version INTEGER DEFAULT 1,
  CHECK ((uid='owner' AND subject IS NULL AND status='active') OR (uid!='owner' AND subject IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS skew_events (
  id INTEGER PRIMARY KEY, uid TEXT, action TEXT, at INTEGER DEFAULT (unixepoch())
);
CREATE TABLE IF NOT EXISTS skew_messages (
  id INTEGER PRIMARY KEY, uid TEXT NOT NULL REFERENCES skew_members(uid) ON DELETE CASCADE,
  sender TEXT CHECK(sender IN ('guest','owner')), body TEXT NOT NULL, at INTEGER DEFAULT (unixepoch()),
  unread INTEGER DEFAULT 1
);
CREATE INDEX IF NOT EXISTS skew_thread ON skew_messages(uid,id);
CREATE TRIGGER IF NOT EXISTS skew_registered AFTER INSERT ON skew_members WHEN NEW.uid!='owner'
BEGIN
  INSERT INTO skew_events(uid,action) VALUES(NEW.uid,'requested');
END;
CREATE TRIGGER IF NOT EXISTS skew_changed AFTER UPDATE OF status ON skew_members
BEGIN
  INSERT INTO skew_events(uid,action) VALUES(NEW.uid,NEW.status);
END;
CREATE TRIGGER IF NOT EXISTS skew_deleted AFTER DELETE ON skew_members WHEN OLD.uid!='owner'
BEGIN
  DELETE FROM learning WHERE email='member:'||OLD.uid;
  INSERT INTO skew_events(uid,action) VALUES(OLD.uid,'deleted');
END;
