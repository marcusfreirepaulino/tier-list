import { db } from "../database.js";

function createMovieTable() {
  try {
    console.log("Creating MOVIE table");
    db.exec(`
            CREATE TABLE IF NOT EXISTS movie (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                year INTEGER NOT NULL,
                tier_id INTEGER,
                created_at INTEGER DEFAULT (unixepoch()),
                updated_at INTEGER DEFAULT (unixepoch()),
                FOREIGN KEY (tier_id) REFERENCES TIER(id)
            );
        `);

    console.log("MOVIE table created successfully");
  } catch (error) {
    console.error("Error creating MOVIE table", error);
    throw error;
  }
}

export default createMovieTable;
