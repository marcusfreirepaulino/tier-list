import { Router } from "express";
import tierRepository from "../db/repository/tierRepository.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const tiers = tierRepository.getAllTiers();
    res.json(tiers);
  } catch (error) {
    next(error);
  }
});

export default router;
