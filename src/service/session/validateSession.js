import sessionRepository from "../../db/repository/sessionRepository.js";

function validateSession({ sessionId, token }) {
  try {
    const session = sessionRepository.getSessionById({ id: sessionId });

    if (!session || session.token !== token) {
      return { ok: false };
    }

    if (session.expires_at < Date.now()) {
      return { ok: false };
    }

    return { ok: true };
  } catch (error) {
    console.error("validateSession error: ", error);
    throw error;
  }
}

export default validateSession;
