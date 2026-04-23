import createTierTable from "../db/migration/tier.js";
import createMovieTable from "../db/migration/movie.js";
import createSessionTable from "../db/migration/session.js";
import createImageTable from "../db/migration/image.js";

function runMigrations() {
  try {
    console.log("Running migrations");

    createTierTable();
    createMovieTable();
    createSessionTable();
    createImageTable();
  } catch (error) {
    console.error("Error running migrations: ", error);
    throw error;
  }
  console.log("Migrations completed successfully");
}

runMigrations();
