import createTiers from "../db/seeder/createTiers.js";

function runSeeders() {
  try {
    console.log("Running seeders");
    createTiers();
  } catch (error) {
    console.error("Error running seeders", error);
    throw error;
  }
  console.log("Seeders completed successfully");
}

runSeeders();
