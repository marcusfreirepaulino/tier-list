import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import movieRepository from "../../db/repository/movieRepository.js";
import imageRepository from "../../db/repository/imageRepository.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../../data");

function createMovie({ movieTitle, movieYear, imageFile }) {
  const movie = {
    title: movieTitle,
    year: movieYear,
  };

  const { base64, fileName } = imageFile;

  const safeName = path.basename(fileName);
  const filePath = path.join(DATA_DIR, safeName);

  const newMovieId = movieRepository.createMovie({ movie });

  try {
    const buffer = Buffer.from(base64, "base64");
    fs.writeFileSync(filePath, buffer);
  } catch (error) {
    movieRepository.deleteMovie(newMovieId);
    throw error;
  }

  try {
    imageRepository.createImage({
      fileName: safeName,
      filePath,
      movieId: newMovieId,
    });
  } catch (error) {
    fs.unlinkSync(filePath);
    movieRepository.deleteMovie(newMovieId);
    throw error;
  }

  return newMovieId;
}

export default createMovie;
