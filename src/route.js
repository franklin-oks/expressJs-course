// To organise our routes here
import express from "express";
import {
  searchController,
  userLogin,
  usernameController,
  userSignUp,
} from "./controller.js";

const router = express.Router();

router.get("/login", userLogin);
router.get("/signup", userSignUp);

// Dynamic = https://localhost:300/users/john
router.get("/user/:username", usernameController);

// /search?keyword=Expressjs
router.get("/search", searchController);

export default router;
