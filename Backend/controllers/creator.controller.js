const Inquiry = require("../models/inquiry.model");
const Project = require("../models/project.model");
const PortfolioItem = require("../models/portfolioItem.model");
const User = require("../models/user.model");
const Feedback = require("../models/feedback.model");

const listInquiries = async (_req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json({ inquiries });
};

const updateInquiryStatus = async (req, res) => {
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });
  res.json({ inquiry });
};

const convertInquiry = async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });

  let client = await User.findOne({ email: inquiry.email });
  if (!client) {
    client = await User.create({
      name: inquiry.name,
      email: inquiry.email,
      password: Math.random().toString(36).slice(2, 10), // TODO: send invite email
      role: "client",
    });
  }

  const project = await Project.create({
    title: req.body.title || `Project for ${inquiry.name}`,
    description: inquiry.message,
    client: client._id,
    creator: req.user._id,
    inquiry: inquiry._id,
    status: "draft",
  });

  inquiry.status = "converted";
  inquiry.linkedClient = client._id;
  inquiry.linkedProject = project._id;
  await inquiry.save();

  res.status(201).json({ project });
};

const listProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ creator: req.user._id }).sort({ updatedAt: -1 });
    res.json({ projects });
  } catch (error) {
    next(error);
  }
};

const listProjectFeedbacks = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findOne({ _id: projectId, creator: req.user._id });
    if (!project) return res.status(404).json({ message: "Project not found" });

    const feedbacks = await Feedback.find({ project: project._id })
      .sort({ createdAt: -1 })
      .populate("from", "name email");

    res.json({ feedbacks });
  } catch (error) {
    next(error);
  }
};

const toggleFeedbackTestimonial = async (req, res, next) => {
  try {
    const { projectId, feedbackId } = req.params;
    // ensure project exists and belongs to this creator
    const project = await Project.findOne({ _id: projectId, creator: req.user._id });
    if (!project) return res.status(404).json({ message: "Project not found" });

    const feedback = await Feedback.findOne({ _id: feedbackId, project: project._id });
    if (!feedback) return res.status(404).json({ message: "Feedback not found" });

    feedback.isPublicTestimonial = !!req.body.isPublicTestimonial;
    await feedback.save();

    res.json({ feedback });
  } catch (error) {
    next(error);
  }
};


const listPortfolioItems = async (req, res, next) => {
  try {
    const items = await PortfolioItem.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json({ items });
  } catch (error) {
    next(error);
  }
};

const createPortfolioItem = async (req, res, next) => {
  try {
    const item = await PortfolioItem.create({ ...req.body, owner: req.user._id });
    res.status(201).json({ item });
  } catch (error) {
    next(error);
  }
};

const updatePortfolioItem = async (req, res, next) => {
  try {
    const item = await PortfolioItem.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true }
    );
    if (!item) return res.status(404).json({ message: "Portfolio item not found" });
    res.json({ item });
  } catch (error) {
    next(error);
  }
};

const deletePortfolioItem = async (req, res, next) => {
  try {
    await PortfolioItem.deleteOne({ _id: req.params.id, owner: req.user._id });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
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
};



