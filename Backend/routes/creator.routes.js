const express = require("express");
const { body } = require("express-validator");
const {
  listInquiries,
  updateInquiryStatus,
  convertInquiry,
  listProjects,
  listProjectFeedbacks,
  toggleFeedbackTestimonial,
  listPortfolioItems,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} = require("../controllers/creator.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/role.middleware");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router();

router.use(authenticate, requireRole("creator"));

router.get("/inquiries", listInquiries);
router.patch(
  "/inquiries/:id",
  [body("status").isIn(["reviewed", "rejected"])],
  validate,
  updateInquiryStatus
);
router.post("/inquiries/:id/convert", convertInquiry);

router.get("/projects", listProjects);
router.get("/projects/:projectId/feedbacks", listProjectFeedbacks);
router.post(
  "/projects/:projectId/feedback/:feedbackId/testimonial",
  [body("isPublicTestimonial").isBoolean()],
  validate,
  toggleFeedbackTestimonial
);

router.get("/portfolio", listPortfolioItems);
router.post(
  "/portfolio",
  [body("title").notEmpty(), body("slug").notEmpty()],
  validate,
  createPortfolioItem
);
router.patch("/portfolio/:id", updatePortfolioItem);
router.delete("/portfolio/:id", deletePortfolioItem);

module.exports = router;