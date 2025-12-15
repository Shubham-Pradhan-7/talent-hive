const express = require("express");
const { body } = require("express-validator");
const { getProject, addMilestone, listMilestones } = require("../controllers/project.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router({ mergeParams: true });

router.use(authenticate);

router.get("/:id", getProject);
router.get("/:id/milestones", listMilestones);
router.post(
  "/:id/milestones",
  [body("title").notEmpty()],
  validate,
  addMilestone
);

module.exports = router;

