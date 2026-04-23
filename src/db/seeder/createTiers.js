import { db } from "../database.js";

function createTiers() {
  try {
    console.log("Creating tiers");
    db.exec(`
            INSERT INTO TIER (name, color) VALUES
            ('S', '#FFFF00'), -- yellow,
            ('A', '#000000'), -- green,
            ('B', '#0000FF'), -- blue,
            ('C', '#800080'), -- purple,
            ('D', '#FF0000'); -- red
        `);
  } catch (error) {
    console.error("Error creating tiers", error);
    throw error;
  }
  console.log("Tiers created successfully");
}

export default createTiers;
