import { db } from "../database.js";

function getAllMovies() {
  const sql = db.prepare(`
    SELECT MOVIE.*,
    IMAGE.file_name,
    IMAGE.file_path,
    TIER.name
    FROM MOVIE
    LEFT JOIN IMAGE ON MOVIE.id = IMAGE.movie_id
    LEFT JOIN TIER ON MOVIE.tier_id = TIER.id
    `);

  return sql.all();
}

function getMovieById(id) {
  const sql = db.prepare(`
    SELECT MOVIE.*,
    IMAGE.file_name,
    IMAGE.file_path,
    TIER.name
    FROM MOVIE
    LEFT JOIN IMAGE ON MOVIE.id = IMAGE.movie_id
    LEFT JOIN TIER ON MOVIE.tier_id = TIER.id
    WHERE MOVIE.id = ?
    `);

  return sql.get(id);
}

function createMovie({ movie }) {
  const sql = db.prepare("INSERT INTO MOVIE (title, year) VALUES (?, ?)");

  const result = sql.run(movie.title, movie.year);

  return result.lastInsertRowid;
}

function updateMovie({ id, movie, tierId }) {
  const sql = db.prepare(
    "UPDATE MOVIE SET title = ?, year = ?, tier_id = ?, updated_at = unixepoch() WHERE id = ?",
  );

  const result = sql.run(movie.title, movie.year, tierId, id);

  return result.changes;
}

function deleteMovie(id) {
  const sql = db.prepare("DELETE FROM MOVIE WHERE id = ?");
  const result = sql.run(id);

  return result.changes;
}

const movieRepository = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};

export default movieRepository;
