const Project = require("../models/project.model");
const Feedback = require("../models/feedback.model");

const ensureMember = async (projectId, userId) => {
  return Project.findOne({
    _id: projectId,
    $or: [{ client: userId }, { creator: userId }],
  });
};

const getProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      $or: [{ client: req.user._id }, { creator: req.user._id }],
    })
      .populate("client", "name email")
      .populate("creator", "name email");

    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json({ project });
  } catch (error) {
    next(error);
  }
};

const addMilestone = async (req, res, next) => {
  const project = await ensureMember(req.params.id, req.user._id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  project.milestones.push({
    title: req.body.title,
    notes: req.body.notes,
    files: req.body.files,
    status: "submitted",
    submittedAt: new Date(),
  });
  try {
    await project.save();
    res.status(201).json({ milestones: project.milestones });
  } catch (error) {
    next(error);
  }
};

const listMilestones = async (req, res, next) => {
  try {
    const project = await ensureMember(req.params.id, req.user._id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json({ milestones: project.milestones });
  } catch (error) {
    next(error);
  }
};

const listFeedbacks = async (req, res, next) => {
  try {
    const project = await ensureMember(req.params.id, req.user._id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const feedbacks = await Feedback.find({ project: project._id })
      .sort({ createdAt: -1 })
      .populate("from", "name email");

    res.json({ feedbacks });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProject, addMilestone, listMilestones, listFeedbacks };
