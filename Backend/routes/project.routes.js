const express = require("express");
const { body } = require("express-validator");
const { getProject, addMilestone, listMilestones, listFeedbacks } = require("../controllers/project.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router({ mergeParams: true });

router.use(authenticate);

// More specific routes must come before :id route
router.get("/:id/milestones", listMilestones);
router.get("/:id/feedbacks", listFeedbacks);
router.post(
  "/:id/milestones",
  [body("title").notEmpty()],
  validate,
  addMilestone
);
router.get("/:id", getProject);

module.exports = router;



