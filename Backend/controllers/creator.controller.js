const Inquiry = require("../models/inquiry.model");
const Project = require("../models/project.model");
const PortfolioItem = require("../models/portfolioItem.model");
const User = require("../models/user.model");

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

const listProjects = async (req, res) => {
  const projects = await Project.find({ creator: req.user._id }).sort({ updatedAt: -1 });
  res.json({ projects });
};

const createPortfolioItem = async (req, res) => {
  const item = await PortfolioItem.create({ ...req.body, owner: req.user._id });
  res.status(201).json({ item });
};

const updatePortfolioItem = async (req, res) => {
  const item = await PortfolioItem.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    req.body,
    { new: true }
  );
  if (!item) return res.status(404).json({ message: "Portfolio item not found" });
  res.json({ item });
};

const deletePortfolioItem = async (req, res) => {
  await PortfolioItem.deleteOne({ _id: req.params.id, owner: req.user._id });
  res.status(204).end();
};

module.exports = {
  listInquiries,
  updateInquiryStatus,
  convertInquiry,
  listProjects,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
};

