import { db } from "../database.js";

function createImageTable() {
  try {
    console.log("Creating IMAGE table");
    db.exec(`
            CREATE TABLE IF NOT EXISTS IMAGE (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                file_name TEXT NOT NULL,
                file_path TEXT NOT NULL,
                movie_id INTEGER NOT NULL,
                created_at INTEGER DEFAULT (unixepoch()),
                updated_at INTEGER DEFAULT (unixepoch()),
                FOREIGN KEY (movie_id) REFERENCES MOVIE(id)
            );
        `);
  } catch (error) {
    console.error("Error creating IMAGE table", error);
    throw error;
  }
  console.log("IMAGE table created successfully");
}

export default createImageTable;
