import { db } from "../database.js";

function createImage({ movieId, fileName, filePath }) {
  const sql = db.prepare(
    "INSERT INTO IMAGE (movie_id, file_name, file_path) VALUES (?, ?, ?)",
  );

  const result = sql.run(movieId, fileName, filePath);

  return result.lastInsertRowid;
}

function getImageByMovieId(movieId) {
  const sql = db.prepare("SELECT * FROM IMAGE WHERE movie_id = ?");

  return sql.get(movieId);
}

function updateImage({ id, fileName, filePath }) {
  const sql = db.prepare(
    "UPDATE IMAGE SET file_name = ?, file_path = ?, updated_at = unixepoch() WHERE id = ?",
  );

  const result = sql.run(fileName, filePath, id);

  return result.changes;
}

function deleteImage({ imageId }) {
  const sql = db.prepare("DELETE FROM IMAGE WHERE id = ?");

  const result = sql.run(imageId);

  return result.changes;
}

function deleteImageByMovieId(movieId) {
  const sql = db.prepare("DELETE FROM IMAGE WHERE movie_id = ?");

  const result = sql.run(movieId);

  return result.changes;
}

const imageRepository = {
  createImage,
  getImageByMovieId,
  updateImage,
  deleteImage,
  deleteImageByMovieId,
};

export default imageRepository;
