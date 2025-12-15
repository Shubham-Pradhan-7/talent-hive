const Project = require("../models/project.model");

const ensureMember = async (projectId, userId) => {
  return Project.findOne({
    _id: projectId,
    $or: [{ client: userId }, { creator: userId }],
  });
};

const getProject = async (req, res) => {
  const project = await ensureMember(req.params.id, req.user._id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json({ project });
};

const addMilestone = async (req, res) => {
  const project = await ensureMember(req.params.id, req.user._id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  project.milestones.push({
    title: req.body.title,
    notes: req.body.notes,
    files: req.body.files,
    status: "submitted",
    submittedAt: new Date(),
  });
  await project.save();
  res.status(201).json({ milestones: project.milestones });
};

const listMilestones = async (req, res) => {
  const project = await ensureMember(req.params.id, req.user._id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json({ milestones: project.milestones });
};

module.exports = { getProject, addMilestone, listMilestones };

