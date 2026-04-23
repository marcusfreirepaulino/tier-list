import { db } from "../database.js";

function createTierTable() {
  try {
    console.log("Creating TIER table");
    db.exec(`
            CREATE TABLE IF NOT EXISTS TIER (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                color TEXT NOT NULL,
                created_at INTEGER DEFAULT (unixepoch()),
                updated_at INTEGER DEFAULT (unixepoch())
            );
        `);
  } catch (error) {
    console.error("Error creating TIER table", error);
    throw error;
  }
  console.log("TIER table created successfully");
}

export default createTierTable;
