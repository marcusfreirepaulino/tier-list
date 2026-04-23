import sessionRepository from "../../db/repository/sessionRepository.js";
import CONSTANTS from "../constants.js";
import { randomBytes } from "node:crypto";

async function createSession({ sessionName, password }) {
  try {
    const systemPassword = process.env.SYSTEM_PASSWORD;

    if (!systemPassword) {
      throw new Error("SYSTEM_PASSWORD not defined");
    }

    if (password !== systemPassword) {
      throw new Error("Unauthorized");
    }

    const newToken = randomBytes(32).toString("hex");

    const sessionId = sessionRepository.createSession({
      token: newToken,
      sessionName,
      expiresAt: Date.now() + CONSTANTS.DEFAULT_SESSION_EXPIRES_AT,
    });

    return { sessionId, token: newToken };
  } catch (error) {
    console.error("createSession error: ", error);
    throw error;
  }
}

export default createSession;
