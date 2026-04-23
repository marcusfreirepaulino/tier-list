import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import movieRepository from "../../db/repository/movieRepository.js";
import imageRepository from "../../db/repository/imageRepository.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../../data");

function editMovie({ movieId, movieTitle, movieYear, imageFile }) {
  const existingMovie = movieRepository.getMovieById(movieId);

  if (!existingMovie) {
    throw new Error("Movie not found");
  }

  movieRepository.updateMovie({
    id: movieId,
    movie: { title: movieTitle, year: movieYear },
  });

  if (imageFile) {
    const { base64, fileName } = imageFile;
    const safeName = path.basename(fileName);
    const newFilePath = path.join(DATA_DIR, safeName);

    const buffer = Buffer.from(base64, "base64");

    const existingImage = imageRepository.getImageByMovieId(movieId);

    if (existingImage) {
      const oldFilePath = existingImage.file_path;

      fs.writeFileSync(newFilePath, buffer);

      if (oldFilePath !== newFilePath && fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }

      imageRepository.updateImage({
        id: existingImage.id,
        fileName: safeName,
        filePath: newFilePath,
      });
    } else {
      fs.writeFileSync(newFilePath, buffer);

      imageRepository.createImage({
        fileName: safeName,
        filePath: newFilePath,
        movieId,
      });
    }
  }

  return movieRepository.getMovieById(movieId);
}

export default editMovie;
