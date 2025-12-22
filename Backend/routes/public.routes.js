const express = require("express");
const { body } = require("express-validator");
const { listPortfolio, getPortfolioItem, createInquiry, listTestimonials } = require("../controllers/public.controller");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router();

router.get("/portfolio", listPortfolio);
router.get("/portfolio/:slug", getPortfolioItem);

router.post(
  "/inquiries",
  [
    body("name").isLength({ min: 2 }),
    body("email").isEmail(),
    body("message").isLength({ min: 10 }),
  ],
  validate,
  createInquiry
);

router.get("/testimonials", listTestimonials);

module.exports = router;



