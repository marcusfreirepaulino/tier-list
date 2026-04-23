import { Router } from "express";
import validateSession from "../service/session/validateSession.js";
import createSession from "../service/session/createSession.js";
import CONSTANTS from "../service/constants.js";

const router = Router();

router.post("/validate", (req, res, next) => {
  try {
    const { sessionId, token } = JSON.parse(req.cookies.session);
    const result = validateSession({ sessionId, token });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

router.post("/login", (req, res, next) => {
  try {
    const { password, sessionName } = req.body;
    const result = createSession({ password, sessionName });

    res.cookie("session", JSON.stringify(result), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "prod" ? true : false,
      sameSite: "strict",
      maxAge: CONSTANTS.DEFAULT_SESSION_EXPIRES_AT,
      path: "/",
    });
  } catch (error) {
    next(error);
  }
});
