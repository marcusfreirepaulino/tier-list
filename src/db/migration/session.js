import { db } from "../database.js";

function createSessionTable() {
  try {
    console.log("Creating SESSION table");
    db.exec(`
              CREATE TABLE IF NOT EXISTS SESSION (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                token TEXT NOT NULL,
                session_name TEXT NULL,
                expires_at INTEGER NOT NULL,
                created_at INTEGER DEFAULT (unixepoch()),
                updated_at INTEGER DEFAULT (unixepoch())
              );
      `);
  } catch (error) {
    console.error("Error creating IMAGE table", error);
    throw error;
  }
  console.log("SESSION table created succesfully");
}

export default createSessionTable;
