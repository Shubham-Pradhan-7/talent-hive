const express = require("express");
const { body } = require("express-validator");
const { listProjects, addFeedback, approveFinal } = require("../controllers/client.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/role.middleware");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router();

router.use(authenticate, requireRole("client"));

router.get("/projects", listProjects);
router.post(
  "/projects/:id/feedback",
  [body("comment").isLength({ min: 3 }), body("isPublicTestimonial").optional().isBoolean()],
  validate,
  addFeedback
);
router.post("/projects/:id/approve-final", approveFinal);

module.exports = router;



