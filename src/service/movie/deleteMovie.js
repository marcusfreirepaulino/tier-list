import fs from "node:fs";
import movieRepository from "../../db/repository/movieRepository.js";
import imageRepository from "../../db/repository/imageRepository.js";

function deleteMovie(movieId) {
  const existingMovie = movieRepository.getMovieById(movieId);

  if (!existingMovie) {
    throw new Error("Movie not found");
  }

  const image = imageRepository.getImageByMovieId(movieId);

  if (image) {
    imageRepository.deleteImageByMovieId(movieId);

    if (fs.existsSync(image.file_path)) {
      fs.unlinkSync(image.file_path);
    }
  }

  movieRepository.deleteMovie(movieId);

  return true;
}

export default deleteMovie;
