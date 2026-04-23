import { db } from "../database.js";

function createSession({ token, sessionName, expiresAt }) {
  const sql = db.prepare(
    "INSERT INTO SESSION (token, session_name, expires_at) VALUES (?, ?)",
  );

  const result = sql.run(token, sessionName, expiresAt);

  return result.lastInsertRowid;
}

function getSessionById({ id }) {
  const sql = db.prepare("SELECT * FROM SESSION WHERE id = ?");

  return sql.get(id);
}

const sessionRepository = {
  createSession,
  getSessionById,
};

export default sessionRepository;
