const express = require("express");
const { body } = require("express-validator");
const { signup, login, logout, me } = require("../controllers/auth.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router();

router.post(
  "/signup",
  [
    body("name").isLength({ min: 2 }),
    body("email").isEmail(),
    body("password").isLength({ min: 8 }),
    body("role").isIn(["creator", "client"]),
  ],
  validate,
  signup
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validate,
  login
);

router.post("/logout", logout);
router.get("/me", authenticate, me);

module.exports = router;



