import { Router } from "express";
import movieRepository from "../db/repository/movieRepository.js";
import createMovie from "../service/movie/createMovie.js";
import editMovie from "../service/movie/editMovie.js";
import deleteMovie from "../service/movie/deleteMovie.js";

const router = Router();

router.get("/", (req, res, next) => {
  try {
    const movies = movieRepository.getAllMovies();
    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", (req, res, next) => {
  try {
    const movie = movieRepository.getMovieById(req.params.id);
    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
});

router.post("/", (req, res, next) => {
  try {
    const { movieTitle, movieYear, imageFile } = req.body;
    const movieId = createMovie({ movieTitle, movieYear, imageFile });
    res.status(201).json({ id: movieId });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", (req, res, next) => {
  try {
    const { movieTitle, movieYear, imageFile } = req.body;
    const movie = editMovie({
      movieId: req.params.id,
      movieTitle,
      movieYear,
      imageFile,
    });
    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", (req, res, next) => {
  try {
    deleteMovie(req.params.id);
    res.status(200).json({ message: "Movie deleted" });
  } catch (error) {
    next(error);
  }
});

export default router;
