const Project = require("../models/project.model");
const Feedback = require("../models/feedback.model");

const listProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ client: req.user._id })
      .sort({ updatedAt: -1 })
      .populate("creator", "name email");
    res.json({ projects });
  } catch (error) {
    next(error);
  }
};

const addFeedback = async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, client: req.user._id });
  if (!project) return res.status(404).json({ message: "Project not found" });

  const feedback = await Feedback.create({
    project: project._id,
    from: req.user._id,
    rating: req.body.rating,
    comment: req.body.comment,
    milestoneIndex: req.body.milestoneIndex,
    isPublicTestimonial: !!req.body.isPublicTestimonial,
  });

  res.status(201).json({ feedback });
};

const approveFinal = async (req, res) => {
  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, client: req.user._id },
    { status: "completed" },
    { new: true }
  );
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json({ project });
};

module.exports = { listProjects, addFeedback, approveFinal };



